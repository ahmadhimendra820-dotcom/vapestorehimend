/* ===================================================
   VapeStore — Sistem Informasi Penjualan
   app.js — Data, Logic, UI
=================================================== */

// ===== DATA AWAL =====
let data = {
  produk: [
    { id: 1, nama: "Vaporesso XROS 4", kategori: "Pod System", harga: 385000, stok: 24, emoji: "🌬️", terjual: 47 },
    { id: 2, nama: "Smok Nord 5", kategori: "Pod System", harga: 420000, stok: 18, emoji: "💨", terjual: 38 },
    { id: 3, nama: "Freemax Galex Pro", kategori: "Pod System", harga: 310000, stok: 5, emoji: "☁️", terjual: 52 },
    { id: 4, nama: "Voopoo Drag S Pro", kategori: "Mod / Device", harga: 750000, stok: 11, emoji: "🔥", terjual: 29 },
    { id: 5, nama: "Geekvape Aegis X", kategori: "Mod / Device", harga: 920000, stok: 7, emoji: "⚡", terjual: 21 },
    { id: 6, nama: "Saltnic Mango Ice 30ml", kategori: "Liquid", harga: 85000, stok: 62, emoji: "🥭", terjual: 134 },
    { id: 7, nama: "Freebase Blueberry 60ml", kategori: "Liquid", harga: 70000, stok: 48, emoji: "🫐", terjual: 99 },
    { id: 8, nama: "Saltnic Strawberry 30ml", kategori: "Liquid", harga: 85000, stok: 55, emoji: "🍓", terjual: 112 },
    { id: 9, nama: "Coil Mesh 0.2 ohm", kategori: "Coil & Aksesoris", harga: 45000, stok: 80, emoji: "🔩", terjual: 176 },
    { id: 10, nama: "Drip Tip Resin 510", kategori: "Coil & Aksesoris", harga: 55000, stok: 33, emoji: "🎯", terjual: 44 },
  ],
  pelanggan: [
    { id: 1, nama: "Andi Pratama", hp: "081234567890", email: "andi@email.com", totalBeli: 1825000, terakhirBeli: "2025-01-14" },
    { id: 2, nama: "Siti Rahayu", hp: "082345678901", email: "siti@email.com", totalBeli: 940000, terakhirBeli: "2025-01-13" },
    { id: 3, nama: "Budi Santoso", hp: "083456789012", email: "budi@email.com", totalBeli: 2340000, terakhirBeli: "2025-01-12" },
    { id: 4, nama: "Dewi Lestari", hp: "084567890123", email: "dewi@email.com", totalBeli: 670000, terakhirBeli: "2025-01-11" },
    { id: 5, nama: "Eko Wahyudi", hp: "085678901234", email: "eko@email.com", totalBeli: 1560000, terakhirBeli: "2025-01-10" },
    { id: 6, nama: "Fitri Handayani", hp: "086789012345", email: "fitri@email.com", totalBeli: 880000, terakhirBeli: "2025-01-09" },
    { id: 7, nama: "Gilang Ramadan", hp: "087890123456", email: "gilang@email.com", totalBeli: 3200000, terakhirBeli: "2025-01-15" },
    { id: 8, nama: "Hani Pertiwi", hp: "088901234567", email: "hani@email.com", totalBeli: 455000, terakhirBeli: "2025-01-08" },
  ],
  transaksi: [
    { id: "TRX-001", pelangganId: 1, produkId: 1, qty: 1, total: 385000, status: "Lunas", tanggal: "2025-01-15" },
    { id: "TRX-002", pelangganId: 2, produkId: 6, qty: 3, total: 255000, status: "Lunas", tanggal: "2025-01-15" },
    { id: "TRX-003", pelangganId: 3, produkId: 4, qty: 1, total: 750000, status: "Lunas", tanggal: "2025-01-14" },
    { id: "TRX-004", pelangganId: 4, produkId: 9, qty: 5, total: 225000, status: "Pending", tanggal: "2025-01-14" },
    { id: "TRX-005", pelangganId: 5, produkId: 2, qty: 1, total: 420000, status: "Lunas", tanggal: "2025-01-13" },
    { id: "TRX-006", pelangganId: 7, produkId: 5, qty: 1, total: 920000, status: "Lunas", tanggal: "2025-01-13" },
    { id: "TRX-007", pelangganId: 1, produkId: 7, qty: 4, total: 280000, status: "Lunas", tanggal: "2025-01-12" },
    { id: "TRX-008", pelangganId: 6, produkId: 8, qty: 2, total: 170000, status: "Batal", tanggal: "2025-01-12" },
    { id: "TRX-009", pelangganId: 3, produkId: 10, qty: 2, total: 110000, status: "Lunas", tanggal: "2025-01-11" },
    { id: "TRX-010", pelangganId: 8, produkId: 3, qty: 1, total: 310000, status: "Pending", tanggal: "2025-01-11" },
    { id: "TRX-011", pelangganId: 2, produkId: 9, qty: 10, total: 450000, status: "Lunas", tanggal: "2025-01-10" },
    { id: "TRX-012", pelangganId: 7, produkId: 6, qty: 6, total: 510000, status: "Lunas", tanggal: "2025-01-10" },
  ],
  nextProdukId: 11,
  nextPelangganId: 9,
  nextTrxNum: 13,
};

