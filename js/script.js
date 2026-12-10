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
const bizImageFile = document.getElementById("bizImageFile");
const imagePreview = document.getElementById("imagePreview");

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
    .eq("is_approved", true)
    .order("is_featured", { ascending: false })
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
       <article class="card ${biz.is_featured ? "featured-card" : ""}">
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
  <div>
    <span class="badge">${biz.category}</span>
    ${biz.is_featured ? `<span class="featured-badge">★ Featured</span>` : ""}
  </div>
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

// Show live preview when a user selects a photo from their phone
bizImageFile.addEventListener("change", () => {
  const file = bizImageFile.files[0];
  if (file) {
    imagePreview.src = URL.createObjectURL(file);
    imagePreview.classList.remove("hidden");
  } else {
    imagePreview.src = "";
    imagePreview.classList.add("hidden");
  }
});

// Resize & convert phone photo to lightweight WebP before uploading
function compressToWebP(file, maxWidth = 800, quality = 0.75) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new Error("WebP conversion failed"))),
        "image/webp",
        quality
      );
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}
// Save New Business + Photo Permanently to Supabase
addBusinessForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Uploading & Saving...";

  let uploadedImageUrl = "images/default.webp";
  const selectedFile = bizImageFile.files[0];

  try {
    if (selectedFile && supabaseClient) {
      // Compress to WebP so phone photos stay fast and lightweight
      const webpBlob = await compressToWebP(selectedFile);
      const fileName = `biz-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;

      const { error: uploadError } = await supabaseClient.storage
        .from("business-photos")
        .upload(fileName, webpBlob, {
          contentType: "image/webp",
          upsert: false
        });

      if (uploadError) throw uploadError;

      const { data: urlData } = supabaseClient.storage
        .from("business-photos")
        .getPublicUrl(fileName);

      uploadedImageUrl = urlData.publicUrl;
    }

    const newBiz = {
      name: document.getElementById("bizName").value.trim(),
      category: document.getElementById("bizCategory").value,
      area: document.getElementById("bizArea").value.trim(),
      phone: document.getElementById("bizPhone").value.trim(),
      maps_url: document.getElementById("bizMaps").value.trim() || null,
      image_url: uploadedImageUrl,
      description: document.getElementById("bizDesc").value.trim(),
      rating: "5.0"
    };

    if (supabaseClient) {
      const { data, error } = await supabaseClient
        .from("businesses")
        .insert([newBiz])
        .select();

      if (error) throw error;
     if (supabaseClient) {
      const { error } = await supabaseClient.from("businesses").insert([newBiz]);
      if (error) throw error;
      alert("Thank you! Your business has been submitted and will appear once approved by the admin.");
    }
    } else {
      businesses.unshift(newBiz);
    }

    addBusinessForm.reset();
    imagePreview.src = "";
    imagePreview.classList.add("hidden");
    modal.classList.add("hidden");
    renderListings();
  } catch (err) {
    alert("Error saving business: " + err.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Add to Directory";
  }
});

// Initial Load
loadBusinesses();