/* Rishi Birudaraj portfolio — navigation, brand filters, reel carousel, modal */

const brands = [
  { id: "all", name: "All reviews", logo: "All reviews", style: "logo-all" },
  { id: "old-spice", name: "Old Spice", logo: "Old Spice", style: "logo-old-spice" },
  { id: "native", name: "Native", logo: "native", style: "logo-native" },
  { id: "target", name: "Target", logo: "◎ Target", style: "logo-target" },
  { id: "walmart", name: "Walmart", logo: "Protege", style: "logo-walmart" },
  { id: "starbucks", name: "Starbucks", logo: "Starbucks", style: "logo-starbucks" },
  { id: "crest", name: "Crest", logo: "Crest", style: "logo-crest" },
  { id: "pronamel", name: "Pronamel", logo: "Pronamel", style: "logo-pronamel" },
  { id: "hanes", name: "Hanes", logo: "Hanes", style: "logo-hanes" },
  { id: "mojo", name: "Mojo", logo: "Mojo", style: "logo-mojo" },
  { id: "missha", name: "MISSHA", logo: "MISSHA", style: "logo-missha" },
  { id: "wine-insiders", name: "Wine Insiders", logo: "Wine Insiders", style: "logo-wine" },
  { id: "casa-maestri", name: "Casa Maestri", logo: "Casa Maestri", style: "logo-casa" },
  { id: "yoplait", name: "Yoplait Oui", logo: "Oui", style: "logo-yoplait" },
  { id: "glad", name: "Glad", logo: "Glad", style: "logo-glad" },
  { id: "armor-all", name: "Armor All", logo: "Armor All", style: "logo-armor" },
  { id: "head-shoulders", name: "Head & Shoulders", logo: "Head & Shoulders", style: "logo-head" },
  { id: "essenherb", name: "Essenherb", logo: "essenherb", style: "logo-essen" },
  { id: "pegasus", name: "Pegasus", logo: "Pegasus", style: "logo-pegasus" },
  { id: "genius-gourmet", name: "Genius Gourmet", logo: "Genius Gourmet", style: "logo-genius" },
  { id: "bounce", name: "Bounce", logo: "Bounce", style: "logo-bounce" },
  { id: "fix-your-lid", name: "Fix Your Lid", logo: "Fix Your Lid", style: "logo-fix" }
];