// ===== UTILS =====
const rupiah = (n) => "Rp " + Number(n).toLocaleString("id-ID");

const showToast = (msg, type = "success") => {
  const t = document.getElementById("toast");
  const icons = { success: "✅", error: "❌", info: "ℹ️" };
  t.innerHTML = `<span>${icons[type]}</span><span>${msg}</span>`;
  t.className = `toast show ${type}`;
  setTimeout(() => (t.className = "toast"), 3000);
};

const statusBadge = (s) =>
  `<span class="badge-status badge-${s.toLowerCase()}">${s}</span>`;

const getProdukById = (id) => data.produk.find((p) => p.id === id);
const getPelangganById = (id) => data.pelanggan.find((p) => p.id === id);

// ===== NAVIGATION =====
document.querySelectorAll(".nav-item").forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const page = item.dataset.page;
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
    item.classList.add("active");
    document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
    document.getElementById(`page-${page}`).classList.add("active");
    document.getElementById("topbarTitle").textContent =
      item.querySelector("span").textContent;
    // tutup sidebar di mobile
    if (window.innerWidth <= 900)
      document.getElementById("sidebar").classList.remove("open");
    renderPage(page);
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

// ===== RENDER HALAMAN =====
const renderPage = (page) => {
  if (page === "dashboard") renderDashboard();
  if (page === "produk") renderProduk();
  if (page === "penjualan") renderPenjualan();
  if (page === "pelanggan") renderPelanggan();
  if (page === "laporan") renderLaporan();
};

// ===== DASHBOARD =====
let chartInstance = null;

const renderDashboard = () => {
  const lunasTrx = data.transaksi.filter((t) => t.status === "Lunas");
  const revenue = lunasTrx.reduce((a, b) => a + b.total, 0);

  animateNumber("stat-revenue", revenue, true);
  animateNumber("stat-orders", data.transaksi.length, false);
  animateNumber("stat-products", data.produk.length, false);
  animateNumber("stat-customers", data.pelanggan.length, false);

  renderChart();
  renderTopProducts();
  renderRecentTrans();
};

const animateNumber = (id, target, isCurrency) => {
  const el = document.getElementById(id);
  let start = 0;
  const step = Math.ceil(target / 40);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      start = target;
      clearInterval(timer);
    }
    el.textContent = isCurrency ? rupiah(start) : start;
  }, 25);
};

const renderChart = () => {
  const ctx = document.getElementById("salesChart").getContext("2d");
  const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const values = [420000, 780000, 610000, 950000, 1200000, 870000, 660000];

  if (chartInstance) chartInstance.destroy();

  chartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels: days,
      datasets: [
        {
          label: "Penjualan",
          data: values,
          borderColor: "#ff6b35",
          backgroundColor: "rgba(255,107,53,0.08)",
          borderWidth: 2.5,
          pointBackgroundColor: "#ff6b35",
          pointRadius: 4,
          pointHoverRadius: 7,
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: { legend: { display: false } },
      scales: {
        x: {
          grid: { color: "rgba(255,255,255,0.04)" },
          ticks: { color: "#7b8099", font: { size: 11 } },
        },
        y: {
          grid: { color: "rgba(255,255,255,0.04)" },
          ticks: {
            color: "#7b8099",
            font: { size: 11 },
            callback: (v) => "Rp " + (v / 1000) + "k",
          },
        },
      },
    },
  });
};

