const SUPABASE_URL = "https://cuhcvlrilmalykzbsvon.supabase.co/rest/v1/";
const SUPABASE_KEY = "Ysb_publishable_xTxDR0ow-YoqWJ83NXMYxw_5LjsNbDH";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const loginSection = document.getElementById("loginSection");
const dashboardSection = document.getElementById("dashboardSection");
const adminLoginForm = document.getElementById("adminLoginForm");
const logoutBtn = document.getElementById("logoutBtn");
const adminGrid = document.getElementById("adminGrid");
const adminStats = document.getElementById("adminStats");

async function checkSession() {
  const { data: { session } } = await supabaseClient.auth.getSession();
  if (session) {
    loginSection.classList.add("hidden");
    dashboardSection.classList.remove("hidden");
    logoutBtn.classList.remove("hidden");
    loadAllBusinesses();
  } else {
    loginSection.classList.remove("hidden");
    dashboardSection.classList.add("hidden");
    logoutBtn.classList.add("hidden");
  }
}

adminLoginForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value;

  const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
  if (error) {
    alert("Login failed: " + error.message);
  } else {
    checkSession();
  }
});

logoutBtn.addEventListener("click", async () => {
  await supabaseClient.auth.signOut();
  checkSession();
});

async function loadAllBusinesses() {
  const { data, error } = await supabaseClient
    .from("businesses")
    .select("*")
    .order("is_approved", { ascending: true }) // Pending listings show first
    .order("created_at", { ascending: false });

  if (error) {
    adminGrid.innerHTML = `<p style="color:red;">Error: ${error.message}</p>`;
    return;
  }

  const pendingCount = data.filter((b) => !b.is_approved).length;
  adminStats.textContent = `Total: ${data.length} | Pending Approval: ${pendingCount}`;

  adminGrid.innerHTML = data
    .map((biz) => `
      <article class="card ${biz.is_featured ? "featured-card" : ""}">
        <img src="${biz.image_url || "images/default.webp"}" class="card-img" onerror="this.src='images/default.webp'" />
        <div class="card-body">
          <div>
            <div class="card-top">
              <span class="status-pill ${biz.is_approved ? "status-approved" : "status-pending"}">
                ${biz.is_approved ? "Approved" : "Pending"}
              </span>
              ${biz.is_featured ? `<span class="featured-badge">★ Featured</span>` : ""}
            </div>
            <h3>${biz.name}</h3>
            <p class="area">📍 ${biz.area} | 📞 ${biz.phone}</p>
            <p class="desc">${biz.description}</p>
          </div>
          <div class="admin-actions">
            <button class="btn-approve" onclick="toggleApprove(${biz.id}, ${biz.is_approved})">
              ${biz.is_approved ? "Hide" : "Approve"}
            </button>
            <button class="btn-feature" onclick="toggleFeature(${biz.id}, ${biz.is_featured})">
              ${biz.is_featured ? "Unfeature" : "★ Feature"}
            </button>
            <button class="btn-delete" onclick="deleteBusiness(${biz.id})">Delete</button>
          </div>
        </div>
      </article>
    `)
    .join("");
}

window.toggleApprove = async (id, currentStatus) => {
  const { error } = await supabaseClient
    .from("businesses")
    .update({ is_approved: !currentStatus })
    .eq("id", id);
  if (error) alert(error.message);
  else loadAllBusinesses();
};

window.toggleFeature = async (id, currentStatus) => {
  const { error } = await supabaseClient
    .from("businesses")
    .update({ is_featured: !currentStatus })
    .eq("id", id);
  if (error) alert(error.message);
  else loadAllBusinesses();
};

window.deleteBusiness = async (id) => {
  if (!confirm("Permanently delete this business?")) return;
  const { error } = await supabaseClient.from("businesses").delete().eq("id", id);
  if (error) alert(error.message);
  else loadAllBusinesses();
};

checkSession();