const reviews = [
  {
    slug: "pronamel",
    brand: "pronamel",
    brandName: "Pronamel",
    title: "Clinical Cavity Reversal toothpaste",
    category: "Oral care",
    network: "Influenster",
    date: "Nov 30, 2026",
    code: "DgXAN0yTbiE"
  },
  {
    slug: "old-spice-conditioner",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Anchored Strength conditioner",
    category: "Grooming",
    network: "Influenster",
    date: "Nov 30, 2026",
    code: "DgW_k4XzjkT"
  },
  {
    slug: "hanes",
    brand: "hanes",
    brandName: "Hanes",
    title: "Absolute Outdoor wool socks",
    category: "Apparel",
    network: "Influenster",
    date: "Nov 30, 2026",
    code: "DgW9sA-Tpc5"
  },
  {
    slug: "protege",
    brand: "walmart",
    brandName: "Protege · Walmart",
    title: "All-in-One travel power adapter",
    category: "Travel tech",
    network: "Influenster",
    date: "Nov 21, 2026",
    code: "Df_roXkzGcc"
  },
  {
    slug: "old-spice-deodorant",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Velvet Sage & Driftwood + Swagger deodorant",
    category: "Grooming",
    network: "Influenster",
    date: "Nov 21, 2026",
    code: "Df_nE3tzPXu"
  },
  {
    slug: "wine-insiders",
    brand: "wine-insiders",
    brandName: "Wine Insiders",
    title: "Customer Favorites six-bottle half-case",
    category: "Beverage",
    network: "Stack Influence",
    date: "Nov 18, 2026",
    code: "Df38JUVTRX8"
  },
  {
    slug: "casa-maestri",
    brand: "casa-maestri",
    brandName: "Casa Maestri",
    title: "Reserva de MFM tequila flight",
    category: "Spirits",
    network: "Stack Influence",
    date: "Nov 9, 2026",
    code: "Dfg3iXJzKXw"
  },
  {
    slug: "old-spice-windborn",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Windborn Collection Coastal Vanilla deodorant",
    category: "Grooming",
    network: "Influenster",
    date: "Oct 23, 2026",
    code: "De2aSiOyEGI"
  },
  {
    slug: "goodfellow",
    brand: "target",
    brandName: "Target · Goodfellow & Co",
    title: "Macon knit clogs",
    category: "Footwear",
    network: "Influenster",
    date: "Oct 21, 2026",
    code: "DexPfl2S4_f"
  },
  {
    slug: "all-in-motion",
    brand: "target",
    brandName: "Target · All In Motion",
    title: "All In Motion everyday pants",
    category: "Apparel",
    network: "Influenster",
    date: "Oct 17, 2026",
    code: "Dek6tDuT-pR"
  },
  {
    slug: "mojo",
    brand: "mojo",
    brandName: "Mojo",
    title: "Energy Pouches VoxBox",
    category: "Energy",
    network: "Influenster",
    date: "Oct 11, 2026",
    code: "DeV38Rjz8V0"
  },
  {
    slug: "pegasus",
    brand: "pegasus",
    brandName: "Pegasus",
    title: "Dream Patches under-eye patches",
    category: "Beauty",
    network: "Stack Influence",
    date: "Oct 3, 2026",
    code: "DeBKe9Wzja7"
  },
  {
    slug: "native-body-wash",
    brand: "native",
    brandName: "Native",
    title: "White Pumpkin & Clove body wash",
    category: "Personal care",
    network: "Influenster",
    date: "Sep 25, 2026",
    code: "DdsviIzzy9p"
  },
  {
    slug: "crest",
    brand: "crest",
    brandName: "Crest",
    title: "Sensitivity Relief toothpaste",
    category: "Oral care",
    network: "Influenster",
    date: "Sep 25, 2026",
    code: "Ddss2PaTfus"
  },
  {
    slug: "missha",
    brand: "missha",
    brandName: "MISSHA",
    title: "PDRN NAD+ Firming Repair Cream",
    category: "K-beauty",
    network: "Stack Influence",
    date: "Sep 19, 2026",
    code: "Dde5ExKSfWG"
  },
  {
    slug: "old-spice-nfl-2in1",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Old Spice x NFL 2-in-1 shampoo & conditioner",
    category: "Grooming",
    network: "Influenster",
    date: "Sep 14, 2026",
    code: "DdSVN8ZTLAO"
  },
  {
    slug: "old-spice-nfl-gel",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Old Spice x NFL MVP styling gel",
    category: "Grooming",
    network: "Influenster",
    date: "Sep 14, 2026",
    code: "DdSUYsOzOSp"
  },
  {
    slug: "head-shoulders",
    brand: "head-shoulders",
    brandName: "Head & Shoulders",
    title: "Glacier Mint dandruff shampoo",
    category: "Hair care",
    network: "Influenster",
    date: "Sep 10, 2026",
    code: "DdFy-SDTCkS"
  },
  {
    slug: "glad",
    brand: "glad",
    brandName: "Glad",
    title: "ForceFlex MaxStrength drawstring bags",
    category: "Household",
    network: "Influenster",
    date: "Aug 7, 2026",
    code: "DbuTmk1zgzp"
  },
  {
    slug: "essenherb",
    brand: "essenherb",
    brandName: "Essenherb",
    title: "Day to Night skincare routine",
    category: "K-beauty",
    network: "Stack Influence",
    date: "Aug 2, 2026",
    code: "Dbh-y5kzKv-"
  },
  {
    slug: "genius-gourmet",
    brand: "genius-gourmet",
    brandName: "Genius Gourmet",
    title: "Sparkling protein pink lemonade",
    category: "Nutrition",
    network: "Influenster",
    date: "Aug 2, 2026",
    code: "DbhYI1SzeEF"
  },
  {
    slug: "bounce",
    brand: "bounce",
    brandName: "Bounce",
    title: "Mega Bounty pet hair sheets",
    category: "Household",
    network: "Influenster",
    date: "Jul 23, 2026",
    code: "DbJz26mhmuu"
  },
  {
    slug: "yoplait",
    brand: "yoplait",
    brandName: "Yoplait Oui",
    title: "French-style berry yogurt",
    category: "Food",
    network: "Influenster",
    date: "Jun 28, 2026",
    code: "DaHboRaTGmh"
  },
  {
    slug: "armor-all",
    brand: "armor-all",
    brandName: "Armor All",
    title: "Podium Series x Oracle Red Bull Racing",
    category: "Auto care",
    network: "Influenster",
    date: "May 13, 2026",
    code: "DYS8I7zPavo"
  },
  {
    slug: "fix-your-lid",
    brand: "fix-your-lid",
    brandName: "Fix Your Lid",
    title: "Tea tree & mint shampoo",
    category: "Hair care",
    network: "Influenster",
    date: "Mar 28, 2026",
    code: "DWa0bZAk00r"
  },
  {
    slug: "native-deodorant",
    brand: "native",
    brandName: "Native",
    title: "Balsam & White Woods deodorant",
    category: "Personal care",
    network: "Influenster",
    date: "Feb 18, 2026",
    code: "DU6whQZkmp2"
  },
  {
    slug: "starbucks",
    brand: "starbucks",
    brandName: "Starbucks",
    title: "Mango Dragonfruit Refresher concentrate",
    category: "Beverage",
    network: "Influenster",
    date: "Feb 11, 2026",
    code: "DUnsi7Dk7wE"
  },
  {
    slug: "old-spice-spray",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Sea Salt hair finishing spray",
    category: "Grooming",
    network: "Influenster",
    date: "Jan 31, 2026",
    code: "DULeNgak7P_"
  },
  {
    slug: "old-spice-bearglove",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Bearglove Crisp Orchard face + body wash",
    category: "Grooming",
    network: "Influenster",
    date: "Dec 12, 2025",
    code: "DSJmseWkV5R"
  },
  {
    slug: "old-spice-krakengard",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Krakengard body wash",
    category: "Grooming",
    network: "Influenster",
    date: "Dec 11, 2025",
    code: "DSGqKxJD0nB"
  },
  {
    slug: "old-spice-swagger-spray",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "Swagger body spray",
    category: "Grooming",
    network: "Influenster",
    date: "Oct 22, 2025",
    code: "DQGl38xDsbZ"
  },
  {
    slug: "old-spice-nfl-deodorant",
    brand: "old-spice",
    brandName: "Old Spice",
    title: "NFL Collection Clutch Play C.J. deodorant",
    category: "Grooming",
    network: "Influenster",
    date: "Oct 1, 2025",
    code: "DPR5PwmE92Z"
  }
];

