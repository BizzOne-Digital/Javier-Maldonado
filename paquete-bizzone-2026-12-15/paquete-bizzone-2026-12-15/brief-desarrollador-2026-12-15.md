# Website updates — javiermaldonado.ca (December 15, 2026)

Hi team,

Following up on the December 9 brief — the changes are live and look good: real testimonials, Actualidad in the menu, Spanish footer, About story. Here is everything in one place, organized.

## 1. Confirmations (close these points)
1. Calculators: **Home Worth is not a calculator** — please take it out of the calculators list. It becomes its own option, a valuation request form (see section 6). The remaining calculators stay as they are. There is no Affordability calculator and I am not asking for a new one at this time.
2. Spanish footer, second paragraph: approved as translated.
3. Brokerage name: accepted — it stays in the legal footer sentence and next to the Avila logo.

## 2. Fixes needed
1. **Upload error (priority):** in Admin → Resources, uploading a file (PDF or image) returns "Internal server error". The November Market Watch cover currently shows as a broken image because of this. Please fix the upload endpoint.
2. **Section labels:** in Add Resource, the Section dropdown shows "Buyer Resources" / "Seller Resources". Please rename them to match the public sections: **"Guías gratis"** and **"Mercado GTA"** (Buyer → Guías gratis, Seller → Mercado GTA).
3. **Button language:** on the About page in Spanish, a button still says "CONTACT" in English. Change it to **"Contacto"**. (Reminder of our rule: English and Spanish are never mixed in the same view; the EN | ES toggle switches the whole page.)

## 3. Booking verification
Please send a screenshot or short video of (a) the booking confirmation screen showing the Google Calendar link, and (b) one of the new friendly validation messages. I want to confirm both without submitting a test booking.

## 4. SEO and AEO
I also want the site ready for AEO (Answer Engine Optimization): being cited or recommended when people ask an AI assistant — ChatGPT, Gemini, Perplexity, Google's AI answers — for a Spanish-speaking realtor in Mississauga and Peel. I know no one can guarantee placement in AI answers; I am asking for the technical basics done properly, and a short report of what was implemented.

1. Confirm **Google Search Console** is set up, sitemap submitted, no indexing errors. If not set up, please set it up and let me know. Please also confirm **Bing Webmaster Tools** the same way.
2. Homepage title tags with local keywords:
   - ES: `Javier Maldonado | Realtor en Mississauga | Primera casa en el GTA`
   - EN: `Javier Maldonado | Realtor in Mississauga | First Home in the GTA`
3. RealEstateAgent schema: add **Toronto** to `areaServed` (currently Etobicoke, Mississauga, Milton, Brampton, Oakville).
4. Structured data, complete and valid: RealEstateAgent/LocalBusiness and Person (name, phone, service areas, languages English and Spanish, `sameAs` links to my Google Business Profile and social profiles), WebSite, BreadcrumbList, and Article on Market Watch and guide pages. FAQPage schema only where the questions and answers are visible on the page. Testimonials schema only from my real reviews — no invented ratings.
5. Crawlability for AI search: confirm `robots.txt` does not block the major AI search crawlers, the sitemap is reachable, and the key pages (home, services, guides, Mercado GTA, contact) render their main text without needing interaction. A simple `llms.txt` pointing to those key pages is welcome if it is quick to add.
6. Answer-first structure: service and guide pages should use clear headings phrased as the questions clients actually ask, with a short direct answer first and the detail after, one language per view as always. The exact copy is attached in `preguntas-respuestas-aeo.md` (9 questions in Spanish, the same 9 in English) — please place it in a visible questions-and-answers block on Services and/or Guides. If that block can be managed from Admin, even better.
7. Internal linking: guides and Market Watch posts link to the related service page and to contact, so both Google and AI assistants can follow what I do and where.

## 5. Photos (attached)
As you mentioned, the Buy, Sell, Rent and Invest pages need a small change on your side before photos can be added there. Please make that change so I can manage photos from Admin.
Attached, ready to use (under 500 KB each):
- `foto-1-familia-llaves-1200x900.jpg` → Services card: first-time buyer
- `foto-2-pareja-llaves-realtor-1200x900.jpg` → Services card: buying agent
- `foto-4-mano-llaves-1200x900.jpg` → rental card / rental guide cover
- `foto-5-about-javier-1200x1500.jpg` → About me page: my photo, portrait 1200×1500. Please place it on the About page (both languages) and keep me centered if you need to crop further.
If easier, you can place these yourselves; either way works for me.

## 6. Home Worth — valuation request form (not a calculator)
Home Worth is an option for a homeowner to find out what their home could be worth, and to be contacted by me. It is **not** a calculator and it should not show an instant automated value:
- Present it as its own card/option, separate from the calculators, and link to it from the Sell page if possible.
- Short form: **property address, name, email and phone number** (phone is required), an optional message field, and a consent checkbox (CASL).
- On submit, I receive the lead's information (address, name, email, phone, message, date) — by email notification and/or a list I can check in Admin, same as the guides below. I then prepare a personalized estimate and contact them myself.
- No instant value, range or automated estimate is shown on screen.

Please use this exact copy (one language at a time, matching the page the visitor used):

Card title:
- ES: "¿Cuánto vale tu casa?"
- EN: "What's your home worth?"

Card text:
- ES: "Déjame los datos de tu propiedad y te preparo una estimación personalizada, sin compromiso."
- EN: "Leave me your property details and I'll prepare a personalized estimate, no obligation."

Confirmation on screen:
- ES: "Listo. Recibí tu solicitud. Te contacto con tu estimación personalizada."
- EN: "Done. I received your request. I'll contact you with your personalized estimate."

## 7. Free guides — sent by email after lead capture
I want the free guides (Guías gratis) behind a short form, so I know who requests them. There is no direct download:
- The visitor enters **name, email and phone number** (phone is required), with a consent checkbox (CASL).
- Once they submit, the guide is **sent to their email** right away, with a short thank-you message for their trust. On screen, show a confirmation that the guide is on its way to their inbox.
- I want to be able to choose **which guide is sent** depending on the campaign, so please make the guide selection easy to change from Admin.
- I receive each lead's information (name, email, phone, which guide, date) — by email notification and/or a list I can check in Admin, whichever you recommend.
- The Market Watch under Mercado GTA stays open, no form.

Please use this exact copy (one language at a time, matching the page the visitor used):

Confirmation on screen:
- ES: "Listo. Tu guía va en camino a tu correo. Revisa tu bandeja de entrada."
- EN: "Done. Your guide is on its way to your email. Please check your inbox."

Email subject:
- ES: "Tu guía está aquí — gracias por tu confianza"
- EN: "Your guide is here — thank you for your trust"

Email body:
- ES: "Hola [nombre], gracias por tu confianza. Aquí va tu guía: [título de la guía]. Si tienes preguntas o quieres que lo veamos juntos, escríbeme. — Javier Maldonado, 647-638-4303"
- EN: "Hi [name], thank you for your trust. Here is your guide: [guide title]. If you have questions or would like to go through it together, write to me. — Javier Maldonado, 647-638-4303"

Most important for me: please explain the **process to manage the guides myself** — how I add a new guide, remove one, or update/improve an existing one from Admin, step by step. A short written guide or video is perfect. I want to be able to do this on my own going forward.

## 8. Note
I already published the November Market Watch myself from Admin → Resources; it is live under Mercado GTA in both languages and the View link works. Only its cover image is broken (see fix #1).

Thanks,
Javier Maldonado
647-638-4303 · javiermaldonado.ca
