function normalizeMessages(input) {
  const items = Array.isArray(input) ? input : [{ role: "user", content: String(input || "") }];
  return items.map((item) => ({
    role: item.role === "developer" ? "system" : item.role || "user",
    content: typeof item.content === "string" ? item.content : JSON.stringify(item.content, null, 2),
  }));
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 30000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } catch (error) {
    if (error.name === "AbortError") {
      const timeoutError = new Error("Cererea AI a depasit timpul maxim de raspuns.");
      timeoutError.status = 504;
      throw timeoutError;
    }
    throw error;
  } finally {
    clearTimeout(timer);
  }
}

function getOutputText(data) {
  if (data.output_text) return data.output_text;
  return (data.output || [])
    .flatMap((item) => item.content || [])
    .map((content) => content.text || "")
    .join("\n")
    .trim();
}

function hasEnv(name) {
  return Boolean(process.env[name]?.trim());
}

function envFlag(name) {
  return ["1", "true", "yes", "on"].includes(String(process.env[name] || "").toLowerCase());
}

function getActiveModel(provider) {
  if (provider === "gemini") return process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
  if (provider === "groq") return process.env.GROQ_MODEL || "openai/gpt-oss-20b";
  if (provider === "openrouter") return process.env.OPENROUTER_MODEL || "openrouter/free";
  if (provider === "openai") return process.env.OPENAI_MODEL || "gpt-5.5";
  return process.env.OLLAMA_MODEL || "qwen2.5-coder:7b";
}

export function getProviderStatus() {
  const provider = (process.env.AI_PROVIDER || "auto").toLowerCase();
  const autoUseOllama = envFlag("AI_AUTO_USE_OLLAMA");
  const available = {
    gemini: hasEnv("GEMINI_API_KEY"),
    groq: hasEnv("GROQ_API_KEY"),
    openrouter: hasEnv("OPENROUTER_API_KEY"),
    openai: hasEnv("OPENAI_API_KEY"),
    ollama: provider === "ollama" || autoUseOllama,
  };
  const active =
    provider !== "auto"
      ? provider
      : available.gemini
        ? "gemini"
        : available.groq
          ? "groq"
          : available.openrouter
            ? "openrouter"
            : available.openai
              ? "openai"
              : available.ollama
                ? "ollama"
                : "unconfigured";

  return {
    provider,
    active,
    model: getActiveModel(active),
    available,
  };
}

async function callOpenAI({ input, effort = "low" }) {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    const error = new Error("OPENAI_API_KEY is not set");
    error.status = 503;
    throw error;
  }

  const response = await fetchWithTimeout(
    "https://api.openai.com/v1/responses",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-5.5",
        reasoning: { effort },
        input,
      }),
    },
    45000,
  );

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error?.message || "OpenAI API request failed");
    error.status = response.status;
    throw error;
  }

  return { text: getOutputText(data), provider: "openai", model: process.env.OPENAI_MODEL || "gpt-5.5" };
}

function splitGeminiMessages(input) {
  const messages = normalizeMessages(input);
  const system = messages
    .filter((message) => message.role === "system")
    .map((message) => message.content)
    .join("\n\n");
  const contents = messages
    .filter((message) => message.role !== "system")
    .map((message) => ({
      role: message.role === "assistant" ? "model" : "user",
      parts: [{ text: message.content }],
    }));

  return {
    system,
    contents: contents.length ? contents : [{ role: "user", parts: [{ text: "" }] }],
  };
}

function getGeminiModelCandidates() {
  return [
    process.env.GEMINI_MODEL,
    "gemini-3.1-flash-lite",
    "gemini-3.5-flash",
    "gemini-2.5-flash",
    "gemini-2.0-flash-lite",
  ].filter((model, index, models) => model && models.indexOf(model) === index);
}

async function callGeminiOnce({ input, temperature = 0.25, format, numPredict = 900 }, model) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error("GEMINI_API_KEY nu este setat. Configureaza cheia in Environment Variables.");
    error.status = 503;
    throw error;
  }

  const { system, contents } = splitGeminiMessages(input);
  const body = {
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens: numPredict,
      responseMimeType: format === "json" ? "application/json" : "text/plain",
    },
  };
  if (system) body.systemInstruction = { parts: [{ text: system }] };

  const response = await fetchWithTimeout(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
    format === "json" ? 90000 : 25000,
  );

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error?.message || "Gemini API request failed");
    error.status = response.status;
    throw error;
  }

  const text = (data.candidates?.[0]?.content?.parts || [])
    .map((part) => part.text || "")
    .join("\n")
    .trim();

  return { text, provider: "gemini", model };
}

async function callGemini(options) {
  let lastError;
  for (const model of getGeminiModelCandidates()) {
    try {
      return await callGeminiOnce(options, model);
    } catch (error) {
      lastError = error;
      if (![429, 503, 504].includes(error.status)) throw error;
    }
  }
  throw lastError || new Error("Gemini API request failed");
}

