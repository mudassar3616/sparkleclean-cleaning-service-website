const services = [
  { name: "Regular Home Cleaning", cat: "home", price: 6000, desc: "Dusting, mopping, kitchen and bathroom refresh." },
  { name: "Kitchen Deep Clean", cat: "deep", price: 8500, desc: "Degreasing, cabinets, stove and sink detailing." },
  { name: "Bathroom Sanitising", cat: "deep", price: 4500, desc: "Tiles, fittings and mirrors made spotless." },
  { name: "Sofa Shampooing", cat: "home", price: 7000, desc: "Fabric sofa deep shampoo and stain removal." },
  { name: "Carpet Cleaning", cat: "home", price: 5500, desc: "Vacuum, shampoo and drying for carpets." },
  { name: "Office Daily Cleaning", cat: "office", price: 15000, desc: "Desks, floors and washrooms for small offices." },
  { name: "Office Deep Clean", cat: "office", price: 25000, desc: "Full office reset including glass and pantry." },
  { name: "Move In / Move Out", cat: "deep", price: 18000, desc: "Complete empty-home cleaning before handover." },
  { name: "Window Cleaning", cat: "home", price: 4000, desc: "Inside and outside glass cleaning." }
];

const grid = document.getElementById("serviceGrid");
let activeFilter = "all";

function renderServices() {
  grid.innerHTML = "";
  services
    .filter(s => activeFilter === "all" || s.cat === activeFilter)
    .forEach(s => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<span class="cat">${s.cat}</span><h3>${s.name}</h3><p>${s.desc}</p><p class="price">From Rs ${s.price.toLocaleString()}</p>`;
      grid.appendChild(card);
    });
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderServices();
  });
});

function calculate() {
  const rooms = Number(document.getElementById("rooms").value);
  const baths = Number(document.getElementById("baths").value);
  const type = Number(document.getElementById("type").value);
  const extras = document.getElementById("extras").checked ? 2500 : 0;
  const total = Math.round((rooms * 3000 + baths * 1500) * type) + extras;
  document.getElementById("estimate").textContent = "Rs " + total.toLocaleString();
}
["rooms", "baths", "type", "extras"].forEach(id =>
  document.getElementById(id).addEventListener("change", calculate)
);

document.getElementById("bookForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById("formMsg");
  const name = form.name.value.trim();
  const phone = form.phone.value.replace(/[\s-]/g, "");
  if (name.length < 3) { msg.textContent = "Please enter your full name."; msg.style.color = "#b00020"; return; }
  if (!/^03\d{9}$/.test(phone)) { msg.textContent = "Please enter a valid Pakistani mobile number (03XX-XXXXXXX)."; msg.style.color = "#b00020"; return; }
  if (form.area.value.trim().length < 3) { msg.textContent = "Please enter your area / city."; msg.style.color = "#b00020"; return; }
  if (!form.date.value) { msg.textContent = "Please choose a date."; msg.style.color = "#b00020"; return; }
  msg.textContent = `Thanks ${name}! Your cleaning is booked for ${form.date.value} in ${form.area.value.trim()} (sample booking).`;
  msg.style.color = "#1b7a2e";
  form.reset();
});

document.querySelectorAll(".faq-q").forEach(q => {
  q.addEventListener("click", () => q.parentElement.classList.toggle("open"));
});

renderServices();
calculate();
