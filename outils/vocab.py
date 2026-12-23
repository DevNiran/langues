# Génère les leçons de vocabulaire de chaque langue à partir de son dictionnaire (cours/<langue>/dictionnaire.js) :
#  - cours/<langue>/vocab-NN.js : une unité par fichier, ~15 mots par leçon (exercices créés par l'appli) ;
#  - le niveau « Vocabulaire » de cours/<langue>/parcours.js (entre les marqueurs <vocab> et </vocab>).
# Les mots déjà présents dans les leçons écrites sont laissés de côté.
# À lancer depuis la racine du dépôt :  python3 outils/vocab.py [langue ...]   (puis python3 outils/maj_sw.py)
# Sans argument : toutes les langues.
import glob, json, math, os, re, sys, unicodedata

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PREFIXES = {"anglais": "en", "espagnol": "es", "italien": "it", "allemand": "de", "neerlandais": "nl",
            "japonais": "ja", "coreen": "ko", "mandarin": "zh", "thai": "th", "laotien": "lo", "russe": "ru"}
LANGUE = DOSSIER = None
PAR_LECON = 15       # mots visés par leçon
PAR_UNITE = 12       # leçons au plus par unité

NOMS_NATURE = {"sigle": "Sigles", "abr": "Abréviations", "fam": "Familier", "arg": "Argot", "vulg": "Gros mots"}


def slug(s):
    s = unicodedata.normalize("NFKD", s.lower()).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-") or "x"


def norm(s):
    return re.sub(r"\s+", " ", s.strip().lower())


def lire_dictionnaire():
    sections, courante = [], None
    for ligne in open(os.path.join(DOSSIER, "dictionnaire.js"), encoding="utf-8"):
        l = ligne.strip()
        m = re.match(r"^// (.+)$", l)
        if m and ligne.startswith("  //"):
            courante = {"titre": m.group(1).strip(), "mots": []}
            sections.append(courante)
        elif l.startswith("[") and courante is not None:
            courante["mots"].append(json.loads(l.rstrip(",")))
    # « Le temps », « Le temps (suite) », « Le temps (encore) »… réunis en un seul thème.
    groupes = {}
    for s in sections:
        racine = re.sub(r"\s*\((suite|encore)\)$", "", s["titre"])
        racine = re.sub(r"\s*\(\d+\)$", "", racine)
        groupes.setdefault(racine, {"titre": racine, "mots": []})["mots"] += s["mots"]
    return [g for g in groupes.values() if g["mots"]]


def mots_des_lecons():
    vus = set()
    for f in glob.glob(os.path.join(DOSSIER, "a*-u*-l*.js")):
        texte = open(f, encoding="utf-8").read()
        # Leçon ajoutée après la publication du vocabulaire : retirer ses mots ferait disparaître des identifiants.
        if texte.startswith("// Le vocabulaire de cette leçon reste"):
            continue
        for m in re.finditer(r'\{ id: "[^"]+", en: "((?:[^"\\]|\\.)*)"', texte):
            for v in json.loads('"' + m.group(1) + '"').split(" / "):
                vus.add(norm(v))
    return vus


def decouper(liste, taille):
    n = max(1, math.ceil(len(liste) / taille))
    pas = len(liste) / n
    return [liste[round(i * pas):round((i + 1) * pas)] for i in range(n)]


def js(s):
    return json.dumps(s, ensure_ascii=False)


