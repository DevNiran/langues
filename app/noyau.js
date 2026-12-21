// Espace de noms de l'application et registre du contenu des cours.
window.App = window.App || {};
App.vues = App.vues || {};

(function () {
  const langues = [];
  const parcours = {};
  const lecons = {};
  const audios = {};
  const dictionnaires = {};
  const fiches = {};

  window.Cours = {
    langues(liste) { langues.splice(0, langues.length, ...liste); },
    parcours(langueId, def) { parcours[langueId] = def; },
    lecon(langueId, def) {
      lecons[langueId] = lecons[langueId] || {};
      lecons[langueId][def.id] = def;
    },
    // Enregistrements audio : { texte: fichier }. audio/index.js (leçons) et audio/dico.js (mots du dictionnaire) s'additionnent.
    audio(langueId, table) { audios[langueId] = Object.assign(audios[langueId] || {}, table); },
    obtenirAudio(langueId) { return audios[langueId] || {}; },
    // Dictionnaire langue → français : [[mot, traduction, nature, romanisation?], …] (cours/<langue>/dictionnaire.js).
    dictionnaire(langueId, liste) { dictionnaires[langueId] = liste; },
    obtenirDictionnaire(langueId) { return dictionnaires[langueId] || null; },
    // Fiches de grammaire par thème : { cle: "# Titre\ntexte" } (cours/<langue>/fiches.js).
    fiches(langueId, table) { fiches[langueId] = table; },
    obtenirFiches(langueId) { return fiches[langueId] || {}; },
    obtenirLangues() { return langues.slice(); },
    obtenirParcours(langueId) { return parcours[langueId]; },
    obtenirLecon(langueId, leconId) { return (lecons[langueId] || {})[leconId]; },
  };
})();
