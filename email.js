/* INDIRIZZO EMAIL DEL SITO: modifica solo questa riga.
   Compare come link cliccabile (apre l'app di posta) in Contatti, Privacy e Note legali. */
const EMAIL = "INSERISCI-QUI-LA-TUA-EMAIL";

document.querySelectorAll("[data-mail]").forEach(function (el) {
  if (EMAIL.indexOf("@") < 0) return;
  el.textContent = EMAIL;
  if (el.tagName === "A") {
    var s = el.getAttribute("data-subject");
    el.href = "mailto:" + EMAIL + (s ? "?subject=" + encodeURIComponent(s) : "");
  }
});
