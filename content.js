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

  /* ---------- SALE ----------
     Shows a banner on every page and a second button on each program page.
     Turns itself off at the "ends" time. To stop it early, change on: true to on: false.
     To stop it for one program, delete that program's line under links.   */
  sale: {
    on: true,
    ends: "2027-01-15T00:00:00-05:00",   // midnight Eastern, end of Jan 14
    banner: "Buy any program, get a free Logo Tee.",
    bannerNote: "$5 US shipping. Ends Jan 14, while supplies last.",
    button: "Get it with a free tee",
    note: "Free Spainhour Bros Logo Tee in black, gray or white, sizes M–XXL. $5 flat US shipping. Ends Jan 14, while supplies last.",
    links: {
      "SIZE": "https://buy.stripe.com/3cI4gz55c8Nz7fy0rO5EY05",
      "Big 6": "https://buy.stripe.com/00w28r69g6Fr7fycaw5EY06",
      "Summer Arc": "https://buy.stripe.com/eVqeVd55cfbXeI0fmI5EY07",
      "Foundational Strength": "https://buy.stripe.com/aFabJ10OW2pbeI0b6s5EY08",
      "Season of Strength": "https://buy.stripe.com/00wbJ10OW2pbdDW1vS5EY09",
    },
  },

  /* ---------- PROGRAMS ----------
     Each program gets its own page (click its card). Fields:
     name:      program name (also printed on the cover)
     tag:       small orange line above the name
     desc:      one-line description (card + top of its page)
     price:     price without the $
     link:      checkout link (Stripe / GoDaddy pay link). Leave "" to show "Coming soon".
     ---- program page extras (leave "" or [ ] to hide) ----
     length, days, level, equipment:  "At a glance" boxes
     about:     longer description. Start a new paragraph with \n\n
     phases:    list of { name: "Phase 1", weeks: "Weeks 1–3", focus: "optional note" },
     includes:  "What you get" list. Leave [ ] to use the standard list.          */
  programs: [
    {
      name: "SIZE", tag: "Strength & hypertrophy", price: "29.99", link: "https://buy.stripe.com/3cIeVd0OWfbXarK6Qc5EY00",
      desc: "A 6-week progressive training block.",
      length: "6 Weeks", days: "5", level: "Intermediate", equipment: "Full Gym Access",
      about: "SIZE is a strength and hypertrophy program built as a 6-week progressive training block. Every workout lays out the exercises, sets, reps and tempo week by week, so you always know exactly what to do.",
      phases: [
        { name: "Phase 1", weeks: "Weeks 1–3" },
        { name: "Phase 2", weeks: "Weeks 4–6" },
      ],
      includes: [],
    },
    {
      name: "Big 6", tag: "Strength & hypertrophy", price: "29.99", link: "https://buy.stripe.com/14A6oH8ho1l7arKdeA5EY01",
      desc: "Strength program built around six big lifts.",
      length: "3-6 Weeks", days: "3-6 days per week", level: "Intermediate", equipment: "Full Gym Access",
      about: "",
      phases: [],
      includes: [],
    },
    {
      name: "Summer Arc", tag: "Strength & conditioning", price: "29.99", link: "https://buy.stripe.com/aFa3cv8hoe7TbvOcaw5EY03",
      desc: "A summer training block to build strength and conditioning.",
      length: "4 Weeks", days: "5", level: "Intermediate", equipment: "Full Gym Access",
      about: "",
      phases: [],
      includes: [],
    },
    {
      name: "Foundational Strength", tag: "Basic Strength", price: "29.99", link: "https://buy.stripe.com/7sYfZheFM7JveI0b6s5EY02",
      desc: "Build your base on the fundamental lifts with simple, steady progressions.",
      length: "4 Weeks", days: "4", level: "Beginner", equipment: "Full Gym Access",
      about: "",
      phases: [],
      includes: [],
    },
    {
      name: "Season of Strength", tag: "Strength & hypertrophy", price: "29.99", link: "https://buy.stripe.com/cNi00jeFM6Fr8jCeiE5EY04",
      desc: "An 8-week hypertrophy & bodybuilding program.",
      length: "8 Weeks", days: "5-6", level: "Intermediate", equipment: "Full Gym Access",
      about: "Season of Strength is an 8-week strength and hypertrophy program split into two 4-week phases. The bench press, squat, deadlift and overhead press anchor the week, with accessory work built around them. Every workout lays out the exercises, sets and reps week by week, with tempo on the key lifts, so you always know exactly what to do.",
      phases: [
        { name: "Phase 1", weeks: "Weeks 1–4", focus: "6 days per week" },
        { name: "Phase 2", weeks: "Weeks 5–8", focus: "5 days per week" },
      ],
      includes: ["Day-by-day PDF program, one page per workout", "Sets and reps for every exercise, with tempo on key lifts", "A column to log your weights each week", "Instant download after checkout"],
    },
  ],

  /* ---------- APPAREL ----------
     photo: an image link (e.g. the Printify mockup link), or upload the image to GitHub next to index.html and put its exact file name here (e.g. "tee.jpg").
     Leave this list empty [ ] to show "Apparel drops soon".
     Example:
     { name: "Logo Tee", tag: "Black · S–2XL", desc: "Heavyweight cotton tee.", price: "28.00", link: "", photo: "tee.jpg" },  */
  apparel: [
    { name: "Spainhour Bros Strength Co. Training Hoodie", tag: "Hoodie", desc: "Training hoodie with the full Spainhour Bros Strength Co. logo.", price: "50.00", link: "https://spainhourbros.printify.me/product/32498478", photo: "https://images-api.printify.com/mockup/6aba9e4fdfd415816c0ba078/68053/99231/spainhour-bros-strength-co-training-hoodie.jpg?camera_label=front&revision=1790615186380&s=800" },
    { name: "SB Logo Athletic Training Hoodie", tag: "Hoodie", desc: "Athletic training hoodie with the SB logo.", price: "50.00", link: "https://spainhourbros.printify.me/product/32498386", photo: "https://images-api.printify.com/mockup/6aba9d8d80b481e6bc017464/68053/99231/sb-logo-athletic-training-hoodie.jpg?camera_label=front&revision=1790614977868&s=800" },
    { name: "Barbell Logo Training Hoodie", tag: "Hoodie", desc: "Training hoodie with the barbell logo.", price: "50.00", link: "https://spainhourbros.printify.me/product/32495477", photo: "https://images-api.printify.com/mockup/6aba84fac1696ad2d100972d/68053/99231/barbell-logo-training-hoodie.jpg?camera_label=front&revision=1790701826943&s=800" },
  ],

  /* Link to the full apparel store (shows a "Shop the full store" button under the apparel). Leave "" to hide. */
  apparelStore: "https://spainhourbros.printify.me/",

  /* ---------- INSTAGRAM ----------
     Full link to your Instagram page, e.g. "https://www.instagram.com/yourhandle/".
     Shows a "Follow Us On Instagram" button at the bottom of every page. Leave "" to hide it. */
  instagram: "https://www.instagram.com/spainhourbrosstrengthco/",

  /* ---------- ONLINE COACHING FORM ----------
     Your Formspree link, e.g. "https://formspree.io/f/abcd1234". Leave "" until you have one. */
  formEndpoint: "https://formspree.io/f/mrpkqgyy",

};
