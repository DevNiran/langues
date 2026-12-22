// Petits utilitaires d'interface.
(function () {
  function echapper(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function enLigne(s) {
    return echapper(s)
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.+?)\*/g, "<em>$1</em>");
  }

  // Cartes de lettres : « :: lettre | son | texte à dire | légende | mention » (une par ligne) ; « --- » sépare les étapes d'une fiche.
  // Mini-Markdown : ## / ### titres, - listes, | tableaux |, **gras**, *italique*, paragraphes.
  function markdown(texte) {
    const lignes = String(texte || "").split("\n");
    let html = "", i = 0;
    while (i < lignes.length) {
      const l = lignes[i].trim();
      if (!l) { i++; continue; }
      if (l.startsWith("### ")) { html += "<h4>" + enLigne(l.slice(4)) + "</h4>"; i++; continue; }
      if (l.startsWith("## ")) { html += "<h3>" + enLigne(l.slice(3)) + "</h3>"; i++; continue; }
      if (l.startsWith("- ")) {
        html += "<ul>";
        while (i < lignes.length && lignes[i].trim().startsWith("- ")) { html += "<li>" + enLigne(lignes[i].trim().slice(2)) + "</li>"; i++; }
        html += "</ul>"; continue;
      }
      if (l === "---") { html += "<hr>"; i++; continue; }
      if (l.startsWith(":: ")) {
        let nb = 0;
        while (i + nb < lignes.length && lignes[i + nb].trim().startsWith(":: ")) nb++;
        html += "<div class=\"cartes-lettres" + (nb === 4 || nb === 2 ? " par-deux" : "") + "\">";
        while (i < lignes.length && lignes[i].trim().startsWith(":: ")) {
          const [lettre, son, dit, legende, mention] = lignes[i].trim().slice(3).split("|").map((c) => c.trim());
          html += "<div class=\"carte-lettre\"><span class=\"glyphe\">" + (dit === lettre ? "<em>" + echapper(lettre) + "</em>" : echapper(lettre)) + "</span><span class=\"son\">" + echapper(son) + "</span>"
            + "<span class=\"legende\">" + (dit === lettre ? "" : "<em>" + echapper(dit) + "</em> ") + enLigne(legende || "") + "</span>" + (mention ? "<span class=\"mention\">" + echapper(mention) + "</span>" : "") + "</div>";
          i++;
        }
        html += "</div>"; continue;
      }
      if (l.startsWith("|")) {
        const rangs = [];
        while (i < lignes.length && lignes[i].trim().startsWith("|")) { rangs.push(lignes[i].trim()); i++; }
        const cellules = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
        html += "<div class=\"tableau\"><table>";
        rangs.forEach((r, k) => {
          if (/^\|?\s*:?-+/.test(r)) return;
          const balise = k === 0 ? "th" : "td";
          html += "<tr>" + cellules(r).map((c) => "<" + balise + ">" + enLigne(c) + "</" + balise + ">").join("") + "</tr>";
        });
        html += "</table></div>"; continue;
      }
      const para = [];
      while (i < lignes.length && lignes[i].trim() && !/^(##|- |\||:: |---$)/.test(lignes[i].trim())) { para.push(lignes[i].trim()); i++; }
      html += "<p>" + enLigne(para.join(" ")) + "</p>";
    }
    return html;
  }

  function melanger(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  // Crée un élément : el("button", {class: "x", onclick: fn}, "texte", enfant…)
  function el(tag, attrs, ...enfants) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (k === "html") n.innerHTML = v;
      else n.setAttribute(k, v === true ? "" : v);
    }
    for (const e of enfants.flat()) if (e != null && e !== false) n.append(e.nodeType ? e : String(e));
    return n;
  }

  function aujourdhui(t) {
    const d = new Date(t == null ? Date.now() : t);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  // « bonjour / salut » → ["bonjour", "salut"]
  function variantes(s) { return String(s || "").split(" / ").map((x) => x.trim()).filter(Boolean); }

  // Cyrillique → lettres latines (translittération simple, sans signe mou ni dur) : « Здравствуйте » → « Zdravstvuyte ».
  const CYR = { а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "zh", з: "z", и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p",
    р: "r", с: "s", т: "t", у: "u", ф: "f", х: "kh", ц: "ts", ч: "ch", ш: "sh", щ: "shch", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya" };
  function cyrillique(texte) {
    const s = String(texte || "");
    let res = "";
    for (let i = 0; i < s.length; i++) {
      const c = s[i], l = c.toLowerCase();
      if (!(l in CYR)) { res += c; continue; }
      let r = CYR[l];
      if (l === "е") { const p = (s[i - 1] || "").toLowerCase(); if (!/[а-яё]/.test(p) || "аеёиоуыэюяьъ".includes(p)) r = "ye"; }
      if (c !== l && r) r = r[0].toUpperCase() + r.slice(1);
      res += r;
    }
    return res;
  }

  App.outils = { echapper, markdown, melanger, el, aujourdhui, variantes, cyrillique };
})();
