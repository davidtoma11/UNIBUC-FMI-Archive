
def cyk_algorithm(grammar, word):
    n = len(word)
    if n == 0:
        return 'S' in grammar.get('', [])

    # table[len][start] = set of non-terminals
    table = [[set() for _ in range(n)] for _ in range(n + 1)]

    # Length 1
    for i in range(n):
        for lhs, rhs_list in grammar.items():
            for rhs in rhs_list:
                if len(rhs) == 1 and rhs == word[i]:
                    table[1][i].add(lhs)

    # Length 2+
    for length in range(2, n + 1):
        for start in range(n - length + 1):
            for split in range(1, length):
                left_set = table[split][start]
                right_set = table[length - split][start + split]
                
                for lhs, rhs_list in grammar.items():
                    for rhs in rhs_list:
                        if len(rhs) == 2:
                            if rhs[0] in left_set and rhs[1] in right_set:
                                table[length][start].add(lhs)

    return 'S' in table[n][0]

# Grammars in CNF
grammars = {
    "simple_ab": {
        'S': ['AB'],
        'A': ['a'],
        'B': ['b']
    },
    "a_plus_b_plus": {
        # L = {a^n b^m | n, m >= 1}
        'S': ['AB'],
        'A': ['AA', 'a'],
        'B': ['BB', 'b']
    },
    "a_n_b_n": {
        # L = {a^n b^n | n >= 1}
        'S': ['XB', 'AB'],
        'X': ['SA'],
        'A': ['a'],
        'B': ['b']
    }
}

test_cases = [
    ("simple_ab", "ab"),
    ("a_plus_b_plus", "aaabb"),
    ("a_n_b_n", "aabb"),
    ("a_n_b_n", "aaabb")
]

for name, word in test_cases:
    grammar = grammars[name]
    if cyk_algorithm(grammar, word):
        print(f"'{word}' is in language '{name}'.")
    else:
        print(f"'{word}' is NOT in language '{name}'.")
