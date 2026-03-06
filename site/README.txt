CE TREBUIE SA-MI DAI DIN FIREBASE (si cum urci pe Netlify)

1) Din Firebase:
   - un "Service account private key" (fisier JSON).
     Firebase Console -> Project Settings -> Service accounts -> "Generate new private key".
   - (optional, recomandat) Firestore Database activ.

2) In Netlify -> Site settings -> Environment variables:
   - FIREBASE_SERVICE_ACCOUNT = (lipesti TOT JSON-ul din service account)
   - ADMIN_PASSWORD = parola ta (o alegi tu)

3) In Firestore:
   - creeaza baza (Firestore Database)
   - colectia va fi: operatii
   (se va crea automat la primul add, dar Firestore trebuie activ)

4) Deploy:
   - urci acest folder ca repo Git (sau drag&drop)
   - Netlify va detecta netlify.toml si functions.

Nota:
- In index.html parola de admin (PAROLA_ADMIN) ramane in cod (se vede de oricine).
  Daca vrei 100% securizat, urmatorul pas e Firebase Auth (admin login real).
