Cours.lecon("laotien", {
  id: "a1-u02-l01",
  titre: "Lire les tons",
  objectifs: ["Connaître les six tons de Vientiane", "Trouver le ton d'une syllabe", "Lire les signes ◌່ et ◌້"],
  vocabulaire: [
    { id: "lo.maa", en: "ມາ", rom: "máa", fr: "venir", note: "Consonne basse, sans signe : ton haut." },
    { id: "lo.maa-2", en: "ໝາ", rom: "mǎa", fr: "chien", note: "Consonne haute, sans signe : ton montant." },
    { id: "lo.maa-3", en: "ມ້າ", rom: "mâa", fr: "cheval", note: "Signe ◌້ avec une consonne basse : ton descendant." },
    { id: "lo.paa", en: "ປາ", rom: "pàa", fr: "poisson", note: "Consonne moyenne, sans signe : ton bas." },
    { id: "lo.paa-2", en: "ປ່າ", rom: "paa", fr: "forêt", note: "Signe ◌່ : toujours ton moyen." },
    { id: "lo.paa-3", en: "ປ້າ", rom: "pâa", fr: "tante (aînée)", note: "Signe ◌້ avec une consonne moyenne : ton descendant." },
    { id: "lo.khao", en: "ເຂົ້າ", rom: "khȁo", fr: "riz", note: "Signe ◌້ avec une consonne haute : ton bas descendant." },
    { id: "lo.khao-2", en: "ເຂົາ", rom: "khǎo", fr: "ils / eux ; colline", note: "Consonne haute, sans signe : ton montant." },
    { id: "lo.kai-2", en: "ໃກ້", rom: "kâi", fr: "près" },
    { id: "lo.kai-3", en: "ໄກ", rom: "kài", fr: "loin", note: "ໃກ້ (kâi) et ໄກ (kài) sont contraires et ne diffèrent que par le ton !" },
    { id: "lo.kai", en: "ໄກ່", rom: "kai", fr: "poulet" },
    { id: "lo.khai", en: "ໄຂ່", rom: "khai", fr: "œuf" },
  ],
  romanisation: {"ໝາມາ": "mǎa máa", "ໝາ": "mǎa", "ມາ": "máa", "ໝາ ມາ": "mǎa máa", "ມ້າກັບໝາ": "mâa káp mǎa", "ມ້າ": "mâa", "ກັບ": "káp", "ມ້າ ກັບ ໝາ": "mâa káp mǎa", "ໄກ່ຢູ່ໃກ້": "kai yuu kâi", "ໄກ່": "kai", "ຢູ່": "yuu", "ໃກ້": "kâi", "ໄກ່ ຢູ່ ໃກ້": "kai yuu kâi", "ປາກັບເຂົ້າ": "pàa káp khȁo", "ປາ": "pàa", "ເຂົ້າ": "khȁo", "ປາ ກັບ ເຂົ້າ": "pàa káp khȁo"},
  grammaire: `## Pourquoi c'est important
Changer le ton, c'est changer de mot : *ມາ* (máa) venir, *ໝາ* (mǎa) chien, *ມ້າ* (mâa) cheval.

## Les six tons
| Accent | Ton | Exemple |
|---|---|---|
| a | moyen, plat | *ປ່າ* (paa) forêt |
| à | bas | *ປາ* (pàa) poisson |
| á | haut | *ມາ* (máa) venir |
| ǎ | montant | *ໝາ* (mǎa) chien |
| â | descendant | *ມ້າ* (mâa) cheval |
| ȁ | bas descendant | *ເຂົ້າ* (khȁo) riz |

## Trouver le ton
Regardez d'abord s'il y a un **signe**, puis la **classe** de la consonne.

| Consonne | Sans signe | ◌່ | ◌້ |
|---|---|---|---|
| haute | montant ǎ | moyen a | bas desc. ȁ |
| moyenne | bas à | moyen a | descendant â |
| basse | haut á | moyen a | descendant â |

## Les syllabes « fermées »
Une syllabe qui finit par **k, t, p**, ou par une voyelle courte seule, suit une autre règle :

| Consonne | Voyelle courte | Voyelle longue |
|---|---|---|
| haute ou moyenne | haut á | bas descendant ȁ |
| basse | moyen a | descendant â |

*ຮັກ* (hak) aimer, *ມາກ* (mâak) beaucoup (soutenu), *ປາກ* (pȁak) bouche.

## Faut-il tout savoir par cœur ?
Non. Les accents de la lecture vous donnent toujours le ton. Et il **varie d'une région à l'autre** : ce cours suit Vientiane, la capitale.`,
  exercices: [
    { type: "paires", paires: [["ໝາ", "chien"], ["ປາ", "poisson"], ["ມາ", "venir"], ["ໄກ", "loin"]] },
    { type: "qcm", consigne: "Quel est le ton d'une syllabe avec le signe ◌່ ?", question: "ປ່າ, ໄກ່, ໄຂ່", options: ["moyen, dans tous les cas", "haut", "ça dépend de la consonne"], reponse: "moyen, dans tous les cas", explication: "C'est la règle la plus simple : ◌່ = ton moyen.", sansRom: true },
    { type: "traduction", sens: "en-fr", question: "ໝາມາ", reponses: ["Le chien vient. / Un chien vient. / Le chien arrive. / Un chien arrive."] },
    { type: "ecoute", audio: "ມ້າກັບໝາ", traduction: "un cheval et un chien", options: ["ມ້າກັບໝາ", "ໝາມາ", "ໄກ່ຢູ່ໃກ້"], reponse: "ມ້າກັບໝາ" },
    { type: "ordre", question: "Le poulet est près.", mots: ["ໄກ່", "ຢູ່", "ໃກ້"], reponses: ["ໄກ່ ຢູ່ ໃກ້"] },
    { type: "paires", paires: [["ມ້າ", "cheval"], ["ເຂົ້າ", "riz"], ["ໃກ້", "près"], ["ໄຂ່", "œuf"]] },
    { type: "traduction", sens: "en-fr", question: "ປາກັບເຂົ້າ", reponses: ["du poisson et du riz / le poisson et le riz / poisson et riz"] },
    { type: "traduction", sens: "fr-en", question: "Le chien vient.", reponses: ["ໝາມາ"] },
    { type: "qcm", consigne: "Quel est le ton de ce mot ?", question: "ໝາ", options: ["montant", "haut", "bas"], reponse: "montant", explication: "ໝ est une consonne haute : sans signe, ton montant.", sansRom: true },
    { type: "qcm", consigne: "Quel est le ton de ce mot ?", question: "ມາ", options: ["haut", "montant", "bas"], reponse: "haut", explication: "ມ est une consonne basse : sans signe, ton haut.", sansRom: true },
    { type: "traduction", sens: "fr-en", question: "un cheval et un chien", reponses: ["ມ້າກັບໝາ"] },
    { type: "dictee", audio: "ໄກ່ຢູ່ໃກ້", traduction: "Le poulet est près.", reponses: ["ໄກ່ຢູ່ໃກ້"] },
    { type: "trous", question: "ມ້າກັບ___ (un cheval et un chien)", indice: "chien", reponses: ["ໝາ"] },
    { type: "traduction", sens: "fr-en", question: "du poisson et du riz", reponses: ["ປາກັບເຂົ້າ"] },
  ],
});
