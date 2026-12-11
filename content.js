/* =====================================================================
   SPAINHOUR BROS STRENGTH CO. — WEBSITE CONTENT
   This is the only file you need to edit to change the site.

   RULES (so nothing breaks):
   • Keep text inside "double quotes".
   • Keep the comma at the end of each line/item.
   • Prices are just numbers in quotes, e.g. "29.99"
   • To remove an item, delete its whole { ... }, line.
   • To add an item, copy an existing { ... }, line and change it.
   After you commit, the live site updates in 1–2 minutes.
   ===================================================================== */

window.SITE = {

  /* ---------- HOME PAGE ---------- */
  headline: "Strength That",          // white part of the big headline
  headlineAccent: "Carries.",         // orange part of the big headline
  about: "Spainhour Bros Strength Co. is built on collegiate strength and conditioning experience. We write straightforward, proven training for athletes and everyday lifters who want to get stronger, move better and stay that way.",

  /* ---------- PROGRAMS ----------
     name:  program name (also printed on the cover)
     tag:   small orange line above the name
     desc:  short description
     price: price without the $
     link:  checkout link (Stripe / GoDaddy pay link). Leave "" to show "Coming soon".  */
  programs: [
    { name: "SIZE",                  tag: "6-week training block", desc: "A progressive hypertrophy block with sets, reps and tempo laid out day by day.", price: "29.99", link: "" },
    { name: "Big 6",                 tag: "PDF program",           desc: "Strength program built around six big lifts.",                                   price: "29.99", link: "" },
    { name: "Summer Arc",            tag: "PDF program",           desc: "A summer training block to build strength and conditioning.",                     price: "29.99", link: "" },
    { name: "Foundational Strength", tag: "PDF program",           desc: "Build your base on the fundamental lifts with simple, steady progressions.",      price: "29.99", link: "" },
  ],

  /* ---------- APPAREL ----------
     photo: upload the image to GitHub next to index.html, then put its exact file name here (e.g. "tee.jpg").
     Leave this list empty [ ] to show "Apparel drops soon".
     Example:
     { name: "Logo Tee", tag: "Black · S–2XL", desc: "Heavyweight cotton tee.", price: "28.00", link: "", photo: "tee.jpg" },  */
  apparel: [
  ],

  /* ---------- ONLINE COACHING FORM ----------
     Your Formspree link, e.g. "https://formspree.io/f/abcd1234". Leave "" until you have one. */
  formEndpoint: "",

};
