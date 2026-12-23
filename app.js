// =========================================================
// DATOS DE EJEMPLO
// Edita estas listas para cambiar lo que se ve en pantalla.
// Las imágenes están en la carpeta img/
// =========================================================
const IMG = {
  logo:      "img/retailer-thumb.png?v=8",
  comet:     "img/flyer-comet.jpg",
  coop:      "img/flyer-coop.jpg",
  unieuro:   "img/flyer-unieuro.jpg",
  loacker:   "img/product-loacker.jpg",
  adventuros:"img/product-adventuros.jpg",
  map1:      "img/map-1.jpg",
  map2:      "img/map-2.jpg",
  offers:    "img/artwork-youroffers.png",
};

// Pestañas de categoría (carouselTabCategories)
const categorieTabs = ["Featured", "Supermarkets", "Discount", "Electronics", "Home & Personal Care",
  "DIY", "Furniture", "Automotive", "Health & Wellness", "Baby & Toys", "Pets",
  "Sports & Fashion", "Banking & Insurance", "Travel", "Restaurants", "Services"];

// Stories (carouselStories): nombre del retailer, logo y estado
// estado = "sponsored-unread" | "sponsored" | "unread" | "read"
const stories = [
  ["MediaWorld", "mediaworld", "sponsored-unread"], ["Conad", "conad", "sponsored-unread"],
  ["Carrefour", "carrefour", "unread"], ["Unieuro", "unieuro", "unread"],
  ["Coop", "coop", "read"], ["Penny", "penny", "read"], ["Euronics", "euronics", "read"],
  ["Pam", "pam", "read"], ["Lidl", "lidl", "read"], ["Esselunga", "esselunga", "read"],
  ["Trony", "trony", "read"], ["Tigotà", "tigota", "read"],
].map(([nome, logo, stato]) => ({ nome, logo: `img/stories/${logo}.png`, stato }));

// Un folleto: imagen, retailer, distancia y etiqueta (tag: "nuovo" | "arrivo" | null)
const f = (img, tag = "nuovo", retailer = "Retailer") => ({ img, tag, retailer, distanza: "978 m" });

// Folletos de los retailers favoritos (bloque "Your favorites" de la Home)
const favoriti = [
  { img: "img/flyer-picked-lidl.jpg", logo: "img/logos/lidl.png", retailer: "Lidl", distanza: "978 m",  tag: null, viewer: "lidl" },
  { img: "img/flyer-picked-coop.jpg", logo: "img/logos/coop.png", retailer: "Coop", distanza: "1.5 km", tag: "nuovo" },
  { img: "img/flyer-fav-coop-2.jpg",  logo: "img/logos/coop.png", retailer: "Coop", distanza: "1.5 km", tag: "scade" },
  { img: "img/flyer-fav-coop-3.jpg",  logo: "img/logos/coop.png", retailer: "Coop", distanza: "1.5 km", tag: null },
];

// Un folleto con todos sus datos: imagen, retailer, distancia, etiqueta y logo
// (tag: "nuovo" | "arrivo" | "scade" | "scade5" | null)
const H = n => `img/home/${n}.jpg`;                 // folletos nuevos de la Home
const LG = n => `img/home/logo-${n}.png`;           // logos nuevos de la Home
const LOGOS = { unieuro: "img/logos/unieuro.png", lidl: "img/logos/lidl.png", coop: "img/logos/coop.png", pam: "img/logos/pam.png" };
const fc = (img, retailer = "Retailer", distanza = "978 m", tag = "nuovo", logo = null) => ({ img, retailer, distanza, tag, logo });

// Secciones de la Home, en el mismo orden que el diseño de Figma (HOME (EN), 36:2056)
// swipe: true = muestra el aviso "Swipe" encima del carrusel hasta que se desliza
const sezioni = [
  // Figma 46:4888 — "Your favourites". "Discover more" lleva a la página Favorites
  { tipo: "carousel", titolo: "Your favorites", icono: "heartFill", link: "Discover more", goto: "favorites",
    items: favoriti },

  // Figma 36:2080 — rejilla de 2 columnas (el anuncio nativo va en la posición 6)
  { tipo: "grid", items: [
    fc(H("g-unieuro"), "Unieuro", "978 m", "nuovo", LOGOS.unieuro),
    fc(H("g-aldi"), "Aldi", "2.6 km", null, LG("aldi")),
    { ...fc(H("g-lidl"), "Lidl", "1.9 km", "nuovo", LOGOS.lidl), viewer: "lidl" },
    fc(H("g-kik"), "Kik", "7.8 km", null, LG("kik")),
    fc(H("g-pampers"), "Pampers", "740 m", null, LG("pampers")),
    { pub: true },
    fc(H("g-penny"), "Penny", "1.8 km", null, LG("penny")),
    fc(H("g-eurospin"), "Eurospin", "4.7 km", null, LG("eurospin")),
    fc(H("g-pam"), "Pam", "1.4 km", null, LOGOS.pam),
    fc(H("g-penny2"), "Penny", "1.8 km", "nuovo", LG("penny")),
    fc(H("g-conad"), "Conad", "3.4 km", "scade5", LG("conad")),
    fc(H("g-sigma"), "Sigma", "1.8 km", null, LG("sigma")),
    fc(H("g-coop"), "Coop", "423 m", "nuovo", LOGOS.coop),
    fc(H("g-trony"), "Trony", "600 m", "nuovo", LG("trony")),
  ] },

  // Figma 36:2101 — dos filas
  { tipo: "carousel2", titolo: "Most read this week", swipe: true,
    items: Array.from({ length: 10 }, () => fc(IMG.unieuro)) },

  // Figma 36:2112
  { tipo: "carousel", titolo: "Black Friday", swipe: true,
    items: [
      fc(H("bf-unieuro"), "Unieuro", "618 m", null, LOGOS.unieuro),
      fc(H("bf-mediaworld"), "MediaWorld", "2.5 km", "nuovo", LG("mediaworld")),
      fc(H("bf-medimarket"), "Medi - Market", "558 m", null, LG("medimarket")),
      fc(H("bf-md"), "MD", "3.1 km", null, LG("md")),
    ] },

  // Figma 36:2119
  { tipo: "carousel", titolo: "Flyers for your shopping", swipe: true,
    items: Array.from({ length: 4 }, () => fc(IMG.unieuro)) },

  // Figma 36:2126
  { tipo: "carousel", titolo: "Top tech deals", swipe: true,
    items: [
      fc(H("bf-unieuro"), "Unieuro", "618 m", null, LOGOS.unieuro),
      fc(H("tt-expert"), "Expert", "675 m", "nuovo"),
      fc(H("tt-unieuro2"), "Unieuro", "618 m", null, LOGOS.unieuro),
      fc(H("tt-trony"), "Trony", "978 m", "nuovo", LG("trony")),
    ] },

  // Figma 36:2133
  { tipo: "carousel", titolo: "Sneak peek offers", link: "Learn more",
    items: [fc(IMG.unieuro, "Retailer", "978 m", "arrivo"), fc(IMG.unieuro), fc(IMG.unieuro), fc(IMG.unieuro)] },

  // Figma 36:2139
  { tipo: "offerte", titolo: "Your offers" },

  // Figma 36:2145
  { tipo: "negozi", titolo: "Stores near you",
    items: [
      ["Unieuro", "1.7 km"], ["MediaWorld", "3.2 km"], ["Penny", "1.4 km"], ["Tecnomat", "5.2 km"], ["Bimbo Store", "4.1 km"],
      ["Pam", "3.3 km"], ["Euronics", "2.6 km"], ["Leroy Merlin", "5.3 km"], ["Arcaplanet", "3.3 km"],
    ].map(([nome, distanza], i) => ({ nome, distanza, map: H("map-" + i), logo: LG("store-" + i) })) },

  // Figma 36:2148
  { tipo: "carousel", titolo: "New products to try",
    items: [
      fc(H("np-bahlsen"), "Bahlsen", "250 m", "nuovo", LG("bahlsen")),
      fc(H("np-vitalis"), "Vitalis", "1.2 km", null, LG("vitalis")),
      fc(H("np-foxy"), "Foxy", "728 m", "nuovo", LG("foxy")),
      fc(H("np-voiello"), "Voiello", "2.4 km", "nuovo", LG("voiello")),
      fc(H("np-muumuu"), "Muu Muu", "280 m", "nuovo", LG("muumuu")),
    ] },

  // Figma 36:2156
  { tipo: "categorie", titolo: "Explore categories",
    items: [["iperSuper", "Supermarkets"], ["discount", "Discount"], ["elettronica", "Electronics"],
            ["curaCasaCorpo", "Home & Personal Care"], ["bricolage", "DIY"], ["arredamento", "Furniture"]] },
];

// =========================================================
// COMPONENTES (no hace falta tocar esto)
// =========================================================
const TAGS = {
  nuovo:  '<span class="tag tag--green">New</span>',
  arrivo: '<span class="tag tag--purple">Coming soon</span>',
  scade:  '<span class="tag tag--orange">-2 days</span>',
  scade5: '<span class="tag tag--orange">-5 days</span>',
  scade3: '<span class="tag tag--orange">-3 days</span>',
};

// flyerCard — size "small" (132) o "default" (164)
const flyerCard = (x, size = "small") => `
  <article class="flyer-card ${size === "small" ? "flyer-card--small" : ""}"${x.viewer ? ` data-viewer="${x.viewer}" role="button" tabindex="0"` : ""}>
    <div class="flyer-card__img"><img src="${x.img}" alt="${x.retailer} flyer"></div>
    <div class="flyer-card__txt">
      <div class="flyer-card__retailer"><span class="thumb"><img src="${x.logo || IMG.logo}" alt=""></span><span class="flyer-card__name">${x.retailer}</span></div>
      <div class="flyer-card__meta">${x.distanza}${x.tag ? (size === "small" ? TAGS[x.tag] : TAGS[x.tag].replace('tag ', 'tag tag--md ')) : ""}</div>
    </div>
  </article>`;

const pubNative = () => `
  <article class="pub-native">
    <div class="pub-native__card">
      <div class="pub-native__header">Sponsored
        <svg viewBox="0 0 12 12" fill="none" stroke="#1da1f2" stroke-width="1.4"><path d="M3 2.5v7l6-3.5-6-3.5Z"/></svg>
      </div>
      <div class="pub-native__img"></div>
      <div class="pub-native__content">
        <p>Lorem ipsum dolor sit amet</p>
        <button class="btn btn--primary btn--small btn--block">Button Label</button>
      </div>
    </div>
  </article>`;

const storeCard = n => `
  <article class="store-card">
    <div class="store-card__map"><img src="${n.map}" alt=""></div>
    <div class="store-card__pin"><img src="${n.logo || IMG.logo}" alt=""></div>
    <div class="store-card__txt">
      <div class="store-card__name">${n.nome}</div>
      <div class="store-card__dist">${n.distanza}</div>
    </div>
  </article>`;

const offersCard = (icon, title, body, cta) => `
  <article class="offers-card">
    <div class="offers-card__title"><span class="icon" data-icon="${icon}"></span>${title}</div>
    <div class="offers-card__body">${body}</div>
    <button class="btn btn--primary btn--large btn--block">${cta}</button>
  </article>`;

const sectionTitle = s => `
  <div class="section__title">
    <div class="section__text">
      <h2>${s.icono ? `<span class="icon icon--sm" data-icon="${s.icono}"></span>` : ""}${s.titolo}</h2>
    </div>
    ${s.link ? `<a class="btn btn--ghost btn--small" href="#" ${s.goto ? `data-goto="${s.goto}"` : ""}>${s.link}</a>` : ""}
  </div>`;

// Aviso "Swipe" (Figma carouselSwipe, 36:2111): encima del carrusel hasta que se desliza o se toca
const swipeHint = (s, rows) => s.swipe ? `<img class="swipe-hint ${rows ? "swipe-hint--rows" : ""}" src="img/home/swipe-hint.svg" alt="">` : "";

const BOLT = '<svg class="story__bolt" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#83BE3E" stroke="#E4F1D5" stroke-width="2"/><path d="M5.78 9.7l4.96-5.35c.35-.37.97-.05.86.45l-.9 4.05c-.07.31.17.61.49.61h2.56c.45 0 .67.55.34.86l-5.5 5.19c-.39.36-1-.05-.81-.54l1.42-3.76c.12-.33-.12-.68-.47-.68H6.15c-.44 0-.66-.52-.37-.84Z" fill="#fff"/></svg>';

// =========================================================
// PINTAR LA PANTALLA
// =========================================================
document.getElementById("cat-tabs").innerHTML = categorieTabs
  .map((t, i) => `<button class="cat-tab ${i === 0 ? "cat-tab--selected" : ""}">${t}</button>`).join("");

document.getElementById("stories").innerHTML = stories.map(st => `
  <div class="story ${st.stato.includes("unread") ? "story--unread" : ""} ${st.stato.startsWith("sponsored") ? "story--sponsored" : ""}">
    <div class="story__img"><img src="${st.logo}" alt="${st.nome}">${st.stato.startsWith("sponsored") ? BOLT : ""}</div>
    <div class="story__label">${st.nome}</div>
  </div>`).join("");

document.getElementById("sections").innerHTML = sezioni.map(s => {
  switch (s.tipo) {
    case "carousel":
      return `<section class="section">${sectionTitle(s)}<div class="carousel-wrap"><div class="carousel">${s.items.map(x => flyerCard(x)).join("")}</div>${swipeHint(s)}</div></section>`;
    case "carousel2":
      return `<section class="section">${sectionTitle(s)}<div class="carousel-wrap"><div class="carousel carousel--two-rows">${s.items.map(x => flyerCard(x)).join("")}</div>${swipeHint(s, true)}</div></section>`;
    case "grid":
      return `<section class="section"><div class="flyer-grid">${s.items.map(x => x.pub ? pubNative() : flyerCard(x, "default")).join("")}</div></section>`;
    case "negozi":
      return `<section class="section">${sectionTitle(s)}<div class="carousel">${s.items.map(storeCard).join("")}</div></section>`;
    case "offerte":
      return `<section class="section">${sectionTitle(s)}
        <div class="offers">
          <img class="offers__art" src="${IMG.offers}" alt="">
          ${offersCard("myListFill", "My savings list", "<p>Create your shopping list and calculate the total savings on your purchases</p>", "Start now")}
          ${offersCard("heartFill", "My favorite stores", "<p>Don't miss the offers from your favorite stores! Save them and stay up to date with the latest flyers</p>", "Start now")}
          ${offersCard("mobile", "My location", "<strong>Enjoy a personalized experience</strong><p>Share your exact location so we can show you the offers closest to you.</p>", "Go now")}
        </div></section>`;
    case "categorie":
      return `<section class="section">${sectionTitle(s)}<div class="menu-list">${s.items.map(([ic, t]) => `
        <a class="menu-item" href="#">
          <span class="menu-item__text"><span class="icon" data-icon="${ic}"></span>${t}</span>
          <span class="menu-item__chevron"><span class="icon" data-icon="chevronRight"></span></span>
        </a>`).join("")}</div></section>`;
  }
}).join("") + '<div style="height:24px"></div>';

document.querySelectorAll(".swipe-hint").forEach(h => {
  const c = h.parentElement.querySelector(".carousel");
  const hide = () => h.classList.add("is-hidden");
  c.addEventListener("scroll", hide, { once: true, passive: true });
  c.addEventListener("pointerdown", hide, { once: true });
});

// =========================================================
// CATEGORÍA "Electronics" — Figma iPhone_CATEGORY (50:5071)
// Al pulsar el chip Electronics se sustituyen las secciones de la Home por esta rejilla
// (buscador, chips y stories se quedan igual). Pulsar "Featured" vuelve a la Home.
// =========================================================
const CAT = n => `img/category/${n}`;
const catLogo = n => CAT(`logo-${n}.png`);
const categoryFlyers = {
  electronics: [
    fc(CAT("unieuro-bf.jpg"),   "Unieuro",     "978 m", "nuovo",  LOGOS.unieuro),
    fc(CAT("unieuro-news.jpg"), "Unieuro",     "978 m", null,     LOGOS.unieuro),
    fc(CAT("unieuro-gta.jpg"),  "Unieuro",     "978 m", "scade5", LOGOS.unieuro),
    fc(CAT("gaer.jpg"),         "Gaer",        "24 km", "nuovo",  catLogo("gaer")),
    fc(CAT("mediaworld.jpg"),   "MediaWorld",  "2.5 km", "nuovo", LG("mediaworld")),
    { pub: true },
    fc(CAT("trony.jpg"),        "Trony",       "7.2 km", null,    LG("trony")),
    fc(CAT("expert.jpg"),       "Expert",      "2.6 km", "scade3", catLogo("expert")),
    fc(CAT("euronics.jpg"),     "Euronics",    "978 m", null,     catLogo("euronics")),
    fc(CAT("mondoffice.jpg"),   "Mondooffice", "978 m", null,     catLogo("mondoffice")),
  ],
};

