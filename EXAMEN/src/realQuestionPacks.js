const categoryQuestions = [
  {
    "id": "pa-1",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitatea algoritmilor",
    "difficulty": "usor",
    "prompt": "Se considera urmatoarea secventa de pseudocod:\n\n```text\ni <- 1\ncat timp i <= n executa\n    j <- 1\n    cat timp j <= n executa\n        j <- j * 2\n    i <- i + 1\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n log n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n log n)",
    "explanation": "Varianta **C** este corecta deoarece bucla exterioara se executa de `n` ori, iar bucla interioara dubleaza valoarea lui `j`, deci se executa de aproximativ `log2 n` ori. Complexitatea totala este:\n\n```text\nn * log n = O(n log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitatea algoritmilor.",
      "Raspunsul corect este C: O(n log n)."
    ],
    "keyRule": "Concept verificat: Complexitatea algoritmilor.",
    "wrong": {
      "A": "ignora bucla interioara.",
      "B": "ia in calcul doar bucla interioara, nu si repetarea ei de `n` ori.",
      "D": "bucla interioara nu merge liniar de la 1 la n, ci exponential: 1, 2, 4, 8 etc."
    }
  },
  {
    "id": "pa-2",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, recurente",
    "difficulty": "mediu",
    "prompt": "Se considera recurenta:\n\n```text\nT(n) = 2T(n/2) + n\nT(1) = 1\n```\n\nCare este ordinul de complexitate al algoritmului?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n log n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n log n)",
    "explanation": "Varianta **C** este corecta. Recurenta este specifica algoritmilor de tip Divide et Impera, precum Merge Sort. Problema se imparte in doua subprobleme de dimensiune `n/2`, iar combinarea costa `n`.\n\nConform Teoremei Master:\n\n```text\na = 2, b = 2, f(n) = n\nn^(log_b a) = n^(log_2 2) = n\n```\n\nDeoarece `f(n)` este de acelasi ordin cu `n`, rezultatul este:\n\n```text\nO(n log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, recurente.",
      "Raspunsul corect este C: O(n log n)."
    ],
    "keyRule": "Concept verificat: Divide et Impera, recurente.",
    "wrong": {
      "A": "exista mai multe niveluri recursive, nu doar un singur cost liniar.",
      "B": "la fiecare nivel se proceseaza in total `n` elemente.",
      "D": "impartirea problemei reduce eficient dimensiunea subproblemelor."
    }
  },
  {
    "id": "pa-3",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy",
    "difficulty": "usor",
    "prompt": "Pentru problema minimizarii timpului total de asteptare la o coada, unde fiecare persoana are un timp de servire cunoscut, strategia optima este:",
    "options": [
      [
        "A",
        "Persoanele se aseaza in ordine descrescatoare a timpilor de servire"
      ],
      [
        "B",
        "Persoanele se aseaza aleatoriu"
      ],
      [
        "C",
        "Persoanele se aseaza in ordine crescatoare a timpilor de servire"
      ],
      [
        "D",
        "Persoanele cu timp par se aseaza primele"
      ]
    ],
    "answer": "C",
    "correctText": "Persoanele se aseaza in ordine crescatoare a timpilor de servire",
    "explanation": "Varianta **C** este corecta. Pentru a minimiza suma timpilor de asteptare, persoanele cu timp de servire mai mic trebuie servite primele. Astfel, cat mai multi oameni asteapta cat mai putin.\n\nAceasta este o strategie **greedy**, deoarece la fiecare pas alegem persoana cu timpul de servire minim ramas.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy.",
      "Raspunsul corect este C: Persoanele se aseaza in ordine crescatoare a timpilor de servire."
    ],
    "keyRule": "Concept verificat: Greedy.",
    "wrong": {
      "A": "persoanele cu timp mare ar bloca mult timp coada.",
      "B": "o ordine aleatoare nu garanteaza minimul.",
      "D": "paritatea timpului de servire nu are legatura cu optimizarea."
    }
  },
  {
    "id": "pa-4",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, interval scheduling",
    "difficulty": "mediu",
    "prompt": "Se dau activitatile:\n\n```text\nA1: [1, 3]\nA2: [2, 5]\nA3: [4, 7]\nA4: [6, 9]\nA5: [8, 10]\n```\n\nSe doreste selectarea unui numar maxim de activitati compatibile, adica activitati care nu se suprapun. Ce strategie greedy este corecta?",
    "options": [
      [
        "A",
        "Alegem mereu activitatea cu durata cea mai mare"
      ],
      [
        "B",
        "Alegem mereu activitatea care incepe cel mai tarziu"
      ],
      [
        "C",
        "Alegem mereu activitatea care se termina cel mai devreme"
      ],
      [
        "D",
        "Alegem mereu activitatea cu durata cea mai mica"
      ]
    ],
    "answer": "C",
    "correctText": "Alegem mereu activitatea care se termina cel mai devreme",
    "explanation": "Varianta **C** este corecta. In problema selectarii activitatilor, strategia greedy optima este alegerea activitatii care se termina cel mai devreme. Aceasta lasa cat mai mult spatiu pentru activitatile urmatoare.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, interval scheduling.",
      "Raspunsul corect este C: Alegem mereu activitatea care se termina cel mai devreme."
    ],
    "keyRule": "Concept verificat: Greedy, interval scheduling.",
    "wrong": {
      "A": "activitatile lungi pot bloca multe alte activitati.",
      "B": "alegerea celei care incepe cel mai tarziu poate pierde activitati anterioare.",
      "D": "durata mica nu garanteaza terminare timpurie si compatibilitate maxima."
    }
  },
  {
    "id": "pa-5",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recursivitate, complexitate exponentiala",
    "difficulty": "usor",
    "prompt": "Se considera problema Fibonacci calculata recursiv astfel:\n\n```text\nfib(n):\n    daca n <= 1 atunci returneaza n\n    returneaza fib(n-1) + fib(n-2)\n```\n\nCare afirmatie este corecta?",
    "options": [
      [
        "A",
        "Algoritmul are complexitate O(n)"
      ],
      [
        "B",
        "Algoritmul este eficient deoarece fiecare valoare se calculeaza o singura data"
      ],
      [
        "C",
        "Algoritmul are multe apeluri recursive repetate"
      ],
      [
        "D",
        "Algoritmul foloseste programare dinamica"
      ]
    ],
    "answer": "C",
    "correctText": "Algoritmul are multe apeluri recursive repetate",
    "explanation": "Varianta **C** este corecta. In varianta recursiva simpla, aceleasi valori sunt recalculate de multe ori. De exemplu, `fib(5)` calculeaza `fib(3)` de mai multe ori.\n\nComplexitatea este exponentiala, aproximativ:\n\n```text\nO(2^n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recursivitate, complexitate exponentiala.",
      "Raspunsul corect este C: Algoritmul are multe apeluri recursive repetate."
    ],
    "keyRule": "Concept verificat: Recursivitate, complexitate exponentiala.",
    "wrong": {
      "A": "varianta recursiva simpla nu este liniara.",
      "B": "valorile nu sunt memorate.",
      "D": "nu se foloseste memorare sau tabelare."
    }
  },
  {
    "id": "pa-6",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica",
    "difficulty": "usor",
    "prompt": "Care dintre urmatoarele proprietati este esentiala pentru aplicarea programarii dinamice?",
    "options": [
      [
        "A",
        "Problema trebuie sa aiba doar o singura solutie posibila"
      ],
      [
        "B",
        "Problema trebuie sa aiba subprobleme care se suprapun"
      ],
      [
        "C",
        "Problema trebuie sa fie rezolvabila doar prin sortare"
      ],
      [
        "D",
        "Problema trebuie sa nu poata fi rezolvata recursiv"
      ]
    ],
    "answer": "B",
    "correctText": "Problema trebuie sa aiba subprobleme care se suprapun",
    "explanation": "Varianta **B** este corecta. Programarea dinamica este utila atunci cand problema are:\n\n```text\n1. substructura optima\n2. subprobleme care se suprapun\n```\n\nAdica aceleasi subprobleme apar de mai multe ori, iar rezultatele lor pot fi memorate.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica.",
      "Raspunsul corect este B: Problema trebuie sa aiba subprobleme care se suprapun."
    ],
    "keyRule": "Concept verificat: Programare dinamica.",
    "wrong": {
      "A": "pot exista mai multe solutii, iar noi cautam una optima.",
      "C": "programarea dinamica nu se bazeaza doar pe sortare.",
      "D": "multe solutii de programare dinamica pornesc de la o formulare recursiva."
    }
  },
  {
    "id": "pa-7",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, rucsac 0/1",
    "difficulty": "mediu",
    "prompt": "Se considera problema rucsacului 0/1. Avem `n` obiecte, fiecare cu greutate si valoare, iar capacitatea rucsacului este `G`. Care este complexitatea uzuala a solutiei prin programare dinamica?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(G)"
      ],
      [
        "C",
        "O(n * G)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n * G)",
    "explanation": "Varianta **C** este corecta. In solutia clasica de programare dinamica pentru rucsacul 0/1, se construieste un tabel cu `n` linii si `G` coloane.\n\nFiecare stare poate fi notata:\n\n```text\ndp[i][g] = valoarea maxima folosind primele i obiecte si capacitatea g\n```\n\nDeci complexitatea este:\n\n```text\nO(n * G)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, rucsac 0/1.",
      "Raspunsul corect este C: O(n * G)."
    ],
    "keyRule": "Concept verificat: Programare dinamica, rucsac 0/1.",
    "wrong": {
      "A": "nu parcurgem doar obiectele.",
      "B": "trebuie luate in calcul si obiectele, nu doar capacitatea.",
      "D": "este complexitatea unei cautari brute, nu a variantei dinamice."
    }
  },
  {
    "id": "pa-8",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, rucsac fractionar",
    "difficulty": "mediu",
    "prompt": "In problema rucsacului fractionar, strategia greedy corecta este:",
    "options": [
      [
        "A",
        "Alegem obiectele in ordinea descrescatoare a valorii totale"
      ],
      [
        "B",
        "Alegem obiectele in ordinea crescatoare a greutatii"
      ],
      [
        "C",
        "Alegem obiectele in ordinea descrescatoare a raportului valoare/greutate"
      ],
      [
        "D",
        "Alegem obiectele in ordinea in care sunt date"
      ]
    ],
    "answer": "C",
    "correctText": "Alegem obiectele in ordinea descrescatoare a raportului valoare/greutate",
    "explanation": "Varianta **C** este corecta. In rucsacul fractionar, putem lua fractiuni din obiecte. De aceea, este optim sa alegem mai intai obiectele cu cel mai mare raport:\n\n```text\nvaloare / greutate\n```\n\nAceasta maximizeaza castigul obtinut pe fiecare unitate de greutate.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, rucsac fractionar.",
      "Raspunsul corect este C: Alegem obiectele in ordinea descrescatoare a raportului valoare/greutate."
    ],
    "keyRule": "Concept verificat: Greedy, rucsac fractionar.",
    "wrong": {
      "A": "un obiect cu valoare mare poate avea si greutate foarte mare.",
      "B": "un obiect usor poate avea valoare mica.",
      "D": "ordinea initiala nu garanteaza optimul."
    }
  },
  {
    "id": "pa-9",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, cautare binara",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul algoritm:\n\n```text\nfunctie cauta(v, st, dr, x):\n    daca st > dr atunci returneaza -1\n    mij <- (st + dr) / 2\n    daca v[mij] = x atunci returneaza mij\n    daca x < v[mij] atunci\n        returneaza cauta(v, st, mij - 1, x)\n    altfel\n        returneaza cauta(v, mij + 1, dr, x)\n```\n\nCe algoritm este descris?",
    "options": [
      [
        "A",
        "Cautare liniara"
      ],
      [
        "B",
        "Cautare binara"
      ],
      [
        "C",
        "Sortare prin interclasare"
      ],
      [
        "D",
        "Backtracking"
      ]
    ],
    "answer": "B",
    "correctText": "Cautare binara",
    "explanation": "Varianta **B** este corecta. Algoritmul imparte intervalul de cautare in doua parti si continua doar in jumatatea in care poate exista elementul cautat.\n\nAceasta este cautarea binara, cu complexitate:\n\n```text\nO(log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, cautare binara.",
      "Raspunsul corect este B: Cautare binara."
    ],
    "keyRule": "Concept verificat: Divide et Impera, cautare binara.",
    "wrong": {
      "A": "cautarea liniara verifica elementele pe rand.",
      "C": "nu se sorteaza nimic.",
      "D": "nu se construiesc solutii candidate si nu se revine asupra alegerilor."
    }
  },
  {
    "id": "pa-10",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, sortare",
    "difficulty": "usor",
    "prompt": "Care dintre urmatoarele afirmatii despre Merge Sort este corecta?",
    "options": [
      [
        "A",
        "Are complexitate O(n²) in cazul cel mai rau"
      ],
      [
        "B",
        "Se bazeaza pe metoda Divide et Impera"
      ],
      [
        "C",
        "Functioneaza doar pentru vectori deja sortati"
      ],
      [
        "D",
        "Nu foloseste recursivitate"
      ]
    ],
    "answer": "B",
    "correctText": "Se bazeaza pe metoda Divide et Impera",
    "explanation": "Varianta **B** este corecta. Merge Sort imparte vectorul in doua jumatati, sorteaza recursiv fiecare jumatate si apoi le interclaseaza.\n\nComplexitatea sa este:\n\n```text\nO(n log n)\n```\n\nin caz favorabil, mediu si nefavorabil.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, sortare.",
      "Raspunsul corect este B: Se bazeaza pe metoda Divide et Impera."
    ],
    "keyRule": "Concept verificat: Divide et Impera, sortare.",
    "wrong": {
      "A": "O(n²) este specifica altor algoritmi, precum Bubble Sort sau Selection Sort.",
      "C": "Merge Sort sorteaza orice vector.",
      "D": "implementarea clasica este recursiva."
    }
  },
  {
    "id": "pa-11",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitatea algoritmilor",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul fragment:\n\n```text\npentru i <- 1, n executa\n    pentru j <- i, n executa\n        afiseaza i, j\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta. Pentru fiecare valoare a lui `i`, `j` merge de la `i` la `n`.\n\nNumarul total de executii este:\n\n```text\nn + (n-1) + (n-2) + ... + 1 = n(n+1)/2\n```\n\nDeci complexitatea este:\n\n```text\nO(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitatea algoritmilor.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Complexitatea algoritmilor.",
    "wrong": {
      "A": "avem doua bucle imbricate.",
      "B": "a doua bucla nu este logaritmica.",
      "D": "nu exista ramificare exponentiala."
    }
  },
  {
    "id": "pa-12",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking",
    "difficulty": "usor",
    "prompt": "In backtracking, ce inseamna „revenirea” la pasul anterior?",
    "options": [
      [
        "A",
        "Oprirea definitiva a algoritmului"
      ],
      [
        "B",
        "Stergerea tuturor solutiilor gasite"
      ],
      [
        "C",
        "Eliminarea ultimei alegeri si incercarea unei alte variante"
      ],
      [
        "D",
        "Sortarea solutiilor obtinute"
      ]
    ],
    "answer": "C",
    "correctText": "Eliminarea ultimei alegeri si incercarea unei alte variante",
    "explanation": "Varianta **C** este corecta. Backtracking construieste solutii pas cu pas. Daca o alegere nu duce la o solutie valida, algoritmul revine la pasul anterior si incearca o alta varianta.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking.",
      "Raspunsul corect este C: Eliminarea ultimei alegeri si incercarea unei alte variante."
    ],
    "keyRule": "Concept verificat: Backtracking.",
    "wrong": {
      "A": "algoritmul nu se opreste, ci continua cautarea.",
      "B": "solutiile deja gasite nu trebuie sterse.",
      "D": "sortarea nu este parte esentiala din backtracking."
    }
  },
  {
    "id": "pa-13",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, permutari",
    "difficulty": "mediu",
    "prompt": "Se doreste generarea tuturor permutarilor unei multimi cu `n` elemente folosind backtracking. Cate solutii pot fi generate in cel mai rau caz?",
    "options": [
      [
        "A",
        "n"
      ],
      [
        "B",
        "n²"
      ],
      [
        "C",
        "2^n"
      ],
      [
        "D",
        "n!"
      ]
    ],
    "answer": "D",
    "correctText": "n!",
    "explanation": "Varianta **D** este corecta. Numarul de permutari ale unei multimi cu `n` elemente este:\n\n```text\nn! = 1 * 2 * 3 * ... * n\n```\n\nBacktracking-ul va genera toate aceste permutari daca nu exista restrictii suplimentare.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, permutari.",
      "Raspunsul corect este D: n!."
    ],
    "keyRule": "Concept verificat: Backtracking, permutari.",
    "wrong": {
      "A": "exista mult mai multe permutari decat elemente.",
      "B": "permutarile cresc factorial, nu patratic.",
      "C": "`2^n` apare mai ales la submultimi, nu la permutari."
    }
  },
  {
    "id": "pa-14",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera",
    "difficulty": "usor",
    "prompt": "Care este ideea principala a metodei Divide et Impera?",
    "options": [
      [
        "A",
        "Se incearca toate solutiile posibile"
      ],
      [
        "B",
        "Se imparte problema in subprobleme mai mici, se rezolva si apoi se combina rezultatele"
      ],
      [
        "C",
        "Se alege la fiecare pas varianta local optima"
      ],
      [
        "D",
        "Se foloseste mereu o matrice pentru memorarea rezultatelor"
      ]
    ],
    "answer": "B",
    "correctText": "Se imparte problema in subprobleme mai mici, se rezolva si apoi se combina rezultatele",
    "explanation": "Varianta **B** este corecta. Divide et Impera presupune trei etape:\n\n```text\n1. Divide problema in subprobleme\n2. Rezolva subproblemele\n3. Combina rezultatele\n```\n\nExemple clasice: Merge Sort, Quick Sort, cautare binara.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera.",
      "Raspunsul corect este B: Se imparte problema in subprobleme mai mici, se rezolva si apoi se combina rezultatele."
    ],
    "keyRule": "Concept verificat: Divide et Impera.",
    "wrong": {
      "A": "descrie mai degraba brute force sau backtracking.",
      "C": "descrie metoda greedy.",
      "D": "descrie mai degraba programarea dinamica."
    }
  },
  {
    "id": "pa-15",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica",
    "difficulty": "mediu",
    "prompt": "Se considera problema determinarii sumei maxime pe un traseu intr-un triunghi de numere. La fiecare pas se poate merge pe linia urmatoare fie pe aceeasi coloana, fie pe coloana imediat urmatoare. Ce metoda este potrivita pentru o rezolvare eficienta?",
    "options": [
      [
        "A",
        "Programare dinamica"
      ],
      [
        "B",
        "Cautare liniara"
      ],
      [
        "C",
        "Sortare"
      ],
      [
        "D",
        "Hashing"
      ]
    ],
    "answer": "A",
    "correctText": "Programare dinamica",
    "explanation": "Varianta **A** este corecta. Problema are substructura optima: suma maxima pana la o pozitie depinde de suma maxima pana la una dintre pozitiile de deasupra.\n\nSe poate folosi o relatie de tip:\n\n```text\ndp[i][j] = valoare[i][j] + max(dp[i-1][j-1], dp[i-1][j])\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica.",
      "Raspunsul corect este A: Programare dinamica."
    ],
    "keyRule": "Concept verificat: Programare dinamica.",
    "wrong": {
      "B": "nu este suficient sa parcurgem simplu elementele.",
      "C": "sortarea ar distruge structura triunghiului.",
      "D": "hashing-ul nu ajuta la gasirea traseului maxim."
    }
  },
  {
    "id": "pa-16",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, optimizare liniara",
    "difficulty": "mediu",
    "prompt": "Se considera problema sumei maxime intr-un vector, unde se cauta subsecventa contigua cu suma maxima. Algoritmul lui Kadane are complexitatea:",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n)",
    "explanation": "Varianta **C** este corecta. Algoritmul lui Kadane parcurge vectorul o singura data si mentine suma curenta maxima si suma globala maxima.\n\nComplexitatea este:\n\n```text\nO(n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, optimizare liniara.",
      "Raspunsul corect este C: O(n)."
    ],
    "keyRule": "Concept verificat: Programare dinamica, optimizare liniara.",
    "wrong": {
      "A": "trebuie citite elementele vectorului.",
      "B": "nu se imparte problema logaritmic.",
      "D": "O(n²) ar corespunde verificarii tuturor subsecventelor."
    }
  },
  {
    "id": "pa-17",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recursivitate, complexitate",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul algoritm:\n\n```text\nfunctie f(n):\n    daca n = 0 atunci returneaza 1\n    altfel returneaza f(n-1) + 1\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n)",
    "explanation": "Varianta **C** este corecta. Functia se apeleaza recursiv cu `n-1`, apoi cu `n-2`, pana ajunge la 0. Exista un singur apel recursiv la fiecare pas.\n\nNumarul total de apeluri este proportional cu `n`.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recursivitate, complexitate.",
      "Raspunsul corect este C: O(n)."
    ],
    "keyRule": "Concept verificat: Recursivitate, complexitate.",
    "wrong": {
      "A": "timpul creste odata cu `n`.",
      "B": "valoarea nu se imparte la 2.",
      "D": "nu exista doua sau mai multe ramuri recursive."
    }
  },
  {
    "id": "pa-18",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, subset sum",
    "difficulty": "mediu",
    "prompt": "Se considera urmatoarea problema: se dau `n` numere si se cere sa se determine daca exista o submultime cu suma exact `S`. Ce metoda poate fi folosita pentru a explora toate posibilitatile?",
    "options": [
      [
        "A",
        "Backtracking"
      ],
      [
        "B",
        "Cautare binara simpla"
      ],
      [
        "C",
        "Greedy intotdeauna optim"
      ],
      [
        "D",
        "Sortare prin selectie"
      ]
    ],
    "answer": "A",
    "correctText": "Backtracking",
    "explanation": "Varianta **A** este corecta. Pentru fiecare element, putem decide daca il includem sau nu in submultime. Aceasta duce la un arbore de decizie specific backtracking-ului.\n\nIn cel mai rau caz, sunt analizate:\n\n```text\n2^n\n```\n\nposibilitati.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, subset sum.",
      "Raspunsul corect este A: Backtracking."
    ],
    "keyRule": "Concept verificat: Backtracking, subset sum.",
    "wrong": {
      "B": "cautarea binara cere o structura sortata si cauta o singura valoare, nu combinatii.",
      "C": "o alegere greedy nu garanteaza solutia pentru subset sum.",
      "D": "sortarea nu rezolva problema existentei unei submultimi cu suma data."
    }
  },
  {
    "id": "pa-19",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, contraexemplu",
    "difficulty": "greu",
    "prompt": "Se considera monedele cu valorile:\n\n```text\n1, 3, 4\n```\n\nPentru suma `6`, metoda greedy care alege mereu moneda cea mai mare posibila va produce:",
    "options": [
      [
        "A",
        "3 + 3, adica 2 monede"
      ],
      [
        "B",
        "4 + 1 + 1, adica 3 monede"
      ],
      [
        "C",
        "1 + 1 + 1 + 1 + 1 + 1, adica 6 monede"
      ],
      [
        "D",
        "Nu poate produce suma 6"
      ]
    ],
    "answer": "B",
    "correctText": "4 + 1 + 1, adica 3 monede",
    "explanation": "Varianta **B** este corecta. Greedy alege mai intai moneda cea mai mare care nu depaseste suma 6, adica 4. Mai raman 2, deci alege 1 si apoi 1.\n\nRezultatul greedy este:\n\n```text\n4 + 1 + 1 = 6\n```\n\nadica 3 monede.\n\nImportant: solutia optima ar fi `3 + 3`, adica 2 monede. Aceasta intrebare arata ca greedy nu este intotdeauna optim pentru orice sistem de monede.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, contraexemplu.",
      "Raspunsul corect este B: 4 + 1 + 1, adica 3 monede."
    ],
    "keyRule": "Concept verificat: Greedy, contraexemplu.",
    "wrong": {
      "A": "este solutia optima, dar nu este solutia produsa de greedy.",
      "C": "greedy alege mai intai moneda 4, nu moneda 1.",
      "D": "suma 6 poate fi formata."
    }
  },
  {
    "id": "pa-20",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente, Teorema Master",
    "difficulty": "greu",
    "prompt": "Se considera o functie recursiva care imparte problema in 3 subprobleme de dimensiune `n/2`, iar combinarea rezultatelor costa `O(n)`. Recurenta este:\n\n```text\nT(n) = 3T(n/2) + n\n```\n\nCare este complexitatea conform Teoremei Master?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n^log2 3)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n^log2 3)",
    "explanation": "Varianta **C** este corecta. Avem:\n\n```text\na = 3\nb = 2\nf(n) = n\n```\n\nCalculam:\n\n```text\nn^(log_b a) = n^(log_2 3)\n```\n\nDeoarece:\n\n```text\nlog_2 3 ≈ 1.585\n```\n\niar `f(n) = n` este mai mic decat `n^log2 3`, domina partea recursiva.\n\nRezultatul este:\n\n```text\nO(n^log2 3)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente, Teorema Master.",
      "Raspunsul corect este C: O(n^log2 3)."
    ],
    "keyRule": "Concept verificat: Recurente, Teorema Master.",
    "wrong": {
      "A": "exista ramificare recursiva.",
      "B": "aceasta complexitate apare la `2T(n/2) + n`.",
      "D": "cresterea este subpatratica, aproximativ `n^1.585`."
    }
  },
  {
    "id": "pa-21",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitatea algoritmilor",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul fragment de pseudocod:\n\n```text\ns <- 0\npentru i <- 1, n executa\n    pentru j <- 1, i executa\n        s <- s + 1\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta deoarece bucla interioara se executa de `i` ori pentru fiecare valoare a lui `i`.\n\nNumarul total de executii este:\n\n```text\n1 + 2 + 3 + ... + n = n(n+1)/2\n```\n\nDeci ordinul de complexitate este:\n\n```text\nO(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitatea algoritmilor.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Complexitatea algoritmilor.",
    "wrong": {
      "A": "nu avem o singura parcurgere liniara.",
      "B": "bucla interioara nu are comportament logaritmic.",
      "D": "nu exista ramificare exponentiala sau generare de submultimi."
    }
  },
  {
    "id": "pa-22",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate logaritmica",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul fragment:\n\n```text\ni <- 1\ncat timp i <= n executa\n    afiseaza i\n    i <- i * 3\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n log n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "B",
    "correctText": "O(log n)",
    "explanation": "Varianta **B** este corecta deoarece valoarea lui `i` se inmulteste cu 3 la fiecare pas:\n\n```text\n1, 3, 9, 27, ...\n```\n\nNumarul de pasi necesari pana cand `i` depaseste `n` este aproximativ:\n\n```text\nlog3 n\n```\n\nPrin urmare, complexitatea este:\n\n```text\nO(log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate logaritmica.",
      "Raspunsul corect este B: O(log n)."
    ],
    "keyRule": "Concept verificat: Complexitate logaritmica.",
    "wrong": {
      "A": "`i` nu creste cu 1, ci se inmulteste cu 3.",
      "C": "nu exista o bucla liniara in exterior.",
      "D": "nu exista doua bucle imbricate liniare."
    }
  },
  {
    "id": "pa-23",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, cautare binara",
    "difficulty": "usor",
    "prompt": "Care este complexitatea algoritmului clasic de cautare binara intr-un vector sortat cu `n` elemente?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n log n)"
      ]
    ],
    "answer": "B",
    "correctText": "O(log n)",
    "explanation": "Varianta **B** este corecta. Cautarea binara injumatateste spatiul de cautare la fiecare pas. Daca initial avem `n` elemente, dupa un pas raman `n/2`, apoi `n/4`, apoi `n/8` etc.\n\nNumarul de pasi este proportional cu:\n\n```text\nlog2 n\n```\n\nDeci complexitatea este:\n\n```text\nO(log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, cautare binara.",
      "Raspunsul corect este B: O(log n)."
    ],
    "keyRule": "Concept verificat: Divide et Impera, cautare binara.",
    "wrong": {
      "A": "algoritmul nu gaseste mereu elementul dintr-un singur pas.",
      "C": "nu parcurge toate elementele.",
      "D": "nu face sortare si nici prelucrari pe toate elementele la fiecare nivel."
    }
  },
  {
    "id": "pa-24",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, sortare",
    "difficulty": "mediu",
    "prompt": "Se considera algoritmul Quick Sort. Care afirmatie este corecta?",
    "options": [
      [
        "A",
        "Are complexitate O(n log n) in medie, dar O(n²) in cel mai rau caz"
      ],
      [
        "B",
        "Are mereu complexitate O(n)"
      ],
      [
        "C",
        "Are mereu complexitate O(n²), indiferent de pivot"
      ],
      [
        "D",
        "Nu foloseste metoda Divide et Impera"
      ]
    ],
    "answer": "A",
    "correctText": "Are complexitate O(n log n) in medie, dar O(n²) in cel mai rau caz",
    "explanation": "Varianta **A** este corecta. Quick Sort imparte vectorul in jurul unui pivot. In cazul mediu, impartirea este relativ echilibrata, iar complexitatea este:\n\n```text\nO(n log n)\n```\n\nIn cel mai rau caz, daca pivotul imparte foarte dezechilibrat vectorul, complexitatea poate ajunge la:\n\n```text\nO(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, sortare.",
      "Raspunsul corect este A: Are complexitate O(n log n) in medie, dar O(n²) in cel mai rau caz."
    ],
    "keyRule": "Concept verificat: Divide et Impera, sortare.",
    "wrong": {
      "B": "sortarea prin comparatii nu se poate face in general in O(n).",
      "C": "in cazul mediu Quick Sort este mai eficient decat O(n²).",
      "D": "Quick Sort este un exemplu clasic de Divide et Impera."
    }
  },
  {
    "id": "pa-25",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente",
    "difficulty": "usor",
    "prompt": "Se da recurenta:\n\n```text\nT(n) = T(n/2) + 1\nT(1) = 1\n```\n\nCare este complexitatea?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n log n)"
      ]
    ],
    "answer": "B",
    "correctText": "O(log n)",
    "explanation": "Varianta **B** este corecta. La fiecare apel, dimensiunea problemei se injumatateste:\n\n```text\nn, n/2, n/4, n/8, ...\n```\n\nNumarul de injumatatiri pana la 1 este:\n\n```text\nlog2 n\n```\n\nDeci complexitatea este:\n\n```text\nO(log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente.",
      "Raspunsul corect este B: O(log n)."
    ],
    "keyRule": "Concept verificat: Recurente.",
    "wrong": {
      "A": "numarul de apeluri creste cu `n`.",
      "C": "problema nu scade cu 1, ci se imparte la 2.",
      "D": "nu exista cost liniar la fiecare nivel."
    }
  },
  {
    "id": "pa-26",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente, analiza complexitatii",
    "difficulty": "mediu",
    "prompt": "Se da recurenta:\n\n```text\nT(n) = T(n - 1) + n\nT(1) = 1\n```\n\nCare este complexitatea?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta. Desfacem recurenta:\n\n```text\nT(n) = n + (n-1) + (n-2) + ... + 1\n```\n\nAceasta suma este:\n\n```text\nn(n+1)/2\n```\n\nPrin urmare, complexitatea este:\n\n```text\nO(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente, analiza complexitatii.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Recurente, analiza complexitatii.",
    "wrong": {
      "A": "costurile adunate nu sunt constante, ci cresc liniar.",
      "B": "problema nu se injumatateste.",
      "D": "exista un singur apel recursiv, nu mai multe ramuri."
    }
  },
  {
    "id": "pa-27",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate minima, algoritmi elementari",
    "difficulty": "usor",
    "prompt": "Se considera problema gasirii celui mai mare element dintr-un vector cu `n` elemente. Care este complexitatea minima necesara in modelul comparatiilor?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n)",
    "explanation": "Varianta **C** este corecta. Pentru a determina sigur maximul, trebuie verificat fiecare element cel putin o data. Daca un element nu este inspectat, el ar putea fi maximul.\n\nDeci complexitatea minima este:\n\n```text\nO(n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate minima, algoritmi elementari.",
      "Raspunsul corect este C: O(n)."
    ],
    "keyRule": "Concept verificat: Complexitate minima, algoritmi elementari.",
    "wrong": {
      "A": "nu putem afla maximul fara sa citim vectorul.",
      "B": "vectorul nu este presupus sortat.",
      "D": "nu este nevoie de compararea tuturor perechilor."
    }
  },
  {
    "id": "pa-28",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy",
    "difficulty": "mediu",
    "prompt": "In problema activitatilor compatibile, se aleg intervale care nu se suprapun. Care dintre urmatoarele alegeri greedy este garantat optima?",
    "options": [
      [
        "A",
        "Activitatea care incepe prima"
      ],
      [
        "B",
        "Activitatea cu durata cea mai mica"
      ],
      [
        "C",
        "Activitatea care se termina prima"
      ],
      [
        "D",
        "Activitatea care are cel mai mare timp de start"
      ]
    ],
    "answer": "C",
    "correctText": "Activitatea care se termina prima",
    "explanation": "Varianta **C** este corecta. Alegand activitatea care se termina cel mai devreme, lasam cat mai mult timp disponibil pentru activitatile urmatoare. Aceasta alegere greedy poate fi demonstrata prin argument de schimb.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy.",
      "Raspunsul corect este C: Activitatea care se termina prima."
    ],
    "keyRule": "Concept verificat: Greedy.",
    "wrong": {
      "A": "o activitate care incepe prima poate dura foarte mult.",
      "B": "durata mica nu garanteaza compatibilitate maxima.",
      "D": "alegerea activitatii cu start mare poate elimina multe activitati posibile inaintea ei."
    }
  },
  {
    "id": "pa-29",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, problema monedelor",
    "difficulty": "usor",
    "prompt": "Se considera problema: avem monede de valori `1, 5, 10, 50` si vrem sa platim suma `80` folosind un numar minim de monede. Strategia greedy alege mereu cea mai mare moneda posibila. Cate monede foloseste?",
    "options": [
      [
        "A",
        "2"
      ],
      [
        "B",
        "3"
      ],
      [
        "C",
        "4"
      ],
      [
        "D",
        "8"
      ]
    ],
    "answer": "C",
    "correctText": "4",
    "explanation": "Varianta **C** este corecta. Greedy alege:\n\n```text\n50 + 10 + 10 + 10 = 80\n```\n\nDeci se folosesc 4 monede.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, problema monedelor.",
      "Raspunsul corect este C: 4."
    ],
    "keyRule": "Concept verificat: Greedy, problema monedelor.",
    "wrong": {
      "A": "nu exista doua monede din sistem care sa dea 80.",
      "B": "cu 3 monede maximele posibile nu pot forma 80 folosind aceste valori.",
      "D": "8 monede de 10 ar forma 80, dar greedy alege mai intai 50."
    }
  },
  {
    "id": "pa-30",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, principiu general",
    "difficulty": "usor",
    "prompt": "Se considera un algoritm greedy. Care afirmatie este adevarata in general?",
    "options": [
      [
        "A",
        "Greedy garanteaza intotdeauna solutia optima"
      ],
      [
        "B",
        "Greedy alege la fiecare pas o varianta local optima"
      ],
      [
        "C",
        "Greedy verifica toate solutiile posibile"
      ],
      [
        "D",
        "Greedy este intotdeauna mai lent decat backtracking"
      ]
    ],
    "answer": "B",
    "correctText": "Greedy alege la fiecare pas o varianta local optima",
    "explanation": "Varianta **B** este corecta. Un algoritm greedy construieste solutia pas cu pas, alegand la fiecare etapa varianta care pare cea mai buna local.\n\nTotusi, aceasta strategie nu garanteaza mereu optimul global, decat pentru anumite probleme care au proprietatea alegerii greedy.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, principiu general.",
      "Raspunsul corect este B: Greedy alege la fiecare pas o varianta local optima."
    ],
    "keyRule": "Concept verificat: Greedy, principiu general.",
    "wrong": {
      "A": "exista probleme unde greedy da raspuns gresit.",
      "C": "verificarea tuturor solutiilor este specifica brute force/backtracking.",
      "D": "greedy este de obicei mai rapid decat backtracking."
    }
  },
  {
    "id": "pa-31",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica",
    "difficulty": "mediu",
    "prompt": "Se considera problema determinarii celui mai lung subsir crescator, nu neaparat contiguu, intr-un vector de `n` elemente. O solutie clasica de programare dinamica are complexitatea:",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta. In solutia clasica pentru LIS, definim:\n\n```text\ndp[i] = lungimea celui mai lung subsir crescator care se termina pe pozitia i\n```\n\nPentru fiecare `i`, verificam toate pozitiile anterioare `j < i`. Deci avem doua parcurgeri imbricate:\n\n```text\nO(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Programare dinamica.",
    "wrong": {
      "A": "problema depinde de toate elementele vectorului.",
      "B": "pentru solutia DP clasica, deoarece fiecare pozitie compara cu pozitiile anterioare.",
      "D": "O(2^n) apare la generarea tuturor subsecventelor, nu la DP."
    }
  },
  {
    "id": "pa-32",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, relatie de tranzitie",
    "difficulty": "mediu",
    "prompt": "Se considera urmatoarea relatie de recurenta pentru programare dinamica:\n\n```text\ndp[i] = max(dp[i - 1], dp[i - 2] + v[i])\n```\n\nAceasta relatie este specifica unei probleme de tip:",
    "options": [
      [
        "A",
        "Alegerea unei submultimi de elemente fara doua elemente adiacente"
      ],
      [
        "B",
        "Cautare binara"
      ],
      [
        "C",
        "Sortare prin interclasare"
      ],
      [
        "D",
        "Generarea tuturor permutarilor"
      ]
    ],
    "answer": "A",
    "correctText": "Alegerea unei submultimi de elemente fara doua elemente adiacente",
    "explanation": "Varianta **A** este corecta. Relatia arata ca pentru pozitia `i` avem doua optiuni:\n\n```text\n1. nu luam elementul i -> dp[i - 1]\n2. luam elementul i -> dp[i - 2] + v[i]\n```\n\nDaca luam elementul `i`, nu putem lua elementul `i - 1`, deci folosim `dp[i - 2]`.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, relatie de tranzitie.",
      "Raspunsul corect este A: Alegerea unei submultimi de elemente fara doua elemente adiacente."
    ],
    "keyRule": "Concept verificat: Programare dinamica, relatie de tranzitie.",
    "wrong": {
      "B": "cautarea binara nu foloseste o astfel de relatie.",
      "C": "Merge Sort are recurenta de forma `T(n)=2T(n/2)+n`.",
      "D": "permutarile se genereaza prin backtracking, nu prin aceasta relatie DP."
    }
  },
  {
    "id": "pa-33",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Algoritmi pe grafuri, BFS",
    "difficulty": "usor",
    "prompt": "Se considera problema drumului minim intr-un graf neponderat. Care algoritm este potrivit pentru a gasi distanta minima de la un nod sursa la toate celelalte noduri?",
    "options": [
      [
        "A",
        "DFS simplu"
      ],
      [
        "B",
        "BFS"
      ],
      [
        "C",
        "Quick Sort"
      ],
      [
        "D",
        "Backtracking pentru toate permutarile"
      ]
    ],
    "answer": "B",
    "correctText": "BFS",
    "explanation": "Varianta **B** este corecta. Intr-un graf neponderat, BFS exploreaza nodurile pe niveluri. Prima data cand ajunge la un nod, a gasit distanta minima in numar de muchii fata de sursa.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Algoritmi pe grafuri, BFS.",
      "Raspunsul corect este B: BFS."
    ],
    "keyRule": "Concept verificat: Algoritmi pe grafuri, BFS.",
    "wrong": {
      "A": "DFS poate merge adanc pe un drum lung si nu garanteaza distanta minima.",
      "C": "sortarea nu rezolva problema drumului minim.",
      "D": "ar fi extrem de ineficient si inutil pentru grafuri neponderate."
    }
  },
  {
    "id": "pa-34",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, drumuri minime",
    "difficulty": "mediu",
    "prompt": "Se considera problema drumului minim intr-un graf cu ponderi nenegative. Care algoritm este potrivit?",
    "options": [
      [
        "A",
        "Dijkstra"
      ],
      [
        "B",
        "Bubble Sort"
      ],
      [
        "C",
        "Cautare liniara"
      ],
      [
        "D",
        "Generarea tuturor submultimilor"
      ]
    ],
    "answer": "A",
    "correctText": "Dijkstra",
    "explanation": "Varianta **A** este corecta. Algoritmul Dijkstra gaseste drumurile minime de la o sursa la toate celelalte noduri intr-un graf cu ponderi nenegative.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, drumuri minime.",
      "Raspunsul corect este A: Dijkstra."
    ],
    "keyRule": "Concept verificat: Greedy, drumuri minime.",
    "wrong": {
      "B": "Bubble Sort sorteaza un vector, nu calculeaza drumuri minime.",
      "C": "cautarea liniara nu ia in calcul structura grafului si costurile.",
      "D": "generarea tuturor submultimilor nu este metoda potrivita pentru drumuri minime."
    }
  },
  {
    "id": "pa-35",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Dijkstra, greedy",
    "difficulty": "mediu",
    "prompt": "Care este conditia esentiala pentru ca algoritmul Dijkstra sa functioneze corect?",
    "options": [
      [
        "A",
        "Graful sa fie complet"
      ],
      [
        "B",
        "Toate ponderile muchiilor sa fie nenegative"
      ],
      [
        "C",
        "Graful sa nu aiba cicluri"
      ],
      [
        "D",
        "Nodurile sa fie etichetate numeric de la 1 la n"
      ]
    ],
    "answer": "B",
    "correctText": "Toate ponderile muchiilor sa fie nenegative",
    "explanation": "Varianta **B** este corecta. Dijkstra presupune ca, odata ce un nod are distanta minima stabilita, aceasta nu mai poate fi imbunatatita. Aceasta proprietate este valabila cand toate costurile sunt nenegative.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Dijkstra, greedy.",
      "Raspunsul corect este B: Toate ponderile muchiilor sa fie nenegative."
    ],
    "keyRule": "Concept verificat: Dijkstra, greedy.",
    "wrong": {
      "A": "Dijkstra functioneaza si pe grafuri incomplete.",
      "C": "Dijkstra functioneaza si pe grafuri cu cicluri, daca ponderile sunt nenegative.",
      "D": "etichetele nodurilor nu influenteaza corectitudinea algoritmului."
    }
  },
  {
    "id": "pa-36",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, Fibonacci",
    "difficulty": "usor",
    "prompt": "Se considera problema numararii modurilor de a urca o scara cu `n` trepte, stiind ca la fiecare pas putem urca 1 sau 2 trepte. Relatia corecta de programare dinamica este:",
    "options": [
      [
        "A",
        "dp[n] = dp[n - 1] + dp[n - 2]"
      ],
      [
        "B",
        "dp[n] = dp[n - 1] * dp[n - 2]"
      ],
      [
        "C",
        "dp[n] = dp[n / 2] + 1"
      ],
      [
        "D",
        "dp[n] = n²"
      ]
    ],
    "answer": "A",
    "correctText": "dp[n] = dp[n - 1] + dp[n - 2]",
    "explanation": "Varianta **A** este corecta. Pentru a ajunge pe treapta `n`, ultimul pas poate veni:\n\n```text\n1. de pe treapta n - 1\n2. de pe treapta n - 2\n```\n\nDeci numarul total de moduri este:\n\n```text\ndp[n] = dp[n - 1] + dp[n - 2]\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, Fibonacci.",
      "Raspunsul corect este A: dp[n] = dp[n - 1] + dp[n - 2]."
    ],
    "keyRule": "Concept verificat: Programare dinamica, Fibonacci.",
    "wrong": {
      "B": "variantele se aduna, nu se inmultesc.",
      "C": "problema nu se injumatateste.",
      "D": "nu este o relatie recurenta corecta."
    }
  },
  {
    "id": "pa-37",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, combinatorica",
    "difficulty": "usor",
    "prompt": "Se considera algoritmul de generare a tuturor submultimilor unei multimi cu `n` elemente. Cate submultimi exista?",
    "options": [
      [
        "A",
        "n"
      ],
      [
        "B",
        "n²"
      ],
      [
        "C",
        "2^n"
      ],
      [
        "D",
        "n!"
      ]
    ],
    "answer": "C",
    "correctText": "2^n",
    "explanation": "Varianta **C** este corecta. Fiecare element are doua posibilitati:\n\n```text\n1. este inclus in submultime\n2. nu este inclus in submultime\n```\n\nPentru `n` elemente, numarul total de posibilitati este:\n\n```text\n2 * 2 * ... * 2 = 2^n\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, combinatorica.",
      "Raspunsul corect este C: 2^n."
    ],
    "keyRule": "Concept verificat: Backtracking, combinatorica.",
    "wrong": {
      "A": "sunt mai multe submultimi decat elemente.",
      "B": "numarul de submultimi creste exponential.",
      "D": "`n!` reprezinta numarul de permutari."
    }
  },
  {
    "id": "pa-38",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, pruning",
    "difficulty": "mediu",
    "prompt": "In backtracking, o functie de validare partiala este utila deoarece:",
    "options": [
      [
        "A",
        "Permite eliminarea din timp a ramurilor care nu pot duce la solutii valide"
      ],
      [
        "B",
        "Sorteaza automat solutiile finale"
      ],
      [
        "C",
        "Reduce mereu complexitatea la O(n)"
      ],
      [
        "D",
        "Transforma algoritmul intr-un algoritm greedy"
      ]
    ],
    "answer": "A",
    "correctText": "Permite eliminarea din timp a ramurilor care nu pot duce la solutii valide",
    "explanation": "Varianta **A** este corecta. Validarea partiala verifica daca solutia construita pana la un anumit pas mai poate conduce la o solutie completa valida. Daca nu, acea ramura este taiata.\n\nAceasta tehnica se numeste pruning.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, pruning.",
      "Raspunsul corect este A: Permite eliminarea din timp a ramurilor care nu pot duce la solutii valide."
    ],
    "keyRule": "Concept verificat: Backtracking, pruning.",
    "wrong": {
      "B": "validarea nu sorteaza solutii.",
      "C": "pruning-ul poate reduce timpul practic, dar nu garanteaza O(n).",
      "D": "algoritmul ramane backtracking, nu devine greedy."
    }
  },
  {
    "id": "pa-39",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking",
    "difficulty": "usor",
    "prompt": "Se considera problema asezarii a `n` regine pe o tabla `n x n`, astfel incat sa nu se atace doua cate doua. Ce metoda este folosita in mod natural?",
    "options": [
      [
        "A",
        "Greedy simplu, mereu alegem prima coloana libera"
      ],
      [
        "B",
        "Backtracking"
      ],
      [
        "C",
        "Cautare binara"
      ],
      [
        "D",
        "Sortare prin selectie"
      ]
    ],
    "answer": "B",
    "correctText": "Backtracking",
    "explanation": "Varianta **B** este corecta. Problema celor `n` regine presupune construirea treptata a unei configuratii. Daca o regina plasata duce la conflict, algoritmul revine si incearca alta pozitie.\n\nAceasta este o problema clasica de backtracking.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking.",
      "Raspunsul corect este B: Backtracking."
    ],
    "keyRule": "Concept verificat: Backtracking.",
    "wrong": {
      "A": "o alegere greedy nu garanteaza o configuratie valida.",
      "C": "nu cautam o valoare intr-un vector sortat.",
      "D": "sortarea nu are legatura cu plasarea reginelor."
    }
  },
  {
    "id": "pa-40",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente, Divide et Impera",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul algoritm:\n\n```text\nfunctie f(n):\n    daca n <= 1 atunci returneaza 1\n    returneaza f(n/2) + f(n/2) + n\n```\n\nCare este complexitatea?",
    "options": [
      [
        "A",
        "O(log n)"
      ],
      [
        "B",
        "O(n)"
      ],
      [
        "C",
        "O(n log n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n log n)",
    "explanation": "Varianta **C** este corecta. Recurenta asociata este:\n\n```text\nT(n) = 2T(n/2) + n\n```\n\nAceasta este aceeasi forma ca la Merge Sort. La fiecare nivel al arborelui recursiv costul total este `n`, iar numarul de niveluri este `log n`.\n\nPrin urmare:\n\n```text\nO(n log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente, Divide et Impera.",
      "Raspunsul corect este C: O(n log n)."
    ],
    "keyRule": "Concept verificat: Recurente, Divide et Impera.",
    "wrong": {
      "A": "la fiecare nivel nu avem cost constant, ci cost total `n`.",
      "B": "sunt `log n` niveluri cu cost total `n`.",
      "D": "impartirea in jumatati reduce complexitatea sub O(n²)."
    }
  },
  {
    "id": "pa-41",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitatea algoritmilor",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul fragment de pseudocod:\n\n```text\ns <- 0\npentru i <- 1, n executa\n    j <- 1\n    cat timp j <= i executa\n        s <- s + 1\n        j <- j * 2\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(log n)"
      ]
    ],
    "answer": "B",
    "correctText": "O(n log n)",
    "explanation": "Varianta **B** este corecta. Bucla exterioara se executa de `n` ori. Pentru fiecare valoare a lui `i`, bucla interioara il dubleaza pe `j`, deci are complexitate `O(log i)`.\n\nTotalul este:\n\n```text\nlog 1 + log 2 + log 3 + ... + log n\n```\n\nAceasta suma este de ordin:\n\n```text\nO(n log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitatea algoritmilor.",
      "Raspunsul corect este B: O(n log n)."
    ],
    "keyRule": "Concept verificat: Complexitatea algoritmilor.",
    "wrong": {
      "A": "bucla interioara nu este constanta.",
      "C": "bucla interioara nu se executa de `i` ori, ci de `log i` ori.",
      "D": "exista si bucla exterioara care ruleaza de `n` ori."
    }
  },
  {
    "id": "pa-42",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente, Teorema Master",
    "difficulty": "mediu",
    "prompt": "Se considera recurenta:\n\n```text\nT(n) = 4T(n/2) + n\nT(1) = 1\n```\n\nCare este complexitatea?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta. Aplicam Teorema Master:\n\n```text\na = 4\nb = 2\nf(n) = n\n```\n\nCalculam:\n\n```text\nn^(log_b a) = n^(log_2 4) = n²\n```\n\nCum `f(n) = n` este mai mic decat `n²`, domina partea recursiva.\n\nRezultatul este:\n\n```text\nO(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente, Teorema Master.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Recurente, Teorema Master.",
    "wrong": {
      "A": "avem 4 apeluri recursive la fiecare nivel.",
      "B": "aceasta apare la recurenta `2T(n/2) + n`.",
      "D": "problema se imparte, nu genereaza un arbore exponential de tip `2^n`."
    }
  },
  {
    "id": "pa-43",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, planificare cu deadline",
    "difficulty": "greu",
    "prompt": "Se considera problema: se dau `n` obiecte, fiecare cu termen limita si profit. Fiecare obiect necesita o unitate de timp pentru procesare. Se doreste maximizarea profitului total, respectand termenele limita.\n\nO strategie greedy uzuala este:",
    "options": [
      [
        "A",
        "Sortam obiectele crescator dupa profit si le alegem in aceasta ordine"
      ],
      [
        "B",
        "Sortam obiectele descrescator dupa profit si le plasam cat mai tarziu posibil inainte de deadline"
      ],
      [
        "C",
        "Sortam obiectele crescator dupa deadline si le alegem pe toate"
      ],
      [
        "D",
        "Alegem obiectele in ordinea initiala"
      ]
    ],
    "answer": "B",
    "correctText": "Sortam obiectele descrescator dupa profit si le plasam cat mai tarziu posibil inainte de deadline",
    "explanation": "Varianta **B** este corecta. Pentru problema job sequencing with deadlines, o strategie greedy este sa alegem mai intai joburile cu profit mare si sa le programam cat mai tarziu posibil inainte de termenul limita. Astfel pastram locurile mai devreme pentru alte joburi.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, planificare cu deadline.",
      "Raspunsul corect este B: Sortam obiectele descrescator dupa profit si le plasam cat mai tarziu posibil inainte de deadline."
    ],
    "keyRule": "Concept verificat: Greedy, planificare cu deadline.",
    "wrong": {
      "A": "alegerea profiturilor mici mai intai poate bloca joburi valoroase.",
      "C": "nu toate obiectele pot fi alese daca exista conflicte de timp.",
      "D": "ordinea initiala nu garanteaza profit maxim."
    }
  },
  {
    "id": "pa-44",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera / optimizare prin comparatii",
    "difficulty": "greu",
    "prompt": "Se considera urmatorul vector:\n\n```text\nv = [4, 2, 7, 1, 3]\n```\n\nCare este numarul minim de comparatii necesare pentru a determina simultan minimul si maximul folosind metoda eficienta pe perechi?",
    "options": [
      [
        "A",
        "4"
      ],
      [
        "B",
        "6"
      ],
      [
        "C",
        "8"
      ],
      [
        "D",
        "10"
      ]
    ],
    "answer": "B",
    "correctText": "6",
    "explanation": "Varianta **B** este corecta. Pentru `n = 5`, metoda eficienta de determinare simultana a minimului si maximului are aproximativ:\n\n```text\n3 * (n - 1) / 2\n```\n\nPentru `n` impar, se poate porni cu primul element ca minim si maxim, apoi se compara perechile ramase.\n\nAvem doua perechi: `(2, 7)` si `(1, 3)`. Pentru fiecare pereche:\n\n```text\n1 comparatie intre elementele perechii\n1 comparatie cu minimul\n1 comparatie cu maximul\n```\n\nTotal:\n\n```text\n2 * 3 = 6 comparatii\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera / optimizare prin comparatii.",
      "Raspunsul corect este B: 6."
    ],
    "keyRule": "Concept verificat: Divide et Impera / optimizare prin comparatii.",
    "wrong": {
      "A": "4 comparatii ajung pentru minim sau maxim separat, nu pentru ambele eficient.",
      "C": "ar fi metoda mai simpla: fiecare element comparat cu minimul si maximul.",
      "D": "este mai mult decat necesar."
    }
  },
  {
    "id": "pa-45",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, combinari",
    "difficulty": "usor",
    "prompt": "Se considera problema calculului coeficientilor binomiali `C(n, k)`. Relatia corecta de programare dinamica este:",
    "options": [
      [
        "A",
        "`C(n, k) = C(n - 1, k - 1) + C(n - 1, k)`"
      ],
      [
        "B",
        "`C(n, k) = C(n - 1, k) * C(n - 1, k - 1)`"
      ],
      [
        "C",
        "`C(n, k) = C(n / 2, k) + 1`"
      ],
      [
        "D",
        "`C(n, k) = n + k`"
      ]
    ],
    "answer": "A",
    "correctText": "`C(n, k) = C(n - 1, k - 1) + C(n - 1, k)`",
    "explanation": "Varianta **A** este corecta. Coeficientii binomiali respecta relatia lui Pascal:\n\n```text\nC(n, k) = C(n - 1, k - 1) + C(n - 1, k)\n```\n\nAceasta relatie spune ca putem alege un element fix sau nu il putem alege.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, combinari.",
      "Raspunsul corect este A: `C(n, k) = C(n - 1, k - 1) + C(n - 1, k)`."
    ],
    "keyRule": "Concept verificat: Programare dinamica, combinari.",
    "wrong": {
      "B": "numarul de combinatii se obtine prin suma celor doua cazuri, nu prin produs.",
      "C": "problema nu se reduce prin injumatatire.",
      "D": "`n + k` nu are legatura cu formula combinatorica."
    }
  },
  {
    "id": "pa-46",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate, eliminarea constantelor",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul fragment:\n\n```text\npentru i <- 1, n executa\n    pentru j <- 1, n executa\n        pentru k <- 1, 10 executa\n            x <- x + 1\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n²)"
      ],
      [
        "C",
        "O(n³)"
      ],
      [
        "D",
        "O(10^n)"
      ]
    ],
    "answer": "B",
    "correctText": "O(n²)",
    "explanation": "Varianta **B** este corecta. Primele doua bucle se executa de `n` ori fiecare, deci dau `n * n = n²`.\n\nA treia bucla se executa mereu de 10 ori, adica un numar constant. Constantele se elimina in notatia Big-O.\n\n```text\nO(n * n * 10) = O(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate, eliminarea constantelor.",
      "Raspunsul corect este B: O(n²)."
    ],
    "keyRule": "Concept verificat: Complexitate, eliminarea constantelor.",
    "wrong": {
      "A": "avem doua bucle dependente de `n`.",
      "C": "a treia bucla nu merge pana la `n`, ci pana la 10.",
      "D": "nu exista crestere exponentiala."
    }
  },
  {
    "id": "pa-47",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, LCS",
    "difficulty": "mediu",
    "prompt": "Se considera problema determinarii celui mai lung subsir comun dintre doua siruri de lungimi `n` si `m`. Solutia clasica de programare dinamica are complexitatea:",
    "options": [
      [
        "A",
        "O(n + m)"
      ],
      [
        "B",
        "O(n log m)"
      ],
      [
        "C",
        "O(n * m)"
      ],
      [
        "D",
        "O(2^(n+m))"
      ]
    ],
    "answer": "C",
    "correctText": "O(n * m)",
    "explanation": "Varianta **C** este corecta. Pentru LCS, se construieste un tabel `dp` cu `n + 1` linii si `m + 1` coloane.\n\nFiecare pozitie `dp[i][j]` foloseste informatii din pozitii anterioare, iar numarul total de stari este:\n\n```text\nn * m\n```\n\nDeci complexitatea este:\n\n```text\nO(n * m)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, LCS.",
      "Raspunsul corect este C: O(n * m)."
    ],
    "keyRule": "Concept verificat: Programare dinamica, LCS.",
    "wrong": {
      "A": "nu este suficienta o simpla parcurgere a celor doua siruri.",
      "B": "nu se face cautare binara.",
      "D": "este complexitatea unei abordari brute force, nu a solutiei DP clasice."
    }
  },
  {
    "id": "pa-48",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, combinatorica",
    "difficulty": "mediu",
    "prompt": "Se considera un algoritm de tip backtracking pentru generarea tuturor aranjamentelor de `n` elemente luate cate `k`.\n\nCate solutii pot exista?",
    "options": [
      [
        "A",
        "`C(n, k)`"
      ],
      [
        "B",
        "`n^k`"
      ],
      [
        "C",
        "`n! / (n-k)!`"
      ],
      [
        "D",
        "`2^n`"
      ]
    ],
    "answer": "C",
    "correctText": "`n! / (n-k)!`",
    "explanation": "Varianta **C** este corecta. Aranjamentele tin cont de ordine. Numarul de aranjamente de `n` elemente luate cate `k` este:\n\n```text\nA(n, k) = n! / (n-k)!\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, combinatorica.",
      "Raspunsul corect este C: `n! / (n-k)!`."
    ],
    "keyRule": "Concept verificat: Backtracking, combinatorica.",
    "wrong": {
      "A": "`C(n, k)` reprezinta combinari, unde ordinea nu conteaza.",
      "B": "ar fi corecta daca am permite repetarea elementelor, dar la aranjamentele standard elementele sunt distincte si nu se repeta.",
      "D": "reprezinta numarul de submultimi ale unei multimi cu `n` elemente."
    }
  },
  {
    "id": "pa-49",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recursivitate exponentiala",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul algoritm:\n\n```text\nfunctie f(n):\n    daca n <= 1 returneaza 1\n    returneaza f(n - 1) + f(n - 1)\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n²)"
      ],
      [
        "C",
        "O(log n)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "D",
    "correctText": "O(2^n)",
    "explanation": "Varianta **D** este corecta. La fiecare apel, functia face doua apeluri recursive de dimensiune `n - 1`.\n\nRecurenta este:\n\n```text\nT(n) = 2T(n - 1) + O(1)\n```\n\nAceasta duce la o crestere exponentiala:\n\n```text\nO(2^n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recursivitate exponentiala.",
      "Raspunsul corect este D: O(2^n)."
    ],
    "keyRule": "Concept verificat: Recursivitate exponentiala.",
    "wrong": {
      "A": "nu exista un singur apel recursiv, ci doua.",
      "B": "numarul de apeluri creste mai repede decat patratic.",
      "C": "dimensiunea nu se injumatateste."
    }
  },
  {
    "id": "pa-50",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, contraexemplu",
    "difficulty": "greu",
    "prompt": "Se dau monedele:\n\n```text\n1, 4, 5\n```\n\nPentru suma `8`, strategia greedy care alege mereu cea mai mare moneda posibila produce:",
    "options": [
      [
        "A",
        "`4 + 4`, adica 2 monede"
      ],
      [
        "B",
        "`5 + 1 + 1 + 1`, adica 4 monede"
      ],
      [
        "C",
        "`1 + 1 + 1 + 1 + 1 + 1 + 1 + 1`, adica 8 monede"
      ],
      [
        "D",
        "Nu poate forma suma 8"
      ]
    ],
    "answer": "B",
    "correctText": "`5 + 1 + 1 + 1`, adica 4 monede",
    "explanation": "Varianta **B** este corecta. Greedy alege mai intai moneda 5, deoarece este cea mai mare moneda care nu depaseste suma 8. Raman 3, care pot fi formati doar cu monede de 1.\n\nRezultatul greedy este:\n\n```text\n5 + 1 + 1 + 1 = 8\n```\n\nadica 4 monede.\n\nObservatie importanta: solutia optima este `4 + 4`, adica 2 monede. Deci greedy nu este optim pentru acest sistem de monede.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, contraexemplu.",
      "Raspunsul corect este B: `5 + 1 + 1 + 1`, adica 4 monede."
    ],
    "keyRule": "Concept verificat: Greedy, contraexemplu.",
    "wrong": {
      "A": "este solutia optima, dar nu este solutia produsa de greedy.",
      "C": "greedy alege moneda 5, nu doar monede de 1.",
      "D": "suma 8 poate fi formata."
    }
  },
  {
    "id": "pa-51",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, memoization",
    "difficulty": "usor",
    "prompt": "In programarea dinamica, tehnica memoization presupune:",
    "options": [
      [
        "A",
        "Sortarea datelor inainte de procesare"
      ],
      [
        "B",
        "Memorarea rezultatelor subproblemelor pentru a evita recalcularea lor"
      ],
      [
        "C",
        "Alegerea celei mai bune variante locale la fiecare pas"
      ],
      [
        "D",
        "Generarea tuturor solutiilor posibile"
      ]
    ],
    "answer": "B",
    "correctText": "Memorarea rezultatelor subproblemelor pentru a evita recalcularea lor",
    "explanation": "Varianta **B** este corecta. Memoization inseamna ca rezultatul unei subprobleme este salvat dupa prima calculare. Daca aceeasi subproblema apare din nou, rezultatul este luat direct din memorie.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, memoization.",
      "Raspunsul corect este B: Memorarea rezultatelor subproblemelor pentru a evita recalcularea lor."
    ],
    "keyRule": "Concept verificat: Programare dinamica, memoization.",
    "wrong": {
      "A": "sortarea nu este esenta memoization-ului.",
      "C": "descrie metoda greedy.",
      "D": "descrie brute force sau backtracking, nu memoization."
    }
  },
  {
    "id": "pa-52",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica pe triunghi",
    "difficulty": "mediu",
    "prompt": "Se considera problema gasirii sumei maxime intr-un triunghi de numere:\n\n```text\n       5\n      9 6\n     4 6 8\n    0 7 1 5\n```\n\nLa fiecare pas se poate merge pe linia urmatoare fie pe aceeasi coloana, fie pe coloana imediat urmatoare. Care este suma maxima?",
    "options": [
      [
        "A",
        "20"
      ],
      [
        "B",
        "25"
      ],
      [
        "C",
        "27"
      ],
      [
        "D",
        "30"
      ]
    ],
    "answer": "C",
    "correctText": "27",
    "explanation": "Varianta **C** este corecta. Calculam traseele posibile sau aplicam programare dinamica.\n\nUn traseu maxim este:\n\n```text\n5 -> 9 -> 6 -> 7\n```\n\nSuma este:\n\n```text\n5 + 9 + 6 + 7 = 27\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica pe triunghi.",
      "Raspunsul corect este C: 27."
    ],
    "keyRule": "Concept verificat: Programare dinamica pe triunghi.",
    "wrong": {
      "A": "este prea mica; exista trasee cu suma mai mare.",
      "B": "este aproape, dar nu este maximul.",
      "D": "este imposibila pentru acest triunghi respectand regulile de deplasare."
    }
  },
  {
    "id": "pa-53",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate, diferenta intre verificari si afisari",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul fragment:\n\n```text\npentru i <- 1, n executa\n    pentru j <- 1, n executa\n        daca i = j atunci\n            afiseaza i\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(1)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta. Chiar daca afisarea se face doar cand `i = j`, conditia este verificata pentru toate perechile `(i, j)`.\n\nAvem:\n\n```text\nn * n = n²\n```\n\nverificari.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate, diferenta intre verificari si afisari.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Complexitate, diferenta intre verificari si afisari.",
    "wrong": {
      "A": "numarul de afisari este `n`, dar numarul de verificari este `n²`.",
      "B": "nu exista o crestere logaritmica.",
      "D": "algoritmul depinde de `n`."
    }
  },
  {
    "id": "pa-54",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, Merge Sort",
    "difficulty": "usor",
    "prompt": "Se considera algoritmul Merge Sort. Etapa de interclasare a doua siruri sortate, cu lungimi totale `n`, are complexitatea:",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n)",
    "explanation": "Varianta **C** este corecta. Interclasarea a doua siruri sortate presupune parcurgerea elementelor celor doua siruri si plasarea lor in ordine.\n\nFiecare element este analizat cel mult o data, deci complexitatea este:\n\n```text\nO(n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, Merge Sort.",
      "Raspunsul corect este C: O(n)."
    ],
    "keyRule": "Concept verificat: Divide et Impera, Merge Sort.",
    "wrong": {
      "A": "trebuie prelucrate elementele.",
      "B": "nu se injumatateste problema in etapa de interclasare.",
      "D": "nu se compara fiecare element cu toate celelalte."
    }
  },
  {
    "id": "pa-55",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, complexitate exponentiala",
    "difficulty": "mediu",
    "prompt": "Se considera o problema rezolvata prin backtracking. Daca la fiecare dintre cele `n` niveluri exista cel mult 3 alegeri, atunci numarul maxim de ramuri generate este de ordin:",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n³)"
      ],
      [
        "C",
        "O(3^n)"
      ],
      [
        "D",
        "O(log n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(3^n)",
    "explanation": "Varianta **C** este corecta. Daca la fiecare nivel exista cel mult 3 alegeri si avem `n` niveluri, numarul total de posibilitati poate ajunge la:\n\n```text\n3 * 3 * ... * 3 = 3^n\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, complexitate exponentiala.",
      "Raspunsul corect este C: O(3^n)."
    ],
    "keyRule": "Concept verificat: Backtracking, complexitate exponentiala.",
    "wrong": {
      "A": "numarul de combinatii creste mult mai repede.",
      "B": "`n³` inseamna crestere polinomiala, nu exponentiala.",
      "D": "nu exista injumatatire a problemei."
    }
  },
  {
    "id": "pa-56",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, activitati compatibile",
    "difficulty": "mediu",
    "prompt": "Se considera problema selectarii unui numar maxim de activitati compatibile. Activitatile sunt:\n\n```text\nA1: [1, 4]\nA2: [3, 5]\nA3: [0, 6]\nA4: [5, 7]\nA5: [8, 9]\nA6: [5, 9]\n```\n\nFolosind strategia greedy corecta, cate activitati se pot selecta?",
    "options": [
      [
        "A",
        "2"
      ],
      [
        "B",
        "3"
      ],
      [
        "C",
        "4"
      ],
      [
        "D",
        "5"
      ]
    ],
    "answer": "B",
    "correctText": "3",
    "explanation": "Varianta **B** este corecta. Sortam activitatile dupa timpul de terminare:\n\n```text\nA1: [1, 4]\nA2: [3, 5]\nA3: [0, 6]\nA4: [5, 7]\nA5: [8, 9]\nA6: [5, 9]\n```\n\nAlegem:\n\n```text\nA1 [1, 4]\nA4 [5, 7]\nA5 [8, 9]\n```\n\nDeci se pot selecta 3 activitati compatibile.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, activitati compatibile.",
      "Raspunsul corect este B: 3."
    ],
    "keyRule": "Concept verificat: Greedy, activitati compatibile.",
    "wrong": {
      "A": "putem selecta cel putin 3.",
      "C": "nu exista 4 activitati care sa nu se suprapuna.",
      "D": "este imposibil sa alegem 5 activitati compatibile din aceste intervale."
    }
  },
  {
    "id": "pa-57",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, coin change",
    "difficulty": "mediu",
    "prompt": "Se considera problema determinarii numarului minim de monede pentru o suma `S`, folosind monede cu valori arbitrare. O solutie sigura pentru toate sistemele de monede este:",
    "options": [
      [
        "A",
        "Greedy, mereu moneda cea mai mare"
      ],
      [
        "B",
        "Programare dinamica"
      ],
      [
        "C",
        "Alegerea monedei celei mai mici"
      ],
      [
        "D",
        "Cautare binara"
      ]
    ],
    "answer": "B",
    "correctText": "Programare dinamica",
    "explanation": "Varianta **B** este corecta. Pentru sisteme arbitrare de monede, greedy nu garanteaza intotdeauna numarul minim de monede. Programarea dinamica poate calcula optimul pentru fiecare suma de la `0` la `S`.\n\nO relatie posibila este:\n\n```text\ndp[x] = 1 + min(dp[x - moneda])\n```\n\npentru toate monedele care nu depasesc suma `x`.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, coin change.",
      "Raspunsul corect este B: Programare dinamica."
    ],
    "keyRule": "Concept verificat: Programare dinamica, coin change.",
    "wrong": {
      "A": "greedy poate da solutii neoptime.",
      "C": "moneda cea mai mica poate produce foarte multe monede.",
      "D": "cautarea binara nu construieste combinatii de monede."
    }
  },
  {
    "id": "pa-58",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente, Divide et Impera",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul pseudocod:\n\n```text\nfunctie f(n):\n    daca n <= 1 atunci returneaza 1\n    x <- f(n/2)\n    y <- f(n/2)\n    pentru i <- 1, n executa\n        afiseaza i\n    returneaza x + y\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n log n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n log n)",
    "explanation": "Varianta **C** este corecta. Recurenta este:\n\n```text\nT(n) = 2T(n/2) + O(n)\n```\n\nLa fiecare nivel al recursiei, costul total al buclelor este `O(n)`, iar numarul de niveluri este `O(log n)`.\n\nDeci totalul este:\n\n```text\nO(n log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente, Divide et Impera.",
      "Raspunsul corect este C: O(n log n)."
    ],
    "keyRule": "Concept verificat: Recurente, Divide et Impera.",
    "wrong": {
      "A": "exista mai multe niveluri recursive.",
      "B": "fiecare nivel are cost liniar.",
      "D": "impartirea problemei impiedica o crestere patratic pura."
    }
  },
  {
    "id": "pa-59",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, submultimi",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul pseudocod pentru generarea submultimilor:\n\n```text\nfunctie gen(k):\n    daca k = n + 1 atunci\n        afiseaza solutia\n    altfel\n        x[k] <- 0\n        gen(k + 1)\n        x[k] <- 1\n        gen(k + 1)\n```\n\nCate solutii sunt afisate?",
    "options": [
      [
        "A",
        "n"
      ],
      [
        "B",
        "n²"
      ],
      [
        "C",
        "2^n"
      ],
      [
        "D",
        "n!"
      ]
    ],
    "answer": "C",
    "correctText": "2^n",
    "explanation": "Varianta **C** este corecta. Pentru fiecare pozitie `k`, exista doua alegeri:\n\n```text\n0 = elementul nu este inclus\n1 = elementul este inclus\n```\n\nPentru `n` elemente, numarul total de combinatii binare este:\n\n```text\n2^n\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, submultimi.",
      "Raspunsul corect este C: 2^n."
    ],
    "keyRule": "Concept verificat: Backtracking, submultimi.",
    "wrong": {
      "A": "fiecare element genereaza doua posibilitati, nu una.",
      "B": "numarul creste exponential, nu patratic.",
      "D": "`n!` reprezinta permutari, nu submultimi."
    }
  },
  {
    "id": "pa-60",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate combinata liniar-logaritmica",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul fragment:\n\n```text\ni <- n\ncat timp i > 1 executa\n    pentru j <- 1, n executa\n        afiseaza i, j\n    i <- i / 2\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(log n)"
      ],
      [
        "B",
        "O(n)"
      ],
      [
        "C",
        "O(n log n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n log n)",
    "explanation": "Varianta **C** este corecta. Bucla `cat timp` se executa de aproximativ `log n` ori, deoarece `i` se injumatateste la fiecare pas.\n\nPentru fiecare executie a buclei externe, bucla `pentru j` se executa de `n` ori.\n\nTotal:\n\n```text\nO(n * log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate combinata liniar-logaritmica.",
      "Raspunsul corect este C: O(n log n)."
    ],
    "keyRule": "Concept verificat: Complexitate combinata liniar-logaritmica.",
    "wrong": {
      "A": "ignora bucla interioara de `n` pasi.",
      "B": "bucla exterioara se repeta logaritmic.",
      "D": "bucla exterioara nu se executa de `n` ori."
    }
  },
  {
    "id": "pa-61",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate, bucle imbricate",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul fragment de pseudocod:\n\n```text\ns <- 0\npentru i <- 1, n executa\n    pentru j <- 1, n executa\n        daca j mod i = 0 atunci\n            s <- s + 1\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta deoarece, indiferent de cate ori conditia `j mod i = 0` este adevarata, ea este verificata pentru fiecare pereche `(i, j)`.\n\nAvem doua bucle imbricate, fiecare de la `1` la `n`:\n\n```text\nn * n = n²\n```\n\nDeci complexitatea este `O(n²)`.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate, bucle imbricate.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Complexitate, bucle imbricate.",
    "wrong": {
      "A": "algoritmul nu face o singura parcurgere.",
      "B": "nu apare o injumatatire sau multiplicare logaritmica.",
      "D": "nu exista generare exponentiala de posibilitati."
    }
  },
  {
    "id": "pa-62",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate, suma armonica",
    "difficulty": "greu",
    "prompt": "Se considera urmatorul fragment:\n\n```text\ns <- 0\npentru i <- 1, n executa\n    j <- i\n    cat timp j <= n executa\n        s <- s + 1\n        j <- j + i\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(log n)"
      ]
    ],
    "answer": "B",
    "correctText": "O(n log n)",
    "explanation": "Varianta **B** este corecta. Pentru un `i` fix, variabila `j` ia valori:\n\n```text\ni, 2i, 3i, 4i, ...\n```\n\npana la `n`. Deci bucla interioara se executa aproximativ `n/i` ori.\n\nTotalul este:\n\n```text\nn/1 + n/2 + n/3 + ... + n/n\n```\n\nAdica:\n\n```text\nn * (1 + 1/2 + 1/3 + ... + 1/n)\n```\n\nSuma armonica este de ordin `log n`, deci complexitatea este:\n\n```text\nO(n log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate, suma armonica.",
      "Raspunsul corect este B: O(n log n)."
    ],
    "keyRule": "Concept verificat: Complexitate, suma armonica.",
    "wrong": {
      "A": "totalul depaseste o simpla parcurgere.",
      "C": "bucla interioara nu se executa de `n` ori pentru fiecare `i`.",
      "D": "exista o bucla exterioara de `n` pasi."
    }
  },
  {
    "id": "pa-63",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, Kadane",
    "difficulty": "mediu",
    "prompt": "Se considera vectorul:\n\n```text\nv = [3, -2, 5, -1, 6, -3]\n```\n\nCare este suma maxima a unei subsecvente contigue?",
    "options": [
      [
        "A",
        "8"
      ],
      [
        "B",
        "10"
      ],
      [
        "C",
        "11"
      ],
      [
        "D",
        "14"
      ]
    ],
    "answer": "C",
    "correctText": "11",
    "explanation": "Varianta **C** este corecta. Subsecventa contigua cu suma maxima este:\n\n```text\n3, -2, 5, -1, 6\n```\n\nSuma este:\n\n```text\n3 - 2 + 5 - 1 + 6 = 11\n```\n\nAceasta este problema sumei maxime a unei subsecvente contigue, rezolvabila eficient cu algoritmul lui Kadane in `O(n)`.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, Kadane.",
      "Raspunsul corect este C: 11."
    ],
    "keyRule": "Concept verificat: Programare dinamica, Kadane.",
    "wrong": {
      "A": "este o suma posibila, dar nu maxima.",
      "B": "este aproape, dar exista suma 11.",
      "D": "suma tuturor elementelor este `8`, iar nu exista subsecventa contigua cu suma 14."
    }
  },
  {
    "id": "pa-64",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, exponentiere rapida",
    "difficulty": "mediu",
    "prompt": "Se considera problema calculului lui `a^n`. Care metoda este mai eficienta pentru valori mari ale lui `n`?",
    "options": [
      [
        "A",
        "Inmultirea lui `a` cu el insusi de `n` ori"
      ],
      [
        "B",
        "Exponentiere rapida prin injumatatirea exponentului"
      ],
      [
        "C",
        "Sortarea valorilor intermediare"
      ],
      [
        "D",
        "Backtracking"
      ]
    ],
    "answer": "B",
    "correctText": "Exponentiere rapida prin injumatatirea exponentului",
    "explanation": "Varianta **B** este corecta. Exponentierea rapida foloseste ideea:\n\n```text\na^n = (a^(n/2))^2, daca n este par\na^n = a * a^(n-1), daca n este impar\n```\n\nPrin injumatatirea exponentului, complexitatea devine:\n\n```text\nO(log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, exponentiere rapida.",
      "Raspunsul corect este B: Exponentiere rapida prin injumatatirea exponentului."
    ],
    "keyRule": "Concept verificat: Divide et Impera, exponentiere rapida.",
    "wrong": {
      "A": "este corecta ca rezultat, dar are complexitate `O(n)`, deci este mai lenta.",
      "C": "sortarea nu ajuta la calculul puterii.",
      "D": "nu avem o problema de cautare a solutiilor."
    }
  },
  {
    "id": "pa-65",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recursivitate, complexitate logaritmica",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul algoritm recursiv:\n\n```text\nfunctie f(n):\n    daca n <= 1 atunci returneaza 1\n    returneaza f(n / 3) + 1\n```\n\nCare este complexitatea?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n log n)"
      ]
    ],
    "answer": "B",
    "correctText": "O(log n)",
    "explanation": "Varianta **B** este corecta. La fiecare apel, valoarea lui `n` se imparte la 3:\n\n```text\nn, n/3, n/9, n/27, ...\n```\n\nNumarul de pasi pana cand ajungem la 1 este `log3 n`.\n\nIn notatia Big-O, baza logaritmului nu conteaza, deci:\n\n```text\nO(log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recursivitate, complexitate logaritmica.",
      "Raspunsul corect este B: O(log n)."
    ],
    "keyRule": "Concept verificat: Recursivitate, complexitate logaritmica.",
    "wrong": {
      "A": "numarul de apeluri creste cu `n`.",
      "C": "nu scadem cu 1, ci impartim la 3.",
      "D": "nu exista cost liniar la fiecare nivel."
    }
  },
  {
    "id": "pa-66",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, LIS",
    "difficulty": "mediu",
    "prompt": "Se considera sirul:\n\n```text\nv = [10, 22, 9, 33, 21, 50, 41, 60]\n```\n\nCare este lungimea celui mai lung subsir crescator, nu neaparat contiguu?",
    "options": [
      [
        "A",
        "3"
      ],
      [
        "B",
        "4"
      ],
      [
        "C",
        "5"
      ],
      [
        "D",
        "6"
      ]
    ],
    "answer": "C",
    "correctText": "5",
    "explanation": "Varianta **C** este corecta. Un subsir crescator de lungime 5 este:\n\n```text\n10, 22, 33, 50, 60\n```\n\nsau:\n\n```text\n10, 22, 33, 41, 60\n```\n\nNu trebuie ca elementele sa fie consecutive in vector, ci doar sa respecte ordinea si sa fie crescatoare.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, LIS.",
      "Raspunsul corect este C: 5."
    ],
    "keyRule": "Concept verificat: Programare dinamica, LIS.",
    "wrong": {
      "A": "exista subsiruri crescatoare mai lungi.",
      "B": "putem construi un subsir de lungime 5.",
      "D": "nu exista 6 elemente in ordine crescatoare in acest vector."
    }
  },
  {
    "id": "pa-67",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, activitati compatibile",
    "difficulty": "mediu",
    "prompt": "Se considera problema alegerii activitatilor compatibile:\n\n```text\nA1: [0, 2]\nA2: [1, 4]\nA3: [3, 5]\nA4: [4, 7]\nA5: [6, 8]\nA6: [8, 9]\n```\n\nFolosind strategia greedy corecta, care este o selectie maxima?",
    "options": [
      [
        "A",
        "A2, A4, A6"
      ],
      [
        "B",
        "A1, A3, A5, A6"
      ],
      [
        "C",
        "A1, A2, A3"
      ],
      [
        "D",
        "A3, A4, A5"
      ]
    ],
    "answer": "B",
    "correctText": "A1, A3, A5, A6",
    "explanation": "Varianta **B** este corecta. Strategia greedy corecta alege activitatea care se termina cel mai devreme.\n\nAlegem:\n\n```text\nA1: [0, 2]\nA3: [3, 5]\nA5: [6, 8]\nA6: [8, 9]\n```\n\nAceste activitati nu se suprapun si sunt 4 la numar.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, activitati compatibile.",
      "Raspunsul corect este B: A1, A3, A5, A6."
    ],
    "keyRule": "Concept verificat: Greedy, activitati compatibile.",
    "wrong": {
      "A": "contine doar 3 activitati, deci nu este maxima.",
      "C": "A1 si A2 se suprapun.",
      "D": "A3 si A4 se suprapun, iar A4 si A5 se suprapun."
    }
  },
  {
    "id": "pa-68",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, rucsac 0/1",
    "difficulty": "mediu",
    "prompt": "Se considera problema rucsacului 0/1. Avem obiectele:\n\n```text\nObiect 1: greutate 2, valoare 3\nObiect 2: greutate 3, valoare 4\nObiect 3: greutate 4, valoare 5\nObiect 4: greutate 5, valoare 8\n```\n\nCapacitatea rucsacului este `5`. Care este valoarea maxima ce poate fi obtinuta?",
    "options": [
      [
        "A",
        "5"
      ],
      [
        "B",
        "7"
      ],
      [
        "C",
        "8"
      ],
      [
        "D",
        "9"
      ]
    ],
    "answer": "C",
    "correctText": "8",
    "explanation": "Varianta **C** este corecta. Putem lua obiectul 4, care are greutate 5 si valoare 8.\n\nAlte combinatii posibile:\n\n```text\nObiect 1 + Obiect 2 = greutate 5, valoare 7\nObiect 3 = greutate 4, valoare 5\nObiect 2 = greutate 3, valoare 4\n```\n\nValoarea maxima este deci 8.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, rucsac 0/1.",
      "Raspunsul corect este C: 8."
    ],
    "keyRule": "Concept verificat: Programare dinamica, rucsac 0/1.",
    "wrong": {
      "A": "este valoarea obiectului 3, dar nu este maxima.",
      "B": "este valoarea obiectelor 1 si 2, dar exista valoarea 8.",
      "D": "este imposibila pentru capacitatea 5 cu aceste obiecte."
    }
  },
  {
    "id": "pa-69",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, rucsac fractionar",
    "difficulty": "mediu",
    "prompt": "Se considera problema rucsacului fractionar. Avem obiectele:\n\n```text\nObiect 1: greutate 10, valoare 60\nObiect 2: greutate 20, valoare 100\nObiect 3: greutate 30, valoare 120\n```\n\nCapacitatea rucsacului este 50. Care este valoarea maxima obtinuta prin greedy fractionar?",
    "options": [
      [
        "A",
        "160"
      ],
      [
        "B",
        "180"
      ],
      [
        "C",
        "220"
      ],
      [
        "D",
        "240"
      ]
    ],
    "answer": "D",
    "correctText": "240",
    "explanation": "Varianta **D** este corecta. Calculam raportul valoare/greutate:\n\n```text\nObiect 1: 60/10 = 6\nObiect 2: 100/20 = 5\nObiect 3: 120/30 = 4\n```\n\nAlegem mai intai obiectul 1 si obiectul 2:\n\n```text\ngreutate = 10 + 20 = 30\nvaloare = 60 + 100 = 160\n```\n\nMai raman 20 unitati de greutate. Luam `20/30` din obiectul 3:\n\n```text\nvaloare = (20/30) * 120 = 80\n```\n\nValoarea totala:\n\n```text\n160 + 80 = 240\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, rucsac fractionar.",
      "Raspunsul corect este D: 240."
    ],
    "keyRule": "Concept verificat: Greedy, rucsac fractionar.",
    "wrong": {
      "A": "ar fi valoarea obiectelor 1 si 2, dar nu foloseste toata capacitatea.",
      "B": "si **C** sunt valori mai mici decat maximul obtinut prin fractionare."
    }
  },
  {
    "id": "pa-70",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recursivitate, suma aritmetica",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul pseudocod:\n\n```text\nfunctie f(n):\n    daca n = 0 atunci returneaza\n    pentru i <- 1, n executa\n        afiseaza i\n    f(n - 1)\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta. La primul apel se executa o bucla de `n` pasi, apoi una de `n-1`, apoi de `n-2` etc.\n\nTotalul este:\n\n```text\nn + (n - 1) + (n - 2) + ... + 1 = n(n+1)/2\n```\n\nDeci complexitatea este:\n\n```text\nO(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recursivitate, suma aritmetica.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Recursivitate, suma aritmetica.",
    "wrong": {
      "A": "nu exista doar o singura bucla de `n` pasi.",
      "B": "problema nu se injumatateste.",
      "D": "exista un singur apel recursiv, nu ramificare exponentiala."
    }
  },
  {
    "id": "pa-71",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recursivitate exponentiala, Fibonacci",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul algoritm:\n\n```text\nfunctie f(n):\n    daca n <= 1 atunci returneaza 1\n    returneaza f(n - 1) + f(n - 2)\n```\n\nFara memoization, complexitatea timpului de executie este aproximativ:",
    "options": [
      [
        "A",
        "O(log n)"
      ],
      [
        "B",
        "O(n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "D",
    "correctText": "O(2^n)",
    "explanation": "Varianta **D** este corecta. Algoritmul calculeaza Fibonacci recursiv naiv. Aceleasi valori sunt recalculate de multe ori.\n\nDe exemplu, pentru `f(5)`, se calculeaza `f(3)` in mai multe ramuri.\n\nComplexitatea este exponentiala, aproximativ:\n\n```text\nO(2^n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recursivitate exponentiala, Fibonacci.",
      "Raspunsul corect este D: O(2^n)."
    ],
    "keyRule": "Concept verificat: Recursivitate exponentiala, Fibonacci.",
    "wrong": {
      "A": "problema nu se injumatateste.",
      "B": "ar fi posibila cu programare dinamica, nu cu recursivitate naiva.",
      "C": "este prea mica pentru numarul de apeluri generate."
    }
  },
  {
    "id": "pa-72",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, memoization",
    "difficulty": "usor",
    "prompt": "Daca algoritmul Fibonacci din intrebarea anterioara este modificat astfel incat rezultatele intermediare sa fie memorate, complexitatea devine:",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n)",
    "explanation": "Varianta **C** este corecta. Cu memoization, fiecare valoare `f(0), f(1), ..., f(n)` este calculata o singura data.\n\nAstfel, in loc sa avem foarte multe recalculari, avem `n + 1` subprobleme distincte.\n\nComplexitatea devine:\n\n```text\nO(n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, memoization.",
      "Raspunsul corect este C: O(n)."
    ],
    "keyRule": "Concept verificat: Programare dinamica, memoization.",
    "wrong": {
      "A": "trebuie calculate mai multe valori.",
      "B": "nu se injumatateste problema.",
      "D": "nu avem doua bucle imbricate sau tabel patratic."
    }
  },
  {
    "id": "pa-73",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Combinatorica, DP pe matrice",
    "difficulty": "greu",
    "prompt": "Se considera problema determinarii unui drum de la coltul stanga-sus la coltul dreapta-jos intr-o matrice `n x m`, avand voie sa ne deplasam doar in jos sau la dreapta. Cate drumuri exista, in general, daca nu exista obstacole?",
    "options": [
      [
        "A",
        "`n + m`"
      ],
      [
        "B",
        "`n * m`"
      ],
      [
        "C",
        "`C(n + m - 2, n - 1)`"
      ],
      [
        "D",
        "`2^(n*m)`"
      ]
    ],
    "answer": "C",
    "correctText": "`C(n + m - 2, n - 1)`",
    "explanation": "Varianta **C** este corecta. Pentru a ajunge din coltul stanga-sus in coltul dreapta-jos, trebuie sa facem:\n\n```text\nn - 1 pasi in jos\nm - 1 pasi la dreapta\n```\n\nIn total:\n\n```text\nn + m - 2 pasi\n```\n\nTrebuie sa alegem pozitiile celor `n - 1` pasi in jos, deci:\n\n```text\nC(n + m - 2, n - 1)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Combinatorica, DP pe matrice.",
      "Raspunsul corect este C: `C(n + m - 2, n - 1)`."
    ],
    "keyRule": "Concept verificat: Combinatorica, DP pe matrice.",
    "wrong": {
      "A": "numarul de drumuri nu este doar suma dimensiunilor.",
      "B": "reprezinta numarul de celule, nu numarul de drumuri.",
      "D": "este prea mare si nu descrie restrictia de deplasare doar jos/dreapta."
    }
  },
  {
    "id": "pa-74",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica pe matrice",
    "difficulty": "mediu",
    "prompt": "Se considera urmatoarea matrice de costuri:\n\n```text\n1  3  1\n1  5  1\n4  2  1\n```\n\nPornind din coltul stanga-sus si ajungand in coltul dreapta-jos, avand voie doar jos sau dreapta, care este suma minima a unui drum?",
    "options": [
      [
        "A",
        "5"
      ],
      [
        "B",
        "7"
      ],
      [
        "C",
        "9"
      ],
      [
        "D",
        "11"
      ]
    ],
    "answer": "B",
    "correctText": "7",
    "explanation": "Varianta **B** este corecta. Un drum minim este:\n\n```text\n1 -> 3 -> 1 -> 1 -> 1\n```\n\nSuma este:\n\n```text\n1 + 3 + 1 + 1 + 1 = 7\n```\n\nSe poate verifica prin programare dinamica:\n\n```text\ndp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1])\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica pe matrice.",
      "Raspunsul corect este B: 7."
    ],
    "keyRule": "Concept verificat: Programare dinamica pe matrice.",
    "wrong": {
      "A": "este imposibila deoarece orice drum contine 5 celule, iar suma minima nu poate ajunge la 5 cu aceasta matrice.",
      "C": "este o suma posibila, dar nu minima.",
      "D": "este mai mare decat minimul."
    }
  },
  {
    "id": "pa-75",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, combinari",
    "difficulty": "usor",
    "prompt": "Se considera urmatoarea problema: se dau `n` numere si se cere sa se afiseze toate combinarile de `k` elemente. Ce metoda este naturala?",
    "options": [
      [
        "A",
        "Backtracking"
      ],
      [
        "B",
        "Cautare binara"
      ],
      [
        "C",
        "Dijkstra"
      ],
      [
        "D",
        "Merge Sort"
      ]
    ],
    "answer": "A",
    "correctText": "Backtracking",
    "explanation": "Varianta **A** este corecta. Generarea combinarilor se face natural prin backtracking, alegand elementele pe rand si respectand ordinea pentru a evita duplicatele.\n\nPentru combinari, ordinea elementelor nu conteaza.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, combinari.",
      "Raspunsul corect este A: Backtracking."
    ],
    "keyRule": "Concept verificat: Backtracking, combinari.",
    "wrong": {
      "B": "cautarea binara cauta o valoare intr-un sir sortat.",
      "C": "Dijkstra rezolva drumuri minime in grafuri cu ponderi nenegative.",
      "D": "Merge Sort sorteaza, nu genereaza combinari."
    }
  },
  {
    "id": "pa-76",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, combinatorica",
    "difficulty": "usor",
    "prompt": "Cate combinari de 5 elemente luate cate 2 exista?",
    "options": [
      [
        "A",
        "5"
      ],
      [
        "B",
        "10"
      ],
      [
        "C",
        "20"
      ],
      [
        "D",
        "25"
      ]
    ],
    "answer": "B",
    "correctText": "10",
    "explanation": "Varianta **B** este corecta. Numarul de combinari este:\n\n```text\nC(5, 2) = 5! / (2! * 3!)\n```\n\nCalculam:\n\n```text\nC(5, 2) = (5 * 4) / 2 = 10\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, combinatorica.",
      "Raspunsul corect este B: 10."
    ],
    "keyRule": "Concept verificat: Backtracking, combinatorica.",
    "wrong": {
      "A": "este prea mic; ar insemna alegerea unui singur element.",
      "C": "ar fi numarul de aranjamente `A(5, 2)`, unde ordinea conteaza.",
      "D": "ar aparea daca am avea 5 optiuni pentru prima pozitie si 5 pentru a doua cu repetitie, dar nu este cazul."
    }
  },
  {
    "id": "pa-77",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking cu restrictii",
    "difficulty": "mediu",
    "prompt": "Se considera problema generarii tuturor sirurilor binare de lungime `n` care nu contin doua valori de `1` consecutive. Pentru `n = 3`, cate siruri valide exista?",
    "options": [
      [
        "A",
        "3"
      ],
      [
        "B",
        "4"
      ],
      [
        "C",
        "5"
      ],
      [
        "D",
        "8"
      ]
    ],
    "answer": "C",
    "correctText": "5",
    "explanation": "Varianta **C** este corecta. Sirurile binare de lungime 3 sunt:\n\n```text\n000\n001\n010\n011\n100\n101\n110\n111\n```\n\nEliminam sirurile care contin `11`:\n\n```text\n011\n110\n111\n```\n\nRaman:\n\n```text\n000, 001, 010, 100, 101\n```\n\nDeci sunt 5 siruri valide.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking cu restrictii.",
      "Raspunsul corect este C: 5."
    ],
    "keyRule": "Concept verificat: Backtracking cu restrictii.",
    "wrong": {
      "A": "este prea mic.",
      "B": "omite un sir valid.",
      "D": "reprezinta toate sirurile binare de lungime 3, fara restrictie."
    }
  },
  {
    "id": "pa-78",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recursivitate, algoritmul lui Euclid",
    "difficulty": "usor",
    "prompt": "Se considera problema gasirii celui mai mare divizor comun al numerelor `a` si `b`. Algoritmul lui Euclid foloseste relatia:",
    "options": [
      [
        "A",
        "`cmmdc(a, b) = cmmdc(b, a mod b)`"
      ],
      [
        "B",
        "`cmmdc(a, b) = a + b`"
      ],
      [
        "C",
        "`cmmdc(a, b) = a * b`"
      ],
      [
        "D",
        "`cmmdc(a, b) = cmmdc(a - 1, b - 1)`"
      ]
    ],
    "answer": "A",
    "correctText": "`cmmdc(a, b) = cmmdc(b, a mod b)`",
    "explanation": "Varianta **A** este corecta. Algoritmul lui Euclid se bazeaza pe faptul ca:\n\n```text\ncmmdc(a, b) = cmmdc(b, a mod b)\n```\n\npana cand `b = 0`.\n\nAtunci rezultatul este `a`.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recursivitate, algoritmul lui Euclid.",
      "Raspunsul corect este A: `cmmdc(a, b) = cmmdc(b, a mod b)`."
    ],
    "keyRule": "Concept verificat: Recursivitate, algoritmul lui Euclid.",
    "wrong": {
      "B": "suma numerelor nu da cmmdc.",
      "C": "produsul numerelor nu da cmmdc.",
      "D": "scaderea simultana cu 1 nu pastreaza in general cmmdc-ul."
    }
  },
  {
    "id": "pa-79",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Algoritmul lui Euclid, complexitate",
    "difficulty": "mediu",
    "prompt": "Care este complexitatea algoritmului lui Euclid folosind operatia modulo?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log min(a, b))"
      ],
      [
        "C",
        "O(a * b)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "B",
    "correctText": "O(log min(a, b))",
    "explanation": "Varianta **B** este corecta. Algoritmul lui Euclid reduce rapid dimensiunea numerelor. In cel mai rau caz, comportamentul este legat de numere consecutive Fibonacci, iar numarul de pasi este logaritmic in valoarea mai mica.\n\nComplexitatea este:\n\n```text\nO(log min(a, b))\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Algoritmul lui Euclid, complexitate.",
      "Raspunsul corect este B: O(log min(a, b))."
    ],
    "keyRule": "Concept verificat: Algoritmul lui Euclid, complexitate.",
    "wrong": {
      "A": "numarul de pasi depinde de valori.",
      "C": "algoritmul nu verifica toate perechile de valori.",
      "D": "nu exista ramificare exponentiala."
    }
  },
  {
    "id": "pa-80",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente, Teorema Master",
    "difficulty": "greu",
    "prompt": "Se considera urmatorul algoritm:\n\n```text\nfunctie f(n):\n    daca n <= 1 atunci returneaza 1\n    pentru i <- 1, n executa\n        afiseaza i\n    returneaza f(n/2) + f(n/2) + f(n/2)\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n^log2 3)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n^log2 3)",
    "explanation": "Varianta **C** este corecta. Recurenta este:\n\n```text\nT(n) = 3T(n/2) + n\n```\n\nAplicam Teorema Master:\n\n```text\na = 3\nb = 2\nf(n) = n\n```\n\nCalculam:\n\n```text\nn^(log_b a) = n^(log2 3) ≈ n^1.585\n```\n\nDeoarece `n` este mai mic decat `n^log2 3`, domina partea recursiva.\n\nDeci:\n\n```text\nT(n) = O(n^log2 3)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente, Teorema Master.",
      "Raspunsul corect este C: O(n^log2 3)."
    ],
    "keyRule": "Concept verificat: Recurente, Teorema Master.",
    "wrong": {
      "A": "exista trei apeluri recursive.",
      "B": "ar fi corecta pentru `2T(n/2) + n`, nu pentru `3T(n/2) + n`.",
      "D": "este prea mare; complexitatea este subpatratica, aproximativ `n^1.585`."
    }
  },
  {
    "id": "pa-81",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate, tehnica celor doi indici",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul fragment de pseudocod:\n\n```text\ni <- 0\nj <- n - 1\n\ncat timp i < j executa\n    daca v[i] <= v[j] atunci\n        i <- i + 1\n    altfel\n        j <- j - 1\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n)",
    "explanation": "Varianta **C** este corecta deoarece la fiecare pas fie creste `i`, fie scade `j`. Initial, distanta dintre `i` si `j` este aproximativ `n`. Dupa fiecare iteratie, aceasta distanta scade cu 1.\n\nDeci bucla se poate executa de cel mult `n - 1` ori.\n\nComplexitatea este:\n\n```text\nO(n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate, tehnica celor doi indici.",
      "Raspunsul corect este C: O(n)."
    ],
    "keyRule": "Concept verificat: Complexitate, tehnica celor doi indici.",
    "wrong": {
      "A": "numarul de pasi depinde de `n`.",
      "B": "nu se injumatateste intervalul.",
      "D": "nu exista doua bucle imbricate si nici reveniri asupra elementelor."
    }
  },
  {
    "id": "pa-82",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitatea algoritmilor, bucle dependente",
    "difficulty": "greu",
    "prompt": "Se considera urmatorul fragment:\n\n```text\ns <- 0\npentru i <- 1, n executa\n    pentru j <- 1, i executa\n        pentru k <- 1, j executa\n            s <- s + 1\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n²)"
      ],
      [
        "C",
        "O(n³)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n³)",
    "explanation": "Varianta **C** este corecta. Pentru fiecare `i`, bucla dupa `j` merge de la `1` la `i`, iar pentru fiecare `j`, bucla dupa `k` merge de la `1` la `j`.\n\nNumarul total de pasi este:\n\n```text\n1 + (1 + 2) + (1 + 2 + 3) + ... + (1 + 2 + ... + n)\n```\n\nAceasta suma este de ordin cubic:\n\n```text\nO(n³)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitatea algoritmilor, bucle dependente.",
      "Raspunsul corect este C: O(n³)."
    ],
    "keyRule": "Concept verificat: Complexitatea algoritmilor, bucle dependente.",
    "wrong": {
      "A": "avem mai multe niveluri de iteratie.",
      "B": "suma triunghiulara este repetata pentru fiecare `i`.",
      "D": "nu exista ramificare exponentiala."
    }
  },
  {
    "id": "pa-83",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente exponentiale",
    "difficulty": "mediu",
    "prompt": "Se considera recurenta:\n\n```text\nT(n) = 2T(n - 1) + 1\nT(1) = 1\n```\n\nCare este complexitatea?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(2^n)"
      ]
    ],
    "answer": "D",
    "correctText": "O(2^n)",
    "explanation": "Varianta **D** este corecta. La fiecare nivel apar doua apeluri recursive de dimensiune `n - 1`.\n\nDaca desfacem recurenta, obtinem un arbore recursiv cu aproximativ:\n\n```text\n2^n\n```\n\nnoduri.\n\nDeci complexitatea este:\n\n```text\nO(2^n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente exponentiale.",
      "Raspunsul corect este D: O(2^n)."
    ],
    "keyRule": "Concept verificat: Recurente exponentiale.",
    "wrong": {
      "A": "exista doua apeluri recursive, nu unul.",
      "B": "problema nu se injumatateste.",
      "C": "este prea mica; cresterea este exponentiala, nu patratic-polimoniala."
    }
  },
  {
    "id": "pa-84",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recursivitate, Fibonacci",
    "difficulty": "usor",
    "prompt": "Se considera recurenta:\n\n```text\nT(n) = T(n - 1) + T(n - 2) + 1\n```\n\nAceasta recurenta apare in mod natural la:",
    "options": [
      [
        "A",
        "Cautarea binara"
      ],
      [
        "B",
        "Fibonacci recursiv fara memorare"
      ],
      [
        "C",
        "Merge Sort"
      ],
      [
        "D",
        "Sortarea prin selectie"
      ]
    ],
    "answer": "B",
    "correctText": "Fibonacci recursiv fara memorare",
    "explanation": "Varianta **B** este corecta. Recurenta apare la calculul naiv al sirului Fibonacci:\n\n```text\nfib(n) = fib(n - 1) + fib(n - 2)\n```\n\nFara memorare, aceleasi valori sunt recalculate de multe ori, iar complexitatea devine exponentiala.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recursivitate, Fibonacci.",
      "Raspunsul corect este B: Fibonacci recursiv fara memorare."
    ],
    "keyRule": "Concept verificat: Recursivitate, Fibonacci.",
    "wrong": {
      "A": "cautarea binara are recurenta `T(n) = T(n/2) + 1`.",
      "C": "Merge Sort are recurenta `T(n) = 2T(n/2) + n`.",
      "D": "sortarea prin selectie este iterativa si are complexitate `O(n²)`."
    }
  },
  {
    "id": "pa-85",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica pe triunghi",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul triunghi de numere:\n\n```text\n       4\n      2  7\n     1  8  3\n    6  5  9  2\n```\n\nLa fiecare pas se poate cobori pe linia urmatoare fie pe aceeasi coloana, fie pe coloana imediat urmatoare. Care este suma maxima a unui traseu de sus pana jos?",
    "options": [
      [
        "A",
        "18"
      ],
      [
        "B",
        "24"
      ],
      [
        "C",
        "28"
      ],
      [
        "D",
        "30"
      ]
    ],
    "answer": "C",
    "correctText": "28",
    "explanation": "Varianta **C** este corecta. Un traseu maxim este:\n\n```text\n4 -> 7 -> 8 -> 9\n```\n\nSuma este:\n\n```text\n4 + 7 + 8 + 9 = 28\n```\n\nProblema se poate rezolva eficient prin programare dinamica, calculand pentru fiecare pozitie suma maxima pana acolo.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica pe triunghi.",
      "Raspunsul corect este C: 28."
    ],
    "keyRule": "Concept verificat: Programare dinamica pe triunghi.",
    "wrong": {
      "A": "este prea mica; exista trasee cu suma mai mare.",
      "B": "este o valoare posibila, dar nu maxima.",
      "D": "este imposibila respectand regulile de deplasare din triunghi."
    }
  },
  {
    "id": "pa-86",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, rucsac 0/1",
    "difficulty": "usor",
    "prompt": "Se considera problema rucsacului 0/1. Care afirmatie este corecta?",
    "options": [
      [
        "A",
        "Un obiect poate fi luat partial"
      ],
      [
        "B",
        "Fiecare obiect poate fi luat cel mult o data"
      ],
      [
        "C",
        "Strategia greedy dupa raport valoare/greutate este mereu optima"
      ],
      [
        "D",
        "Problema nu poate fi rezolvata prin programare dinamica"
      ]
    ],
    "answer": "B",
    "correctText": "Fiecare obiect poate fi luat cel mult o data",
    "explanation": "Varianta **B** este corecta. In problema rucsacului 0/1, fiecare obiect are doar doua variante:\n\n```text\n0 = nu este luat\n1 = este luat integral\n```\n\nDe aceea se numeste rucsac 0/1.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, rucsac 0/1.",
      "Raspunsul corect este B: Fiecare obiect poate fi luat cel mult o data."
    ],
    "keyRule": "Concept verificat: Programare dinamica, rucsac 0/1.",
    "wrong": {
      "A": "descrie rucsacul fractionar, nu rucsacul 0/1.",
      "C": "greedy dupa raport nu este garantat optim la 0/1.",
      "D": "problema rucsacului 0/1 are o solutie clasica prin programare dinamica."
    }
  },
  {
    "id": "pa-87",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, rucsac 0/1",
    "difficulty": "mediu",
    "prompt": "Se dau obiectele:\n\n```text\nObiect 1: greutate 1, valoare 1\nObiect 2: greutate 3, valoare 4\nObiect 3: greutate 4, valoare 5\nObiect 4: greutate 5, valoare 7\n```\n\nCapacitatea rucsacului 0/1 este `7`. Care este valoarea maxima?",
    "options": [
      [
        "A",
        "7"
      ],
      [
        "B",
        "8"
      ],
      [
        "C",
        "9"
      ],
      [
        "D",
        "10"
      ]
    ],
    "answer": "C",
    "correctText": "9",
    "explanation": "Varianta **C** este corecta. Cea mai buna alegere este:\n\n```text\nObiect 2 + Obiect 3\n```\n\nGreutatea totala:\n\n```text\n3 + 4 = 7\n```\n\nValoarea totala:\n\n```text\n4 + 5 = 9\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, rucsac 0/1.",
      "Raspunsul corect este C: 9."
    ],
    "keyRule": "Concept verificat: Programare dinamica, rucsac 0/1.",
    "wrong": {
      "A": "se obtine alegand doar obiectul 4, dar nu este maxim.",
      "B": "se poate obtine prin obiectele 1 si 4, dar exista valoarea 9.",
      "D": "nu se poate obtine fara a depasi capacitatea 7."
    }
  },
  {
    "id": "pa-88",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica pe matrice",
    "difficulty": "usor",
    "prompt": "Se considera problema alegerii unui traseu intr-o matrice de costuri, cu deplasari doar la dreapta si in jos. Relatia corecta pentru suma minima pana la celula `(i, j)` este:",
    "options": [
      [
        "A",
        "`dp[i][j] = cost[i][j] + max(dp[i-1][j], dp[i][j-1])`"
      ],
      [
        "B",
        "`dp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1])`"
      ],
      [
        "C",
        "`dp[i][j] = dp[i-1][j-1] + 1`"
      ],
      [
        "D",
        "`dp[i][j] = cost[i][j] * dp[i-1][j]`"
      ]
    ],
    "answer": "B",
    "correctText": "`dp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1])`",
    "explanation": "Varianta **B** este corecta. Pentru a ajunge in celula `(i, j)`, putem veni fie de sus `(i-1, j)`, fie din stanga `(i, j-1)`.\n\nDaca vrem suma minima, alegem minimul dintre cele doua variante:\n\n```text\ndp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1])\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica pe matrice.",
      "Raspunsul corect este B: `dp[i][j] = cost[i][j] + min(dp[i-1][j], dp[i][j-1])`."
    ],
    "keyRule": "Concept verificat: Programare dinamica pe matrice.",
    "wrong": {
      "A": "ar calcula o suma maxima, nu minima.",
      "C": "ignora costurile celulelor.",
      "D": "foloseste inmultire, care nu corespunde adunarii costurilor pe drum."
    }
  },
  {
    "id": "pa-89",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, coin change, limita greedy",
    "difficulty": "mediu",
    "prompt": "Se considera monedele:\n\n```text\n1, 3, 4\n```\n\nPentru suma `6`, care este numarul minim de monede?",
    "options": [
      [
        "A",
        "2"
      ],
      [
        "B",
        "3"
      ],
      [
        "C",
        "4"
      ],
      [
        "D",
        "6"
      ]
    ],
    "answer": "A",
    "correctText": "2",
    "explanation": "Varianta **A** este corecta. Suma 6 poate fi obtinuta optim astfel:\n\n```text\n3 + 3 = 6\n```\n\nDeci sunt necesare doar 2 monede.\n\nAceasta intrebare este importanta deoarece metoda greedy ar alege `4 + 1 + 1`, adica 3 monede, dar solutia optima este 2 monede.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, coin change, limita greedy.",
      "Raspunsul corect este A: 2."
    ],
    "keyRule": "Concept verificat: Programare dinamica, coin change, limita greedy.",
    "wrong": {
      "B": "este rezultatul metodei greedy, nu minimul real.",
      "C": "este mai mare decat minimul.",
      "D": "ar insemna folosirea a sase monede de 1, dar nu este optim."
    }
  },
  {
    "id": "pa-90",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking",
    "difficulty": "usor",
    "prompt": "In metoda backtracking, ce rol are functia `valid(k)`?",
    "options": [
      [
        "A",
        "Determina daca solutia partiala construita pana la pasul `k` respecta restrictiile"
      ],
      [
        "B",
        "Sorteaza vectorul solutie"
      ],
      [
        "C",
        "Calculeaza complexitatea algoritmului"
      ],
      [
        "D",
        "Alege automat solutia optima prin greedy"
      ]
    ],
    "answer": "A",
    "correctText": "Determina daca solutia partiala construita pana la pasul `k` respecta restrictiile",
    "explanation": "Varianta **A** este corecta. Functia `valid(k)` verifica daca alegerea facuta la pasul `k` este compatibila cu alegerile anterioare si cu restrictiile problemei.\n\nDaca `valid(k)` intoarce fals, acea ramura nu mai este explorata.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking.",
      "Raspunsul corect este A: Determina daca solutia partiala construita pana la pasul `k` respecta restrictiile."
    ],
    "keyRule": "Concept verificat: Backtracking.",
    "wrong": {
      "B": "validarea nu sorteaza.",
      "C": "functia nu calculeaza direct complexitatea.",
      "D": "backtracking-ul nu devine greedy prin validare."
    }
  },
  {
    "id": "pa-91",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, permutari",
    "difficulty": "usor",
    "prompt": "Se genereaza toate permutarile multimii `{1, 2, 3, 4}`. Cate permutari se obtin?",
    "options": [
      [
        "A",
        "8"
      ],
      [
        "B",
        "12"
      ],
      [
        "C",
        "16"
      ],
      [
        "D",
        "24"
      ]
    ],
    "answer": "D",
    "correctText": "24",
    "explanation": "Varianta **D** este corecta. Numarul de permutari ale unei multimi cu 4 elemente este:\n\n```text\n4! = 4 * 3 * 2 * 1 = 24\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, permutari.",
      "Raspunsul corect este D: 24."
    ],
    "keyRule": "Concept verificat: Backtracking, permutari.",
    "wrong": {
      "A": "este `2^3`, nu numarul de permutari.",
      "B": "este prea mic.",
      "C": "este `2^4`, adica numarul de submultimi, nu de permutari."
    }
  },
  {
    "id": "pa-92",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, submultimi",
    "difficulty": "usor",
    "prompt": "Se genereaza toate submultimile multimii `{1, 2, 3, 4, 5}`. Cate submultimi se obtin?",
    "options": [
      [
        "A",
        "10"
      ],
      [
        "B",
        "16"
      ],
      [
        "C",
        "25"
      ],
      [
        "D",
        "32"
      ]
    ],
    "answer": "D",
    "correctText": "32",
    "explanation": "Varianta **D** este corecta. O multime cu `n` elemente are:\n\n```text\n2^n\n```\n\nsubmultimi.\n\nPentru `n = 5`:\n\n```text\n2^5 = 32\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, submultimi.",
      "Raspunsul corect este D: 32."
    ],
    "keyRule": "Concept verificat: Backtracking, submultimi.",
    "wrong": {
      "A": "este `C(5,2)`, numarul combinarilor de 5 luate cate 2.",
      "B": "este `2^4`, nu `2^5`.",
      "C": "este `5²`, nu numarul de submultimi."
    }
  },
  {
    "id": "pa-93",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Complexitate, sortare simpla",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul fragment de pseudocod:\n\n```text\npentru i <- 1, n executa\n    pentru j <- 1, n executa\n        daca v[i] < v[j] atunci\n            interschimba(v[i], v[j])\n```\n\nCare este complexitatea timpului de executie?",
    "options": [
      [
        "A",
        "O(n)"
      ],
      [
        "B",
        "O(n log n)"
      ],
      [
        "C",
        "O(n²)"
      ],
      [
        "D",
        "O(log n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n²)",
    "explanation": "Varianta **C** este corecta. Exista doua bucle imbricate, fiecare executandu-se de `n` ori. Conditia si interschimbarea, daca are loc, se considera operatii de timp constant.\n\nDeci avem:\n\n```text\nn * n = n²\n```\n\nComplexitatea este:\n\n```text\nO(n²)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Complexitate, sortare simpla.",
      "Raspunsul corect este C: O(n²)."
    ],
    "keyRule": "Concept verificat: Complexitate, sortare simpla.",
    "wrong": {
      "A": "nu avem o singura bucla.",
      "B": "algoritmul nu este de tip sortare eficienta precum Merge Sort.",
      "D": "nu exista injumatatire a problemei."
    }
  },
  {
    "id": "pa-94",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, Merge Sort",
    "difficulty": "usor",
    "prompt": "Se considera algoritmul Merge Sort pentru un vector cu `n` elemente. Care afirmatie este corecta?",
    "options": [
      [
        "A",
        "Imparte vectorul in doua parti si interclaseaza rezultatele sortate"
      ],
      [
        "B",
        "Alege mereu elementul minim si il pune pe prima pozitie"
      ],
      [
        "C",
        "Compara fiecare element cu toate celelalte fara recursivitate"
      ],
      [
        "D",
        "Functioneaza doar daca vectorul este deja sortat"
      ]
    ],
    "answer": "A",
    "correctText": "Imparte vectorul in doua parti si interclaseaza rezultatele sortate",
    "explanation": "Varianta **A** este corecta. Merge Sort foloseste Divide et Impera:\n\n```text\n1. imparte vectorul in doua jumatati\n2. sorteaza recursiv fiecare jumatate\n3. interclaseaza cele doua jumatati sortate\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, Merge Sort.",
      "Raspunsul corect este A: Imparte vectorul in doua parti si interclaseaza rezultatele sortate."
    ],
    "keyRule": "Concept verificat: Divide et Impera, Merge Sort.",
    "wrong": {
      "B": "descrie mai degraba Selection Sort.",
      "C": "descrie o abordare patratic-polimoniala simpla, nu Merge Sort.",
      "D": "Merge Sort sorteaza orice vector, nu doar vectori deja sortati."
    }
  },
  {
    "id": "pa-95",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Divide et Impera, cautare binara",
    "difficulty": "usor",
    "prompt": "Se considera urmatorul algoritm:\n\n```text\nfunctie cauta(v, st, dr, x):\n    daca st > dr atunci returneaza fals\n    m <- (st + dr) div 2\n    daca v[m] = x atunci returneaza adevarat\n    daca x < v[m] atunci\n        returneaza cauta(v, st, m - 1, x)\n    altfel\n        returneaza cauta(v, m + 1, dr, x)\n```\n\nCare conditie este necesara pentru corectitudinea algoritmului?",
    "options": [
      [
        "A",
        "Vectorul trebuie sa fie sortat"
      ],
      [
        "B",
        "Vectorul trebuie sa contina doar numere pozitive"
      ],
      [
        "C",
        "Vectorul trebuie sa aiba lungime para"
      ],
      [
        "D",
        "Elementul `x` trebuie sa fie pe prima pozitie"
      ]
    ],
    "answer": "A",
    "correctText": "Vectorul trebuie sa fie sortat",
    "explanation": "Varianta **A** este corecta. Algoritmul este cautare binara. Pentru ca decizia de a merge in stanga sau in dreapta sa fie corecta, vectorul trebuie sa fie sortat.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Divide et Impera, cautare binara.",
      "Raspunsul corect este A: Vectorul trebuie sa fie sortat."
    ],
    "keyRule": "Concept verificat: Divide et Impera, cautare binara.",
    "wrong": {
      "B": "cautarea binara functioneaza si cu numere negative.",
      "C": "lungimea vectorului poate fi para sau impara.",
      "D": "algoritmul cauta `x` oriunde in vector."
    }
  },
  {
    "id": "pa-96",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Greedy, contraexemplu conceptual",
    "difficulty": "mediu",
    "prompt": "Se considera problema: avem `n` activitati, fiecare cu timp de inceput si timp de sfarsit. Dorim sa alegem un numar maxim de activitati compatibile. De ce strategia „alege activitatea cu durata minima” nu este intotdeauna corecta?",
    "options": [
      [
        "A",
        "Pentru ca durata minima nu garanteaza ca activitatea lasa cele mai bune posibilitati pentru restul intervalului"
      ],
      [
        "B",
        "Pentru ca activitatile scurte nu pot fi compatibile intre ele"
      ],
      [
        "C",
        "Pentru ca trebuie alese intotdeauna activitatile lungi"
      ],
      [
        "D",
        "Pentru ca metoda greedy nu poate fi folosita niciodata pentru activitati"
      ]
    ],
    "answer": "A",
    "correctText": "Pentru ca durata minima nu garanteaza ca activitatea lasa cele mai bune posibilitati pentru restul intervalului",
    "explanation": "Varianta **A** este corecta. O activitate poate avea durata mica, dar poate fi plasata intr-un interval care blocheaza doua sau mai multe activitati compatibile.\n\nStrategia corecta este alegerea activitatii care se termina cel mai devreme, nu neaparat cea mai scurta.",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Greedy, contraexemplu conceptual.",
      "Raspunsul corect este A: Pentru ca durata minima nu garanteaza ca activitatea lasa cele mai bune posibilitati pentru restul intervalului."
    ],
    "keyRule": "Concept verificat: Greedy, contraexemplu conceptual.",
    "wrong": {
      "B": "activitatile scurte pot fi compatibile, dar nu este garantat.",
      "C": "activitatile lungi pot bloca multe alte activitati.",
      "D": "exista o strategie greedy corecta pentru aceasta problema."
    }
  },
  {
    "id": "pa-97",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Programare dinamica, Kadane, cazuri speciale",
    "difficulty": "greu",
    "prompt": "Se considera problema gasirii sumei maxime intr-un vector circular, unde subsecventa poate continua de la finalul vectorului la inceput. Pentru un vector cu toate elementele negative, ce rezultat trebuie returnat de obicei?",
    "options": [
      [
        "A",
        "0"
      ],
      [
        "B",
        "Cel mai mic element"
      ],
      [
        "C",
        "Cel mai mare element"
      ],
      [
        "D",
        "Suma tuturor elementelor"
      ]
    ],
    "answer": "C",
    "correctText": "Cel mai mare element",
    "explanation": "Varianta **C** este corecta. Daca toate elementele sunt negative, cea mai buna subsecventa contigua nevida este formata dintr-un singur element: cel mai mare dintre ele, adica cel mai apropiat de zero.\n\nExemplu:\n\n```text\n[-5, -2, -7]\n```\n\nRezultatul este:\n\n```text\n-2\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Programare dinamica, Kadane, cazuri speciale.",
      "Raspunsul corect este C: Cel mai mare element."
    ],
    "keyRule": "Concept verificat: Programare dinamica, Kadane, cazuri speciale.",
    "wrong": {
      "A": "daca se cere subsecventa nevida. 0 ar corespunde alegerii subsecventei vide.",
      "B": "cel mai mic element este cel mai negativ.",
      "D": "suma tuturor elementelor este mai mica decat cel mai mare element individual."
    }
  },
  {
    "id": "pa-98",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Backtracking, produs cartezian",
    "difficulty": "mediu",
    "prompt": "Se considera urmatorul pseudocod:\n\n```text\nfunctie gen(k):\n    daca k = n + 1 atunci\n        afiseaza x[1..n]\n    altfel\n        pentru val <- 1, 3 executa\n            x[k] <- val\n            gen(k + 1)\n```\n\nCate siruri de lungime `n` se genereaza?",
    "options": [
      [
        "A",
        "n"
      ],
      [
        "B",
        "3n"
      ],
      [
        "C",
        "3^n"
      ],
      [
        "D",
        "n!"
      ]
    ],
    "answer": "C",
    "correctText": "3^n",
    "explanation": "Varianta **C** este corecta. Pentru fiecare pozitie `k`, exista 3 alegeri posibile: `1`, `2` sau `3`.\n\nPentru `n` pozitii, numarul total de siruri este:\n\n```text\n3 * 3 * ... * 3 = 3^n\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Backtracking, produs cartezian.",
      "Raspunsul corect este C: 3^n."
    ],
    "keyRule": "Concept verificat: Backtracking, produs cartezian.",
    "wrong": {
      "A": "nu exista o singura alegere pe pozitie.",
      "B": "inmultirea simpla `3n` nu descrie toate combinatiile independente.",
      "D": "`n!` apare la permutari, nu la siruri cu repetitie permisa."
    }
  },
  {
    "id": "pa-99",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Recurente, Teorema Master",
    "difficulty": "greu",
    "prompt": "Se considera recurenta:\n\n```text\nT(n) = 2T(n/4) + sqrt(n)\n```\n\nCare este complexitatea conform Teoremei Master?",
    "options": [
      [
        "A",
        "O(sqrt(n) log n)"
      ],
      [
        "B",
        "O(n)"
      ],
      [
        "C",
        "O(log n)"
      ],
      [
        "D",
        "O(n log n)"
      ]
    ],
    "answer": "A",
    "correctText": "O(sqrt(n) log n)",
    "explanation": "Varianta **A** este corecta. Avem:\n\n```text\na = 2\nb = 4\nf(n) = sqrt(n)\n```\n\nCalculam:\n\n```text\nn^(log_b a) = n^(log_4 2) = n^(1/2) = sqrt(n)\n```\n\nObservam ca `f(n)` este de acelasi ordin cu `sqrt(n)`. Suntem in cazul al doilea al Teoremei Master, deci:\n\n```text\nT(n) = O(sqrt(n) log n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Recurente, Teorema Master.",
      "Raspunsul corect este A: O(sqrt(n) log n)."
    ],
    "keyRule": "Concept verificat: Recurente, Teorema Master.",
    "wrong": {
      "B": "este prea mare pentru aceasta recurenta.",
      "C": "ignora costul `sqrt(n)` de la fiecare nivel.",
      "D": "este prea mare si corespunde altor recurente, precum `2T(n/2)+n`."
    }
  },
  {
    "id": "pa-100",
    "source": "curated",
    "discipline": "PA",
    "topic": "PA",
    "concept": "Algoritmi pe vectori, doi indici",
    "difficulty": "mediu",
    "prompt": "Se considera urmatoarea problema: se da un vector de `n` numere si se cere sa se determine daca exista doua elemente cu suma `S`. Daca vectorul este sortat, o metoda eficienta este:",
    "options": [
      [
        "A",
        "Doua bucle imbricate, complexitate O(n²)"
      ],
      [
        "B",
        "Tehnica celor doi indici, complexitate O(n)"
      ],
      [
        "C",
        "Backtracking, complexitate O(2^n)"
      ],
      [
        "D",
        "Merge Sort, complexitate O(n log n), fara cautare ulterioara"
      ]
    ],
    "answer": "B",
    "correctText": "Tehnica celor doi indici, complexitate O(n)",
    "explanation": "Varianta **B** este corecta. Daca vectorul este sortat, putem folosi doi indici:\n\n```text\nst <- 1\ndr <- n\n```\n\nCalculam suma `v[st] + v[dr]`.\n\n* daca suma este `S`, am gasit raspunsul;\n* daca suma este mai mica decat `S`, crestem `st`;\n* daca suma este mai mare decat `S`, scadem `dr`.\n\nFiecare pas muta unul dintre indici, deci complexitatea este:\n\n```text\nO(n)\n```",
    "steps": [
      "Categoria: PA.",
      "Concept verificat: Algoritmi pe vectori, doi indici.",
      "Raspunsul corect este B: Tehnica celor doi indici, complexitate O(n)."
    ],
    "keyRule": "Concept verificat: Algoritmi pe vectori, doi indici.",
    "wrong": {
      "A": "gaseste raspunsul, dar nu este cea mai eficienta metoda pentru vector sortat.",
      "C": "este mult prea costisitoare si nepotrivita pentru doua elemente.",
      "D": "sorteaza, dar nu rezolva complet problema daca nu se face cautarea perechii."
    }
  },
  {
    "id": "sd-1",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Arbore binar de cautare, inserare",
    "difficulty": "usor",
    "prompt": "Se insereaza, in aceasta ordine, cheile:\n\n```text\n50, 30, 70, 20, 40, 60, 80\n```\n\nintr-un arbore binar de cautare. Care este radacina arborelui?",
    "options": [
      [
        "A",
        "20"
      ],
      [
        "B",
        "30"
      ],
      [
        "C",
        "50"
      ],
      [
        "D",
        "70"
      ]
    ],
    "answer": "C",
    "correctText": "50",
    "explanation": "Varianta **C** este corecta. Intr-un arbore binar de cautare, primul element inserat devine radacina arborelui. Deoarece prima cheie inserata este `50`, aceasta va fi radacina.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Arbore binar de cautare, inserare.",
      "Raspunsul corect este C: 50."
    ],
    "keyRule": "Concept verificat: Arbore binar de cautare, inserare.",
    "wrong": {
      "A": "`20` se insereaza in subarborele stang al lui `30`.",
      "B": "`30` devine fiul stang al lui `50`.",
      "D": "`70` devine fiul drept al lui `50`."
    }
  },
  {
    "id": "sd-2",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Proprietatea BST",
    "difficulty": "usor",
    "prompt": "Intr-un arbore binar de cautare, pentru orice nod cu cheia `x`, toate cheile din subarborele stang sunt:",
    "options": [
      [
        "A",
        "mai mari decat `x`"
      ],
      [
        "B",
        "mai mici decat `x`"
      ],
      [
        "C",
        "egale cu `x`"
      ],
      [
        "D",
        "neordonate fata de `x`"
      ]
    ],
    "answer": "B",
    "correctText": "mai mici decat `x`",
    "explanation": "Varianta **B** este corecta. Proprietatea fundamentala a unui arbore binar de cautare este:\n\n```text\nstanga < nod < dreapta\n```\n\nAdica toate cheile din subarborele stang sunt mai mici decat cheia nodului, iar toate cheile din subarborele drept sunt mai mari.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Proprietatea BST.",
      "Raspunsul corect este B: mai mici decat `x`."
    ],
    "keyRule": "Concept verificat: Proprietatea BST.",
    "wrong": {
      "A": "descrie subarborele drept, nu cel stang.",
      "C": "in forma clasica, cheile egale nu sunt plasate arbitrar; daca sunt permise duplicate, trebuie stabilita o regula separata.",
      "D": "un BST are o regula clara de ordonare."
    }
  },
  {
    "id": "sd-3",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Inserare in BST",
    "difficulty": "usor",
    "prompt": "Se insereaza in ordine cheile:\n\n```text\n40, 20, 60, 10, 30, 50, 70\n```\n\nintr-un BST. Care este parintele nodului cu cheia `30`?",
    "options": [
      [
        "A",
        "10"
      ],
      [
        "B",
        "20"
      ],
      [
        "C",
        "40"
      ],
      [
        "D",
        "60"
      ]
    ],
    "answer": "B",
    "correctText": "20",
    "explanation": "Varianta **B** este corecta. Inserarea se face astfel:\n\n* `40` devine radacina;\n* `20` merge in stanga lui `40`;\n* `60` merge in dreapta lui `40`;\n* `10` merge in stanga lui `20`;\n* `30` este mai mic decat `40`, deci mergem stanga; apoi este mai mare decat `20`, deci merge in dreapta lui `20`.\n\nDeci parintele lui `30` este `20`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Inserare in BST.",
      "Raspunsul corect este B: 20."
    ],
    "keyRule": "Concept verificat: Inserare in BST.",
    "wrong": {
      "A": "`10` este fratele lui `30`, nu parintele.",
      "C": "`40` este bunicul lui `30`.",
      "D": "`60` se afla in subarborele drept al radacinii."
    }
  },
  {
    "id": "sd-4",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, parcurgere in inordine",
    "difficulty": "usor",
    "prompt": "Parcurgerea in inordine a unui arbore binar de cautare produce:",
    "options": [
      [
        "A",
        "cheile in ordine crescatoare"
      ],
      [
        "B",
        "cheile in ordine descrescatoare mereu"
      ],
      [
        "C",
        "cheile in ordinea inserarii"
      ],
      [
        "D",
        "doar frunzele arborelui"
      ]
    ],
    "answer": "A",
    "correctText": "cheile in ordine crescatoare",
    "explanation": "Varianta **A** este corecta. Parcurgerea in inordine este:\n\n```text\nsubarbore stang -> nod -> subarbore drept\n```\n\nPentru un BST, aceasta parcurgere afiseaza cheile in ordine crescatoare.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, parcurgere in inordine.",
      "Raspunsul corect este A: cheile in ordine crescatoare."
    ],
    "keyRule": "Concept verificat: BST, parcurgere in inordine.",
    "wrong": {
      "B": "ar fi obtinuta prin parcurgere inversa: dreapta, nod, stanga.",
      "C": "ordinea inserarii nu coincide, in general, cu inordinea.",
      "D": "inordinea viziteaza toate nodurile, nu doar frunzele."
    }
  },
  {
    "id": "sd-5",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, complexitate cautare",
    "difficulty": "usor",
    "prompt": "Care este complexitatea cautarii intr-un BST echilibrat cu `n` noduri?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "B",
    "correctText": "O(log n)",
    "explanation": "Varianta **B** este corecta. Intr-un BST echilibrat, inaltimea arborelui este de ordin `log n`. Cautarea merge la fiecare pas fie in stanga, fie in dreapta, deci urmareste un singur drum de la radacina spre o frunza.\n\nComplexitatea este:\n\n```text\nO(log n)\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, complexitate cautare.",
      "Raspunsul corect este B: O(log n)."
    ],
    "keyRule": "Concept verificat: BST, complexitate cautare.",
    "wrong": {
      "A": "nu gasim mereu elementul dintr-o singura verificare.",
      "C": "este cazul nefavorabil pentru un BST dezechilibrat.",
      "D": "este prea mare pentru o simpla cautare intr-un arbore."
    }
  },
  {
    "id": "sd-6",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, caz nefavorabil",
    "difficulty": "usor",
    "prompt": "Care este complexitatea cautarii intr-un BST complet dezechilibrat, asemanator unei liste, cu `n` noduri?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n log n)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n)",
    "explanation": "Varianta **C** este corecta. Daca arborele este complet dezechilibrat, fiecare nod are un singur fiu, iar structura devine asemanatoare unei liste.\n\nIn cel mai rau caz, cautarea poate parcurge toate cele `n` noduri.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, caz nefavorabil.",
      "Raspunsul corect este C: O(n)."
    ],
    "keyRule": "Concept verificat: BST, caz nefavorabil.",
    "wrong": {
      "A": "nu exista acces direct la orice nod.",
      "B": "este valabila pentru un arbore echilibrat, nu pentru unul degenerat.",
      "D": "este prea mare pentru cautarea unui singur element."
    }
  },
  {
    "id": "sd-7",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, efectul ordinii de inserare",
    "difficulty": "mediu",
    "prompt": "Se insereaza intr-un BST cheile:\n\n```text\n10, 20, 30, 40, 50\n```\n\nCare este forma arborelui obtinut?",
    "options": [
      [
        "A",
        "Arbore echilibrat"
      ],
      [
        "B",
        "Arbore complet"
      ],
      [
        "C",
        "Arbore degenerat spre dreapta"
      ],
      [
        "D",
        "Arbore degenerat spre stanga"
      ]
    ],
    "answer": "C",
    "correctText": "Arbore degenerat spre dreapta",
    "explanation": "Varianta **C** este corecta. Deoarece cheile sunt inserate in ordine crescatoare, fiecare cheie noua este mai mare decat toate cele deja existente. Astfel, fiecare nod va fi fiu drept al nodului anterior.\n\nArborele obtinut seamana cu o lista inclinata spre dreapta.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, efectul ordinii de inserare.",
      "Raspunsul corect este C: Arbore degenerat spre dreapta."
    ],
    "keyRule": "Concept verificat: BST, efectul ordinii de inserare.",
    "wrong": {
      "A": "arborele nu este echilibrat.",
      "B": "un arbore complet are nivelurile ocupate cat mai uniform.",
      "D": "ar fi fost corecta daca inserarea se facea in ordine descrescatoare."
    }
  },
  {
    "id": "sd-8",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, succesor in inordine",
    "difficulty": "mediu",
    "prompt": "Intr-un BST, succesorul in inordine al unui nod care are subarbore drept este:",
    "options": [
      [
        "A",
        "maximul din subarborele stang"
      ],
      [
        "B",
        "minimul din subarborele drept"
      ],
      [
        "C",
        "radacina arborelui"
      ],
      [
        "D",
        "primul fiu stang al radacinii"
      ]
    ],
    "answer": "B",
    "correctText": "minimul din subarborele drept",
    "explanation": "Varianta **B** este corecta. Succesorul in inordine al unui nod este urmatoarea cheie in ordine crescatoare. Daca nodul are subarbore drept, succesorul este cea mai mica valoare din subarborele drept.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, succesor in inordine.",
      "Raspunsul corect este B: minimul din subarborele drept."
    ],
    "keyRule": "Concept verificat: BST, succesor in inordine.",
    "wrong": {
      "A": "descrie predecesorul in inordine, nu succesorul.",
      "C": "radacina nu este automat succesor.",
      "D": "succesorul depinde de nodul analizat, nu doar de radacina arborelui."
    }
  },
  {
    "id": "sd-9",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, stergere nod cu doi fii",
    "difficulty": "mediu",
    "prompt": "Intr-un BST, stergerea unui nod cu doi fii se poate face in mod obisnuit prin:",
    "options": [
      [
        "A",
        "stergerea intregului arbore"
      ],
      [
        "B",
        "inlocuirea cheii nodului cu succesorul sau predecesorul in inordine"
      ],
      [
        "C",
        "transformarea arborelui in vector nesortat"
      ],
      [
        "D",
        "mutarea nodului la radacina fara alte verificari"
      ]
    ],
    "answer": "B",
    "correctText": "inlocuirea cheii nodului cu succesorul sau predecesorul in inordine",
    "explanation": "Varianta **B** este corecta. Cand un nod are doi fii, nu il putem elimina direct fara a afecta structura BST. O solutie uzuala este sa inlocuim cheia nodului cu succesorul in inordine, apoi stergem succesorul din pozitia lui initiala.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, stergere nod cu doi fii.",
      "Raspunsul corect este B: inlocuirea cheii nodului cu succesorul sau predecesorul in inordine."
    ],
    "keyRule": "Concept verificat: BST, stergere nod cu doi fii.",
    "wrong": {
      "A": "nu trebuie sters tot arborele.",
      "C": "distruge structura de BST.",
      "D": "mutarea fara reguli poate incalca proprietatea de cautare."
    }
  },
  {
    "id": "sd-10",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Stiva",
    "difficulty": "usor",
    "prompt": "O stiva functioneaza dupa principiul:",
    "options": [
      [
        "A",
        "FIFO"
      ],
      [
        "B",
        "LIFO"
      ],
      [
        "C",
        "Random Access"
      ],
      [
        "D",
        "Priority First"
      ]
    ],
    "answer": "B",
    "correctText": "LIFO",
    "explanation": "Varianta **B** este corecta. Stiva functioneaza dupa principiul **LIFO**, adica:\n\n```text\nLast In, First Out\n```\n\nUltimul element introdus este primul element scos.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Stiva.",
      "Raspunsul corect este B: LIFO."
    ],
    "keyRule": "Concept verificat: Stiva.",
    "wrong": {
      "A": "descrie coada, nu stiva.",
      "C": "descrie accesul direct, specific vectorilor, nu stivelor.",
      "D": "descrie o coada cu prioritati sau un heap, nu o stiva simpla."
    }
  },
  {
    "id": "sd-11",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Coada",
    "difficulty": "usor",
    "prompt": "O coada simpla functioneaza dupa principiul:",
    "options": [
      [
        "A",
        "LIFO"
      ],
      [
        "B",
        "FIFO"
      ],
      [
        "C",
        "Heap Order"
      ],
      [
        "D",
        "Divide et Impera"
      ]
    ],
    "answer": "B",
    "correctText": "FIFO",
    "explanation": "Varianta **B** este corecta. Coada functioneaza dupa principiul **FIFO**:\n\n```text\nFirst In, First Out\n```\n\nPrimul element introdus este primul element extras.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Coada.",
      "Raspunsul corect este B: FIFO."
    ],
    "keyRule": "Concept verificat: Coada.",
    "wrong": {
      "A": "descrie stiva.",
      "C": "descrie proprietatea unui heap.",
      "D": "este o metoda algoritmica, nu un principiu de functionare pentru coada."
    }
  },
  {
    "id": "sd-12",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Stiva, operatii push/pop",
    "difficulty": "usor",
    "prompt": "Se executa urmatoarele operatii pe o stiva initial vida:\n\n```text\npush(3)\npush(5)\npop()\npush(7)\npush(9)\npop()\n```\n\nCe element ramane in varful stivei?",
    "options": [
      [
        "A",
        "3"
      ],
      [
        "B",
        "5"
      ],
      [
        "C",
        "7"
      ],
      [
        "D",
        "9"
      ]
    ],
    "answer": "C",
    "correctText": "7",
    "explanation": "Varianta **C** este corecta. Urmarim operatiile:\n\n```text\npush(3)  -> [3]\npush(5)  -> [3, 5]\npop()    -> se scoate 5, ramane [3]\npush(7)  -> [3, 7]\npush(9)  -> [3, 7, 9]\npop()    -> se scoate 9, ramane [3, 7]\n```\n\nVarful stivei este `7`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Stiva, operatii push/pop.",
      "Raspunsul corect este C: 7."
    ],
    "keyRule": "Concept verificat: Stiva, operatii push/pop.",
    "wrong": {
      "A": "este baza stivei, nu varful.",
      "B": "a fost scos prin primul `pop`.",
      "D": "a fost scos prin ultimul `pop`."
    }
  },
  {
    "id": "sd-13",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Coada, operatii enqueue/dequeue",
    "difficulty": "usor",
    "prompt": "Se executa urmatoarele operatii pe o coada initial vida:\n\n```text\nenqueue(2)\nenqueue(4)\ndequeue()\nenqueue(6)\nenqueue(8)\ndequeue()\n```\n\nCare este primul element care va fi extras la urmatorul `dequeue()`?",
    "options": [
      [
        "A",
        "2"
      ],
      [
        "B",
        "4"
      ],
      [
        "C",
        "6"
      ],
      [
        "D",
        "8"
      ]
    ],
    "answer": "C",
    "correctText": "6",
    "explanation": "Varianta **C** este corecta. Urmarim coada:\n\n```text\nenqueue(2) -> [2]\nenqueue(4) -> [2, 4]\ndequeue()  -> se scoate 2, ramane [4]\nenqueue(6) -> [4, 6]\nenqueue(8) -> [4, 6, 8]\ndequeue()  -> se scoate 4, ramane [6, 8]\n```\n\nUrmatorul element extras va fi `6`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Coada, operatii enqueue/dequeue.",
      "Raspunsul corect este C: 6."
    ],
    "keyRule": "Concept verificat: Coada, operatii enqueue/dequeue.",
    "wrong": {
      "A": "a fost deja extras primul.",
      "B": "a fost extras al doilea.",
      "D": "este dupa `6` in coada."
    }
  },
  {
    "id": "sd-14",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Stiva, parantezare",
    "difficulty": "usor",
    "prompt": "Verificarea corectitudinii parantezarii unei expresii cu `()`, `[]`, `{}` se face in mod natural folosind:",
    "options": [
      [
        "A",
        "o stiva"
      ],
      [
        "B",
        "o coada"
      ],
      [
        "C",
        "un heap"
      ],
      [
        "D",
        "un tabel hash"
      ]
    ],
    "answer": "A",
    "correctText": "o stiva",
    "explanation": "Varianta **A** este corecta. Cand intalnim o paranteza deschisa, o punem pe stiva. Cand intalnim o paranteza inchisa, verificam daca se potriveste cu paranteza aflata in varful stivei.\n\nStiva este potrivita deoarece ultima paranteza deschisa trebuie sa fie prima inchisa.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Stiva, parantezare.",
      "Raspunsul corect este A: o stiva."
    ],
    "keyRule": "Concept verificat: Stiva, parantezare.",
    "wrong": {
      "B": "coada functioneaza FIFO, nu LIFO.",
      "C": "heapul gestioneaza prioritati.",
      "D": "un tabel hash nu pastreaza ordinea necesara potrivirii parantezelor."
    }
  },
  {
    "id": "sd-15",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Min-heap",
    "difficulty": "usor",
    "prompt": "Intr-un min-heap, cheia fiecarui nod este:",
    "options": [
      [
        "A",
        "mai mare sau egala decat cheia parintelui sau"
      ],
      [
        "B",
        "mai mica sau egala decat cheia parintelui sau"
      ],
      [
        "C",
        "mereu egala cu cheia radacinii"
      ],
      [
        "D",
        "fara nicio relatie cu parintele"
      ]
    ],
    "answer": "A",
    "correctText": "mai mare sau egala decat cheia parintelui sau",
    "explanation": "Varianta **A** este corecta. Intr-un min-heap, parintele are o cheie mai mica sau egala decat cheile copiilor sai. Prin urmare, orice copil are cheia mai mare sau egala decat cheia parintelui.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Min-heap.",
      "Raspunsul corect este A: mai mare sau egala decat cheia parintelui sau."
    ],
    "keyRule": "Concept verificat: Min-heap.",
    "wrong": {
      "B": "descrie inversul proprietatii min-heap.",
      "C": "doar radacina are cheia minima, nu toate nodurile.",
      "D": "heapul are o relatie clara intre parinte si copii."
    }
  },
  {
    "id": "sd-16",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Min-heap, minim",
    "difficulty": "usor",
    "prompt": "Intr-un min-heap, elementul minim se afla:",
    "options": [
      [
        "A",
        "mereu intr-o frunza"
      ],
      [
        "B",
        "in radacina"
      ],
      [
        "C",
        "pe ultimul nivel, in dreapta"
      ],
      [
        "D",
        "la un index ales aleatoriu"
      ]
    ],
    "answer": "B",
    "correctText": "in radacina",
    "explanation": "Varianta **B** este corecta. Prin proprietatea min-heap, fiecare parinte este mai mic sau egal decat copiii sai. Astfel, cel mai mic element din heap se afla in radacina.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Min-heap, minim.",
      "Raspunsul corect este B: in radacina."
    ],
    "keyRule": "Concept verificat: Min-heap, minim.",
    "wrong": {
      "A": "frunzele pot avea valori mari.",
      "C": "ultimul nivel nu are o proprietate speciala de minim.",
      "D": "minimul are pozitie determinata: radacina."
    }
  },
  {
    "id": "sd-17",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Max-heap",
    "difficulty": "usor",
    "prompt": "Intr-un max-heap, elementul maxim se afla:",
    "options": [
      [
        "A",
        "in radacina"
      ],
      [
        "B",
        "in ultima frunza"
      ],
      [
        "C",
        "in fiul stang al radacinii"
      ],
      [
        "D",
        "in fiul drept al radacinii"
      ]
    ],
    "answer": "A",
    "correctText": "in radacina",
    "explanation": "Varianta **A** este corecta. Intr-un max-heap, fiecare parinte are o cheie mai mare sau egala decat cheile copiilor. Astfel, radacina contine elementul maxim.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Max-heap.",
      "Raspunsul corect este A: in radacina."
    ],
    "keyRule": "Concept verificat: Max-heap.",
    "wrong": {
      "B": "ultima frunza nu este neaparat maxima.",
      "C": "si **D** sunt gresite deoarece fiii radacinii sunt mai mici sau egali cu radacina."
    }
  },
  {
    "id": "sd-18",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Heap binar, reprezentare in vector",
    "difficulty": "usor",
    "prompt": "Intr-un heap binar implementat ca vector indexat de la `0`, copiii nodului de la indexul `i` sunt la indicii:",
    "options": [
      [
        "A",
        "`2i` si `2i + 1`"
      ],
      [
        "B",
        "`2i + 1` si `2i + 2`"
      ],
      [
        "C",
        "`i / 2` si `i / 2 + 1`"
      ],
      [
        "D",
        "`i - 1` si `i + 1`"
      ]
    ],
    "answer": "B",
    "correctText": "`2i + 1` si `2i + 2`",
    "explanation": "Varianta **B** este corecta. Pentru un heap binar stocat intr-un vector indexat de la `0`, copiii nodului `i` sunt:\n\n```text\nstanga = 2i + 1\ndreapta = 2i + 2\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Heap binar, reprezentare in vector.",
      "Raspunsul corect este B: `2i + 1` si `2i + 2`."
    ],
    "keyRule": "Concept verificat: Heap binar, reprezentare in vector.",
    "wrong": {
      "A": "este formula folosita pentru indexare de la `1`, nu de la `0`.",
      "C": "seamana cu formula parintelui, dar este gresita pentru copii.",
      "D": "descrie vecinii din vector, nu copiii in heap."
    }
  },
  {
    "id": "sd-19",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Heap, reprezentare in vector",
    "difficulty": "usor",
    "prompt": "Intr-un heap binar implementat ca vector indexat de la `0`, parintele nodului de la indexul `i > 0` este la indexul:",
    "options": [
      [
        "A",
        "`i - 1`"
      ],
      [
        "B",
        "`i + 1`"
      ],
      [
        "C",
        "`(i - 1) div 2`"
      ],
      [
        "D",
        "`2i + 1`"
      ]
    ],
    "answer": "C",
    "correctText": "`(i - 1) div 2`",
    "explanation": "Varianta **C** este corecta. Pentru indexare de la `0`, parintele nodului aflat la pozitia `i` este:\n\n```text\nparinte = (i - 1) div 2\n```\n\nExemplu: pentru `i = 5`, parintele este:\n\n```text\n(5 - 1) div 2 = 2\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Heap, reprezentare in vector.",
      "Raspunsul corect este C: `(i - 1) div 2`."
    ],
    "keyRule": "Concept verificat: Heap, reprezentare in vector.",
    "wrong": {
      "A": "este doar elementul anterior din vector, nu parintele.",
      "B": "este elementul urmator din vector.",
      "D": "este formula pentru fiul stang, nu pentru parinte."
    }
  },
  {
    "id": "sd-20",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Heap binar, proprietate de forma",
    "difficulty": "mediu",
    "prompt": "Un heap binar este intotdeauna:",
    "options": [
      [
        "A",
        "un arbore binar de cautare"
      ],
      [
        "B",
        "un arbore binar complet sau aproape complet"
      ],
      [
        "C",
        "un arbore in care inordinea produce valori sortate"
      ],
      [
        "D",
        "o lista liniara nesortata"
      ]
    ],
    "answer": "B",
    "correctText": "un arbore binar complet sau aproape complet",
    "explanation": "Varianta **B** este corecta. Un heap binar are doua proprietati importante:\n\n```text\n1. proprietatea de forma: este complet sau aproape complet\n2. proprietatea de heap: parintele respecta relatia cu fiii\n```\n\nDe aceea poate fi reprezentat eficient intr-un vector.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Heap binar, proprietate de forma.",
      "Raspunsul corect este B: un arbore binar complet sau aproape complet."
    ],
    "keyRule": "Concept verificat: Heap binar, proprietate de forma.",
    "wrong": {
      "A": "heapul nu respecta proprietatea BST.",
      "C": "parcurgerea in inordine a unui heap nu produce neaparat valori sortate.",
      "D": "desi poate fi stocat intr-un vector, structura logica este de arbore complet."
    }
  },
  {
    "id": "sd-21",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Min-heap",
    "difficulty": "usor",
    "prompt": "Se considera un min-heap reprezentat prin vectorul:\n\n```text\n[2, 5, 8, 12, 9, 10, 15]\n```\n\nCare este elementul minim?",
    "options": [
      [
        "A",
        "15"
      ],
      [
        "B",
        "8"
      ],
      [
        "C",
        "5"
      ],
      [
        "D",
        "2"
      ]
    ],
    "answer": "D",
    "correctText": "2",
    "explanation": "Varianta **D** este corecta. Intr-un min-heap, elementul minim se afla intotdeauna in radacina. Daca heapul este reprezentat ca vector indexat de la 0, radacina este primul element, adica `2`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Min-heap.",
      "Raspunsul corect este D: 2."
    ],
    "keyRule": "Concept verificat: Min-heap.",
    "wrong": {
      "A": "`15` este o frunza, nu minimul.",
      "B": "`8` este mai mare decat radacina.",
      "C": "`5` este copilul radacinii, nu radacina."
    }
  },
  {
    "id": "sd-22",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Max-heap",
    "difficulty": "usor",
    "prompt": "Se considera un max-heap reprezentat prin vectorul:\n\n```text\n[90, 70, 80, 20, 40, 60, 50]\n```\n\nCare este elementul maxim?",
    "options": [
      [
        "A",
        "90"
      ],
      [
        "B",
        "80"
      ],
      [
        "C",
        "70"
      ],
      [
        "D",
        "50"
      ]
    ],
    "answer": "A",
    "correctText": "90",
    "explanation": "Varianta **A** este corecta. Intr-un max-heap, elementul maxim este in radacina, adica pe prima pozitie din vector.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Max-heap.",
      "Raspunsul corect este A: 90."
    ],
    "keyRule": "Concept verificat: Max-heap.",
    "wrong": {
      "B": "si **C** sunt copii ai radacinii, deci nu pot fi mai mari decat radacina intr-un max-heap.",
      "D": "este o valoare aflata mai jos in heap."
    }
  },
  {
    "id": "sd-23",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Heap, reprezentare in vector",
    "difficulty": "usor",
    "prompt": "Intr-un heap binar indexat de la `0`, nodul de la indexul `3` are copiii la indicii:",
    "options": [
      [
        "A",
        "6 si 7"
      ],
      [
        "B",
        "7 si 8"
      ],
      [
        "C",
        "5 si 6"
      ],
      [
        "D",
        "1 si 2"
      ]
    ],
    "answer": "B",
    "correctText": "7 si 8",
    "explanation": "Varianta **B** este corecta. Pentru un heap indexat de la `0`, copiii nodului `i` sunt:\n\n```text\n2i + 1 si 2i + 2\n```\n\nPentru `i = 3`:\n\n```text\n2 * 3 + 1 = 7\n2 * 3 + 2 = 8\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Heap, reprezentare in vector.",
      "Raspunsul corect este B: 7 si 8."
    ],
    "keyRule": "Concept verificat: Heap, reprezentare in vector.",
    "wrong": {
      "A": "ar fi apropiata de formula pentru indexare de la 1, dar nu este corecta aici.",
      "C": "reprezinta alte pozitii din vector, nu copiii nodului 3.",
      "D": "sunt indici superiori in arbore, nu copii."
    }
  },
  {
    "id": "sd-24",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Heap, parinte in vector",
    "difficulty": "usor",
    "prompt": "Intr-un heap binar indexat de la `0`, parintele nodului de la indexul `10` este la indexul:",
    "options": [
      [
        "A",
        "4"
      ],
      [
        "B",
        "5"
      ],
      [
        "C",
        "6"
      ],
      [
        "D",
        "9"
      ]
    ],
    "answer": "A",
    "correctText": "4",
    "explanation": "Varianta **A** este corecta. Formula parintelui pentru indexare de la `0` este:\n\n```text\n(i - 1) div 2\n```\n\nPentru `i = 10`:\n\n```text\n(10 - 1) div 2 = 9 div 2 = 4\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Heap, parinte in vector.",
      "Raspunsul corect este A: 4."
    ],
    "keyRule": "Concept verificat: Heap, parinte in vector.",
    "wrong": {
      "B": "ar aparea daca am calcula gresit `10 div 2`.",
      "C": "nu are legatura cu formula parintelui.",
      "D": "este doar elementul anterior din vector."
    }
  },
  {
    "id": "sd-25",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Heap, inserare",
    "difficulty": "mediu",
    "prompt": "Care este complexitatea inserarii unui element intr-un heap binar?",
    "options": [
      [
        "A",
        "O(1) mereu"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n log n)"
      ]
    ],
    "answer": "B",
    "correctText": "O(log n)",
    "explanation": "Varianta **B** este corecta. La inserare, elementul este pus initial la finalul heapului, apoi este urcat spre radacina prin operatia de tip `sift-up`.\n\nInaltimea unui heap binar cu `n` elemente este `O(log n)`, deci inserarea are complexitate `O(log n)`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Heap, inserare.",
      "Raspunsul corect este B: O(log n)."
    ],
    "keyRule": "Concept verificat: Heap, inserare.",
    "wrong": {
      "A": "elementul poate trebui urcat pe mai multe niveluri.",
      "C": "este prea mare pentru un heap binar echilibrat ca forma.",
      "D": "este complexitatea unor algoritmi de sortare, nu a unei singure inserari."
    }
  },
  {
    "id": "sd-26",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Min-heap, extract-min",
    "difficulty": "mediu",
    "prompt": "Care este complexitatea extragerii minimului dintr-un min-heap?",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "B",
    "correctText": "O(log n)",
    "explanation": "Varianta **B** este corecta. Minimul se afla in radacina si poate fi accesat in `O(1)`, dar extragerea lui presupune:\n\n1. eliminarea radacinii;\n2. mutarea ultimului element in radacina;\n3. coborarea lui pentru refacerea proprietatii de heap.\n\nCoborarea se face pe inaltimea heapului, deci `O(log n)`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Min-heap, extract-min.",
      "Raspunsul corect este B: O(log n)."
    ],
    "keyRule": "Concept verificat: Min-heap, extract-min.",
    "wrong": {
      "A": "ar fi corecta doar pentru citirea minimului, nu pentru extragere.",
      "C": "este prea mare pentru un heap.",
      "D": "este mult prea mare pentru aceasta operatie."
    }
  },
  {
    "id": "sd-27",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Hash table",
    "difficulty": "usor",
    "prompt": "Un tabel de dispersie/hash table este folosit in principal pentru:",
    "options": [
      [
        "A",
        "pastrarea elementelor sortate automat"
      ],
      [
        "B",
        "acces rapid la valori pe baza unei chei"
      ],
      [
        "C",
        "parcurgerea in inordine"
      ],
      [
        "D",
        "reprezentarea recursiva a arborilor"
      ]
    ],
    "answer": "B",
    "correctText": "acces rapid la valori pe baza unei chei",
    "explanation": "Varianta **B** este corecta. Un hash table foloseste o functie de dispersie pentru a transforma o cheie intr-o pozitie dintr-un tabel, permitand cautare, inserare si stergere eficiente in medie.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Hash table.",
      "Raspunsul corect este B: acces rapid la valori pe baza unei chei."
    ],
    "keyRule": "Concept verificat: Hash table.",
    "wrong": {
      "A": "un hash table nu pastreaza elementele sortate.",
      "C": "este specifica arborilor binari, nu hash table-urilor.",
      "D": "nu descrie scopul unui tabel de dispersie."
    }
  },
  {
    "id": "sd-28",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Hash table, coliziuni",
    "difficulty": "usor",
    "prompt": "Daca doua chei diferite produc aceeasi valoare hash, acest fenomen se numeste:",
    "options": [
      [
        "A",
        "rotatie"
      ],
      [
        "B",
        "coliziune"
      ],
      [
        "C",
        "interclasare"
      ],
      [
        "D",
        "traversare"
      ]
    ],
    "answer": "B",
    "correctText": "coliziune",
    "explanation": "Varianta **B** este corecta. O coliziune apare atunci cand doua chei diferite sunt mapate la aceeasi pozitie din tabelul hash.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Hash table, coliziuni.",
      "Raspunsul corect este B: coliziune."
    ],
    "keyRule": "Concept verificat: Hash table, coliziuni.",
    "wrong": {
      "A": "apare la arbori echilibrati, nu la hashuri.",
      "C": "este folosita la Merge Sort.",
      "D": "inseamna parcurgerea unei structuri de date."
    }
  },
  {
    "id": "sd-29",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Hash table, chaining",
    "difficulty": "usor",
    "prompt": "O metoda uzuala de rezolvare a coliziunilor intr-un hash table este:",
    "options": [
      [
        "A",
        "chaining, adica folosirea unei liste pentru fiecare pozitie"
      ],
      [
        "B",
        "parcurgerea in inordine"
      ],
      [
        "C",
        "sortarea prin selectie"
      ],
      [
        "D",
        "transformarea tabelului in stiva"
      ]
    ],
    "answer": "A",
    "correctText": "chaining, adica folosirea unei liste pentru fiecare pozitie",
    "explanation": "Varianta **A** este corecta. Prin chaining, fiecare pozitie din tabel poate contine o lista de elemente care au aceeasi valoare hash.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Hash table, chaining.",
      "Raspunsul corect este A: chaining, adica folosirea unei liste pentru fiecare pozitie."
    ],
    "keyRule": "Concept verificat: Hash table, chaining.",
    "wrong": {
      "B": "este specifica arborilor.",
      "C": "nu rezolva direct coliziunile.",
      "D": "nu are legatura cu functionarea unui hash table."
    }
  },
  {
    "id": "sd-30",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Functie hash",
    "difficulty": "usor",
    "prompt": "Se foloseste functia hash:\n\n```text\nh(x) = x mod 10\n```\n\nCare este pozitia pentru cheia `47`?",
    "options": [
      [
        "A",
        "4"
      ],
      [
        "B",
        "7"
      ],
      [
        "C",
        "10"
      ],
      [
        "D",
        "47"
      ]
    ],
    "answer": "B",
    "correctText": "7",
    "explanation": "Varianta **B** este corecta. Calculam:\n\n```text\n47 mod 10 = 7\n```\n\nDeci cheia `47` este mapata la pozitia `7`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Functie hash.",
      "Raspunsul corect este B: 7."
    ],
    "keyRule": "Concept verificat: Functie hash.",
    "wrong": {
      "A": "ar fi cifra zecilor, dar functia cere restul impartirii la 10.",
      "C": "este modulul, nu rezultatul.",
      "D": "este cheia initiala, nu pozitia in tabel."
    }
  },
  {
    "id": "sd-31",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Hash table, coliziuni",
    "difficulty": "usor",
    "prompt": "Se foloseste functia hash:\n\n```text\nh(x) = x mod 7\n```\n\nCare dintre urmatoarele perechi produce o coliziune?",
    "options": [
      [
        "A",
        "10 si 17"
      ],
      [
        "B",
        "8 si 10"
      ],
      [
        "C",
        "5 si 6"
      ],
      [
        "D",
        "14 si 15"
      ]
    ],
    "answer": "A",
    "correctText": "10 si 17",
    "explanation": "Varianta **A** este corecta.\n\nCalculam:\n\n```text\n10 mod 7 = 3\n17 mod 7 = 3\n```\n\nDeci ambele chei ajung la aceeasi pozitie, ceea ce produce o coliziune.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Hash table, coliziuni.",
      "Raspunsul corect este A: 10 si 17."
    ],
    "keyRule": "Concept verificat: Hash table, coliziuni.",
    "wrong": {}
  },
  {
    "id": "sd-32",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Hash table, complexitate medie",
    "difficulty": "usor",
    "prompt": "In medie, cautarea intr-un hash table bine dimensionat are complexitatea:",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n log n)"
      ]
    ],
    "answer": "A",
    "correctText": "O(1)",
    "explanation": "Varianta **A** este corecta. In medie, daca functia hash distribuie bine cheile si tabelul nu este supraincarcat, cautarea se face in timp constant.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Hash table, complexitate medie.",
      "Raspunsul corect este A: O(1)."
    ],
    "keyRule": "Concept verificat: Hash table, complexitate medie.",
    "wrong": {
      "B": "este specifica structurilor precum arborii echilibrati.",
      "C": "poate aparea in cel mai rau caz, daca exista multe coliziuni.",
      "D": "nu este specifica operatiilor simple din hash table."
    }
  },
  {
    "id": "sd-33",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Hash table, caz nefavorabil",
    "difficulty": "mediu",
    "prompt": "In cel mai rau caz, cautarea intr-un hash table cu chaining poate avea complexitatea:",
    "options": [
      [
        "A",
        "O(1)"
      ],
      [
        "B",
        "O(log n)"
      ],
      [
        "C",
        "O(n)"
      ],
      [
        "D",
        "O(n²)"
      ]
    ],
    "answer": "C",
    "correctText": "O(n)",
    "explanation": "Varianta **C** este corecta. In cel mai rau caz, toate cheile pot ajunge in aceeasi lista. Atunci cautarea devine echivalenta cu parcurgerea unei liste de `n` elemente.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Hash table, caz nefavorabil.",
      "Raspunsul corect este C: O(n)."
    ],
    "keyRule": "Concept verificat: Hash table, caz nefavorabil.",
    "wrong": {
      "A": "este cazul mediu ideal, nu cazul cel mai rau.",
      "B": "nu apare la chaining simplu cu lista nesortata.",
      "D": "este prea mare pentru cautarea unui singur element."
    }
  },
  {
    "id": "sd-34",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Heap, coada cu prioritati",
    "difficulty": "mediu",
    "prompt": "O coada cu prioritati poate fi implementata eficient folosind:",
    "options": [
      [
        "A",
        "un heap"
      ],
      [
        "B",
        "o stiva simpla"
      ],
      [
        "C",
        "o coada FIFO simpla"
      ],
      [
        "D",
        "un vector nesortat fara nicio regula"
      ]
    ],
    "answer": "A",
    "correctText": "un heap",
    "explanation": "Varianta **A** este corecta. Un heap permite accesul eficient la elementul cu prioritate maxima sau minima, in functie de tipul heapului.\n\nOperatiile principale sunt eficiente:\n\n```text\ninsert: O(log n)\nextract-min / extract-max: O(log n)\npeek: O(1)\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Heap, coada cu prioritati.",
      "Raspunsul corect este A: un heap."
    ],
    "keyRule": "Concept verificat: Heap, coada cu prioritati.",
    "wrong": {
      "B": "functioneaza LIFO, nu dupa prioritati.",
      "C": "functioneaza FIFO, nu dupa prioritati.",
      "D": "ar face extragerea prioritatii costisitoare, deoarece ar trebui cautat elementul optim."
    }
  },
  {
    "id": "sd-35",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Stiva",
    "difficulty": "usor",
    "prompt": "Se executa urmatoarele operatii pe o stiva vida:\n\n```text\npush(1)\npush(2)\npush(3)\npop()\npop()\npush(4)\n```\n\nCare este continutul stivei de jos in sus?",
    "options": [
      [
        "A",
        "1, 4"
      ],
      [
        "B",
        "4, 1"
      ],
      [
        "C",
        "1, 2, 4"
      ],
      [
        "D",
        "3, 4"
      ]
    ],
    "answer": "A",
    "correctText": "1, 4",
    "explanation": "Varianta **A** este corecta.\n\nUrmarim pasii:\n\n```text\npush(1) -> [1]\npush(2) -> [1, 2]\npush(3) -> [1, 2, 3]\npop()   -> se scoate 3, ramane [1, 2]\npop()   -> se scoate 2, ramane [1]\npush(4) -> [1, 4]\n```\n\nDe jos in sus, stiva este:\n\n```text\n1, 4\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Stiva.",
      "Raspunsul corect este A: 1, 4."
    ],
    "keyRule": "Concept verificat: Stiva.",
    "wrong": {
      "B": "inverseaza ordinea din stiva.",
      "C": "pastreaza gresit elementul `2`, care a fost scos.",
      "D": "pastreaza gresit elementul `3`, care a fost scos."
    }
  },
  {
    "id": "sd-36",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Coada",
    "difficulty": "usor",
    "prompt": "Se executa urmatoarele operatii pe o coada vida:\n\n```text\nenqueue(10)\nenqueue(20)\nenqueue(30)\ndequeue()\nenqueue(40)\ndequeue()\n```\n\nCare este continutul cozii de la fata spre spate?",
    "options": [
      [
        "A",
        "10, 40"
      ],
      [
        "B",
        "20, 30"
      ],
      [
        "C",
        "30, 40"
      ],
      [
        "D",
        "40, 30"
      ]
    ],
    "answer": "C",
    "correctText": "30, 40",
    "explanation": "Varianta **C** este corecta.\n\nUrmarim coada:\n\n```text\nenqueue(10) -> [10]\nenqueue(20) -> [10, 20]\nenqueue(30) -> [10, 20, 30]\ndequeue()   -> se scoate 10, ramane [20, 30]\nenqueue(40) -> [20, 30, 40]\ndequeue()   -> se scoate 20, ramane [30, 40]\n```\n\nDe la fata spre spate, coada este:\n\n```text\n30, 40\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Coada.",
      "Raspunsul corect este C: 30, 40."
    ],
    "keyRule": "Concept verificat: Coada.",
    "wrong": {
      "A": "pastreaza gresit elementul `10`, care a fost extras.",
      "B": "pastreaza gresit elementul `20`, care a fost extras.",
      "D": "inverseaza ordinea corecta."
    }
  },
  {
    "id": "sd-37",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Stiva, expresii postfixate",
    "difficulty": "mediu",
    "prompt": "O expresie postfixata este evaluata in mod natural folosind:",
    "options": [
      [
        "A",
        "o stiva"
      ],
      [
        "B",
        "o coada FIFO"
      ],
      [
        "C",
        "un BST"
      ],
      [
        "D",
        "un hash table"
      ]
    ],
    "answer": "A",
    "correctText": "o stiva",
    "explanation": "Varianta **A** este corecta. Pentru evaluarea unei expresii postfixate, operanzii sunt pusi pe stiva. Cand apare un operator, se extrag operanzii necesari, se calculeaza rezultatul si se pune inapoi pe stiva.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Stiva, expresii postfixate.",
      "Raspunsul corect este A: o stiva."
    ],
    "keyRule": "Concept verificat: Stiva, expresii postfixate.",
    "wrong": {
      "B": "nu permite extragerea ultimilor operanzi in ordinea necesara.",
      "C": "nu este structura naturala pentru evaluarea directa a postfixului.",
      "D": "este folosit pentru cautare rapida dupa chei, nu pentru evaluare postfixata."
    }
  },
  {
    "id": "sd-38",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Stiva, evaluare postfixata",
    "difficulty": "mediu",
    "prompt": "Se evalueaza expresia postfixata:\n\n```text\n2 3 + 4 *\n```\n\nCare este rezultatul?",
    "options": [
      [
        "A",
        "10"
      ],
      [
        "B",
        "14"
      ],
      [
        "C",
        "20"
      ],
      [
        "D",
        "24"
      ]
    ],
    "answer": "C",
    "correctText": "20",
    "explanation": "Varianta **C** este corecta. Evaluam pas cu pas:\n\n```text\n2 3 +  = 5\n5 4 *  = 20\n```\n\nDeci rezultatul este `20`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Stiva, evaluare postfixata.",
      "Raspunsul corect este C: 20."
    ],
    "keyRule": "Concept verificat: Stiva, evaluare postfixata.",
    "wrong": {
      "A": "ar putea aparea printr-o interpretare gresita a ordinii operatiilor.",
      "B": "este rezultatul expresiei `2 + 3 * 4`, nu al postfixului dat.",
      "D": "nu rezulta din operatiile indicate."
    }
  },
  {
    "id": "sd-39",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Coada circulara",
    "difficulty": "mediu",
    "prompt": "O coada circulara este utila deoarece:",
    "options": [
      [
        "A",
        "permite reutilizarea pozitiilor eliberate dintr-un vector"
      ],
      [
        "B",
        "sorteaza automat elementele"
      ],
      [
        "C",
        "elimina nevoia de indecsi"
      ],
      [
        "D",
        "functioneaza ca un BST"
      ]
    ],
    "answer": "A",
    "correctText": "permite reutilizarea pozitiilor eliberate dintr-un vector",
    "explanation": "Varianta **A** este corecta. Intr-o coada implementata cu vector, dupa extrageri, pozitiile de la inceput pot fi reutilizate daca folosim coada circulara.\n\nAstfel, indicii `front` si `rear` se pot intoarce la inceputul vectorului prin operatie modulo.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Coada circulara.",
      "Raspunsul corect este A: permite reutilizarea pozitiilor eliberate dintr-un vector."
    ],
    "keyRule": "Concept verificat: Coada circulara.",
    "wrong": {
      "B": "o coada nu sorteaza elementele.",
      "C": "coada circulara foloseste tot indecsi.",
      "D": "nu are proprietati de arbore binar de cautare."
    }
  },
  {
    "id": "sd-40",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Coada circulara",
    "difficulty": "usor",
    "prompt": "Intr-o coada circulara de dimensiune `m`, incrementarea unui index `i` se face de obicei prin:",
    "options": [
      [
        "A",
        "`i <- i + 2`"
      ],
      [
        "B",
        "`i <- (i + 1) mod m`"
      ],
      [
        "C",
        "`i <- i * 2`"
      ],
      [
        "D",
        "`i <- i div 2`"
      ]
    ],
    "answer": "B",
    "correctText": "`i <- (i + 1) mod m`",
    "explanation": "Varianta **B** este corecta. Operatia modulo permite revenirea la inceputul vectorului dupa ultima pozitie.\n\nExemplu, daca `m = 5` si `i = 4`:\n\n```text\n(i + 1) mod m = 5 mod 5 = 0\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Coada circulara.",
      "Raspunsul corect este B: `i <- (i + 1) mod m`."
    ],
    "keyRule": "Concept verificat: Coada circulara.",
    "wrong": {
      "A": "sare peste pozitii.",
      "C": "si **D** nu descriu deplasarea circulara intr-o coada."
    }
  },
  {
    "id": "sd-41",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, inserare",
    "difficulty": "mediu",
    "prompt": "Se insereaza in BST cheile:\n\n```text\n30, 15, 50, 10, 20, 40, 60, 18\n```\n\nCare este parintele nodului cu cheia `18`?",
    "options": [
      [
        "A",
        "10"
      ],
      [
        "B",
        "15"
      ],
      [
        "C",
        "20"
      ],
      [
        "D",
        "30"
      ]
    ],
    "answer": "C",
    "correctText": "20",
    "explanation": "Varianta **C** este corecta. Urmarim inserarea lui `18`:\n\n* `18 < 30`, mergem in stanga;\n* `18 > 15`, mergem in dreapta;\n* `18 < 20`, mergem in stanga.\n\nDeci `18` devine fiul stang al lui `20`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, inserare.",
      "Raspunsul corect este C: 20."
    ],
    "keyRule": "Concept verificat: BST, inserare.",
    "wrong": {
      "A": "este in subarborele stang al lui `15`.",
      "B": "este bunicul lui `18`.",
      "D": "este radacina arborelui, nu parintele direct."
    }
  },
  {
    "id": "sd-42",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, inordine",
    "difficulty": "usor",
    "prompt": "Se insereaza in BST cheile:\n\n```text\n30, 15, 50, 10, 20, 40, 60\n```\n\nCare este parcurgerea in inordine?",
    "options": [
      [
        "A",
        "30, 15, 10, 20, 50, 40, 60"
      ],
      [
        "B",
        "10, 15, 20, 30, 40, 50, 60"
      ],
      [
        "C",
        "60, 50, 40, 30, 20, 15, 10"
      ],
      [
        "D",
        "30, 10, 15, 20, 40, 50, 60"
      ]
    ],
    "answer": "B",
    "correctText": "10, 15, 20, 30, 40, 50, 60",
    "explanation": "Varianta **B** este corecta. Intr-un BST, parcurgerea in inordine afiseaza cheile in ordine crescatoare.\n\nCheile sortate sunt:\n\n```text\n10, 15, 20, 30, 40, 50, 60\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, inordine.",
      "Raspunsul corect este B: 10, 15, 20, 30, 40, 50, 60."
    ],
    "keyRule": "Concept verificat: BST, inordine.",
    "wrong": {
      "A": "seamana cu o parcurgere preordine partiala.",
      "C": "este ordine descrescatoare.",
      "D": "nu respecta regula stanga-nod-dreapta."
    }
  },
  {
    "id": "sd-43",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, succesor in inordine",
    "difficulty": "mediu",
    "prompt": "In BST-ul obtinut prin inserarea cheilor:\n\n```text\n40, 20, 60, 10, 30, 50, 70\n```\n\nCare este succesorul in inordine al nodului `40`?",
    "options": [
      [
        "A",
        "20"
      ],
      [
        "B",
        "30"
      ],
      [
        "C",
        "50"
      ],
      [
        "D",
        "60"
      ]
    ],
    "answer": "C",
    "correctText": "50",
    "explanation": "Varianta **C** este corecta. Succesorul in inordine al unui nod este urmatorul element in ordinea crescatoare.\n\nParcurgerea in inordine este:\n\n```text\n10, 20, 30, 40, 50, 60, 70\n```\n\nDupa `40` urmeaza `50`.\n\nEchivalent, deoarece `40` are subarbore drept, succesorul este minimul din subarborele drept, adica `50`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, succesor in inordine.",
      "Raspunsul corect este C: 50."
    ],
    "keyRule": "Concept verificat: BST, succesor in inordine.",
    "wrong": {
      "A": "si **B** sunt mai mici decat `40`, deci nu pot fi succesori.",
      "D": "este in subarborele drept, dar nu este minimul din acel subarbore."
    }
  },
  {
    "id": "sd-44",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "BST, predecesor in inordine",
    "difficulty": "mediu",
    "prompt": "Intr-un BST, predecesorul in inordine al unui nod care are subarbore stang este:",
    "options": [
      [
        "A",
        "minimul din subarborele drept"
      ],
      [
        "B",
        "maximul din subarborele stang"
      ],
      [
        "C",
        "radacina arborelui"
      ],
      [
        "D",
        "orice frunza"
      ]
    ],
    "answer": "B",
    "correctText": "maximul din subarborele stang",
    "explanation": "Varianta **B** este corecta. Predecesorul in inordine este elementul imediat mai mic decat nodul curent. Daca exista subarbore stang, acesta este maximul din subarborele stang.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: BST, predecesor in inordine.",
      "Raspunsul corect este B: maximul din subarborele stang."
    ],
    "keyRule": "Concept verificat: BST, predecesor in inordine.",
    "wrong": {
      "A": "descrie succesorul, nu predecesorul.",
      "C": "radacina nu este automat predecesor.",
      "D": "nu orice frunza respecta conditia."
    }
  },
  {
    "id": "sd-45",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Aplicatii ale stivei",
    "difficulty": "usor",
    "prompt": "Care dintre urmatoarele structuri este cea mai potrivita pentru implementarea functiei „Undo” intr-un editor text?",
    "options": [
      [
        "A",
        "stiva"
      ],
      [
        "B",
        "coada"
      ],
      [
        "C",
        "heap"
      ],
      [
        "D",
        "hash table"
      ]
    ],
    "answer": "A",
    "correctText": "stiva",
    "explanation": "Varianta **A** este corecta. Operatia „Undo” trebuie sa anuleze ultima actiune efectuata. Aceasta corespunde principiului LIFO al stivei.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Aplicatii ale stivei.",
      "Raspunsul corect este A: stiva."
    ],
    "keyRule": "Concept verificat: Aplicatii ale stivei.",
    "wrong": {
      "B": "ar anula prima actiune, nu ultima.",
      "C": "ar extrage dupa prioritate, nu dupa momentul introducerii.",
      "D": "este util pentru cautare dupa cheie, nu pentru revenirea in ordinea inversa a actiunilor."
    }
  },
  {
    "id": "sd-46",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Aplicatii ale cozii",
    "difficulty": "usor",
    "prompt": "Care structura este cea mai potrivita pentru gestionarea clientilor care asteapta la ghiseu, in ordinea sosirii?",
    "options": [
      [
        "A",
        "stiva"
      ],
      [
        "B",
        "coada"
      ],
      [
        "C",
        "heap"
      ],
      [
        "D",
        "arbore binar de cautare"
      ]
    ],
    "answer": "B",
    "correctText": "coada",
    "explanation": "Varianta **B** este corecta. Clientii trebuie serviti in ordinea sosirii: primul venit, primul servit. Aceasta este exact regula FIFO a cozii.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Aplicatii ale cozii.",
      "Raspunsul corect este B: coada."
    ],
    "keyRule": "Concept verificat: Aplicatii ale cozii.",
    "wrong": {
      "A": "ar servi ultimul client sosit primul.",
      "C": "ar servi dupa prioritate, nu dupa ordine.",
      "D": "ar organiza clientii dupa chei, nu dupa sosire."
    }
  },
  {
    "id": "sd-47",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Heap, aplicatii",
    "difficulty": "mediu",
    "prompt": "Daca dorim sa obtinem mereu rapid cel mai mic element dintr-o colectie dinamica, structura potrivita este:",
    "options": [
      [
        "A",
        "min-heap"
      ],
      [
        "B",
        "stiva"
      ],
      [
        "C",
        "coada simpla"
      ],
      [
        "D",
        "lista nesortata"
      ]
    ],
    "answer": "A",
    "correctText": "min-heap",
    "explanation": "Varianta **A** este corecta. Un min-heap pastreaza minimul in radacina, deci accesul la minim se face in `O(1)`, iar inserarea si extragerea minimului in `O(log n)`.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Heap, aplicatii.",
      "Raspunsul corect este A: min-heap."
    ],
    "keyRule": "Concept verificat: Heap, aplicatii.",
    "wrong": {
      "B": "ofera acces la ultimul element introdus, nu la minim.",
      "C": "ofera acces la primul element introdus, nu la minim.",
      "D": "ar necesita cautarea prin toate elementele pentru a gasi minimul."
    }
  },
  {
    "id": "sd-48",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Hash table, factor de incarcare",
    "difficulty": "mediu",
    "prompt": "Intr-un hash table cu chaining, daca functia hash distribuie uniform cheile, lungimea medie a listelor este proportionala cu:",
    "options": [
      [
        "A",
        "factorul de incarcare"
      ],
      [
        "B",
        "inaltimea arborelui"
      ],
      [
        "C",
        "numarul de niveluri ale heapului"
      ],
      [
        "D",
        "numarul de paranteze din expresie"
      ]
    ],
    "answer": "A",
    "correctText": "factorul de incarcare",
    "explanation": "Varianta **A** este corecta. Factorul de incarcare este de obicei:\n\n```text\nalpha = n / m\n```\n\nunde `n` este numarul de chei, iar `m` este numarul de pozitii din tabel. In chaining, lungimea medie a listelor depinde de acest factor.",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Hash table, factor de incarcare.",
      "Raspunsul corect este A: factorul de incarcare."
    ],
    "keyRule": "Concept verificat: Hash table, factor de incarcare.",
    "wrong": {
      "B": "este specific arborilor.",
      "C": "este specific heapurilor.",
      "D": "nu are legatura cu hash table-ul."
    }
  },
  {
    "id": "sd-49",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Stiva, LIFO",
    "difficulty": "usor",
    "prompt": "Se considera o stiva in care se introduc, in ordine, valorile:\n\n```text\n1, 2, 3, 4\n```\n\nDaca apoi se extrag toate elementele, in ce ordine vor iesi?",
    "options": [
      [
        "A",
        "1, 2, 3, 4"
      ],
      [
        "B",
        "4, 3, 2, 1"
      ],
      [
        "C",
        "2, 1, 4, 3"
      ],
      [
        "D",
        "3, 4, 1, 2"
      ]
    ],
    "answer": "B",
    "correctText": "4, 3, 2, 1",
    "explanation": "Varianta **B** este corecta. Stiva functioneaza LIFO: ultimul element introdus este primul extras.\n\nIntroducem:\n\n```text\n1, apoi 2, apoi 3, apoi 4\n```\n\nExtragerea completa produce:\n\n```text\n4, 3, 2, 1\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Stiva, LIFO.",
      "Raspunsul corect este B: 4, 3, 2, 1."
    ],
    "keyRule": "Concept verificat: Stiva, LIFO.",
    "wrong": {
      "A": "este ordinea FIFO, specifica unei cozi.",
      "C": "si **D** nu respecta regula LIFO."
    }
  },
  {
    "id": "sd-50",
    "source": "curated",
    "discipline": "SD",
    "topic": "SD",
    "concept": "Coada, FIFO",
    "difficulty": "usor",
    "prompt": "Se considera o coada in care se introduc, in ordine, valorile:\n\n```text\n1, 2, 3, 4\n```\n\nDaca apoi se extrag toate elementele, in ce ordine vor iesi?",
    "options": [
      [
        "A",
        "1, 2, 3, 4"
      ],
      [
        "B",
        "4, 3, 2, 1"
      ],
      [
        "C",
        "2, 1, 4, 3"
      ],
      [
        "D",
        "3, 4, 1, 2"
      ]
    ],
    "answer": "A",
    "correctText": "1, 2, 3, 4",
    "explanation": "Varianta **A** este corecta. Coada functioneaza FIFO: primul element introdus este primul extras.\n\nIntroducem:\n\n```text\n1, apoi 2, apoi 3, apoi 4\n```\n\nExtragerea completa produce:\n\n```text\n1, 2, 3, 4\n```",
    "steps": [
      "Categoria: SD.",
      "Concept verificat: Coada, FIFO.",
      "Raspunsul corect este A: 1, 2, 3, 4."
    ],
    "keyRule": "Concept verificat: Coada, FIFO.",
    "wrong": {
      "B": "este ordinea LIFO, specifica unei stive.",
      "C": "si **D** nu respecta ordinea de sosire."
    }
  },
  {
    "id": "poo-1",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Clase si obiecte",
    "difficulty": "usor",
    "prompt": "Ce reprezinta o clasa in programarea orientata pe obiecte?",
    "options": [
      [
        "A",
        "O variabila care poate retine doar numere intregi"
      ],
      [
        "B",
        "Un sablon pe baza caruia pot fi create obiecte"
      ],
      [
        "C",
        "O functie care se executa automat la finalul programului"
      ],
      [
        "D",
        "O structura folosita exclusiv pentru stocarea fisierelor"
      ]
    ],
    "answer": "B",
    "correctText": "Un sablon pe baza caruia pot fi create obiecte",
    "explanation": "Varianta **B** este corecta. O clasa este un sablon care descrie proprietatile si comportamentele unor obiecte. Ea contine atribute si metode.\n\nDe exemplu, o clasa `Student` poate avea atribute precum `nume`, `grupa`, `medie` si metode precum `afiseazaDate()`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Clase si obiecte.",
      "Raspunsul corect este B: Un sablon pe baza caruia pot fi create obiecte."
    ],
    "keyRule": "Concept verificat: Clase si obiecte.",
    "wrong": {
      "A": "o clasa nu este o simpla variabila.",
      "C": "descrie mai degraba un destructor sau o metoda speciala, nu o clasa.",
      "D": "o clasa nu este folosita exclusiv pentru fisiere."
    }
  },
  {
    "id": "poo-2",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Clase si obiecte",
    "difficulty": "usor",
    "prompt": "Ce este un obiect?",
    "options": [
      [
        "A",
        "O instanta concreta a unei clase"
      ],
      [
        "B",
        "O metoda statica obligatorie"
      ],
      [
        "C",
        "Un fisier executabil"
      ],
      [
        "D",
        "O variabila globala accesibila din orice clasa"
      ]
    ],
    "answer": "A",
    "correctText": "O instanta concreta a unei clase",
    "explanation": "Varianta **A** este corecta. Un obiect este o instanta a unei clase. Daca o clasa este sablonul, obiectul este exemplarul concret creat pe baza acelui sablon.\n\nDe exemplu:\n\n```java\nStudent s = new Student();\n```\n\n`Student` este clasa, iar `s` este obiectul.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Clase si obiecte.",
      "Raspunsul corect este A: O instanta concreta a unei clase."
    ],
    "keyRule": "Concept verificat: Clase si obiecte.",
    "wrong": {
      "B": "un obiect nu este o metoda.",
      "C": "un obiect exista in memoria programului, nu este un fisier executabil.",
      "D": "un obiect nu este acelasi lucru cu o variabila globala."
    }
  },
  {
    "id": "poo-3",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Constructori",
    "difficulty": "usor",
    "prompt": "Care este rolul principal al constructorului?",
    "options": [
      [
        "A",
        "Sterge obiectul din memorie"
      ],
      [
        "B",
        "Initializeaza obiectul la creare"
      ],
      [
        "C",
        "Copiaza automat toate fisierele din proiect"
      ],
      [
        "D",
        "Opreste executia programului"
      ]
    ],
    "answer": "B",
    "correctText": "Initializeaza obiectul la creare",
    "explanation": "Varianta **B** este corecta. Constructorul este o metoda speciala apelata automat la crearea unui obiect. Rolul lui este sa initializeze starea obiectului.\n\nExemplu:\n\n```java\nclass Student {\n    String nume;\n\n    Student(String n) {\n        nume = n;\n    }\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Constructori.",
      "Raspunsul corect este B: Initializeaza obiectul la creare."
    ],
    "keyRule": "Concept verificat: Constructori.",
    "wrong": {
      "A": "stergerea obiectului este asociata cu destructorul sau garbage collector-ul.",
      "C": "constructorul nu copiaza fisiere.",
      "D": "constructorul nu opreste programul."
    }
  },
  {
    "id": "poo-4",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Constructori",
    "difficulty": "usor",
    "prompt": "Care afirmatie despre constructor este corecta?",
    "options": [
      [
        "A",
        "Are mereu tip de returnare `void`"
      ],
      [
        "B",
        "Are acelasi nume ca metoda `main`"
      ],
      [
        "C",
        "Are acelasi nume ca si clasa"
      ],
      [
        "D",
        "Poate fi apelat doar dupa distrugerea obiectului"
      ]
    ],
    "answer": "C",
    "correctText": "Are acelasi nume ca si clasa",
    "explanation": "Varianta **C** este corecta. In limbaje precum C++ si Java, constructorul are acelasi nume ca si clasa.\n\nDe exemplu, pentru clasa `Masina`, constructorul se numeste tot `Masina`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Constructori.",
      "Raspunsul corect este C: Are acelasi nume ca si clasa."
    ],
    "keyRule": "Concept verificat: Constructori.",
    "wrong": {
      "A": "un constructor nu are tip de returnare, nici macar `void`.",
      "B": "`main` este punctul de intrare al programului, nu numele constructorului.",
      "D": "constructorul se apeleaza la crearea obiectului."
    }
  },
  {
    "id": "poo-5",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Incapsulare",
    "difficulty": "usor",
    "prompt": "Ce reprezinta incapsularea?",
    "options": [
      [
        "A",
        "Ascunderea datelor interne si oferirea accesului controlat prin metode"
      ],
      [
        "B",
        "Mostenirea tuturor claselor dintr-o singura clasa"
      ],
      [
        "C",
        "Executarea metodelor in ordine alfabetica"
      ],
      [
        "D",
        "Stergerea automata a atributelor private"
      ]
    ],
    "answer": "A",
    "correctText": "Ascunderea datelor interne si oferirea accesului controlat prin metode",
    "explanation": "Varianta **A** este corecta. Incapsularea inseamna protejarea datelor interne ale unui obiect si accesarea lor prin metode publice, cum ar fi getteri si setteri.\n\nExemplu:\n\n```java\nprivate int varsta;\n\npublic int getVarsta() {\n    return varsta;\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Incapsulare.",
      "Raspunsul corect este A: Ascunderea datelor interne si oferirea accesului controlat prin metode."
    ],
    "keyRule": "Concept verificat: Incapsulare.",
    "wrong": {
      "B": "descrie gresit mostenirea, nu incapsularea.",
      "C": "nu are legatura cu POO.",
      "D": "atributul privat nu este sters automat."
    }
  },
  {
    "id": "poo-6",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Modificatori de acces",
    "difficulty": "usor",
    "prompt": "Ce efect are modificatorul de acces `private`?",
    "options": [
      [
        "A",
        "Permite accesul din orice clasa"
      ],
      [
        "B",
        "Permite accesul doar din interiorul clasei in care este declarat"
      ],
      [
        "C",
        "Permite accesul doar din clase aflate in alt pachet"
      ],
      [
        "D",
        "Face metoda obligatoriu statica"
      ]
    ],
    "answer": "B",
    "correctText": "Permite accesul doar din interiorul clasei in care este declarat",
    "explanation": "Varianta **B** este corecta. Un membru `private` poate fi accesat direct doar din interiorul clasei in care este definit.\n\nAstfel se protejeaza datele interne ale obiectului.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Modificatori de acces.",
      "Raspunsul corect este B: Permite accesul doar din interiorul clasei in care este declarat."
    ],
    "keyRule": "Concept verificat: Modificatori de acces.",
    "wrong": {
      "A": "descrie `public`, nu `private`.",
      "C": "`private` nu permite acces direct din alte clase.",
      "D": "`private` controleaza accesul, nu caracterul static."
    }
  },
  {
    "id": "poo-7",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Modificatori de acces",
    "difficulty": "usor",
    "prompt": "Ce efect are modificatorul de acces `public`?",
    "options": [
      [
        "A",
        "Membrul poate fi accesat din orice alta clasa, daca exista referinta potrivita"
      ],
      [
        "B",
        "Membrul poate fi accesat doar din clasa curenta"
      ],
      [
        "C",
        "Membrul poate fi folosit doar in constructor"
      ],
      [
        "D",
        "Membrul devine automat abstract"
      ]
    ],
    "answer": "A",
    "correctText": "Membrul poate fi accesat din orice alta clasa, daca exista referinta potrivita",
    "explanation": "Varianta **A** este corecta. Un membru `public` este accesibil din exteriorul clasei, daca se respecta regulile limbajului si exista o referinta valida.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Modificatori de acces.",
      "Raspunsul corect este A: Membrul poate fi accesat din orice alta clasa, daca exista referinta potrivita."
    ],
    "keyRule": "Concept verificat: Modificatori de acces.",
    "wrong": {
      "B": "descrie `private`.",
      "C": "`public` nu limiteaza folosirea la constructor.",
      "D": "`public` nu transforma automat metoda sau clasa in abstracta."
    }
  },
  {
    "id": "poo-8",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Mostenire",
    "difficulty": "usor",
    "prompt": "Ce reprezinta mostenirea?",
    "options": [
      [
        "A",
        "Posibilitatea unei clase de a prelua atribute si metode de la alta clasa"
      ],
      [
        "B",
        "Posibilitatea unei metode de a fi apelata o singura data"
      ],
      [
        "C",
        "Transformarea automata a tuturor atributelor in constante"
      ],
      [
        "D",
        "Stergerea obiectelor nefolosite"
      ]
    ],
    "answer": "A",
    "correctText": "Posibilitatea unei clase de a prelua atribute si metode de la alta clasa",
    "explanation": "Varianta **A** este corecta. Mostenirea permite definirea unei clase noi pornind de la o clasa existenta. Clasa derivata poate reutiliza si extinde comportamentul clasei de baza.\n\nExemplu:\n\n```java\nclass Animal { }\n\nclass Caine extends Animal { }\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Mostenire.",
      "Raspunsul corect este A: Posibilitatea unei clase de a prelua atribute si metode de la alta clasa."
    ],
    "keyRule": "Concept verificat: Mostenire.",
    "wrong": {
      "B": "nu are legatura cu mostenirea.",
      "C": "mostenirea nu transforma atributele in constante.",
      "D": "descrie mai degraba mecanisme de gestionare a memoriei."
    }
  },
  {
    "id": "poo-9",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Mostenire, terminologie",
    "difficulty": "usor",
    "prompt": "In relatia de mostenire, clasa care este extinsa se numeste:",
    "options": [
      [
        "A",
        "clasa derivata"
      ],
      [
        "B",
        "clasa copil"
      ],
      [
        "C",
        "clasa de baza / superclasa"
      ],
      [
        "D",
        "obiect temporar"
      ]
    ],
    "answer": "C",
    "correctText": "clasa de baza / superclasa",
    "explanation": "Varianta **C** este corecta. Clasa extinsa se numeste clasa de baza, clasa parinte sau superclasa. Clasa care mosteneste se numeste clasa derivata, clasa copil sau subclasa.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Mostenire, terminologie.",
      "Raspunsul corect este C: clasa de baza / superclasa."
    ],
    "keyRule": "Concept verificat: Mostenire, terminologie.",
    "wrong": {
      "A": "este clasa care mosteneste, nu cea mostenita.",
      "B": "este sinonim pentru clasa derivata.",
      "D": "nu are legatura cu mostenirea."
    }
  },
  {
    "id": "poo-10",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Mostenire, overriding",
    "difficulty": "mediu",
    "prompt": "Ce reprezinta suprascrierea unei metode?",
    "options": [
      [
        "A",
        "Definirea in subclasa a unei metode cu aceeasi semnatura ca in superclasa"
      ],
      [
        "B",
        "Definirea mai multor metode cu acelasi nume, dar parametri diferiti"
      ],
      [
        "C",
        "Stergerea metodei din memorie"
      ],
      [
        "D",
        "Apelarea metodei de doua ori consecutiv"
      ]
    ],
    "answer": "A",
    "correctText": "Definirea in subclasa a unei metode cu aceeasi semnatura ca in superclasa",
    "explanation": "Varianta **A** este corecta. Suprascrierea, numita si overriding, apare cand o subclasa redefinește o metoda mostenita de la superclasa, folosind aceeasi semnatura.\n\nExemplu:\n\n```java\nclass Animal {\n    void sunet() { }\n}\n\nclass Caine extends Animal {\n    @Override\n    void sunet() { }\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Mostenire, overriding.",
      "Raspunsul corect este A: Definirea in subclasa a unei metode cu aceeasi semnatura ca in superclasa."
    ],
    "keyRule": "Concept verificat: Mostenire, overriding.",
    "wrong": {
      "B": "descrie supraincarcarea, adica overloading.",
      "C": "metoda nu este stearsa din memorie.",
      "D": "nu are legatura cu overriding."
    }
  },
  {
    "id": "poo-11",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Overloading",
    "difficulty": "mediu",
    "prompt": "Ce reprezinta supraincarcarea unei metode?",
    "options": [
      [
        "A",
        "Definirea mai multor metode cu acelasi nume, dar liste diferite de parametri"
      ],
      [
        "B",
        "Redefinirea unei metode din clasa de baza cu aceeasi semnatura"
      ],
      [
        "C",
        "Stergerea unei metode private"
      ],
      [
        "D",
        "Transformarea unei metode in atribut"
      ]
    ],
    "answer": "A",
    "correctText": "Definirea mai multor metode cu acelasi nume, dar liste diferite de parametri",
    "explanation": "Varianta **A** este corecta. Supraincarcarea, numita si overloading, inseamna definirea mai multor metode cu acelasi nume, dar cu parametri diferiti ca numar, tip sau ordine.\n\nExemplu:\n\n```java\nvoid afiseaza(int x) { }\nvoid afiseaza(String s) { }\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Overloading.",
      "Raspunsul corect este A: Definirea mai multor metode cu acelasi nume, dar liste diferite de parametri."
    ],
    "keyRule": "Concept verificat: Overloading.",
    "wrong": {
      "B": "descrie overriding, nu overloading.",
      "C": "nu are legatura cu supraincarcarea.",
      "D": "este imposibila conceptual: o metoda nu devine atribut prin overloading."
    }
  },
  {
    "id": "poo-12",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Overloading vs overriding",
    "difficulty": "mediu",
    "prompt": "Care este diferenta principala dintre overloading si overriding?",
    "options": [
      [
        "A",
        "Overloading inseamna metode cu acelasi nume si parametri diferiti; overriding inseamna redefinirea unei metode mostenite"
      ],
      [
        "B",
        "Overloading se face doar la clase abstracte; overriding doar la clase finale"
      ],
      [
        "C",
        "Overloading sterge metodele vechi; overriding sterge clasa de baza"
      ],
      [
        "D",
        "Nu exista nicio diferenta"
      ]
    ],
    "answer": "A",
    "correctText": "Overloading inseamna metode cu acelasi nume si parametri diferiti; overriding inseamna redefinirea unei metode mostenite",
    "explanation": "Varianta **A** este corecta. Overloading apare in aceeasi clasa sau in clase inrudite, cand metodele au acelasi nume, dar parametri diferiti. Overriding apare in mostenire, cand o subclasa redefineste metoda superclasei.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Overloading vs overriding.",
      "Raspunsul corect este A: Overloading inseamna metode cu acelasi nume si parametri diferiti; overriding inseamna redefinirea unei metode mostenite."
    ],
    "keyRule": "Concept verificat: Overloading vs overriding.",
    "wrong": {
      "B": "overloading si overriding nu sunt limitate astfel.",
      "C": "niciuna dintre tehnici nu sterge automat metode sau clase.",
      "D": "sunt concepte diferite."
    }
  },
  {
    "id": "poo-13",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Polimorfism",
    "difficulty": "mediu",
    "prompt": "Ce este polimorfismul?",
    "options": [
      [
        "A",
        "Capacitatea aceluiasi apel de metoda de a avea comportamente diferite in functie de obiectul real"
      ],
      [
        "B",
        "Capacitatea unei variabile de a fi doar de tip intreg"
      ],
      [
        "C",
        "Transformarea automata a unei clase in interfata"
      ],
      [
        "D",
        "Stergerea tuturor constructorilor"
      ]
    ],
    "answer": "A",
    "correctText": "Capacitatea aceluiasi apel de metoda de a avea comportamente diferite in functie de obiectul real",
    "explanation": "Varianta **A** este corecta. Polimorfismul permite tratarea obiectelor diferite printr-un tip comun, dar comportamentul efectiv depinde de tipul real al obiectului.\n\nExemplu:\n\n```java\nAnimal a = new Caine();\na.sunet();\n```\n\nDaca `sunet()` este suprascrisa, se apeleaza versiunea din `Caine`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Polimorfism.",
      "Raspunsul corect este A: Capacitatea aceluiasi apel de metoda de a avea comportamente diferite in functie de obiectul real."
    ],
    "keyRule": "Concept verificat: Polimorfism.",
    "wrong": {
      "B": "nu are legatura cu polimorfismul.",
      "C": "clasele nu devin automat interfete.",
      "D": "polimorfismul nu sterge constructori."
    }
  },
  {
    "id": "poo-14",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Late binding",
    "difficulty": "mediu",
    "prompt": "Ce reprezinta late binding in contextul polimorfismului?",
    "options": [
      [
        "A",
        "Decizia privind metoda apelata se ia la compilare"
      ],
      [
        "B",
        "Decizia privind metoda apelata se ia la runtime, in functie de tipul real al obiectului"
      ],
      [
        "C",
        "Programul asteapta terminarea tuturor constructorilor inainte de compilare"
      ],
      [
        "D",
        "Obiectele sunt create doar dupa terminarea programului"
      ]
    ],
    "answer": "B",
    "correctText": "Decizia privind metoda apelata se ia la runtime, in functie de tipul real al obiectului",
    "explanation": "Varianta **B** este corecta. Late binding, sau legarea tarzie, inseamna ca metoda apelata este determinata la momentul executiei, in functie de obiectul real, nu doar de tipul referintei.\n\nEste mecanismul care permite polimorfismul dinamic.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Late binding.",
      "Raspunsul corect este B: Decizia privind metoda apelata se ia la runtime, in functie de tipul real al obiectului."
    ],
    "keyRule": "Concept verificat: Late binding.",
    "wrong": {
      "A": "descrie early binding.",
      "C": "este o formulare fara sens in contextul polimorfismului.",
      "D": "obiectele sunt create in timpul executiei, nu dupa terminarea programului."
    }
  },
  {
    "id": "poo-15",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Clase abstracte",
    "difficulty": "usor",
    "prompt": "Ce este o clasa abstracta?",
    "options": [
      [
        "A",
        "O clasa care nu poate fi instantiata direct"
      ],
      [
        "B",
        "O clasa care nu poate avea metode"
      ],
      [
        "C",
        "O clasa care poate contine doar atribute publice"
      ],
      [
        "D",
        "O clasa folosita exclusiv pentru fisiere"
      ]
    ],
    "answer": "A",
    "correctText": "O clasa care nu poate fi instantiata direct",
    "explanation": "Varianta **A** este corecta. O clasa abstracta este o clasa care nu poate fi instantiata direct. Ea poate contine metode abstracte si metode concrete.\n\nExemplu:\n\n```java\nabstract class Forma {\n    abstract double arie();\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Clase abstracte.",
      "Raspunsul corect este A: O clasa care nu poate fi instantiata direct."
    ],
    "keyRule": "Concept verificat: Clase abstracte.",
    "wrong": {
      "B": "o clasa abstracta poate avea metode.",
      "C": "poate avea atribute cu diferiti modificatori de acces.",
      "D": "nu are legatura cu clasele abstracte."
    }
  },
  {
    "id": "poo-16",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Metode abstracte",
    "difficulty": "usor",
    "prompt": "Ce este o metoda abstracta?",
    "options": [
      [
        "A",
        "O metoda declarata fara implementare, care trebuie implementata in subclase concrete"
      ],
      [
        "B",
        "O metoda care are obligatoriu corp gol `{}`"
      ],
      [
        "C",
        "O metoda care nu poate fi mostenita"
      ],
      [
        "D",
        "O metoda care se executa automat la fiecare secunda"
      ]
    ],
    "answer": "A",
    "correctText": "O metoda declarata fara implementare, care trebuie implementata in subclase concrete",
    "explanation": "Varianta **A** este corecta. O metoda abstracta este declarata fara corp si trebuie implementata de clasele derivate concrete.\n\nExemplu:\n\n```java\nabstract void deseneaza();\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Metode abstracte.",
      "Raspunsul corect este A: O metoda declarata fara implementare, care trebuie implementata in subclase concrete."
    ],
    "keyRule": "Concept verificat: Metode abstracte.",
    "wrong": {
      "B": "o metoda abstracta nu are corp.",
      "C": "metodele abstracte sunt tocmai destinate implementarii in subclase.",
      "D": "nu are legatura cu metodele abstracte."
    }
  },
  {
    "id": "poo-17",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Clase abstracte",
    "difficulty": "mediu",
    "prompt": "Ce se intampla daca o clasa contine o metoda abstracta?",
    "options": [
      [
        "A",
        "Clasa trebuie declarata abstracta"
      ],
      [
        "B",
        "Clasa devine automat finala"
      ],
      [
        "C",
        "Clasa nu mai poate avea constructor"
      ],
      [
        "D",
        "Clasa nu poate avea atribute"
      ]
    ],
    "answer": "A",
    "correctText": "Clasa trebuie declarata abstracta",
    "explanation": "Varianta **A** este corecta. Daca o clasa contine cel putin o metoda abstracta, clasa trebuie declarata abstracta, deoarece nu este complet implementata.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Clase abstracte.",
      "Raspunsul corect este A: Clasa trebuie declarata abstracta."
    ],
    "keyRule": "Concept verificat: Clase abstracte.",
    "wrong": {
      "B": "`final` si `abstract` sunt concepte opuse in contextul mostenirii.",
      "C": "o clasa abstracta poate avea constructor.",
      "D": "o clasa abstracta poate avea atribute."
    }
  },
  {
    "id": "poo-18",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Java, mostenire",
    "difficulty": "usor",
    "prompt": "In Java, ce cuvant-cheie se foloseste pentru mostenirea unei clase?",
    "options": [
      [
        "A",
        "`implements`"
      ],
      [
        "B",
        "`extends`"
      ],
      [
        "C",
        "`inherits`"
      ],
      [
        "D",
        "`instanceof`"
      ]
    ],
    "answer": "B",
    "correctText": "`extends`",
    "explanation": "Varianta **B** este corecta. In Java, o clasa mosteneste alta clasa folosind `extends`.\n\nExemplu:\n\n```java\nclass Caine extends Animal { }\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Java, mostenire.",
      "Raspunsul corect este B: `extends`."
    ],
    "keyRule": "Concept verificat: Java, mostenire.",
    "wrong": {
      "A": "se foloseste pentru implementarea unei interfete.",
      "C": "nu este cuvant-cheie Java.",
      "D": "este operator folosit pentru verificarea tipului unui obiect."
    }
  },
  {
    "id": "poo-19",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Java, interfete",
    "difficulty": "usor",
    "prompt": "In Java, ce cuvant-cheie se foloseste pentru implementarea unei interfete?",
    "options": [
      [
        "A",
        "`extends`"
      ],
      [
        "B",
        "`implements`"
      ],
      [
        "C",
        "`abstract`"
      ],
      [
        "D",
        "`super`"
      ]
    ],
    "answer": "B",
    "correctText": "`implements`",
    "explanation": "Varianta **B** este corecta. O clasa implementeaza o interfata folosind `implements`.\n\nExemplu:\n\n```java\nclass Caine implements AnimalDeCompanie { }\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Java, interfete.",
      "Raspunsul corect este B: `implements`."
    ],
    "keyRule": "Concept verificat: Java, interfete.",
    "wrong": {
      "A": "se foloseste pentru mostenirea unei clase sau pentru extinderea unei interfete de catre alta interfata.",
      "C": "declara o clasa sau metoda abstracta.",
      "D": "este folosit pentru referirea la membrii superclasei."
    }
  },
  {
    "id": "poo-20",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Java, `super`",
    "difficulty": "mediu",
    "prompt": "Ce rol are cuvantul-cheie `super` in Java?",
    "options": [
      [
        "A",
        "Face clasa imposibil de mostenit"
      ],
      [
        "B",
        "Permite referirea la constructorul sau membrii clasei parinte"
      ],
      [
        "C",
        "Creeaza automat o interfata"
      ],
      [
        "D",
        "Sterge obiectul curent din memorie"
      ]
    ],
    "answer": "B",
    "correctText": "Permite referirea la constructorul sau membrii clasei parinte",
    "explanation": "Varianta **B** este corecta. `super` este folosit pentru a apela constructorul clasei parinte sau pentru a accesa metode/atribute din superclasa.\n\nExemplu:\n\n```java\nsuper();\nsuper.metoda();\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Java, `super`.",
      "Raspunsul corect este B: Permite referirea la constructorul sau membrii clasei parinte."
    ],
    "keyRule": "Concept verificat: Java, `super`.",
    "wrong": {
      "A": "descrie `final`, nu `super`.",
      "C": "`super` nu creeaza interfete.",
      "D": "Java gestioneaza memoria prin garbage collector."
    }
  },
  {
    "id": "poo-21",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Java, `this`",
    "difficulty": "usor",
    "prompt": "Ce rol are cuvantul-cheie `this` in Java?",
    "options": [
      [
        "A",
        "Se refera la obiectul curent"
      ],
      [
        "B",
        "Se refera mereu la clasa parinte"
      ],
      [
        "C",
        "Sterge obiectul curent"
      ],
      [
        "D",
        "Face metoda abstracta"
      ]
    ],
    "answer": "A",
    "correctText": "Se refera la obiectul curent",
    "explanation": "Varianta **A** este corecta. `this` se refera la obiectul curent. Este folosit adesea pentru a diferentia intre atributele clasei si parametrii metodei sau constructorului.\n\nExemplu:\n\n```java\nclass Student {\n    String nume;\n\n    Student(String nume) {\n        this.nume = nume;\n    }\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Java, `this`.",
      "Raspunsul corect este A: Se refera la obiectul curent."
    ],
    "keyRule": "Concept verificat: Java, `this`.",
    "wrong": {
      "B": "descrie mai degraba `super`.",
      "C": "`this` nu sterge obiectul.",
      "D": "`this` nu are legatura cu metodele abstracte."
    }
  },
  {
    "id": "poo-22",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Exceptii",
    "difficulty": "usor",
    "prompt": "Ce se intampla daca o exceptie este aruncata intr-o metoda si nu este prinsa in acea metoda?",
    "options": [
      [
        "A",
        "Programul continua obligatoriu normal"
      ],
      [
        "B",
        "Exceptia se propaga catre metoda apelanta"
      ],
      [
        "C",
        "Exceptia este ignorata automat"
      ],
      [
        "D",
        "Metoda este transformata in constructor"
      ]
    ],
    "answer": "B",
    "correctText": "Exceptia se propaga catre metoda apelanta",
    "explanation": "Varianta **B** este corecta. Daca o exceptie nu este prinsa intr-o metoda, ea se propaga catre metoda care a apelat metoda curenta. Procesul continua pe stiva de apeluri pana cand exceptia este prinsa sau programul se opreste.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Exceptii.",
      "Raspunsul corect este B: Exceptia se propaga catre metoda apelanta."
    ],
    "keyRule": "Concept verificat: Exceptii.",
    "wrong": {
      "A": "o exceptie neprinsa poate opri programul.",
      "C": "exceptiile nu sunt ignorate automat.",
      "D": "nu are legatura cu mecanismul exceptiilor."
    }
  },
  {
    "id": "poo-23",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Exceptii, try-catch",
    "difficulty": "usor",
    "prompt": "Care bloc este folosit pentru tratarea unei exceptii in Java?",
    "options": [
      [
        "A",
        "`try-catch`"
      ],
      [
        "B",
        "`for-while`"
      ],
      [
        "C",
        "`class-object`"
      ],
      [
        "D",
        "`public-private`"
      ]
    ],
    "answer": "A",
    "correctText": "`try-catch`",
    "explanation": "Varianta **A** este corecta. In Java, o exceptie se trateaza folosind blocuri `try-catch`.\n\nExemplu:\n\n```java\ntry {\n    // cod care poate arunca exceptie\n} catch (Exception e) {\n    // tratare exceptie\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Exceptii, try-catch.",
      "Raspunsul corect este A: `try-catch`."
    ],
    "keyRule": "Concept verificat: Exceptii, try-catch.",
    "wrong": {
      "B": "combina doua structuri repetitive, nu trateaza exceptii.",
      "C": "sunt concepte POO, nu mecanism de tratare.",
      "D": "sunt modificatori de acces, nu blocuri pentru exceptii."
    }
  },
  {
    "id": "poo-24",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Exceptii, finally",
    "difficulty": "mediu",
    "prompt": "Ce rol are blocul `finally` in Java?",
    "options": [
      [
        "A",
        "Se executa de obicei indiferent daca apare sau nu o exceptie"
      ],
      [
        "B",
        "Se executa doar daca nu exista exceptii"
      ],
      [
        "C",
        "Se executa doar la compilare"
      ],
      [
        "D",
        "Inlocuieste constructorul clasei"
      ]
    ],
    "answer": "A",
    "correctText": "Se executa de obicei indiferent daca apare sau nu o exceptie",
    "explanation": "Varianta **A** este corecta. Blocul `finally` este folosit pentru cod care trebuie executat indiferent daca a aparut sau nu o exceptie, de exemplu inchiderea unei resurse.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Exceptii, finally.",
      "Raspunsul corect este A: Se executa de obicei indiferent daca apare sau nu o exceptie."
    ],
    "keyRule": "Concept verificat: Exceptii, finally.",
    "wrong": {
      "B": "`finally` se executa si cand apare exceptie, in mod normal.",
      "C": "se executa la runtime, nu la compilare.",
      "D": "nu are legatura cu constructorii."
    }
  },
  {
    "id": "poo-25",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Constructor de copiere",
    "difficulty": "mediu",
    "prompt": "Ce este constructorul de copiere in C++?",
    "options": [
      [
        "A",
        "Un constructor care creeaza un obiect nou ca o copie a unui obiect existent"
      ],
      [
        "B",
        "O metoda care sterge automat obiectele duplicate"
      ],
      [
        "C",
        "O functie care copiaza codul sursa al clasei"
      ],
      [
        "D",
        "O metoda care poate fi apelata doar pentru clase abstracte"
      ]
    ],
    "answer": "A",
    "correctText": "Un constructor care creeaza un obiect nou ca o copie a unui obiect existent",
    "explanation": "Varianta **A** este corecta. Constructorul de copiere creeaza un obiect nou pornind de la un alt obiect de acelasi tip.\n\nExemplu in C++:\n\n```cpp\nStudent(const Student& altStudent) {\n    // copiere campuri\n}\n```\n\nEste important mai ales cand obiectul gestioneaza resurse dinamice.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Constructor de copiere.",
      "Raspunsul corect este A: Un constructor care creeaza un obiect nou ca o copie a unui obiect existent."
    ],
    "keyRule": "Concept verificat: Constructor de copiere.",
    "wrong": {
      "B": "constructorul de copiere nu sterge obiecte.",
      "C": "nu copiaza cod sursa.",
      "D": "nu este limitat la clase abstracte."
    }
  },
  {
    "id": "poo-26",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Constructor implicit",
    "difficulty": "usor",
    "prompt": "Ce se intampla daca o clasa Java nu defineste niciun constructor?",
    "options": [
      [
        "A",
        "Programul nu compileaza"
      ],
      [
        "B",
        "Java genereaza automat un constructor implicit fara parametri"
      ],
      [
        "C",
        "Clasa devine abstracta automat"
      ],
      [
        "D",
        "Obiectele clasei nu pot fi create niciodata"
      ]
    ],
    "answer": "B",
    "correctText": "Java genereaza automat un constructor implicit fara parametri",
    "explanation": "Varianta **B** este corecta. Daca o clasa nu declara niciun constructor, compilatorul Java genereaza automat un constructor implicit fara parametri.\n\nExemplu:\n\n```java\nclass Student {\n    String nume;\n}\n```\n\nPentru aceasta clasa, se poate face:\n\n```java\nStudent s = new Student();\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Constructor implicit.",
      "Raspunsul corect este B: Java genereaza automat un constructor implicit fara parametri."
    ],
    "keyRule": "Concept verificat: Constructor implicit.",
    "wrong": {
      "A": "lipsa unui constructor explicit nu produce eroare.",
      "C": "o clasa nu devine abstracta automat.",
      "D": "obiectele pot fi create folosind constructorul implicit."
    }
  },
  {
    "id": "poo-27",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Constructori in Java",
    "difficulty": "mediu",
    "prompt": "Ce se intampla in Java daca o clasa defineste un constructor cu parametri, dar nu defineste explicit constructor fara parametri?",
    "options": [
      [
        "A",
        "Java genereaza automat si constructorul fara parametri"
      ],
      [
        "B",
        "Constructorul fara parametri nu mai este generat automat"
      ],
      [
        "C",
        "Clasa nu poate avea obiecte"
      ],
      [
        "D",
        "Toate atributele devin `static`"
      ]
    ],
    "answer": "B",
    "correctText": "Constructorul fara parametri nu mai este generat automat",
    "explanation": "Varianta **B** este corecta. In Java, constructorul implicit fara parametri este generat automat doar daca nu exista niciun constructor declarat. Daca definim un constructor cu parametri, constructorul fara parametri trebuie scris explicit daca avem nevoie de el.\n\nExemplu:\n\n```java\nclass Student {\n    Student(String nume) { }\n}\n```\n\nApelul:\n\n```java\nnew Student();\n```\n\nnu va compila, deoarece nu exista constructor fara parametri.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Constructori in Java.",
      "Raspunsul corect este B: Constructorul fara parametri nu mai este generat automat."
    ],
    "keyRule": "Concept verificat: Constructori in Java.",
    "wrong": {
      "A": "Java nu mai genereaza constructor implicit dupa ce exista un constructor definit.",
      "C": "obiectele pot fi create folosind constructorul cu parametri.",
      "D": "constructorii nu schimba atributele in `static`."
    }
  },
  {
    "id": "poo-28",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Membri statici",
    "difficulty": "usor",
    "prompt": "Ce reprezinta un membru `static` intr-o clasa?",
    "options": [
      [
        "A",
        "Un membru care apartine clasei, nu fiecarei instante separat"
      ],
      [
        "B",
        "Un membru care poate fi accesat doar din constructor"
      ],
      [
        "C",
        "Un membru care este sters dupa fiecare apel de metoda"
      ],
      [
        "D",
        "Un membru care nu poate avea valoare"
      ]
    ],
    "answer": "A",
    "correctText": "Un membru care apartine clasei, nu fiecarei instante separat",
    "explanation": "Varianta **A** este corecta. Un membru `static` apartine clasei, nu unui obiect individual. Toate obiectele clasei impart acelasi membru static.\n\nExemplu:\n\n```java\nclass Student {\n    static int nrStudenti;\n}\n```\n\n`nrStudenti` este comun pentru toate instantele clasei `Student`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Membri statici.",
      "Raspunsul corect este A: Un membru care apartine clasei, nu fiecarei instante separat."
    ],
    "keyRule": "Concept verificat: Membri statici.",
    "wrong": {
      "B": "un membru static poate fi accesat si din alte metode.",
      "C": "un membru static nu este sters dupa fiecare apel.",
      "D": "un membru static poate avea valoare."
    }
  },
  {
    "id": "poo-29",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "`static` in Java",
    "difficulty": "mediu",
    "prompt": "Ce restrictie importanta are o metoda `static` in Java?",
    "options": [
      [
        "A",
        "Nu poate accesa direct membrii non-statici ai clasei fara un obiect"
      ],
      [
        "B",
        "Nu poate avea parametri"
      ],
      [
        "C",
        "Nu poate returna valori"
      ],
      [
        "D",
        "Nu poate fi apelata din `main`"
      ]
    ],
    "answer": "A",
    "correctText": "Nu poate accesa direct membrii non-statici ai clasei fara un obiect",
    "explanation": "Varianta **A** este corecta. O metoda `static` apartine clasei, nu unui obiect concret. De aceea, ea nu poate accesa direct atribute sau metode non-statice, deoarece acestea apartin unei instante.\n\nExemplu gresit:\n\n```java\nclass Test {\n    int x;\n\n    static void f() {\n        System.out.println(x); // eroare\n    }\n}\n```\n\nPentru acces la `x`, este nevoie de un obiect.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: `static` in Java.",
      "Raspunsul corect este A: Nu poate accesa direct membrii non-statici ai clasei fara un obiect."
    ],
    "keyRule": "Concept verificat: `static` in Java.",
    "wrong": {
      "B": "metodele statice pot avea parametri.",
      "C": "pot returna valori.",
      "D": "`main` este chiar o metoda statica."
    }
  },
  {
    "id": "poo-30",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Interfete Java",
    "difficulty": "usor",
    "prompt": "Ce reprezinta o interfata in Java?",
    "options": [
      [
        "A",
        "Un contract care specifica metode ce trebuie implementate de clase"
      ],
      [
        "B",
        "O clasa care poate fi instantiata direct mereu"
      ],
      [
        "C",
        "O variabila privata globala"
      ],
      [
        "D",
        "Un constructor special pentru clase abstracte"
      ]
    ],
    "answer": "A",
    "correctText": "Un contract care specifica metode ce trebuie implementate de clase",
    "explanation": "Varianta **A** este corecta. O interfata defineste un contract. Clasele care implementeaza interfata trebuie sa ofere implementari pentru metodele cerute, daca nu sunt abstracte.\n\nExemplu:\n\n```java\ninterface Desenabil {\n    void deseneaza();\n}\n```\n\nO clasa poate implementa aceasta interfata:\n\n```java\nclass Cerc implements Desenabil {\n    public void deseneaza() { }\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Interfete Java.",
      "Raspunsul corect este A: Un contract care specifica metode ce trebuie implementate de clase."
    ],
    "keyRule": "Concept verificat: Interfete Java.",
    "wrong": {
      "B": "interfetele nu se instantiaza direct.",
      "C": "o interfata nu este o variabila.",
      "D": "interfata nu este constructor."
    }
  },
  {
    "id": "poo-31",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Interfete, mostenire multipla de comportament",
    "difficulty": "mediu",
    "prompt": "Care afirmatie despre interfetele Java este corecta?",
    "options": [
      [
        "A",
        "O clasa poate implementa mai multe interfete"
      ],
      [
        "B",
        "O clasa poate extinde mai multe clase concrete folosind `extends`"
      ],
      [
        "C",
        "O interfata nu poate contine nicio metoda"
      ],
      [
        "D",
        "Interfetele sunt identice cu obiectele"
      ]
    ],
    "answer": "A",
    "correctText": "O clasa poate implementa mai multe interfete",
    "explanation": "Varianta **A** este corecta. In Java, o clasa poate implementa mai multe interfete, ceea ce permite o forma de mostenire multipla la nivel de comportament.\n\nExemplu:\n\n```java\nclass Robot implements Desenabil, Programabil {\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Interfete, mostenire multipla de comportament.",
      "Raspunsul corect este A: O clasa poate implementa mai multe interfete."
    ],
    "keyRule": "Concept verificat: Interfete, mostenire multipla de comportament.",
    "wrong": {
      "B": "Java nu permite mostenire multipla de clase.",
      "C": "interfetele pot contine metode.",
      "D": "interfata este un tip/contract, nu o instanta concreta."
    }
  },
  {
    "id": "poo-32",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Interfete si clase concrete",
    "difficulty": "mediu",
    "prompt": "Ce se intampla daca o clasa concreta implementeaza o interfata, dar nu implementeaza toate metodele abstracte ale interfetei?",
    "options": [
      [
        "A",
        "Clasa trebuie declarata abstracta sau apare eroare de compilare"
      ],
      [
        "B",
        "Metodele lipsa sunt ignorate automat"
      ],
      [
        "C",
        "Interfata este stearsa automat"
      ],
      [
        "D",
        "Clasa devine `static`"
      ]
    ],
    "answer": "A",
    "correctText": "Clasa trebuie declarata abstracta sau apare eroare de compilare",
    "explanation": "Varianta **A** este corecta. O clasa concreta trebuie sa implementeze toate metodele abstracte mostenite din interfata. Daca nu le implementeaza, clasa trebuie declarata `abstract`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Interfete si clase concrete.",
      "Raspunsul corect este A: Clasa trebuie declarata abstracta sau apare eroare de compilare."
    ],
    "keyRule": "Concept verificat: Interfete si clase concrete.",
    "wrong": {
      "B": "metodele lipsa nu sunt ignorate.",
      "C": "interfata nu este stearsa.",
      "D": "lipsa implementarii nu transforma clasa in `static`."
    }
  },
  {
    "id": "poo-33",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Java, `instanceof`",
    "difficulty": "usor",
    "prompt": "Ce reprezinta operatorul `instanceof` in Java?",
    "options": [
      [
        "A",
        "Verifica daca un obiect este instanta unui anumit tip"
      ],
      [
        "B",
        "Creeaza un obiect nou"
      ],
      [
        "C",
        "Apeleaza constructorul clasei parinte"
      ],
      [
        "D",
        "Sterge o instanta din memorie"
      ]
    ],
    "answer": "A",
    "correctText": "Verifica daca un obiect este instanta unui anumit tip",
    "explanation": "Varianta **A** este corecta. Operatorul `instanceof` verifica daca un obiect este instanta unei clase sau a unei interfete.\n\nExemplu:\n\n```java\nif (a instanceof Caine) {\n    // a poate fi tratat ca un Caine\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Java, `instanceof`.",
      "Raspunsul corect este A: Verifica daca un obiect este instanta unui anumit tip."
    ],
    "keyRule": "Concept verificat: Java, `instanceof`.",
    "wrong": {
      "B": "obiectele se creeaza cu `new`.",
      "C": "constructorul parintelui se apeleaza cu `super`.",
      "D": "Java nu sterge explicit obiecte cu `instanceof`."
    }
  },
  {
    "id": "poo-34",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Polimorfism, downcasting",
    "difficulty": "mediu",
    "prompt": "Ce reprezinta conversia descendenta, adica downcasting?",
    "options": [
      [
        "A",
        "Conversia unei referinte de tip superclasa catre un tip subclasa"
      ],
      [
        "B",
        "Conversia unei clase in interfata la compilare"
      ],
      [
        "C",
        "Transformarea automata a unui obiect in constructor"
      ],
      [
        "D",
        "Copierea tuturor metodelor statice intr-o clasa noua"
      ]
    ],
    "answer": "A",
    "correctText": "Conversia unei referinte de tip superclasa catre un tip subclasa",
    "explanation": "Varianta **A** este corecta. Downcasting inseamna conversia unei referinte de tip mai general catre un tip mai specific.\n\nExemplu:\n\n```java\nAnimal a = new Caine();\nCaine c = (Caine) a;\n```\n\nDowncasting-ul trebuie facut cu atentie, deoarece poate produce eroare la runtime daca obiectul real nu este de tipul dorit.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Polimorfism, downcasting.",
      "Raspunsul corect este A: Conversia unei referinte de tip superclasa catre un tip subclasa."
    ],
    "keyRule": "Concept verificat: Polimorfism, downcasting.",
    "wrong": {
      "B": "nu descrie downcasting.",
      "C": "obiectul nu devine constructor.",
      "D": "nu are legatura cu conversiile de tip."
    }
  },
  {
    "id": "poo-35",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Polimorfism, upcasting",
    "difficulty": "mediu",
    "prompt": "Ce este upcasting-ul?",
    "options": [
      [
        "A",
        "Conversia unei referinte de tip subclasa catre un tip superclasa"
      ],
      [
        "B",
        "Conversia unei metode in atribut"
      ],
      [
        "C",
        "Transformarea unei clase concrete in fisier text"
      ],
      [
        "D",
        "Apelarea unei metode private din exteriorul clasei"
      ]
    ],
    "answer": "A",
    "correctText": "Conversia unei referinte de tip subclasa catre un tip superclasa",
    "explanation": "Varianta **A** este corecta. Upcasting-ul inseamna tratarea unui obiect de tip subclasa ca obiect de tip superclasa.\n\nExemplu:\n\n```java\nCaine c = new Caine();\nAnimal a = c;\n```\n\nAcest lucru este sigur si se face automat.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Polimorfism, upcasting.",
      "Raspunsul corect este A: Conversia unei referinte de tip subclasa catre un tip superclasa."
    ],
    "keyRule": "Concept verificat: Polimorfism, upcasting.",
    "wrong": {
      "B": "nu are legatura cu tipurile.",
      "C": "este fara sens in context POO.",
      "D": "este interzis de regulile de acces daca metoda este `private`."
    }
  },
  {
    "id": "poo-36",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Polimorfism, late binding",
    "difficulty": "mediu",
    "prompt": "Se considera codul Java:\n\n```java\nclass Animal {\n    void sunet() {\n        System.out.println(\"Animal\");\n    }\n}\n\nclass Caine extends Animal {\n    void sunet() {\n        System.out.println(\"Caine\");\n    }\n}\n\nAnimal a = new Caine();\na.sunet();\n```\n\nCe se afiseaza?",
    "options": [
      [
        "A",
        "Animal"
      ],
      [
        "B",
        "Caine"
      ],
      [
        "C",
        "Eroare, deoarece tipul referintei este Animal"
      ],
      [
        "D",
        "Nu se afiseaza nimic"
      ]
    ],
    "answer": "B",
    "correctText": "Caine",
    "explanation": "Varianta **B** este corecta. Desi referinta este de tip `Animal`, obiectul real este de tip `Caine`. Deoarece metoda `sunet()` este suprascrisa, se aplica late binding si se apeleaza metoda din `Caine`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Polimorfism, late binding.",
      "Raspunsul corect este B: Caine."
    ],
    "keyRule": "Concept verificat: Polimorfism, late binding.",
    "wrong": {
      "A": "metoda este aleasa dupa tipul real al obiectului.",
      "C": "upcasting-ul este permis.",
      "D": "metoda se executa si afiseaza text."
    }
  },
  {
    "id": "poo-37",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Late binding",
    "difficulty": "mediu",
    "prompt": "Se considera codul Java:\n\n```java\nclass A {\n    void f() {\n        System.out.println(\"A\");\n    }\n}\n\nclass B extends A {\n    void f() {\n        System.out.println(\"B\");\n    }\n}\n\nA x = new B();\n```\n\nCare afirmatie este corecta pentru apelul `x.f()`?",
    "options": [
      [
        "A",
        "Se apeleaza metoda din `A`, deoarece referinta este de tip `A`"
      ],
      [
        "B",
        "Se apeleaza metoda din `B`, deoarece obiectul real este de tip `B`"
      ],
      [
        "C",
        "Apelul este invalid deoarece `B` mosteneste `A`"
      ],
      [
        "D",
        "Se apeleaza ambele metode automat"
      ]
    ],
    "answer": "B",
    "correctText": "Se apeleaza metoda din `B`, deoarece obiectul real este de tip `B`",
    "explanation": "Varianta **B** este corecta. La metodele suprascrise, Java foloseste legare dinamica. Metoda apelata este determinata dupa tipul real al obiectului, adica `B`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Late binding.",
      "Raspunsul corect este B: Se apeleaza metoda din `B`, deoarece obiectul real este de tip `B`."
    ],
    "keyRule": "Concept verificat: Late binding.",
    "wrong": {
      "A": "ignora polimorfismul dinamic.",
      "C": "o referinta de tip superclasa poate indica un obiect de tip subclasa.",
      "D": "nu se apeleaza automat ambele metode."
    }
  },
  {
    "id": "poo-38",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "`final`, overriding",
    "difficulty": "mediu",
    "prompt": "Ce se intampla daca o metoda este declarata `final` in Java?",
    "options": [
      [
        "A",
        "Nu poate fi suprascrisa in subclase"
      ],
      [
        "B",
        "Trebuie obligatoriu suprascrisa in subclase"
      ],
      [
        "C",
        "Devine constructor"
      ],
      [
        "D",
        "Poate fi apelata doar o singura data"
      ]
    ],
    "answer": "A",
    "correctText": "Nu poate fi suprascrisa in subclase",
    "explanation": "Varianta **A** este corecta. O metoda `final` nu poate fi suprascrisa de clasele derivate. Ea isi pastreaza implementarea din clasa in care a fost declarata.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: `final`, overriding.",
      "Raspunsul corect este A: Nu poate fi suprascrisa in subclase."
    ],
    "keyRule": "Concept verificat: `final`, overriding.",
    "wrong": {
      "B": "este opusul realitatii.",
      "C": "o metoda `final` nu devine constructor.",
      "D": "`final` nu limiteaza numarul de apeluri."
    }
  },
  {
    "id": "poo-39",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Clase `final`",
    "difficulty": "usor",
    "prompt": "Ce se intampla daca o clasa este declarata `final` in Java?",
    "options": [
      [
        "A",
        "Nu poate fi mostenita"
      ],
      [
        "B",
        "Nu poate avea metode"
      ],
      [
        "C",
        "Nu poate avea constructor"
      ],
      [
        "D",
        "Devine interfata"
      ]
    ],
    "answer": "A",
    "correctText": "Nu poate fi mostenita",
    "explanation": "Varianta **A** este corecta. O clasa `final` nu poate fi extinsa de alte clase.\n\nExemplu:\n\n```java\nfinal class Utilitar { }\n```\n\nNu putem avea:\n\n```java\nclass AltaClasa extends Utilitar { } // eroare\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Clase `final`.",
      "Raspunsul corect este A: Nu poate fi mostenita."
    ],
    "keyRule": "Concept verificat: Clase `final`.",
    "wrong": {
      "B": "o clasa finala poate avea metode.",
      "C": "poate avea constructor.",
      "D": "nu devine interfata."
    }
  },
  {
    "id": "poo-40",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Modificatori de acces, mostenire",
    "difficulty": "greu",
    "prompt": "Ce reprezinta o metoda `private` in contextul mostenirii?",
    "options": [
      [
        "A",
        "Poate fi suprascrisa normal in subclasa"
      ],
      [
        "B",
        "Nu este accesibila direct in subclasa si nu participa la overriding in sens obisnuit"
      ],
      [
        "C",
        "Devine automat `public` in subclasa"
      ],
      [
        "D",
        "Devine automat abstracta"
      ]
    ],
    "answer": "B",
    "correctText": "Nu este accesibila direct in subclasa si nu participa la overriding in sens obisnuit",
    "explanation": "Varianta **B** este corecta. O metoda `private` este accesibila doar in clasa in care a fost declarata. Daca in subclasa definim o metoda cu acelasi nume, aceasta nu suprascrie metoda privata, ci este o metoda separata.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Modificatori de acces, mostenire.",
      "Raspunsul corect este B: Nu este accesibila direct in subclasa si nu participa la overriding in sens obisnuit."
    ],
    "keyRule": "Concept verificat: Modificatori de acces, mostenire.",
    "wrong": {
      "A": "metodele private nu sunt suprascrise normal.",
      "C": "modificatorul nu devine automat `public`.",
      "D": "`private` nu transforma metoda in abstracta."
    }
  },
  {
    "id": "poo-41",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Overriding, reguli de acces",
    "difficulty": "greu",
    "prompt": "Ce se intampla daca o metoda suprascrisa in subclasa are un modificator de acces mai restrictiv decat metoda din superclasa?",
    "options": [
      [
        "A",
        "Este permis intotdeauna"
      ],
      [
        "B",
        "Nu este permis in Java"
      ],
      [
        "C",
        "Metoda devine automat statica"
      ],
      [
        "D",
        "Superclasa este stearsa"
      ]
    ],
    "answer": "B",
    "correctText": "Nu este permis in Java",
    "explanation": "Varianta **B** este corecta. In Java, o metoda suprascrisa nu poate reduce vizibilitatea metodei din superclasa.\n\nDe exemplu, daca metoda din superclasa este `public`, metoda din subclasa trebuie sa fie tot `public`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Overriding, reguli de acces.",
      "Raspunsul corect este B: Nu este permis in Java."
    ],
    "keyRule": "Concept verificat: Overriding, reguli de acces.",
    "wrong": {
      "A": "reducerea vizibilitatii este interzisa.",
      "C": "modificatorul de acces nu face metoda statica.",
      "D": "superclasa nu este stearsa."
    }
  },
  {
    "id": "poo-42",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Compozitie",
    "difficulty": "mediu",
    "prompt": "Ce este compozitia in POO?",
    "options": [
      [
        "A",
        "O relatie de tip „has-a”, in care un obiect contine alte obiecte"
      ],
      [
        "B",
        "O relatie in care o clasa devine automat abstracta"
      ],
      [
        "C",
        "O metoda de sortare a obiectelor"
      ],
      [
        "D",
        "O tehnica de tratare a exceptiilor"
      ]
    ],
    "answer": "A",
    "correctText": "O relatie de tip „has-a”, in care un obiect contine alte obiecte",
    "explanation": "Varianta **A** este corecta. Compozitia este o relatie de tip „has-a”. De exemplu, o clasa `Masina` poate contine un obiect de tip `Motor`.\n\n```java\nclass Masina {\n    private Motor motor;\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Compozitie.",
      "Raspunsul corect este A: O relatie de tip „has-a”, in care un obiect contine alte obiecte."
    ],
    "keyRule": "Concept verificat: Compozitie.",
    "wrong": {
      "B": "compozitia nu face clasa abstracta.",
      "C": "nu descrie sortare.",
      "D": "exceptiile sunt alt mecanism."
    }
  },
  {
    "id": "poo-43",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Mostenire vs compozitie",
    "difficulty": "mediu",
    "prompt": "Care este diferenta principala dintre mostenire si compozitie?",
    "options": [
      [
        "A",
        "Mostenirea descrie o relatie „is-a”, compozitia descrie o relatie „has-a”"
      ],
      [
        "B",
        "Mostenirea se foloseste doar pentru variabile intregi"
      ],
      [
        "C",
        "Compozitia este posibila doar in clase abstracte"
      ],
      [
        "D",
        "Nu exista nicio diferenta"
      ]
    ],
    "answer": "A",
    "correctText": "Mostenirea descrie o relatie „is-a”, compozitia descrie o relatie „has-a”",
    "explanation": "Varianta **A** este corecta. Mostenirea exprima faptul ca o clasa este un caz particular al alteia. Compozitia exprima faptul ca un obiect contine alte obiecte.\n\nExemple:\n\n```text\nCaine is-a Animal\nMasina has-a Motor\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Mostenire vs compozitie.",
      "Raspunsul corect este A: Mostenirea descrie o relatie „is-a”, compozitia descrie o relatie „has-a”."
    ],
    "keyRule": "Concept verificat: Mostenire vs compozitie.",
    "wrong": {
      "B": "este fara legatura cu POO.",
      "C": "compozitia poate fi folosita in orice clasa.",
      "D": "relatiile sunt diferite conceptual."
    }
  },
  {
    "id": "poo-44",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Constructor chaining",
    "difficulty": "mediu",
    "prompt": "Ce este constructor chaining in Java?",
    "options": [
      [
        "A",
        "Apelarea unui constructor din alt constructor folosind `this(...)` sau `super(...)`"
      ],
      [
        "B",
        "Transformarea unui constructor in metoda abstracta"
      ],
      [
        "C",
        "Stergerea automata a constructorilor supraincarcati"
      ],
      [
        "D",
        "Copierea unei clase in alta clasa"
      ]
    ],
    "answer": "A",
    "correctText": "Apelarea unui constructor din alt constructor folosind `this(...)` sau `super(...)`",
    "explanation": "Varianta **A** este corecta. Constructor chaining inseamna apelarea unui constructor din alt constructor, fie din aceeasi clasa cu `this(...)`, fie din clasa parinte cu `super(...)`.\n\nExemplu:\n\n```java\nclass Student {\n    Student() {\n        this(\"Necunoscut\");\n    }\n\n    Student(String nume) {\n    }\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Constructor chaining.",
      "Raspunsul corect este A: Apelarea unui constructor din alt constructor folosind `this(...)` sau `super(...)`."
    ],
    "keyRule": "Concept verificat: Constructor chaining.",
    "wrong": {
      "B": "constructorii nu devin metode abstracte.",
      "C": "constructorii nu sunt stersi automat.",
      "D": "nu se copiaza clase."
    }
  },
  {
    "id": "poo-45",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Constructori, `super`",
    "difficulty": "mediu",
    "prompt": "In Java, apelul `super(...)` intr-un constructor trebuie sa fie:",
    "options": [
      [
        "A",
        "ultima instructiune din constructor"
      ],
      [
        "B",
        "prima instructiune din constructor"
      ],
      [
        "C",
        "plasat obligatoriu dupa orice atribuire"
      ],
      [
        "D",
        "interzis in constructori"
      ]
    ],
    "answer": "B",
    "correctText": "prima instructiune din constructor",
    "explanation": "Varianta **B** este corecta. In Java, apelul `super(...)`, daca este folosit explicit, trebuie sa fie prima instructiune din constructor.\n\nAcest lucru asigura initializarea partii de superclasa inaintea partii de subclasa.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Constructori, `super`.",
      "Raspunsul corect este B: prima instructiune din constructor."
    ],
    "keyRule": "Concept verificat: Constructori, `super`.",
    "wrong": {
      "A": "`super(...)` nu poate fi ultima instructiune daca exista alte instructiuni inainte.",
      "C": "trebuie sa fie inaintea atribuirilor.",
      "D": "`super(...)` este permis si des folosit."
    }
  },
  {
    "id": "poo-46",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Exceptii Java",
    "difficulty": "mediu",
    "prompt": "Ce este o exceptie verificata, checked exception, in Java?",
    "options": [
      [
        "A",
        "O exceptie care trebuie tratata sau declarata cu `throws`"
      ],
      [
        "B",
        "O exceptie care este ignorata automat de compilator"
      ],
      [
        "C",
        "O exceptie care apare doar in clase abstracte"
      ],
      [
        "D",
        "O exceptie care nu poate fi prinsa cu `catch`"
      ]
    ],
    "answer": "A",
    "correctText": "O exceptie care trebuie tratata sau declarata cu `throws`",
    "explanation": "Varianta **A** este corecta. Checked exceptions sunt verificate la compilare. Daca o metoda poate arunca o astfel de exceptie, ea trebuie fie tratata cu `try-catch`, fie declarata cu `throws`.\n\nExemplu:\n\n```java\nvoid citesteFisier() throws IOException {\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Exceptii Java.",
      "Raspunsul corect este A: O exceptie care trebuie tratata sau declarata cu `throws`."
    ],
    "keyRule": "Concept verificat: Exceptii Java.",
    "wrong": {
      "B": "compilatorul nu le ignora.",
      "C": "nu au legatura cu clasele abstracte.",
      "D": "pot fi prinse cu `catch`."
    }
  },
  {
    "id": "poo-47",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Exceptii Java",
    "difficulty": "mediu",
    "prompt": "Ce este o exceptie neverificata, unchecked exception, in Java?",
    "options": [
      [
        "A",
        "O exceptie derivata de obicei din `RuntimeException`, care nu trebuie obligatoriu declarata sau prinsa"
      ],
      [
        "B",
        "O exceptie imposibil de tratat"
      ],
      [
        "C",
        "O exceptie care apare doar la compilare"
      ],
      [
        "D",
        "O metoda abstracta fara corp"
      ]
    ],
    "answer": "A",
    "correctText": "O exceptie derivata de obicei din `RuntimeException`, care nu trebuie obligatoriu declarata sau prinsa",
    "explanation": "Varianta **A** este corecta. Unchecked exceptions sunt exceptii care apar de obicei din erori de programare, precum accesarea unei referinte `null` sau impartirea la zero. Ele deriva de obicei din `RuntimeException`.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Exceptii Java.",
      "Raspunsul corect este A: O exceptie derivata de obicei din `RuntimeException`, care nu trebuie obligatoriu declarata sau prinsa."
    ],
    "keyRule": "Concept verificat: Exceptii Java.",
    "wrong": {
      "B": "pot fi tratate, chiar daca nu este obligatoriu.",
      "C": "apar la runtime.",
      "D": "descrie o metoda abstracta, nu o exceptie."
    }
  },
  {
    "id": "poo-48",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Exceptii, try-catch-finally",
    "difficulty": "mediu",
    "prompt": "Ce se afiseaza?\n\n```java\ntry {\n    int x = 10 / 0;\n    System.out.println(\"A\");\n} catch (ArithmeticException e) {\n    System.out.println(\"B\");\n} finally {\n    System.out.println(\"C\");\n}\n```",
    "options": [
      [
        "A",
        "A"
      ],
      [
        "B",
        "B"
      ],
      [
        "C",
        "B C"
      ],
      [
        "D",
        "A C"
      ]
    ],
    "answer": "C",
    "correctText": "B C",
    "explanation": "Varianta **C** este corecta. Instructiunea `10 / 0` arunca `ArithmeticException`, deci linia care afiseaza `A` nu se mai executa. Exceptia este prinsa in `catch`, unde se afiseaza `B`. Apoi se executa `finally`, unde se afiseaza `C`.\n\nRezultatul este:\n\n```text\nB\nC\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Exceptii, try-catch-finally.",
      "Raspunsul corect este C: B C."
    ],
    "keyRule": "Concept verificat: Exceptii, try-catch-finally.",
    "wrong": {
      "A": "apare exceptie inainte de afisarea lui `A`.",
      "B": "este incompleta deoarece `finally` se executa.",
      "D": "`A` nu se afiseaza."
    }
  },
  {
    "id": "poo-49",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Exceptii, `throw` vs `throws`",
    "difficulty": "mediu",
    "prompt": "Care este diferenta dintre `throw` si `throws` in Java?",
    "options": [
      [
        "A",
        "`throw` arunca efectiv o exceptie; `throws` declara ca o metoda poate arunca exceptii"
      ],
      [
        "B",
        "`throws` arunca efectiv o exceptie; `throw` declara metoda abstracta"
      ],
      [
        "C",
        "Ambele sunt identice"
      ],
      [
        "D",
        "`throw` se foloseste doar pentru constructori, iar `throws` doar pentru interfete"
      ]
    ],
    "answer": "A",
    "correctText": "`throw` arunca efectiv o exceptie; `throws` declara ca o metoda poate arunca exceptii",
    "explanation": "Varianta **A** este corecta. `throw` este folosit in interiorul codului pentru a arunca o exceptie. `throws` apare in semnatura metodei si declara ca metoda poate arunca anumite exceptii.\n\nExemplu:\n\n```java\nvoid f() throws Exception {\n    throw new Exception();\n}\n```",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Exceptii, `throw` vs `throws`.",
      "Raspunsul corect este A: `throw` arunca efectiv o exceptie; `throws` declara ca o metoda poate arunca exceptii."
    ],
    "keyRule": "Concept verificat: Exceptii, `throw` vs `throws`.",
    "wrong": {
      "B": "inverseaza semnificatiile.",
      "C": "cele doua au roluri diferite.",
      "D": "nu exista aceasta limitare."
    }
  },
  {
    "id": "poo-50",
    "source": "curated",
    "discipline": "POO",
    "topic": "POO",
    "concept": "Constructor de copiere",
    "difficulty": "mediu",
    "prompt": "Care afirmatie despre constructorul de copiere este corecta?",
    "options": [
      [
        "A",
        "Este apelat pentru a initializa un obiect nou pe baza unui obiect existent"
      ],
      [
        "B",
        "Este acelasi lucru cu destructorul"
      ],
      [
        "C",
        "Este folosit exclusiv pentru metode statice"
      ],
      [
        "D",
        "Nu poate primi parametri"
      ]
    ],
    "answer": "A",
    "correctText": "Este apelat pentru a initializa un obiect nou pe baza unui obiect existent",
    "explanation": "Varianta **A** este corecta. Constructorul de copiere creeaza un obiect nou ca o copie a unui obiect existent. In C++, forma uzuala este:\n\n```cpp\nClasa(const Clasa& altObiect);\n```\n\nEste important mai ales cand obiectul contine pointeri sau resurse dinamice, deoarece poate fi nevoie de copiere profunda.",
    "steps": [
      "Categoria: POO.",
      "Concept verificat: Constructor de copiere.",
      "Raspunsul corect este A: Este apelat pentru a initializa un obiect nou pe baza unui obiect existent."
    ],
    "keyRule": "Concept verificat: Constructor de copiere.",
    "wrong": {
      "B": "destructorul elibereaza resurse, nu creeaza copii.",
      "C": "constructorul de copiere tine de obiecte, nu de metode statice.",
      "D": "primeste de obicei un parametru de tip referinta constanta la acelasi tip."
    }
  },
  {
    "id": "bd-1",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Model relational, structura datelor",
    "difficulty": "usor",
    "prompt": "In modelul relational, datele sunt organizate in principal sub forma de:",
    "options": [
      [
        "A",
        "grafuri orientate"
      ],
      [
        "B",
        "tabele, numite relatii"
      ],
      [
        "C",
        "fisiere text nestructurate"
      ],
      [
        "D",
        "arbori binari de cautare"
      ]
    ],
    "answer": "B",
    "correctText": "tabele, numite relatii",
    "explanation": "Varianta **B** este corecta. Modelul relational organizeaza datele in tabele, numite si relatii. Fiecare tabel are randuri si coloane.\n\nUn rand reprezinta o inregistrare, iar o coloana reprezinta un atribut.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Model relational, structura datelor.",
      "Raspunsul corect este B: tabele, numite relatii."
    ],
    "keyRule": "Concept verificat: Model relational, structura datelor.",
    "wrong": {
      "A": "grafurile sunt specifice bazelor de date de tip graf, nu modelului relational.",
      "C": "modelul relational este structurat, nu nestructurat.",
      "D": "arborii binari de cautare sunt structuri de date, nu forma fundamentala de organizare a datelor relationale."
    }
  },
  {
    "id": "bd-2",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Model relational, tuplu",
    "difficulty": "usor",
    "prompt": "Intr-o tabela relationala, un tuplu reprezinta:",
    "options": [
      [
        "A",
        "o coloana"
      ],
      [
        "B",
        "o constrangere"
      ],
      [
        "C",
        "un rand"
      ],
      [
        "D",
        "o cheie straina"
      ]
    ],
    "answer": "C",
    "correctText": "un rand",
    "explanation": "Varianta **C** este corecta. In modelul relational, un tuplu corespunde unui rand din tabela. El contine valorile atributelor pentru o anumita entitate sau inregistrare.\n\nDe exemplu, intr-o tabela `Studenti`, un tuplu poate reprezenta un student concret.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Model relational, tuplu.",
      "Raspunsul corect este C: un rand."
    ],
    "keyRule": "Concept verificat: Model relational, tuplu.",
    "wrong": {
      "A": "o coloana se numeste atribut.",
      "B": "o constrangere este o regula aplicata datelor.",
      "D": "o cheie straina este un atribut sau grup de atribute care refera alta tabela."
    }
  },
  {
    "id": "bd-3",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Model relational, atribut",
    "difficulty": "usor",
    "prompt": "Intr-o tabela relationala, un atribut reprezinta:",
    "options": [
      [
        "A",
        "o coloana"
      ],
      [
        "B",
        "un rand"
      ],
      [
        "C",
        "o baza de date intreaga"
      ],
      [
        "D",
        "o instructiune SQL"
      ]
    ],
    "answer": "A",
    "correctText": "o coloana",
    "explanation": "Varianta **A** este corecta. Un atribut corespunde unei coloane dintr-o tabela. El descrie o proprietate a entitatilor din tabela.\n\nDe exemplu, pentru tabela `Studenti`, atributele pot fi `id_student`, `nume`, `grupa`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Model relational, atribut.",
      "Raspunsul corect este A: o coloana."
    ],
    "keyRule": "Concept verificat: Model relational, atribut.",
    "wrong": {
      "B": "randul este un tuplu.",
      "C": "o baza de date contine mai multe obiecte, nu este un atribut.",
      "D": "instructiunile SQL sunt comenzi, nu atribute."
    }
  },
  {
    "id": "bd-4",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Cheie primara, constrangeri",
    "difficulty": "usor",
    "prompt": "Care este rolul unei chei primare?",
    "options": [
      [
        "A",
        "Identifica in mod unic fiecare rand dintr-o tabela"
      ],
      [
        "B",
        "Permite valori duplicate obligatoriu"
      ],
      [
        "C",
        "Este folosita doar pentru sortarea alfabetica"
      ],
      [
        "D",
        "Poate contine mereu valoarea `NULL`"
      ]
    ],
    "answer": "A",
    "correctText": "Identifica in mod unic fiecare rand dintr-o tabela",
    "explanation": "Varianta **A** este corecta. Cheia primara identifica unic fiecare inregistrare dintr-o tabela. Valorile ei trebuie sa fie unice si, in mod normal, nenule.\n\nExemplu:\n\n```sql id=\"26mbm3\"\nCREATE TABLE Studenti (\n    id_student INT PRIMARY KEY,\n    nume VARCHAR(100)\n);\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Cheie primara, constrangeri.",
      "Raspunsul corect este A: Identifica in mod unic fiecare rand dintr-o tabela."
    ],
    "keyRule": "Concept verificat: Cheie primara, constrangeri.",
    "wrong": {
      "B": "cheia primara nu permite duplicate.",
      "C": "rolul ei este identificarea unica, nu sortarea.",
      "D": "cheia primara nu trebuie sa fie `NULL`."
    }
  },
  {
    "id": "bd-5",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Cheie straina, integritate referentiala",
    "difficulty": "usor",
    "prompt": "Ce reprezinta o cheie straina?",
    "options": [
      [
        "A",
        "O cheie care identifica unic randul din tabela curenta"
      ],
      [
        "B",
        "Un atribut sau grup de atribute care refera cheia primara din alta tabela"
      ],
      [
        "C",
        "O coloana care trebuie sa fie mereu text"
      ],
      [
        "D",
        "O comanda pentru stergerea bazei de date"
      ]
    ],
    "answer": "B",
    "correctText": "Un atribut sau grup de atribute care refera cheia primara din alta tabela",
    "explanation": "Varianta **B** este corecta. O cheie straina, sau foreign key, creeaza o legatura intre doua tabele. Ea contine valori care trebuie sa existe in cheia primara a tabelei referite.\n\nExemplu:\n\n```sql id=\"nd5hg4\"\nCREATE TABLE Comenzi (\n    id_comanda INT PRIMARY KEY,\n    id_client INT,\n    FOREIGN KEY (id_client) REFERENCES Clienti(id_client)\n);\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Cheie straina, integritate referentiala.",
      "Raspunsul corect este B: Un atribut sau grup de atribute care refera cheia primara din alta tabela."
    ],
    "keyRule": "Concept verificat: Cheie straina, integritate referentiala.",
    "wrong": {
      "A": "descrie cheia primara, nu cheia straina.",
      "C": "o cheie straina poate avea diferite tipuri de date.",
      "D": "cheia straina este o constrangere, nu o comanda de stergere."
    }
  },
  {
    "id": "bd-6",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Constrangeri relationale",
    "difficulty": "usor",
    "prompt": "Ce constrangere asigura faptul ca o coloana nu poate avea valori duplicate?",
    "options": [
      [
        "A",
        "`NOT NULL`"
      ],
      [
        "B",
        "`UNIQUE`"
      ],
      [
        "C",
        "`DEFAULT`"
      ],
      [
        "D",
        "`CHECK`"
      ]
    ],
    "answer": "B",
    "correctText": "`UNIQUE`",
    "explanation": "Varianta **B** este corecta. Constrangerea `UNIQUE` impune ca valorile dintr-o coloana sau combinatie de coloane sa fie distincte.\n\nExemplu:\n\n```sql id=\"o59svl\"\nemail VARCHAR(100) UNIQUE\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Constrangeri relationale.",
      "Raspunsul corect este B: `UNIQUE`."
    ],
    "keyRule": "Concept verificat: Constrangeri relationale.",
    "wrong": {
      "A": "impiedica valorile `NULL`, dar nu impiedica duplicatele.",
      "C": "stabileste o valoare implicita, nu unicitate.",
      "D": "verifica o conditie, dar nu este specializata pentru unicitate."
    }
  },
  {
    "id": "bd-7",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Constrangeri, `NOT NULL`",
    "difficulty": "usor",
    "prompt": "Ce constrangere asigura faptul ca o coloana nu poate avea valoarea `NULL`?",
    "options": [
      [
        "A",
        "`UNIQUE`"
      ],
      [
        "B",
        "`NOT NULL`"
      ],
      [
        "C",
        "`FOREIGN KEY`"
      ],
      [
        "D",
        "`ORDER BY`"
      ]
    ],
    "answer": "B",
    "correctText": "`NOT NULL`",
    "explanation": "Varianta **B** este corecta. Constrangerea `NOT NULL` obliga ca fiecare rand sa aiba o valoare pentru acea coloana.\n\nExemplu:\n\n```sql id=\"yoo75y\"\nnume VARCHAR(100) NOT NULL\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Constrangeri, `NOT NULL`.",
      "Raspunsul corect este B: `NOT NULL`."
    ],
    "keyRule": "Concept verificat: Constrangeri, `NOT NULL`.",
    "wrong": {
      "A": "asigura unicitatea, nu obligativitatea valorii.",
      "C": "defineste o relatie cu alta tabela.",
      "D": "sorteaza rezultatul unei interogari, nu este constrangere de integritate."
    }
  },
  {
    "id": "bd-8",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "DDL/LDD",
    "difficulty": "usor",
    "prompt": "Care instructiune SQL apartine limbajului de definire a datelor, LDD/DDL?",
    "options": [
      [
        "A",
        "`SELECT`"
      ],
      [
        "B",
        "`INSERT`"
      ],
      [
        "C",
        "`CREATE TABLE`"
      ],
      [
        "D",
        "`UPDATE`"
      ]
    ],
    "answer": "C",
    "correctText": "`CREATE TABLE`",
    "explanation": "Varianta **C** este corecta. `CREATE TABLE` face parte din DDL/LDD, deoarece defineste structura unei baze de date.\n\nDDL include comenzi precum:\n\n```text id=\"q8b5du\"\nCREATE\nALTER\nDROP\nTRUNCATE\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: DDL/LDD.",
      "Raspunsul corect este C: `CREATE TABLE`."
    ],
    "keyRule": "Concept verificat: DDL/LDD.",
    "wrong": {
      "A": "este folosita pentru interogarea datelor.",
      "B": "face parte din LMD/DML, deoarece insereaza date.",
      "D": "face parte din LMD/DML, deoarece modifica date existente."
    }
  },
  {
    "id": "bd-9",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "DML/LMD",
    "difficulty": "usor",
    "prompt": "Care instructiune SQL apartine limbajului de manipulare a datelor, LMD/DML?",
    "options": [
      [
        "A",
        "`CREATE DATABASE`"
      ],
      [
        "B",
        "`DROP TABLE`"
      ],
      [
        "C",
        "`INSERT`"
      ],
      [
        "D",
        "`GRANT`"
      ]
    ],
    "answer": "C",
    "correctText": "`INSERT`",
    "explanation": "Varianta **C** este corecta. `INSERT` este o comanda DML/LMD, deoarece adauga randuri intr-o tabela.\n\nDML include comenzi precum:\n\n```text id=\"y5jw8l\"\nINSERT\nUPDATE\nDELETE\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: DML/LMD.",
      "Raspunsul corect este C: `INSERT`."
    ],
    "keyRule": "Concept verificat: DML/LMD.",
    "wrong": {
      "A": "este DDL, deoarece creeaza o baza de date.",
      "B": "este DDL, deoarece sterge structura unei tabele.",
      "D": "apartine limbajului de control al datelor, DCL/LCD."
    }
  },
  {
    "id": "bd-10",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "DCL/LCD",
    "difficulty": "usor",
    "prompt": "Care instructiune apartine limbajului de control al datelor, LCD/DCL?",
    "options": [
      [
        "A",
        "`SELECT`"
      ],
      [
        "B",
        "`GRANT`"
      ],
      [
        "C",
        "`INSERT`"
      ],
      [
        "D",
        "`ALTER TABLE`"
      ]
    ],
    "answer": "B",
    "correctText": "`GRANT`",
    "explanation": "Varianta **B** este corecta. `GRANT` este folosita pentru acordarea de drepturi asupra obiectelor bazei de date.\n\nDCL/LCD include comenzi precum:\n\n```text id=\"p7gya6\"\nGRANT\nREVOKE\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: DCL/LCD.",
      "Raspunsul corect este B: `GRANT`."
    ],
    "keyRule": "Concept verificat: DCL/LCD.",
    "wrong": {
      "A": "este folosita pentru interogarea datelor.",
      "C": "este DML/LMD.",
      "D": "este DDL/LDD."
    }
  },
  {
    "id": "bd-11",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, interogare date",
    "difficulty": "usor",
    "prompt": "Ce face comanda SQL `SELECT`?",
    "options": [
      [
        "A",
        "Creeaza o tabela noua"
      ],
      [
        "B",
        "Sterge o baza de date"
      ],
      [
        "C",
        "Interogheaza si returneaza date din una sau mai multe tabele"
      ],
      [
        "D",
        "Acorda drepturi unui utilizator"
      ]
    ],
    "answer": "C",
    "correctText": "Interogheaza si returneaza date din una sau mai multe tabele",
    "explanation": "Varianta **C** este corecta. `SELECT` este folosita pentru a extrage date din tabele.\n\nExemplu:\n\n```sql id=\"ieqfdz\"\nSELECT nume, salariu\nFROM Angajati;\n```\n\nAceasta interogare returneaza coloanele `nume` si `salariu` din tabela `Angajati`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, interogare date.",
      "Raspunsul corect este C: Interogheaza si returneaza date din una sau mai multe tabele."
    ],
    "keyRule": "Concept verificat: SQL, interogare date.",
    "wrong": {
      "A": "descrie `CREATE TABLE`.",
      "B": "descrie `DROP DATABASE`.",
      "D": "descrie `GRANT`."
    }
  },
  {
    "id": "bd-12",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, filtrare",
    "difficulty": "usor",
    "prompt": "Ce face clauza `WHERE` intr-o interogare SQL?",
    "options": [
      [
        "A",
        "Sorteaza rezultatul"
      ],
      [
        "B",
        "Grupeaza randurile"
      ],
      [
        "C",
        "Filtreaza randurile dupa o conditie"
      ],
      [
        "D",
        "Creeaza o tabela noua"
      ]
    ],
    "answer": "C",
    "correctText": "Filtreaza randurile dupa o conditie",
    "explanation": "Varianta **C** este corecta. `WHERE` este folosita pentru a selecta doar randurile care respecta o anumita conditie.\n\nExemplu:\n\n```sql id=\"6owbsk\"\nSELECT *\nFROM Angajati\nWHERE salariu > 5000;\n```\n\nReturneaza doar angajatii cu salariul mai mare de 5000.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, filtrare.",
      "Raspunsul corect este C: Filtreaza randurile dupa o conditie."
    ],
    "keyRule": "Concept verificat: SQL, filtrare.",
    "wrong": {
      "A": "descrie `ORDER BY`.",
      "B": "descrie `GROUP BY`.",
      "D": "descrie `CREATE TABLE`."
    }
  },
  {
    "id": "bd-13",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, sortare",
    "difficulty": "usor",
    "prompt": "Ce face clauza `ORDER BY`?",
    "options": [
      [
        "A",
        "Filtreaza randurile"
      ],
      [
        "B",
        "Sorteaza rezultatul unei interogari"
      ],
      [
        "C",
        "Sterge randurile duplicate din tabela"
      ],
      [
        "D",
        "Creeaza o cheie primara"
      ]
    ],
    "answer": "B",
    "correctText": "Sorteaza rezultatul unei interogari",
    "explanation": "Varianta **B** este corecta. `ORDER BY` sorteaza rezultatul unei interogari crescator sau descrescator.\n\nExemplu:\n\n```sql id=\"ieplgf\"\nSELECT nume, salariu\nFROM Angajati\nORDER BY salariu DESC;\n```\n\nAfiseaza angajatii ordonati descrescator dupa salariu.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, sortare.",
      "Raspunsul corect este B: Sorteaza rezultatul unei interogari."
    ],
    "keyRule": "Concept verificat: SQL, sortare.",
    "wrong": {
      "A": "descrie `WHERE`.",
      "C": "`ORDER BY` nu sterge nimic.",
      "D": "cheia primara se defineste prin constrangeri, nu prin `ORDER BY`."
    }
  },
  {
    "id": "bd-14",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, agregare",
    "difficulty": "usor",
    "prompt": "Ce face clauza `GROUP BY`?",
    "options": [
      [
        "A",
        "Grupeaza randurile dupa una sau mai multe coloane"
      ],
      [
        "B",
        "Sorteaza randurile alfabetic obligatoriu"
      ],
      [
        "C",
        "Sterge randurile care nu au valori numerice"
      ],
      [
        "D",
        "Creeaza automat indecsi"
      ]
    ],
    "answer": "A",
    "correctText": "Grupeaza randurile dupa una sau mai multe coloane",
    "explanation": "Varianta **A** este corecta. `GROUP BY` este folosita pentru agregarea datelor pe grupuri.\n\nExemplu:\n\n```sql id=\"vlvx5z\"\nSELECT id_departament, COUNT(*)\nFROM Angajati\nGROUP BY id_departament;\n```\n\nAceasta interogare numara angajatii din fiecare departament.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, agregare.",
      "Raspunsul corect este A: Grupeaza randurile dupa una sau mai multe coloane."
    ],
    "keyRule": "Concept verificat: SQL, agregare.",
    "wrong": {
      "B": "descrie `ORDER BY`, nu `GROUP BY`.",
      "C": "nu are legatura cu gruparea.",
      "D": "`GROUP BY` nu creeaza automat indecsi."
    }
  },
  {
    "id": "bd-15",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Functii de agregare",
    "difficulty": "usor",
    "prompt": "Care functie SQL calculeaza numarul de randuri?",
    "options": [
      [
        "A",
        "`SUM()`"
      ],
      [
        "B",
        "`AVG()`"
      ],
      [
        "C",
        "`COUNT()`"
      ],
      [
        "D",
        "`MAX()`"
      ]
    ],
    "answer": "C",
    "correctText": "`COUNT()`",
    "explanation": "Varianta **C** este corecta. `COUNT()` este functia de agregare folosita pentru a numara randuri sau valori nenule.\n\nExemplu:\n\n```sql id=\"ix6qi4\"\nSELECT COUNT(*)\nFROM Studenti;\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Functii de agregare.",
      "Raspunsul corect este C: `COUNT()`."
    ],
    "keyRule": "Concept verificat: Functii de agregare.",
    "wrong": {
      "A": "calculeaza suma valorilor.",
      "B": "calculeaza media.",
      "D": "returneaza valoarea maxima."
    }
  },
  {
    "id": "bd-16",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Functii SQL de agregare",
    "difficulty": "usor",
    "prompt": "Care functie SQL calculeaza media valorilor unei coloane numerice?",
    "options": [
      [
        "A",
        "`COUNT()`"
      ],
      [
        "B",
        "`AVG()`"
      ],
      [
        "C",
        "`MIN()`"
      ],
      [
        "D",
        "`UPPER()`"
      ]
    ],
    "answer": "B",
    "correctText": "`AVG()`",
    "explanation": "Varianta **B** este corecta. `AVG()` calculeaza media valorilor unei coloane numerice.\n\nExemplu:\n\n```sql id=\"qkwbvf\"\nSELECT AVG(salariu)\nFROM Angajati;\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Functii SQL de agregare.",
      "Raspunsul corect este B: `AVG()`."
    ],
    "keyRule": "Concept verificat: Functii SQL de agregare.",
    "wrong": {
      "A": "numara randuri sau valori.",
      "C": "returneaza valoarea minima.",
      "D": "transforma textul in litere mari, nu calculeaza o medie."
    }
  },
  {
    "id": "bd-17",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `WHERE` vs `HAVING`",
    "difficulty": "mediu",
    "prompt": "Ce diferenta exista intre `WHERE` si `HAVING`?",
    "options": [
      [
        "A",
        "`WHERE` filtreaza randuri inainte de grupare, iar `HAVING` filtreaza grupuri dupa agregare"
      ],
      [
        "B",
        "`HAVING` poate fi folosit doar fara `GROUP BY`"
      ],
      [
        "C",
        "`WHERE` se foloseste doar pentru functii de agregare"
      ],
      [
        "D",
        "Nu exista nicio diferenta"
      ]
    ],
    "answer": "A",
    "correctText": "`WHERE` filtreaza randuri inainte de grupare, iar `HAVING` filtreaza grupuri dupa agregare",
    "explanation": "Varianta **A** este corecta. `WHERE` filtreaza randurile inainte de aplicarea `GROUP BY`, iar `HAVING` filtreaza rezultatele dupa grupare si agregare.\n\nExemplu:\n\n```sql id=\"6q5vpd\"\nSELECT id_departament, AVG(salariu)\nFROM Angajati\nGROUP BY id_departament\nHAVING AVG(salariu) > 5000;\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `WHERE` vs `HAVING`.",
      "Raspunsul corect este A: `WHERE` filtreaza randuri inainte de grupare, iar `HAVING` filtreaza grupuri dupa agregare."
    ],
    "keyRule": "Concept verificat: SQL, `WHERE` vs `HAVING`.",
    "wrong": {
      "B": "`HAVING` este folosit frecvent impreuna cu `GROUP BY`.",
      "C": "functiile de agregare se filtreaza de obicei cu `HAVING`, nu cu `WHERE`.",
      "D": "cele doua clauze au roluri diferite."
    }
  },
  {
    "id": "bd-18",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `GROUP BY`, `COUNT`",
    "difficulty": "mediu",
    "prompt": "Ce returneaza urmatoarea interogare?\n\n```sql id=\"xwiozv\"\nSELECT id_departament, COUNT(*) AS nr_angajati\nFROM Angajati\nGROUP BY id_departament;\n```",
    "options": [
      [
        "A",
        "Numarul total de departamente, fara detalii"
      ],
      [
        "B",
        "Numarul de angajati pentru fiecare departament"
      ],
      [
        "C",
        "Angajatii sortati dupa salariu"
      ],
      [
        "D",
        "Doar departamentele fara angajati"
      ]
    ],
    "answer": "B",
    "correctText": "Numarul de angajati pentru fiecare departament",
    "explanation": "Varianta **B** este corecta. Interogarea grupeaza randurile dupa `id_departament` si calculeaza numarul de angajati din fiecare grup.\n\nRezultatul contine cate un rand pentru fiecare departament prezent in tabela `Angajati`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `GROUP BY`, `COUNT`.",
      "Raspunsul corect este B: Numarul de angajati pentru fiecare departament."
    ],
    "keyRule": "Concept verificat: SQL, `GROUP BY`, `COUNT`.",
    "wrong": {
      "A": "rezultatul este pe fiecare departament, nu un singur total.",
      "C": "nu exista `ORDER BY salariu`.",
      "D": "tabela `Angajati` nu poate produce singura departamente fara angajati."
    }
  },
  {
    "id": "bd-19",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `INNER JOIN`",
    "difficulty": "usor",
    "prompt": "Ce tip de JOIN returneaza doar randurile care au corespondenta in ambele tabele?",
    "options": [
      [
        "A",
        "`INNER JOIN`"
      ],
      [
        "B",
        "`LEFT JOIN`"
      ],
      [
        "C",
        "`RIGHT JOIN`"
      ],
      [
        "D",
        "`FULL OUTER JOIN`"
      ]
    ],
    "answer": "A",
    "correctText": "`INNER JOIN`",
    "explanation": "Varianta **A** este corecta. `INNER JOIN` returneaza doar randurile pentru care exista corespondenta in ambele tabele pe conditia de join.\n\nExemplu:\n\n```sql id=\"qj6dgl\"\nSELECT *\nFROM Clienti c\nINNER JOIN Comenzi co\nON c.id_client = co.id_client;\n```\n\nAceasta returneaza doar clientii care au comenzi.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `INNER JOIN`.",
      "Raspunsul corect este A: `INNER JOIN`."
    ],
    "keyRule": "Concept verificat: SQL, `INNER JOIN`.",
    "wrong": {
      "B": "pastreaza toate randurile din tabela din stanga, chiar daca nu exista corespondenta.",
      "C": "pastreaza toate randurile din tabela din dreapta.",
      "D": "pastreaza randurile fara corespondenta din ambele tabele."
    }
  },
  {
    "id": "bd-20",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `LEFT JOIN`",
    "difficulty": "usor",
    "prompt": "Ce returneaza un `LEFT JOIN`?",
    "options": [
      [
        "A",
        "Doar randurile care au corespondenta in ambele tabele"
      ],
      [
        "B",
        "Toate randurile din tabela din stanga si corespondentele din dreapta, daca exista"
      ],
      [
        "C",
        "Toate randurile din tabela din dreapta si corespondentele din stanga"
      ],
      [
        "D",
        "Doar randurile duplicate"
      ]
    ],
    "answer": "B",
    "correctText": "Toate randurile din tabela din stanga si corespondentele din dreapta, daca exista",
    "explanation": "Varianta **B** este corecta. `LEFT JOIN` pastreaza toate randurile din tabela din stanga. Daca nu exista corespondenta in tabela din dreapta, coloanele din dreapta vor avea valori `NULL`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `LEFT JOIN`.",
      "Raspunsul corect este B: Toate randurile din tabela din stanga si corespondentele din dreapta, daca exista."
    ],
    "keyRule": "Concept verificat: SQL, `LEFT JOIN`.",
    "wrong": {
      "A": "descrie `INNER JOIN`.",
      "C": "descrie `RIGHT JOIN`.",
      "D": "join-ul nu are rolul de a returna doar duplicate."
    }
  },
  {
    "id": "bd-21",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `LEFT JOIN`",
    "difficulty": "mediu",
    "prompt": "Se considera tabelele `Clienti(id_client, nume)` si `Comenzi(id_comanda, id_client, suma)`. Care interogare afiseaza toti clientii, inclusiv cei fara comenzi?\n\nSELECT *\nFROM Clienti c\nINNER JOIN Comenzi co ON c.id_client = co.id_client;\n```\n\nSELECT *\nFROM Clienti c\nLEFT JOIN Comenzi co ON c.id_client = co.id_client;\n```\n\nSELECT *\nFROM Comenzi co\nWHERE suma > 0;\n```\n\nSELECT *\nFROM Clienti\nWHERE id_client IS NULL;\n```",
    "options": [
      [
        "A",
        "```sql id=\"f4aef0\""
      ],
      [
        "B",
        "```sql id=\"6okhln\""
      ],
      [
        "C",
        "```sql id=\"2mtja4\""
      ],
      [
        "D",
        "```sql id=\"lxfkkx\""
      ]
    ],
    "answer": "B",
    "correctText": "```sql id=\"6okhln\"",
    "explanation": "Varianta **B** este corecta. Pentru a afisa toti clientii, chiar si pe cei fara comenzi, trebuie folosita tabela `Clienti` in stanga unui `LEFT JOIN`.\n\nDaca un client nu are comenzi, coloanele din tabela `Comenzi` vor aparea cu `NULL`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `LEFT JOIN`.",
      "Raspunsul corect este B: ```sql id=\"6okhln\"."
    ],
    "keyRule": "Concept verificat: SQL, `LEFT JOIN`.",
    "wrong": {
      "A": "afiseaza doar clientii care au comenzi.",
      "C": "interogheaza doar tabela `Comenzi`, deci nu poate afisa clientii fara comenzi.",
      "D": "cauta clienti cu `id_client NULL`, ceea ce nu este scopul si, de obicei, cheia primara nu poate fi `NULL`."
    }
  },
  {
    "id": "bd-22",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Dependente functionale",
    "difficulty": "mediu",
    "prompt": "Ce este o dependenta functionala de forma `A -> B`?",
    "options": [
      [
        "A",
        "Valoarea lui `A` determina in mod unic valoarea lui `B`"
      ],
      [
        "B",
        "Valoarea lui `B` determina mereu mai multe valori pentru `A`"
      ],
      [
        "C",
        "`A` si `B` trebuie sa fie tabele diferite"
      ],
      [
        "D",
        "`A` este obligatoriu o cheie straina"
      ]
    ],
    "answer": "A",
    "correctText": "Valoarea lui `A` determina in mod unic valoarea lui `B`",
    "explanation": "Varianta **A** este corecta. Dependenta functionala `A -> B` inseamna ca pentru o valoare a lui `A` exista cel mult o valoare corespunzatoare a lui `B`.\n\nExemplu:\n\n```text id=\"o6u69m\"\nCNP -> Nume\n```\n\nDaca stim CNP-ul unei persoane, putem determina numele persoanei.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Dependente functionale.",
      "Raspunsul corect este A: Valoarea lui `A` determina in mod unic valoarea lui `B`."
    ],
    "keyRule": "Concept verificat: Dependente functionale.",
    "wrong": {
      "B": "inverseaza sensul dependentei.",
      "C": "dependentele functionale se refera la atribute ale unei relatii.",
      "D": "determinantul nu trebuie neaparat sa fie cheie straina."
    }
  },
  {
    "id": "bd-23",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Normalizare, FN1",
    "difficulty": "usor",
    "prompt": "O relatie este in Prima Forma Normala, FN1, daca:",
    "options": [
      [
        "A",
        "toate atributele au valori atomice, fara grupuri repetitive"
      ],
      [
        "B",
        "toate dependentele tranzitive sunt eliminate"
      ],
      [
        "C",
        "nu exista nicio cheie primara"
      ],
      [
        "D",
        "toate tabelele au exact doua coloane"
      ]
    ],
    "answer": "A",
    "correctText": "toate atributele au valori atomice, fara grupuri repetitive",
    "explanation": "Varianta **A** este corecta. FN1 cere ca valorile atributelor sa fie atomice, adica indivizibile din punctul de vedere al modelului relational. Nu trebuie sa avem liste sau grupuri repetitive intr-o singura celula.\n\nExemplu gresit:\n\n```text id=\"jca2z3\"\nStudent(id, nume, telefoane)\n```\n\nunde `telefoane` contine mai multe numere in aceeasi celula.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Normalizare, FN1.",
      "Raspunsul corect este A: toate atributele au valori atomice, fara grupuri repetitive."
    ],
    "keyRule": "Concept verificat: Normalizare, FN1.",
    "wrong": {
      "B": "descrie o idee asociata cu FN3, nu FN1.",
      "C": "lipsa cheii primare nu defineste FN1.",
      "D": "FN1 nu impune un numar fix de coloane."
    }
  },
  {
    "id": "bd-24",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Normalizare, FN2",
    "difficulty": "mediu",
    "prompt": "O relatie este in A Doua Forma Normala, FN2, daca:",
    "options": [
      [
        "A",
        "este in FN1 si nu are dependente partiale de o parte a unei chei compuse"
      ],
      [
        "B",
        "nu are niciun atribut numeric"
      ],
      [
        "C",
        "toate coloanele sunt de tip text"
      ],
      [
        "D",
        "nu contine nicio cheie primara"
      ]
    ],
    "answer": "A",
    "correctText": "este in FN1 si nu are dependente partiale de o parte a unei chei compuse",
    "explanation": "Varianta **A** este corecta. FN2 presupune ca relatia este in FN1 si ca fiecare atribut necheie depinde de intreaga cheie, nu doar de o parte a unei chei compuse.\n\nExemplu de problema:\n\n```text id=\"gg24pd\"\nInscrieri(id_student, id_curs, nume_student, nota)\n```\n\nCheia poate fi `(id_student, id_curs)`, dar `nume_student` depinde doar de `id_student`, deci apare dependenta partiala.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Normalizare, FN2.",
      "Raspunsul corect este A: este in FN1 si nu are dependente partiale de o parte a unei chei compuse."
    ],
    "keyRule": "Concept verificat: Normalizare, FN2.",
    "wrong": {
      "B": "tipul numeric nu are legatura cu FN2.",
      "C": "FN2 nu impune tipuri text.",
      "D": "normalizarea presupune identificarea cheilor, nu eliminarea lor."
    }
  },
  {
    "id": "bd-25",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Normalizare, FN3",
    "difficulty": "mediu",
    "prompt": "O relatie este in A Treia Forma Normala, FN3, daca:",
    "options": [
      [
        "A",
        "este in FN2 si nu are dependente tranzitive ale atributelor necheie fata de cheia primara"
      ],
      [
        "B",
        "are doar o singura coloana"
      ],
      [
        "C",
        "are toate valorile sortate crescator"
      ],
      [
        "D",
        "contine obligatoriu duplicate"
      ]
    ],
    "answer": "A",
    "correctText": "este in FN2 si nu are dependente tranzitive ale atributelor necheie fata de cheia primara",
    "explanation": "Varianta **A** este corecta. FN3 elimina dependentele tranzitive. Un atribut necheie nu trebuie sa depinda de alt atribut necheie, care la randul sau depinde de cheia primara.\n\nExemplu problematic:\n\n```text id=\"2vpxw8\"\nAngajati(id_angajat, id_departament, nume_departament)\n```\n\nDaca `id_angajat -> id_departament` si `id_departament -> nume_departament`, atunci `nume_departament` depinde tranzitiv de `id_angajat`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Normalizare, FN3.",
      "Raspunsul corect este A: este in FN2 si nu are dependente tranzitive ale atributelor necheie fata de cheia primara."
    ],
    "keyRule": "Concept verificat: Normalizare, FN3.",
    "wrong": {
      "B": "FN3 nu impune o singura coloana.",
      "C": "sortarea nu are legatura cu normalizarea.",
      "D": "duplicatele nu sunt o cerinta pentru FN3."
    }
  },
  {
    "id": "bd-26",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Denormalizare",
    "difficulty": "mediu",
    "prompt": "Ce reprezinta denormalizarea unei baze de date?",
    "options": [
      [
        "A",
        "Procesul de eliminare completa a tuturor cheilor primare"
      ],
      [
        "B",
        "Introducerea controlata a redundantei pentru a imbunatati performanta anumitor interogari"
      ],
      [
        "C",
        "Stergerea tuturor tabelelor care contin chei straine"
      ],
      [
        "D",
        "Transformarea automata a unei baze relationale intr-un fisier text"
      ]
    ],
    "answer": "B",
    "correctText": "Introducerea controlata a redundantei pentru a imbunatati performanta anumitor interogari",
    "explanation": "Varianta **B** este corecta. Denormalizarea inseamna introducerea intentionata a unor date redundante, de obicei pentru a reduce numarul de join-uri sau pentru a imbunatati viteza unor interogari frecvente.\n\nDe exemplu, intr-o tabela `Comenzi`, putem pastra si `nume_client`, desi acesta exista deja in tabela `Clienti`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Denormalizare.",
      "Raspunsul corect este B: Introducerea controlata a redundantei pentru a imbunatati performanta anumitor interogari."
    ],
    "keyRule": "Concept verificat: Denormalizare.",
    "wrong": {
      "A": "denormalizarea nu inseamna eliminarea cheilor primare.",
      "C": "tabelele cu chei straine nu trebuie sterse.",
      "D": "denormalizarea nu transforma baza intr-un fisier text."
    }
  },
  {
    "id": "bd-27",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Denormalizare, redundanta",
    "difficulty": "mediu",
    "prompt": "Care este principalul dezavantaj al denormalizarii?",
    "options": [
      [
        "A",
        "Creste riscul de redundanta si inconsistente ale datelor"
      ],
      [
        "B",
        "Face imposibila folosirea SQL"
      ],
      [
        "C",
        "Sterge automat indecsii"
      ],
      [
        "D",
        "Elimina toate relatiile dintre tabele"
      ]
    ],
    "answer": "A",
    "correctText": "Creste riscul de redundanta si inconsistente ale datelor",
    "explanation": "Varianta **A** este corecta. Denormalizarea poate imbunatati performanta, dar introduce redundanta. Daca aceeasi informatie este stocata in mai multe locuri, exista riscul ca modificarile sa nu fie propagate corect peste tot.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Denormalizare, redundanta.",
      "Raspunsul corect este A: Creste riscul de redundanta si inconsistente ale datelor."
    ],
    "keyRule": "Concept verificat: Denormalizare, redundanta.",
    "wrong": {
      "B": "SQL poate fi folosit in continuare.",
      "C": "denormalizarea nu sterge automat indecsii.",
      "D": "relatiile pot ramane definite chiar daca unele date sunt duplicate."
    }
  },
  {
    "id": "bd-28",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "FN1, valori atomice",
    "difficulty": "usor",
    "prompt": "Se considera tabela:\n\n```text id=\"q1r8xj\"\nStudenti(id_student, nume, telefoane)\n```\n\nunde coloana `telefoane` poate contine valori de forma:\n\n```text id=\"1cefmq\"\n\"0711..., 0722..., 0733...\"\n```\n\nCe forma normala este incalcata?",
    "options": [
      [
        "A",
        "FN1"
      ],
      [
        "B",
        "FN2"
      ],
      [
        "C",
        "FN3"
      ],
      [
        "D",
        "Nicio forma normala"
      ]
    ],
    "answer": "A",
    "correctText": "FN1",
    "explanation": "Varianta **A** este corecta. FN1 cere ca valorile atributelor sa fie atomice. Daca intr-o singura celula sunt stocate mai multe numere de telefon, valoarea nu este atomica.\n\nO proiectare mai corecta ar fi:\n\n```text id=\"9qvxjl\"\nStudenti(id_student, nume)\nTelefoaneStudenti(id_student, telefon)\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: FN1, valori atomice.",
      "Raspunsul corect este A: FN1."
    ],
    "keyRule": "Concept verificat: FN1, valori atomice.",
    "wrong": {
      "B": "se refera la dependente partiale de o cheie compusa.",
      "C": "se refera la dependente tranzitive.",
      "D": "exista clar o incalcare a atomicitatii."
    }
  },
  {
    "id": "bd-29",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "FN2, dependente partiale",
    "difficulty": "mediu",
    "prompt": "Se considera relatia:\n\n```text id=\"j53y7r\"\nInscrieri(id_student, id_curs, nume_student, nota)\n```\n\nCheia primara este `(id_student, id_curs)`, iar `nume_student` depinde doar de `id_student`.\n\nCe problema apare?",
    "options": [
      [
        "A",
        "Dependenta partiala"
      ],
      [
        "B",
        "Dependenta tranzitiva"
      ],
      [
        "C",
        "Lipsa unei chei straine"
      ],
      [
        "D",
        "Sortare gresita"
      ]
    ],
    "answer": "A",
    "correctText": "Dependenta partiala",
    "explanation": "Varianta **A** este corecta. Deoarece cheia este compusa din `id_student` si `id_curs`, un atribut necheie trebuie sa depinda de intreaga cheie. `nume_student` depinde doar de `id_student`, deci apare o dependenta partiala.\n\nAceasta incalca FN2.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: FN2, dependente partiale.",
      "Raspunsul corect este A: Dependenta partiala."
    ],
    "keyRule": "Concept verificat: FN2, dependente partiale.",
    "wrong": {
      "B": "ar presupune ca un atribut necheie depinde de alt atribut necheie.",
      "C": "poate fi o problema separata, dar nu este problema descrisa aici.",
      "D": "nu are legatura cu normalizarea."
    }
  },
  {
    "id": "bd-30",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "FN3, dependente tranzitive",
    "difficulty": "mediu",
    "prompt": "Se considera relatia:\n\n```text id=\"8jcpvi\"\nAngajati(id_angajat, id_departament, nume_departament)\n```\n\ncu dependentele:\n\n```text id=\"j4cs7e\"\nid_angajat -> id_departament\nid_departament -> nume_departament\n```\n\nCe problema apare?",
    "options": [
      [
        "A",
        "Dependenta tranzitiva"
      ],
      [
        "B",
        "Valori nonatomic"
      ],
      [
        "C",
        "Cheie primara compusa obligatorie"
      ],
      [
        "D",
        "Lipsa clauzei ORDER BY"
      ]
    ],
    "answer": "A",
    "correctText": "Dependenta tranzitiva",
    "explanation": "Varianta **A** este corecta. Avem:\n\n```text id=\"kik9ta\"\nid_angajat -> id_departament\nid_departament -> nume_departament\n```\n\nDeci `nume_departament` depinde tranzitiv de `id_angajat`. Aceasta incalca FN3.\n\nO proiectare mai buna:\n\n```text id=\"1g0c73\"\nAngajati(id_angajat, id_departament)\nDepartamente(id_departament, nume_departament)\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: FN3, dependente tranzitive.",
      "Raspunsul corect este A: Dependenta tranzitiva."
    ],
    "keyRule": "Concept verificat: FN3, dependente tranzitive.",
    "wrong": {
      "B": "valorile pot fi atomice.",
      "C": "nu rezulta din exemplu.",
      "D": "nu are legatura cu proiectarea relationala."
    }
  },
  {
    "id": "bd-31",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Functii SQL pentru text",
    "difficulty": "usor",
    "prompt": "Care dintre urmatoarele este o functie SQL pentru prelucrarea textului?",
    "options": [
      [
        "A",
        "`UPPER()`"
      ],
      [
        "B",
        "`AVG()`"
      ],
      [
        "C",
        "`COUNT()`"
      ],
      [
        "D",
        "`SUM()`"
      ]
    ],
    "answer": "A",
    "correctText": "`UPPER()`",
    "explanation": "Varianta **A** este corecta. `UPPER()` transforma un sir de caractere in litere mari.\n\nExemplu:\n\n```sql id=\"1kf3hw\"\nSELECT UPPER(nume)\nFROM Studenti;\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Functii SQL pentru text.",
      "Raspunsul corect este A: `UPPER()`."
    ],
    "keyRule": "Concept verificat: Functii SQL pentru text.",
    "wrong": {
      "B": "calculeaza media numerica.",
      "C": "numara randuri sau valori.",
      "D": "calculeaza suma numerica."
    }
  },
  {
    "id": "bd-32",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Functii si expresii SQL, NULL",
    "difficulty": "mediu",
    "prompt": "Care functie SQL poate fi folosita pentru a inlocui valorile `NULL` cu o valoare implicita?",
    "options": [
      [
        "A",
        "`COUNT()`"
      ],
      [
        "B",
        "`COALESCE()`"
      ],
      [
        "C",
        "`ORDER BY`"
      ],
      [
        "D",
        "`GROUP BY`"
      ]
    ],
    "answer": "B",
    "correctText": "`COALESCE()`",
    "explanation": "Varianta **B** este corecta. `COALESCE()` returneaza prima valoare nenula din lista de argumente.\n\nExemplu:\n\n```sql id=\"i3291v\"\nSELECT COALESCE(telefon, 'Necunoscut')\nFROM Clienti;\n```\n\nDaca `telefon` este `NULL`, se afiseaza `Necunoscut`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Functii si expresii SQL, NULL.",
      "Raspunsul corect este B: `COALESCE()`."
    ],
    "keyRule": "Concept verificat: Functii si expresii SQL, NULL.",
    "wrong": {
      "A": "numara valori, nu inlocuieste `NULL`.",
      "C": "sorteaza rezultatele.",
      "D": "grupeaza randurile."
    }
  },
  {
    "id": "bd-33",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `COALESCE`",
    "difficulty": "usor",
    "prompt": "Ce rezultat produce expresia SQL?\n\n```sql id=\"6kbuyw\"\nCOALESCE(NULL, NULL, 'BD', 'SQL')\n```",
    "options": [
      [
        "A",
        "`NULL`"
      ],
      [
        "B",
        "`BD`"
      ],
      [
        "C",
        "`SQL`"
      ],
      [
        "D",
        "Eroare, deoarece exista mai multe valori `NULL`"
      ]
    ],
    "answer": "B",
    "correctText": "`BD`",
    "explanation": "Varianta **B** este corecta. `COALESCE()` returneaza prima valoare care nu este `NULL`. In expresia data, primele doua valori sunt `NULL`, iar prima valoare nenula este `'BD'`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `COALESCE`.",
      "Raspunsul corect este B: `BD`."
    ],
    "keyRule": "Concept verificat: SQL, `COALESCE`.",
    "wrong": {
      "A": "exista valori nenule dupa cele doua `NULL`.",
      "C": "`'SQL'` apare dupa `'BD'`.",
      "D": "`COALESCE()` accepta mai multe argumente."
    }
  },
  {
    "id": "bd-34",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, operatorul `LIKE`",
    "difficulty": "usor",
    "prompt": "Ce face operatorul `LIKE` in SQL?",
    "options": [
      [
        "A",
        "Compara un text cu un sablon"
      ],
      [
        "B",
        "Creeaza o cheie primara"
      ],
      [
        "C",
        "Sterge randuri duplicate"
      ],
      [
        "D",
        "Grupeaza rezultatele"
      ]
    ],
    "answer": "A",
    "correctText": "Compara un text cu un sablon",
    "explanation": "Varianta **A** este corecta. `LIKE` este folosit pentru cautari pe text folosind sabloane.\n\nExemplu:\n\n```sql id=\"jlkift\"\nSELECT *\nFROM Clienti\nWHERE nume LIKE 'A%';\n```\n\nAceasta cauta clientii al caror nume incepe cu litera `A`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, operatorul `LIKE`.",
      "Raspunsul corect este A: Compara un text cu un sablon."
    ],
    "keyRule": "Concept verificat: SQL, operatorul `LIKE`.",
    "wrong": {
      "B": "se face prin `PRIMARY KEY`.",
      "C": "nu este rolul lui `LIKE`.",
      "D": "se face cu `GROUP BY`."
    }
  },
  {
    "id": "bd-35",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `LIKE`, wildcard `%`",
    "difficulty": "usor",
    "prompt": "In expresia SQL `LIKE 'A%'`, simbolul `%` inseamna:",
    "options": [
      [
        "A",
        "exact un caracter"
      ],
      [
        "B",
        "orice secventa de caractere, inclusiv secventa vida"
      ],
      [
        "C",
        "doar cifre"
      ],
      [
        "D",
        "finalul obligatoriu al tabelei"
      ]
    ],
    "answer": "B",
    "correctText": "orice secventa de caractere, inclusiv secventa vida",
    "explanation": "Varianta **B** este corecta. In SQL, `%` in cadrul operatorului `LIKE` reprezinta orice secventa de caractere, inclusiv o secventa vida.\n\nExemplu:\n\n```text id=\"kocx3c\"\n'A%' se potriveste cu: Ana, Andrei, A\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `LIKE`, wildcard `%`.",
      "Raspunsul corect este B: orice secventa de caractere, inclusiv secventa vida."
    ],
    "keyRule": "Concept verificat: SQL, `LIKE`, wildcard `%`.",
    "wrong": {
      "A": "descrie simbolul `_`, nu `%`.",
      "C": "`%` nu inseamna doar cifre.",
      "D": "este fara sens in contextul SQL."
    }
  },
  {
    "id": "bd-36",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `LIKE`, wildcard `_`",
    "difficulty": "mediu",
    "prompt": "In expresia SQL `LIKE '_a%'`, simbolul `_` inseamna:",
    "options": [
      [
        "A",
        "orice secventa de caractere"
      ],
      [
        "B",
        "exact un caracter"
      ],
      [
        "C",
        "valoare `NULL`"
      ],
      [
        "D",
        "inceputul unei interogari"
      ]
    ],
    "answer": "B",
    "correctText": "exact un caracter",
    "explanation": "Varianta **B** este corecta. In SQL, `_` reprezinta exact un caracter.\n\nExpresia:\n\n```sql id=\"830m7k\"\nLIKE '_a%'\n```\n\nse potriveste cu texte care au orice caracter pe prima pozitie, litera `a` pe a doua pozitie, apoi orice continuare.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `LIKE`, wildcard `_`.",
      "Raspunsul corect este B: exact un caracter."
    ],
    "keyRule": "Concept verificat: SQL, `LIKE`, wildcard `_`.",
    "wrong": {
      "A": "descrie `%`, nu `_`.",
      "C": "`_` nu inseamna `NULL`.",
      "D": "nu are legatura cu operatorul `LIKE`."
    }
  },
  {
    "id": "bd-37",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `BETWEEN`",
    "difficulty": "usor",
    "prompt": "Care interogare selecteaza angajatii cu salariul intre 3000 si 5000, inclusiv?\n\nSELECT *\nFROM Angajati\nWHERE salariu BETWEEN 3000 AND 5000;\n```\n\nSELECT *\nFROM Angajati\nWHERE salariu LIKE 3000 AND 5000;\n```\n\nSELECT *\nFROM Angajati\nGROUP BY salariu BETWEEN 3000 AND 5000;\n```\n\nSELECT *\nFROM Angajati\nORDER BY salariu BETWEEN 3000 AND 5000;\n```",
    "options": [
      [
        "A",
        "```sql id=\"7v7ymn\""
      ],
      [
        "B",
        "```sql id=\"n1btvj\""
      ],
      [
        "C",
        "```sql id=\"ygresd\""
      ],
      [
        "D",
        "```sql id=\"slbu6y\""
      ]
    ],
    "answer": "A",
    "correctText": "```sql id=\"7v7ymn\"",
    "explanation": "Varianta **A** este corecta. Operatorul `BETWEEN` verifica daca o valoare se afla intr-un interval, capetele fiind incluse in SQL standard.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `BETWEEN`.",
      "Raspunsul corect este A: ```sql id=\"7v7ymn\"."
    ],
    "keyRule": "Concept verificat: SQL, `BETWEEN`.",
    "wrong": {
      "B": "`LIKE` este pentru texte, nu pentru interval numeric.",
      "C": "`GROUP BY` nu filtreaza astfel randurile.",
      "D": "`ORDER BY` sorteaza, nu selecteaza intervalul."
    }
  },
  {
    "id": "bd-38",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, operatorul `IN`",
    "difficulty": "usor",
    "prompt": "Ce face operatorul `IN` in SQL?",
    "options": [
      [
        "A",
        "Verifica daca o valoare apartine unei liste de valori"
      ],
      [
        "B",
        "Sorteaza rezultatul descrescator"
      ],
      [
        "C",
        "Creeaza o tabela temporara"
      ],
      [
        "D",
        "Sterge valorile `NULL`"
      ]
    ],
    "answer": "A",
    "correctText": "Verifica daca o valoare apartine unei liste de valori",
    "explanation": "Varianta **A** este corecta. `IN` verifica daca o valoare se afla intr-o lista.\n\nExemplu:\n\n```sql id=\"yv6osg\"\nSELECT *\nFROM Studenti\nWHERE grupa IN ('341', '342', '343');\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, operatorul `IN`.",
      "Raspunsul corect este A: Verifica daca o valoare apartine unei liste de valori."
    ],
    "keyRule": "Concept verificat: SQL, operatorul `IN`.",
    "wrong": {
      "B": "este rolul lui `ORDER BY ... DESC`.",
      "C": "nu este rolul operatorului `IN`.",
      "D": "`IN` nu sterge valori."
    }
  },
  {
    "id": "bd-39",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `IN`",
    "difficulty": "usor",
    "prompt": "Ce returneaza urmatoarea interogare?\n\n```sql id=\"hsa9yn\"\nSELECT nume\nFROM Studenti\nWHERE grupa IN ('341', '342');\n```",
    "options": [
      [
        "A",
        "Studentii care sunt in grupa 341 sau 342"
      ],
      [
        "B",
        "Studentii care nu sunt in nicio grupa"
      ],
      [
        "C",
        "Toate grupele existente"
      ],
      [
        "D",
        "Numarul de studenti din fiecare grupa"
      ]
    ],
    "answer": "A",
    "correctText": "Studentii care sunt in grupa 341 sau 342",
    "explanation": "Varianta **A** este corecta. Conditia `grupa IN ('341', '342')` este echivalenta cu:\n\n```sql id=\"rs9yvl\"\ngrupa = '341' OR grupa = '342'\n```\n\nDeci se selecteaza studentii din una dintre cele doua grupe.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `IN`.",
      "Raspunsul corect este A: Studentii care sunt in grupa 341 sau 342."
    ],
    "keyRule": "Concept verificat: SQL, `IN`.",
    "wrong": {
      "B": "ar necesita o conditie de tip `grupa IS NULL`.",
      "C": "ar necesita selectarea distincta a grupelor.",
      "D": "ar necesita `GROUP BY grupa` si `COUNT`."
    }
  },
  {
    "id": "bd-40",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `DISTINCT`",
    "difficulty": "usor",
    "prompt": "Ce rol are `DISTINCT` intr-o interogare SQL?",
    "options": [
      [
        "A",
        "Elimina duplicatele din rezultatul interogarii"
      ],
      [
        "B",
        "Sterge duplicatele definitiv din tabela"
      ],
      [
        "C",
        "Sorteaza rezultatele crescator"
      ],
      [
        "D",
        "Creeaza o cheie straina"
      ]
    ],
    "answer": "A",
    "correctText": "Elimina duplicatele din rezultatul interogarii",
    "explanation": "Varianta **A** este corecta. `DISTINCT` elimina randurile duplicate din rezultatul returnat de interogare.\n\nExemplu:\n\n```sql id=\"g1ww0x\"\nSELECT DISTINCT grupa\nFROM Studenti;\n```\n\nAceasta returneaza fiecare grupa o singura data.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `DISTINCT`.",
      "Raspunsul corect este A: Elimina duplicatele din rezultatul interogarii."
    ],
    "keyRule": "Concept verificat: SQL, `DISTINCT`.",
    "wrong": {
      "B": "datele din tabela nu sunt sterse.",
      "C": "sortarea se face cu `ORDER BY`.",
      "D": "cheia straina se defineste prin constrangeri."
    }
  },
  {
    "id": "bd-41",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "SQL, `DISTINCT`",
    "difficulty": "usor",
    "prompt": "Ce face urmatoarea interogare?\n\n```sql id=\"1zebxd\"\nSELECT DISTINCT id_departament\nFROM Angajati;\n```",
    "options": [
      [
        "A",
        "Returneaza fiecare departament prezent in tabela Angajati o singura data"
      ],
      [
        "B",
        "Sterge departamentele duplicate din tabela"
      ],
      [
        "C",
        "Returneaza toti angajatii ordonati dupa departament"
      ],
      [
        "D",
        "Creeaza o tabela noua cu departamente"
      ]
    ],
    "answer": "A",
    "correctText": "Returneaza fiecare departament prezent in tabela Angajati o singura data",
    "explanation": "Varianta **A** este corecta. `DISTINCT` elimina duplicatele din rezultat, deci fiecare valoare diferita a lui `id_departament` apare o singura data.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: SQL, `DISTINCT`.",
      "Raspunsul corect este A: Returneaza fiecare departament prezent in tabela Angajati o singura data."
    ],
    "keyRule": "Concept verificat: SQL, `DISTINCT`.",
    "wrong": {
      "B": "nu modifica tabela.",
      "C": "nu exista `ORDER BY`.",
      "D": "`SELECT DISTINCT` nu creeaza automat tabela noua."
    }
  },
  {
    "id": "bd-42",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "View / vizualizare",
    "difficulty": "mediu",
    "prompt": "Ce este o vizualizare, view, in SQL?",
    "options": [
      [
        "A",
        "O interogare salvata care poate fi folosita ca o tabela virtuala"
      ],
      [
        "B",
        "O copie fizica obligatorie a tuturor datelor"
      ],
      [
        "C",
        "O cheie primara compusa"
      ],
      [
        "D",
        "O functie pentru calculul mediei"
      ]
    ],
    "answer": "A",
    "correctText": "O interogare salvata care poate fi folosita ca o tabela virtuala",
    "explanation": "Varianta **A** este corecta. O vizualizare este o interogare salvata, care poate fi interogata ca si cum ar fi o tabela virtuala.\n\nExemplu:\n\n```sql id=\"f97w0z\"\nCREATE VIEW AngajatiDepartamente AS\nSELECT a.nume, d.nume_departament\nFROM Angajati a\nJOIN Departamente d ON a.id_departament = d.id_departament;\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: View / vizualizare.",
      "Raspunsul corect este A: O interogare salvata care poate fi folosita ca o tabela virtuala."
    ],
    "keyRule": "Concept verificat: View / vizualizare.",
    "wrong": {
      "B": "in sens general; un view simplu nu stocheaza obligatoriu fizic toate datele.",
      "C": "nu are legatura cu vizualizarile.",
      "D": "descrie `AVG()`, nu un view."
    }
  },
  {
    "id": "bd-43",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Vizualizari",
    "difficulty": "mediu",
    "prompt": "Care este un avantaj al folosirii unei vizualizari?",
    "options": [
      [
        "A",
        "Poate simplifica interogari complexe si poate ascunde anumite detalii ale tabelelor"
      ],
      [
        "B",
        "Sterge automat toate datele redundante"
      ],
      [
        "C",
        "Inlocuieste complet cheia primara"
      ],
      [
        "D",
        "Dezactiveaza toate constrangerile"
      ]
    ],
    "answer": "A",
    "correctText": "Poate simplifica interogari complexe si poate ascunde anumite detalii ale tabelelor",
    "explanation": "Varianta **A** este corecta. Vizualizarile pot simplifica accesul la date, pot ascunde anumite coloane si pot oferi o interfata mai clara pentru interogari complexe.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Vizualizari.",
      "Raspunsul corect este A: Poate simplifica interogari complexe si poate ascunde anumite detalii ale tabelelor."
    ],
    "keyRule": "Concept verificat: Vizualizari.",
    "wrong": {
      "B": "un view nu elimina automat redundanta.",
      "C": "nu inlocuieste cheile primare.",
      "D": "nu dezactiveaza constrangerile."
    }
  },
  {
    "id": "bd-44",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Index",
    "difficulty": "usor",
    "prompt": "Ce este un index intr-o baza de date?",
    "options": [
      [
        "A",
        "O structura auxiliara care accelereaza cautarea si accesul la date"
      ],
      [
        "B",
        "O tabela care contine doar valori `NULL`"
      ],
      [
        "C",
        "O comanda pentru acordarea drepturilor"
      ],
      [
        "D",
        "O forma normala"
      ]
    ],
    "answer": "A",
    "correctText": "O structura auxiliara care accelereaza cautarea si accesul la date",
    "explanation": "Varianta **A** este corecta. Un index este o structura folosita pentru a accelera cautarea randurilor dupa una sau mai multe coloane.\n\nDe exemplu:\n\n```sql id=\"yx64ux\"\nCREATE INDEX idx_angajati_nume\nON Angajati(nume);\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Index.",
      "Raspunsul corect este A: O structura auxiliara care accelereaza cautarea si accesul la date."
    ],
    "keyRule": "Concept verificat: Index.",
    "wrong": {
      "B": "indexul nu este o tabela de valori `NULL`.",
      "C": "descrie `GRANT`.",
      "D": "formele normale tin de normalizare, nu de indexare."
    }
  },
  {
    "id": "bd-45",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Index, performanta",
    "difficulty": "mediu",
    "prompt": "Care este un posibil dezavantaj al folosirii multor indecsi?",
    "options": [
      [
        "A",
        "Pot incetini operatiile de inserare, stergere si actualizare"
      ],
      [
        "B",
        "Fac imposibila cautarea datelor"
      ],
      [
        "C",
        "Sterg automat cheia primara"
      ],
      [
        "D",
        "Impiedica folosirea comenzii `SELECT`"
      ]
    ],
    "answer": "A",
    "correctText": "Pot incetini operatiile de inserare, stergere si actualizare",
    "explanation": "Varianta **A** este corecta. Indecsii accelereaza citirea, dar trebuie actualizati cand datele se modifica. De aceea, prea multi indecsi pot incetini operatiile `INSERT`, `UPDATE` si `DELETE`.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Index, performanta.",
      "Raspunsul corect este A: Pot incetini operatiile de inserare, stergere si actualizare."
    ],
    "keyRule": "Concept verificat: Index, performanta.",
    "wrong": {
      "B": "indecsii ajuta cautarea.",
      "C": "indecsii nu sterg cheia primara.",
      "D": "`SELECT` poate fi folosit in continuare."
    }
  },
  {
    "id": "bd-46",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "Secvente",
    "difficulty": "usor",
    "prompt": "Ce este o secventa intr-o baza de date?",
    "options": [
      [
        "A",
        "Un obiect care genereaza valori numerice succesive"
      ],
      [
        "B",
        "O tabela care stocheaza doar imagini"
      ],
      [
        "C",
        "O comanda de stergere a tuturor utilizatorilor"
      ],
      [
        "D",
        "Un tip de JOIN"
      ]
    ],
    "answer": "A",
    "correctText": "Un obiect care genereaza valori numerice succesive",
    "explanation": "Varianta **A** este corecta. O secventa este un obiect al bazei de date care genereaza valori numerice succesive, frecvent folosite pentru identificatori.\n\nExemplu conceptual:\n\n```sql id=\"hlyef5\"\nCREATE SEQUENCE seq_studenti START WITH 1 INCREMENT BY 1;\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: Secvente.",
      "Raspunsul corect este A: Un obiect care genereaza valori numerice succesive."
    ],
    "keyRule": "Concept verificat: Secvente.",
    "wrong": {
      "B": "nu are legatura cu secventele.",
      "C": "secventa nu sterge utilizatori.",
      "D": "JOIN-ul combina tabele."
    }
  },
  {
    "id": "bd-47",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "DML/LMD, `UPDATE`",
    "difficulty": "usor",
    "prompt": "Ce face comanda SQL `UPDATE`?",
    "options": [
      [
        "A",
        "Modifica date existente intr-o tabela"
      ],
      [
        "B",
        "Creeaza o tabela noua"
      ],
      [
        "C",
        "Acorda drepturi unui utilizator"
      ],
      [
        "D",
        "Sterge structura unei baze de date"
      ]
    ],
    "answer": "A",
    "correctText": "Modifica date existente intr-o tabela",
    "explanation": "Varianta **A** este corecta. `UPDATE` modifica valorile unor randuri existente.\n\nExemplu:\n\n```sql id=\"8qa0f2\"\nUPDATE Angajati\nSET salariu = salariu + 500\nWHERE id_departament = 10;\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: DML/LMD, `UPDATE`.",
      "Raspunsul corect este A: Modifica date existente intr-o tabela."
    ],
    "keyRule": "Concept verificat: DML/LMD, `UPDATE`.",
    "wrong": {
      "B": "descrie `CREATE TABLE`.",
      "C": "descrie `GRANT`.",
      "D": "descrie comenzi precum `DROP`."
    }
  },
  {
    "id": "bd-48",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "DML, `UPDATE`, clauza `WHERE`",
    "difficulty": "usor",
    "prompt": "Ce se poate intampla daca folosim `UPDATE` fara clauza `WHERE`?",
    "options": [
      [
        "A",
        "Se modifica toate randurile din tabela"
      ],
      [
        "B",
        "Nu se modifica niciun rand niciodata"
      ],
      [
        "C",
        "Se creeaza automat o tabela noua"
      ],
      [
        "D",
        "Se executa doar pe primul rand"
      ]
    ],
    "answer": "A",
    "correctText": "Se modifica toate randurile din tabela",
    "explanation": "Varianta **A** este corecta. Daca nu se specifica o conditie `WHERE`, comanda `UPDATE` se aplica tuturor randurilor din tabela.\n\nExemplu periculos:\n\n```sql id=\"8jierb\"\nUPDATE Angajati\nSET salariu = 3000;\n```\n\nAceasta seteaza salariul tuturor angajatilor la 3000.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: DML, `UPDATE`, clauza `WHERE`.",
      "Raspunsul corect este A: Se modifica toate randurile din tabela."
    ],
    "keyRule": "Concept verificat: DML, `UPDATE`, clauza `WHERE`.",
    "wrong": {
      "B": "randurile sunt modificate.",
      "C": "`UPDATE` nu creeaza tabele.",
      "D": "SQL nu limiteaza automat la primul rand."
    }
  },
  {
    "id": "bd-49",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "DML/LMD, `DELETE`",
    "difficulty": "usor",
    "prompt": "Ce face comanda SQL `DELETE`?",
    "options": [
      [
        "A",
        "Sterge randuri dintr-o tabela"
      ],
      [
        "B",
        "Sterge doar coloane, niciodata randuri"
      ],
      [
        "C",
        "Creeaza un index"
      ],
      [
        "D",
        "Acorda permisiuni"
      ]
    ],
    "answer": "A",
    "correctText": "Sterge randuri dintr-o tabela",
    "explanation": "Varianta **A** este corecta. `DELETE` sterge randuri dintr-o tabela, eventual dupa o conditie.\n\nExemplu:\n\n```sql id=\"vz3mjs\"\nDELETE FROM Angajati\nWHERE id_angajat = 10;\n```",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: DML/LMD, `DELETE`.",
      "Raspunsul corect este A: Sterge randuri dintr-o tabela."
    ],
    "keyRule": "Concept verificat: DML/LMD, `DELETE`.",
    "wrong": {
      "B": "`DELETE` sterge randuri, nu coloane.",
      "C": "descrie `CREATE INDEX`.",
      "D": "descrie `GRANT`."
    }
  },
  {
    "id": "bd-50",
    "source": "curated",
    "discipline": "BD",
    "topic": "BD",
    "concept": "DML, `DELETE`, clauza `WHERE`",
    "difficulty": "usor",
    "prompt": "Ce se poate intampla daca folosim `DELETE FROM Tabela;` fara clauza `WHERE`?",
    "options": [
      [
        "A",
        "Se sterg toate randurile din tabela"
      ],
      [
        "B",
        "Se sterge doar primul rand"
      ],
      [
        "C",
        "Se sterge structura tabelei"
      ],
      [
        "D",
        "Se creeaza automat o copie de siguranta"
      ]
    ],
    "answer": "A",
    "correctText": "Se sterg toate randurile din tabela",
    "explanation": "Varianta **A** este corecta. Comanda:\n\n```sql id=\"8ab8ba\"\nDELETE FROM Tabela;\n```\n\nfara `WHERE`, sterge toate randurile din tabela, dar pastreaza structura tabelei.",
    "steps": [
      "Categoria: BD.",
      "Concept verificat: DML, `DELETE`, clauza `WHERE`.",
      "Raspunsul corect este A: Se sterg toate randurile din tabela."
    ],
    "keyRule": "Concept verificat: DML, `DELETE`, clauza `WHERE`.",
    "wrong": {
      "B": "nu se limiteaza automat la primul rand.",
      "C": "structura se sterge cu `DROP TABLE`, nu cu `DELETE`.",
      "D": "SQL nu creeaza automat o copie de siguranta."
    }
  },
  {
    "id": "ia-1",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Cautare in spatiul starilor",
    "difficulty": "usor",
    "prompt": "In rezolvarea problemelor prin cautare, o stare reprezinta:",
    "options": [
      [
        "A",
        "O configuratie posibila a problemei la un anumit moment"
      ],
      [
        "B",
        "Costul total al tuturor muchiilor din graf"
      ],
      [
        "C",
        "Numarul de noduri din arborele de cautare"
      ],
      [
        "D",
        "Functia care sorteaza nodurile alfabetic"
      ]
    ],
    "answer": "A",
    "correctText": "O configuratie posibila a problemei la un anumit moment",
    "explanation": "Varianta **A** este corecta. O stare descrie o configuratie posibila a problemei. De exemplu, intr-un joc de tip puzzle, o stare poate fi pozitia curenta a pieselor.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Cautare in spatiul starilor.",
      "Raspunsul corect este A: O configuratie posibila a problemei la un anumit moment."
    ],
    "keyRule": "Concept verificat: Cautare in spatiul starilor.",
    "wrong": {
      "B": "costul total nu este o stare, ci o valoare asociata unui drum.",
      "C": "numarul de noduri descrie dimensiunea spatiului de cautare, nu o stare.",
      "D": "sortarea alfabetica este doar o regula de departajare, nu o stare."
    }
  },
  {
    "id": "ia-2",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Probleme de cautare",
    "difficulty": "usor",
    "prompt": "Intr-o problema de cautare, starea initiala este:",
    "options": [
      [
        "A",
        "Starea din care porneste algoritmul"
      ],
      [
        "B",
        "Starea cu cel mai mic cost din tot graful, indiferent de problema"
      ],
      [
        "C",
        "Orice stare care nu are succesori"
      ],
      [
        "D",
        "Ultima stare generata de algoritm"
      ]
    ],
    "answer": "A",
    "correctText": "Starea din care porneste algoritmul",
    "explanation": "Varianta **A** este corecta. Starea initiala este punctul de plecare al cautarii. Algoritmul incepe explorarea din aceasta stare si incearca sa ajunga la o stare scop.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Probleme de cautare.",
      "Raspunsul corect este A: Starea din care porneste algoritmul."
    ],
    "keyRule": "Concept verificat: Probleme de cautare.",
    "wrong": {
      "B": "starea initiala nu este definita prin cost minim.",
      "C": "descrie mai degraba o stare terminala sau frunza, nu starea initiala.",
      "D": "ultima stare generata depinde de algoritm."
    }
  },
  {
    "id": "ia-3",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "BFS",
    "difficulty": "usor",
    "prompt": "In cautarea in latime, BFS, nodurile sunt explorate:",
    "options": [
      [
        "A",
        "In ordinea adancimii descrescatoare"
      ],
      [
        "B",
        "Pe niveluri, pornind de la starea initiala"
      ],
      [
        "C",
        "Intotdeauna dupa valoarea euristicii"
      ],
      [
        "D",
        "Doar daca au cost negativ"
      ]
    ],
    "answer": "B",
    "correctText": "Pe niveluri, pornind de la starea initiala",
    "explanation": "Varianta **B** este corecta. BFS exploreaza mai intai toate nodurile aflate la distanta 1 de starea initiala, apoi cele la distanta 2 si asa mai departe.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: BFS.",
      "Raspunsul corect este B: Pe niveluri, pornind de la starea initiala."
    ],
    "keyRule": "Concept verificat: BFS.",
    "wrong": {
      "A": "descrie gresit BFS; acesta nu merge mai intai la adancimi mari.",
      "C": "descrie cautarea informata, nu BFS simplu.",
      "D": "BFS nu depinde de costuri negative."
    }
  },
  {
    "id": "ia-4",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Cautare neinformata",
    "difficulty": "usor",
    "prompt": "Pentru un graf neponderat, daca se cauta cel mai scurt drum ca numar de muchii, algoritmul potrivit este:",
    "options": [
      [
        "A",
        "BFS"
      ],
      [
        "B",
        "DFS"
      ],
      [
        "C",
        "Minimax"
      ],
      [
        "D",
        "Perceptron"
      ]
    ],
    "answer": "A",
    "correctText": "BFS",
    "explanation": "Varianta **A** este corecta. Intr-un graf neponderat, BFS gaseste cel mai scurt drum in numar de muchii, deoarece exploreaza nodurile pe niveluri.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Cautare neinformata.",
      "Raspunsul corect este A: BFS."
    ],
    "keyRule": "Concept verificat: Cautare neinformata.",
    "wrong": {
      "B": "DFS poate cobori pe un drum lung si nu garanteaza drumul minim.",
      "C": "este folosit pentru jocuri, nu pentru drum minim in graf neponderat.",
      "D": "este un model de clasificare, nu un algoritm de cautare in graf."
    }
  },
  {
    "id": "ia-5",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Cautare informata, Greedy Best-First",
    "difficulty": "usor",
    "prompt": "Cautarea Greedy Best-First alege urmatorul nod pe baza:",
    "options": [
      [
        "A",
        "Costului acumulat de la start, `g(n)`"
      ],
      [
        "B",
        "Euristicii `h(n)`"
      ],
      [
        "C",
        "Sumei `g(n) + h(n)`"
      ],
      [
        "D",
        "Numarului de muchii parcurse modulo 2"
      ]
    ],
    "answer": "B",
    "correctText": "Euristicii `h(n)`",
    "explanation": "Varianta **B** este corecta. Greedy Best-First Search alege nodul care pare cel mai apropiat de scop dupa valoarea euristicii `h(n)`.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Cautare informata, Greedy Best-First.",
      "Raspunsul corect este B: Euristicii `h(n)`."
    ],
    "keyRule": "Concept verificat: Cautare informata, Greedy Best-First.",
    "wrong": {
      "A": "descrie cautarea dupa cost uniform, nu Greedy Best-First.",
      "C": "descrie algoritmul A*.",
      "D": "nu are legatura cu algoritmii de cautare informata."
    }
  },
  {
    "id": "ia-6",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Algoritmul A*",
    "difficulty": "usor",
    "prompt": "Algoritmul A* evalueaza un nod `n` folosind functia:",
    "options": [
      [
        "A",
        "`f(n) = h(n)`"
      ],
      [
        "B",
        "`f(n) = g(n)`"
      ],
      [
        "C",
        "`f(n) = g(n) + h(n)`"
      ],
      [
        "D",
        "`f(n) = g(n) - h(n)`"
      ]
    ],
    "answer": "C",
    "correctText": "`f(n) = g(n) + h(n)`",
    "explanation": "Varianta **C** este corecta. In A*, `g(n)` reprezinta costul de la starea initiala pana la nodul `n`, iar `h(n)` estimeaza costul de la `n` pana la scop.\n\nFormula este:\n\n```text id=\"jxqjpk\"\nf(n) = g(n) + h(n)\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Algoritmul A*.",
      "Raspunsul corect este C: `f(n) = g(n) + h(n)`."
    ],
    "keyRule": "Concept verificat: Algoritmul A*.",
    "wrong": {
      "A": "descrie Greedy Best-First.",
      "B": "descrie cautarea dupa cost uniform.",
      "D": "A* nu scade euristica din costul acumulat."
    }
  },
  {
    "id": "ia-7",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "A*, calcul numeric",
    "difficulty": "usor",
    "prompt": "Intr-un algoritm A*, daca pentru un nod avem `g(n) = 7` si `h(n) = 4`, atunci `f(n)` este:",
    "options": [
      [
        "A",
        "3"
      ],
      [
        "B",
        "4"
      ],
      [
        "C",
        "7"
      ],
      [
        "D",
        "11"
      ]
    ],
    "answer": "D",
    "correctText": "11",
    "explanation": "Varianta **D** este corecta. Aplicam formula A*:\n\n```text id=\"3iu4dv\"\nf(n) = g(n) + h(n) = 7 + 4 = 11\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: A*, calcul numeric.",
      "Raspunsul corect este D: 11."
    ],
    "keyRule": "Concept verificat: A*, calcul numeric.",
    "wrong": {
      "A": "ar fi `g(n) - h(n)`, dar aceasta nu este formula A*.",
      "B": "este doar euristica.",
      "C": "este doar costul acumulat."
    }
  },
  {
    "id": "ia-8",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Euristici, A*",
    "difficulty": "mediu",
    "prompt": "O euristica admisibila pentru A* este o euristica ce:",
    "options": [
      [
        "A",
        "Supraestimeaza mereu costul pana la scop"
      ],
      [
        "B",
        "Nu supraestimeaza niciodata costul real pana la scop"
      ],
      [
        "C",
        "Este mereu egala cu zero doar pentru starea initiala"
      ],
      [
        "D",
        "Are valori negative obligatoriu"
      ]
    ],
    "answer": "B",
    "correctText": "Nu supraestimeaza niciodata costul real pana la scop",
    "explanation": "Varianta **B** este corecta. O euristica admisibila nu supraestimeaza costul real pana la scop. Ea este optimista sau exacta.\n\nAceasta proprietate este importanta pentru ca A* sa poata garanta gasirea unei solutii optime, in conditiile uzuale.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Euristici, A*.",
      "Raspunsul corect este B: Nu supraestimeaza niciodata costul real pana la scop."
    ],
    "keyRule": "Concept verificat: Euristici, A*.",
    "wrong": {
      "A": "este opusul admisibilitatii.",
      "C": "; euristica este de obicei zero in starea scop, nu in starea initiala.",
      "D": "euristicile nu trebuie sa fie negative."
    }
  },
  {
    "id": "ia-9",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Greedy Best-First",
    "difficulty": "usor",
    "prompt": "Se considera un graf in care din `S` se poate merge in `A`, `B` si `C`. Valorile euristicii sunt:\n\n```text id=\"ys8c80\"\nh(A) = 5\nh(B) = 2\nh(C) = 4\n```\n\nFolosind Greedy Best-First, ce nod este ales primul dupa `S`?",
    "options": [
      [
        "A",
        "A"
      ],
      [
        "B",
        "B"
      ],
      [
        "C",
        "C"
      ],
      [
        "D",
        "Toate simultan"
      ]
    ],
    "answer": "B",
    "correctText": "B",
    "explanation": "Varianta **B** este corecta. Greedy Best-First alege nodul cu valoarea minima a euristicii `h(n)`.\n\nAvem:\n\n```text id=\"076ois\"\nh(A) = 5\nh(B) = 2\nh(C) = 4\n```\n\nCea mai mica valoare este `2`, deci se alege `B`.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Greedy Best-First.",
      "Raspunsul corect este B: B."
    ],
    "keyRule": "Concept verificat: Greedy Best-First.",
    "wrong": {
      "A": "are euristica mai mare decat `B`.",
      "C": "are euristica mai mare decat `B`.",
      "D": "algoritmul alege un nod pentru extindere, nu toate simultan."
    }
  },
  {
    "id": "ia-10",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "A*, comparare noduri",
    "difficulty": "mediu",
    "prompt": "Se considera urmatoarele valori pentru doua noduri in A*:\n\n```text id=\"0quusx\"\nNod A: g(A) = 3, h(A) = 6\nNod B: g(B) = 5, h(B) = 2\n```\n\nCare nod este preferat de A*?",
    "options": [
      [
        "A",
        "A, deoarece are `g` mai mic"
      ],
      [
        "B",
        "B, deoarece are `h` mai mic"
      ],
      [
        "C",
        "B, deoarece are `f` mai mic"
      ],
      [
        "D",
        "A si B sunt egale"
      ]
    ],
    "answer": "C",
    "correctText": "B, deoarece are `f` mai mic",
    "explanation": "Varianta **C** este corecta. Calculam:\n\n```text id=\"8ymjgu\"\nf(A) = g(A) + h(A) = 3 + 6 = 9\nf(B) = g(B) + h(B) = 5 + 2 = 7\n```\n\nA* prefera nodul cu `f` mai mic, deci alege `B`.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: A*, comparare noduri.",
      "Raspunsul corect este C: B, deoarece are `f` mai mic."
    ],
    "keyRule": "Concept verificat: A*, comparare noduri.",
    "wrong": {
      "A": "A* nu foloseste doar `g`.",
      "B": "este incompleta; faptul ca `h` este mai mic nu este singurul criteriu, dar aici `f` confirma alegerea.",
      "D": "valorile `f` nu sunt egale."
    }
  },
  {
    "id": "ia-11",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Minimax",
    "difficulty": "usor",
    "prompt": "In jocurile cu doi jucatori, cu mutari alternative si suma zero, algoritmul Minimax presupune ca:",
    "options": [
      [
        "A",
        "Ambii jucatori aleg mutari aleatorii"
      ],
      [
        "B",
        "Jucatorul MAX maximizeaza scorul, iar jucatorul MIN il minimizeaza"
      ],
      [
        "C",
        "Nu exista adversar"
      ],
      [
        "D",
        "Euristica este ignorata complet in orice situatie"
      ]
    ],
    "answer": "B",
    "correctText": "Jucatorul MAX maximizeaza scorul, iar jucatorul MIN il minimizeaza",
    "explanation": "Varianta **B** este corecta. In Minimax, MAX incearca sa obtina un scor cat mai mare, iar MIN incearca sa reduca scorul lui MAX.\n\nAceasta modeleaza un adversar rational.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Minimax.",
      "Raspunsul corect este B: Jucatorul MAX maximizeaza scorul, iar jucatorul MIN il minimizeaza."
    ],
    "keyRule": "Concept verificat: Minimax.",
    "wrong": {
      "A": "Minimax presupune decizii rationale, nu aleatoare.",
      "C": "Minimax este pentru jocuri cu adversar.",
      "D": "functiile de evaluare sunt folosite cand arborele nu poate fi explorat complet."
    }
  },
  {
    "id": "ia-12",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Minimax, nod MAX",
    "difficulty": "usor",
    "prompt": "Intr-un arbore Minimax, un nod de tip MAX are ca fii valori terminale:\n\n```text id=\"bnb0as\"\n3, 8, 5\n```\n\nCe valoare primeste nodul MAX?",
    "options": [
      [
        "A",
        "3"
      ],
      [
        "B",
        "5"
      ],
      [
        "C",
        "8"
      ],
      [
        "D",
        "16"
      ]
    ],
    "answer": "C",
    "correctText": "8",
    "explanation": "Varianta **C** este corecta. Un nod MAX alege valoarea maxima dintre valorile fiilor.\n\n```text id=\"kh9sgb\"\nmax(3, 8, 5) = 8\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Minimax, nod MAX.",
      "Raspunsul corect este C: 8."
    ],
    "keyRule": "Concept verificat: Minimax, nod MAX.",
    "wrong": {
      "A": "ar fi alegerea unui nod MIN.",
      "B": "este o valoare intermediara, dar nu maxima.",
      "D": "este suma valorilor, iar Minimax nu insumeaza fiii."
    }
  },
  {
    "id": "ia-13",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Minimax, nod MIN",
    "difficulty": "usor",
    "prompt": "Intr-un arbore Minimax, un nod de tip MIN are ca fii valori terminale:\n\n```text id=\"jnquya\"\n4, 9, 2\n```\n\nCe valoare primeste nodul MIN?",
    "options": [
      [
        "A",
        "2"
      ],
      [
        "B",
        "4"
      ],
      [
        "C",
        "9"
      ],
      [
        "D",
        "15"
      ]
    ],
    "answer": "A",
    "correctText": "2",
    "explanation": "Varianta **A** este corecta. Un nod MIN alege valoarea minima dintre valorile fiilor.\n\n```text id=\"ex97wf\"\nmin(4, 9, 2) = 2\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Minimax, nod MIN.",
      "Raspunsul corect este A: 2."
    ],
    "keyRule": "Concept verificat: Minimax, nod MIN.",
    "wrong": {
      "B": "nu este minima.",
      "C": "ar fi alegerea unui nod MAX.",
      "D": "este suma valorilor, dar Minimax nu foloseste suma fiilor."
    }
  },
  {
    "id": "ia-14",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Alpha-Beta pruning",
    "difficulty": "mediu",
    "prompt": "Care este rolul algoritmului Alpha-Beta?",
    "options": [
      [
        "A",
        "Sa schimbe valoarea finala calculata de Minimax"
      ],
      [
        "B",
        "Sa reduca numarul de noduri evaluate, fara a schimba decizia Minimax"
      ],
      [
        "C",
        "Sa transforme jocul intr-o problema fara adversar"
      ],
      [
        "D",
        "Sa calculeze distante euclidiene intre exemple"
      ]
    ],
    "answer": "B",
    "correctText": "Sa reduca numarul de noduri evaluate, fara a schimba decizia Minimax",
    "explanation": "Varianta **B** este corecta. Alpha-Beta este o optimizare a Minimax. Ea elimina ramuri care nu mai pot influenta decizia finala.\n\nRezultatul final este acelasi ca la Minimax, dar cu mai putine noduri evaluate.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Alpha-Beta pruning.",
      "Raspunsul corect este B: Sa reduca numarul de noduri evaluate, fara a schimba decizia Minimax."
    ],
    "keyRule": "Concept verificat: Alpha-Beta pruning.",
    "wrong": {
      "A": "Alpha-Beta nu schimba decizia fata de Minimax complet.",
      "C": "adversarul ramane modelat.",
      "D": "descrie idei legate de KNN, nu Alpha-Beta."
    }
  },
  {
    "id": "ia-15",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Alpha-Beta",
    "difficulty": "mediu",
    "prompt": "In Alpha-Beta, valoarea `alpha` reprezinta:",
    "options": [
      [
        "A",
        "Cea mai buna valoare garantata pana acum pentru MAX"
      ],
      [
        "B",
        "Cea mai buna valoare garantata pana acum pentru MIN"
      ],
      [
        "C",
        "Numarul total de frunze din arbore"
      ],
      [
        "D",
        "Rata de invatare a perceptronului"
      ]
    ],
    "answer": "A",
    "correctText": "Cea mai buna valoare garantata pana acum pentru MAX",
    "explanation": "Varianta **A** este corecta. In Alpha-Beta, `alpha` reprezinta cea mai buna valoare gasita pana acum pentru jucatorul MAX de-a lungul drumului curent.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Alpha-Beta.",
      "Raspunsul corect este A: Cea mai buna valoare garantata pana acum pentru MAX."
    ],
    "keyRule": "Concept verificat: Alpha-Beta.",
    "wrong": {
      "B": "descrie `beta`, nu `alpha`.",
      "C": "nu are legatura cu semnificatia lui `alpha`.",
      "D": "foloseste termenul alpha in alt context, dar nu in Alpha-Beta."
    }
  },
  {
    "id": "ia-16",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Alpha-Beta",
    "difficulty": "mediu",
    "prompt": "In Alpha-Beta, valoarea `beta` reprezinta:",
    "options": [
      [
        "A",
        "Cea mai buna valoare garantata pana acum pentru MIN"
      ],
      [
        "B",
        "Cea mai buna valoare garantata pana acum pentru MAX"
      ],
      [
        "C",
        "Numarul de epoci de antrenare"
      ],
      [
        "D",
        "Distanta dintre doi vecini in KNN"
      ]
    ],
    "answer": "A",
    "correctText": "Cea mai buna valoare garantata pana acum pentru MIN",
    "explanation": "Varianta **A** este corecta. `beta` reprezinta cea mai buna valoare gasita pana acum pentru jucatorul MIN.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Alpha-Beta.",
      "Raspunsul corect este A: Cea mai buna valoare garantata pana acum pentru MIN."
    ],
    "keyRule": "Concept verificat: Alpha-Beta.",
    "wrong": {
      "B": "descrie `alpha`.",
      "C": "apartine invatarii automate, nu Alpha-Beta.",
      "D": "apartine metodei celor mai apropiati vecini, nu cautarii in jocuri."
    }
  },
  {
    "id": "ia-17",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Tipuri de invatare",
    "difficulty": "usor",
    "prompt": "Invatarea supervizata presupune:",
    "options": [
      [
        "A",
        "Date de antrenare etichetate cu raspunsul corect"
      ],
      [
        "B",
        "Lipsa completa a oricaror exemple"
      ],
      [
        "C",
        "Doar cautare in grafuri"
      ],
      [
        "D",
        "Doar jocuri cu doi jucatori"
      ]
    ],
    "answer": "A",
    "correctText": "Date de antrenare etichetate cu raspunsul corect",
    "explanation": "Varianta **A** este corecta. In invatarea supervizata, modelul invata din exemple pentru care se cunosc etichetele corecte.\n\nExemplu: imagini etichetate ca „pisica” sau „caine”.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Tipuri de invatare.",
      "Raspunsul corect este A: Date de antrenare etichetate cu raspunsul corect."
    ],
    "keyRule": "Concept verificat: Tipuri de invatare.",
    "wrong": {
      "B": "invatarea supervizata are nevoie de exemple.",
      "C": "se refera la algoritmi de cautare, nu la invatare supervizata.",
      "D": "se refera la Minimax, nu la machine learning."
    }
  },
  {
    "id": "ia-18",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Tipuri de invatare",
    "difficulty": "usor",
    "prompt": "Invatarea nesupervizata presupune:",
    "options": [
      [
        "A",
        "Date fara etichete explicite, din care algoritmul cauta structuri sau grupuri"
      ],
      [
        "B",
        "Date etichetate obligatoriu manual"
      ],
      [
        "C",
        "Aplicarea exclusiva a algoritmului A*"
      ],
      [
        "D",
        "Folosirea doar a functiei sigmoid"
      ]
    ],
    "answer": "A",
    "correctText": "Date fara etichete explicite, din care algoritmul cauta structuri sau grupuri",
    "explanation": "Varianta **A** este corecta. In invatarea nesupervizata, datele nu au etichete cunoscute, iar algoritmul incearca sa descopere structuri, grupuri sau tipare.\n\nUn exemplu clasic este clustering-ul.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Tipuri de invatare.",
      "Raspunsul corect este A: Date fara etichete explicite, din care algoritmul cauta structuri sau grupuri."
    ],
    "keyRule": "Concept verificat: Tipuri de invatare.",
    "wrong": {
      "B": "descrie invatarea supervizata.",
      "C": "A* este algoritm de cautare.",
      "D": "sigmoidul este o functie de activare, nu defineste invatarea nesupervizata."
    }
  },
  {
    "id": "ia-19",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Forme canonice ale problemelor de invatare",
    "difficulty": "usor",
    "prompt": "In clasificare, scopul este:",
    "options": [
      [
        "A",
        "Prezicerea unei etichete discrete pentru un exemplu"
      ],
      [
        "B",
        "Sortarea alfabetica a datelor"
      ],
      [
        "C",
        "Gasirea drumului minim intr-un graf"
      ],
      [
        "D",
        "Alegerea mutarii optime in sah doar cu Minimax"
      ]
    ],
    "answer": "A",
    "correctText": "Prezicerea unei etichete discrete pentru un exemplu",
    "explanation": "Varianta **A** este corecta. Clasificarea este o problema de invatare automata in care iesirea este o clasa discreta.\n\nExemple:\n\n```text id=\"2v4f52\"\nspam / non-spam\nbolnav / sanatos\npisica / caine\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Forme canonice ale problemelor de invatare.",
      "Raspunsul corect este A: Prezicerea unei etichete discrete pentru un exemplu."
    ],
    "keyRule": "Concept verificat: Forme canonice ale problemelor de invatare.",
    "wrong": {
      "B": "nu este clasificare, ci sortare.",
      "C": "este problema de cautare, nu clasificare.",
      "D": "este o problema de jocuri, nu clasificare statistica."
    }
  },
  {
    "id": "ia-20",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Clasificare vs regresie",
    "difficulty": "usor",
    "prompt": "In regresie, scopul este:",
    "options": [
      [
        "A",
        "Prezicerea unei valori numerice continue"
      ],
      [
        "B",
        "Prezicerea unei etichete discrete"
      ],
      [
        "C",
        "Alegerea nodului cu euristica minima"
      ],
      [
        "D",
        "Taierea ramurilor intr-un arbore Minimax"
      ]
    ],
    "answer": "A",
    "correctText": "Prezicerea unei valori numerice continue",
    "explanation": "Varianta **A** este corecta. Regresia prezice valori numerice continue, cum ar fi pretul unei locuinte, temperatura sau salariul.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Clasificare vs regresie.",
      "Raspunsul corect este A: Prezicerea unei valori numerice continue."
    ],
    "keyRule": "Concept verificat: Clasificare vs regresie.",
    "wrong": {
      "B": "descrie clasificarea.",
      "C": "descrie Greedy Best-First.",
      "D": "descrie Alpha-Beta pruning."
    }
  },
  {
    "id": "ia-21",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "KNN",
    "difficulty": "usor",
    "prompt": "Metoda celor mai apropiati vecini, KNN, clasifica un exemplu nou in functie de:",
    "options": [
      [
        "A",
        "Etichetele celor mai apropiate exemple din setul de antrenare"
      ],
      [
        "B",
        "Ultima stare vizitata de BFS"
      ],
      [
        "C",
        "Valoarea lui alpha din Alpha-Beta"
      ],
      [
        "D",
        "Constructorul clasei din care provine obiectul"
      ]
    ],
    "answer": "A",
    "correctText": "Etichetele celor mai apropiate exemple din setul de antrenare",
    "explanation": "Varianta **A** este corecta. KNN clasifica un exemplu nou analizand cei mai apropiati `k` vecini din setul de antrenare si alegand de obicei clasa majoritara.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: KNN.",
      "Raspunsul corect este A: Etichetele celor mai apropiate exemple din setul de antrenare."
    ],
    "keyRule": "Concept verificat: KNN.",
    "wrong": {
      "B": "nu are legatura cu KNN.",
      "C": "tine de Alpha-Beta, nu de invatare automata.",
      "D": "este din POO, nu din KNN."
    }
  },
  {
    "id": "ia-22",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "KNN, clasificare",
    "difficulty": "usor",
    "prompt": "In KNN, daca `k = 3`, iar cei mai apropiati vecini au clasele:\n\n```text id=\"37fekx\"\nA, B, A\n```\n\nCe clasa va fi atribuita exemplului nou, prin vot majoritar?",
    "options": [
      [
        "A",
        "A"
      ],
      [
        "B",
        "B"
      ],
      [
        "C",
        "A si B in mod egal"
      ],
      [
        "D",
        "Nicio clasa, deoarece k trebuie sa fie par"
      ]
    ],
    "answer": "A",
    "correctText": "A",
    "explanation": "Varianta **A** este corecta. Dintre cei 3 vecini, doi au clasa `A`, iar unul are clasa `B`.\n\nPrin vot majoritar:\n\n```text id=\"rjvzxf\"\nA: 2 voturi\nB: 1 vot\n```\n\nDeci exemplul nou este clasificat ca `A`.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: KNN, clasificare.",
      "Raspunsul corect este A: A."
    ],
    "keyRule": "Concept verificat: KNN, clasificare.",
    "wrong": {
      "B": "are doar un vot.",
      "C": "nu exista egalitate.",
      "D": "; de obicei se alege `k` impar tocmai pentru a evita egalitatile."
    }
  },
  {
    "id": "ia-23",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Masuri de performanta",
    "difficulty": "mediu",
    "prompt": "Pentru un clasificator binar, daca avem:\n\n```text id=\"nkf6mw\"\nTP = 40\nFP = 10\nFN = 20\nTN = 30\n```\n\nCare este acuratetea?",
    "options": [
      [
        "A",
        "0.40"
      ],
      [
        "B",
        "0.50"
      ],
      [
        "C",
        "0.70"
      ],
      [
        "D",
        "0.80"
      ]
    ],
    "answer": "C",
    "correctText": "0.70",
    "explanation": "Varianta **C** este corecta. Acuratetea se calculeaza ca:\n\n```text id=\"a9603t\"\nAccuracy = (TP + TN) / (TP + FP + FN + TN)\n```\n\nInlocuim:\n\n```text id=\"q28q11\"\nAccuracy = (40 + 30) / (40 + 10 + 20 + 30)\nAccuracy = 70 / 100 = 0.70\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Masuri de performanta.",
      "Raspunsul corect este C: 0.70."
    ],
    "keyRule": "Concept verificat: Masuri de performanta.",
    "wrong": {
      "A": "foloseste doar `TP`, nu toate cazurile.",
      "B": "nu corespunde formulei.",
      "D": "este prea mare; ar presupune 80 clasificari corecte din 100."
    }
  },
  {
    "id": "ia-24",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Perceptron, separabilitate liniara",
    "difficulty": "mediu",
    "prompt": "Perceptronul simplu poate rezolva direct:",
    "options": [
      [
        "A",
        "Probleme liniar separabile"
      ],
      [
        "B",
        "Orice problema XOR fara modificari"
      ],
      [
        "C",
        "Doar probleme nesupervizate"
      ],
      [
        "D",
        "Doar cautari in grafuri neponderate"
      ]
    ],
    "answer": "A",
    "correctText": "Probleme liniar separabile",
    "explanation": "Varianta **A** este corecta. Perceptronul simplu este un clasificator liniar. El poate separa corect datele doar daca acestea sunt liniar separabile.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Perceptron, separabilitate liniara.",
      "Raspunsul corect este A: Probleme liniar separabile."
    ],
    "keyRule": "Concept verificat: Perceptron, separabilitate liniara.",
    "wrong": {
      "B": "XOR nu este liniar separabil si nu poate fi rezolvat de un perceptron simplu fara extensii.",
      "C": "perceptronul este folosit in invatare supervizata.",
      "D": "perceptronul nu este algoritm de cautare in grafuri."
    }
  },
  {
    "id": "ia-25",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Retele neuronale, sigmoid, gradient",
    "difficulty": "mediu",
    "prompt": "Daca rezultatul aplicarii functiei sigmoid este `0.6`, gradientul local al sigmoidului este:",
    "options": [
      [
        "A",
        "0.16"
      ],
      [
        "B",
        "0.24"
      ],
      [
        "C",
        "0.60"
      ],
      [
        "D",
        "1.00"
      ]
    ],
    "answer": "B",
    "correctText": "0.24",
    "explanation": "Varianta **B** este corecta. Derivata functiei sigmoid se calculeaza folosind formula:\n\n```text id=\"zj7uwk\"\nsigmoid'(x) = sigmoid(x) * (1 - sigmoid(x))\n```\n\nDaca `sigmoid(x) = 0.6`, atunci:\n\n```text id=\"fyojx7\"\nsigmoid'(x) = 0.6 * (1 - 0.6)\nsigmoid'(x) = 0.6 * 0.4\nsigmoid'(x) = 0.24\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Retele neuronale, sigmoid, gradient.",
      "Raspunsul corect este B: 0.24."
    ],
    "keyRule": "Concept verificat: Retele neuronale, sigmoid, gradient.",
    "wrong": {
      "A": "ar rezulta din `0.4 * 0.4`, dar formula foloseste `0.6 * 0.4`.",
      "C": "este valoarea sigmoidului, nu gradientul.",
      "D": "derivata sigmoidului nu este 1 pentru valoarea 0.6."
    }
  },
  {
    "id": "ia-26",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Greedy Best-First, euristica, departajare",
    "difficulty": "mediu",
    "prompt": "Se considera cautarea Greedy Best-First. Avem starea curenta `S`, cu succesori:\n\n```text\nA: h(A) = 6\nB: h(B) = 3\nC: h(C) = 5\nD: h(D) = 3\n```\n\nDaca la egalitate se alege lexicografic, ce nod este expandat primul?",
    "options": [
      [
        "A",
        "A"
      ],
      [
        "B",
        "B"
      ],
      [
        "C",
        "C"
      ],
      [
        "D",
        "D"
      ]
    ],
    "answer": "B",
    "correctText": "B",
    "explanation": "Varianta **B** este corecta. Greedy Best-First alege nodul cu cea mai mica valoare a euristicii `h(n)`.\n\nValorile minime sunt:\n\n```text\nh(B) = 3\nh(D) = 3\n```\n\nIntre `B` si `D`, daca se aplica ordinea lexicografica, se alege `B`.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Greedy Best-First, euristica, departajare.",
      "Raspunsul corect este B: B."
    ],
    "keyRule": "Concept verificat: Greedy Best-First, euristica, departajare.",
    "wrong": {
      "A": "`h(A) = 6`, mai mare decat `3`.",
      "C": "`h(C) = 5`, mai mare decat `3`.",
      "D": "are aceeasi euristica precum `B`, dar pierde la departajarea lexicografica."
    }
  },
  {
    "id": "ia-27",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "A*, calculul functiei `f`",
    "difficulty": "mediu",
    "prompt": "Se considera algoritmul A*. Avem urmatoarele noduri in frontiera:\n\n```text\nA: g(A) = 4, h(A) = 6\nB: g(B) = 7, h(B) = 1\nC: g(C) = 3, h(C) = 7\nD: g(D) = 5, h(D) = 2\n```\n\nCare nod este ales pentru expandare?",
    "options": [
      [
        "A",
        "A"
      ],
      [
        "B",
        "B"
      ],
      [
        "C",
        "C"
      ],
      [
        "D",
        "D"
      ]
    ],
    "answer": "D",
    "correctText": "D",
    "explanation": "Varianta **D** este corecta. In A* calculam:\n\n```text\nf(n) = g(n) + h(n)\n```\n\nPentru fiecare nod:\n\n```text\nf(A) = 4 + 6 = 10\nf(B) = 7 + 1 = 8\nf(C) = 3 + 7 = 10\nf(D) = 5 + 2 = 7\n```\n\nValoarea cea mai mica este `f(D) = 7`, deci se alege `D`.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: A*, calculul functiei `f`.",
      "Raspunsul corect este D: D."
    ],
    "keyRule": "Concept verificat: A*, calculul functiei `f`.",
    "wrong": {
      "A": "are `f(A) = 10`, mai mare decat `7`.",
      "B": "are `f(B) = 8`, apropiat, dar nu minim.",
      "C": "are `f(C) = 10`, mai mare decat `7`."
    }
  },
  {
    "id": "ia-28",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Cautare informata",
    "difficulty": "usor",
    "prompt": "Care afirmatie despre cautarea Greedy Best-First este corecta?",
    "options": [
      [
        "A",
        "Garanteaza intotdeauna drumul optim"
      ],
      [
        "B",
        "Foloseste doar euristica `h(n)` pentru alegerea nodului urmator"
      ],
      [
        "C",
        "Foloseste doar costul acumulat `g(n)`"
      ],
      [
        "D",
        "Este identica cu BFS"
      ]
    ],
    "answer": "B",
    "correctText": "Foloseste doar euristica `h(n)` pentru alegerea nodului urmator",
    "explanation": "Varianta **B** este corecta. Greedy Best-First alege nodul care pare cel mai aproape de scop conform euristicii `h(n)`.\n\nEa nu tine cont de costul deja parcurs, ceea ce o poate face rapida, dar nu garanteaza mereu solutia optima.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Cautare informata.",
      "Raspunsul corect este B: Foloseste doar euristica `h(n)` pentru alegerea nodului urmator."
    ],
    "keyRule": "Concept verificat: Cautare informata.",
    "wrong": {
      "A": "Greedy Best-First poate alege un drum aparent bun, dar mai costisitor.",
      "C": "descrie cautarea dupa cost uniform.",
      "D": "BFS exploreaza pe niveluri, nu dupa euristica."
    }
  },
  {
    "id": "ia-29",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "A*, optimalitate",
    "difficulty": "mediu",
    "prompt": "Care afirmatie despre algoritmul A* este corecta, in conditiile unei euristici admisibile si consistente?",
    "options": [
      [
        "A",
        "Nu foloseste costuri pe muchii"
      ],
      [
        "B",
        "Poate garanta gasirea unui drum optim"
      ],
      [
        "C",
        "Este identic cu DFS"
      ],
      [
        "D",
        "Alege mereu nodul cu `h(n)` maxim"
      ]
    ],
    "answer": "B",
    "correctText": "Poate garanta gasirea unui drum optim",
    "explanation": "Varianta **B** este corecta. A* foloseste functia:\n\n```text\nf(n) = g(n) + h(n)\n```\n\nDaca euristica este admisibila si consistenta, A* poate garanta gasirea unei solutii optime, in conditiile standard ale algoritmului.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: A*, optimalitate.",
      "Raspunsul corect este B: Poate garanta gasirea unui drum optim."
    ],
    "keyRule": "Concept verificat: A*, optimalitate.",
    "wrong": {
      "A": "A* foloseste costul acumulat `g(n)`.",
      "C": "DFS exploreaza in adancime si nu foloseste `f(n)`.",
      "D": "A* alege nodul cu `f(n)` minim, nu cu `h(n)` maxim."
    }
  },
  {
    "id": "ia-30",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "A*, caz particular",
    "difficulty": "mediu",
    "prompt": "In algoritmul A*, daca euristica este `h(n) = 0` pentru toate nodurile, algoritmul devine echivalent cu:",
    "options": [
      [
        "A",
        "Greedy Best-First"
      ],
      [
        "B",
        "Cautarea dupa cost uniform"
      ],
      [
        "C",
        "DFS"
      ],
      [
        "D",
        "Minimax"
      ]
    ],
    "answer": "B",
    "correctText": "Cautarea dupa cost uniform",
    "explanation": "Varianta **B** este corecta. Daca `h(n) = 0`, atunci:\n\n```text\nf(n) = g(n) + h(n) = g(n)\n```\n\nA* va alege nodul cu cel mai mic cost acumulat `g(n)`, ceea ce corespunde cautarii dupa cost uniform.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: A*, caz particular.",
      "Raspunsul corect este B: Cautarea dupa cost uniform."
    ],
    "keyRule": "Concept verificat: A*, caz particular.",
    "wrong": {
      "A": "Greedy Best-First foloseste doar `h(n)`.",
      "C": "nu foloseste costuri cumulative.",
      "D": "este algoritm pentru jocuri, nu cautare de drum in graf."
    }
  },
  {
    "id": "ia-31",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Minimax, nod MAX",
    "difficulty": "usor",
    "prompt": "Intr-un arbore de joc, un nod MAX are trei copii de tip MIN. Valorile finale calculate pentru acesti copii sunt:\n\n```text\nCopil 1: 4\nCopil 2: 9\nCopil 3: 6\n```\n\nCe valoare va primi nodul MAX?",
    "options": [
      [
        "A",
        "4"
      ],
      [
        "B",
        "6"
      ],
      [
        "C",
        "9"
      ],
      [
        "D",
        "19"
      ]
    ],
    "answer": "C",
    "correctText": "9",
    "explanation": "Varianta **C** este corecta. Un nod MAX alege cea mai mare valoare dintre copiii sai:\n\n```text\nmax(4, 9, 6) = 9\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Minimax, nod MAX.",
      "Raspunsul corect este C: 9."
    ],
    "keyRule": "Concept verificat: Minimax, nod MAX.",
    "wrong": {
      "A": "ar fi valoarea aleasa de un nod MIN.",
      "B": "este valoare intermediara, nu maxima.",
      "D": "este suma valorilor, dar Minimax nu insumeaza valorile fiilor."
    }
  },
  {
    "id": "ia-32",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Minimax, nod MIN",
    "difficulty": "usor",
    "prompt": "Intr-un arbore de joc, un nod MIN are trei copii cu valorile:\n\n```text\n7, 2, 5\n```\n\nCe valoare primeste nodul MIN?",
    "options": [
      [
        "A",
        "2"
      ],
      [
        "B",
        "5"
      ],
      [
        "C",
        "7"
      ],
      [
        "D",
        "14"
      ]
    ],
    "answer": "A",
    "correctText": "2",
    "explanation": "Varianta **A** este corecta. Un nod MIN alege valoarea minima dintre copiii sai:\n\n```text\nmin(7, 2, 5) = 2\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Minimax, nod MIN.",
      "Raspunsul corect este A: 2."
    ],
    "keyRule": "Concept verificat: Minimax, nod MIN.",
    "wrong": {
      "B": "nu este valoarea minima.",
      "C": "ar fi aleasa de un nod MAX.",
      "D": "este suma valorilor, iar Minimax nu foloseste suma."
    }
  },
  {
    "id": "ia-33",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Minimax pe doua niveluri",
    "difficulty": "mediu",
    "prompt": "Se considera un arbore Minimax cu radacina MAX. Radacina are doi copii de tip MIN:\n\n```text\nPrimul MIN are frunze: 5, 8\nAl doilea MIN are frunze: 3, 10\n```\n\nCe valoare primeste radacina MAX?",
    "options": [
      [
        "A",
        "3"
      ],
      [
        "B",
        "5"
      ],
      [
        "C",
        "8"
      ],
      [
        "D",
        "10"
      ]
    ],
    "answer": "B",
    "correctText": "5",
    "explanation": "Varianta **B** este corecta. Calculam valorile copiilor de tip MIN:\n\n```text\nPrimul MIN: min(5, 8) = 5\nAl doilea MIN: min(3, 10) = 3\n```\n\nRadacina este MAX, deci alege:\n\n```text\nmax(5, 3) = 5\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Minimax pe doua niveluri.",
      "Raspunsul corect este B: 5."
    ],
    "keyRule": "Concept verificat: Minimax pe doua niveluri.",
    "wrong": {
      "A": "este valoarea celui de-al doilea nod MIN, dar radacina MAX alege maximul dintre 5 si 3.",
      "C": "este o frunza, dar nu valoarea minimizata a primului copil.",
      "D": "este o frunza, dar MIN ar evita aceasta valoare in al doilea subarbore."
    }
  },
  {
    "id": "ia-34",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Alpha-Beta pruning",
    "difficulty": "mediu",
    "prompt": "In Alpha-Beta pruning, o taiere poate aparea atunci cand:",
    "options": [
      [
        "A",
        "`alpha >= beta`"
      ],
      [
        "B",
        "`alpha < beta` mereu"
      ],
      [
        "C",
        "`h(n) = 0`"
      ],
      [
        "D",
        "`g(n) = h(n)`"
      ]
    ],
    "answer": "A",
    "correctText": "`alpha >= beta`",
    "explanation": "Varianta **A** este corecta. In Alpha-Beta, cand `alpha >= beta`, ramura curenta nu mai poate influenta decizia finala si poate fi taiata.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Alpha-Beta pruning.",
      "Raspunsul corect este A: `alpha >= beta`."
    ],
    "keyRule": "Concept verificat: Alpha-Beta pruning.",
    "wrong": {
      "B": "atunci nu avem conditia de taiere.",
      "C": "tine de euristica in cautare, nu de Alpha-Beta.",
      "D": "este o relatie intre cost si euristica, specifica A*, nu Minimax."
    }
  },
  {
    "id": "ia-35",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Jocuri, functie de evaluare",
    "difficulty": "usor",
    "prompt": "Care este rolul unei functii de evaluare intr-un joc?",
    "options": [
      [
        "A",
        "Sa estimeze cat de favorabila este o stare pentru un jucator"
      ],
      [
        "B",
        "Sa sorteze alfabetic toate mutarile"
      ],
      [
        "C",
        "Sa calculeze distanta euclidiana intre exemple"
      ],
      [
        "D",
        "Sa verifice daca o baza de date este normalizata"
      ]
    ],
    "answer": "A",
    "correctText": "Sa estimeze cat de favorabila este o stare pentru un jucator",
    "explanation": "Varianta **A** este corecta. Functia de evaluare este folosita atunci cand nu putem explora intreg arborele de joc pana la starile finale. Ea estimeaza cat de buna este o stare pentru jucatorul MAX sau pentru jucatorul analizat.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Jocuri, functie de evaluare.",
      "Raspunsul corect este A: Sa estimeze cat de favorabila este o stare pentru un jucator."
    ],
    "keyRule": "Concept verificat: Jocuri, functie de evaluare.",
    "wrong": {
      "B": "nu descrie scopul functiei de evaluare.",
      "C": "tine de KNN, nu de jocuri.",
      "D": "tine de baze de date, nu de inteligenta artificiala."
    }
  },
  {
    "id": "ia-36",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Invatare automata, set de antrenare",
    "difficulty": "usor",
    "prompt": "In invatarea automata, setul de antrenare este folosit pentru:",
    "options": [
      [
        "A",
        "A ajusta modelul pe baza exemplelor disponibile"
      ],
      [
        "B",
        "A evalua exclusiv modelul final fara invatare"
      ],
      [
        "C",
        "A sterge datele gresite automat"
      ],
      [
        "D",
        "A construi arborele Minimax"
      ]
    ],
    "answer": "A",
    "correctText": "A ajusta modelul pe baza exemplelor disponibile",
    "explanation": "Varianta **A** este corecta. Setul de antrenare este folosit pentru invatarea parametrilor modelului sau pentru memorarea exemplelor, in functie de algoritm.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Invatare automata, set de antrenare.",
      "Raspunsul corect este A: A ajusta modelul pe baza exemplelor disponibile."
    ],
    "keyRule": "Concept verificat: Invatare automata, set de antrenare.",
    "wrong": {
      "B": "descrie mai degraba setul de test.",
      "C": "datele nu sunt sterse automat.",
      "D": "tine de jocuri, nu de antrenarea unui model de invatare automata."
    }
  },
  {
    "id": "ia-37",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Evaluarea modelelor",
    "difficulty": "usor",
    "prompt": "Setul de test este folosit pentru:",
    "options": [
      [
        "A",
        "A evalua performanta modelului pe exemple nefolosite la antrenare"
      ],
      [
        "B",
        "A modifica direct ponderile modelului la fiecare pas"
      ],
      [
        "C",
        "A defini starea initiala in A*"
      ],
      [
        "D",
        "A calcula valoarea `alpha` in Minimax"
      ]
    ],
    "answer": "A",
    "correctText": "A evalua performanta modelului pe exemple nefolosite la antrenare",
    "explanation": "Varianta **A** este corecta. Setul de test contine exemple separate de cele de antrenare si este folosit pentru a estima cum se comporta modelul pe date noi.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Evaluarea modelelor.",
      "Raspunsul corect este A: A evalua performanta modelului pe exemple nefolosite la antrenare."
    ],
    "keyRule": "Concept verificat: Evaluarea modelelor.",
    "wrong": {
      "B": "descrie folosirea datelor la antrenare, nu la testare.",
      "C": "tine de algoritmul A*.",
      "D": "tine de Alpha-Beta, nu de evaluarea modelelor ML."
    }
  },
  {
    "id": "ia-38",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Overfitting",
    "difficulty": "mediu",
    "prompt": "Daca un model are performanta foarte buna pe setul de antrenare, dar performanta slaba pe setul de test, fenomenul se numeste:",
    "options": [
      [
        "A",
        "Overfitting"
      ],
      [
        "B",
        "Underflow"
      ],
      [
        "C",
        "Alpha pruning"
      ],
      [
        "D",
        "Backtracking"
      ]
    ],
    "answer": "A",
    "correctText": "Overfitting",
    "explanation": "Varianta **A** este corecta. Overfitting inseamna ca modelul a invatat prea bine particularitatile setului de antrenare, inclusiv zgomotul, si generalizeaza slab pe date noi.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Overfitting.",
      "Raspunsul corect este A: Overfitting."
    ],
    "keyRule": "Concept verificat: Overfitting.",
    "wrong": {
      "B": "este un fenomen numeric, nu unul de generalizare.",
      "C": "tine de Alpha-Beta.",
      "D": "este o tehnica de cautare, nu un fenomen de invatare automata."
    }
  },
  {
    "id": "ia-39",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Underfitting",
    "difficulty": "mediu",
    "prompt": "Daca un model este prea simplu si are performanta slaba atat pe setul de antrenare, cat si pe setul de test, fenomenul se numeste:",
    "options": [
      [
        "A",
        "Underfitting"
      ],
      [
        "B",
        "Overfitting"
      ],
      [
        "C",
        "Minimax"
      ],
      [
        "D",
        "Pruning"
      ]
    ],
    "answer": "A",
    "correctText": "Underfitting",
    "explanation": "Varianta **A** este corecta. Underfitting apare atunci cand modelul nu este suficient de complex pentru a surprinde relatia dintre intrari si iesiri.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Underfitting.",
      "Raspunsul corect este A: Underfitting."
    ],
    "keyRule": "Concept verificat: Underfitting.",
    "wrong": {
      "B": "descrie performanta buna pe antrenare si slaba pe test.",
      "C": "este algoritm pentru jocuri.",
      "D": "inseamna taiere de ramuri sau reducere a complexitatii, dar nu denumeste fenomenul descris."
    }
  },
  {
    "id": "ia-40",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "KNN, alegerea lui `k`",
    "difficulty": "mediu",
    "prompt": "In KNN, alegerea unui `k` foarte mic, de exemplu `k = 1`, poate duce mai usor la:",
    "options": [
      [
        "A",
        "Sensibilitate mare la zgomot"
      ],
      [
        "B",
        "Ignorarea completa a datelor de antrenare"
      ],
      [
        "C",
        "Transformarea problemei in Minimax"
      ],
      [
        "D",
        "Eliminarea distantei dintre exemple"
      ]
    ],
    "answer": "A",
    "correctText": "Sensibilitate mare la zgomot",
    "explanation": "Varianta **A** este corecta. Cu `k = 1`, clasificarea depinde de cel mai apropiat exemplu. Daca acel exemplu este zgomotos sau etichetat gresit, predictia poate fi gresita.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: KNN, alegerea lui `k`.",
      "Raspunsul corect este A: Sensibilitate mare la zgomot."
    ],
    "keyRule": "Concept verificat: KNN, alegerea lui `k`.",
    "wrong": {
      "B": "KNN foloseste direct datele de antrenare.",
      "C": "este fara legatura cu KNN.",
      "D": "KNN se bazeaza pe distante."
    }
  },
  {
    "id": "ia-41",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "KNN, alegerea hiperparametrului `k`",
    "difficulty": "mediu",
    "prompt": "In KNN, alegerea unui `k` foarte mare poate duce la:",
    "options": [
      [
        "A",
        "O decizie prea influentata de structura globala, pierzand detalii locale"
      ],
      [
        "B",
        "Imposibilitatea calculului oricarei distante"
      ],
      [
        "C",
        "Transformarea modelului intr-un perceptron"
      ],
      [
        "D",
        "Folosirea functiei A*"
      ]
    ],
    "answer": "A",
    "correctText": "O decizie prea influentata de structura globala, pierzand detalii locale",
    "explanation": "Varianta **A** este corecta. Un `k` foarte mare poate face modelul prea general, deoarece ia in calcul prea multi vecini, inclusiv exemple indepartate.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: KNN, alegerea hiperparametrului `k`.",
      "Raspunsul corect este A: O decizie prea influentata de structura globala, pierzand detalii locale."
    ],
    "keyRule": "Concept verificat: KNN, alegerea hiperparametrului `k`.",
    "wrong": {
      "B": "distantele se pot calcula in continuare.",
      "C": "KNN nu devine perceptron.",
      "D": "A* nu are legatura cu KNN."
    }
  },
  {
    "id": "ia-42",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "KNN, distanta euclidiana",
    "difficulty": "usor",
    "prompt": "Pentru doua puncte in plan, `P(1, 2)` si `Q(4, 6)`, distanta euclidiana este:",
    "options": [
      [
        "A",
        "3"
      ],
      [
        "B",
        "4"
      ],
      [
        "C",
        "5"
      ],
      [
        "D",
        "7"
      ]
    ],
    "answer": "C",
    "correctText": "5",
    "explanation": "Varianta **C** este corecta. Distanta euclidiana se calculeaza astfel:\n\n```text\nd(P, Q) = sqrt((4 - 1)^2 + (6 - 2)^2)\nd(P, Q) = sqrt(3^2 + 4^2)\nd(P, Q) = sqrt(9 + 16)\nd(P, Q) = sqrt(25) = 5\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: KNN, distanta euclidiana.",
      "Raspunsul corect este C: 5."
    ],
    "keyRule": "Concept verificat: KNN, distanta euclidiana.",
    "wrong": {
      "A": "reprezinta diferenta pe prima coordonata.",
      "B": "reprezinta diferenta pe a doua coordonata.",
      "D": "este suma diferentelor absolute, nu distanta euclidiana."
    }
  },
  {
    "id": "ia-43",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Masuri de performanta",
    "difficulty": "mediu",
    "prompt": "Pentru clasificare binara, precizia, precision, se calculeaza ca:",
    "options": [
      [
        "A",
        "`TP / (TP + FP)`"
      ],
      [
        "B",
        "`TP / (TP + FN)`"
      ],
      [
        "C",
        "`(TP + TN) / total`"
      ],
      [
        "D",
        "`TN / (TN + FP)`"
      ]
    ],
    "answer": "A",
    "correctText": "`TP / (TP + FP)`",
    "explanation": "Varianta **A** este corecta. Precizia arata dintre exemplele prezise ca pozitive cate sunt cu adevarat pozitive.\n\nFormula este:\n\n```text\nPrecision = TP / (TP + FP)\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Masuri de performanta.",
      "Raspunsul corect este A: `TP / (TP + FP)`."
    ],
    "keyRule": "Concept verificat: Masuri de performanta.",
    "wrong": {
      "B": "este formula pentru recall.",
      "C": "este formula pentru acuratete.",
      "D": "este specificitatea."
    }
  },
  {
    "id": "ia-44",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Masuri de performanta",
    "difficulty": "mediu",
    "prompt": "Pentru clasificare binara, recall-ul se calculeaza ca:",
    "options": [
      [
        "A",
        "`TP / (TP + FP)`"
      ],
      [
        "B",
        "`TP / (TP + FN)`"
      ],
      [
        "C",
        "`FP / (FP + TN)`"
      ],
      [
        "D",
        "`TN / total`"
      ]
    ],
    "answer": "B",
    "correctText": "`TP / (TP + FN)`",
    "explanation": "Varianta **B** este corecta. Recall-ul arata dintre toate exemplele pozitive reale cate au fost gasite corect de model.\n\nFormula este:\n\n```text\nRecall = TP / (TP + FN)\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Masuri de performanta.",
      "Raspunsul corect este B: `TP / (TP + FN)`."
    ],
    "keyRule": "Concept verificat: Masuri de performanta.",
    "wrong": {
      "A": "este precizia.",
      "C": "este rata de fals pozitiv.",
      "D": "nu reprezinta recall."
    }
  },
  {
    "id": "ia-45",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Precision",
    "difficulty": "mediu",
    "prompt": "Se considera:\n\n```text\nTP = 30\nFP = 10\nFN = 15\nTN = 45\n```\n\nCare este precizia?",
    "options": [
      [
        "A",
        "0.50"
      ],
      [
        "B",
        "0.60"
      ],
      [
        "C",
        "0.75"
      ],
      [
        "D",
        "0.90"
      ]
    ],
    "answer": "C",
    "correctText": "0.75",
    "explanation": "Varianta **C** este corecta. Precizia este:\n\n```text\nPrecision = TP / (TP + FP)\nPrecision = 30 / (30 + 10)\nPrecision = 30 / 40 = 0.75\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Precision.",
      "Raspunsul corect este C: 0.75."
    ],
    "keyRule": "Concept verificat: Precision.",
    "wrong": {
      "A": "nu respecta formula.",
      "B": "ar putea aparea prin impartirea lui `TP` la `TP + FN`, dar aceea este recall-ul.",
      "D": "este prea mare pentru valorile date."
    }
  },
  {
    "id": "ia-46",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Recall",
    "difficulty": "mediu",
    "prompt": "Se considera:\n\n```text\nTP = 30\nFP = 10\nFN = 15\nTN = 45\n```\n\nCare este recall-ul?",
    "options": [
      [
        "A",
        "0.50"
      ],
      [
        "B",
        "0.666..."
      ],
      [
        "C",
        "0.75"
      ],
      [
        "D",
        "0.90"
      ]
    ],
    "answer": "B",
    "correctText": "0.666...",
    "explanation": "Varianta **B** este corecta. Recall-ul este:\n\n```text\nRecall = TP / (TP + FN)\nRecall = 30 / (30 + 15)\nRecall = 30 / 45 = 0.666...\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Recall.",
      "Raspunsul corect este B: 0.666...."
    ],
    "keyRule": "Concept verificat: Recall.",
    "wrong": {
      "A": "nu corespunde formulei.",
      "C": "este precizia pentru valorile date.",
      "D": "este prea mare pentru raportul calculat."
    }
  },
  {
    "id": "ia-47",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Perceptron, XOR",
    "difficulty": "mediu",
    "prompt": "Problema XOR nu poate fi rezolvata de un perceptron simplu deoarece:",
    "options": [
      [
        "A",
        "Clasele nu sunt liniar separabile"
      ],
      [
        "B",
        "Are prea putine exemple pentru a fi reprezentata"
      ],
      [
        "C",
        "Nu are iesiri binare"
      ],
      [
        "D",
        "Nu poate fi scrisa sub forma de tabel"
      ]
    ],
    "answer": "A",
    "correctText": "Clasele nu sunt liniar separabile",
    "explanation": "Varianta **A** este corecta. XOR este exemplul clasic de problema neliniar separabila. Un perceptron simplu construieste o frontiera de decizie liniara, deci nu poate separa corect clasele XOR.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Perceptron, XOR.",
      "Raspunsul corect este A: Clasele nu sunt liniar separabile."
    ],
    "keyRule": "Concept verificat: Perceptron, XOR.",
    "wrong": {
      "B": "problema XOR are suficiente exemple pentru a demonstra limita perceptronului.",
      "C": "XOR are iesiri binare.",
      "D": "XOR se reprezinta foarte simplu printr-un tabel de adevar."
    }
  },
  {
    "id": "ia-48",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "XOR, retele neuronale",
    "difficulty": "mediu",
    "prompt": "O solutie pentru problema XOR in retele neuronale este:",
    "options": [
      [
        "A",
        "Folosirea unei retele cu cel putin un strat ascuns si functie de activare neliniara"
      ],
      [
        "B",
        "Folosirea unui singur perceptron fara activare"
      ],
      [
        "C",
        "Sortarea exemplelor dupa eticheta"
      ],
      [
        "D",
        "Aplicarea algoritmului BFS"
      ]
    ],
    "answer": "A",
    "correctText": "Folosirea unei retele cu cel putin un strat ascuns si functie de activare neliniara",
    "explanation": "Varianta **A** este corecta. Problema XOR poate fi rezolvata cu o retea neuronala care are cel putin un strat ascuns si functii de activare neliniare. Acestea permit construirea unor frontiere de decizie neliniare.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: XOR, retele neuronale.",
      "Raspunsul corect este A: Folosirea unei retele cu cel putin un strat ascuns si functie de activare neliniara."
    ],
    "keyRule": "Concept verificat: XOR, retele neuronale.",
    "wrong": {
      "B": "un singur perceptron simplu nu poate rezolva XOR.",
      "C": "nu rezolva problema clasificarii.",
      "D": "este algoritm de cautare in grafuri, nu metoda de clasificare pentru XOR."
    }
  },
  {
    "id": "ia-49",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Functii de activare",
    "difficulty": "usor",
    "prompt": "Functia sigmoid are valori in intervalul:",
    "options": [
      [
        "A",
        "`(-∞, +∞)`"
      ],
      [
        "B",
        "`[0, +∞)`"
      ],
      [
        "C",
        "`(0, 1)`"
      ],
      [
        "D",
        "`{-1, 1}`"
      ]
    ],
    "answer": "C",
    "correctText": "`(0, 1)`",
    "explanation": "Varianta **C** este corecta. Functia sigmoid este:\n\n```text\nsigma(x) = 1 / (1 + e^(-x))\n```\n\nEa produce valori intre 0 si 1, fara a atinge exact aceste limite pentru valori finite ale lui `x`.",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Functii de activare.",
      "Raspunsul corect este C: `(0, 1)`."
    ],
    "keyRule": "Concept verificat: Functii de activare.",
    "wrong": {
      "A": "descrie domeniul de intrare posibil, nu valorile de iesire.",
      "B": "este prea larg; sigmoidul nu depaseste 1.",
      "D": "descrie mai degraba o functie prag bipolara, nu sigmoid."
    }
  },
  {
    "id": "ia-50",
    "source": "curated",
    "discipline": "IA",
    "topic": "IA",
    "concept": "Sigmoid, derivata, backpropagation",
    "difficulty": "mediu",
    "prompt": "Daca iesirea sigmoidului este `0.8`, derivata locala a sigmoidului este:",
    "options": [
      [
        "A",
        "0.08"
      ],
      [
        "B",
        "0.16"
      ],
      [
        "C",
        "0.20"
      ],
      [
        "D",
        "0.80"
      ]
    ],
    "answer": "B",
    "correctText": "0.16",
    "explanation": "Varianta **B** este corecta. Derivata sigmoidului se calculeaza cu formula:\n\n```text\nsigma'(x) = sigma(x) * (1 - sigma(x))\n```\n\nDaca `sigma(x) = 0.8`, atunci:\n\n```text\nsigma'(x) = 0.8 * (1 - 0.8)\nsigma'(x) = 0.8 * 0.2\nsigma'(x) = 0.16\n```",
    "steps": [
      "Categoria: IA.",
      "Concept verificat: Sigmoid, derivata, backpropagation.",
      "Raspunsul corect este B: 0.16."
    ],
    "keyRule": "Concept verificat: Sigmoid, derivata, backpropagation.",
    "wrong": {
      "A": "ar rezulta dintr-un calcul gresit.",
      "C": "este doar `1 - 0.8`, nu derivata.",
      "D": "este valoarea sigmoidului, nu derivata."
    }
  },
  {
    "id": "so-1",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Procese",
    "difficulty": "usor",
    "prompt": "Ce este un proces intr-un sistem de operare?",
    "options": [
      [
        "A",
        "Un program aflat in executie"
      ],
      [
        "B",
        "Un fisier text salvat pe disc"
      ],
      [
        "C",
        "O comanda SQL"
      ],
      [
        "D",
        "O variabila globala dintr-un program"
      ]
    ],
    "answer": "A",
    "correctText": "Un program aflat in executie",
    "explanation": "Varianta **A** este corecta. Un proces este o instanta a unui program aflat in executie. El are propriul spatiu de adrese, stare, registri, stiva, heap si resurse asociate.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Procese.",
      "Raspunsul corect este A: Un program aflat in executie."
    ],
    "keyRule": "Concept verificat: Procese.",
    "wrong": {
      "B": "un fisier text nu este un proces.",
      "C": "tine de baze de date, nu de sisteme de operare.",
      "D": "este doar o componenta posibila a unui program, nu un proces."
    }
  },
  {
    "id": "so-2",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Thread-uri",
    "difficulty": "usor",
    "prompt": "Ce este un thread?",
    "options": [
      [
        "A",
        "O unitate de executie in interiorul unui proces"
      ],
      [
        "B",
        "Un fisier executabil aflat pe disc"
      ],
      [
        "C",
        "O tabela dintr-o baza de date"
      ],
      [
        "D",
        "Un algoritm de sortare"
      ]
    ],
    "answer": "A",
    "correctText": "O unitate de executie in interiorul unui proces",
    "explanation": "Varianta **A** este corecta. Un thread este o unitate de executie mai usoara decat procesul. Mai multe thread-uri pot exista in acelasi proces si pot partaja acelasi spatiu de adrese.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Thread-uri.",
      "Raspunsul corect este A: O unitate de executie in interiorul unui proces."
    ],
    "keyRule": "Concept verificat: Thread-uri.",
    "wrong": {
      "B": "un thread nu este un fisier.",
      "C": "tine de baze de date.",
      "D": "tine de algoritmi, nu de sistemul de operare."
    }
  },
  {
    "id": "so-3",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Procese vs thread-uri",
    "difficulty": "mediu",
    "prompt": "Care este diferenta principala dintre proces si thread?",
    "options": [
      [
        "A",
        "Procesele partajeaza obligatoriu aceeasi stiva, thread-urile nu"
      ],
      [
        "B",
        "Procesele au de obicei spatii de adrese separate, thread-urile aceluiasi proces partajeaza spatiul de adrese"
      ],
      [
        "C",
        "Thread-urile nu pot rula niciodata in paralel"
      ],
      [
        "D",
        "Procesele nu au stare"
      ]
    ],
    "answer": "B",
    "correctText": "Procesele au de obicei spatii de adrese separate, thread-urile aceluiasi proces partajeaza spatiul de adrese",
    "explanation": "Varianta **B** este corecta. Procesele sunt izolate intre ele prin spatii de adrese separate. Thread-urile aceluiasi proces partajeaza memoria procesului, dar au de obicei propriile stive si contexte de executie.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Procese vs thread-uri.",
      "Raspunsul corect este B: Procesele au de obicei spatii de adrese separate, thread-urile aceluiasi proces partajeaza spatiul de adrese."
    ],
    "keyRule": "Concept verificat: Procese vs thread-uri.",
    "wrong": {
      "A": "inverseaza ideea corecta.",
      "C": "thread-urile pot rula concurent sau paralel.",
      "D": "procesele au stari precum ready, running, blocked."
    }
  },
  {
    "id": "so-4",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Procese, `fork()`",
    "difficulty": "usor",
    "prompt": "Care este rolul apelului sistem `fork()` in Unix/Linux?",
    "options": [
      [
        "A",
        "Creeaza un proces copil aproape identic cu procesul parinte"
      ],
      [
        "B",
        "Sterge procesul curent"
      ],
      [
        "C",
        "Creeaza automat un fisier pe disc"
      ],
      [
        "D",
        "Opreste planificatorul de procese"
      ]
    ],
    "answer": "A",
    "correctText": "Creeaza un proces copil aproape identic cu procesul parinte",
    "explanation": "Varianta **A** este corecta. `fork()` creeaza un proces copil care este o copie a procesului parinte. Dupa apel, exista doua procese care continua executia: parintele si copilul.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Procese, `fork()`.",
      "Raspunsul corect este A: Creeaza un proces copil aproape identic cu procesul parinte."
    ],
    "keyRule": "Concept verificat: Procese, `fork()`.",
    "wrong": {
      "B": "`fork()` nu sterge procesul.",
      "C": "nu creeaza automat fisiere.",
      "D": "planificatorul nu este oprit."
    }
  },
  {
    "id": "so-5",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "`fork()`",
    "difficulty": "usor",
    "prompt": "Ce returneaza `fork()` in procesul copil?",
    "options": [
      [
        "A",
        "Un numar pozitiv"
      ],
      [
        "B",
        "0"
      ],
      [
        "C",
        "-1 intotdeauna"
      ],
      [
        "D",
        "Adresa procesului parinte"
      ]
    ],
    "answer": "B",
    "correctText": "0",
    "explanation": "Varianta **B** este corecta. In procesul copil, `fork()` returneaza `0`. In procesul parinte, `fork()` returneaza PID-ul copilului, iar in caz de eroare returneaza `-1`.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: `fork()`.",
      "Raspunsul corect este B: 0."
    ],
    "keyRule": "Concept verificat: `fork()`.",
    "wrong": {
      "A": "descrie valoarea returnata in parinte.",
      "C": "apare doar in caz de eroare.",
      "D": "`fork()` nu returneaza adresa parintelui."
    }
  },
  {
    "id": "so-6",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "`fork()`",
    "difficulty": "usor",
    "prompt": "Ce returneaza `fork()` in procesul parinte, daca apelul reuseste?",
    "options": [
      [
        "A",
        "0"
      ],
      [
        "B",
        "PID-ul procesului copil"
      ],
      [
        "C",
        "Mereu -1"
      ],
      [
        "D",
        "Numarul total de procese din sistem"
      ]
    ],
    "answer": "B",
    "correctText": "PID-ul procesului copil",
    "explanation": "Varianta **B** este corecta. In parinte, `fork()` returneaza identificatorul procesului copil, adica PID-ul acestuia.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: `fork()`.",
      "Raspunsul corect este B: PID-ul procesului copil."
    ],
    "keyRule": "Concept verificat: `fork()`.",
    "wrong": {
      "A": "este valoarea returnata in copil.",
      "C": "indica eroare, nu succes.",
      "D": "nu este returnat de `fork()`."
    }
  },
  {
    "id": "so-7",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Procese, `exec()`",
    "difficulty": "mediu",
    "prompt": "Ce face apelul `exec()` intr-un proces Unix/Linux?",
    "options": [
      [
        "A",
        "Inlocuieste imaginea procesului curent cu un alt program"
      ],
      [
        "B",
        "Creeaza obligatoriu un proces copil"
      ],
      [
        "C",
        "Dubleaza stiva procesului curent"
      ],
      [
        "D",
        "Blocheaza toate semafoarele"
      ]
    ],
    "answer": "A",
    "correctText": "Inlocuieste imaginea procesului curent cu un alt program",
    "explanation": "Varianta **A** este corecta. Familia de apeluri `exec()` inlocuieste codul si datele procesului curent cu un program nou. Procesul ramane acelasi ca PID, dar executa alt program.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Procese, `exec()`.",
      "Raspunsul corect este A: Inlocuieste imaginea procesului curent cu un alt program."
    ],
    "keyRule": "Concept verificat: Procese, `exec()`.",
    "wrong": {
      "B": "`exec()` nu creeaza proces copil; de obicei se foloseste impreuna cu `fork()`.",
      "C": "nu dubleaza stiva.",
      "D": "nu are legatura cu `exec()`."
    }
  },
  {
    "id": "so-8",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Procese, `wait()`",
    "difficulty": "usor",
    "prompt": "Ce face apelul `wait()` in procesul parinte?",
    "options": [
      [
        "A",
        "Asteapta terminarea unui proces copil"
      ],
      [
        "B",
        "Creeaza un copil nou"
      ],
      [
        "C",
        "Inlocuieste procesul curent cu alt program"
      ],
      [
        "D",
        "Sterge toate fisierele temporare"
      ]
    ],
    "answer": "A",
    "correctText": "Asteapta terminarea unui proces copil",
    "explanation": "Varianta **A** este corecta. `wait()` permite procesului parinte sa astepte terminarea unui proces copil si sa preia codul lui de terminare.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Procese, `wait()`.",
      "Raspunsul corect este A: Asteapta terminarea unui proces copil."
    ],
    "keyRule": "Concept verificat: Procese, `wait()`.",
    "wrong": {
      "B": "descrie `fork()`.",
      "C": "descrie `exec()`.",
      "D": "nu este rolul lui `wait()`."
    }
  },
  {
    "id": "so-9",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Procese, zombie",
    "difficulty": "mediu",
    "prompt": "Ce este un proces zombie?",
    "options": [
      [
        "A",
        "Un proces terminat, dar al carui cod de terminare nu a fost inca preluat de parinte"
      ],
      [
        "B",
        "Un proces care nu a fost niciodata creat"
      ],
      [
        "C",
        "Un proces care ruleaza doar in memoria cache"
      ],
      [
        "D",
        "Un thread care nu are stiva"
      ]
    ],
    "answer": "A",
    "correctText": "Un proces terminat, dar al carui cod de terminare nu a fost inca preluat de parinte",
    "explanation": "Varianta **A** este corecta. Un proces zombie este un proces copil care s-a terminat, dar parintele nu a apelat inca `wait()` pentru a-i prelua statusul de terminare.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Procese, zombie.",
      "Raspunsul corect este A: Un proces terminat, dar al carui cod de terminare nu a fost inca preluat de parinte."
    ],
    "keyRule": "Concept verificat: Procese, zombie.",
    "wrong": {
      "B": "procesul zombie a existat si s-a terminat.",
      "C": "nu descrie un concept real de proces zombie.",
      "D": "zombie se refera la procese, nu la thread-uri fara stiva."
    }
  },
  {
    "id": "so-10",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Sincronizare, semafoare",
    "difficulty": "usor",
    "prompt": "Ce este un semafor in sistemele de operare?",
    "options": [
      [
        "A",
        "Un mecanism de sincronizare folosit pentru controlul accesului la resurse partajate"
      ],
      [
        "B",
        "Un algoritm de sortare"
      ],
      [
        "C",
        "Un tip de memorie secundara"
      ],
      [
        "D",
        "O instructiune SQL pentru grupare"
      ]
    ],
    "answer": "A",
    "correctText": "Un mecanism de sincronizare folosit pentru controlul accesului la resurse partajate",
    "explanation": "Varianta **A** este corecta. Un semafor este un mecanism de sincronizare folosit pentru a controla accesul proceselor sau thread-urilor la resurse comune.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Sincronizare, semafoare.",
      "Raspunsul corect este A: Un mecanism de sincronizare folosit pentru controlul accesului la resurse partajate."
    ],
    "keyRule": "Concept verificat: Sincronizare, semafoare.",
    "wrong": {
      "B": "tine de algoritmi, nu de sincronizare.",
      "C": "semaforul nu este un tip de memorie.",
      "D": "tine de baze de date."
    }
  },
  {
    "id": "so-11",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Mutex, sectiune critica",
    "difficulty": "usor",
    "prompt": "Care este rolul unui mutex?",
    "options": [
      [
        "A",
        "Asigura excluderea mutuala la accesarea unei sectiuni critice"
      ],
      [
        "B",
        "Sorteaza procesele dupa PID"
      ],
      [
        "C",
        "Creeaza automat memorie virtuala"
      ],
      [
        "D",
        "Dubleaza numarul de thread-uri"
      ]
    ],
    "answer": "A",
    "correctText": "Asigura excluderea mutuala la accesarea unei sectiuni critice",
    "explanation": "Varianta **A** este corecta. Un mutex este folosit pentru a permite unui singur thread sau proces sa intre intr-o sectiune critica la un moment dat.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Mutex, sectiune critica.",
      "Raspunsul corect este A: Asigura excluderea mutuala la accesarea unei sectiuni critice."
    ],
    "keyRule": "Concept verificat: Mutex, sectiune critica.",
    "wrong": {
      "B": "nu are legatura cu mutexul.",
      "C": "tine de gestiunea memoriei.",
      "D": "mutexul nu creeaza thread-uri."
    }
  },
  {
    "id": "so-12",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Sectiune critica",
    "difficulty": "usor",
    "prompt": "Ce este o sectiune critica?",
    "options": [
      [
        "A",
        "O portiune de cod care acceseaza resurse partajate si trebuie protejata impotriva accesului simultan necontrolat"
      ],
      [
        "B",
        "O functie care nu poate fi compilata"
      ],
      [
        "C",
        "O zona de disc defecta"
      ],
      [
        "D",
        "O comanda de stergere a proceselor"
      ]
    ],
    "answer": "A",
    "correctText": "O portiune de cod care acceseaza resurse partajate si trebuie protejata impotriva accesului simultan necontrolat",
    "explanation": "Varianta **A** este corecta. Sectiunea critica este partea din program unde se acceseaza resurse comune, precum variabile partajate, fisiere sau structuri de date comune.\n\nDaca mai multe procese/thread-uri intra simultan in sectiunea critica fara sincronizare, pot aparea conditii de cursa.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Sectiune critica.",
      "Raspunsul corect este A: O portiune de cod care acceseaza resurse partajate si trebuie protejata impotriva accesului simultan necontrolat."
    ],
    "keyRule": "Concept verificat: Sectiune critica.",
    "wrong": {
      "B": "nu defineste sectiunea critica.",
      "C": "tine de hardware/stocare, nu de sincronizare.",
      "D": "nu are legatura cu conceptul."
    }
  },
  {
    "id": "so-13",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Sincronizare, race condition",
    "difficulty": "mediu",
    "prompt": "Ce este o conditie de cursa, race condition?",
    "options": [
      [
        "A",
        "O situatie in care rezultatul depinde de ordinea imprevizibila a executiei proceselor/thread-urilor"
      ],
      [
        "B",
        "O metoda de planificare Round-Robin"
      ],
      [
        "C",
        "O eroare care apare doar la compilare"
      ],
      [
        "D",
        "O tehnica de alocare contigua a memoriei"
      ]
    ],
    "answer": "A",
    "correctText": "O situatie in care rezultatul depinde de ordinea imprevizibila a executiei proceselor/thread-urilor",
    "explanation": "Varianta **A** este corecta. O conditie de cursa apare atunci cand mai multe procese sau thread-uri acceseaza date comune, iar rezultatul depinde de ordinea exacta in care se executa operatiile.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Sincronizare, race condition.",
      "Raspunsul corect este A: O situatie in care rezultatul depinde de ordinea imprevizibila a executiei proceselor/thread-urilor."
    ],
    "keyRule": "Concept verificat: Sincronizare, race condition.",
    "wrong": {
      "B": "este un algoritm de planificare, nu o conditie de cursa.",
      "C": "race condition apare la executie.",
      "D": "tine de gestiunea memoriei."
    }
  },
  {
    "id": "so-14",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Comunicare intre procese",
    "difficulty": "usor",
    "prompt": "Ce este comunicarea inter-proces, IPC?",
    "options": [
      [
        "A",
        "Mecanisme prin care procesele pot schimba date sau semnale intre ele"
      ],
      [
        "B",
        "O metoda de normalizare a bazelor de date"
      ],
      [
        "C",
        "O functie de activare din retele neuronale"
      ],
      [
        "D",
        "O structura de date de tip heap"
      ]
    ],
    "answer": "A",
    "correctText": "Mecanisme prin care procesele pot schimba date sau semnale intre ele",
    "explanation": "Varianta **A** este corecta. IPC inseamna Inter-Process Communication si include mecanisme precum pipe-uri, cozi de mesaje, memorie partajata, socket-uri si semnale.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Comunicare intre procese.",
      "Raspunsul corect este A: Mecanisme prin care procesele pot schimba date sau semnale intre ele."
    ],
    "keyRule": "Concept verificat: Comunicare intre procese.",
    "wrong": {
      "B": "tine de baze de date.",
      "C": "tine de inteligenta artificiala.",
      "D": "tine de structuri de date."
    }
  },
  {
    "id": "so-15",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "IPC, pipe",
    "difficulty": "usor",
    "prompt": "Care dintre urmatoarele este un mecanism de comunicare intre procese?",
    "options": [
      [
        "A",
        "Pipe"
      ],
      [
        "B",
        "QuickSort"
      ],
      [
        "C",
        "Constructor de copiere"
      ],
      [
        "D",
        "GROUP BY"
      ]
    ],
    "answer": "A",
    "correctText": "Pipe",
    "explanation": "Varianta **A** este corecta. Un pipe permite transmiterea unui flux de date intre procese, de obicei de la un proces producator catre un proces consumator.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: IPC, pipe.",
      "Raspunsul corect este A: Pipe."
    ],
    "keyRule": "Concept verificat: IPC, pipe.",
    "wrong": {
      "B": "este algoritm de sortare.",
      "C": "tine de POO.",
      "D": "tine de SQL."
    }
  },
  {
    "id": "so-16",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "IPC, memorie partajata",
    "difficulty": "mediu",
    "prompt": "Ce este memoria partajata?",
    "options": [
      [
        "A",
        "O zona de memorie accesibila de mai multe procese pentru schimb rapid de date"
      ],
      [
        "B",
        "O zona privata accesibila doar kernelului si niciodata proceselor"
      ],
      [
        "C",
        "Un algoritm de planificare"
      ],
      [
        "D",
        "O tehnica de sortare a paginilor dupa nume"
      ]
    ],
    "answer": "A",
    "correctText": "O zona de memorie accesibila de mai multe procese pentru schimb rapid de date",
    "explanation": "Varianta **A** este corecta. Memoria partajata permite mai multor procese sa acceseze aceeasi zona de memorie. Este rapida, dar necesita sincronizare pentru a evita conditii de cursa.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: IPC, memorie partajata.",
      "Raspunsul corect este A: O zona de memorie accesibila de mai multe procese pentru schimb rapid de date."
    ],
    "keyRule": "Concept verificat: IPC, memorie partajata.",
    "wrong": {
      "B": "memoria partajata este tocmai accesibila proceselor implicate.",
      "C": "tine de scheduling.",
      "D": "nu are legatura cu memoria partajata."
    }
  },
  {
    "id": "so-17",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Planificarea proceselor",
    "difficulty": "usor",
    "prompt": "Ce este planificarea proceselor?",
    "options": [
      [
        "A",
        "Alegerea procesului care va primi procesorul la un moment dat"
      ],
      [
        "B",
        "Stergerea tuturor proceselor inactive"
      ],
      [
        "C",
        "Transformarea proceselor in fisiere text"
      ],
      [
        "D",
        "Alocarea cheilor primare in baze de date"
      ]
    ],
    "answer": "A",
    "correctText": "Alegerea procesului care va primi procesorul la un moment dat",
    "explanation": "Varianta **A** este corecta. Planificatorul decide ce proces sau thread va rula pe procesor, in functie de algoritmul de planificare folosit.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Planificarea proceselor.",
      "Raspunsul corect este A: Alegerea procesului care va primi procesorul la un moment dat."
    ],
    "keyRule": "Concept verificat: Planificarea proceselor.",
    "wrong": {
      "B": "planificarea nu inseamna stergere.",
      "C": "nu are sens in contextul proceselor.",
      "D": "tine de baze de date."
    }
  },
  {
    "id": "so-18",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Scheduling, FCFS",
    "difficulty": "usor",
    "prompt": "In algoritmul FCFS, First Come First Served, procesele sunt executate:",
    "options": [
      [
        "A",
        "In ordinea sosirii"
      ],
      [
        "B",
        "In ordinea descrescatoare a prioritatii dinamice"
      ],
      [
        "C",
        "In functie de cea mai mica durata ramasa"
      ],
      [
        "D",
        "In functie de numarul de pagini din memorie"
      ]
    ],
    "answer": "A",
    "correctText": "In ordinea sosirii",
    "explanation": "Varianta **A** este corecta. FCFS executa procesele in ordinea in care ajung in coada de asteptare.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Scheduling, FCFS.",
      "Raspunsul corect este A: In ordinea sosirii."
    ],
    "keyRule": "Concept verificat: Scheduling, FCFS.",
    "wrong": {
      "B": "descrie planificarea pe prioritati.",
      "C": "descrie strategii de tip Shortest Remaining Time.",
      "D": "tine de memorie, nu de ordinea FCFS."
    }
  },
  {
    "id": "so-19",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "FCFS, efect de convoi",
    "difficulty": "mediu",
    "prompt": "Care este un dezavantaj al algoritmului FCFS?",
    "options": [
      [
        "A",
        "Poate produce efectul de convoi, cand procese scurte asteapta dupa un proces lung"
      ],
      [
        "B",
        "Nu poate executa niciun proces"
      ],
      [
        "C",
        "Necesita obligatoriu euristica A*"
      ],
      [
        "D",
        "Nu permite folosirea memoriei virtuale"
      ]
    ],
    "answer": "A",
    "correctText": "Poate produce efectul de convoi, cand procese scurte asteapta dupa un proces lung",
    "explanation": "Varianta **A** este corecta. In FCFS, daca un proces lung ajunge primul, procesele scurte pot astepta mult timp, ceea ce se numeste efect de convoi.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: FCFS, efect de convoi.",
      "Raspunsul corect este A: Poate produce efectul de convoi, cand procese scurte asteapta dupa un proces lung."
    ],
    "keyRule": "Concept verificat: FCFS, efect de convoi.",
    "wrong": {
      "B": "este evident gresita; FCFS executa procese.",
      "C": "tine de inteligenta artificiala.",
      "D": "memoria virtuala nu depinde direct de FCFS."
    }
  },
  {
    "id": "so-20",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Round-Robin",
    "difficulty": "usor",
    "prompt": "In algoritmul Round-Robin, fiecare proces primeste:",
    "options": [
      [
        "A",
        "Un interval de timp numit cuantum"
      ],
      [
        "B",
        "Toata memoria fizica disponibila"
      ],
      [
        "C",
        "Un fisier nou pe disc"
      ],
      [
        "D",
        "O cheie primara unica"
      ]
    ],
    "answer": "A",
    "correctText": "Un interval de timp numit cuantum",
    "explanation": "Varianta **A** este corecta. Round-Robin imparte timpul procesorului in cuante. Fiecare proces primeste procesorul pentru cel mult un cuantum, apoi, daca nu s-a terminat, este pus inapoi in coada.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Round-Robin.",
      "Raspunsul corect este A: Un interval de timp numit cuantum."
    ],
    "keyRule": "Concept verificat: Round-Robin.",
    "wrong": {
      "B": "nu are legatura cu Round-Robin.",
      "C": "scheduling-ul nu creeaza fisiere.",
      "D": "tine de baze de date."
    }
  },
  {
    "id": "so-21",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Scheduling, Round-Robin",
    "difficulty": "mediu",
    "prompt": "Care este avantajul principal al algoritmului Round-Robin?",
    "options": [
      [
        "A",
        "Ofera timp de raspuns bun pentru sisteme interactive"
      ],
      [
        "B",
        "Executa intotdeauna procesele in ordinea duratei minime"
      ],
      [
        "C",
        "Elimina complet schimbarea de context"
      ],
      [
        "D",
        "Nu foloseste coada de procese ready"
      ]
    ],
    "answer": "A",
    "correctText": "Ofera timp de raspuns bun pentru sisteme interactive",
    "explanation": "Varianta **A** este corecta. Round-Robin este potrivit pentru sisteme interactive deoarece fiecare proces primeste periodic procesorul, evitand monopolizarea CPU de catre un singur proces.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Scheduling, Round-Robin.",
      "Raspunsul corect este A: Ofera timp de raspuns bun pentru sisteme interactive."
    ],
    "keyRule": "Concept verificat: Scheduling, Round-Robin.",
    "wrong": {
      "B": "descrie SJF/SRTF, nu Round-Robin.",
      "C": "Round-Robin implica schimbari de context.",
      "D": "foloseste de obicei o coada ready."
    }
  },
  {
    "id": "so-22",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Round-Robin, cuantum",
    "difficulty": "mediu",
    "prompt": "Daca in Round-Robin cuantumul este foarte mic, ce efect negativ poate aparea?",
    "options": [
      [
        "A",
        "Cresterea supraincarcarii datorate schimbarilor de context"
      ],
      [
        "B",
        "Disparitia tuturor proceselor blocked"
      ],
      [
        "C",
        "Eliminarea completa a timpului de asteptare"
      ],
      [
        "D",
        "Transformarea algoritmului in FCFS fara preemptie"
      ]
    ],
    "answer": "A",
    "correctText": "Cresterea supraincarcarii datorate schimbarilor de context",
    "explanation": "Varianta **A** este corecta. Un cuantum foarte mic duce la multe schimbari de context. Acestea au cost administrativ, deci prea multe pot reduce eficienta sistemului.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Round-Robin, cuantum.",
      "Raspunsul corect este A: Cresterea supraincarcarii datorate schimbarilor de context."
    ],
    "keyRule": "Concept verificat: Round-Robin, cuantum.",
    "wrong": {
      "B": "procesele pot intra in continuare in starea blocked.",
      "C": "timpul de asteptare nu dispare.",
      "D": "este mai apropiat de cazul unui cuantum foarte mare, nu foarte mic."
    }
  },
  {
    "id": "so-23",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Round-Robin, cuantum mare",
    "difficulty": "mediu",
    "prompt": "Daca in Round-Robin cuantumul este foarte mare, algoritmul se apropie ca comportament de:",
    "options": [
      [
        "A",
        "FCFS"
      ],
      [
        "B",
        "KNN"
      ],
      [
        "C",
        "Alpha-Beta"
      ],
      [
        "D",
        "Paging"
      ]
    ],
    "answer": "A",
    "correctText": "FCFS",
    "explanation": "Varianta **A** este corecta. Daca un proces primeste un cuantum foarte mare, este posibil sa se termine inainte de a fi intrerupt. Astfel, algoritmul ajunge sa semene cu FCFS, unde procesele ruleaza mai mult in ordinea sosirii.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Round-Robin, cuantum mare.",
      "Raspunsul corect este A: FCFS."
    ],
    "keyRule": "Concept verificat: Round-Robin, cuantum mare.",
    "wrong": {
      "B": "tine de invatare automata.",
      "C": "tine de jocuri.",
      "D": "tine de gestiunea memoriei, nu scheduling."
    }
  },
  {
    "id": "so-24",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Scheduling, FCFS",
    "difficulty": "mediu",
    "prompt": "Se considera trei procese care sosesc toate la momentul 0:\n\n```text id=\"xq54nt\"\nP1: durata CPU = 4\nP2: durata CPU = 3\nP3: durata CPU = 2\n```\n\nSe foloseste FCFS in ordinea P1, P2, P3. Care este timpul de finalizare al lui P2?",
    "options": [
      [
        "A",
        "3"
      ],
      [
        "B",
        "4"
      ],
      [
        "C",
        "7"
      ],
      [
        "D",
        "9"
      ]
    ],
    "answer": "C",
    "correctText": "7",
    "explanation": "Varianta **C** este corecta. In FCFS, procesele ruleaza in ordinea sosirii:\n\n```text id=\"h9vtwm\"\nP1 ruleaza de la 0 la 4\nP2 ruleaza de la 4 la 7\nP3 ruleaza de la 7 la 9\n```\n\nDeci P2 se termina la momentul `7`.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Scheduling, FCFS.",
      "Raspunsul corect este C: 7."
    ],
    "keyRule": "Concept verificat: Scheduling, FCFS.",
    "wrong": {
      "A": "este doar durata lui P2, nu timpul sau de finalizare.",
      "B": "este momentul la care se termina P1.",
      "D": "este momentul la care se termina P3."
    }
  },
  {
    "id": "so-25",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Round-Robin, simulare",
    "difficulty": "mediu",
    "prompt": "Se considera doua procese care sosesc la momentul 0:\n\n```text id=\"50j6am\"\nP1: durata CPU = 5\nP2: durata CPU = 5\n```\n\nSe foloseste Round-Robin cu cuantum `q = 2`, fara cost de schimbare de context. Care proces se termina primul daca ordinea initiala este P1, P2?",
    "options": [
      [
        "A",
        "P1"
      ],
      [
        "B",
        "P2"
      ],
      [
        "C",
        "Ambele se termina simultan"
      ],
      [
        "D",
        "Niciunul nu se termina"
      ]
    ],
    "answer": "A",
    "correctText": "P1",
    "explanation": "Varianta **A** este corecta. Simulam Round-Robin:\n\n```text id=\"pd4ix6\"\n0-2: P1 ruleaza, ramane 3\n2-4: P2 ruleaza, ramane 3\n4-6: P1 ruleaza, ramane 1\n6-8: P2 ruleaza, ramane 1\n8-9: P1 ruleaza si se termina\n9-10: P2 ruleaza si se termina\n```\n\nPrimul proces terminat este P1.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Round-Robin, simulare.",
      "Raspunsul corect este A: P1."
    ],
    "keyRule": "Concept verificat: Round-Robin, simulare.",
    "wrong": {
      "B": "P2 termina dupa P1, la momentul 10.",
      "C": "nu se termina simultan.",
      "D": "ambele se termina."
    }
  },
  {
    "id": "so-26",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Round-Robin, simulare",
    "difficulty": "mediu",
    "prompt": "Se considera doua procese care sosesc la momentul 0:\n\n```text\nP1: durata CPU = 6\nP2: durata CPU = 4\n```\n\nSe foloseste Round-Robin cu cuantum `q = 2`, fara cost de schimbare de context. Care este momentul de finalizare al lui `P2`, daca ordinea initiala este `P1, P2`?",
    "options": [
      [
        "A",
        "4"
      ],
      [
        "B",
        "6"
      ],
      [
        "C",
        "8"
      ],
      [
        "D",
        "10"
      ]
    ],
    "answer": "C",
    "correctText": "8",
    "explanation": "Varianta **C** este corecta. Simulam executia:\n\n```text\n0-2: P1 ruleaza, ramane 4\n2-4: P2 ruleaza, ramane 2\n4-6: P1 ruleaza, ramane 2\n6-8: P2 ruleaza, ramane 0\n```\n\nDeci `P2` se termina la momentul `8`.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Round-Robin, simulare.",
      "Raspunsul corect este C: 8."
    ],
    "keyRule": "Concept verificat: Round-Robin, simulare.",
    "wrong": {
      "A": "la momentul 4, P2 mai are inca 2 unitati CPU.",
      "B": "intre 4 si 6 ruleaza P1, nu P2.",
      "D": "este momentul la care se termina P1, nu P2."
    }
  },
  {
    "id": "so-27",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Planificare SJF",
    "difficulty": "usor",
    "prompt": "Se considera trei procese care sosesc toate la momentul 0:\n\n```text\nP1: durata CPU = 8\nP2: durata CPU = 4\nP3: durata CPU = 2\n```\n\nDaca se foloseste SJF nepreemptiv, care proces se executa primul?",
    "options": [
      [
        "A",
        "P1"
      ],
      [
        "B",
        "P2"
      ],
      [
        "C",
        "P3"
      ],
      [
        "D",
        "Se alege aleatoriu"
      ]
    ],
    "answer": "C",
    "correctText": "P3",
    "explanation": "Varianta **C** este corecta. SJF, Shortest Job First, alege procesul cu durata CPU cea mai mica.\n\nDuratele sunt:\n\n```text\nP1 = 8\nP2 = 4\nP3 = 2\n```\n\nCel mai scurt este `P3`, deci el se executa primul.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Planificare SJF.",
      "Raspunsul corect este C: P3."
    ],
    "keyRule": "Concept verificat: Planificare SJF.",
    "wrong": {
      "A": "`P1` are durata cea mai mare.",
      "B": "`P2` este mai scurt decat `P1`, dar mai lung decat `P3`.",
      "D": "SJF are criteriu clar: durata minima."
    }
  },
  {
    "id": "so-28",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "SJF, starvation",
    "difficulty": "mediu",
    "prompt": "Care este principalul dezavantaj al algoritmului SJF?",
    "options": [
      [
        "A",
        "Poate produce infometare pentru procesele lungi"
      ],
      [
        "B",
        "Nu permite rularea proceselor scurte"
      ],
      [
        "C",
        "Nu poate fi folosit pe un singur procesor"
      ],
      [
        "D",
        "Nu foloseste niciodata informatii despre durata proceselor"
      ]
    ],
    "answer": "A",
    "correctText": "Poate produce infometare pentru procesele lungi",
    "explanation": "Varianta **A** este corecta. Daca sosesc mereu procese scurte, procesele lungi pot astepta foarte mult. Acest fenomen se numeste **starvation**, adica infometare.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: SJF, starvation.",
      "Raspunsul corect este A: Poate produce infometare pentru procesele lungi."
    ],
    "keyRule": "Concept verificat: SJF, starvation.",
    "wrong": {
      "B": "SJF favorizeaza chiar procesele scurte.",
      "C": "SJF poate fi folosit pe un singur procesor.",
      "D": "SJF se bazeaza tocmai pe durata estimata a proceselor."
    }
  },
  {
    "id": "so-29",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Preemptie",
    "difficulty": "usor",
    "prompt": "Ce este preemptia in planificarea proceselor?",
    "options": [
      [
        "A",
        "Posibilitatea sistemului de operare de a intrerupe un proces si de a da procesorul altui proces"
      ],
      [
        "B",
        "Terminarea definitiva a tuturor proceselor"
      ],
      [
        "C",
        "Mutarea fisierelor din RAM pe disc"
      ],
      [
        "D",
        "Alocarea unei chei primare unui proces"
      ]
    ],
    "answer": "A",
    "correctText": "Posibilitatea sistemului de operare de a intrerupe un proces si de a da procesorul altui proces",
    "explanation": "Varianta **A** este corecta. Preemptia permite sistemului de operare sa opreasca temporar un proces aflat in executie si sa planifice alt proces.\n\nRound-Robin este un exemplu de algoritm preemptiv.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Preemptie.",
      "Raspunsul corect este A: Posibilitatea sistemului de operare de a intrerupe un proces si de a da procesorul altui proces."
    ],
    "keyRule": "Concept verificat: Preemptie.",
    "wrong": {
      "B": "preemptia nu termina procesul, ci doar il intrerupe temporar.",
      "C": "tine de memorie, nu de planificare CPU.",
      "D": "tine de baze de date, nu de sisteme de operare."
    }
  },
  {
    "id": "so-30",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Round-Robin, preemptie",
    "difficulty": "usor",
    "prompt": "Care dintre urmatorii algoritmi de planificare este preemptiv prin natura sa?",
    "options": [
      [
        "A",
        "FCFS"
      ],
      [
        "B",
        "Round-Robin"
      ],
      [
        "C",
        "SJF nepreemptiv"
      ],
      [
        "D",
        "Planificarea manuala fara intreruperi"
      ]
    ],
    "answer": "B",
    "correctText": "Round-Robin",
    "explanation": "Varianta **B** este corecta. Round-Robin acorda fiecarui proces un cuantum de timp. Daca procesul nu se termina in acel cuantum, este intrerupt si pus inapoi in coada.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Round-Robin, preemptie.",
      "Raspunsul corect este B: Round-Robin."
    ],
    "keyRule": "Concept verificat: Round-Robin, preemptie.",
    "wrong": {
      "A": "este de obicei nepreemptiv.",
      "C": "este explicit nepreemptiv.",
      "D": "nu descrie un algoritm standard preemptiv."
    }
  },
  {
    "id": "so-31",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Context switch",
    "difficulty": "mediu",
    "prompt": "Ce este schimbarea de context, context switch?",
    "options": [
      [
        "A",
        "Salvarea starii procesului curent si incarcarea starii altui proces"
      ],
      [
        "B",
        "Stergerea memoriei cache dupa fiecare instructiune"
      ],
      [
        "C",
        "Compilarea unui program C"
      ],
      [
        "D",
        "Transformarea unui proces in thread"
      ]
    ],
    "answer": "A",
    "correctText": "Salvarea starii procesului curent si incarcarea starii altui proces",
    "explanation": "Varianta **A** este corecta. La schimbarea de context, sistemul salveaza informatiile procesului curent, cum ar fi registrii si contorul de program, apoi incarca informatiile procesului urmator.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Context switch.",
      "Raspunsul corect este A: Salvarea starii procesului curent si incarcarea starii altui proces."
    ],
    "keyRule": "Concept verificat: Context switch.",
    "wrong": {
      "B": "nu descrie schimbarea de context.",
      "C": "tine de compilare, nu de planificare.",
      "D": "un proces nu este transformat automat in thread."
    }
  },
  {
    "id": "so-32",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Context switch, overhead",
    "difficulty": "mediu",
    "prompt": "Care este un cost asociat schimbarilor dese de context?",
    "options": [
      [
        "A",
        "Timp CPU consumat fara progres direct al proceselor utilizator"
      ],
      [
        "B",
        "Cresterea automata a vitezei procesorului"
      ],
      [
        "C",
        "Eliminarea tuturor deadlock-urilor"
      ],
      [
        "D",
        "Transformarea memoriei virtuale in memorie fizica"
      ]
    ],
    "answer": "A",
    "correctText": "Timp CPU consumat fara progres direct al proceselor utilizator",
    "explanation": "Varianta **A** este corecta. Schimbarea de context consuma timp pentru salvarea si restaurarea starilor proceselor. In acel timp, procesorul nu executa efectiv instructiuni utile ale aplicatiilor.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Context switch, overhead.",
      "Raspunsul corect este A: Timp CPU consumat fara progres direct al proceselor utilizator."
    ],
    "keyRule": "Concept verificat: Context switch, overhead.",
    "wrong": {
      "B": "schimbarea de context nu creste viteza procesorului.",
      "C": "nu elimina deadlock-urile.",
      "D": "nu are legatura cu conversia memoriei virtuale in fizica."
    }
  },
  {
    "id": "so-33",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Deadlock",
    "difficulty": "usor",
    "prompt": "Ce este interblocarea, deadlock?",
    "options": [
      [
        "A",
        "O situatie in care procesele asteapta unele dupa altele resurse si niciunul nu mai poate continua"
      ],
      [
        "B",
        "O situatie in care toate procesele se termina imediat"
      ],
      [
        "C",
        "Un algoritm de sortare a proceselor dupa prioritate"
      ],
      [
        "D",
        "O metoda de accelerare a memoriei virtuale"
      ]
    ],
    "answer": "A",
    "correctText": "O situatie in care procesele asteapta unele dupa altele resurse si niciunul nu mai poate continua",
    "explanation": "Varianta **A** este corecta. Deadlock-ul apare atunci cand un grup de procese se blocheaza reciproc, fiecare asteptand o resursa detinuta de alt proces din grup.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Deadlock.",
      "Raspunsul corect este A: O situatie in care procesele asteapta unele dupa altele resurse si niciunul nu mai poate continua."
    ],
    "keyRule": "Concept verificat: Deadlock.",
    "wrong": {
      "B": "este opusul unei blocari.",
      "C": "tine de scheduling, nu de deadlock.",
      "D": "tine de gestiunea memoriei, nu de interblocare."
    }
  },
  {
    "id": "so-34",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Conditii deadlock",
    "difficulty": "mediu",
    "prompt": "Care dintre urmatoarele este una dintre conditiile necesare pentru aparitia deadlock-ului?",
    "options": [
      [
        "A",
        "Excluderea mutuala"
      ],
      [
        "B",
        "Lipsa oricarei resurse partajate"
      ],
      [
        "C",
        "Toate procesele ruleaza secvential fara asteptare"
      ],
      [
        "D",
        "Toate resursele sunt infinite"
      ]
    ],
    "answer": "A",
    "correctText": "Excluderea mutuala",
    "explanation": "Varianta **A** este corecta. Una dintre conditiile Coffman pentru deadlock este excluderea mutuala: cel putin o resursa nu poate fi folosita simultan de mai multe procese.\n\nCele patru conditii clasice sunt:\n\n```text\n1. excludere mutuala\n2. hold and wait\n3. fara preemptie asupra resurselor\n4. asteptare circulara\n```",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Conditii deadlock.",
      "Raspunsul corect este A: Excluderea mutuala."
    ],
    "keyRule": "Concept verificat: Conditii deadlock.",
    "wrong": {
      "B": "fara resurse partajate nu apare deadlock.",
      "C": "deadlock presupune asteptare.",
      "D": "resursele infinite ar elimina competitia pentru resurse."
    }
  },
  {
    "id": "so-35",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Deadlock, hold and wait",
    "difficulty": "mediu",
    "prompt": "Conditia „hold and wait” inseamna ca:",
    "options": [
      [
        "A",
        "Un proces detine deja o resursa si asteapta alta resursa"
      ],
      [
        "B",
        "Un proces nu detine nicio resursa si nu asteapta nimic"
      ],
      [
        "C",
        "Toate procesele elibereaza imediat toate resursele"
      ],
      [
        "D",
        "Resursele pot fi folosite de oricate procese simultan"
      ]
    ],
    "answer": "A",
    "correctText": "Un proces detine deja o resursa si asteapta alta resursa",
    "explanation": "Varianta **A** este corecta. „Hold and wait” apare cand un proces tine una sau mai multe resurse si, in acelasi timp, asteapta alte resurse.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Deadlock, hold and wait.",
      "Raspunsul corect este A: Un proces detine deja o resursa si asteapta alta resursa."
    ],
    "keyRule": "Concept verificat: Deadlock, hold and wait.",
    "wrong": {
      "B": "nu descrie o situatie de risc pentru deadlock.",
      "C": "ar preveni deadlock-ul, nu l-ar produce.",
      "D": "elimina excluderea mutuala, deci reduce riscul de deadlock."
    }
  },
  {
    "id": "so-36",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Deadlock, asteptare circulara",
    "difficulty": "mediu",
    "prompt": "Conditia de asteptare circulara inseamna ca:",
    "options": [
      [
        "A",
        "Exista un lant circular de procese, fiecare asteptand o resursa detinuta de urmatorul"
      ],
      [
        "B",
        "Procesele ruleaza mereu in cerc pe procesor"
      ],
      [
        "C",
        "Memoria este impartita circular in pagini"
      ],
      [
        "D",
        "Coada ready este implementata circular"
      ]
    ],
    "answer": "A",
    "correctText": "Exista un lant circular de procese, fiecare asteptand o resursa detinuta de urmatorul",
    "explanation": "Varianta **A** este corecta. Asteptarea circulara apare, de exemplu, cand:\n\n```text\nP1 asteapta o resursa detinuta de P2\nP2 asteapta o resursa detinuta de P3\nP3 asteapta o resursa detinuta de P1\n```\n\nAceasta situatie poate duce la deadlock.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Deadlock, asteptare circulara.",
      "Raspunsul corect este A: Exista un lant circular de procese, fiecare asteptand o resursa detinuta de urmatorul."
    ],
    "keyRule": "Concept verificat: Deadlock, asteptare circulara.",
    "wrong": {
      "B": "confunda scheduling-ul cu deadlock-ul.",
      "C": "tine de memorie, nu de asteptarea circulara.",
      "D": "poate fi adevarat tehnic pentru unele cozi, dar nu defineste deadlock-ul."
    }
  },
  {
    "id": "so-37",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Prevenire deadlock",
    "difficulty": "mediu",
    "prompt": "O metoda de prevenire a deadlock-ului este:",
    "options": [
      [
        "A",
        "Eliminarea uneia dintre conditiile necesare deadlock-ului"
      ],
      [
        "B",
        "Cresterea numarului de deadlock-uri permise"
      ],
      [
        "C",
        "Dezactivarea tuturor proceselor utilizator"
      ],
      [
        "D",
        "Ignorarea completa a resurselor"
      ]
    ],
    "answer": "A",
    "correctText": "Eliminarea uneia dintre conditiile necesare deadlock-ului",
    "explanation": "Varianta **A** este corecta. Pentru a preveni deadlock-ul, se poate impiedica aparitia uneia dintre conditiile necesare, de exemplu asteptarea circulara sau hold and wait.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Prevenire deadlock.",
      "Raspunsul corect este A: Eliminarea uneia dintre conditiile necesare deadlock-ului."
    ],
    "keyRule": "Concept verificat: Prevenire deadlock.",
    "wrong": {
      "B": "nu dorim cresterea deadlock-urilor.",
      "C": "nu este o solutie practica.",
      "D": "resursele sunt tocmai cauza problemei."
    }
  },
  {
    "id": "so-38",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Memorie virtuala",
    "difficulty": "usor",
    "prompt": "Ce este memoria virtuala?",
    "options": [
      [
        "A",
        "O abstractizare prin care procesele vad un spatiu de adrese propriu, posibil mai mare decat memoria fizica disponibila"
      ],
      [
        "B",
        "O memorie care nu exista in niciun fel"
      ],
      [
        "C",
        "O metoda de criptare a proceselor"
      ],
      [
        "D",
        "Un algoritm de planificare CPU"
      ]
    ],
    "answer": "A",
    "correctText": "O abstractizare prin care procesele vad un spatiu de adrese propriu, posibil mai mare decat memoria fizica disponibila",
    "explanation": "Varianta **A** este corecta. Memoria virtuala permite fiecarui proces sa aiba impresia ca dispune de un spatiu de adrese propriu. Sistemul de operare si hardware-ul traduc adresele virtuale in adrese fizice.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Memorie virtuala.",
      "Raspunsul corect este A: O abstractizare prin care procesele vad un spatiu de adrese propriu, posibil mai mare decat memoria fizica disponibila."
    ],
    "keyRule": "Concept verificat: Memorie virtuala.",
    "wrong": {
      "B": "memoria virtuala este o abstractizare reala implementata de sistem.",
      "C": "nu descrie memoria virtuala.",
      "D": "tine de scheduling."
    }
  },
  {
    "id": "so-39",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Paging",
    "difficulty": "usor",
    "prompt": "Ce este paginarea, paging?",
    "options": [
      [
        "A",
        "Impartirea memoriei virtuale in pagini si a memoriei fizice in cadre"
      ],
      [
        "B",
        "Sortarea proceselor dupa durata CPU"
      ],
      [
        "C",
        "Sincronizarea proceselor cu un mutex"
      ],
      [
        "D",
        "Crearea unui proces copil"
      ]
    ],
    "answer": "A",
    "correctText": "Impartirea memoriei virtuale in pagini si a memoriei fizice in cadre",
    "explanation": "Varianta **A** este corecta. Paging-ul imparte spatiul virtual in pagini si memoria fizica in cadre de aceeasi dimensiune. Sistemul de operare mentine tabele de pagini pentru traducerea adreselor.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Paging.",
      "Raspunsul corect este A: Impartirea memoriei virtuale in pagini si a memoriei fizice in cadre."
    ],
    "keyRule": "Concept verificat: Paging.",
    "wrong": {
      "B": "tine de planificarea proceselor.",
      "C": "tine de sincronizare.",
      "D": "descrie `fork()`."
    }
  },
  {
    "id": "so-40",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Tabela de pagini",
    "difficulty": "usor",
    "prompt": "Intr-un sistem cu paginare, tabela de pagini este folosita pentru:",
    "options": [
      [
        "A",
        "Traducerea paginilor virtuale in cadre fizice"
      ],
      [
        "B",
        "Stocarea parolelor utilizatorilor"
      ],
      [
        "C",
        "Planificarea proceselor dupa prioritate"
      ],
      [
        "D",
        "Calcularea timpului de asteptare in Round-Robin"
      ]
    ],
    "answer": "A",
    "correctText": "Traducerea paginilor virtuale in cadre fizice",
    "explanation": "Varianta **A** este corecta. Tabela de pagini contine maparea dintre paginile virtuale ale unui proces si cadrele fizice din memoria RAM.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Tabela de pagini.",
      "Raspunsul corect este A: Traducerea paginilor virtuale in cadre fizice."
    ],
    "keyRule": "Concept verificat: Tabela de pagini.",
    "wrong": {
      "B": "nu este rolul tabelei de pagini.",
      "C": "tine de scheduler.",
      "D": "tine de analiza planificarii proceselor."
    }
  },
  {
    "id": "so-41",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Paging, pagina si offset",
    "difficulty": "mediu",
    "prompt": "Daca dimensiunea paginii este `4 KB`, iar o adresa virtuala este `8196`, care este numarul paginii virtuale? Presupunem adresare de la 0.",
    "options": [
      [
        "A",
        "0"
      ],
      [
        "B",
        "1"
      ],
      [
        "C",
        "2"
      ],
      [
        "D",
        "4"
      ]
    ],
    "answer": "C",
    "correctText": "2",
    "explanation": "Varianta **C** este corecta. `4 KB = 4096` octeti.\n\nCalculam numarul paginii:\n\n```text\n8196 div 4096 = 2\n```\n\nDeci adresa se afla in pagina virtuala `2`.\n\nObservatie: offset-ul ar fi:\n\n```text\n8196 mod 4096 = 4\n```",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Paging, pagina si offset.",
      "Raspunsul corect este C: 2."
    ],
    "keyRule": "Concept verificat: Paging, pagina si offset.",
    "wrong": {
      "A": "ar corespunde adreselor 0-4095.",
      "B": "ar corespunde adreselor 4096-8191.",
      "D": "8196 nu ajunge in pagina 4."
    }
  },
  {
    "id": "so-42",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Paging, calcul offset",
    "difficulty": "mediu",
    "prompt": "Daca dimensiunea paginii este `1024` octeti, pentru adresa virtuala `2500`, offset-ul este:",
    "options": [
      [
        "A",
        "2500"
      ],
      [
        "B",
        "1024"
      ],
      [
        "C",
        "452"
      ],
      [
        "D",
        "2"
      ]
    ],
    "answer": "C",
    "correctText": "452",
    "explanation": "Varianta **C** este corecta. Offset-ul se calculeaza ca restul impartirii adresei la dimensiunea paginii:\n\n```text\n2500 mod 1024 = 452\n```\n\nNumarul paginii ar fi:\n\n```text\n2500 div 1024 = 2\n```\n\nDar intrebarea cere offset-ul, deci raspunsul este `452`.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Paging, calcul offset.",
      "Raspunsul corect este C: 452."
    ],
    "keyRule": "Concept verificat: Paging, calcul offset.",
    "wrong": {
      "A": "este adresa completa, nu offset-ul.",
      "B": "este dimensiunea paginii.",
      "D": "este numarul paginii, nu offset-ul."
    }
  },
  {
    "id": "so-43",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Page fault",
    "difficulty": "usor",
    "prompt": "Ce este un page fault?",
    "options": [
      [
        "A",
        "O situatie in care pagina ceruta nu se afla in memoria fizica si trebuie adusa din memorie secundara"
      ],
      [
        "B",
        "O eroare de sintaxa in programul C"
      ],
      [
        "C",
        "O intrerupere cauzata de finalizarea unui proces copil"
      ],
      [
        "D",
        "O metoda de alegere a procesului urmator in Round-Robin"
      ]
    ],
    "answer": "A",
    "correctText": "O situatie in care pagina ceruta nu se afla in memoria fizica si trebuie adusa din memorie secundara",
    "explanation": "Varianta **A** este corecta. Page fault-ul apare cand procesul acceseaza o pagina care nu este incarcata in memoria fizica. Sistemul de operare trebuie sa o aduca, de exemplu, de pe disc.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Page fault.",
      "Raspunsul corect este A: O situatie in care pagina ceruta nu se afla in memoria fizica si trebuie adusa din memorie secundara."
    ],
    "keyRule": "Concept verificat: Page fault.",
    "wrong": {
      "B": "tine de compilare, nu de gestiunea memoriei.",
      "C": "nu descrie page fault-ul.",
      "D": "tine de scheduling."
    }
  },
  {
    "id": "so-44",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Inlocuirea paginilor",
    "difficulty": "mediu",
    "prompt": "Care este rolul algoritmilor de inlocuire a paginilor?",
    "options": [
      [
        "A",
        "Aleg pagina care va fi eliminata din memoria fizica atunci cand trebuie adusa o pagina noua"
      ],
      [
        "B",
        "Aleg procesul care primeste CPU"
      ],
      [
        "C",
        "Creeaza procese copil"
      ],
      [
        "D",
        "Previn toate exceptiile dintr-un program"
      ]
    ],
    "answer": "A",
    "correctText": "Aleg pagina care va fi eliminata din memoria fizica atunci cand trebuie adusa o pagina noua",
    "explanation": "Varianta **A** este corecta. Cand apare un page fault si memoria fizica nu are cadre libere, sistemul trebuie sa aleaga o pagina care va fi evacuata. Aceasta alegere este facuta de un algoritm de inlocuire a paginilor.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Inlocuirea paginilor.",
      "Raspunsul corect este A: Aleg pagina care va fi eliminata din memoria fizica atunci cand trebuie adusa o pagina noua."
    ],
    "keyRule": "Concept verificat: Inlocuirea paginilor.",
    "wrong": {
      "B": "descrie planificarea proceselor.",
      "C": "descrie `fork()`.",
      "D": "algoritmii de paginare nu previn exceptiile programului."
    }
  },
  {
    "id": "so-45",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Inlocuirea paginilor, FIFO",
    "difficulty": "usor",
    "prompt": "Algoritmul FIFO de inlocuire a paginilor elimina:",
    "options": [
      [
        "A",
        "Pagina care a fost incarcata prima in memorie"
      ],
      [
        "B",
        "Pagina folosita cel mai recent"
      ],
      [
        "C",
        "Pagina cu cel mai mare PID"
      ],
      [
        "D",
        "Pagina cu offset-ul cel mai mic"
      ]
    ],
    "answer": "A",
    "correctText": "Pagina care a fost incarcata prima in memorie",
    "explanation": "Varianta **A** este corecta. FIFO, First In First Out, elimina pagina care se afla de cel mai mult timp in memorie, adica prima incarcata.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Inlocuirea paginilor, FIFO.",
      "Raspunsul corect este A: Pagina care a fost incarcata prima in memorie."
    ],
    "keyRule": "Concept verificat: Inlocuirea paginilor, FIFO.",
    "wrong": {
      "B": "descrie opusul unei idei de tip LRU.",
      "C": "paginile nu sunt alese dupa PID.",
      "D": "offset-ul nu determina pagina eliminata."
    }
  },
  {
    "id": "so-46",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Inlocuirea paginilor, LRU",
    "difficulty": "usor",
    "prompt": "Algoritmul LRU de inlocuire a paginilor elimina:",
    "options": [
      [
        "A",
        "Pagina folosita cel mai putin recent"
      ],
      [
        "B",
        "Pagina incarcata prima, indiferent de folosire"
      ],
      [
        "C",
        "Pagina cu cea mai mare adresa virtuala"
      ],
      [
        "D",
        "Pagina procesului cu prioritatea cea mai mica"
      ]
    ],
    "answer": "A",
    "correctText": "Pagina folosita cel mai putin recent",
    "explanation": "Varianta **A** este corecta. LRU inseamna Least Recently Used. Algoritmul elimina pagina care nu a mai fost folosita de cel mai mult timp.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Inlocuirea paginilor, LRU.",
      "Raspunsul corect este A: Pagina folosita cel mai putin recent."
    ],
    "keyRule": "Concept verificat: Inlocuirea paginilor, LRU.",
    "wrong": {
      "B": "descrie FIFO, nu LRU.",
      "C": "adresa virtuala nu este criteriul LRU.",
      "D": "tine de prioritati ale proceselor, nu de inlocuirea paginilor."
    }
  },
  {
    "id": "so-47",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Page fault, FIFO",
    "difficulty": "mediu",
    "prompt": "Se considera un sistem cu 3 cadre de pagina si algoritm FIFO. Sirul de referinte este:\n\n```text\n1, 2, 3, 4\n```\n\nCate page fault-uri apar, pornind cu memoria goala?",
    "options": [
      [
        "A",
        "1"
      ],
      [
        "B",
        "2"
      ],
      [
        "C",
        "3"
      ],
      [
        "D",
        "4"
      ]
    ],
    "answer": "D",
    "correctText": "4",
    "explanation": "Varianta **D** este corecta. Simulam:\n\n```text\nReferinta 1: fault, incarcam 1\nReferinta 2: fault, incarcam 2\nReferinta 3: fault, incarcam 3\nReferinta 4: fault, memoria e plina, eliminam 1 si incarcam 4\n```\n\nFiecare referinta produce page fault, deci avem `4` fault-uri.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Page fault, FIFO.",
      "Raspunsul corect este D: 4."
    ],
    "keyRule": "Concept verificat: Page fault, FIFO.",
    "wrong": {
      "A": "**B** si **C** subestimeaza numarul de fault-uri."
    }
  },
  {
    "id": "so-48",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Page fault, hit",
    "difficulty": "usor",
    "prompt": "Se considera un sistem cu 3 cadre de pagina si sirul de referinte:\n\n```text\n1, 2, 3, 2\n```\n\nCate page fault-uri apar, indiferent de algoritmul de inlocuire, pornind cu memoria goala?",
    "options": [
      [
        "A",
        "2"
      ],
      [
        "B",
        "3"
      ],
      [
        "C",
        "4"
      ],
      [
        "D",
        "5"
      ]
    ],
    "answer": "B",
    "correctText": "3",
    "explanation": "Varianta **B** este corecta. Simulam:\n\n```text\n1: fault, incarcam 1\n2: fault, incarcam 2\n3: fault, incarcam 3\n2: hit, pagina 2 este deja in memorie\n```\n\nAvem `3` page fault-uri.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Page fault, hit.",
      "Raspunsul corect este B: 3."
    ],
    "keyRule": "Concept verificat: Page fault, hit.",
    "wrong": {
      "A": "este prea mic deoarece primele trei pagini distincte trebuie incarcate.",
      "C": "ultima referinta la `2` este hit.",
      "D": "este imposibil pentru doar 4 referinte."
    }
  },
  {
    "id": "so-49",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Segmentare",
    "difficulty": "mediu",
    "prompt": "Ce este segmentarea memoriei?",
    "options": [
      [
        "A",
        "Impartirea memoriei unui proces in segmente logice, precum cod, date, stiva"
      ],
      [
        "B",
        "Impartirea memoriei exclusiv in pagini de dimensiune fixa"
      ],
      [
        "C",
        "Planificarea proceselor in functie de prioritate"
      ],
      [
        "D",
        "Blocarea proceselor prin mutex"
      ]
    ],
    "answer": "A",
    "correctText": "Impartirea memoriei unui proces in segmente logice, precum cod, date, stiva",
    "explanation": "Varianta **A** este corecta. Segmentarea imparte spatiul de adrese in unitati logice de dimensiuni variabile, cum ar fi segment de cod, segment de date, heap si stiva.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Segmentare.",
      "Raspunsul corect este A: Impartirea memoriei unui proces in segmente logice, precum cod, date, stiva."
    ],
    "keyRule": "Concept verificat: Segmentare.",
    "wrong": {
      "B": "descrie paginarea, nu segmentarea.",
      "C": "tine de scheduling.",
      "D": "tine de sincronizare."
    }
  },
  {
    "id": "so-50",
    "source": "curated",
    "discipline": "SO",
    "topic": "SO",
    "concept": "Paginare vs segmentare",
    "difficulty": "mediu",
    "prompt": "Care este diferenta principala dintre paginare si segmentare?",
    "options": [
      [
        "A",
        "Paginarea foloseste blocuri de dimensiune fixa, segmentarea foloseste unitati logice de dimensiune variabila"
      ],
      [
        "B",
        "Segmentarea foloseste doar blocuri fixe, paginarea doar blocuri variabile"
      ],
      [
        "C",
        "Paginarea este folosita doar pentru procese zombie"
      ],
      [
        "D",
        "Segmentarea este un algoritm de planificare CPU"
      ]
    ],
    "answer": "A",
    "correctText": "Paginarea foloseste blocuri de dimensiune fixa, segmentarea foloseste unitati logice de dimensiune variabila",
    "explanation": "Varianta **A** este corecta. In paginare, memoria este impartita in pagini si cadre de dimensiune fixa. In segmentare, memoria este impartita in segmente logice, de obicei cu dimensiuni variabile.",
    "steps": [
      "Categoria: SO.",
      "Concept verificat: Paginare vs segmentare.",
      "Raspunsul corect este A: Paginarea foloseste blocuri de dimensiune fixa, segmentarea foloseste unitati logice de dimensiune variabila."
    ],
    "keyRule": "Concept verificat: Paginare vs segmentare.",
    "wrong": {
      "B": "inverseaza conceptele.",
      "C": "paginarea nu are legatura speciala cu procesele zombie.",
      "D": "segmentarea tine de gestiunea memoriei, nu de planificarea procesorului."
    }
  }
];

export function buildRealQuestions() {
  return categoryQuestions.map((question) => ({ ...question }));
}
