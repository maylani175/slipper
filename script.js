// ==========================================
// SLIPPER — script.js
// Interaksi: menu mobile, pilih warna & manik,
// pratinjau sendal live, dan submit form pesanan
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. MENU MOBILE (HAMBURGER) ---------- */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // tutup menu tiap link diklik (khusus tampilan mobile)
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  /* ---------- 2. ELEMEN PRATINJAU (PREVIEW) ---------- */
  const previewStrap = document.getElementById("previewStrap");
  const beadPreviewSlots = [
    document.getElementById("bead1"),
    document.getElementById("bead2"),
    document.getElementById("bead3")
  ];

  const sumModel = document.getElementById("sumModel");
  const sumColor = document.getElementById("sumColor");
  const sumBeads = document.getElementById("sumBeads");
  const sumTotal = document.getElementById("sumTotal");

  const modelSelect = document.getElementById("model");
  const colorInputs = document.querySelectorAll('input[name="warna"]');
  const beadInputs = document.querySelectorAll('input[name="manik"]');
  const beadWarning = document.getElementById("beadWarning");

  const HARGA_PER_MANIK = 5000;
  const MAKS_MANIK = 3;

  function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
  }

  // Mengubah warna strap sendal di pratinjau
  function updateColorPreview() {
    const checked = document.querySelector('input[name="warna"]:checked');
    if (!checked) return;
    previewStrap.setAttribute("stroke", checked.dataset.hex);
    sumColor.textContent = checked.value;
  }

  // Mengubah manik-manik yang tampil di pratinjau
  function updateBeadPreview() {
    const checkedBeads = Array.from(beadInputs).filter(b => b.checked);

    // batasi maksimal 3 manik
    if (checkedBeads.length > MAKS_MANIK) {
      checkedBeads[checkedBeads.length - 1].checked = false;
      beadWarning.classList.add("show");
      setTimeout(() => beadWarning.classList.remove("show"), 2200);
      return updateBeadPreview();
    }

    // tampilkan titik manik di SVG sesuai jumlah yang dipilih
    beadPreviewSlots.forEach((slot, i) => {
      const bead = checkedBeads[i];
      if (bead) {
        slot.setAttribute("fill", bead.dataset.hex);
        slot.setAttribute("opacity", "1");
      } else {
        slot.setAttribute("opacity", "0");
      }
    });

    sumBeads.textContent = checkedBeads.length
      ? checkedBeads.map(b => b.value).join(", ")
      : "—";

    updateTotal(checkedBeads.length);
  }

  // Menghitung total harga (harga model + manik-manik)
  function updateTotal(jumlahManik) {
    const selectedOption = modelSelect.options[modelSelect.selectedIndex];
    const hargaModel = parseInt(selectedOption.dataset.harga, 10);
    const total = hargaModel + jumlahManik * HARGA_PER_MANIK;
    sumTotal.textContent = formatRupiah(total);
    sumModel.textContent = selectedOption.value;
  }

  // pasang event listener
  modelSelect.addEventListener("change", () => {
    const checkedBeads = document.querySelectorAll('input[name="manik"]:checked').length;
    updateTotal(checkedBeads);
  });

  colorInputs.forEach(input => input.addEventListener("change", updateColorPreview));
  beadInputs.forEach(input => input.addEventListener("change", updateBeadPreview));

  // jalankan sekali di awal supaya pratinjau sesuai nilai default
  updateColorPreview();
  updateBeadPreview();

  /* ---------- 3. SUBMIT FORM PESANAN ---------- */
  const orderForm = document.getElementById("orderForm");
  const formSuccess = document.getElementById("formSuccess");

  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("nama").value.trim();
    const wa = document.getElementById("wa").value.trim();
    const checkedBeads = document.querySelectorAll('input[name="manik"]:checked');

    if (!nama || !wa) {
      formSuccess.textContent = "Mohon isi nama dan nomor WhatsApp terlebih dahulu.";
      formSuccess.classList.add("show");
      return;
    }

    if (checkedBeads.length === 0) {
      formSuccess.textContent = "Pilih minimal 1 manik-manik untuk sendalmu.";
      formSuccess.classList.add("show");
      return;
    }

    // Ringkasan pesanan (di sini kamu bisa ganti dengan kirim data ke server/WhatsApp API)
    formSuccess.textContent =
      `Terima kasih, ${nama}! Pesanan sendal ${sumModel.textContent} warna ${sumColor.textContent} ` +
      `dengan manik ${sumBeads.textContent} sudah kami catat. Total: ${sumTotal.textContent}. ` +
      `Tim kami akan menghubungi ${wa} untuk konfirmasi.`;
    formSuccess.classList.add("show");

    orderForm.reset();
    updateColorPreview();
    updateBeadPreview();
  });

});
