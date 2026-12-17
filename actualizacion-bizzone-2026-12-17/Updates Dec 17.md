# Correo para BizzOne — actualizaciones 17-dic-2026



Thank you for the work so far. I reviewed the live site today. Home Worth as its own form, the CONTACTO button, the homepage titles, my About photo, the AEO questions, robots.txt, sitemap and llms.txt all look good.

Here is what is still missing or needs correction, all in one place:

## 1\. Photos for Sell and Invest

Buy and Rent have photos; Sell and Invest still show only the gradient hero, no photo.

* **Sell / Vender:** please use the attached photo `foto-sell-sold-1200x900.jpg` (my SOLD sign in front of a home I sold).
* **Invest / Invertir:** please use the attached photo `foto-invest-condos-1200x900.jpg` (GTA condos at sunset, no people).

## 2\. Calculator icons — same icons on Home and Calculators page

On the Home page all 4 calculators show the same generic gold calculator icon. On the Calculators page the icons are different (teal) and Purchase and Land Transfer Tax share the same bank/building icon.
Please use **one identifying icon per calculator, identical on Home and on the Calculators page**. I am attaching ready-to-use SVG icons in my brand gold (#CCA759) in the `iconos/` folder — please use those exact files:

* Mortgage / Hipotecaria: calculator or house with %
* Purchase / Compra: key or house with price tag
* CMHC Insurance / Seguro CMHC: shield (keep the current one)
* Land Transfer Tax / Impuesto de transferencia: document/receipt or government building — different from Purchase

## 3\. Market Watch cover still broken

In Resources (ES and EN) the November 2026 Market Watch card image still does not load; the PDF opens fine. This is the upload error from my December 15 brief. Please fix the upload and the cover image.

## 4\. Footer legal line — exact wording

The footer currently says "Realtor® con licencia en Ontario" / "Licensed Realtor® in Ontario". Please use this exact line, footer only, one language per view. 

* EN: "Licensed Realtor® en Ontario · © 2026 Javier Maldonado. All rights reserved. Javier Maldonado is a licensed Real Estate Salesperson with Avila Realty Group Inc., Brokerage. Commission rates, service fees, and rebates in Ontario are not fixed by law or by any real estate board."
* ES: "Licensed Realtor® en Ontario · © 2026 Javier Maldonado. Todos los derechos reservados. Javier Maldonado es agente inmobiliario con licencia de Avila Realty Group Inc., Brokerage. Las comisiones, honorarios y reembolsos inmobiliarios en Ontario no están fijados por ley ni por ninguna junta inmobiliaria."

## 5\. Principles cards (About) — one icon per card

The "Principles that guide my work with every client" cards all show the same check icon. Please give each card its own icon. I am attaching ready-to-use SVG icons in my brand gold (#CCA759) in the `iconos/` folder — please use those exact files:

1. Honesty about what you can afford → scale/balance
2. Clear numbers from day one → calculator/chart
3. No pressure → hand/pause or leaf
4. Education in your language → speech bubble/book
5. Legal protection → shield
6. Support through signing and beyond → handshake/key

## 6\. Spanish calculators page — translate the footnote and buttons

On /es/calculators the buttons say "OPEN" and the disclaimer is in English. Reminder of our rule: English and Spanish are never mixed in the same view. Buttons: "ABRIR". Disclaimer, exact Spanish text:
"Estas calculadoras son solo con fines educativos y no constituyen una aprobación hipotecaria, asesoría financiera ni una garantía de tasas o montos. Las tasas, términos, primas de seguro, impuestos y costos de cierre reales pueden variar según el prestamista, la aseguradora, el municipio y tu situación personal. Confirma siempre las cifras con tu profesional hipotecario, tu abogado y las autoridades correspondientes antes de tomar decisiones."
Please also check the other mixes I found: English testimonial and Previous/Next buttons on the Spanish home, and a Spanish testimonial on the English testimonials page. Each testimonial should appear in the language of the view.

## 7\. Still pending from the December 15 package

* **Services page is empty** ("coming soon") — the service cards are missing, including first-time buyer with the family-keys photo I sent.
* **Free Guides section is empty** in Resources — the guides are not listed; only the home form exists. I checked Admin: the Section dropdown now correctly says 'Guías gratis' / 'Mercado GTA' (thank you), and I see the 'Send this guide from home-page form' checkbox. One concern: its note says visitors 'receive it by email and see a download link' — my decision was **no direct download**, email only, so please remove the on-screen download link. I still need the step-by-step process to add/remove/update guides myself from Admin.
* **Admin Services is empty** ('No records found') and there is no photo management for Buy/Sell/Rent/Invest in Site Content (text fields only) — please add the service cards and the photo fields so I can manage photos myself.
* Please confirm **Google Search Console and Bing Webmaster Tools** are set up with the sitemap submitted, and send the short report of what was implemented for SEO/AEO.
* Please send the **booking screenshot/video** (confirmation screen with Google Calendar link + one validation message).
* Please confirm the **phone field is required** on the Home Worth and guide forms.
* Schema: the validator shows warnings (availableLanguage on WebSite, areaServed on Person) — please clean those up. Toronto is in the schema but missing from the Areas page cards.
* One addition: please set up **IndexNow** (key file at the root + ping on publish/update) so Bing learns about changes right away. The site is not WordPress, so this is in code. And please confirm robots.txt explicitly allows **OAI-SearchBot**.

Thanks,
Javier Maldonado
647-638-4303 · javiermaldonado.ca