document.getElementById("category-view").innerHTML = `
  <section class="section category">
    <div class="savings__sort category__sort">Sort by:
      <button class="btn btn--ghost btn--small" data-sort-open aria-haspopup="dialog"><span data-sort-label>Suggested</span> <span class="icon icon--sm" data-icon="expandMore"></span></button>
    </div>
    <div class="flyer-grid category__grid"></div>
  </section>`;

// Orden de la rejilla según "Sort by" (el anuncio nativo se queda siempre en su hueco, la posición 6):
// Suggested = orden original · Most recent = primero los "New" · Expiring soon = primero los que caducan antes (-3 days, -5 days)
// · Alphabetical = por nombre de retailer A-Z. En todos los casos, a igualdad se mantiene el orden original.
const DAYS_LEFT = { scade3: 3, scade5: 5 };
const sortComparators = [
  null,
  (a, b) => (b.tag === "nuovo") - (a.tag === "nuovo"),
  (a, b) => (DAYS_LEFT[a.tag] ?? Infinity) - (DAYS_LEFT[b.tag] ?? Infinity),
  (a, b) => a.retailer.localeCompare(b.retailer),
];
const renderCategoryGrid = (sortIdx = 0) => {
  const all = categoryFlyers.electronics;
  const pubAt = all.findIndex(x => x.pub);
  const cmp = sortComparators[sortIdx];
  const flyers = all.filter(x => !x.pub).map((x, i) => ({ x, i }));
  if (cmp) flyers.sort((a, b) => cmp(a.x, b.x) || a.i - b.i);
  const ordered = flyers.map(f => f.x);
  ordered.splice(pubAt, 0, all[pubAt]);
  document.querySelector(".category__grid").innerHTML = ordered.map(x => x.pub ? pubNative() : flyerCard(x, "default")).join("");
};
renderCategoryGrid();

// Chips: Featured = Home completa · Electronics = esta pantalla. El resto de chips aún no tienen diseño.
const showCategory = nome => {
  const electronics = nome === "Electronics";
  document.getElementById("sections").hidden = electronics;
  document.getElementById("category-view").hidden = !electronics;
  document.querySelectorAll("#cat-tabs .cat-tab").forEach(c => {
    const on = c.textContent.trim() === nome;
    c.classList.toggle("cat-tab--selected", on);
    c.setAttribute("aria-pressed", on);
  });
  window.scrollTo(0, 0);
};
document.getElementById("cat-tabs").addEventListener("click", e => {
  const chip = e.target.closest(".cat-tab");
  if (!chip) return;
  const nome = chip.textContent.trim();
  if (nome === "Featured" || nome === "Electronics") showCategory(nome);
});

// =========================================================
// + SAVINGS — contenido de la pestaña "+ Savings"
// Edita esta lista para cambiar las publicaciones.
// img: null = publicación sin imagen · saved: true = guardada (marcador rojo)
// =========================================================
const savingsTabs = [["Saved", "bookmark"], ["All"], ["Coupons"], ["Cashback"], ["Contests"], ["Free gift"]];

const post = (nome, data, tipo, valore, testo, img = null, saved = false, likes = 15) => ({ nome, data, tipo, valore, testo, img, saved, likes });
const savingsPosts = [
  post("Claudio A.",      "15/07/26", "Cashback", "€9.99 refund",   "Coccolino Wonder wash 2+1", null, false, 21),
  post("Francesco Rossi", "15/07/26", "Cashback", "50% refund",     "Cashback Sanremo Air Wick", "airwick", false, 28),
  post("Giulia Bardelli", "14/07/26", "Cashback", "Request refund", "A SUMMER OF GARNIER MICELLAR CASHBACK", null, true, 42),
  post("Elio Bencini",    "13/07/26", "Cashback", "€20.00 refund",  "CashBack SodaStream"),
  post("Sara Colombo",    "12/07/26", "Cashback", "€15.00 refund",  "Get rewarded for your wellness choice - Cashback", "meclon"),
  post("Matteo Luna",     "12/07/26", "Cashback", "€10.00 refund",  "CASHBACK NIVEA FACE 2026 - Try Luminous' anti-dark-spot effectiveness"),
  post("Davide Russo",    "10/07/26", "Cashback", "€2.69 refund",   "SCOTTI TRY ME FOR FREE", "scotti", false, 23),
  post("Luca Romano",     "09/07/26", "Cashback", "100% refund",    "COMPEED TRY ME FOR FREE", "compeed", false, 31),
  post("Tom",             "19/06/26", "Coupons",  "€1.50 off",      "€1.50 coupons on Cameo Ristorante Grandissima pizza.", "cameo", true, 54),
  post("Marco Fabri",     "12/06/26", "Contests", "Win €30,000",    "Nescafé Dolce Gusto contest", "nescafe", false, 8),
];

// Recomendación con cupón (Figma 157:4991): solo sale en el empty state de Saved (y en Saved si la guardas)
const couponPost = () => `
  <article class="community-card community-card--coupon" data-post="${savingsPosts.length}" data-date="999999" data-likes="15" data-tipo="Coupons" data-saved="false">
    <div class="community-card__header">
      <span class="community-card__initials">FR</span>
      <div class="community-card__who community-card__who--stack"><span class="community-card__name">Francesco Rossi</span><span class="community-card__date">Today at 7:30 PM</span></div>
    </div>
    <div class="community-card__img"><img src="img/savings/activia.jpg" alt=""><span class="tag tag--orange">Coupon</span></div>
    <div class="community-card__desc">
      <div class="community-card__text community-card__long">
        <p>New promo code that gets you a special <b>€0.50 off coupon</b> on one pack of <b>Activia Fresh.</b></p>
        <p>To get it, sign up on ViviDanone, go to the “Got a promo code?” box and enter this code: <b>FBOFFERFRESH</b></p>
      </div>
      <button class="community-card__more" aria-expanded="false">Show all</button>
      <span class="community-card__expiry">Expires 10/15</span>
    </div>
    <div class="community-card__footer">
      <div class="community-card__actions">
        <button class="community-card__action"><span class="selection-box"><span class="icon" data-icon="like"></span></span>15</button>
        <button class="community-card__action"><span class="selection-box"><span class="icon" data-icon="send"></span></span>6</button>
      </div>
      <button class="community-card__save" aria-label="Save">
        <span class="selection-box"><span class="icon" data-icon="bookmark"></span></span>
      </button>
    </div>
  </article>`;

// Empty state de Saved: recomendaciones (índices de savingsPosts: Sara, Elio, Matteo) + el cupón
const recommendedPosts = [4, 3, 5];

// fecha "dd/mm/aa" -> número aammdd para poder ordenar
const dateKey = d => +d.split("/").reverse().join("");

// communityCard
const communityCard = (p, i) => `
  <article class="community-card" data-post="${i}" data-date="${dateKey(p.data)}" data-likes="${p.likes}" data-tipo="${p.tipo}" data-saved="${p.saved}">
    <div class="community-card__header">
      <img class="community-card__avatar" src="img/savings/avatar.png" alt="">
      <div class="community-card__who"><span class="community-card__name">${p.nome}</span><span class="community-card__date">${p.data}</span></div>
    </div>
    ${p.img ? `<div class="community-card__img"><img src="img/savings/${p.img}.jpg" alt=""></div>` : ""}
    <div class="community-card__desc">
      <span class="tag tag--pink">${p.tipo}</span>
      <span class="community-card__value">${p.valore}</span>
      <div class="community-card__text"><p>${p.testo}</p><a href="#">Details</a></div>
    </div>
    <div class="community-card__footer">
      <div class="community-card__actions">
        <button class="community-card__action"><span class="selection-box"><span class="icon" data-icon="like"></span></span>${p.likes}</button>
        <button class="community-card__action"><span class="selection-box"><span class="icon" data-icon="send"></span></span>6</button>
      </div>
      <button class="community-card__save ${p.saved ? "community-card__save--on" : ""}" aria-label="Save">
        <span class="selection-box"><span class="icon" data-icon="${p.saved ? "bookmarkFill" : "bookmark"}"></span></span>
      </button>
    </div>
  </article>`;

document.getElementById("view-savings").innerHTML = `
  <div class="savings">
    <div class="cat-tabs savings__tabs">${savingsTabs.map(([t, ic]) =>
      `<button class="cat-tab ${t === "All" ? "cat-tab--selected" : ""}" data-filter="${t}" aria-pressed="${t === "All"}">${ic ? `<span class="icon icon--sm" data-icon="${ic}"></span>` : ""}${t}</button>`).join("")}</div>
    <div class="savings__sort">Sort by:
      <button class="btn btn--ghost btn--small" data-savings-sort aria-haspopup="dialog"><span data-savings-sort-label>Most recent</span> <span class="icon icon--sm" data-icon="expandMore"></span></button>
    </div>
    <div class="savings__cards">${savingsPosts.map(communityCard).join("")}${couponPost()}</div>
    <div class="savings__nosaved" hidden>
      <div class="savings__nosaved-msg">
        <img src="img/savings/empty-saved.png" alt="" width="112" height="112">
        <div><h2>You have no saved posts.</h2><p>Looks like you haven't saved anything yet! Tap the bookmarks to start saving content.</p></div>
      </div>
      <div class="section__text"><h2>Deals and discounts near you that you might like</h2></div>
      ${recommendedPosts.map(i => communityCard(savingsPosts[i], i)).join("")}${couponPost()}
    </div>
    <p class="savings__empty" hidden>No posts here yet.</p>
  </div>`;

// Cambiar entre "For you" y "+ Savings" en la misma pantalla
document.querySelectorAll(".tab-line[data-view]").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll(".tab-line[data-view]").forEach(t => t.classList.toggle("tab-line--selected", t === tab));
  const view = tab.dataset.view;
  document.getElementById("view-home").hidden = view !== "home";
  document.getElementById("view-savings").hidden = view !== "savings";
  window.scrollTo(0, 0);
}));

// FILTROS de + Savings
// All = todos · Saved = solo guardados (marcador rojo) · resto = posts cuyo badge coincide con el chip
let filtroActivo = "All";
const savingsList = document.querySelector("#view-savings .savings__cards");
const applySavingsFilter = () => {
  let visibili = 0;
  savingsList.querySelectorAll(".community-card").forEach(card => {
    const saved = card.dataset.saved === "true";
    // el cupón de las recomendaciones solo forma parte de la lista si está guardado y se mira "Saved"
    const show = card.classList.contains("community-card--coupon") ? filtroActivo === "Saved" && saved
      : filtroActivo === "All" || (filtroActivo === "Saved" ? saved : card.dataset.tipo === filtroActivo);
    card.hidden = !show;
    if (show) visibili++;
  });
  const noSaved = filtroActivo === "Saved" && visibili === 0;
  document.querySelector(".savings__nosaved").hidden = !noSaved;
  document.querySelector("#view-savings .savings__sort").hidden = noSaved;
  savingsList.hidden = noSaved;
  document.querySelector("#view-savings .savings__empty").hidden = noSaved || visibili > 0;
};
applySavingsFilter();
document.querySelectorAll("#view-savings [data-filter]").forEach(chip => chip.addEventListener("click", () => {
  filtroActivo = chip.dataset.filter;
  document.querySelectorAll("#view-savings [data-filter]").forEach(c => {
    c.classList.toggle("cat-tab--selected", c === chip);
    c.setAttribute("aria-pressed", c === chip);
  });
  const savedIcon = document.querySelector('#view-savings [data-filter="Saved"] .icon');
  savedIcon.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[filtroActivo === "Saved" ? "bookmarkFill" : "bookmark"]}</svg>`;
  applySavingsFilter();
}));

// Guardar / quitar de guardados al pulsar el marcador
document.querySelectorAll(".community-card__save").forEach(b => b.addEventListener("click", () => {
  const card = b.closest(".community-card");
  const on = card.dataset.saved !== "true";
  // la misma publicación puede estar en la lista y en las recomendaciones: se actualizan las dos
  document.querySelectorAll(`#view-savings .community-card[data-post="${card.dataset.post}"]`).forEach(c => {
    c.dataset.saved = on;
    const save = c.querySelector(".community-card__save");
    save.classList.toggle("community-card__save--on", on);
    save.querySelector(".icon").innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[on ? "bookmarkFill" : "bookmark"]}</svg>`;
  });
  if (filtroActivo === "Saved") applySavingsFilter(); // si quitas uno estando en Saved, desaparece
}));
document.querySelectorAll(".community-card__more").forEach(b => b.addEventListener("click", () => {
  b.closest(".community-card").classList.add("is-expanded");
  b.hidden = true;
}));

// Interacciones simples: seleccionar pestañas
const selectable = (sel, cls) => document.querySelectorAll(sel).forEach(el =>
  el.addEventListener("click", e => {
    e.preventDefault();
    el.parentElement.querySelectorAll(sel).forEach(o => o.classList.remove(cls)); // solo dentro de su grupo
    el.classList.add(cls);
  }));
selectable("#cat-tabs .cat-tab", "cat-tab--selected");


// =========================================================
// FAVORITES — página de tiendas favoritas (Figma "FAVORITES_Stores")
// Edita esta lista para cambiar las tiendas.
// flyers: [] = la tienda no tiene folletos (se ve el aviso con la campana)
// notifications: true = notificaciones activadas (botón "Turn off notifications")
// tag: "nuovo" (New) | "scade" (-2 days) | null
// =========================================================
const favoriteStores = [
  { nome: "Lidl", logo: "img/logos/lidl.png", notifications: false, flyers: [
    { img: "img/favorites/lidl-1.jpg", distanza: "978 m", tag: null },
  ] },
  { nome: "Coop", logo: "img/logos/coop.png", notifications: true, flyers: [
    { img: "img/favorites/coop-1.jpg", distanza: "1.5 km", tag: "nuovo" },
    { img: "img/favorites/coop-2.jpg", distanza: "1.5 km", tag: "scade" },
    { img: "img/favorites/coop-3.jpg", distanza: "1.5 km", tag: null },
  ] },
  { nome: "Bimbo Store", logo: "img/favorites/logo-bimbostore.png", notifications: false, flyers: [] },
];

const FAV_TAGS = { ...TAGS, scade: '<span class="tag tag--orange">-2 days</span>' };

// flyerCard sin nombre de retailer (Size=Small, como en Favorites)
const favFlyerCard = (x, nome) => `
  <article class="flyer-card flyer-card--small flyer-card--compact">
    <div class="flyer-card__img"><img src="${x.img}" alt="${nome} flyer"></div>
    <div class="flyer-card__txt"><div class="flyer-card__meta">${x.distanza}${x.tag ? FAV_TAGS[x.tag] : ""}</div></div>
  </article>`;

const notifButton = on => on
  ? '<button class="btn btn--secondary btn--small btn--block fav-notif" data-on="true">Turn off notifications</button>'
  : '<button class="btn btn--primary btn--small btn--block fav-notif" data-on="false">Turn on notifications</button>';

const favoriteStore = st => `
  <section class="fav-store">
    <div class="fav-store__header">
      <div class="fav-store__retailer"><span class="thumb thumb--lg"><img src="${st.logo}" alt=""></span><h2>${st.nome}</h2></div>
      <button class="selection-box fav-store__heart" aria-label="Remove from favorites" aria-pressed="true"><span class="icon" data-icon="heartFill"></span></button>
    </div>
    ${st.flyers.length
      ? `<div class="carousel fav-store__carousel">${st.flyers.map(x => favFlyerCard(x, st.nome)).join("")}</div>${notifButton(st.notifications)}`
      : `<div class="notice">
          <img class="notice__art" src="img/favorites/artwork-notifications.png" alt="">
          <p>There is currently no content available from ${st.nome}. Turn on NOTIFICATIONS to be alerted when new offers are posted.</p>
          ${notifButton(st.notifications)}
        </div>`}
  </section>`;

// Búsquedas guardadas (pestaña "Searches", Figma "FAVORITES_Searches")
// lines = líneas grises debajo de la ciudad (precio, tiendas, marcas)
const favoriteSearches = [
  { nome: "Coffee", citta: "Bologna", lines: ["€1.50 - €4.50", "Aldi, Carrefour, Coop", "Illy, Lavazza, Nescafé"] },
  { nome: "Milk",   citta: "Bologna", lines: ["Starting at €1.00", "Aldi, Conad, Coop, Esselunga"] },
];

// cardFavoriteSearch
const searchCard = x => `
  <article class="search-card">
    <div class="search-card__title"><h2>${x.nome}</h2>
      <button class="btn-icon search-card__delete" aria-label="Delete search"><span class="icon" data-icon="bin"></span></button>
    </div>
    <div class="search-card__content"><strong>${x.citta}</strong>${x.lines.map(l => `<p>${l}</p>`).join("")}</div>
  </article>`;

document.getElementById("view-favorites").innerHTML = `
  <div class="favorites" data-panel="stores">${favoriteStores.map(favoriteStore).join('<hr class="divider">')}</div>
  <div class="favorites" data-panel="searches" hidden>
    <div class="banner-notif">
      <div class="banner-notif__text">
        <p>If you want to stay up to date on your searches, turn on notifications.</p>
        <button class="btn btn--primary btn--small btn--block banner-notif__cta">Turn on notifications</button>
      </div>
      <div class="banner-notif__art">
        <button class="btn-icon banner-notif__close" aria-label="Close"><span class="icon" data-icon="closeCircular"></span></button>
        <img src="img/favorites/artwork-enable-notifications.png" width="115" height="115" alt="">
      </div>
    </div>
    <div class="search-cards">${favoriteSearches.map(searchCard).join("")}</div>
    <p class="savings__empty" id="searches-empty" hidden>You have no saved searches yet.</p>
  </div>`;

// Pestañas Stores / Searches
document.querySelectorAll("[data-favtab]").forEach(tab => tab.addEventListener("click", () => {
  document.querySelectorAll("[data-favtab]").forEach(t => t.classList.toggle("tab-line--selected", t === tab));
  document.querySelectorAll("#view-favorites [data-panel]").forEach(p => p.hidden = p.dataset.panel !== tab.dataset.favtab);
  window.scrollTo(0, 0);
}));

// Banner: la X lo cierra; al activar las notificaciones también desaparece
document.querySelectorAll(".banner-notif__close, .banner-notif__cta").forEach(b =>
  b.addEventListener("click", () => b.closest(".banner-notif").hidden = true));

// Papelera: borra la búsqueda y actualiza el número de la pestaña
document.querySelectorAll(".search-card__delete").forEach(b => b.addEventListener("click", () => {
  b.closest(".search-card").remove();
  const n = document.querySelectorAll(".search-card").length;
  const badge = document.getElementById("searches-count");
  badge.textContent = n;
  badge.hidden = n === 0;
  document.getElementById("searches-empty").hidden = n > 0;
}));

// Activar / desactivar notificaciones
document.querySelectorAll(".fav-notif").forEach(b => b.addEventListener("click", () => {
  const on = b.dataset.on !== "true";
  b.dataset.on = on;
  b.textContent = on ? "Turn off notifications" : "Turn on notifications";
  b.classList.toggle("btn--primary", !on);
  b.classList.toggle("btn--secondary", on);
}));

// Quitar / volver a poner en favoritos (corazón lleno ↔ vacío)
document.querySelectorAll(".fav-store__heart").forEach(b => b.addEventListener("click", () => {
  const on = b.getAttribute("aria-pressed") !== "true";
  b.setAttribute("aria-pressed", on);
  b.setAttribute("aria-label", on ? "Remove from favorites" : "Add to favorites");
  b.querySelector(".icon").innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[on ? "heartFill" : "heart"]}</svg>`;
}));

