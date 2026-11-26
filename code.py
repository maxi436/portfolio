import os
import re

icons_dir = "icons"
correct_xmlns = 'xmlns="http://w3.org"'

for filename in os.listdir(icons_dir):
    if filename.endswith(".svg"):
        filepath = os.path.join(icons_dir, filename)
        
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()
        
        if correct_xmlns not in content:
            if 'xmlns="' in content:
                content = re.sub(r'xmlns="[^"]*"', correct_xmlns, content, count=1)
            else:
                content = content.replace("<svg ", f"<svg {correct_xmlns} ", 1)
            
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(content)
            print(f"Repariert: {filename}")
        else:
            print(f"Bereits korrekt: {filename}")

print("Alle SVGs repariert!")
