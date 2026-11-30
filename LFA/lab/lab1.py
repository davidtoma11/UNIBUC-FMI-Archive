from parser import parse_automaton_file

def check_automaton_type(automaton):
    for (src, symbol), destinations in automaton["delta"].items():
        if len(destinations) > 1:
            return "NFA"
    return "DFA"

def validate_automaton(automaton):
    errors = []
    
    if not automaton["initial_state"]:
        errors.append("Missing initial state (*).")
    
    if not automaton["final_states"]:
        errors.append("At least one final state (**) is required.")
        
    for (src, symbol), dests in automaton["delta"].items():
        if symbol not in automaton["sigma"]:
            errors.append(f"Symbol '{symbol}' not in Sigma.")
        if src not in automaton["states"]:
            errors.append(f"Source '{src}' not in States list.")
        for dest in dests:
            if dest not in automaton["states"]:
                errors.append(f"Destination '{dest}' not in States list.")

    if errors:
        print("\nVALIDATION FAILED:")
        for err in errors:
            print(f"  - {err}")
        return False
    
    print("\nAutomaton is valid.")
    return True

def display_automaton(automaton, a_type):
    print("\n" + "="*40)
    print(f"      {a_type} CONFIGURATION")
    print("="*40)
    print(f" Alphabet (Sigma) : {{ {', '.join(sorted(automaton['sigma']))} }}")
    print(f" States           : {', '.join(automaton['states'])}")
    print(f" Initial State    : {automaton['initial_state']}")
    print(f" Final States     : {', '.join(automaton['final_states'])}")
    print("-" * 40)
    print(" TRANSITIONS (Delta):")
    for (src, symbol), dests in sorted(automaton["delta"].items()):
        print(f"  {src} -> ({symbol}) -> {', '.join(dests)}")
    print("="*40 + "\n")

def check_word(automaton, word):
    current_states = {automaton["initial_state"]}
    
    for symbol in word:
        next_states = set()
        for state in current_states:
            if (state, symbol) in automaton["delta"]:
                next_states.update(automaton["delta"][(state, symbol)])
        current_states = next_states
        if not current_states:
            return False, "No active states"
        
    for state in current_states:
        if state in automaton["final_states"]:
            return True, current_states
    return False, current_states

file_name = 'model.txt'
auto_data = parse_automaton_file(file_name)

if auto_data:
    if validate_automaton(auto_data):
        a_type = check_automaton_type(auto_data)
        display_automaton(auto_data, a_type)
        
        # Input words testing loop
        print(f"\n--- Word Verification ({a_type} mode, type 'exit' to quit) ---")
        while True:
            word = input("Enter a word: ").strip()
            if word.lower() == 'exit':
                break
            
            # Check if all symbols in the word are in Sigma
            valid_alphabet = True
            for char in word:
                if char not in auto_data["sigma"]:
                    print(f"Error: Symbol '{char}' is not in the alphabet Sigma.")
                    valid_alphabet = False
                    break
            if not valid_alphabet:
                continue

            accepted, final_states = check_word(auto_data, word)
            status = "ACCEPTED" if accepted else "REJECTED"
            print(f"Word '{word}' is {status} (Active states: {final_states})")