// =========================================================
// MY CARDS — tarjetas de fidelización (Figma "Partial state (6) grid", 28:3364)
// Cada tarjeta: logo sobre el color de la marca, o solo el nombre (gradiente)
// =========================================================
const loyaltyCards = [
  { nome: "Conad", logo: "img/cards/conad.png", colore: "#ffffff" },
  { nome: "Coop", logo: "img/cards/coop.png", colore: "#e30613",
    // Detalle de la tarjeta (Figma "Card detail", 28:3175)
    dettaglio: {
      barcode: "img/cards/barcode.png", codice: "2 985 002 624 219",
      mappa: "img/cards/coop-store-map.png", indirizzo: "Via M. E. Lepido, 184 - Bologna", distanza: "420 m",
      orario: "until 21:00",
      // Horario semanal (Figma "dropdownTimeTable" abierto, 50:8961). null = cerrado. "oggi" = día en negrita
      settimana: [
        ["Monday", "08:00 / 13:00 - 15:00 / 21:00"], ["Tuesday", "08:00 / 13:00 - 15:00 / 21:00"],
        ["Wednesday", "08:00 / 13:00 - 15:00 / 21:00"], ["Thursday", "08:00 / 13:00 - 15:00 / 21:00"],
        ["Friday", "08:00 / 13:00 - 15:00 / 21:00"], ["Saturday", "08:00 / 13:00 - 15:00 / 21:00"],
        ["Sunday", null],
      ],
      oggi: 0,
      volantini: ["img/cards/coop-flyer-1.jpg", "img/cards/coop-flyer-2.jpg"],
    } },
  { nome: "Corte Isolani Club" },
  { nome: "Decathlon", logo: "img/cards/decathlon.png", colore: "#1482c2" },
  { nome: "IKEA Family", logo: "img/cards/ikea-family.png", colore: "#f08b06" },
  { nome: "Lidl", logo: "img/cards/lidl.png", colore: "#103278" },
];
const loyaltyCard = c => c.logo
  ? `<button class="loyalty-card" style="background:${c.colore}" aria-label="${c.nome}"><img src="${c.logo}" alt="${c.nome}"></button>`
  : `<button class="loyalty-card loyalty-card--text"><span>${c.nome}</span></button>`;
document.getElementById("view-cards").innerHTML = `
  <div class="cards">
    <div class="cards__title">
      <h1>Loyalty cards</h1>
      <p>Tab <strong>Add card</strong> and find yours among more than 500 stores.</p>
    </div>
    <div class="cards__list">${loyaltyCards.map(loyaltyCard).join("")}</div>
  </div>
  <button class="btn btn--large btn--primary btn-floating">+ Add a card</button>`;

// =========================================================
// PÁGINA PROFILE (Figma "Profile", 50:8691)
// Login social + bannersReview + listItemsMenu + versión / ID
// =========================================================
const profileMenu = [
  // [icono, texto, badge (número o null)]
  ["notification", "Notifications", 3],
  ["inbox", "News", 4],
  ["location", "Location", null],
  ["grid", "Card view", null],
  ["likeFill", "Share your opinion", null],
  ["info", "Info &amp; Contacts", null],
  ["invite", "Invite a friend", null],
  ["lock", "Privacy", null],
  ["megaphone", "Preferences", null],
];
const profileId = "257ede89-bf7c-4770-bc2d-f815e10aa32c";
document.getElementById("view-profile").innerHTML = `
  <div class="profile">
    <div class="profile__main">
      <h1 class="profile__title">Profile</h1>
      <div class="profile__login">
        <p class="profile__login-title">Want to save your preferences?<br>Log in or sign up</p>
        <div class="profile__social">
          <button class="btn btn--large btn--block btn--google"><img src="img/profile/google-logo.svg" width="24" height="24" alt="">Continue with Google</button>
          <button class="btn btn--large btn--block btn--apple"><span class="icon" data-icon="apple"></span>Continue with Apple</button>
        </div>
        <p class="profile__legal">By continuing you accept the <a href="#">Terms and conditions</a> and the <a href="#">Privacy policy</a></p>
      </div>
      <hr class="divider">
      <div class="banner-review">
        <div class="banner-review__head">
          <img src="img/profile/artwork-heart.svg" width="62" height="56" alt="">
          <p>Do you like the DoveConviene app?</p>
        </div>
        <div class="banner-review__buttons">
          <button class="btn btn--large btn--block btn--secondary" data-close-review>Not at all</button>
          <button class="btn btn--large btn--block btn--primary banner-review__like" data-close-review><span class="icon" data-icon="likeFill"></span>I like it</button>
        </div>
        <button class="btn-icon banner-review__close" data-close-review aria-label="Close"><span class="icon" data-icon="closeCircular"></span></button>
      </div>
      <div class="menu-list menu-list--profile">
        ${profileMenu.map(([ic, t, n]) => `
        <a class="menu-item menu-item--lg" href="#">
          <span class="menu-item__text"><span class="icon" data-icon="${ic}"></span>${t}</span>
          ${n ? `<span class="tab-badge">${n}</span>` : ""}
          <span class="menu-item__chevron"><span class="icon" data-icon="chevronRight"></span></span>
        </a>`).join("")}
      </div>
    </div>
    <div class="profile__footer">
      <p>Version 10.52.1 #1164</p>
      <div class="profile__id">
        <p>ID: ${profileId}</p>
        <button class="profile__copy" aria-label="Copy ID"><span class="icon" data-icon="copy"></span></button>
      </div>
    </div>
  </div>`;
// La X o cualquiera de los dos botones cierran el banner "Do you like the DoveConviene app?"
document.querySelectorAll("[data-close-review]").forEach(b => b.addEventListener("click", () => {
  b.closest(".banner-review").hidden = true;
}));
// El icono de copiar copia el ID al portapapeles
document.querySelector(".profile__copy").addEventListener("click", () => {
  navigator.clipboard?.writeText(profileId).catch(() => {});
});

// =========================================================
// PÁGINA MY LIST (Figma "iPhone_SAVING-LIST_list-view", 63:2385)
// Banner review + pestañas por tienda + total + buscador + productos por tienda
// =========================================================
// Productos: { nome, img, prezzo, vecchio (precio sin oferta o null), sconto: [texto, "neutral"|"teal-light"] o null, qty, preso (marcado) }
const myList = [
  { negozio: "Aldi", logo: "img/mylist/thumb-aldi.png", volantino: "Low prices", scadenza: "expires 05/18", indirizzo: "Via Montebello, 2 Bologna • 788 m",
    prodotti: [
      { nome: "Meat agnolotti", img: "img/mylist/agnolotti.jpg", prezzo: 1.59, qty: 1 },
      { nome: "Lunganera sausage", img: "img/mylist/salsiccia.jpg", prezzo: 1.49, vecchio: 2.25, sconto: ["-33%", "neutral"], qty: 1, preso: true },
      { nome: "Tomato passata", img: "img/mylist/passata.jpg", prezzo: 0.69, vecchio: 0.79, sconto: ["-12%", "teal-light"], qty: 3 },
      { nome: "Classic Espresso coffee capsules XXL", img: "img/mylist/caffe.jpg", prezzo: 13.99, qty: 2 },
    ] },
  { negozio: "Expert", logo: "img/mylist/thumb-expert.png", volantino: "Below cost", scadenza: "expires 10/25", indirizzo: "Via Ugo Lenzi, 4 Bologna • 1 km",
    prodotti: [
      { nome: "WIRELESS OVER-EAR HEADPHONES RBM300BEK", img: "img/mylist/cuffie.jpg", prezzo: 29.90, qty: 1 },
      { nome: "Super Mario Party Jamboree", img: "img/mylist/mario-party.jpg", prezzo: 64.90, qty: 1, preso: true },
    ] },
  // Lidl: empieza vacío (grupo y pestaña ocultos); se rellena con el Save del detalle de producto del visor
  { negozio: "Lidl", logo: "img/logos/lidl.png", volantino: "Unbeatable prices", scadenza: "expires 05/18", indirizzo: "Via Margherita 20, Bologna • 13.8 km", prodotti: [] },
];
// Productos añadidos a mano (sin precio): [nombre, cantidad, marcado]
const otherProducts = [["Sparkling Water", 6, false], ["Avocados", 4, true], ["Laundry softener", 1, false]];
const expiredOffers = [
  { nome: "Very long product name on three lines ...", img: "img/mylist/orate.jpg", prezzo: 199.99, vecchio: 299.99, sconto: ["-50%", "teal-light"] },
];

const euro = n => "€" + n.toFixed(2);
const CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><path fill="#fff" d="M15.293 5.293a1 1 0 0 1 1.414 1.414l-8 8a1 1 0 0 1-1.338.069l-.076-.069-4-4-.069-.076A1 1 0 0 1 4.631 9.225l.076.068L8 12.586l7.293-7.293Z"/></svg>';
const checkbox = on => `<button class="checkbox" role="checkbox" aria-checked="${!!on}" aria-label="In the cart">${CHECK}</button>`;
const counter = n => `
  <div class="counter">
    <button data-qty="-1" aria-label="Less"><span class="icon icon--sm" data-icon="minusCounter"></span></button>
    <span class="counter__num">${n}</span>
    <button data-qty="1" aria-label="More"><span class="icon icon--sm" data-icon="addCounter"></span></button>
  </div>`;
const productCard = (p, expired) => `
  <div class="list-card ${expired ? "list-card--expired" : ""} ${p.folleto ? "list-card--flyer" : ""} ${p.preso ? "is-checked" : ""}" data-price="${p.prezzo}" data-old="${p.vecchio || ""}"${p.key ? ` data-key="${p.key}"` : ""}>
    ${checkbox(p.preso)}
    <div class="list-card__img"><img src="${p.img}" alt="">${p.sconto ? `<span class="tag tag--${p.sconto[1]}">${p.sconto[0]}</span>` : ""}</div>
    ${p.folleto ? `<div class="list-card__info"></div>` : `<div class="list-card__info">
      <p class="list-card__name">${p.nome}</p>
      <p class="list-card__price">${euro(p.prezzo)}</p>
      ${p.vecchio ? `<p class="list-card__old">${euro(p.vecchio)}</p>` : ""}
    </div>`}
    ${expired ? "" : counter(p.qty)}
  </div>`;
const totals = () => `<div class="list-total"><p class="list-total__total"></p><p class="list-total__savings"><span>savings</span><strong></strong></p></div>`;
const groupButtons = share => `
  <div class="list-group__buttons">
    ${share ? `<button class="btn-icon" aria-label="Share"><span class="icon" data-icon="shareIos"></span></button>` : ""}
    <button class="btn-icon list-group__delete" data-delete-group aria-label="Delete"><span class="icon" data-icon="bin"></span></button>
  </div>`;
const sectionHead = (title, share) => `
  <div class="list-group__title">
    <div class="section__text"><h2>${title}</h2></div>
    ${groupButtons(share)}
  </div>`;

// Pestañas All / tiendas
const myListTabs = `
  <button class="tab-line tab-line--selected" data-listtab="all">All</button>
  ${myList.map(s => `<button class="tab-line" data-listtab="${s.negozio}">${s.negozio}</button>`).join("")}`;
document.getElementById("header-mylist").innerHTML = `
  <div class="top-bar"><h1 class="top-bar__heading">My savings list</h1></div>`;