const renderTopProducts = () => {
  const sorted = [...data.produk].sort((a, b) => b.terjual - a.terjual).slice(0, 5);
  const el = document.getElementById("topProductsList");
  el.innerHTML = sorted
    .map(
      (p, i) => `
    <div class="top-product-item">
      <span class="product-rank">${i + 1}</span>
      <span class="product-emoji">${p.emoji}</span>
      <div class="product-info-text">
        <div class="name">${p.nama}</div>
        <div class="sold">${p.terjual} terjual</div>
      </div>
      <span class="product-revenue">${rupiah(p.terjual * p.harga)}</span>
    </div>`
    )
    .join("");
};

const renderRecentTrans = () => {
  const recent = [...data.transaksi].reverse().slice(0, 6);
  const tbody = document.querySelector("#recentTransTable tbody");
  tbody.innerHTML = recent
    .map((t) => {
      const p = getProdukById(t.produkId);
      const c = getPelangganById(t.pelangganId);
      return `<tr>
        <td><code style="color:var(--primary);font-size:11px">${t.id}</code></td>
        <td>${c ? c.nama : "-"}</td>
        <td>${p ? p.emoji + " " + p.nama : "-"}</td>
        <td style="font-weight:700">${rupiah(t.total)}</td>
        <td>${statusBadge(t.status)}</td>
        <td style="color:var(--text-muted)">${t.tanggal}</td>
      </tr>`;
    })
    .join("");
};

// ===== PRODUK =====
const renderProduk = (filter = "", kategori = "") => {
  let list = data.produk.filter(
    (p) =>
      p.nama.toLowerCase().includes(filter.toLowerCase()) &&
      (kategori === "" || p.kategori === kategori)
  );

  document.getElementById("productsGrid").innerHTML = list
    .map(
      (p) => `
    <div class="product-card">
      <div class="product-card-img" style="background:var(--bg3)">
        ${p.emoji}
        <span class="product-card-cat">${p.kategori}</span>
      </div>
      <div class="product-card-body">
        <div class="product-card-name">${p.nama}</div>
        <div class="product-card-price">${rupiah(p.harga)}</div>
        <div class="product-card-footer">
          <span class="stock-indicator ${p.stok <= 10 ? "low" : "ok"}">
            <i class="fas fa-layer-group" style="font-size:10px;margin-right:4px"></i>Stok: ${p.stok}
          </span>
          <div class="card-actions">
            <button class="btn-icon edit" onclick="editProduk(${p.id})" title="Edit"><i class="fas fa-pen"></i></button>
            <button class="btn-icon danger" onclick="hapusProduk(${p.id})" title="Hapus"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      </div>
    </div>`
    )
    .join("");
};

document.getElementById("searchProduk").addEventListener("input", (e) =>
  renderProduk(e.target.value, document.getElementById("filterKategori").value)
);
document.getElementById("filterKategori").addEventListener("change", (e) =>
  renderProduk(document.getElementById("searchProduk").value, e.target.value)
);

document.getElementById("btnTambahProduk").addEventListener("click", () =>
  openModal("tambah-produk")
);

const editProduk = (id) => openModal("edit-produk", id);
const hapusProduk = (id) => {
  if (confirm("Yakin ingin menghapus produk ini?")) {
    data.produk = data.produk.filter((p) => p.id !== id);
    renderProduk();
    showToast("Produk berhasil dihapus.", "info");
  }
};

