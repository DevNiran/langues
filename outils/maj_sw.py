# Met à jour sw.js (mode hors ligne de l'iPhone) après une modification :
# recalcule l'empreinte de chaque fichier publié et la version du cache.
# À lancer depuis la racine du dépôt :  python3 outils/maj_sw.py
import hashlib, json, os, re

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXCLUS = {"sw.js", ".nojekyll"}

def empreinte(chemin):
    with open(os.path.join(RACINE, chemin), "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()[:12]

fichiers = []
for dossier, sous, noms in os.walk(RACINE):
    sous[:] = sorted(d for d in sous if not d.startswith(".") and d != "outils")
    for n in noms:
        chemin = os.path.relpath(os.path.join(dossier, n), RACINE).replace(os.sep, "/")
        # audio/d/ : sons des mots du dictionnaire, téléchargés à la demande (pas à l'installation).
        if chemin not in EXCLUS and not n.startswith(".") and "/audio/d/" not in chemin:
            fichiers.append(chemin)
fichiers.sort()
table = {c: empreinte(c) for c in fichiers}
table["./"] = table["index.html"]
version = hashlib.sha256(json.dumps(table, sort_keys=True).encode()).hexdigest()[:10]

sw_chemin = os.path.join(RACINE, "sw.js")
sw = open(sw_chemin, encoding="utf-8", newline="").read().replace("\r\n", "\n")
corps = ",\n".join('"%s": "%s"' % (c, e) for c, e in table.items())
sw = re.sub(r'const VERSION = "[0-9a-f]+";', 'const VERSION = "%s";' % version, sw, count=1)
sw = re.sub(r'const FICHIERS = \{\n.*?\n\}; // \{ "chemin": "empreinte" \}',
            lambda m: 'const FICHIERS = {\n' + corps + '\n}; // { "chemin": "empreinte" }', sw, count=1, flags=re.S)
open(sw_chemin, "w", encoding="utf-8", newline="").write(sw.replace("\r\n", "\n").replace("\n", "\r\n"))
print("sw.js : %d fichiers, version %s" % (len(table), version))