// Empty state de My savings list (Figma 150:3767 / 150:3781 / 150:3795): carrusel de 3 diapositivas
const emptySlides = [
  ["img/mylist/empty-1.png", "Save offers", "Add products to your list directly from the flyer by tapping them and choosing Save, or from the search bar below"],
  ["img/mylist/empty-2.png", "Save on your purchases", "By comparing the original price with the discount applied, we’ll calculate how much you can save with your saved offers."],
  ["img/mylist/empty-3.png", "Organize your shopping", "Check your list here even when you’re in the store: keep track of what you’ve put in your cart by ticking off each item."],
];
const carouselHTML = cls => `
  <div class="${cls} empty-carousel" data-empty-carousel>
    <div class="empty-carousel__track">${emptySlides.map(([img, title, text]) => `
      <div class="empty-carousel__slide">
        <img class="empty-carousel__art" src="${img}" alt="">
        <div class="empty-carousel__text"><h2>${title}</h2><p>${text}</p></div>
      </div>`).join("")}
    </div>
    <div class="page-control">${emptySlides.map((_, i) => `<button class="page-control__dot${i ? "" : " is-active"}" data-empty-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}</div>
  </div>`;
document.getElementById("view-mylist").innerHTML = `
  <div class="mylist">
    <h1 class="mylist__title">My savings list</h1>
    <div class="banner-review">
      <div class="banner-review__head">
        <img src="img/profile/artwork-heart.svg" width="62" height="56" alt="">
        <p>Do you like the DoveConviene app?</p>
      </div>
      <div class="banner-review__buttons">
        <button class="btn btn--large btn--block btn--secondary" data-close-review>Not at all</button>
        <button class="btn btn--large btn--block btn--primary banner-review__like" data-close-review><span class="icon" data-icon="likeFill"></span>I like it</button>
      </div>
      <button class="btn-icon banner-review__close" data-close-review aria-label="Close"><span class="icon" data-icon="closeCircular"></span></button>
    </div>
    <div class="mylist__container">
      <nav class="tabs tabs--hug" id="mylist-tabs">${myListTabs}</nav>
      <div class="mylist__summary">
        <div class="view-switch" data-view="list">
          <span class="view-switch__sel"></span>
          <button class="view-switch__btn" data-switch="list" aria-label="List view"><span class="icon" data-icon="list"></span></button>
          <button class="view-switch__btn" data-switch="grid" aria-label="Grid view"><span class="icon" data-icon="grid"></span></button>
        </div>
        <div id="mylist-total">${totals()}</div>
      </div>
      <label class="search">
        <span class="icon" data-icon="lens"></span>
        <input type="text" placeholder="Search for a product to add">
      </label>
      ${carouselHTML("mylist__empty")}
      <div class="mylist__groups">
        ${myList.map(s => `
        <section class="list-group list-group--store" data-store="${s.negozio}">
          <div class="list-group__title">
            <div class="list-group__retailer"><span class="thumb"><img src="${s.logo}" alt=""></span><h2>${s.negozio}</h2></div>
            ${groupButtons(true)}
          </div>
          <div class="list-group__flyer">
            <div class="list-group__flyer-title"><h3>${s.volantino}</h3><span>${s.scadenza}</span></div>
            <p>${s.indirizzo}</p>
          </div>
          <div class="list-group__items">${s.prodotti.map(p => productCard(p)).join("")}</div>
          ${totals()}
        </section>`).join("")}
        <section class="list-group" data-store="other">
          ${sectionHead("Other products", true)}
          <div class="list-group__items">${otherProducts.map(([n, q, on]) => `
            <div class="list-card list-card--custom ${on ? "is-checked" : ""}">
              ${checkbox(on)}
              <p class="list-card__info">${n}</p>
              ${counter(q)}
            </div>`).join("")}
          </div>
          <p class="list-group__hint">Use the “Add product” button to add products that aren’t available among the offers to your list.</p>
          <button class="btn btn--large btn--block btn--secondary list-group__add"><span class="icon" data-icon="add"></span>Add product</button>
        </section>
        <section class="list-group" data-store="expired">
          ${sectionHead("Expired offers", false)}
          <div class="list-group__items">${expiredOffers.map(p => productCard(p, true)).join("")}</div>
        </section>
      </div>
    </div>
  </div>`;

// Totales: suma de lo que aún NO está marcado (precio × cantidad); "savings" = (precio sin oferta − precio) × cantidad.
// Si el ahorro es 0, la fila "savings" no se muestra (como Expert en Figma).
const listView = document.getElementById("view-mylist");
const paintTotal = (el, total, saved) => {
  el.querySelector(".list-total__total").textContent = "total " + euro(total);
  el.querySelector(".list-total__savings strong").textContent = euro(saved);
  el.querySelector(".list-total__savings").hidden = saved <= 0;
};
const updateTotals = () => {
  // Sin ningún producto en la página: empty state (carrusel + "Other products" con su texto)
  const empty = !listView.querySelector(".list-card");
  listView.querySelector(".mylist").classList.toggle("mylist--empty", empty);
  if (empty) { const o = listView.querySelector('.list-group[data-store="other"]'); o.hidden = false; o.dataset.deleted = "false"; }
  let all = 0, allSaved = 0;
  listView.querySelectorAll(".list-group--store").forEach(g => {
    let total = 0, saved = 0;
    g.querySelectorAll(".list-card").forEach(c => {
      if (c.classList.contains("is-checked")) return;
      const q = +c.querySelector(".counter__num").textContent, p = +c.dataset.price, old = +c.dataset.old || p;
      total += p * q; saved += (old - p) * q;
    });
    paintTotal(g.querySelector(".list-total"), total, saved);
    if (!g.hidden) { all += total; allSaved += saved; }
  });
  paintTotal(document.getElementById("mylist-total"), all, allSaved);
};
// Checkbox (marca / tacha) y contador − / + (mínimo 1) de cada fila
const bindRow = row => {
  const b = row.querySelector(".checkbox");
  b.addEventListener("click", () => {
    const on = b.getAttribute("aria-checked") !== "true";
    b.setAttribute("aria-checked", on);
    row.classList.toggle("is-checked", on);
    updateTotals();
  });
  row.querySelectorAll("[data-qty]").forEach(q => q.addEventListener("click", () => {
    const num = q.parentElement.querySelector(".counter__num");
    num.textContent = Math.max(1, +num.textContent + +q.dataset.qty);
    updateTotals();
  }));
};
listView.querySelectorAll(".list-card").forEach(bindRow);
// Pestañas All / tienda: muestran todo o solo esa tienda
const showListTab = tab => {
  document.querySelectorAll("[data-listtab]").forEach(t => t.classList.toggle("tab-line--selected", t.dataset.listtab === tab));
  listView.querySelectorAll(".list-group").forEach(g => g.hidden = g.dataset.deleted === "true" || g.dataset.empty === "true" || (tab !== "all" && g.dataset.store !== tab && g.dataset.store !== "other"));
  updateTotals();
};
document.querySelectorAll("[data-listtab]").forEach(t => t.addEventListener("click", () => showListTab(t.dataset.listtab)));
// Switch lista / cuadrícula (de momento solo cambia el switch: aún no hay diseño de la vista cuadrícula)
listView.querySelectorAll("[data-switch]").forEach(b => b.addEventListener("click", () => {
  b.closest(".view-switch").dataset.view = b.dataset.switch;
  listView.querySelector(".mylist").dataset.view = b.dataset.switch;
}));
listView.querySelectorAll("[data-close-review]").forEach(b => b.addEventListener("click", () => {
  b.closest(".banner-review").hidden = true;
}));
updateTotals();

// Grupos de tienda vacíos (p. ej. Lidl al principio): ocultos, con su pestaña
const refreshStore = g => {
  const empty = !g.querySelector(".list-card");
  g.dataset.empty = empty;
  document.querySelectorAll(`[data-listtab="${g.dataset.store}"]`).forEach(t => t.hidden = empty || g.dataset.deleted === "true");
  const cur = document.querySelector(".tab-line--selected[data-listtab]");
  showListTab(cur && !cur.hidden ? cur.dataset.listtab : "all");
};
listView.querySelectorAll(".list-group--store").forEach(refreshStore);
// Save del detalle de producto: añade / quita el producto en el grupo de su tienda de la My savings list
const addToMyList = (store, k, p) => {
  const g = listView.querySelector(`.list-group--store[data-store="${store}"]`);
  if (!g || g.querySelector(`.list-card[data-key="${k}"]`)) return;
  g.dataset.deleted = "false";
  const holder = document.createElement("div");
  holder.innerHTML = productCard({ key: k, nome: p.nome, img: `img/viewer/${THUMB_DIR[k] || "products"}/${k}.jpg`, prezzo: p.prezzo, vecchio: p.vecchio, sconto: p.sconto ? [p.sconto, "teal-light"] : null, qty: 1 }).trim();
  const row = holder.firstElementChild;
  g.querySelector(".list-group__items").appendChild(row);
  paintIcons(row); bindRow(row); refreshStore(g);
};
const removeFromMyList = (store, k) => {
  const g = listView.querySelector(`.list-group--store[data-store="${store}"]`);
  const row = g && g.querySelector(`.list-card[data-key="${k}"]`);
  if (!row) return;
  row.remove(); refreshStore(g);
};

// Carrusel del empty state: los puntos siguen al scroll y se pueden pulsar
const bindEmptyCarousel = emptyCarousel => {
  const emptyTrack = emptyCarousel.querySelector(".empty-carousel__track");
  emptyTrack.addEventListener("scroll", () => {
    const i = Math.round(emptyTrack.scrollLeft / emptyTrack.clientWidth);
    emptyCarousel.querySelectorAll("[data-empty-dot]").forEach((d, n) => d.classList.toggle("is-active", n === i));
  }, { passive: true });
  emptyCarousel.querySelectorAll("[data-empty-dot]").forEach(d => d.addEventListener("click", () => emptyTrack.scrollTo({ left: +d.dataset.emptyDot * emptyTrack.clientWidth, behavior: "smooth" })));
};
bindEmptyCarousel(listView.querySelector("[data-empty-carousel]"));
// Papelera de cada grupo (Figma 147:3459 + 147:3745): action sheet "Elimina offerte selezionate / Elimina lista …" → popup de confirmación → borrar.
const dialogs = document.getElementById("dialogs");
dialogs.innerHTML = `
  <div class="actionsheet" data-actionsheet hidden>
    <div class="actionsheet__buttons">
      <button class="actionsheet__btn" data-as="selected">Delete selected offers</button>
      <button class="actionsheet__btn" data-as="list">Delete list <span data-as-name></span></button>
    </div>
    <button class="actionsheet__btn actionsheet__cancel" data-as-cancel>Cancel</button>
  </div>
  <div class="popup-overlay" data-popup hidden>
    <div class="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title">
      <div class="popup__header"><button class="btn-icon" data-popup-close aria-label="Close"><span class="icon" data-icon="close"></span></button></div>
      <div class="popup__body">
        <h2 id="popup-title" class="popup__title">Delete the selected items?</h2>
        <p class="popup__text">This action can’t be undone.</p>
      </div>
      <div class="popup__footer">
        <button class="btn btn--large btn--block btn--primary" data-popup-confirm>Delete</button>
        <button class="popup__link" data-popup-close>Cancel</button>
      </div>
    </div>
  </div>`;
const actionSheet = dialogs.querySelector("[data-actionsheet]"), popup = dialogs.querySelector("[data-popup]");
let deleteCtx = null; // { group, mode: "selected" | "list" }
const groupName = g => g.classList.contains("viewer__list") ? viewers[g.closest(".viewer").dataset.viewerId].nome : g.dataset.store === "other" ? "Other products" : g.dataset.store === "expired" ? "Expired offers" : g.dataset.store;
const closeDeleteDialogs = () => { actionSheet.hidden = true; popup.hidden = true; deleteCtx = null; };
const deleteRows = (g, mode) => {
  if (g.classList.contains("viewer__list")) { // My list del visor: también se quita de sheetSaved y de la My savings list general
    const vd = viewers[g.closest(".viewer").dataset.viewerId];
    [...g.querySelectorAll(mode === "list" ? ".list-card" : ".list-card.is-checked")].forEach(row => {
      const k = row.dataset.key;
      if (k) { sheetSaved.delete(k); removeFromMyList(vd.nome, k); g.removeProduct(k); } else row.remove();
    });
    return g.refresh();
  }
  const store = g.dataset.store, vid = Object.keys(viewers).find(id => viewers[id].nome === store);
  const rows = [...g.querySelectorAll(mode === "list" ? ".list-card" : ".list-card.is-checked")];
  rows.forEach(row => {
    const k = row.dataset.key;
    row.remove();
    if (k && vid) { sheetSaved.delete(k); document.querySelector(`.viewer[data-viewer-id="${vid}"] .viewer__list`).removeProduct(k); } // el visor y su sheet se actualizan
  });
  if (g.classList.contains("list-group--store")) return refreshStore(g);
  if (g.dataset.store !== "other") g.dataset.empty = String(!g.querySelector(".list-card")); // Expired offers vacío: se oculta
  else if (mode === "list") g.dataset.deleted = "true";
  const cur = document.querySelector(".tab-line--selected[data-listtab]");
  showListTab(cur && !cur.hidden ? cur.dataset.listtab : "all");
};
const openDeleteMenu = g => {
  deleteCtx = { group: g };
  actionSheet.querySelector('[data-as="selected"]').hidden = !g.querySelector(".list-card.is-checked");
  actionSheet.querySelector("[data-as-name]").textContent = groupName(g);
  actionSheet.hidden = false;
};
listView.querySelectorAll("[data-delete-group]").forEach(b => b.addEventListener("click", () => openDeleteMenu(b.closest(".list-group"))));
actionSheet.querySelectorAll("[data-as]").forEach(b => b.addEventListener("click", () => {
  deleteCtx.mode = b.dataset.as; actionSheet.hidden = true; popup.hidden = false;
}));
actionSheet.addEventListener("click", e => { if (e.target === actionSheet) closeDeleteDialogs(); });
actionSheet.querySelector("[data-as-cancel]").addEventListener("click", closeDeleteDialogs);
popup.querySelectorAll("[data-popup-close]").forEach(b => b.addEventListener("click", closeDeleteDialogs));
popup.querySelector("[data-popup-confirm]").addEventListener("click", () => {
  const { group, mode } = deleteCtx;
  closeDeleteDialogs();
  deleteRows(group, mode);
});

// "Add product": añade al final de Other products una fila con campo de texto (Figma customProducts 71:3364).
// Enter o salir del campo → se queda como producto normal; si está vacío, la fila desaparece.
const svgIcon = name => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[name]}</svg>`;
listView.querySelector(".list-group__add").addEventListener("click", () => {
  const items = listView.querySelector('[data-store="other"] .list-group__items');
  const row = document.createElement("div");
  row.className = "list-card list-card--custom";
  row.innerHTML = `${checkbox(false)}
    <input class="text-field list-card__field" type="text" placeholder="Product name" aria-label="Product name">
    ${counter(1)}`;
  row.querySelectorAll("[data-icon]").forEach(el => el.innerHTML = svgIcon(el.dataset.icon));
  items.appendChild(row);
  bindRow(row);
  updateTotals(); // sale del empty state si era el primer producto
  const field = row.querySelector("input");
  const done = () => {
    const name = field.value.trim();
    if (!name) { row.remove(); return updateTotals(); }
    const p = document.createElement("p");
    p.className = "list-card__info"; p.textContent = name;
    field.replaceWith(p);
  };
  field.addEventListener("keydown", e => { if (e.key === "Enter") field.blur(); });
  field.addEventListener("blur", done, { once: true });
  field.focus();
});

// Header reducido: al hacer scroll, cuando el título grande "My savings list" sale por arriba,
// queda fijo un header compacto con el título pequeño centrado (las pestañas siguen con el scroll)
const updateCompact = () => {
  const phone = document.querySelector(".phone");
  const header = document.querySelector(".header");
  const titleBottom = document.querySelector(".mylist__title").getBoundingClientRect().bottom;
  phone.classList.toggle("is-compact", phone.dataset.page === "mylist" && titleBottom <= header.offsetHeight + 8);
};
window.addEventListener("scroll", updateCompact, { passive: true });
window.addEventListener("resize", updateCompact);

// Detalle de cada tarjeta que tenga "dettaglio" (de momento solo Coop)
const statusBar = document.querySelector(".status-bar").outerHTML;
const cardDetail = (c, i) => `
  <section class="card-detail" data-detail="${i}" hidden>
    <div class="card-detail__bg" style="background:${c.colore}"></div>
    <header class="card-detail__header">
      ${statusBar}
      <div class="top-bar">
        <button class="btn-icon top-bar__left" data-close-detail aria-label="Back"><span class="icon" data-icon="arrowBack"></span></button>
        <h1 class="top-bar__heading">${c.nome}</h1>
        <button class="btn-icon top-bar__right" aria-label="More options"><span class="icon" data-icon="moreCircular"></span></button>
      </div>
    </header>
    <div class="card-detail__content">
      <div class="barcode-card">
        <img src="${c.dettaglio.barcode}" alt="Barcode">
        <p>${c.dettaglio.codice}</p>
      </div>
      <div>
        <nav class="tabs tabs--full">
          <button class="tab-line tab-line--selected" data-cardtab="stores">Stores &amp; offers</button>
          <button class="tab-line" data-cardtab="info">Info</button>
        </nav>
        <div class="store-panel" data-cardpanel="stores">
          <div class="store-panel__top">
            <div class="store-info">
              <img src="${c.dettaglio.mappa}" alt="">
              <div class="store-info__text">
                <p>${c.dettaglio.indirizzo}</p>
                <strong>${c.dettaglio.distanza}</strong>
              </div>
              <button class="btn-icon" aria-label="Directions"><span class="icon" data-icon="direction"></span></button>
            </div>
            <div class="timetable">
              <div class="timetable__header">
                <div class="timetable__status"><span class="icon" data-icon="time"></span><strong>OPEN</strong>${c.dettaglio.orario}</div>
                <button class="btn-icon btn-icon--sm timetable__toggle" aria-label="Opening hours" aria-expanded="false"><span class="icon icon--sm" data-icon="expandMore"></span></button>
              </div>
              <ul class="timetable__week" hidden>${c.dettaglio.settimana.map(([giorno, ore], g) => `
                <li class="${ore ? "" : "is-closed"} ${g === c.dettaglio.oggi ? "is-today" : ""}"><span>${giorno}</span><span>${ore || "Closed"}</span></li>`).join("")}
              </ul>
            </div>
          </div>
          <hr class="divider">
          <div class="store-panel__flyers">${c.dettaglio.volantini.map(v => `<img src="${v}" alt="${c.nome} flyer">`).join("")}</div>
        </div>
        <!-- Pestaña Info (Figma 57:9018): nombre, fotos de la tarjeta (FRONT / BACK) y nota -->
        <div class="info-panel" data-cardpanel="info" hidden>
          <strong>${c.nome}</strong>
          <hr class="divider">
          <div class="info-panel__photos">
            <button class="photo-card"><span class="icon icon--lg" data-icon="camera"></span>FRONT</button>
            <button class="photo-card"><span class="icon icon--lg" data-icon="camera"></span>BACK</button>
          </div>
          <hr class="divider">
          <input class="info-panel__note" type="text" placeholder="Add a note..." aria-label="Note">
        </div>
      </div>
    </div>
    <div class="card-detail__home"></div>
  </section>`;