// ===== PENJUALAN =====
const renderPenjualan = (filter = "", status = "", tanggal = "") => {
  let list = data.transaksi.filter((t) => {
    const p = getProdukById(t.produkId);
    const c = getPelangganById(t.pelangganId);
    const matchFilter =
      filter === "" ||
      t.id.toLowerCase().includes(filter.toLowerCase()) ||
      (c && c.nama.toLowerCase().includes(filter.toLowerCase())) ||
      (p && p.nama.toLowerCase().includes(filter.toLowerCase()));
    const matchStatus = status === "" || t.status === status;
    const matchTanggal = tanggal === "" || t.tanggal === tanggal;
    return matchFilter && matchStatus && matchTanggal;
  });

  const tbody = document.querySelector("#transaksiTable tbody");
  tbody.innerHTML = [...list]
    .reverse()
    .map((t) => {
      const p = getProdukById(t.produkId);
      const c = getPelangganById(t.pelangganId);
      return `<tr>
      <td><code style="color:var(--primary);font-size:11px">${t.id}</code></td>
      <td>${c ? c.nama : "-"}</td>
      <td>${p ? p.emoji + " " + p.nama : "-"}</td>
      <td>${t.qty}</td>
      <td style="font-weight:700">${rupiah(t.total)}</td>
      <td>${statusBadge(t.status)}</td>
      <td style="color:var(--text-muted)">${t.tanggal}</td>
      <td>
        <div style="display:flex;gap:6px">
          <button class="btn-icon edit" onclick="editTransaksi('${t.id}')" title="Edit"><i class="fas fa-pen"></i></button>
          <button class="btn-icon danger" onclick="hapusTransaksi('${t.id}')" title="Hapus"><i class="fas fa-trash"></i></button>
        </div>
      </td>
    </tr>`;
    })
    .join("");
};

document.getElementById("searchTransaksi").addEventListener("input", (e) =>
  renderPenjualan(e.target.value, document.getElementById("filterStatus").value, document.getElementById("filterTanggal").value)
);
document.getElementById("filterStatus").addEventListener("change", (e) =>
  renderPenjualan(document.getElementById("searchTransaksi").value, e.target.value, document.getElementById("filterTanggal").value)
);
document.getElementById("filterTanggal").addEventListener("change", (e) =>
  renderPenjualan(document.getElementById("searchTransaksi").value, document.getElementById("filterStatus").value, e.target.value)
);

document.getElementById("btnTambahTransaksi").addEventListener("click", () =>
  openModal("tambah-transaksi")
);

const editTransaksi = (id) => openModal("edit-transaksi", id);
const hapusTransaksi = (id) => {
  if (confirm("Yakin ingin menghapus transaksi ini?")) {
    data.transaksi = data.transaksi.filter((t) => t.id !== id);
    renderPenjualan();
    showToast("Transaksi dihapus.", "info");
  }
};

// ===== PELANGGAN =====
const renderPelanggan = (filter = "") => {
  let list = data.pelanggan.filter(
    (p) =>
      p.nama.toLowerCase().includes(filter.toLowerCase()) ||
      p.hp.includes(filter) ||
      p.email.toLowerCase().includes(filter.toLowerCase())
  );

  const tbody = document.querySelector("#pelangganTable tbody");
  tbody.innerHTML = list
    .map(
      (p) => `<tr>
    <td><code style="color:var(--purple);font-size:11px">C-${String(p.id).padStart(3,"0")}</code></td>
    <td style="font-weight:600">${p.nama}</td>
    <td>${p.hp}</td>
    <td style="color:var(--text-muted)">${p.email}</td>
    <td style="font-weight:700;color:var(--green)">${rupiah(p.totalBeli)}</td>
    <td style="color:var(--text-muted)">${p.terakhirBeli}</td>
    <td>
      <div style="display:flex;gap:6px">
        <button class="btn-icon edit" onclick="editPelanggan(${p.id})" title="Edit"><i class="fas fa-pen"></i></button>
        <button class="btn-icon danger" onclick="hapusPelanggan(${p.id})" title="Hapus"><i class="fas fa-trash"></i></button>
      </div>
    </td>
  </tr>`
    )
    .join("");
};

document.getElementById("searchPelanggan").addEventListener("input", (e) =>
  renderPelanggan(e.target.value)
);
document.getElementById("btnTambahPelanggan").addEventListener("click", () =>
  openModal("tambah-pelanggan")
);

