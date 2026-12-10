// 1. Supabase Configuration (Paste your keys from Supabase Project Settings -> API)
const SUPABASE_URL = "cuhcvlrilmalykzbsvon";
const SUPABASE_KEY = "sb_publishable_xTxDR0ow-YoqWJ83NXMYxw_5LjsNbDH";

const isSupabaseConfigured =
  SUPABASE_URL !== "cuhcvlrilmalykzbsvon" && sb_publishable_xTxDR0ow-YoqWJ83NXMYxw_5LjsNbDH !== "YOUR_SUPABASE_PUBLISHABLE_KEY";

const supabaseClient = isSupabaseConfigured
  ? window.supabase.createClient(cuhcvlrilmalykzbsvon, sb_publishable_xTxDR0ow-YoqWJ83NXMYxw_5LjsNbDH)
  : null;

// Fallback demo listings (used if Supabase isn't connected yet or table is empty)
const fallbackBusinesses = [
  {
    name: "Vigneshwara Furnitures",
    category: "Furniture",
    area: "Hanamkonda, Warangal",
    rating: "4.8",
    phone: "919876543210",
    image_url: "images/furniture.webp",
    maps_url: "https://maps.google.com/?q=Hanamkonda,Warangal",
    description: "Custom teakwood beds, modular sofas, and home office furniture."
  },
  {
    name: "CarePlus Dental Clinic",
    category: "Healthcare",
    area: "Subedari, Hanamkonda",
    rating: "4.9",
    phone: "919876543211",
    image_url: "images/dental.webp",
    maps_url: "https://maps.google.com/?q=Subedari,Hanamkonda",
    description: "Painless root canal, dental implants, and family dental checkups."
  },
  {
    name: "Deccan Spice Kitchen",
    category: "Food",
    area: "Kazipet Main Road",
    rating: "4.6",
    phone: "919876543212",
    image_url: "images/food.webp",
    maps_url: "https://maps.google.com/?q=Kazipet,Warangal",
    description: "Authentic Telangana meals, biryani, and evening tiffins."
  },
  {
    name: "CoolBreeze AC & Appliance Repair",
    category: "Services",
    area: "Warangal Chowrasta",
    rating: "4.7",
    phone: "919876543213",
    image_url: "images/ac-repair.webp",
    maps_url: "https://maps.google.com/?q=Warangal+Chowrasta",
    description: "Same-day AC servicing, gas refilling, and washing machine repair."
  },
  {
    name: "Urban Brew Cafe",
    category: "Food",
    area: "Nakkalagutta, Hanamkonda",
    rating: "4.5",
    phone: "919876543214",
    image_url: "images/cafe.webp",
    maps_url: "https://maps.google.com/?q=Nakkalagutta,Hanamkonda",
    description: "Freshly brewed filter coffee, artisanal snacks, and Wi-Fi workspace."
  },
  {
    name: "Sri Sai Home Interiors",
    category: "Furniture",
    area: "Bheemaram, Warangal",
    rating: "4.8",
    phone: "919876543215",
    image_url: "images/interiors.webp",
    maps_url: "https://maps.google.com/?q=Bheemaram,Warangal",
    description: "Modular kitchens, wardrobes, and complete turnkey home interiors."
  }
];

let businesses = [];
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
const submitBtn = document.getElementById("submitBtn");

// Fetch businesses from Supabase
async function loadBusinesses() {
  if (!supabaseClient) {
    businesses = [...fallbackBusinesses];
    renderListings();
    return;
  }

  const { data, error } = await supabaseClient
    .from("businesses")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Supabase fetch error:", error.message);
    businesses = [...fallbackBusinesses];
  } else {
    businesses = data.length > 0 ? data : [...fallbackBusinesses];
  }
  renderListings();
}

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
    .map((biz) => {
      const imgSrc = biz.image_url || "images/default.webp";
      const mapsLink =
        biz.maps_url || `https://maps.google.com/?q=${encodeURIComponent(biz.name + " " + biz.area)}`;

      return `
        <article class="card">
          <img
            src="${imgSrc}"
            alt="${biz.name}"
            class="card-img"
            loading="lazy"
            onerror="this.src='images/default.webp'"
          />
          <div class="card-body">
            <div>
              <div class="card-top">
                <span class="badge">${biz.category}</span>
                <span class="rating">★ ${biz.rating || "5.0"}</span>
              </div>
              <h3>${biz.name}</h3>
              <p class="area">📍 ${biz.area}</p>
              <p class="desc">${biz.description}</p>
            </div>
            <div class="card-actions">
              <a href="tel:+${biz.phone}" class="btn-call">Call</a>
              <a href="${mapsLink}" target="_blank" rel="noopener" class="btn-map">Map</a>
              <a href="https://wa.me/${biz.phone}?text=Hi%20${encodeURIComponent(biz.name)},%20I%20found%20your%20listing%20on%20CityConnect." target="_blank" rel="noopener" class="btn-whatsapp">WhatsApp</a>
            </div>
          </div>
        </article>
      `;
    })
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

// Save New Business Permanently to Supabase
addBusinessForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Saving...";

  const newBiz = {
    name: document.getElementById("bizName").value.trim(),
    category: document.getElementById("bizCategory").value,
    area: document.getElementById("bizArea").value.trim(),
    phone: document.getElementById("bizPhone").value.trim(),
    maps_url: document.getElementById("bizMaps").value.trim() || null,
    image_url: document.getElementById("bizImage").value.trim() || "images/default.webp",
    description: document.getElementById("bizDesc").value.trim(),
    rating: "5.0"
  };

  if (supabaseClient) {
    const { data, error } = await supabaseClient
      .from("businesses")
      .insert([newBiz])
      .select();

    if (error) {
      alert("Error saving business: " + error.message);
      submitBtn.disabled = false;
      submitBtn.textContent = "Add to Directory";
      return;
    }
    businesses.unshift(data[0]);
  } else {
    businesses.unshift(newBiz);
  }

  addBusinessForm.reset();
  modal.classList.add("hidden");
  submitBtn.disabled = false;
  submitBtn.textContent = "Add to Directory";
  renderListings();
});

// Initial Load
loadBusinesses();