def generer(langue):
    global LANGUE, DOSSIER
    LANGUE, DOSSIER = langue, os.path.join(RACINE, "cours", langue)
    pref = PREFIXES[langue]
    sections = lire_dictionnaire()
    deja = mots_des_lecons()
    tous = [e for s in sections for e in s["mots"]]
    compte_en = {}
    for e in tous:
        compte_en[norm(e[0])] = compte_en.get(norm(e[0]), 0) + 1

    # Synonymes : les autres mots de même nature qui ont exactement la même traduction (mention de registre mise à part).
    REGISTRE = r"\s*\((?:écrit|parlé|littéraire|familier|courant|soutenu|poli|formel|respectueux|thaï / écrit|thaï)\)"
    def sens(e):
        return e[2], frozenset(re.sub(REGISTRE, "", norm(re.sub(r"\bthaï / écrit\b", "écrit", e[1]))).split(" / "))
    par_sens = {}
    for e in tous:
        par_sens.setdefault(sens(e), []).append(e[0])
    def synonymes(e):
        return sorted({m for m in par_sens[sens(e)] if m != e[0]})

    ids = set()
    def ident(e):
        cle = e[0] if re.search(r"[a-zA-Z]", e[0]) or len(e) < 4 or not e[3] else e[3]
        base = pref + ".d." + slug(cle)
        if compte_en[norm(e[0])] > 1:
            base += "." + slug(e[1])[:24]
        i, r = 2, base
        while r in ids:
            r, i = base + "-" + str(i), i + 1
        ids.add(r)
        return r

    for f in glob.glob(os.path.join(DOSSIER, "vocab-*.js")):
        os.remove(f)

    unites, total_mots, total_lecons, ignores = [], 0, 0, 0
    titres_vus = {}
    for s in sections:
        mots = []
        for e in s["mots"]:
            if any(norm(v) in deja for v in e[0].split(" / ")):
                ignores += 1
                continue
            mots.append(e)
        if not mots:
            continue
        lecons = decouper(mots, PAR_LECON)
        paquets = decouper(lecons, PAR_UNITE) if len(lecons) > PAR_UNITE else [lecons]
        for k, paquet in enumerate(paquets):
            titre = re.sub(r"^Thème 0?(\d+)$", r"Vocabulaire avancé \1", s["titre"])
            if len(paquets) > 1:
                titre += " · partie " + str(k + 1)
            unites.append({"titre": titre, "lecons": paquet})

    blocs = []
    for nu, u in enumerate(unites, 1):
        fichier = "vocab-%02d.js" % nu
        uid = "voc-u%02d" % nu
        sortie = ["// Généré par outils/vocab.py à partir du dictionnaire : ne pas modifier à la main.",
                  "// Leçons de vocabulaire (" + u["titre"] + ") : les exercices sont créés par l'application."]
        entrees = []
        for nl, mots in enumerate(u["lecons"], 1):
            lid = "%s-l%02d" % (uid, nl)
            apercu = ", ".join(e[0] for e in mots[:3]) + "…"
            vocab = []
            for e in mots:
                v = '{ id: %s, en: %s, fr: %s' % (js(ident(e)), js(e[0]), js(e[1]))
                if len(e) > 3 and e[3]:
                    v += ", rom: %s" % js(e[3])
                if synonymes(e):
                    v += ", syn: %s" % js(synonymes(e))
                if e[2] in NOMS_NATURE:
                    v += ", note: %s" % js(NOMS_NATURE[e[2]] + ".")
                vocab.append("    " + v + " },")
            titre_l = u["titre"] + " " + str(nl)
            sortie.append('Cours.lecon(%s, {\n  id: %s,\n  titre: %s,\n  auto: true,\n  objectifs: [%s],\n  vocabulaire: [\n%s\n  ],\n});'
                          % (js(LANGUE), js(lid), js(titre_l), js("Apprendre %d mots : %s" % (len(mots), apercu)), "\n".join(vocab)))
            entrees.append('          { id: %s, titre: %s, fichier: %s, libre: true },' % (js(lid), js(apercu), js(fichier)))
            total_mots += len(mots)
            total_lecons += 1
        open(os.path.join(DOSSIER, fichier), "w", encoding="utf-8", newline="\n").write("\n".join(sortie) + "\n")
        n_mots = sum(len(l) for l in u["lecons"])
        blocs.append('        { id: %s, titre: %s, description: %s, lecons: [\n%s\n        ] },'
                     % (js(uid), js("%d. %s" % (nu, u["titre"])), js("%d mots, %d leçon%s. Accès libre, dans l'ordre qui vous plaît." % (n_mots, len(u["lecons"]), "s" if len(u["lecons"]) > 1 else "")), "\n".join(entrees)))

    niveau = ("    // <vocab> Généré par outils/vocab.py : tous les mots du dictionnaire, en leçons libres.\n"
              "    {\n      id: \"VOC\", titre: \"Vocabulaire\", replie: true,\n      unites: [\n"
              + "\n".join(blocs) + "\n      ],\n    },\n    // </vocab>\n")
    chemin = os.path.join(DOSSIER, "parcours.js")
    p = open(chemin, encoding="utf-8", newline="").read()
    crlf = "\r\n" in p
    p = p.replace("\r\n", "\n")
    if "// <vocab>" in p:
        p = re.sub(r"    // <vocab>.*?// </vocab>\n", lambda m: niveau, p, flags=re.S)
    else:
        i = p.rindex("  ],\n});")
        p = p[:i] + niveau + p[i:]
    if crlf:
        p = p.replace("\n", "\r\n")
    open(chemin, "w", encoding="utf-8", newline="").write(p)
    print("%-12s %d mots en %d leçons, %d unités (%d mots déjà dans les leçons écrites)" % (langue, total_mots, total_lecons, len(unites), ignores))


for l in sys.argv[1:] or list(PREFIXES):
    generer(l)