/* Brands and products confirmed in Gmail, the Influenster recap, or direct confirmation that do not have a public reel yet. */
const campaignBrands = [
  { name: "Viking Revolution", logo: "Viking Revolution", style: "logo-viking", product: "Solid cologne 4-pack", network: "Test and Influence", source: "Paid test" },
  { name: "Viking Revolution", logo: "Viking Revolution", style: "logo-viking", product: "Travel-size cologne sampler set", network: "Test and Influence", source: "Paid test" },
  { name: "Boka", logo: "boka", style: "logo-boka", product: "Mint Mask jar", network: "Test and Influence", source: "Paid test" },
  { name: "Stonyfield Farm", logo: "Stonyfield", style: "logo-stonyfield", product: "Protein Mixed Berry 4CT", network: "Influenster", source: "Target gift card deal" },
  { name: "JB Weld", logo: "JB Weld", style: "logo-jbweld", product: "Fix & Repair", network: "Influenster", source: "Gifted campaign" },
  { name: "Fairlife", logo: "fairlife", style: "logo-fairlife", product: "Milk", network: "Influenster", source: "Walgreens gift card deal" },
  { name: "Dr. Squatch", logo: "Dr. Squatch", style: "logo-squatch", product: "Deodorant", network: "Influenster", source: "Target gift card deal" },
  { name: "Farmer John", logo: "Farmer John", style: "logo-farmerjohn", product: "Chorizo", network: "Influenster", source: "Albertsons gift card deal" },
  { name: "Rain-X", logo: "Rain-X", style: "logo-rainx", product: "Vision 16\"", network: "Influenster", source: "Gifted campaign" },
  { name: "CeraVe", logo: "CeraVe", style: "logo-cerave", product: "Invisible Sheer Sunscreen", network: "Influenster", source: "Gifted campaign" },
  { name: "Lee Kum Kee", logo: "Lee Kum Kee", style: "logo-lkk", product: "Sauce", network: "Influenster", source: "Gifted campaign" },
  { name: "Michael Kors", logo: "Michael Kors", style: "logo-kors", product: "Pour Homme Absolu", network: "Influenster", source: "Gifted campaign" },
  { name: "Café Bustelo", logo: "Café Bustelo", style: "logo-bustelo", product: "Iced coffee beverages", network: "Influenster", source: "Target gift card deal" },
  { name: "Authentic Asia", logo: "Authentic Asia", style: "logo-asia", product: "Frozen meals", network: "Influenster", source: "Walmart gift card deal" },
  { name: "Mainstays · BH&G", logo: "Mainstays · BH&G", style: "logo-mainstays", product: "Wax warmers, oil diffusers", network: "Influenster", source: "Gifted campaign" }
];