async function callOpenAiCompatible({ provider, input, temperature = 0.25, format, numPredict = 900 }) {
  const config = {
    groq: {
      apiKey: process.env.GROQ_API_KEY,
      keyName: "GROQ_API_KEY",
      baseUrl: process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1",
      model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
    },
    openrouter: {
      apiKey: process.env.OPENROUTER_API_KEY,
      keyName: "OPENROUTER_API_KEY",
      baseUrl: process.env.OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1",
      model: process.env.OPENROUTER_MODEL || "openrouter/free",
    },
  }[provider];

  if (!config?.apiKey) {
    const error = new Error(`${config?.keyName || "API_KEY"} nu este setat in Environment Variables.`);
    error.status = 503;
    throw error;
  }

  const body = {
    model: config.model,
    messages: normalizeMessages(input),
    temperature,
    max_tokens: numPredict,
  };
  if (format === "json") body.response_format = { type: "json_object" };

  const response = await fetchWithTimeout(
    `${config.baseUrl.replace(/\/$/, "")}/chat/completions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
        "HTTP-Referer": process.env.APP_PUBLIC_URL || process.env.VERCEL_URL || "http://localhost:5173",
        "X-Title": "Licenta Exam Coach",
      },
      body: JSON.stringify(body),
    },
    format === "json" ? 90000 : 25000,
  );

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error?.message || `${provider} API request failed`);
    error.status = response.status;
    throw error;
  }

  return {
    text: data.choices?.[0]?.message?.content?.trim() || "",
    provider,
    model: config.model,
  };
}

async function callOllama({ input, temperature = 0.25, format, numPredict = 900 }) {
  const baseUrl = (process.env.OLLAMA_BASE_URL || "http://127.0.0.1:11434").replace(/\/$/, "");
  const model = process.env.OLLAMA_MODEL || "qwen2.5-coder:7b";
  const payload = {
    model,
    stream: false,
    messages: normalizeMessages(input),
    keep_alive: "10m",
    options: {
      temperature,
      num_ctx: 8192,
      num_predict: numPredict,
    },
  };
  if (format) payload.format = format;

  let response;
  try {
    response = await fetchWithTimeout(
      `${baseUrl}/api/chat`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      20000,
    );
  } catch (fetchError) {
    if (fetchError.status === 504) throw fetchError;
    const error = new Error("Ollama local nu raspunde. Pentru deploy public foloseste Gemini/Groq/OpenRouter/OpenAI.");
    error.status = 503;
    throw error;
  }

  const data = await response.json();
  if (!response.ok) {
    const error = new Error(data.error || "Ollama request failed");
    error.status = response.status === 404 ? 503 : response.status;
    throw error;
  }

  const text = data.message?.content || data.response || "";
  return { text: text.trim(), provider: "ollama", model };
}

function isQuotaError(error) {
  return error.status === 429 || /quota|billing|insufficient/i.test(error.message || "");
}

export async function callAiProvider(options) {
  const provider = (process.env.AI_PROVIDER || "auto").toLowerCase();

  if (provider === "gemini") return callGemini(options);
  if (provider === "groq") return callOpenAiCompatible({ ...options, provider: "groq" });
  if (provider === "openrouter") return callOpenAiCompatible({ ...options, provider: "openrouter" });
  if (provider === "openai") return callOpenAI(options);
  if (provider === "ollama") return callOllama(options);
  if (provider === "auto") {
    const autoUseOllama = envFlag("AI_AUTO_USE_OLLAMA");
    const attempts = [
      hasEnv("GEMINI_API_KEY") && (() => callGemini(options)),
      hasEnv("GROQ_API_KEY") && (() => callOpenAiCompatible({ ...options, provider: "groq" })),
      hasEnv("OPENROUTER_API_KEY") && (() => callOpenAiCompatible({ ...options, provider: "openrouter" })),
      hasEnv("OPENAI_API_KEY") && (() => callOpenAI(options)),
      autoUseOllama && (() => callOllama(options)),
    ].filter(Boolean);
    if (!attempts.length) {
      const error = new Error("Nu exista niciun API extern configurat in Environment Variables.");
      error.status = 503;
      throw error;
    }
    let lastError;
    for (const attempt of attempts) {
      try {
        return await attempt();
      } catch (error) {
        lastError = error;
        if (!isQuotaError(error) && error.status !== 503) throw error;
      }
    }
    throw lastError || new Error("Nu exista niciun provider AI configurat.");
  }

  const error = new Error(`AI_PROVIDER necunoscut: ${provider}`);
  error.status = 400;
  throw error;
}

export function buildTutorInput(body) {
  return [
    {
      role: "system",
      content:
        "Esti tutor de examen de licenta la Informatica. Raspunzi in romana, concret, scurt, folosind strict contextul intrebarii si programa. Nu inventa bareme; explica rationamentul si capcanele.",
    },
    {
      role: "user",
      content: JSON.stringify(body, null, 2),
    },
  ];
}
