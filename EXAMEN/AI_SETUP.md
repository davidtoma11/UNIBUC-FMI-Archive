# Configurare AI extern pentru telefon

## Varianta recomandata: Gemini

1. Intra in Google AI Studio si creeaza o cheie API.
2. Deschide `.env.local`.
3. Completeaza:

```env
AI_PROVIDER=gemini
AI_AUTO_USE_OLLAMA=false
GEMINI_API_KEY=cheia-ta
GEMINI_MODEL=gemini-3.1-flash-lite
```

4. Opreste si reporneste serverul Vite.

## Alternative rapide

Groq:

```env
AI_PROVIDER=groq
GROQ_API_KEY=cheia-ta
GROQ_MODEL=openai/gpt-oss-20b
```

OpenRouter:

```env
AI_PROVIDER=openrouter
OPENROUTER_API_KEY=cheia-ta
OPENROUTER_MODEL=openrouter/free
```

## Test pe telefon in aceeasi retea WiFi

Porneste serverul cu:

```bash
npm run dev:lan -- --port 5173
```

Apoi deschide pe telefon:

```text
http://IP-ul-laptopului:5173
```

Afli IP-ul laptopului pe Windows cu:

```powershell
ipconfig
```

Cauta adresa `IPv4 Address` de la adaptorul WiFi.

## Observatie importanta

Cheile API stau doar pe server, in `.env.local`. Nu le pune in cod React si nu le trimite in browser.

## Deploy public pe Vercel

Aplicatia are acum endpoint serverless pentru AI:

```text
/api/ai-chat
/api/ai-status
```

Pasi:

1. Pune proiectul intr-un repo GitHub.
2. Importa repo-ul in Vercel.
3. La build, Vercel foloseste:

```text
Build command: npm run build
Output directory: dist
```

4. In Vercel, intra la Project Settings -> Environment Variables si adauga aceleasi variabile ca in `.env.local`, de exemplu:

```env
AI_PROVIDER=gemini
GEMINI_API_KEY=cheia-ta
GEMINI_MODEL=gemini-3.1-flash-lite
AI_AUTO_USE_OLLAMA=false
```

5. Redeploy.
6. Testeaza in browser:

```text
https://site-ul-tau.vercel.app/api/ai-status
```

Nu pune niciodata `.env.local` pe GitHub. Fisierul este ignorat prin `.gitignore`.