document.getElementById("card-details").innerHTML = loyaltyCards.map((c, i) => c.dettaglio ? cardDetail(c, i) : "").join("");

// Abrir: slide in de derecha a izquierda · Cerrar (flecha atrás): sale hacia la derecha
const openDetail = i => {
  const d = document.querySelector(`.card-detail[data-detail="${i}"]`);
  if (!d) return; // tarjeta sin detalle todavía
  d.hidden = false; d.scrollTop = 0;
  d.querySelector('[data-cardtab="stores"]').click();
  d.getBoundingClientRect(); // fuerza el punto de partida para que se vea la animación
  d.classList.add("is-open");
  document.body.style.overflow = "hidden";
};
const closeDetail = d => {
  d.classList.remove("is-open");
  d.addEventListener("transitionend", () => { d.hidden = true; }, { once: true });
  document.body.style.overflow = "";
};
document.querySelectorAll(".loyalty-card").forEach((b, i) => b.addEventListener("click", () => openDetail(i)));
// Pestañas del detalle: "Stores & offers" ↔ "Info"
document.querySelectorAll("[data-cardtab]").forEach(tab => tab.addEventListener("click", () => {
  const d = tab.closest(".card-detail");
  d.querySelectorAll("[data-cardtab]").forEach(t => t.classList.toggle("tab-line--selected", t === tab));
  d.querySelectorAll("[data-cardpanel]").forEach(p => p.hidden = p.dataset.cardpanel !== tab.dataset.cardtab);
}));

// Flecha del horario: despliega / pliega la semana completa
document.querySelectorAll(".timetable__toggle").forEach(b => b.addEventListener("click", () => {
  const open = b.getAttribute("aria-expanded") !== "true";
  b.setAttribute("aria-expanded", open);
  b.closest(".timetable").querySelector(".timetable__week").hidden = !open;
}));
document.querySelectorAll("[data-close-detail]").forEach(b => b.addEventListener("click", () => closeDetail(b.closest(".card-detail"))));

// =========================================================
// VIEWER — visor de folleto (Figma "iPhone_VIEWER", 123:2591)
// Se abre al pulsar un folleto con data-viewer (de momento, el de Lidl en la Home):
// slide in de derecha a izquierda; la flecha atrás lo cierra hacia la derecha.
// =========================================================
const viewers = {
  lidl: {
    nome: "Lidl", logo: "img/logos/lidl.png", distanza: "13.8 km away",
    img: "img/viewer/lidl-flyer.jpg", pagina: "1 of 32", validita: "Valid until Tuesday", lista: 1, next: "coop",
    // Pestaña Products (Figma 101:3871): tarjetas cardProduct
    scadenza: "expires 05/18",
    prodotti: [
      { nome: "Clementines", img: "img/viewer/products/clementines.jpg", prezzo: 2.49, vecchio: 4.19, sconto: "-40%" },
      { nome: "Desantis - Extra Virgin Olive Oil", img: "img/viewer/products/desantis.jpg", prezzo: 5.49 },
      { nome: "Chicken Leg Quarter", img: "img/viewer/products/chicken.jpg", prezzo: 6.89, vecchio: 8.99, sconto: "-23%" },
      { nome: "Lego - \"Speed Champions\" Building Sets", img: "img/viewer/products/lego.jpg", prezzo: 19.99 },
      { nome: "Iceberg Lettuce", img: "img/viewer/products/lettuce.jpg", prezzo: 0.99, vecchio: 1.49, sconto: "-33%" },
      { nome: "Antichi Maestri - Grana Padano PDO Cubes", img: "img/viewer/products/grana.jpg", prezzo: 3.79, vecchio: 4.69, sconto: "-19%" },
    ],
    // Pestaña My list (Figma 101:4078): solo la fila del propio folleto (sin precio); el resto se añade con Save en el sheet
    lista_prodotti: [
      { nome: "", img: "img/viewer/list/flyer.jpg", prezzo: 0, qty: 1, folleto: true },
    ],
    // posición (x, y) de cada pin "+" sobre la imagen de 375 × 602 (esquina superior izquierda del pin de 16 px)
    pins: [[60, 186], [60, 528], [60, 387.29], [180, 264], [172, 391], [291, 387], [287, 524], [164, 524], [291, 264], [60, 287]],
    // zonas pulsables sobre el folleto (px de la imagen de 353 × 602): [producto, x1, y1, x2, y2]
    hotspots: [["clementines", 8, 128, 106, 224], ["lettuce", 8, 226, 106, 322], ["chicken", 118, 166, 254, 310], ["desantis", 256, 188, 347, 312],
      ["avocado", 118, 318, 232, 424], ["grana", 234, 318, 347, 424], ["milbona", 8, 452, 120, 562], ["lego", 122, 478, 232, 566]],
    // producto de cada pin (mismo orden que `pins`); null = aún sin detalle (gambas y rascador)
    pinProducts: ["clementines", "milbona", null, "chicken", "avocado", "grana", null, "lego", "desantis", "lettuce"],
    // Bottom sheet de detalle de producto (Figma 101:3412 → productDetailSheet 123:3025)
    sheet: {
      clementines: { nome: "Clementines", img: "img/viewer/sheet/clementines.jpg", prezzo: 2.49, vecchio: 4.19, sconto: "-40%" },
      desantis:    { nome: "Desantis - Extra Virgin Olive Oil", img: "img/viewer/sheet/desantis.jpg", prezzo: 5.49 },
      chicken:     { nome: "Chicken Leg Quarter", img: "img/viewer/sheet/chicken.jpg", prezzo: 6.89, vecchio: 8.99, sconto: "-23%" },
      lego:        { nome: "Lego - \"Speed Champions\" Building Sets", img: "img/viewer/sheet/lego.jpg", prezzo: 19.99 },
      lettuce:     { nome: "Iceberg Lettuce", img: "img/viewer/sheet/lettuce.jpg", prezzo: 0.99, vecchio: 1.49, sconto: "-33%" },
      grana:       { nome: "Antichi Maestri - Grana Padano PDO Cubes", img: "img/viewer/sheet/grana.jpg", prezzo: 3.79, vecchio: 4.69, sconto: "-19%" },
      avocado:     { nome: "Avocado", img: "img/viewer/sheet/avocado.jpg", prezzo: 0.99, vecchio: 1.49, sconto: "-33%" },
      milbona:     { nome: "Milbona - Quark High Protein", img: "img/viewer/sheet/milbona.jpg", prezzo: 1.29, vecchio: 2.58, sconto: "-50%" },
    },
    negozio: {
      indirizzo: "Via Margherita 20, Bologna", mappa: "img/viewer/sheet/map.jpg",
      settimana: [["Monday", "08:00 / 13:00 - 15:00 / 21:00"], ["Tuesday", "08:00 / 13:00 - 15:00 / 21:00"], ["Wednesday", "08:00 / 13:00 - 15:00 / 21:00"],
        ["Thursday", "08:00 / 13:00 - 15:00 / 21:00"], ["Friday", "08:00 / 13:00 - 15:00 / 21:00"], ["Saturday", "08:00 / 13:00 - 15:00 / 21:00"], ["Sunday", null]],
      telefono: "051 4321 9876", centro: "C.C. Shopville Gran Reno",
    },
    // Pages (Figma 108:532): miniaturas de las páginas del folleto
    pages: Array.from({ length: 15 }, (_, i) => `img/viewer/pages/page-${String(i + 1).padStart(2, "0")}.jpg`),
    // +Flyers (Figma 108:656 "Related flyers"): folletos de otros retailers
    related: [
      { img: "img/viewer/related/penny-1.jpg",   logo: "img/viewer/related/logo-penny-1.png",   retailer: "Penny",    distanza: "1.8 km", tag: "nuovo" },
      { img: "img/viewer/related/penny-2.jpg",   logo: "img/viewer/related/logo-penny-2.png",   retailer: "Penny",    distanza: "1.8 km", tag: null },
      { img: "img/viewer/related/eurospin.jpg",  logo: "img/viewer/related/logo-eurospin.png",  retailer: "Eurospin", distanza: "2.7 km", tag: null },
      { img: "img/viewer/related/conad.jpg",     logo: "img/viewer/related/logo-conad.png",     retailer: "Conad",    distanza: "3.4 km", tag: "nuovo" },
      { img: "img/viewer/related/action.jpg",    logo: "img/viewer/related/logo-action.png",    retailer: "Action",   distanza: "3.1 km", tag: "nuovo" },
      { img: "img/viewer/related/ipercoop.jpg",  logo: "img/viewer/related/logo-ipercoop.png",  retailer: "Ipercoop", distanza: "1.2 km", tag: null },
    ],
  },
  // "Next flyer": otro folleto de la Home (de momento solo se ve su portada; sin pins, productos ni lista)
  coop: {
    nome: "Coop", logo: "img/logos/coop.png", distanza: "423 m away",
    img: "img/home/g-coop.jpg", pagina: "1 of 24", validita: "Valid until Sunday", lista: 0, next: "lidl",
    scadenza: "", prodotti: [], lista_prodotti: [], pins: [],
    pages: ["img/home/g-coop.jpg"],
    related: [],
  },
};
// La imagen del folleto mide 353 × 602 y en el frame de Figma (375 × 602) empieza en x = 11
const FLYER_W = 353, FLYER_H = 602, FLYER_X = 11;
// Bottom sheet de detalle de producto (Figma 123:3025): el producto se rellena al pulsar un pin
const sheetHTML = v => `
    <aside class="sheet" aria-hidden="true">
      <div class="sheet__header">
        <span class="sheet__handle" data-sheet-close></span>
        <button class="btn-icon sheet__close" data-sheet-close aria-label="Close"><span class="icon" data-icon="close"></span></button>
      </div>
      <div class="sheet__scroll">
        <div class="sheet__product">
          <p class="sheet__expires">${v.scadenza}</p>
          <div class="sheet__img"><img src="" alt=""></div>
          <p class="sheet__name"></p>
          <div class="sheet__price-row">
            <p class="sheet__price"></p>
            <button class="btn btn--primary btn--small sheet__save" data-sheet-save>Save</button>
          </div>
          <div class="sheet__old-row"><span class="sheet__old"></span><span class="tag tag--md tag--teal-light sheet__tag"></span></div>
        </div>
        <section class="sheet__store">
          <div class="sheet__store-title">
            <div class="section__text"><h2>Nearest shop</h2></div>
            <button class="btn btn--ghost btn--small">All shops</button>
          </div>
          <img class="sheet__map" src="${v.negozio.mappa}" alt="Map">
          <div class="sheet__rows">
            <div class="sheet__row"><span class="icon" data-icon="location"></span><p>${v.negozio.indirizzo}</p></div>
            <div class="sheet__row sheet__row--top"><span class="icon" data-icon="time"></span>
              <ul class="sheet__week">${v.negozio.settimana.map(([g, o], i) => `<li class="${i === 0 ? "is-today" : ""} ${o ? "" : "is-closed"}"><span>${g}</span><span>${o || "Closed"}</span></li>`).join("")}</ul>
            </div>
            <div class="sheet__row"><span class="icon" data-icon="phone"></span><p>${v.negozio.telefono}</p></div>
            <div class="sheet__row"><span class="icon" data-icon="info"></span><p>${v.negozio.centro}</p></div>
          </div>
        </section>
        <div class="sheet__disclaimer">
          <p>DoveConviene is not responsible for the content shown in the flyers.</p>
          <p>If the information in this section differs from the flyer, please refer to the flyer.</p>
        </div>
      </div>
      <div class="sheet__home"></div>
    </aside>`;
const viewerHTML = (id, v) => `
  <section class="viewer" data-viewer-id="${id}" data-mode="flyer" hidden>
    <header class="viewer__header">
      ${statusBar}
      <div class="viewer__topbar">
        <div class="viewer__left">
          <button class="btn-icon" data-close-viewer aria-label="Back"><span class="icon" data-icon="arrowBack"></span></button>
          <span class="viewer__thumb"><img src="${v.logo}" alt="${v.nome}"></span>
          <span class="viewer__dist">${v.distanza}</span>
          <span class="viewer__sep"></span>
          <button class="btn btn--ghost btn--small viewer__info">+ Info</button>
        </div>
        <div class="viewer__right">
          <button class="btn-icon" aria-label="Favorite"><span class="icon" data-icon="heart"></span></button>
          <button class="btn-icon" data-viewer-clip aria-label="Clip"><span class="icon" data-icon="scissors"></span></button>
          <button class="btn-icon" data-viewer-share aria-label="Share"><span class="icon" data-icon="shareIos"></span></button>
        </div>
      </div>
      <nav class="tabs">
        <button class="tab-line tab-line--selected" data-viewer-tab="flyer">Flyer</button>
        <button class="tab-line" data-viewer-tab="products">Products</button>
        <button class="tab-line" data-viewer-tab="list">My list${v.lista ? ` <span class="tab-badge">${v.lista}</span>` : ""}</button>
      </nav>
    </header>
    <div class="viewer__products">
      ${v.prodotti.length ? "" : `<p class="viewer__empty">No products available for this flyer yet</p>`}
      <div class="viewer__products-title"${v.prodotti.length ? "" : " hidden"}>
        <div class="section__text"><h2>All flyer offers</h2></div>
        <span>${v.scadenza}</span>
      </div>
      <label class="search"${v.prodotti.length ? "" : " hidden"}>
        <span class="icon" data-icon="lens"></span>
        <input type="text" placeholder="Search products">
      </label>
      <div class="viewer__products-grid">
        ${v.prodotti.map(p => `
        <article class="pcard" data-name="${p.nome.toLowerCase()}">
          <div class="pcard__img"><img src="${p.img}" alt="">${p.sconto ? `<span class="tag tag--md tag--teal-light">${p.sconto}</span>` : ""}</div>
          <div class="pcard__info">
            <p class="pcard__name">${p.nome}</p>
            <p class="pcard__price">${euro(p.prezzo)}</p>
            ${p.vecchio ? `<p class="pcard__old">${euro(p.vecchio)}</p>` : ""}
          </div>
        </article>`).join("")}
      </div>
    </div>
    <div class="viewer__list${v.lista_prodotti.length ? "" : " viewer__list--empty"}">
      ${carouselHTML("viewer__empty")}
      <div class="view-switch" data-view="list">
        <span class="view-switch__sel"></span>
        <button class="view-switch__btn" data-switch="list" aria-label="List view"><span class="icon" data-icon="list"></span></button>
        <button class="view-switch__btn" data-switch="grid" aria-label="Grid view"><span class="icon" data-icon="grid"></span></button>
      </div>
      <div class="list-group__title">
        <div class="section__text"><h2>My savings list for this flyer</h2></div>
        ${groupButtons(true)}
      </div>
      <div class="list-group__items">${v.lista_prodotti.map(p => productCard(p)).join("")}</div>
      ${totals()}
      <button class="btn btn--large btn--block btn--primary" data-viewer-all-lists>See all lists</button>
    </div>
    <div class="viewer__pages">
      ${v.pages.map((p, i) => `<button class="viewer__page" data-viewer-page aria-label="Page ${i + 1}"><img src="${p}" alt="Page ${i + 1}"></button>`).join("")}
    </div>
    <div class="viewer__stage">
      <div class="viewer__badges">
        <span class="viewer__tag">${v.pagina}</span>
        <span class="viewer__tag viewer__tag--dark">${v.validita}</span>
      </div>
      <div class="viewer__flyer">
          <img src="${v.img}" alt="${v.nome} flyer">
          ${(v.hotspots || []).map(([k, x1, y1, x2, y2]) => `<button class="viewer__hot" style="left:${(x1 / FLYER_W * 100).toFixed(2)}%;top:${(y1 / FLYER_H * 100).toFixed(2)}%;width:${((x2 - x1) / FLYER_W * 100).toFixed(2)}%;height:${((y2 - y1) / FLYER_H * 100).toFixed(2)}%" data-pin-product="${k}" aria-label="${v.sheet[k].nome}"></button>`).join("")}
          ${v.pins.map(([x, y], i) => { const k = v.pinProducts && v.pinProducts[i], pos = `left:${((x + 8 - FLYER_X) / FLYER_W * 100).toFixed(2)}%;top:${((y + 8) / FLYER_H * 100).toFixed(2)}%`;
            return k ? `<button class="viewer__pinbtn" style="${pos}" data-pin-product="${k}" aria-label="${v.sheet[k].nome}"><span class="viewer__pin"></span></button>` : `<span class="viewer__pinbtn viewer__pinbtn--inert" style="${pos}"><span class="viewer__pin"></span></span>`; }).join("")}
      </div>
    </div>
    <div class="viewer__bar">
      <div class="viewer__bar-tabs">
        <button class="viewer__bar-tab" data-viewer-pages><span class="icon" data-icon="pages"></span>Pages</button>
        <button class="viewer__bar-tab" data-viewer-related><span class="icon" data-icon="flyer"></span>+Flyers</button>
      </div>
      <button class="btn btn--primary btn--small viewer__next" data-viewer-next="${v.next || ""}">Next flyer</button>
    </div>
    <div class="viewer__home"></div>
    ${v.negozio ? sheetHTML(v) : ""}
  </section>`;