const editPelanggan = (id) => openModal("edit-pelanggan", id);
const hapusPelanggan = (id) => {
  if (confirm("Yakin ingin menghapus pelanggan ini?")) {
    data.pelanggan = data.pelanggan.filter((p) => p.id !== id);
    renderPelanggan();
    showToast("Pelanggan dihapus.", "info");
  }
};

// ===== LAPORAN =====
const renderLaporan = () => {
  const lunas = data.transaksi.filter((t) => t.status === "Lunas");
  const today = new Date().toISOString().split("T")[0];
  const thisWeek = new Date(Date.now() - 7 * 86400000).toISOString().split("T")[0];
  const thisMonth = today.slice(0, 7);

  const harian = lunas.filter((t) => t.tanggal === today).reduce((a, b) => a + b.total, 0);
  const mingguan = lunas.filter((t) => t.tanggal >= thisWeek).reduce((a, b) => a + b.total, 0);
  const bulanan = lunas.filter((t) => t.tanggal.startsWith(thisMonth)).reduce((a, b) => a + b.total, 0);
  const totalAll = lunas.reduce((a, b) => a + b.total, 0);

  document.getElementById("lap-harian").textContent = rupiah(harian) || "Rp 0";
  document.getElementById("lap-mingguan").textContent = rupiah(mingguan);
  document.getElementById("lap-bulanan").textContent = rupiah(bulanan);
  document.getElementById("lap-margin").textContent = totalAll > 0 ? "32%" : "0%";

  const tbody = document.querySelector("#laporanTable tbody");
  const produkLaporan = data.produk.map((p) => {
    const transByProduk = lunas.filter((t) => t.produkId === p.id);
    const totalTerjual = transByProduk.reduce((a, b) => a + b.qty, 0);
    const pendapatan = transByProduk.reduce((a, b) => a + b.total, 0);
    return { ...p, totalTerjual, pendapatan };
  }).sort((a, b) => b.pendapatan - a.pendapatan);

  tbody.innerHTML = produkLaporan
    .map(
      (p) => `<tr>
    <td><span style="font-size:16px;margin-right:6px">${p.emoji}</span><strong>${p.nama}</strong></td>
    <td style="color:var(--text-muted)">${p.kategori}</td>
    <td><span style="font-weight:700;color:var(--yellow)">${p.totalTerjual}</span></td>
    <td style="font-weight:700;color:var(--green)">${rupiah(p.pendapatan)}</td>
    <td>
      <span class="stock-indicator ${p.stok <= 10 ? "low" : "ok"}">${p.stok} unit</span>
    </td>
  </tr>`
    )
    .join("");
};

