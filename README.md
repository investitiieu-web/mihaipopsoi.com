# mihaipopsoi.com

Site de candidatură: Mihai Popșoi, candidat al Republicii Moldova la funcția de Președinte al Adunării Generale a ONU, sesiunea a 82-a (2027–2028).

Site static, fără dependențe. Trei limbi: engleză (`/`), franceză (`/fr/`), română (`/ro/`). Fiecare limbă are pagina principală și pagina cu declarația de viziune integrală (`/vision-statement/`, `/ro/vision-statement/`, `/fr/vision-statement/`).

Textele de program (viziune, priorități, leadership) provin din declarația oficială de viziune „Uniți prin Cartă. Rezultate pentru toți.”. Versiunea oficială transmisă statelor membre este în engleză; declarația integrală este tradusă (traducere de lucru) și în română (`src/content/statement.ro.mjs`) și franceză (`src/content/statement.fr.mjs`), fiecare pagină purtând o notă care precizează acest lucru.

## Structura

```
site/                 ← folderul care se publică (HTML, CSS, JS, imagini, PDF-uri)
src/
  content/en.mjs      ← toate textele în engleză
  content/fr.mjs      ← toate textele în franceză
  content/ro.mjs      ← toate textele în română
  config.mjs          ← adresa site-ului, limbile, comutatorul „draft”
  data/states.mjs     ← cele 193 de state membre și geometria sălii (193 de locuri)
  build.mjs           ← generează paginile HTML din texte
  serve.mjs           ← server local pentru previzualizare
```

`site/assets/css/site.css` și `site/assets/js/site.js` se editează direct. Paginile `index.html` se generează: nu le editați de mână, modificările se pierd la următorul build.

## Design

Tema urmează Modelul Unitar de Design al Republicii Moldova (AGE, https://mud.egov.md): fontul Onest, scara de albastru „blue-sky” (principal `#0058D2`, suprafețe `#E8F0FB`), butoane-pastilă, raze de 12, 16 și 32 px, suprafețe plate. Tokenii sunt în capul fișierului `site/assets/css/site.css`, cu numele din MUD.

Singurul motiv grafic este sala Adunării Generale: 193 de puncte egale, câte unul pentru fiecare stat membru, cu tribuna în centru.

Animațiile (intrarea din hero, apariția blocurilor la derulare, timeline-ul din CV, umplerea sălii rând cu rând, bara de progres din antet) sunt decorative: pagina este completă fără JavaScript, iar cu „reduce motion” activat în sistem nu rulează deloc.

## Cum modific un text

1. Deschideți `src/content/en.mjs` (sau `fr.mjs`, `ro.mjs`) și schimbați textul dintre ghilimele.
2. Regenerați paginile:

```bash
node src/build.mjs
```

3. Previzualizați local la http://localhost:4173:

```bash
node src/serve.mjs
```

## Înainte de lansare

Site-ul este acum în regim de lucru: afișează o bandă „Draft” și le cere motoarelor de căutare să nu-l indexeze.

- [x] Textele de program (viziune, priorități, leadership) preluate din declarația oficială de viziune.
- [ ] Biografia, secțiunea „Moldova” și textele de contact — rămân propuneri de lucru, de verificat/aprobat.
- [ ] Secțiunea „Susțineri” (endorsements) completată cu mesaje reale confirmate (acum este goală intenționat; nu se inventează susțineri).
- [ ] Traducerile RO și FR ale declarației integrale sunt traduceri de lucru — de verificat/aprobat oficial (engleza rămâne versiunea transmisă statelor membre).
- [ ] Citatul de la Summitul viitorului verificat cu procesul-verbal A/79/PV.4.
- [ ] Cifrele din secțiunea „Moldova” reverificate la zi (refugiați UNHCR, mandatul în Consiliul pentru Drepturile Omului).
- [ ] Datele de contact din `contact.blocks` confirmate. Cele ale Misiunii de la New York provin din listele Protocolului ONU (decembrie 2026); adresa, telefonul și e-mailul de presă ale MAE provin din copii arhivate ale mfa.gov.md (2025–2026), fiindcă site-ul nu răspundea la data verificării. Recomandat: o adresă de e-mail a campaniei pe domeniul propriu.
- [ ] Fotografii suplimentare (de exemplu la tribuna Adunării Generale) cu drept de utilizare confirmat.
- [x] Declarația de viziune integrală publicată pe site (`/vision-statement/`). Opțional: și un PDF descărcabil în `site/assets/docs/`.
- [ ] Fonturile găzduite local în loc de Google Fonts, dacă se dorește evitarea apelurilor către terți (GDPR).
- [ ] Domeniul `mihaipopsoi.com` înregistrat și legat de găzduire.
- [ ] În `src/config.mjs`: `draft: false`, apoi `node src/build.mjs`.

## Publicare

Conținutul folderului `site/` se încarcă pe orice găzduire statică (Cloudflare Pages, Netlify, GitHub Pages, un server propriu). Nu este nevoie de bază de date sau de server de aplicații.

## Adăugarea unei limbi

1. Copiați `src/content/en.mjs` în, de exemplu, `es.mjs` și traduceți.
2. Adăugați limba în `src/config.mjs` și importul în `src/build.mjs`.
3. Pentru numele statelor din sala celor 193, adăugați excepțiile necesare în `OVERRIDES` din `src/data/states.mjs`.

Pentru Adunarea Generală contează toate cele șase limbi oficiale (arabă, chineză, engleză, franceză, rusă, spaniolă). Minimul recomandat: site-ul în engleză și franceză, iar declarația de viziune și CV-ul în toate șase.

## Reguli de respectat

- Fără emblema ONU sau imitații ale ei: folosirea emblemei și a numelui este restricționată (rezoluția 92 (I) a Adunării Generale).
- Fără politică internă și fără poziții naționale pe teme care divizează: Președintele Adunării Generale servește toate cele 193 de state.
- Fiecare cifră are o sursă. Fiecare citat are dată și loc.