// Related flyers (Figma 108:656): pantalla blanca que entra encima del visor al pulsar "+Flyers"
const relatedHTML = (id, v) => `
  <section class="related" data-related-id="${id}" hidden>
    ${statusBar}
    <div class="top-bar">
      <button class="btn-icon top-bar__left" data-close-related aria-label="Back"><span class="icon" data-icon="arrowBack"></span></button>
      <h1 class="top-bar__heading">Related flyers</h1>
    </div>
    <div class="related__scroll">
      <div class="related__grid">${v.related.map(x => flyerCard(x, "default")).join("")}</div>
    </div>
    <div class="related__home"></div>
  </section>`;
document.getElementById("viewers").innerHTML = Object.entries(viewers).map(([id, v]) => viewerHTML(id, v) + relatedHTML(id, v)).join("");

const openViewer = (id, from) => {
  const v = document.querySelector(`.viewer[data-viewer-id="${id}"]`);
  if (!v) return;
  // desde "Next flyer": el nuevo visor entra encima y, al terminar, el anterior se cierra sin animación
  if (from) v.addEventListener("transitionend", e => {
    if (e.target !== v) return;
    const rel = document.querySelector(`.related[data-related-id="${from.dataset.viewerId}"]`);
    [from, rel].forEach(el => { el.style.transition = "none"; el.classList.remove("is-open"); el.hidden = true; el.getBoundingClientRect(); el.style.transition = ""; });
  }, { once: true });
  v.hidden = false;
  setViewerMode(v, "flyer");
  v.getBoundingClientRect(); // fuerza el punto de partida para que se vea la animación
  // los pins (+) parpadean 3 veces y desaparecen cada vez que se abre el visor
  v.classList.remove("pins-blink"); void v.offsetWidth; v.classList.add("pins-blink");
  closeSheet(v);
  v.classList.add("is-open");
  document.body.style.overflow = "hidden";
};
const closeViewer = v => {
  closeSheet(v);
  const rel = document.querySelector(`.related[data-related-id="${v.dataset.viewerId}"]`);
  rel.classList.remove("is-open"); rel.hidden = true;
  v.classList.remove("is-open");
  v.addEventListener("transitionend", () => { v.hidden = true; }, { once: true });
  document.body.style.overflow = "";
};
// Modo del visor: "flyer" (el folleto) o "pages" (rejilla de miniaturas, Figma 108:532)
// Bottom sheet de producto: se abre al pulsar un pin del folleto
// Productos guardados (Save) = los que están en la lista del folleto; arranca con los que ya trae My list
const sheetSaved = new Set(viewers.lidl.lista_prodotti.filter(p => p.key).map(p => p.key));
const THUMB_DIR = { avocado: "list", milbona: "list", clementines: "list" };
const closeSheet = v => {
  const sh = v.querySelector(".sheet");
  if (!sh) return;
  sh.classList.remove("is-open"); sh.setAttribute("aria-hidden", "true");
};
const openSheet = (v, key) => {
  const sh = v.querySelector(".sheet"), p = viewers[v.dataset.viewerId].sheet[key];
  if (!sh || !p) return;
  sh.dataset.key = key;
  sh.querySelector(".sheet__img img").src = p.img;
  sh.querySelector(".sheet__img img").alt = p.nome;
  sh.querySelector(".sheet__name").textContent = p.nome;
  sh.querySelector(".sheet__price").textContent = euro(p.prezzo);
  sh.querySelector(".sheet__old-row").hidden = !p.vecchio;
  sh.querySelector(".sheet__old").textContent = p.vecchio ? euro(p.vecchio) : "";
  sh.querySelector(".sheet__tag").textContent = p.sconto || "";
  paintSave(sh);
  sh.querySelector(".sheet__scroll").scrollTop = 0;
  sh.style.top = (v.querySelector(".viewer__header").offsetHeight + 8) + "px"; // 8 px por debajo del header, como en Figma
  sh.classList.add("is-open"); sh.setAttribute("aria-hidden", "false");
};
const paintSave = sh => {
  const on = sheetSaved.has(sh.dataset.key), b = sh.querySelector("[data-sheet-save]");
  // Guardado: botón circular con check (Figma 137:1089); sin guardar: botón "Save"
  b.innerHTML = on ? '<span class="icon" data-icon="check"></span>' : "Save";
  if (on) paintIcons(b);
  b.classList.toggle("sheet__save--saved", on);
  b.setAttribute("aria-label", on ? "Saved, remove from My list" : "Save to My list");
  b.setAttribute("aria-pressed", on);
};
document.querySelectorAll("[data-pin-product]").forEach(b => b.addEventListener("click", () => openSheet(b.closest(".viewer"), b.dataset.pinProduct)));
document.querySelectorAll("[data-sheet-close]").forEach(b => b.addEventListener("click", () => closeSheet(b.closest(".viewer"))));
document.querySelectorAll("[data-sheet-save]").forEach(b => b.addEventListener("click", () => {
  const sh = b.closest(".sheet"), k = sh.dataset.key;
  const v = b.closest(".viewer"), list = v.querySelector(".viewer__list");
  const vd = viewers[v.dataset.viewerId];
  if (sheetSaved.has(k)) { sheetSaved.delete(k); list.removeProduct(k); removeFromMyList(vd.nome, k); }
  else { sheetSaved.add(k); list.addProduct(k, vd.sheet[k]); addToMyList(vd.nome, k, vd.sheet[k]); }
  paintSave(sh);
}));
const setViewerMode = (v, mode) => {
  closeSheet(v);
  v.dataset.mode = mode;
  v.querySelector(".viewer__pages").scrollTop = 0;
  v.querySelector(".viewer__products").scrollTop = 0;
  v.querySelector(".viewer__list").scrollTop = 0;
  // pestaña seleccionada: Pages cuenta como "Flyer"
  const tab = mode === "pages" ? "flyer" : mode;
  v.querySelectorAll("[data-viewer-tab]").forEach(t => t.classList.toggle("tab-line--selected", t.dataset.viewerTab === tab));
};
// Pestañas Flyer / Products / My list
document.querySelectorAll("[data-viewer-tab]").forEach(t => t.addEventListener("click", () => setViewerMode(t.closest(".viewer"), t.dataset.viewerTab)));
// Buscador de Products: filtra las tarjetas por nombre
document.querySelectorAll(".viewer__products .search input").forEach(inp => inp.addEventListener("input", () => {
  const q = inp.value.trim().toLowerCase();
  inp.closest(".viewer__products").querySelectorAll(".pcard").forEach(c => c.hidden = q && !c.dataset.name.includes(q));
}));
// My list del visor: checkbox, contador y totales (suma de lo no marcado; savings = (precio sin oferta − precio) × cantidad)
document.querySelectorAll(".viewer__list").forEach(list => {
  const update = () => {
    let total = 0, saved = 0;
    list.querySelectorAll(".list-card:not(.is-checked)").forEach(c => {
      const q = +c.querySelector(".counter__num").textContent, p = +c.dataset.price, old = +c.dataset.old || p;
      total += p * q; saved += (old - p) * q;
    });
    paintTotal(list.querySelector(".list-total"), total, saved);
    // contador de la pestaña My list = filas de la lista
    const badge = list.closest(".viewer").querySelector('[data-viewer-tab="list"] .tab-badge');
    if (badge) { const n = list.querySelectorAll(".list-card").length; badge.textContent = n; badge.hidden = !n; }
  };
  const bindRow = row => {
    const b = row.querySelector(".checkbox");
    b.addEventListener("click", () => {
      const on = b.getAttribute("aria-checked") !== "true";
      b.setAttribute("aria-checked", on); row.classList.toggle("is-checked", on); update();
    });
    row.querySelectorAll("[data-qty]").forEach(q => q.addEventListener("click", () => {
      const num = q.parentElement.querySelector(".counter__num");
      num.textContent = Math.max(1, +num.textContent + +q.dataset.qty); update();
    }));
  };
  list.querySelectorAll(".list-card").forEach(bindRow);
  const refreshEmpty = () => list.classList.toggle("viewer__list--empty", !list.querySelector(".list-card"));
  list.refresh = () => { refreshEmpty(); update(); };
  bindEmptyCarousel(list.querySelector("[data-empty-carousel]"));
  list.querySelector("[data-delete-group]").addEventListener("click", () => openDeleteMenu(list));
  // Save en el sheet: añade / quita el producto de la lista de este folleto
  list.addProduct = (k, p) => {
    if (list.querySelector(`.list-card[data-key="${k}"]`)) return;
    const holder = document.createElement("div");
    holder.innerHTML = productCard({ key: k, nome: p.nome, img: `img/viewer/${THUMB_DIR[k] || "products"}/${k}.jpg`, prezzo: p.prezzo, vecchio: p.vecchio, sconto: p.sconto ? [p.sconto, "teal-light"] : null, qty: 1 }).trim();
    const row = holder.firstElementChild;
    list.querySelector(".list-group__items").appendChild(row);
    paintIcons(row); bindRow(row); refreshEmpty(); update();
  };
  list.removeProduct = k => {
    const row = list.querySelector(`.list-card[data-key="${k}"]`);
    if (row) row.remove();
    refreshEmpty(); update();
  };
  list.querySelectorAll("[data-switch]").forEach(b => b.addEventListener("click", () => { b.closest(".view-switch").dataset.view = b.dataset.switch; }));
  // "See all lists": cierra el visor y abre la página My list
  list.querySelector("[data-viewer-all-lists]").addEventListener("click", () => { closeViewer(list.closest(".viewer")); showPage("mylist"); });
  update();
});
// Flecha atrás: desde Pages vuelve al folleto; desde el folleto cierra el visor
document.querySelectorAll("[data-close-viewer]").forEach(b => b.addEventListener("click", () => {
  const v = b.closest(".viewer");
  if (v.querySelector(".sheet.is-open")) closeSheet(v);
  else if (v.dataset.mode === "pages") setViewerMode(v, "flyer"); else closeViewer(v);
}));
document.querySelectorAll("[data-viewer-pages]").forEach(b => b.addEventListener("click", () => setViewerMode(b.closest(".viewer"), "pages")));
// Pulsar una miniatura vuelve al folleto (de momento solo hay la imagen de la primera página)
document.querySelectorAll("[data-viewer-page]").forEach(b => b.addEventListener("click", () => setViewerMode(b.closest(".viewer"), "flyer")));
// "Next flyer": abre el siguiente visor (portada de otro folleto de la Home)
document.querySelectorAll("[data-viewer-next]").forEach(b => b.addEventListener("click", () => {
  if (b.dataset.viewerNext) openViewer(b.dataset.viewerNext, b.closest(".viewer"));
}));
// "+Flyers": Related flyers entra desde la derecha; su flecha atrás lo cierra
document.querySelectorAll("[data-viewer-related]").forEach(b => b.addEventListener("click", () => {
  const rel = document.querySelector(`.related[data-related-id="${b.closest(".viewer").dataset.viewerId}"]`);
  rel.hidden = false; rel.querySelector(".related__scroll").scrollTop = 0;
  rel.getBoundingClientRect();
  rel.classList.add("is-open");
}));
document.querySelectorAll("[data-close-related]").forEach(b => b.addEventListener("click", () => {
  const rel = b.closest(".related");
  rel.classList.remove("is-open");
  rel.addEventListener("transitionend", () => { rel.hidden = true; }, { once: true });
}));
// Los folletos con data-viewer están en secciones generadas: un solo listener sobre el documento
document.addEventListener("click", e => {
  const card = e.target.closest("[data-viewer]");
  if (card) openViewer(card.dataset.viewer);
});
document.addEventListener("keydown", e => {
  const card = e.target.closest && e.target.closest("[data-viewer]");
  if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openViewer(card.dataset.viewer); }
});

// Bottom sheets "Sort by" (categoría: Figma sheet 50:5181 + overlay 50:5180 · + Savings: 157:5441):
// suben desde abajo y oscurecen el fondo. Elegir una opción cambia la etiqueta del botón, reordena y cierra.
const createSortSheet = ({ id, options, trigger, label, onSelect }) => {
  let selected = 0;
  dialogs.insertAdjacentHTML("beforeend", `
    <div class="sort-overlay" data-sortsheet="${id}" aria-hidden="true">
      <div class="sort-sheet" role="dialog" aria-modal="true" aria-labelledby="sort-title-${id}">
        <div class="sheet__header">
          <span class="sheet__handle" data-sort-close></span>
          <button class="btn-icon sheet__close" data-sort-close aria-label="Close"><span class="icon" data-icon="close"></span></button>
        </div>
        <div class="sort-sheet__content">
          <h2 id="sort-title-${id}" class="sort-sheet__title">Sort by</h2>
          <div class="sort-sheet__list" role="radiogroup" aria-labelledby="sort-title-${id}">
            ${options.map((o, i) => `<button class="sort-option" role="radio" aria-checked="${i === 0}" data-sort-option="${i}"><span class="sort-option__radio"></span>${o}</button>`).join("")}
          </div>
        </div>
        <div class="sort-sheet__footer"></div>
      </div>
    </div>`);
  const sheet = dialogs.querySelector(`[data-sortsheet="${id}"]`);
  const setOpen = open => {
    sheet.classList.toggle("is-open", open);
    sheet.setAttribute("aria-hidden", !open);
    if (open) sheet.querySelector(`[data-sort-option="${selected}"]`).focus({ preventScroll: true });
  };
  document.querySelectorAll(trigger).forEach(b => b.addEventListener("click", () => setOpen(true)));
  sheet.addEventListener("click", e => {
    if (e.target === sheet || e.target.closest("[data-sort-close]")) return setOpen(false);
    const opt = e.target.closest("[data-sort-option]");
    if (!opt) return;
    selected = +opt.dataset.sortOption;
    sheet.querySelectorAll("[data-sort-option]").forEach(o => o.setAttribute("aria-checked", o === opt));
    document.querySelectorAll(label).forEach(l => l.textContent = options[selected]);
    onSelect(selected);
    setTimeout(() => setOpen(false), 150);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && sheet.classList.contains("is-open")) setOpen(false); });
};