// Export CSV
document.getElementById("btnExport").addEventListener("click", () => {
  const rows = [["Produk", "Kategori", "Terjual", "Pendapatan", "Stok"]];
  data.produk.forEach((p) => {
    const lunas = data.transaksi.filter((t) => t.produkId === p.id && t.status === "Lunas");
    const terjual = lunas.reduce((a, b) => a + b.qty, 0);
    const pendapatan = lunas.reduce((a, b) => a + b.total, 0);
    rows.push([p.nama, p.kategori, terjual, pendapatan, p.stok]);
  });
  const csv = rows.map((r) => r.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "laporan_vapestore.csv";
  a.click();
  showToast("Laporan berhasil diexport!", "success");
});

// ===== MODAL SYSTEM =====
let modalMode = "";
let modalTargetId = null;

const openModal = (mode, id = null) => {
  modalMode = mode;
  modalTargetId = id;
  const title = document.getElementById("modalTitle");
  const body = document.getElementById("modalBody");

  if (mode === "tambah-produk" || mode === "edit-produk") {
    title.textContent = mode === "tambah-produk" ? "Tambah Produk" : "Edit Produk";
    const p = mode === "edit-produk" ? getProdukById(id) : null;
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Nama Produk</label>
        <input class="input-field" id="f-nama" placeholder="Contoh: Vaporesso XROS 4" value="${p ? p.nama : ""}"/>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Kategori</label>
          <select class="input-field" id="f-kategori">
            ${["Mod / Device","Pod System","Liquid","Coil & Aksesoris"].map(k=>`<option ${p&&p.kategori===k?"selected":""}>${k}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Emoji</label>
          <input class="input-field" id="f-emoji" placeholder="🌬️" maxlength="4" value="${p ? p.emoji : "📦"}"/>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Harga (Rp)</label>
          <input class="input-field" id="f-harga" type="number" placeholder="385000" value="${p ? p.harga : ""}"/>
        </div>
        <div class="form-group">
          <label class="form-label">Stok</label>
          <input class="input-field" id="f-stok" type="number" placeholder="10" value="${p ? p.stok : ""}"/>
        </div>
      </div>`;
  }

  if (mode === "tambah-pelanggan" || mode === "edit-pelanggan") {
    title.textContent = mode === "tambah-pelanggan" ? "Tambah Pelanggan" : "Edit Pelanggan";
    const c = mode === "edit-pelanggan" ? getPelangganById(id) : null;
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Nama Lengkap</label>
        <input class="input-field" id="f-nama" placeholder="Nama pelanggan" value="${c ? c.nama : ""}"/>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">No. HP</label>
          <input class="input-field" id="f-hp" placeholder="08xxxxxxxxxx" value="${c ? c.hp : ""}"/>
        </div>
        <div class="form-group">
          <label class="form-label">Email</label>
          <input class="input-field" id="f-email" placeholder="email@domain.com" value="${c ? c.email : ""}"/>
        </div>
      </div>`;
  }

  if (mode === "tambah-transaksi" || mode === "edit-transaksi") {
    title.textContent = mode === "tambah-transaksi" ? "Transaksi Baru" : "Edit Transaksi";
    const t = mode === "edit-transaksi" ? data.transaksi.find((x) => x.id === id) : null;
    body.innerHTML = `
      <div class="form-group">
        <label class="form-label">Pelanggan</label>
        <select class="input-field" id="f-pelanggan">
          ${data.pelanggan.map(c=>`<option value="${c.id}" ${t&&t.pelangganId===c.id?"selected":""}>${c.nama}</option>`).join("")}
        </select>
      </div>
      <div class="form-group">
        <label class="form-label">Produk</label>
        <select class="input-field" id="f-produk" onchange="updateHargaTotal()">
          ${data.produk.map(p=>`<option value="${p.id}" data-harga="${p.harga}" ${t&&t.produkId===p.id?"selected":""}>${p.emoji} ${p.nama} — ${rupiah(p.harga)}</option>`).join("")}
        </select>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Qty</label>
          <input class="input-field" id="f-qty" type="number" min="1" placeholder="1" value="${t ? t.qty : 1}" oninput="updateHargaTotal()"/>
        </div>
        <div class="form-group">
          <label class="form-label">Total</label>
          <input class="input-field" id="f-total" readonly placeholder="Rp 0" value="${t ? t.total : ""}"/>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Status</label>
          <select class="input-field" id="f-status">
            ${["Lunas","Pending","Batal"].map(s=>`<option ${t&&t.status===s?"selected":""}>${s}</option>`).join("")}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Tanggal</label>
          <input class="input-field" id="f-tanggal" type="date" value="${t ? t.tanggal : new Date().toISOString().split("T")[0]}"/>
        </div>
      </div>`;
    setTimeout(updateHargaTotal, 50);
  }

  document.getElementById("modalOverlay").classList.add("active");
};

const updateHargaTotal = () => {
  const produkSel = document.getElementById("f-produk");
  const qty = parseInt(document.getElementById("f-qty")?.value || 1);
  if (!produkSel) return;
  const harga = parseInt(produkSel.selectedOptions[0]?.dataset.harga || 0);
  const totalEl = document.getElementById("f-total");
  if (totalEl) totalEl.value = harga * qty;
};

const closeModal = () => {
  document.getElementById("modalOverlay").classList.remove("active");
};

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalCancel").addEventListener("click", closeModal);
document.getElementById("modalOverlay").addEventListener("click", (e) => {
  if (e.target === document.getElementById("modalOverlay")) closeModal();
});

document.getElementById("modalSave").addEventListener("click", () => {
  if (modalMode === "tambah-produk") {
    const nama = document.getElementById("f-nama").value.trim();
    const harga = parseInt(document.getElementById("f-harga").value);
    const stok = parseInt(document.getElementById("f-stok").value);
    const kategori = document.getElementById("f-kategori").value;
    const emoji = document.getElementById("f-emoji").value || "📦";
    if (!nama || !harga || !stok) return showToast("Lengkapi semua field!", "error");
    data.produk.push({ id: data.nextProdukId++, nama, kategori, harga, stok, emoji, terjual: 0 });
    closeModal(); renderProduk();
    showToast("Produk berhasil ditambahkan! 🎉");
  }

  if (modalMode === "edit-produk") {
    const p = getProdukById(modalTargetId);
    p.nama = document.getElementById("f-nama").value.trim() || p.nama;
    p.harga = parseInt(document.getElementById("f-harga").value) || p.harga;
    p.stok = parseInt(document.getElementById("f-stok").value) || p.stok;
    p.kategori = document.getElementById("f-kategori").value;
    p.emoji = document.getElementById("f-emoji").value || p.emoji;
    closeModal(); renderProduk();
    showToast("Produk berhasil diperbarui!");
  }

  if (modalMode === "tambah-pelanggan") {
    const nama = document.getElementById("f-nama").value.trim();
    const hp = document.getElementById("f-hp").value.trim();
    const email = document.getElementById("f-email").value.trim();
    if (!nama || !hp) return showToast("Nama & HP wajib diisi!", "error");
    data.pelanggan.push({ id: data.nextPelangganId++, nama, hp, email, totalBeli: 0, terakhirBeli: new Date().toISOString().split("T")[0] });
    closeModal(); renderPelanggan();
    showToast("Pelanggan berhasil ditambahkan! 🎉");
  }

  if (modalMode === "edit-pelanggan") {
    const c = getPelangganById(modalTargetId);
    c.nama = document.getElementById("f-nama").value.trim() || c.nama;
    c.hp = document.getElementById("f-hp").value.trim() || c.hp;
    c.email = document.getElementById("f-email").value.trim() || c.email;
    closeModal(); renderPelanggan();
    showToast("Pelanggan berhasil diperbarui!");
  }

  if (modalMode === "tambah-transaksi") {
    const pelangganId = parseInt(document.getElementById("f-pelanggan").value);
    const produkId = parseInt(document.getElementById("f-produk").value);
    const qty = parseInt(document.getElementById("f-qty").value);
    const total = parseInt(document.getElementById("f-total").value);
    const status = document.getElementById("f-status").value;
    const tanggal = document.getElementById("f-tanggal").value;
    if (!qty || !total) return showToast("Lengkapi semua field!", "error");
    const id = `TRX-${String(data.nextTrxNum++).padStart(3, "0")}`;
    data.transaksi.push({ id, pelangganId, produkId, qty, total, status, tanggal });
    // Update stok & total pelanggan
    const produk = getProdukById(produkId);
    if (produk) produk.stok = Math.max(0, produk.stok - qty);
    const cust = getPelangganById(pelangganId);
    if (cust && status === "Lunas") { cust.totalBeli += total; cust.terakhirBeli = tanggal; }
    closeModal(); renderPenjualan();
    showToast("Transaksi berhasil disimpan! 💰");
  }

  if (modalMode === "edit-transaksi") {
    const t = data.transaksi.find((x) => x.id === modalTargetId);
    t.pelangganId = parseInt(document.getElementById("f-pelanggan").value);
    t.produkId = parseInt(document.getElementById("f-produk").value);
    t.qty = parseInt(document.getElementById("f-qty").value) || t.qty;
    t.total = parseInt(document.getElementById("f-total").value) || t.total;
    t.status = document.getElementById("f-status").value;
    t.tanggal = document.getElementById("f-tanggal").value;
    closeModal(); renderPenjualan();
    showToast("Transaksi berhasil diperbarui!");
  }
});

// Global search
document.getElementById("globalSearch").addEventListener("input", (e) => {
  const q = e.target.value.toLowerCase();
  if (!q) return;
  const found = data.produk.find((p) => p.nama.toLowerCase().includes(q));
  if (found) {
    document.querySelector("[data-page='produk']").click();
    setTimeout(() => {
      document.getElementById("searchProduk").value = q;
      renderProduk(q);
    }, 100);
  }
});

// ===== INIT =====
renderDashboard();
