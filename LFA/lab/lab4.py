import sys

class DPDA:
    def __init__(self, states, input_alphabet, stack_alphabet, transitions, initial_state, initial_stack_symbol, final_states):
        self.states = states
        self.input_alphabet = input_alphabet
        self.stack_alphabet = stack_alphabet
        self.transitions = transitions  # Dict: (state, input_char, stack_top) -> (new_state, push_symbols)
        self.initial_state = initial_state
        self.initial_stack_symbol = initial_stack_symbol
        self.final_states = final_states

    def process(self, input_string):
        current_state = self.initial_state
        stack = [self.initial_stack_symbol]
        
        print(f"Start: State={current_state}, Stack={stack}")
        
        i = 0
        while i <= len(input_string):
            stack_top = stack[-1] if stack else None
            
            # Check for epsilon transition
            epsilon_key = (current_state, '', stack_top)
            
            input_char = input_string[i] if i < len(input_string) else None
            current_key = (current_state, input_char, stack_top) if input_char is not None else None

            if epsilon_key in self.transitions:
                new_state, push_symbols = self.transitions[epsilon_key]
                print(f"Step (epsilon): ({current_state}, '', {stack_top}) -> ({new_state}, '{push_symbols}')")
                current_state = new_state
                if stack: stack.pop()
                if push_symbols != '':
                    for char in reversed(push_symbols):
                        stack.append(char)
                print(f"  Stack now: {stack}")
                continue # Re-check after epsilon
            
            if input_char is not None:
                if current_key in self.transitions:
                    new_state, push_symbols = self.transitions[current_key]
                    print(f"Step: ({current_state}, '{input_char}', {stack_top}) -> ({new_state}, '{push_symbols}')")
                    current_state = new_state
                    if stack: stack.pop()
                    if push_symbols != '':
                        for char in reversed(push_symbols):
                            stack.append(char)
                    print(f"  Stack now: {stack}")
                    i += 1
                else:
                    print(f"No transition for ({current_state}, '{input_char}', {stack_top}). Rejected.")
                    return False
            else:
                break
                
        is_accepted = current_state in self.final_states
        print(f"End: State={current_state}, Stack={stack}, Accepted={is_accepted}")
        return is_accepted

if __name__ == "__main__":
    # Example for a^n b^n
    # Transitions: (state, input, stack_top) -> (new_state, push_symbols)
    # '' (empty string) represents epsilon
    delta = {
        ('q0', 'a', 'Z'): ('q0', 'AZ'),
        ('q0', 'a', 'A'): ('q0', 'AA'),
        ('q0', 'b', 'A'): ('q1', ''),
        ('q1', 'b', 'A'): ('q1', ''),
        ('q1', '', 'Z'): ('q2', 'Z')
    }

    pda = DPDA(
        states={'q0', 'q1', 'q2'},
        input_alphabet={'a', 'b'},
        stack_alphabet={'A', 'Z'},
        transitions=delta,
        initial_state='q0',
        initial_stack_symbol='Z',
        final_states={'q2'}
    )

    test_string = "aabb"
    if len(sys.argv) > 1:
        test_string = sys.argv[1]

    print(f"\nTesting string: '{test_string}'")
    result = pda.process(test_string)
    if result:
        print("\nSUCCESS: String accepted.")
    else:
        print("\nFAILURE: String rejected.")