createSortSheet({
  id: "category", options: ["Suggested", "Most recent", "Expiring soon", "Alphabetical"],
  trigger: "[data-sort-open]", label: "[data-sort-label]", onSelect: renderCategoryGrid,
});
// + Savings: Most recent (por defecto) = de más nueva a más antigua · Most voted = de más a menos "likes"
// (con los mismos likes, primero la más reciente)
const sortSavings = idx => [...savingsList.children]
  .sort((a, b) => (idx === 1 ? b.dataset.likes - a.dataset.likes : 0) || b.dataset.date - a.dataset.date || a.dataset.post - b.dataset.post)
  .forEach(card => savingsList.appendChild(card));
sortSavings(0);
createSortSheet({
  id: "savings", options: ["Most recent", "Most voted"],
  trigger: "[data-savings-sort]", label: "[data-savings-sort-label]",
  onSelect: sortSavings,
});

// =========================================================
// BOTTOM NAV — cambiar de página (Home ↔ Favorites ↔ My cards ↔ My list ↔ Profile)
// =========================================================
const showPage = page => {
  const home = page === "home";
  document.querySelectorAll(".bottom-nav__tab").forEach(t => t.classList.toggle("bottom-nav__tab--selected", t.dataset.page === page));
  document.querySelector(".phone").dataset.page = page;
  document.getElementById("header-home").hidden = !home;
  document.getElementById("header-favorites").hidden = page !== "favorites";
  document.getElementById("view-favorites").hidden = page !== "favorites";
  document.getElementById("view-cards").hidden = page !== "cards";
  document.getElementById("view-profile").hidden = page !== "profile";
  document.getElementById("view-mylist").hidden = page !== "mylist";
  document.querySelector(".phone").classList.remove("is-compact");
  // En la Home se vuelve a la pestaña que estaba seleccionada ("For you" o "+ Savings")
  const view = document.querySelector(".tab-line--selected[data-view]").dataset.view;
  document.getElementById("view-home").hidden = !(home && view === "home");
  document.getElementById("view-savings").hidden = !(home && view === "savings");
  window.scrollTo(0, 0);
};
document.querySelectorAll(".bottom-nav__tab").forEach(tab => tab.addEventListener("click", e => {
  e.preventDefault();
  if (tab.dataset.page) showPage(tab.dataset.page);
}));

// Enlaces que llevan a otra página (p. ej. "Discover more" → Favorites, la misma página que la pestaña del bottom bar)
document.querySelectorAll("[data-goto]").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  showPage(a.dataset.goto);
}));

// =========================================================
// SEARCH SCREEN — Figma "iPhone_SEARCH_first-phase" (178:2874)
// Se abre al pulsar el buscador de la Home; la flecha atrás la cierra.
// =========================================================
const searchGroups = [
  { id: "stores",   title: "Most searched stores",   rows: ["Lidl", "Coop", "Conad"] },
  { id: "recent",   title: "Recent searches",        rows: ["Milk", "Lidl", "Olive oil"], clear: true },
  { id: "products", title: "Most searched products", rows: ["Eggs", "Coffee", "Butter", "Mozzarella", "Bread"] },
];
const searchRow = t => `<button class="search-row" data-search-fill="${t}"><span class="icon" data-icon="lens"></span><span class="search-row__text">${t}</span><span class="icon" data-icon="chevronRight"></span></button>`;
const searchGroupHTML = g => `
  <section class="search-group" data-search-group="${g.id}">
    <div class="search-group__title">
      <div class="search-group__text"><h2>${g.title}</h2></div>
      ${g.clear ? `<button class="search-group__clear" data-search-clear>Clear</button>` : ""}
    </div>
    <div class="search-group__rows">${g.rows.map(searchRow).join("")}</div>
  </section>`;
document.getElementById("search-screen").innerHTML = `
  <section class="search-screen" aria-hidden="true">
    ${document.querySelector(".status-bar").outerHTML}
    <div class="top-bar">
      <button class="btn-icon top-bar__left" data-search-close aria-label="Back"><span class="icon" data-icon="arrowBack"></span></button>
      <h1 class="top-bar__heading">Search</h1>
    </div>
    <div class="search-screen__body">
      <div class="search-screen__searchbar">
        <label class="search">
          <span class="icon" data-icon="lens"></span>
          <input type="text" placeholder="Products or stores" enterkeyhint="search" autocomplete="off">
          <button class="btn-icon search__erase" data-search-erase aria-label="Clear text" type="button"><span class="icon" data-icon="closeCircular"></span></button>
        </label>
        <button class="search-screen__cancel" data-search-cancel type="button">Cancel</button>
      </div>
      <div class="search-screen__suggest">${searchGroups.map(searchGroupHTML).join("")}</div>
      <div class="search-screen__results" data-search-results></div>
    </div>
    <div class="search-screen__home"></div>
  </section>`;
const searchScreen = document.querySelector(".search-screen");
const searchInput = searchScreen.querySelector(".search input");
const searchResults = searchScreen.querySelector("[data-search-results]");

// Segunda fase (Figma "iPhone_SEARCH_second-phase", 178:3169): al escribir, las sugerencias pasan a
// Stores / Brands / Products y cambian con cada letra. Datos de ejemplo del prototipo.
const searchData = {
  stores:   { title: "Stores",   max: 3, thumb: "logo",
    items: [["Lidl", "img/logos/lidl.png"], ["Coop", "img/logos/coop.png"], ["Pam", "img/logos/pam.png"], ["Unieuro", "img/logos/unieuro.png"], ["Arcaplanet", "img/logos/arcaplanet.png"],
            ["Panorama"], ["Conad"], ["Eurospin"], ["Penny"], ["Ipercoop"], ["Action"], ["Carrefour"], ["Esselunga"], ["Decathlon"], ["IKEA"]] },
  brands:   { title: "Brands",   max: 3, thumb: null,
    items: [["Barilla"], ["Parmalat"], ["Pavesi"], ["Pampers"], ["Panzani"], ["Philadelphia"], ["Mulino Bianco"], ["Nutella"], ["Lavazza"], ["Ferrero"], ["Galbani"], ["Bonduelle"], ["De Cecco"]] },
  products: { title: "Products", max: 5, thumb: "tag",
    items: [["Pasta"], ["Penne pasta"], ["Parmigiano Reggiano"], ["Panettone"], ["Pandoro"], ["Passata"], ["Pancetta"], ["Paper towels"], ["Pampers diapers"], ["Peanut butter"],
            ["Milk"], ["Eggs"], ["Coffee"], ["Butter"], ["Olive oil"], ["Mozzarella"], ["Bread"], ["Biscuits"], ["Detergent"]] },
};
const searchExpanded = new Set();
const escHTML = t => t.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
// Posición donde empieza la coincidencia: inicio del nombre o de cualquier palabra
const matchAt = (name, q) => {
  const l = name.toLowerCase();
  for (let i = 0; i < l.length; i++) if ((i === 0 || l[i - 1] === " ") && l.startsWith(q, i)) return i;
  return -1;
};
const typedRow = (name, q, kind, logo) => {
  const i = matchAt(name, q), n = q.length;
  const text = `${escHTML(name.slice(0, i))}<strong>${escHTML(name.slice(i, i + n))}</strong>${escHTML(name.slice(i + n))}`;
  const thumb = kind === "logo" ? `<span class="thumb thumb--lg search-row__thumb"><img src="${logo || IMG.logo}" alt=""></span>`
              : kind === "tag"  ? `<span class="search-row__tag"><span class="icon" data-icon="tag"></span></span>` : "";
  return `<button class="search-row ${thumb ? "search-row--thumb" : ""}" type="button" data-search-fill="${escHTML(name)}">${thumb}<span class="search-row__text">${text}</span><span class="icon" data-icon="chevronRight"></span></button>`;
};
const renderSearchResults = q => {
  const html = Object.entries(searchData).map(([id, g]) => {
    const all = g.items.filter(([n]) => matchAt(n, q) >= 0);
    if (!all.length) return "";
    const open = searchExpanded.has(id), shown = open ? all : all.slice(0, g.max);
    return `<section class="search-group search-group--result" data-search-result="${id}">
      <div class="search-group__title"><div class="search-group__text"><h2>${g.title}</h2></div></div>
      <div class="search-group__rows">${shown.map(([n, logo]) => typedRow(n, q, g.thumb, logo)).join("")}</div>
      ${!open && all.length > g.max ? `<button class="search-group__more" data-search-more="${id}" type="button">Show all</button>` : ""}
    </section>`;
  }).join("");
  searchResults.innerHTML = html || `<p class="search-empty">No results for “${escHTML(q)}”</p>`;
  paintIcons(searchResults);
};
const updateSearch = () => {
  const q = searchInput.value.trim().toLowerCase();
  searchScreen.dataset.phase = q ? "typing" : "";
  if (q) renderSearchResults(q);
};
searchInput.addEventListener("input", () => { searchExpanded.clear(); updateSearch(); });
searchScreen.querySelector("[data-search-erase]").addEventListener("click", () => { searchInput.value = ""; updateSearch(); searchInput.focus(); });
searchScreen.querySelector("[data-search-cancel]").addEventListener("click", () => { searchInput.value = ""; updateSearch(); searchInput.blur(); });
searchScreen.addEventListener("click", e => {
  const more = e.target.closest("[data-search-more]");
  if (more) { searchExpanded.add(more.dataset.searchMore); updateSearch(); return; }
  // pulsar una sugerencia o un resultado rellena el buscador con ese texto
  const row = e.target.closest(".search-row");
  if (row) {
    const text = row.dataset.searchFill || row.querySelector(".search-row__text").textContent;
    searchInput.value = text;
    searchExpanded.clear(); updateSearch();
    // Un retailer con página propia lleva a su retailer page
    const retailer = findRetailer(text);
    if (retailer) { openRetailer(retailer); return; }
    // Un producto lleva a la pantalla de resultados (Figma "iPhone_SEARCH_results", 178:3202): desde "Products" al escribir,
    // y desde "Most searched products" y "Recent searches" de la primera fase (en Recent solo si lo buscado es un producto).
    const isProduct = searchData.products.items.some(([n]) => n === text);
    const fromProducts = row.closest('[data-search-result="products"], [data-search-group="products"]')
                      || (row.closest('[data-search-group="recent"]') && isProduct);
    if (fromProducts) { searchInput.blur(); openResults(text); }
    else searchInput.focus();
  }
});

// =========================================================
// SEARCH RESULTS — Figma "iPhone_SEARCH_results" (178:3202)
// Se abre al pulsar un resultado de "Products"; entra encima de la pantalla de búsqueda.
// =========================================================
document.getElementById("search-screen").insertAdjacentHTML("beforeend", `
  <section class="search-screen search-results" aria-hidden="true">
    ${document.querySelector(".status-bar").outerHTML}
    <div class="search-results__scroll">
      <div class="search-screen__searchbar">
        <label class="search">
          <span class="icon" data-icon="lens"></span>
          <input type="text" readonly aria-label="Search">
          <button class="btn-icon search__erase" data-results-erase aria-label="Clear text" type="button"><span class="icon" data-icon="closeCircular"></span></button>
        </label>
        <button class="search-screen__cancel" data-results-cancel type="button">Cancel</button>
      </div>
      <div class="search-results__filters">
        <button class="search-chip" type="button">Filters</button>
        <button class="search-chip search-chip--city" type="button"><span class="icon" data-icon="location"></span>Bologna</button>
      </div>
      <div class="search-results__body" data-results-body></div>
    </div>
    <button class="btn btn--large btn--primary search-results__save" type="button" aria-label="Save search"><span class="icon" data-icon="bellHeart"></span><span class="search-results__save-label">Save search</span></button>
    <div class="search-screen__home"></div>
  </section>`);
