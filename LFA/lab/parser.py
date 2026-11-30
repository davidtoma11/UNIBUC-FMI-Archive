def parse_automaton_file(file_path):
    automaton = {
        "sigma": set(),
        "states": [],
        "initial_state": None,
        "final_states": [],
        "delta": {} # Changed structure for NFA support: (src, symbol) -> list of dests
    }
    current_section = None

    try:
        with open(file_path, 'r', encoding='utf-8') as f:
            for line in f:
                line = line.strip()
                if not line: continue

                if line.lower() in ["sigma", "states", "delta"]:
                    current_section = line.lower()
                    continue

                if current_section == "sigma":
                    automaton["sigma"].add(line)
                elif current_section == "states":
                    parts = line.split()
                    state_name = parts[0]
                    automaton["states"].append(state_name)
                    
                    if "*" in parts:
                        automaton["initial_state"] = state_name
                    if "**" in parts:
                        if state_name not in automaton["final_states"]:
                            automaton["final_states"].append(state_name)
                            
                elif current_section == "delta":
                    parts = line.split(',')
                    if len(parts) == 3:
                        src, symbol, dest = [p.strip() for p in parts]
                        if (src, symbol) not in automaton["delta"]:
                            automaton["delta"][(src, symbol)] = []
                        if dest not in automaton["delta"][(src, symbol)]:
                            automaton["delta"][(src, symbol)].append(dest)
        return automaton
    except FileNotFoundError:
        print("Error: File not found.")
        return None
