const businesses = [
  {
    name: "Vigneshwara Furnitures",
    category: "Furniture",
    area: "Hanamkonda, Warangal",
    rating: "4.8",
    phone: "919876543210",
    description: "Custom teakwood beds, modular sofas, and home office furniture."
  },
  {
    name: "CarePlus Dental Clinic",
    category: "Healthcare",
    area: "Subedari, Hanamkonda",
    rating: "4.9",
    phone: "919876543211",
    description: "Painless root canal, dental implants, and family dental checkups."
  },
  {
    name: "Deccan Spice Kitchen",
    category: "Food",
    area: "Kazipet Main Road",
    rating: "4.6",
    phone: "919876543212",
    description: "Authentic Telangana meals, biryani, and evening tiffins."
  },
  {
    name: "CoolBreeze AC & Appliance Repair",
    category: "Services",
    area: "Warangal Chowrasta",
    rating: "4.7",
    phone: "919876543213",
    description: "Same-day AC servicing, gas refilling, and washing machine repair."
  },
  {
    name: "Urban Brew Cafe",
    category: "Food",
    area: "Nakkalagutta, Hanamkonda",
    rating: "4.5",
    phone: "919876543214",
    description: "Freshly brewed filter coffee, artisanal snacks, and Wi-Fi workspace."
  },
  {
    name: "Sri Sai Home Interiors",
    category: "Furniture",
    area: "Bheemaram, Warangal",
    rating: "4.8",
    phone: "919876543215",
    description: "Modular kitchens, wardrobes, and complete turnkey home interiors."
  }
];

let activeCategory = "All";

const listingsGrid = document.getElementById("listingsGrid");
const resultsCount = document.getElementById("resultsCount");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const categoryBar = document.getElementById("categoryBar");
const modal = document.getElementById("businessModal");
const openModalBtn = document.getElementById("openModalBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const addBusinessForm = document.getElementById("addBusinessForm");

function renderListings() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = businesses.filter((biz) => {
    const matchesCategory = activeCategory === "All" || biz.category === activeCategory;
    const matchesSearch =
      biz.name.toLowerCase().includes(query) ||
      biz.area.toLowerCase().includes(query) ||
      biz.description.toLowerCase().includes(query) ||
      biz.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  resultsCount.textContent = `Showing ${filtered.length} Business${filtered.length === 1 ? "" : "es"}`;

  if (filtered.length === 0) {
    listingsGrid.innerHTML = `<p style="color:#64748b;">No businesses found matching your search.</p>`;
    return;
  }

  listingsGrid.innerHTML = filtered
    .map(
      (biz) => `
      <article class="card">
        <div>
          <div class="card-top">
            <span class="badge">${biz.category}</span>
            <span class="rating">★ ${biz.rating}</span>
          </div>
          <h3>${biz.name}</h3>
          <p class="area">📍 ${biz.area}</p>
          <p class="desc">${biz.description}</p>
        </div>
        <div class="card-actions">
          <a href="tel:+${biz.phone}" class="btn-call">Call Now</a>
          <a href="https://wa.me/${biz.phone}?text=Hi%20${encodeURIComponent(biz.name)},%20I%20found%20your%20listing%20on%20CityConnect." target="_blank" class="btn-whatsapp">WhatsApp</a>
        </div>
      </article>
    `
    )
    .join("");
}

// Search & Category Events
searchInput.addEventListener("input", renderListings);
clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  renderListings();
});

categoryBar.addEventListener("click", (e) => {
  if (!e.target.classList.contains("cat-btn")) return;
  document.querySelectorAll(".cat-btn").forEach((btn) => btn.classList.remove("active"));
  e.target.classList.add("active");
  activeCategory = e.target.dataset.category;
  renderListings();
});

// Modal Events
openModalBtn.addEventListener("click", () => modal.classList.remove("hidden"));
closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

// Add New Business Dynamically
addBusinessForm.addEventListener("submit", (e) => {
  e.preventDefault();
  businesses.unshift({
    name: document.getElementById("bizName").value.trim(),
    category: document.getElementById("bizCategory").value,
    area: document.getElementById("bizArea").value.trim(),
    phone: document.getElementById("bizPhone").value.trim(),
    description: document.getElementById("bizDesc").value.trim(),
    rating: "5.0"
  });
  addBusinessForm.reset();
  modal.classList.add("hidden");
  renderListings();
});

// Initial Render
renderListings();