const resultsScreen = document.querySelector(".search-results");
const resultsInput = resultsScreen.querySelector("input");
const resultsBody = resultsScreen.querySelector("[data-results-body]");
const resultRetailers = [["Lidl", "img/logos/lidl.png", "300 m"], ["Coop", "img/logos/coop.png", "450 m"], ["Pam", "img/logos/pam.png", "1.2 km"], ["Unieuro", "img/logos/unieuro.png", "1.5 km"], ["Arcaplanet", "img/logos/arcaplanet.png", "2.1 km"]];
const resultVariants = ["Classic", "Family pack", "Value pack", "Premium", "Organic"];
const resultDiscounts = [50, 30, 20, 40, 25, 35, 15, 45];
const strHash = t => [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
const eur = n => n.toFixed(2).replace(".", ",") + "€";
const resultCard = (name, i) => {
  const h = strHash(name), [shop, logo, dist] = resultRetailers[(h + i) % resultRetailers.length];
  const off = resultDiscounts[(h + i * 3) % resultDiscounts.length];
  const old = 2 + ((h >> 3) + i * 7) % 9 + .99, now = Math.round(old * (100 - off)) / 100;
  return `<article class="result-card">
    <div class="result-card__img">
      <span class="result-card__save" role="img" aria-label="Add to list"><span class="icon" data-icon="myList"></span></span>
      <span class="tag tag--md tag--teal-light">-${off}%</span>
    </div>
    <div class="result-card__info">
      <div class="result-card__retailer">
        <span class="thumb"><img src="${logo}" alt=""></span>
        <div><strong>${shop}</strong><span>${dist}</span></div>
      </div>
      <p class="result-card__name">${escHTML(name)} ${resultVariants[(h + i) % resultVariants.length]}</p>
      <p class="result-card__price">${eur(now)}</p>
      <p class="result-card__old">${eur(old)}</p>
    </div>
    <span class="icon" data-icon="chevronRight"></span>
  </article>`;
};
const openResults = name => {
  resultsInput.value = name;
  const others = searchData.products.items.map(([n]) => n).filter(n => n !== name);
  const start = strHash(name) % others.length;
  const recommended = [0, 1, 2].map(k => others[(start + k) % others.length]);
  resultsBody.innerHTML = `
    <div class="result-list">${[0, 1, 2, 3, 4].map(i => resultCard(name, i)).join("")}</div>
    <section class="search-group">
      <div class="search-group__title"><div class="search-group__text"><h2>Recommended products</h2></div></div>
      <div class="search-group__rows">${recommended.map(searchRow).join("")}</div>
    </section>
    <div class="result-list">${[5, 6, 7].map(i => resultCard(name, i)).join("")}</div>`;
  paintIcons(resultsScreen);
  resultsScreen.querySelector(".search-results__scroll").scrollTop = 0;
  resultsScreen.querySelector(".search-results__save").classList.remove("is-collapsed");
  resultsScreen.setAttribute("aria-hidden", "false");
  resultsScreen.getBoundingClientRect();
  resultsScreen.classList.add("is-open");
  // Figma: pasado un momento el botón "Save search" hace sonar la campana (178:3165)
  const save = resultsScreen.querySelector(".search-results__save");
  save.classList.remove("is-ringing");
  clearTimeout(save._ring); save._ring = setTimeout(() => save.classList.add("is-ringing"), 900);
};
// "Save search" se reduce a un icono (Figma 183:4574) al bajar por la lista y vuelve a su tamaño al subir o llegar arriba
{
  const scroller = resultsScreen.querySelector(".search-results__scroll"), saveBtn = resultsScreen.querySelector(".search-results__save");
  let lastTop = 0;
  scroller.addEventListener("scroll", () => {
    const top = scroller.scrollTop, delta = top - lastTop;
    if (top <= 8) saveBtn.classList.remove("is-collapsed");
    else if (delta > 6) saveBtn.classList.add("is-collapsed");
    else if (delta < -6) saveBtn.classList.remove("is-collapsed");
    if (Math.abs(delta) > 6 || top <= 8) lastTop = top;
  }, { passive: true });
}
const closeResults = immediate => {
  if (immediate) { resultsScreen.style.transition = "none"; }
  resultsScreen.classList.remove("is-open");
  resultsScreen.setAttribute("aria-hidden", "true");
  if (immediate) { resultsScreen.getBoundingClientRect(); resultsScreen.style.transition = ""; }
};
// Tocar el texto vuelve a la búsqueda para editarlo; la X lo borra; Cancel vuelve a las sugerencias iniciales
resultsScreen.querySelector(".search").addEventListener("click", e => {
  e.preventDefault();
  if (e.target.closest("[data-results-erase]")) { searchInput.value = ""; updateSearch(); }
  closeResults(); searchInput.focus({ preventScroll: true });
});
resultsScreen.querySelector("[data-results-cancel]").addEventListener("click", () => {
  searchInput.value = ""; updateSearch(); searchInput.blur(); closeResults();
});
// Las sugerencias de "Recommended products" abren los resultados de ese producto
resultsScreen.addEventListener("click", e => {
  const row = e.target.closest(".search-row");
  if (!row) return;
  searchInput.value = row.dataset.searchFill; updateSearch();
  openResults(row.dataset.searchFill);
});

// =========================================================
// RETAILER PAGE — Figma "iPhone_RETAILER-PAGE_offers_EN" (199:1142)
// Se abre al buscar un retailer en el buscador; la flecha atrás vuelve a la búsqueda.
// De momento solo Unieuro tiene diseño: para añadir otro, agrégalo a retailerPages.
// =========================================================
const RT = n => `img/retailer/${n}.jpg`;
const retailerPages = {
  Unieuro: {
    logo: LOGOS.unieuro,
    masthead: RT("unieuro-masthead"),
    main: { img: RT("unieuro-xl"), title: "Natalissimi da Unieuro", tag: '<span class="tag tag--md tag--orange">-4 days</span>', expires: "Expires Saturday", distanza: "1.2 km" },
    flyers: [["unieuro-1", "nuovo"], ["unieuro-2", "scade"], ["unieuro-3", "scade"], ["unieuro-4", "scade"]]
      .map(([img, tag]) => fc(RT(img), "Unieuro", "978 m", tag, LOGOS.unieuro)),
    // Pestaña "Stores" (Figma 199:1212 sheet a medias · 199:1234 sheet abierto). Pines: [x, y] del frame de 375×684
    store: {
      indirizzo: "Via San Felice, 94, Bologna", distanza: "500 m", orario: "until 21:00", telefono: "051 4321 9876", info: "C.C. Shopville Gran Reno",
      pins: [[274, 103], [274, 334], [34, 33], [34, 182], [34, 374], [150, 374], [82, 148]], selected: [164, 252],
      settimana: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"].map(g => [g, "08:00 / 13:00 - 15:00 / 21:00"]).concat([["Sunday", null]]),
    },
    // Pestaña "List" (Figma 199:1157): productos guardados de este retailer
    list: [["unieuro-list-redmi", "Redmi Note 17 Pro"], ["unieuro-list-mario", "Super Mario Odyssey and Mario Kart 8 Deluxe"]],
  },
};
document.getElementById("search-screen").insertAdjacentHTML("beforeend", `
  <section class="search-screen retailer" aria-hidden="true"></section>`);
const retailerScreen = document.querySelector(".retailer");
const retailerHTML = (name, r) => `
  <div class="retailer__header">
    ${document.querySelector(".status-bar").outerHTML}
    <div class="top-bar">
      <button class="btn-icon top-bar__left" data-retailer-close aria-label="Back"><span class="icon" data-icon="arrowBack"></span></button>
      <h1 class="top-bar__heading retailer__title"><span class="thumb thumb--md"><img src="${r.logo}" alt=""></span>${name}</h1>
      <button class="btn-icon top-bar__right" data-retailer-fav aria-label="Add to favorites" aria-pressed="false"><span class="icon" data-icon="heart"></span></button>
    </div>
    <div class="tabs">
      <button class="tab-line tab-line--selected" data-retailer-tab="offers">Offers</button>
      <button class="tab-line" data-retailer-tab="stores">Stores</button>
      <button class="tab-line" data-retailer-tab="list">List</button>
    </div>
  </div>
  <div class="retailer__scroll">
    <div data-retailer-panel="offers">
    <img class="retailer__masthead" src="${r.masthead}" alt="${name} promotion">
    <div class="retailer__content">
      <button class="retailer__item" type="button">
        <span class="thumb thumb--lg"><img src="${r.logo}" alt=""></span>
        <span class="retailer__item-text">Add loyalty card</span>
        <span class="icon" data-icon="chevronRight"></span>
      </button>
      <article class="retailer__main">
        <div class="retailer__main-info">
          <div class="retailer__main-top">
            <div class="flyer-card__retailer retailer__main-name"><span class="thumb"><img src="${r.logo}" alt=""></span>${name}</div>
            <p>${r.main.title}</p>
          </div>
          <div class="retailer__main-bottom">
            ${r.main.tag}
            <div class="retailer__main-meta"><span>${r.main.expires}</span><span>${r.main.distanza}</span></div>
          </div>
        </div>
        <div class="retailer__main-img"><img src="${r.main.img}" alt="${name} flyer"></div>
      </article>
      <div class="flyer-grid retailer__grid">${r.flyers.map(x => flyerCard(x, "default")).join("")}</div>
      <button class="retailer__item" type="button">
        <img class="retailer__mic" src="img/retailer/mic.svg" alt="">
        <span class="retailer__item-text">Add to Siri</span>
        <span class="icon" data-icon="chevronRight"></span>
      </button>
    </div>
    </div>
    <div class="retailer__content" data-retailer-panel="list" hidden>
      <div class="retailer__products">${r.list.map(([img, alt]) => `<div class="retailer__product"><div><img src="${RT(img)}" alt="${alt}"></div></div>`).join("")}</div>
      <button class="btn btn--large btn--primary btn--block" type="button" data-retailer-full-list>View full list</button>
    </div>
  </div>
  ${storeMapHTML(name, r)}
  <div class="search-screen__home"></div>`;
// Pestaña Stores: mapa con pines y bottom sheet de la tienda (a medias / abierto / cerrado)
const storeMapHTML = (name, r) => {
  const st = r.store, at = ([x, y]) => `style="left:${x}px;top:${y}px"`;
  return `
  <div class="storemap" data-retailer-panel="stores" data-sheet="half" hidden>
    <div class="storemap__layer">
      <img class="storemap__map" src="${RT("unieuro-map")}" alt="Map of ${name} stores in Bologna">
      ${st.pins.map(p => `<img class="storemap__pin" src="img/retailer/unieuro-pin.png" ${at(p)} alt="">`).join("")}
      <button class="storemap__pin storemap__pin--selected" type="button" data-store-pin ${at(st.selected)} aria-label="${name}, ${st.indirizzo}"><img src="img/retailer/unieuro-pin-selected.png" alt=""></button>
    </div>
    <div class="storemap__buttons">
      <button class="btn btn--small btn--primary storemap__all" type="button"><span class="icon icon--sm" data-icon="list"></span>All stores</button>
      <button class="btn btn--primary storemap__gps" type="button" aria-label="My location"><span class="icon icon--sm" data-icon="gps"></span></button>
    </div>
    <section class="storesheet" aria-label="${name} store">
      <div class="sheet__header storesheet__header">
        <button class="sheet__handle storesheet__handle" type="button" data-store-handle aria-label="Expand or collapse"></button>
        <button class="btn-icon sheet__close" type="button" data-store-close aria-label="Close"><span class="icon" data-icon="close"></span></button>
      </div>
      <div class="storesheet__scroll">
        <div class="storesheet__content">
          <div class="storesheet__retailer">
            <div class="flyer-card__retailer retailer__main-name"><span class="thumb thumb--md"><img src="${r.logo}" alt=""></span>${name}</div>
            <div class="storesheet__address">
              <div><p>${st.indirizzo}</p><span>${st.distanza}</span></div>
              <button class="btn-icon" type="button" aria-label="Directions"><span class="icon" data-icon="direction"></span></button>
            </div>
          </div>
          <div class="timetable">
            <div class="timetable__header">
              <div class="timetable__status"><span class="icon" data-icon="time"></span><strong>OPEN</strong>${st.orario}</div>
              <button class="btn-icon btn-icon--sm timetable__toggle" type="button" data-store-hours aria-label="Opening hours" aria-expanded="true"><span class="icon icon--sm" data-icon="expandMore"></span></button>
            </div>
            <ul class="timetable__week">${st.settimana.map(([g, o], i) => `<li class="${o ? "" : "is-closed"} ${i === 0 ? "is-today" : ""}"><span>${g}</span><span>${o || "Closed"}</span></li>`).join("")}</ul>
          </div>
          <div class="storesheet__info">
            <p><span class="icon" data-icon="phone"></span>${st.telefono}</p>
            <p><span class="icon" data-icon="info"></span>${st.info}</p>
          </div>
        </div>
        <div class="storesheet__flyers">${r.flyers.map(x => flyerCard(x, "default")).join("")}</div>
      </div>
    </section>
    <section class="storesheet storelist" aria-label="All ${name} stores">
      <div class="sheet__header storesheet__header">
        <button class="sheet__handle storesheet__handle" type="button" data-store-handle aria-label="Expand or collapse"></button>
        <button class="btn-icon sheet__close" type="button" data-store-close aria-label="Close"><span class="icon" data-icon="close"></span></button>
      </div>
      <div class="storesheet__scroll">
        <ul class="storelist__items">${`
          <li><button class="storelist__item" type="button" data-store-row>
            <span class="thumb thumb--lg"><img src="${r.logo}" alt=""></span>
            <span class="storelist__text">
              <strong>${name}</strong>
              <span class="storelist__line"><span>${st.indirizzo.replace(", Bologna", " - Bologna")}</span><b>${st.distanza}</b></span>
            </span>
            <span class="icon" data-icon="chevronRight"></span>
          </button></li>`.repeat(11)}</ul>
      </div>
    </section>
  </div>`;
};
// El sheet se arrastra: a medias se puede tirar desde cualquier punto; abierto, desde la cabecera (el resto hace scroll)
const bindStoreMap = map => {
  let drag = null, dragged = false, before = "half";
  const set = state => {
    // Cerrar el listado de tiendas vuelve a como estaba antes de "All stores"
    if (state === "closed" && map.dataset.view === "list") { map.dataset.view = "store"; state = before; }
    map.dataset.sheet = state;
    map.querySelectorAll(".storesheet").forEach(s => {
      s.style.transform = "";
      if (state !== "open") s.querySelector(".storesheet__scroll").scrollTop = 0;
    });
  };
  const openList = () => {
    before = map.dataset.sheet;
    map.dataset.view = "list";
    set("half");
  };
  map.querySelectorAll(".storesheet").forEach(sheet => {
  const scroll = sheet.querySelector(".storesheet__scroll");
  sheet.addEventListener("pointerdown", e => {
    dragged = false;
    if (map.dataset.sheet === "open" && !e.target.closest(".storesheet__header")) return;
    drag = { sheet, y: e.clientY, top: sheet.getBoundingClientRect().top - map.getBoundingClientRect().top };
  });
  // Rueda del ratón (ordenador)
  sheet.addEventListener("wheel", e => {
    if (map.dataset.sheet === "half" && e.deltaY > 0) { e.preventDefault(); set("open"); }
    else if (map.dataset.sheet === "open" && e.deltaY < 0 && scroll.scrollTop <= 0) { e.preventDefault(); set("half"); }
  }, { passive: false });
  });
  window.addEventListener("pointermove", e => {
    if (!drag) return;
    const d = e.clientY - drag.y;
    drag.last = d;
    if (!dragged && Math.abs(d) < 6) return;
    dragged = true;
    const sheet = drag.sheet;
    sheet.classList.add("is-dragging");
    const min = sheet.offsetTop;
    sheet.style.transform = `translateY(${Math.max(min, drag.top + d) - min}px)`;
  });
  const end = e => {
    if (!drag) return;
    const d = e.type === "pointercancel" ? drag.last || 0 : e.clientY - drag.y;
    drag.sheet.classList.remove("is-dragging");
    drag = null;
    if (!dragged) return;
    if (d < -40) set("open");
    else if (d > 40) set(map.dataset.sheet === "open" ? "half" : "closed");
    else set(map.dataset.sheet);
  };
  window.addEventListener("pointerup", end);
  window.addEventListener("pointercancel", end);
  map.addEventListener("click", e => {
    if (dragged) { dragged = false; return; } // soltar tras arrastrar no cuenta como clic
    if (e.target.closest("[data-store-close]")) set("closed");
    else if (e.target.closest(".storemap__all")) openList();
    else if (e.target.closest("[data-store-row]")) { map.dataset.view = "store"; set("half"); }
    else if (e.target.closest("[data-store-handle]")) set(map.dataset.sheet === "open" ? "half" : "open");
    else if (e.target.closest("[data-store-pin]") && map.dataset.sheet === "closed") set("half");
    const hours = e.target.closest("[data-store-hours]");
    if (hours) {
      const open = hours.getAttribute("aria-expanded") !== "true";
      hours.setAttribute("aria-expanded", open);
      map.querySelector(".timetable__week").hidden = !open;
    }
  });
};
// Nombre escrito → retailer con página (sin distinguir mayúsculas)
const findRetailer = text => Object.keys(retailerPages).find(n => n.toLowerCase() === text.trim().toLowerCase());
const openRetailer = name => {
  retailerScreen.innerHTML = retailerHTML(name, retailerPages[name]);
  paintIcons(retailerScreen);
  retailerScreen.classList.remove("is-stores");
  bindStoreMap(retailerScreen.querySelector(".storemap"));
  searchInput.blur();
  retailerScreen.setAttribute("aria-hidden", "false");
  retailerScreen.getBoundingClientRect();
  retailerScreen.classList.add("is-open");
};
const closeRetailer = immediate => {
  if (immediate) retailerScreen.style.transition = "none";
  retailerScreen.classList.remove("is-open");
  retailerScreen.setAttribute("aria-hidden", "true");
  if (immediate) { retailerScreen.getBoundingClientRect(); retailerScreen.style.transition = ""; }
};
retailerScreen.addEventListener("click", e => {
  if (e.target.closest("[data-retailer-close]")) return closeRetailer();
  const tab = e.target.closest("[data-retailer-tab]");
  if (tab) {
    retailerScreen.querySelectorAll(".tab-line").forEach(t => t.classList.toggle("tab-line--selected", t === tab));
    retailerScreen.querySelectorAll("[data-retailer-panel]").forEach(p => p.hidden = p.dataset.retailerPanel !== tab.dataset.retailerTab);
    retailerScreen.querySelector(".retailer__scroll").scrollTop = 0;
    retailerScreen.classList.toggle("is-stores", tab.dataset.retailerTab === "stores");
    return;
  }
  // "View full list" lleva a la página My list
  if (e.target.closest("[data-retailer-full-list]")) { closeSearch(); showPage("mylist"); return; }
  const fav = e.target.closest("[data-retailer-fav]");
  if (!fav) return;
  const on = fav.getAttribute("aria-pressed") !== "true";
  fav.setAttribute("aria-pressed", on);
  fav.setAttribute("aria-label", on ? "Remove from favorites" : "Add to favorites");
  fav.querySelector(".icon").innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor">${ICONS[on ? "heartFill" : "heart"]}</svg>`;
});
// Intro / "Buscar" en el teclado con el nombre de un retailer
searchInput.addEventListener("keydown", e => {
  const name = e.key === "Enter" && findRetailer(searchInput.value);
  if (name) { e.preventDefault(); openRetailer(name); }
});

const openSearch = () => {
  searchScreen.setAttribute("aria-hidden", "false");
  searchScreen.getBoundingClientRect(); // fuerza el punto de partida para que se vea la animación
  searchScreen.classList.add("is-open");
  document.body.style.overflow = "hidden";
  setTimeout(() => searchInput.focus({ preventScroll: true }), 360); // al terminar la animación se puede escribir ya
};
const closeSearch = () => {
  searchScreen.classList.remove("is-open");
  searchScreen.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  searchInput.blur(); searchInput.value = ""; searchExpanded.clear(); updateSearch();
  closeResults(true);
  closeRetailer(true);
};
// El buscador de la Home no se escribe: al pulsarlo (o enfocarlo con el teclado) abre la pantalla de búsqueda
const homeSearchInput = document.querySelector("#view-home .search input");
homeSearchInput.addEventListener("focus", () => { homeSearchInput.blur(); openSearch(); });
document.querySelector("#view-home .search").addEventListener("click", e => { e.preventDefault(); openSearch(); });
searchScreen.querySelector("[data-search-close]").addEventListener("click", closeSearch);
searchScreen.querySelector("[data-search-clear]").addEventListener("click", () => searchScreen.querySelector('[data-search-group="recent"]').remove());
document.addEventListener("keydown", e => {
  if (e.key !== "Escape" || !searchScreen.classList.contains("is-open")) return;
  if (retailerScreen.classList.contains("is-open")) { closeRetailer(); return; }
  if (resultsScreen.classList.contains("is-open")) { closeResults(); return; }
  if (searchInput.value) { searchInput.value = ""; updateSearch(); } else closeSearch();
});

// Test A/B: abre la página con ?variante=b para ver la versión alternativa
if (new URLSearchParams(location.search).get("variante") === "b") {
  document.body.classList.add("variante-b");
}