/* Extra products from Gmail for brands that already have reel cards. */
const inboxExtras = [
  { brand: "Native", products: ["WellCrafted deodorant sticks", "Sandalwood & Shea Butter shampoo & conditioner", "Surf Club deodorant stick", "Whole Body shave cream", "Santal & Leather hair care", "Scalp Detox & Refresh hair care"] },
  { brand: "Old Spice", products: ["Hair styling products for men"] },
  { brand: "Head & Shoulders", products: ["2-in-1 Advanced Scalp Care", "Clinical Strength Dry Scalp Rescue shampoo"] },
  { brand: "Fix Your Lid", products: ["Coconut Chaos body wash for men"] },
  { brand: "Protege", products: ["Xtreme"] },
  { brand: "Multi Brand", products: ["Accessories & apparel", "Men's apparel and shoes", "Clothes — Target gift card deals"] }
];

/* TikTok posts: product reviews and software collabs (Noise partner brands). */
const tiktokPosts = [
  { slug: "deal-seek", brand: "DealSeek", title: "Finding Amazon deals for a fraction of the price with the DealSeek app", url: "https://www.tiktok.com/@rishibirudaraj/photo/7696094448761048351" },
  { slug: "noise-app", brand: "Noise", title: "Trying side hustles, then downloading the Noise app", url: "https://www.tiktok.com/@rishibirudaraj/photo/7696089169180855583" },
  { slug: "old-spice-krakengard-tt", brand: "Old Spice", title: "Krakengard aluminum-free deodorant with deep ocean scent", url: "https://www.tiktok.com/@rishibirudaraj/video/7581251333903207711" },
  { slug: "hs-2in1", brand: "Head & Shoulders", title: "2-in-1 formula for dandruff control and hydrated hair", url: "https://www.tiktok.com/@rishibirudaraj/video/7640297469603056926" },
  { slug: "hs-shampoo", brand: "Head & Shoulders", title: "Shampoo for lighter hair and more volume", url: "https://www.tiktok.com/@rishibirudaraj/video/7633183390774168862" },
  { slug: "decory-rescued", brand: "Decory", title: "AI rescued my living room", url: "https://www.tiktok.com/@rishibirudaraj/video/7532466363567263006" },
  { slug: "toongether-comic-drama", brand: "Toongether", title: "Craft your comic drama", url: "https://www.tiktok.com/@rishibirudaraj/video/7534083958338850078" },
  { slug: "blockr-scams", brand: "Blockr", title: "Identify scams instantly", url: "https://www.tiktok.com/@rishibirudaraj/video/7534082869875068191" },
  { slug: "engine-coding", brand: "Engine", title: "Office vs. beach coding vibes", url: "https://www.tiktok.com/@rishibirudaraj/video/7534082295783755039" },
  { slug: "pingoai-japanese", brand: "PingoAI", title: "Learn to speak Japanese quick", url: "https://www.tiktok.com/@rishibirudaraj/video/7533785917782248734" },
  { slug: "tldl-study", brand: "TLDL", title: "From failing to thriving with study hacks", url: "https://www.tiktok.com/@rishibirudaraj/video/7533784706127547679" },
  { slug: "recentfollow-cheating", brand: "RecentFollow", title: "Signs he is cheating online", url: "https://www.tiktok.com/@rishibirudaraj/video/7533783236967763230" },
  { slug: "recentfollow-ex", brand: "RecentFollow", title: "He refollowed his ex", url: "https://www.tiktok.com/@rishibirudaraj/video/7532935128138468638" },
  { slug: "engine-vibe-coding", brand: "Engine", title: "Say no to vibe coding", url: "https://www.tiktok.com/@rishibirudaraj/video/7532467874754071838" },
  { slug: "decory-living-room", brand: "Decory", title: "AI redecorated my living room", url: "https://www.tiktok.com/@rishibirudaraj/video/7534084676122578207" },
  { slug: "toongether-superman", brand: "Toongether", title: "Make your own Superman comic", url: "https://www.tiktok.com/@rishibirudaraj/video/7532464351492476191" }
];

