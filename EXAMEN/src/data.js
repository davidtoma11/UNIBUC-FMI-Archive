export const syllabus = [
  {
    id: "PA",
    name: "Programarea Algoritmilor",
    examCount: 3,
    color: "#0f9f8f",
    topics: [
      "Metoda greedy",
      "Metoda programarii dinamice",
      "Recursivitate + Divide et Impera",
      "Complexitatea algoritmilor",
      "Metoda backtracking",
    ],
  },
  {
    id: "SD",
    name: "Structuri de Date",
    examCount: 3,
    color: "#e15c4f",
    topics: ["Arbori binari de cautare", "Heapuri", "Hashuri", "Stive, cozi"],
  },
  {
    id: "POO",
    name: "Programare Orientata pe Obiecte",
    examCount: 3,
    color: "#5c6ac4",
    topics: ["Clase", "Modificatori de acces", "Clase abstracte", "Mostenire", "Polimorfism"],
  },
  {
    id: "BD",
    name: "Baze de Date",
    examCount: 2,
    color: "#bf7a1a",
    topics: [
      "Modelul relational",
      "Proiectarea modelului relational",
      "Normalizare FN1-FN3",
      "SQL",
      "LDD, LMD, LCD",
    ],
  },
  {
    id: "IA",
    name: "Inteligenta Artificiala",
    examCount: 2,
    color: "#7c3aed",
    topics: [
      "Cautare informata si A*",
      "Minimax si Alpha-Beta",
      "Invatare automata",
      "Clasificare liniara",
      "Retele neuronale",
    ],
  },
  {
    id: "SO",
    name: "Sisteme de Operare",
    examCount: 2,
    color: "#2374ab",
    topics: [
      "Comunicare si sincronizare intre procese",
      "Planificarea proceselor",
      "Interblocarea proceselor",
      "Gestiunea memoriei proceselor",
    ],
  },
];

export const officialQuestions = [];

export const examDistribution = [
  ["PA", 3],
  ["SD", 3],
  ["POO", 3],
  ["BD", 2],
  ["IA", 2],
  ["SO", 2],
];

export const difficultyOrder = ["usor", "mediu", "greu"];
