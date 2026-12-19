// Validation du format d'un fichier de leçon.
(function () {
  const TYPES = ["qcm", "traduction", "ordre", "trous", "ecoute", "dictee", "paires"];

  function validerLecon(def) {
    const err = [];
    if (!def || typeof def !== "object") return ["La leçon est vide."];
    if (!def.id) err.push("Champ « id » manquant.");
    if (!def.titre) err.push("Champ « titre » manquant.");
    const vocab = def.vocabulaire || [];
    if (!vocab.length) err.push("Aucun mot de vocabulaire.");
    const vus = new Set();
    vocab.forEach((v, i) => {
      if (!v.id || !v.en || !v.fr) err.push("Vocabulaire " + i + " : id, en et fr sont obligatoires.");
      if (vus.has(v.id)) err.push("Vocabulaire " + i + " : identifiant en double « " + v.id + " ».");
      vus.add(v.id);
    });
    (def.exercices || []).forEach((ex, i) => {
      const p = "Exercice " + i + " (" + ex.type + ") : ";
      if (!TYPES.includes(ex.type)) { err.push(p + "type inconnu."); return; }
      if (ex.type === "qcm" || ex.type === "ecoute") {
        if (!ex.reponse) err.push(p + "réponse manquante.");
        else if (!(ex.options || []).includes(ex.reponse)) err.push(p + "la réponse ne figure pas dans les options.");
      } else if (ex.type === "paires") {
        if (!(ex.paires || []).length) err.push(p + "aucune paire.");
      } else {
        if (!(ex.reponses || []).filter(Boolean).length) err.push(p + "aucune réponse acceptée.");
      }
      if ((ex.type === "ecoute" || ex.type === "dictee") && (!ex.audio || !ex.traduction))
        err.push(p + "les champs « audio » et « traduction » sont obligatoires.");
      if (ex.type === "traduction" && ex.sens !== "fr-en" && ex.sens !== "en-fr") err.push(p + "sens invalide.");
      if (ex.type === "ordre") {
        const cle = (s) => s.split(" ").filter(Boolean).sort().join(" ");
        const mots = cle((ex.mots || []).join(" "));
        (ex.reponses || []).forEach((r) => { if (cle(r) !== mots) err.push(p + "la réponse « " + r + " » n'utilise pas exactement les mots donnés."); });
      }
    });
    return err;
  }

  App.validation = { TYPES, validerLecon };
})();
