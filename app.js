// =======================
// Config: EmailJS
// =======================
const EMAILJS_PUBLIC_KEY  = "z_HqpgToNz4z_7cLh";
const EMAILJS_SERVICE_ID  = "service_x7pr9gn";
const EMAILJS_TEMPLATE_ID = "template_w071iuu";

// =======================
// Navbar hide / show on scroll
// =======================
let prevScroll = window.pageYOffset || 0;
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  const current = window.pageYOffset || 0;
  // hide when scrolling down, show when up
  navbar.style.top = (current > prevScroll) ? "-90px" : "0";
  prevScroll = current;

  // toggle scrollToTop button
  const scrollTopBtn = document.getElementById("scrollTop");
  if(current > 240){
    scrollTopBtn.style.display = "flex";
    scrollTopBtn.style.opacity = "1";
  } else {
    scrollTopBtn.style.opacity = "0";
    scrollTopBtn.style.display = "none";
  }
});

// Scroll-to-top
document.getElementById("scrollTop").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// =======================
// Catalog filters / search / sort
// =======================
const filterBtns = document.querySelectorAll(".filter-btn");
const cardsContainer = document.getElementById("catalogGrid");
let activeFilter = "all";

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    filterAndRender();
  });
});

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
searchInput.addEventListener("input", filterAndRender);
sortSelect.addEventListener("change", filterAndRender);

function getCards(){
  return Array.from(cardsContainer.querySelectorAll(".car-card"));
}
function filterAndRender(){
  const query = searchInput.value.trim().toLowerCase();
  const cards = getCards();

  // filter
  cards.forEach(card => {
    const cats = (card.dataset.category || "").toLowerCase();
    const text = card.innerText.toLowerCase();
    const byFilter = (activeFilter === "all") || cats.includes(activeFilter);
    const byQuery  = !query || text.includes(query);
    card.style.display = (byFilter && byQuery) ? "" : "none";
  });

  // sort (only visible cards)
  const visibleCards = cards.filter(c => c.style.display !== "none");
  const sort = sortSelect.value;

  if(sort !== "default"){
    visibleCards.sort((a,b) => {
      const priceA = +a.dataset.price, priceB = +b.dataset.price;
      const hpA = +a.dataset.hp, hpB = +b.dataset.hp;
      const yearA = +a.dataset.year, yearB = +b.dataset.year;
      switch(sort){
        case "price-asc":  return priceA - priceB;
        case "price-desc": return priceB - priceA;
        case "hp-desc":    return hpB - hpA;
        case "year-desc":  return yearB - yearA;
      }
      return 0;
    });
    // re-append in sorted order
    visibleCards.forEach(card => cardsContainer.appendChild(card));
  }
}

// Initial render
filterAndRender();

// =======================
// Map (Leaflet) — worldwide sample locations
// =======================
const map = L.map('dealersMap', { scrollWheelZoom: false }).setView([20, 0], 2);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '&copy; OpenStreetMap'
}).addTo(map);

const dealerLocations = [
  { name: "Detroit HQ", coords: [42.3314, -83.0458] },
  { name: "Los Angeles Dealer", coords: [34.0522, -118.2437] },
  { name: "New York Dealer", coords: [40.7128, -74.0060] },
  { name: "Buenos Aires Dealer", coords: [-34.6037, -58.3816] },
  { name: "London Dealer", coords: [51.5074, -0.1278] },
  { name: "Dubai Dealer", coords: [25.2048, 55.2708] },
  { name: "Tokyo Dealer", coords: [35.6895, 139.6917] },
  { name: "Sydney Dealer", coords: [-33.8688, 151.2093] },
];

dealerLocations.forEach(loc => {
  L.marker(loc.coords).addTo(map).bindPopup(`<strong>${loc.name}</strong>`);
});

// =======================
// EmailJS
// =======================
(function() {
  if(window.emailjs) {
    emailjs.init(EMAILJS_PUBLIC_KEY);
  }
})();

const successModal = new bootstrap.Modal(document.getElementById('successModal'));
const errorModal   = new bootstrap.Modal(document.getElementById('errorModal'));

function sendEmailJSForm(formEl){
  if(!window.emailjs){
    errorModal.show();
    return;
  }
  emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formEl)
    .then(() => {
      formEl.reset();
      successModal.show();
    })
    .catch(() => {
      errorModal.show();
    });
}

// Contact form
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendEmailJSForm(contactForm);
});

// Newsletter form
const newsletterForm = document.getElementById("newsletterForm");
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendEmailJSForm(newsletterForm);
});
