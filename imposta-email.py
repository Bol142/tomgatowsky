#!/usr/bin/env python3
"""Inserisce il tuo indirizzo email al posto del segnaposto __EMAIL__ in tutto il sito.
Uso:  python3 imposta-email.py tuo@indirizzo.it
Eseguilo una volta sola, nella cartella del sito, prima di caricarlo su Aruba."""
import sys, os, re
if len(sys.argv) != 2 or not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", sys.argv[1]):
    sys.exit("Uso: python3 imposta-email.py tuo@indirizzo.it")
n = 0
for root, _, files in os.walk("."):
    for f in files:
        if f.endswith((".html", ".php", ".js", ".txt", ".xml")):
            p = os.path.join(root, f); s = open(p, encoding="utf-8").read()
            if "__EMAIL__" in s:
                open(p, "w", encoding="utf-8").write(s.replace("__EMAIL__", sys.argv[1])); n += 1
print("Aggiornati", n, "file. Ora puoi cancellare imposta-email.py e caricare il sito.")