(function () {
  "use strict";

  const reelUrl = (code) => `https://www.instagram.com/reel/${code}/`;
  const state = { filter: "all" };

  /* ---------------- Navigation ---------------- */

  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");

  const closeNav = () => {
    document.body.classList.remove("nav-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  };

  menuToggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeNav));

  document.addEventListener("click", (event) => {
    if (!document.body.classList.contains("nav-open")) return;
    if (header.contains(event.target)) return;
    closeNav();
  });

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Active nav highlighting */
  const navLinks = Array.from(nav.querySelectorAll("a"));
  const sectionMap = new Map();
  navLinks.forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    const section = document.getElementById(id);
    if (section) sectionMap.set(section, link);
  });

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => link.classList.remove("active"));
          const activeLink = sectionMap.get(entry.target);
          if (activeLink) activeLink.classList.add("active");
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    sectionMap.forEach((_, section) => navObserver.observe(section));
  }

  /* ---------------- Scroll reveal ---------------- */

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  /* ---------------- Creator: brand wall ---------------- */

  const brandWall = document.getElementById("brandWall");
  const reelTrack = document.getElementById("reelTrack");
  const filterLabel = document.getElementById("reviewFilterLabel");
  const reviewCount = document.getElementById("reviewCount");
  const prevBtn = document.getElementById("prevReel");
  const nextBtn = document.getElementById("nextReel");
  const progress = document.getElementById("carouselProgress");
  const carouselHead = document.querySelector(".carousel-head");

  const brandCounts = new Map();
  reviews.forEach((review) => {
    brandCounts.set(review.brand, (brandCounts.get(review.brand) || 0) + 1);
  });

  function renderBrands() {
    brandWall.innerHTML = brands
      .map((brand) => {
        const count = brand.id === "all" ? reviews.length : brandCounts.get(brand.id) || 0;
        const active = brand.id === state.filter;
        return `
          <button class="brand-tile${active ? " is-active" : ""}" type="button" data-brand="${brand.id}" aria-pressed="${active}" aria-label="Show ${brand.name} reviews (${count})">
            <span class="brand-logo ${brand.style}">${brand.logo}</span>
            <span class="brand-count">${count} ${count === 1 ? "reel" : "reels"}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderReviews() {
    const filtered = state.filter === "all" ? reviews : reviews.filter((review) => review.brand === state.filter);
    const activeBrand = brands.find((brand) => brand.id === state.filter);

    filterLabel.textContent = state.filter === "all" ? "All brand reviews" : `${activeBrand ? activeBrand.name : "Brand"} reviews`;
    reviewCount.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? "reel" : "reels"}`;

    reelTrack.innerHTML = filtered
      .map(
        (review) => `
        <article class="reel-card" data-brand="${review.brand}">
          <button class="reel-poster" type="button" data-code="${review.code}" data-title="${review.title}" data-brand-name="${review.brandName}" aria-label="Play ${review.brandName} review: ${review.title}">
            <img src="assets/reels/${review.slug}.jpg" alt="${review.brandName} ${review.title} review poster" width="361" height="640" loading="lazy" decoding="async">
            <span class="reel-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg>
            </span>
            <span class="reel-brand">${review.brandName}</span>
          </button>
          <div class="reel-body">
            <div class="reel-meta">
              <span>${review.category}</span>
              <span>${review.network}</span>
            </div>
            <h3>${review.title}</h3>
            <div class="reel-foot">
              <span>${review.date}</span>
              <a href="${reelUrl(review.code)}" target="_blank" rel="noopener" aria-label="Open ${review.title} on Instagram">Watch reel ↗</a>
            </div>
          </div>
        </article>
      `
      )
      .join("");

    reelTrack.scrollLeft = 0;
    requestAnimationFrame(updateCarousel);
  }

  function setFilter(id) {
    state.filter = id;
    renderBrands();
    renderReviews();
    bindPosterButtons();

    if (carouselHead) {
      const top = carouselHead.getBoundingClientRect().top;
      if (top > window.innerHeight * 0.72) {
        carouselHead.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      }
    }
  }

  brandWall.addEventListener("click", (event) => {
    const tile = event.target.closest(".brand-tile");
    if (!tile) return;
    setFilter(tile.dataset.brand);
  });

  /* ---------------- Carousel controls ---------------- */

  function updateCarousel() {
    const maxScroll = Math.max(0, reelTrack.scrollWidth - reelTrack.clientWidth);
    prevBtn.disabled = reelTrack.scrollLeft <= 2;
    nextBtn.disabled = reelTrack.scrollLeft >= maxScroll - 2;

    const widthPct = Math.min(100, Math.max(14, (reelTrack.clientWidth / Math.max(1, reelTrack.scrollWidth)) * 100));
    progress.style.width = `${widthPct}%`;
    const ratio = maxScroll > 0 ? Math.min(1, reelTrack.scrollLeft / maxScroll) : 0;
    const travelPct = ratio * ((100 - widthPct) / widthPct) * 100;
    progress.style.transform = `translateX(${travelPct}%)`;
  }

  function scrollCards(direction) {
    const card = reelTrack.querySelector(".reel-card");
    const step = card ? card.getBoundingClientRect().width + 16 : 286;
    reelTrack.scrollBy({ left: direction * step * 2, behavior: reduceMotion ? "auto" : "smooth" });
  }

  prevBtn.addEventListener("click", () => scrollCards(-1));
  nextBtn.addEventListener("click", () => scrollCards(1));
  reelTrack.addEventListener("scroll", updateCarousel, { passive: true });

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(updateCarousel, 120);
  });

  reelTrack.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollCards(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollCards(-1);
    }
  });

  /* ---------------- Reel modal ---------------- */

  const modal = document.getElementById("reelModal");
  const modalBackdrop = modal.querySelector(".modal-backdrop");
  const modalDialog = modal.querySelector(".modal-dialog");
  const modalClose = document.getElementById("modalClose");
  const modalTitle = document.getElementById("modalTitle");
  const modalEyebrow = modal.querySelector(".modal-head .eyebrow");
  const modalFrame = modal.querySelector(".modal-frame");
  const modalLoading = document.getElementById("modalLoading");
  const modalIframe = document.getElementById("reelFrame");
  const modalLink = document.getElementById("modalLink");
  let lastFocus = null;

  modalIframe.addEventListener("load", () => {
    modalFrame.classList.add("is-loaded");
  });

  function bindPosterButtons() {
    reelTrack.querySelectorAll(".reel-poster").forEach((button) => {
      button.addEventListener("click", () => {
        const { code, title, brandName } = button.dataset;
        openReel(code, title, brandName, button);
      });
    });
  }

  function openReel(code, title, brandName, trigger) {
    lastFocus = trigger || document.activeElement;
    modalTitle.textContent = title;
    if (modalEyebrow) modalEyebrow.textContent = `Brand review · ${brandName}`;
    modalLink.href = reelUrl(code);
    modalFrame.classList.remove("is-loaded");
    modalLoading.textContent = "Loading reel…";
    modalIframe.src = `https://www.instagram.com/reel/${encodeURIComponent(code)}/embed/`;
    modal.hidden = false;
    document.body.classList.add("modal-open");
    closeNav();

    const dialog = modalDialog;
    dialog.style.animation = "none";
    void dialog.offsetWidth;
    dialog.style.animation = "";

    requestAnimationFrame(() => modalClose.focus());
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    modalIframe.src = "about:blank";
    modalFrame.classList.remove("is-loaded");
    if (lastFocus && document.contains(lastFocus)) {
      lastFocus.focus({ preventScroll: true });
    }
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!modal.hidden) closeModal();
      if (document.body.classList.contains("nav-open")) closeNav();
    }

    if (event.key === "Tab" && !modal.hidden) {
      const focusable = Array.from(
        modalDialog.querySelectorAll('button, a[href], iframe, [tabindex]:not([tabindex="-1"])')
      ).filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------------- Creator: brand inbox ---------------- */

  const inboxGrid = document.getElementById("inboxGrid");
  const inboxExtraGrid = document.getElementById("inboxExtraGrid");
  const escapeHtml = (value) =>
    String(value).replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));

  function renderInbox() {
    if (!inboxGrid || !inboxExtraGrid) return;

    inboxGrid.innerHTML = campaignBrands
      .map(
        (item) => `
        <article class="inbox-card">
          <span class="brand-logo ${item.style}">${escapeHtml(item.logo)}</span>
          <p class="inbox-product">${escapeHtml(item.product)}</p>
          <div class="inbox-meta">
            <span class="inbox-network">${escapeHtml(item.network)}</span>
            <span>${escapeHtml(item.source)}</span>
          </div>
        </article>
      `
      )
      .join("");

    inboxExtraGrid.innerHTML = inboxExtras
      .map(
        (item) => `
        <div class="inbox-extra">
          <h4>${escapeHtml(item.brand)}</h4>
          <p>${item.products.map(escapeHtml).join(" · ")}</p>
        </div>
      `
      )
      .join("");
  }

  /* ---------------- Creator: TikTok posts ---------------- */

  const tiktokGrid = document.getElementById("tiktokGrid");

  function renderTiktok() {
    if (!tiktokGrid) return;
    tiktokGrid.innerHTML = tiktokPosts
      .map(
        (post) => `
        <article class="tt-card">
          <a class="tt-poster" href="${post.url}" target="_blank" rel="noopener" aria-label="Watch ${escapeHtml(post.brand)} on TikTok: ${escapeHtml(post.title)}">
            <img src="assets/tiktok/${post.slug}.jpg" alt="${escapeHtml(post.brand)} TikTok post" width="361" height="640" loading="lazy" decoding="async">
            <span class="reel-play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5-11-6.5z"/></svg></span>
            <span class="reel-brand">${escapeHtml(post.brand)}</span>
          </a>
          <div class="reel-body">
            <div class="reel-meta"><span>TikTok post</span><span>@rishibirudaraj</span></div>
            <h3>${escapeHtml(post.title)}</h3>
            <div class="reel-foot">
              <span>${escapeHtml(post.brand)}</span>
              <a href="${post.url}" target="_blank" rel="noopener">Watch on TikTok ↗</a>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ---------------- Init ---------------- */

  renderTiktok();
  renderInbox();
  renderBrands();
  renderReviews();
  bindPosterButtons();
  updateCarousel();
})();
