(function () {
      'use strict';

      // ==========================================================
      // 1. DATA SIMULASI (DUMMY DATA)
      // ==========================================================
      const BILL_DATA = {
        pln: {
          "512345678901": { name: "Budi Santoso", address: "Jl. Merdeka No. 45, Bandung", period: "Desember 2026", base: 245000, fine: 0, due: "20 Des 2026" },
          "512345678902": { name: "Siti Aminah", address: "Perum Griya Asri Blok C4, Depok", period: "Desember 2026", base: 412500, fine: 25000, due: "20 Des 2026" },
          "512345678903": { name: "Hendro Wijaya", address: "Jl. Sudirman Kav. 12, Jakarta", period: "Desember 2026", base: 890000, fine: 0, due: "20 Des 2026" },
          "512345678904": { name: "Dewi Lestari", address: "Jl. Kaliurang KM 7, Sleman", period: "Desember 2026", base: 168000, fine: 15000, due: "20 Des 2026" },
          "512345678905": { name: "Ahmad Fauzi", address: "Jl. Ahmad Yani No. 88, Surabaya", period: "Desember 2026", base: 325000, fine: 0, due: "20 Des 2026" }
        },
        pdam: {
          "3001122334": { name: "Rina Kusuma", address: "PDAM Tirtawening - Bandung", period: "Desember 2026 (24 m³)", base: 94000, fine: 0, due: "25 Des 2026" },
          "3001122335": { name: "Agus Salim", address: "PAM Jaya - Jakarta Timur", period: "Desember 2026 (38 m³)", base: 152000, fine: 10000, due: "25 Des 2026" },
          "3001122336": { name: "Maya Puspita", address: "PDAM Surya Sembada - Surabaya", period: "Desember 2026 (19 m³)", base: 78500, fine: 0, due: "25 Des 2026" }
        },
        internet: {
          "12233445566": { name: "Raka Pratama (IndiHome 50Mbps)", address: "Jl. Telekomunikasi No. 1, Bandung", period: "Desember 2026", base: 375000, fine: 0, due: "20 Des 2026" },
          "12233445577": { name: "Nadia Putri (Biznet Home 1D)", address: "Apartemen Taman Melati Lt. 8", period: "Desember 2026", base: 325000, fine: 0, due: "22 Des 2026" },
          "12233445588": { name: "Dimas Anggara (MyRepublic)", address: "Jl. Diponegoro No. 21, Malang", period: "Desember 2026", base: 299000, fine: 20000, due: "19 Des 2026" }
        },
        seminar: {
          "SEM-2026-TECH": { name: "Indonesia Tech Summit 2026", address: "Balai Kartini, Jakarta (Tiket Reguler)", period: "24 Jan 2027", base: 250000, fine: 0, due: "30 Des 2026" },
          "WORKSHOP-UIUX": { name: "Workshop Design System & Figma", address: "Online via Zoom + Sertifikat", period: "10 Jan 2027", base: 125000, fine: 0, due: "28 Des 2026" },
          "DEVFEST-BDG26": { name: "DevFest Bandung 2026 Pass", address: "Sabuga ITB, Bandung", period: "15 Jan 2027", base: 175000, fine: 0, due: "29 Des 2026" }
        }
      };

      const SPP_STUDENTS = {
        "202310001001": {
          name: "Raka Pratama",
          prodi: "S1 Teknik Informatika",
          semester: "Semester Ganjil 2026/2027",
          items: [
            { id: 1, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 1500000, status: "paid" },
            { id: 2, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 1500000, status: "paid" },
            { id: 3, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 1500000, status: "unpaid" },
            { id: 4, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 1500000, status: "unpaid" },
            { id: 5, desc: "Biaya Praktikum Basis Data & Jaringan", amount: 450000, status: "unpaid" },
            { id: 6, desc: "Biaya Ujian Tengah Semester (UTS)", amount: 350000, status: "paid" },
            { id: 7, desc: "Biaya Ujian Akhir Semester (UAS)", amount: 350000, status: "unpaid" }
          ]
        },
        "202410002005": {
          name: "Salsabila Azzahra",
          prodi: "S1 Sistem Informasi",
          semester: "Semester Ganjil 2026/2027",
          items: [
            { id: 1, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 1400000, status: "paid" },
            { id: 2, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 1400000, status: "unpaid" },
            { id: 3, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 1400000, status: "unpaid" },
            { id: 4, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 1400000, status: "unpaid" },
            { id: 5, desc: "Biaya Laboratorium ERP", amount: 400000, status: "unpaid" },
            { id: 6, desc: "Biaya Kemahasiswaan & Asuransi", amount: 250000, status: "paid" }
          ]
        },
        "202510003009": {
          name: "Bagus Setiawan",
          prodi: "S1 Manajemen Bisnis",
          semester: "Semester Ganjil 2026/2027",
          items: [
            { id: 1, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-1", amount: 1250000, status: "paid" },
            { id: 2, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-2", amount: 1250000, status: "paid" },
            { id: 3, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-3", amount: 1250000, status: "paid" },
            { id: 4, desc: "SPP Semester Ganjil 2026/2027 - Cicilan ke-4", amount: 1250000, status: "unpaid" },
            { id: 5, desc: "Biaya Seminar Kewirausahaan Wajib", amount: 300000, status: "unpaid" },
            { id: 6, desc: "Biaya Ujian Akhir Semester (UAS)", amount: 300000, status: "unpaid" }
          ]
        }
      };

      const SPP_KODE_DATA = {
        "986248962486438": { code: "986248962486438", title: "Tagihan UTS", semester: "Semester 20252", amount: 350000, status: "Belum Lunas" },
        "986248962486990": { code: "986248962486990", title: "Tagihan UAS & Praktikum", semester: "Semester 20252", amount: 650000, status: "Belum Lunas" }
      };

      const PROVIDERS = [
        { id: "telkomsel", name: "Telkomsel", prefixes: ["0811", "0812", "0813", "0821", "0822", "0852", "0853"], code: "TSEL" },
        { id: "xl", name: "XL Axiata", prefixes: ["0817", "0818", "0819", "0859", "0877", "0878"], code: "XL" },
        { id: "indosat", name: "Indosat Ooredoo", prefixes: ["0814", "0815", "0816", "0855", "0856", "0857", "0858"], code: "ISAT" },
        { id: "tri", name: "Tri (3)", prefixes: ["0895", "0896", "0897", "0898", "0899"], code: "TRI" },
        { id: "smartfren", name: "Smartfren", prefixes: ["0881", "0882", "0883", "0884", "0885", "0886", "0887", "0888", "0889"], code: "SF" },
        { id: "axis", name: "Axis", prefixes: ["0831", "0832", "0833", "0838"], code: "AXIS" }
      ];

      const PULSA_NOMINALS = [10000, 25000, 50000, 100000, 200000];
      const DATA_PACKAGES = [
        { id: "pkt-1", name: "Combo Sakti 15 GB / 30 Hari", price: 55000 },
        { id: "pkt-2", name: "Freedom Internet 25 GB / 30 Hari", price: 75000 },
        { id: "pkt-3", name: "Xtra Combo Plus 35 GB / 30 Hari", price: 98000 },
        { id: "pkt-4", name: "Kuota Belajar & Harian 50 GB", price: 120000 }
      ];

      // ==========================================================
      // 2. STATE & LOCALSTORAGE HELPERS (AMAN UNTUK SANDBOX)
      // ==========================================================
      const STORAGE_KEYS = {
        balance: "bayarkita_balance_v1",
        history: "bayarkita_history_v1",
        sppPaid: "bayarkita_spp_paid_v1",
        theme: "bayarkita_theme_v1"
      };

      function safeGetStorage(key, fallback) {
        try {
          const raw = window.localStorage.getItem(key);
          return raw ? JSON.parse(raw) : fallback;
        } catch (err) {
          return fallback;
        }
      }

      function safeSetStorage(key, val) {
        try {
          window.localStorage.setItem(key, JSON.stringify(val));
        } catch (err) {
          // Abaikan pada sandbox opaque origin
        }
      }

      const DEFAULT_HISTORY = [
        {
          id: "BK-20261217-8841",
          date: "17 Des 2026, 14:20 WIB",
          category: "Tagihan",
          service: "Listrik PLN",
          target: "512345678901 (Budi Santoso)",
          method: "Virtual Account BCA",
          amount: 247500,
          status: "Lunas"
        },
        {
          id: "BK-20261215-4102",
          date: "15 Des 2026, 09:15 WIB",
          category: "SPP",
          service: "Biaya Kuliah / SPP",
          target: "NIM 202310001001 (Cicilan ke-2)",
          method: "QRIS BayarKita",
          amount: 1500000,
          status: "Lunas"
        },
        {
          id: "BK-20261212-2093",
          category: "Pulsa",
          date: "12 Des 2026, 19:45 WIB",
          service: "Pulsa Telkomsel",
          target: "081234567890",
          method: "Virtual Account Mandiri",
          amount: 51500,
          status: "Lunas"
        }
      ];

      const state = {
        activeView: "dashboard",
        balance: safeGetStorage(STORAGE_KEYS.balance, 5000000),
        hideBalance: false,
        history: Array.isArray(safeGetStorage(STORAGE_KEYS.history, DEFAULT_HISTORY))
          ? safeGetStorage(STORAGE_KEYS.history, DEFAULT_HISTORY)
          : DEFAULT_HISTORY,
        sppPaidMap: safeGetStorage(STORAGE_KEYS.sppPaid, {}) || {},
        activeBillCat: "pln",
        currentBill: null,
        sppMode: "nim",
        currentNim: null,
        selectedSppIds: [],
        currentKodeSpp: null,
        pulsaType: "pulsa",
        selectedProvider: PROVIDERS[0],
        selectedPulsaAmount: 50000,
        selectedDataPkg: null,
        qrisTimers: {},
        chartInstance: null,
        currentReceipt: null
      };

      // ==========================================================
      // 3. UTILITY FUNCTIONS
      // ==========================================================
      function formatRupiah(num) {
        return "Rp" + Number(num || 0).toLocaleString("id-ID");
      }

      function formatNowIndo() {
        const d = new Date();
        const months = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
        const hh = String(d.getHours()).padStart(2, "0");
        const mm = String(d.getMinutes()).padStart(2, "0");
        return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}, ${hh}:${mm} WIB`;
      }

      function generateTxId() {
        const now = new Date();
        const ymd = [
          now.getFullYear(),
          String(now.getMonth() + 1).padStart(2, "0"),
          String(now.getDate()).padStart(2, "0")
        ].join("");
        const rand = Math.floor(1000 + Math.random() * 9000);
        return `BK-${ymd}-${rand}`;
      }

      function showToast(message, type = "info") {
        const container = document.getElementById("toast-container");
        const toast = document.createElement("div");
        const colors = {
          success: "bg-success text-on-success",
          error: "bg-light-error text-light-on-error",
          info: "bg-light-inverse-surface text-light-inverse-on-surface"
        };
        const icons = {
          success: "check_circle",
          error: "error",
          info: "info"
        };
        toast.className = `pointer-events-auto flex items-center gap-gutter-sm px-gutter-md py-3 rounded-md shadow-lg ${colors[type] || colors.info}`;
        toast.innerHTML = `<span class="material-symbols-outlined text-title-md" aria-hidden="true">${icons[type] || "info"}</span><span class="font-label text-label-md">${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => toast.remove(), 3500);
      }

      // ==========================================================
      // 4. REUSABLE 3-PAYMENT-METHOD COMPONENT
      // ==========================================================
      function mountPaymentSelector(containerId, contextKey, onPayCallback) {
        const container = document.getElementById(containerId);
        if (!container) return;

        let selectedMethod = "";
        let selectedBank = "BCA";
        const vaCode = "8808" + Math.floor(1000000000 + Math.random() * 8999999999);
        const tellerCode = "BYK-" + Math.floor(100000 + Math.random() * 899999);

        container.innerHTML = `
          <div class="flex flex-col gap-gutter-sm">
            <span class="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">Pilih Metode Pembayaran (Wajib)</span>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              <button type="button" data-method="va" class="pm-btn flex flex-col items-start gap-1 p-gutter-sm rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-left hover:border-light-primary">
                <span class="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary" aria-hidden="true">account_balance</span>
                <span class="font-label text-label-md">Virtual Account</span>
              </button>
              <button type="button" data-method="qris" class="pm-btn flex flex-col items-start gap-1 p-gutter-sm rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-left hover:border-light-primary">
                <span class="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary" aria-hidden="true">qr_code_2</span>
                <span class="font-label text-label-md">QRIS Instan</span>
              </button>
              <button type="button" data-method="teller" class="pm-btn flex flex-col items-start gap-1 p-gutter-sm rounded-md border border-light-outline-variant dark:border-dark-outline-variant text-left hover:border-light-primary">
                <span class="material-symbols-outlined text-title-lg text-light-primary dark:text-dark-primary" aria-hidden="true">storefront</span>
                <span class="font-label text-label-md">Teller / Kasir</span>
              </button>
            </div>

            <!-- Detail Virtual Account -->
            <div class="pm-detail-va p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-sm" hidden>
              <div class="flex items-center justify-between gap-gutter-sm">
                <span class="font-label text-label-md">Pilih Bank VA</span>
                <select class="pm-bank-select px-gutter-sm py-1.5 rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant text-label-md">
                  <option value="BCA">BCA Virtual Account</option>
                  <option value="BNI">BNI Virtual Account</option>
                  <option value="Mandiri">Mandiri Virtual Account</option>
                  <option value="BRI">BRI BRIVA</option>
                </select>
              </div>
              <div class="flex items-center justify-between p-gutter-sm rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant">
                <span class="font-mono text-mono-md font-semibold">${vaCode}</span>
                <button type="button" class="pm-copy-va text-label-md font-label text-light-primary dark:text-dark-primary hover:underline">Salin Nomor</button>
              </div>
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Buka m-Banking, pilih Transfer &gt; Virtual Account, lalu masukkan nomor di atas.</p>
            </div>

            <!-- Detail QRIS -->
            <div class="pm-detail-qris p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center text-center gap-gutter-sm" hidden>
              <div class="flex items-center justify-between w-full">
                <span class="font-label text-label-md">Pindai QRIS BayarKita</span>
                <span class="pm-qris-timer font-mono text-mono-sm px-gutter-sm py-0.5 rounded-full bg-warning-container text-on-warning-container">05:00</span>
              </div>
              <div class="pm-qris-box p-3 bg-white rounded-md border border-light-outline-variant"></div>
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Gunakan GoPay, OVO, DANA, ShopeePay, atau QRIS m-Banking.</p>
            </div>

            <!-- Detail Teller / Kasir -->
            <div class="pm-detail-teller p-gutter-md rounded-md bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-gutter-xs" hidden>
              <span class="font-label text-label-md">Kode Pembayaran Loket</span>
              <div class="p-gutter-sm rounded-sm bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant font-mono text-mono-md font-semibold text-center">
                ${tellerCode}
              </div>
              <p class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                Tunjukkan kode di kasir: <strong>Indomaret, Alfamart, Kantor Pos Indonesia, atau Loket Kampus BayarKita</strong>.
              </p>
            </div>

            <button type="button" class="pm-pay-btn mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors">
              <span class="material-symbols-outlined text-title-md" aria-hidden="true">lock</span>
              <span>Bayar Sekarang</span>
            </button>
          </div>
        `;

        const btns = container.querySelectorAll(".pm-btn");
        const vaBox = container.querySelector(".pm-detail-va");
        const qrisBox = container.querySelector(".pm-detail-qris");
        const tellerBox = container.querySelector(".pm-detail-teller");
        const bankSelect = container.querySelector(".pm-bank-select");
        const copyBtn = container.querySelector(".pm-copy-va");
        const qrisTarget = container.querySelector(".pm-qris-box");
        const qrisTimerEl = container.querySelector(".pm-qris-timer");
        const payBtn = container.querySelector(".pm-pay-btn");

        bankSelect.addEventListener("change", (e) => {
          selectedBank = e.target.value;
        });

        copyBtn.addEventListener("click", () => {
          if (navigator.clipboard) navigator.clipboard.writeText(vaCode).catch(() => {});
          showToast(`Nomor VA ${vaCode} disalin`, "success");
        });

        function startQrisTimer() {
          if (state.qrisTimers[contextKey]) clearInterval(state.qrisTimers[contextKey]);
          let seconds = 300;
          state.qrisTimers[contextKey] = setInterval(() => {
            seconds--;
            const m = String(Math.floor(seconds / 60)).padStart(2, "0");
            const s = String(seconds % 60).padStart(2, "0");
            if (qrisTimerEl) qrisTimerEl.textContent = `${m}:${s}`;
            if (seconds <= 0) clearInterval(state.qrisTimers[contextKey]);
          }, 1000);
        }

        btns.forEach((btn) => {
          btn.addEventListener("click", () => {
            selectedMethod = btn.dataset.method;
            btns.forEach((b) => {
              b.classList.remove("border-light-primary", "bg-light-secondary-container/40", "dark:bg-dark-secondary-container/40");
              b.classList.add("border-light-outline-variant");
            });
            btn.classList.remove("border-light-outline-variant");
            btn.classList.add("border-light-primary", "bg-light-secondary-container/40", "dark:bg-dark-secondary-container/40");

            vaBox.hidden = selectedMethod !== "va";
            qrisBox.hidden = selectedMethod !== "qris";
            tellerBox.hidden = selectedMethod !== "teller";

            if (selectedMethod === "qris") {
              qrisTarget.innerHTML = "";
              if (typeof QRCode !== "undefined") {
                new QRCode(qrisTarget, {
                  text: `BAYARKITA-QRIS-${contextKey}-${Date.now()}`,
                  width: 140,
                  height: 140,
                  colorDark: "#005C55",
                  colorLight: "#FFFFFF"
                });
              } else {
                qrisTarget.innerHTML = `<div class="w-36 h-36 flex items-center justify-center font-mono text-mono-sm bg-light-surface-container">QRIS SIMULASI</div>`;
              }
              startQrisTimer();
            }
          });
        });

        payBtn.addEventListener("click", () => {
          if (!selectedMethod) {
            showToast("Pilih metode pembayaran terlebih dahulu!", "error");
            return;
          }
          const methodLabel =
            selectedMethod === "va" ? `Virtual Account ${selectedBank} (${vaCode})` :
            selectedMethod === "qris" ? "QRIS BayarKita" :
            `Teller / Kasir (${tellerCode})`;
          onPayCallback(methodLabel);
        });
      }

      // ==========================================================
      // 5. PROSES PEMBAYARAN & STRUK (MODAL + PRINT + PDF)
      // ==========================================================
      function processPayment({ category, service, target, method, amount, onComplete }) {
        if (amount <= 0) {
          showToast("Nominal pembayaran tidak valid.", "error");
          return;
        }
        const processingModal = document.getElementById("modal-processing");
        processingModal.showModal();

        setTimeout(() => {
          processingModal.close();
            let txId = generateTxId();
          while (state.history.some((item) => item.id === txId)) txId = generateTxId();
          const tx = {
            id: txId,
            date: formatNowIndo(),
            category,
            service,
            target,
            method,
            amount,
            status: "Lunas"
          };
          state.history.unshift(tx);
          state.balance = Math.max(0, state.balance - amount);
          safeSetStorage(STORAGE_KEYS.history, state.history);
          safeSetStorage(STORAGE_KEYS.balance, state.balance);

          if (onComplete) onComplete(tx);
          renderDashboard();
          renderHistory();
          openReceiptModal(tx);
          showToast("Pembayaran berhasil diproses!", "success");
        }, 1000);
      }

      function openReceiptModal(tx) {
        state.currentReceipt = tx;
        const body = document.getElementById("receipt-body");
        body.innerHTML = `
          <div class="flex justify-between"><span class="text-light-on-surface-variant dark:text-dark-on-surface-variant">No. Referensi</span><span class="font-mono font-semibold">${tx.id}</span></div>
          <div class="flex justify-between"><span class="text-light-on-surface-variant dark:text-dark-on-surface-variant">Waktu</span><span>${tx.date}</span></div>
          <div class="flex justify-between"><span class="text-light-on-surface-variant dark:text-dark-on-surface-variant">Layanan</span><span class="font-semibold">${tx.service}</span></div>
          <div class="flex justify-between gap-4"><span class="text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">Tujuan</span><span class="text-right">${tx.target}</span></div>
          <div class="flex justify-between gap-4"><span class="text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">Metode</span><span class="text-right">${tx.method}</span></div>
          <div class="flex justify-between items-center pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
            <span class="font-title text-title-md">Total Dibayar</span>
            <span class="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">${formatRupiah(tx.amount)}</span>
          </div>
        `;
        document.getElementById("modal-receipt").showModal();
      }

      document.getElementById("btn-close-receipt").addEventListener("click", () => {
        document.getElementById("modal-receipt").close();
      });

      document.getElementById("btn-print-receipt").addEventListener("click", () => {
        window.print();
      });

      document.getElementById("btn-pdf-receipt").addEventListener("click", () => {
        const tx = state.currentReceipt;
        if (!tx) return;
        if (window.jspdf && window.jspdf.jsPDF) {
          const doc = new window.jspdf.jsPDF();
          doc.setFontSize(18);
          doc.text("BayarKita - Bukti Pembayaran", 20, 24);
          doc.setFontSize(11);
          doc.text(`No. Referensi : ${tx.id}`, 20, 42);
          doc.text(`Waktu         : ${tx.date}`, 20, 52);
          doc.text(`Layanan       : ${tx.service}`, 20, 62);
          doc.text(`Tujuan        : ${tx.target}`, 20, 72);
          doc.text(`Metode        : ${tx.method}`, 20, 82);
          doc.setFontSize(14);
          doc.text(`Total Dibayar : ${formatRupiah(tx.amount)} (LUNAS)`, 20, 100);
          doc.save(`Struk-${tx.id}.pdf`);
          showToast("Struk PDF berhasil diunduh", "success");
        } else {
          showToast("Gunakan tombol Cetak Struk untuk menyimpan PDF.", "info");
        }
      });

      // ==========================================================
      // 6. NAVIGASI SPA & TEMA
      // ==========================================================
      const VIEW_META = {
        dashboard: { title: "Beranda BayarKita", sub: "Ringkasan saldo simulasi dan akses cepat layanan pembayaran" },
        tagihan: { title: "Bayar Tagihan Umum", sub: "Listrik PLN, Air PDAM, Internet, dan Tiket Seminar" },
        spp: { title: "Biaya Kuliah / SPP", sub: "Cek cicilan semester via NIM atau kode tagihan akademik" },
        pulsa: { title: "Isi Pulsa & Paket Data", sub: "Pengisian instan untuk semua operator seluler Indonesia" },
        riwayat: { title: "Riwayat Transaksi", sub: "Catatan transaksi tersimpan di LocalStorage peramban" },
        bantuan: { title: "Bantuan & FAQ", sub: "Panduan penggunaan aplikasi simulasi BayarKita" },
        profil: { title: "Profil Akun Simulasi", sub: "Pengaturan data mahasiswa dan preferensi akun" }
      };

      function navigateTo(view) {
        state.activeView = view;
        document.querySelectorAll(".spa-section").forEach((sec) => {
          sec.hidden = sec.id !== `view-${view}`;
        });
        document.querySelectorAll(".nav-btn").forEach((btn) => {
          const active = btn.dataset.nav === view;
          btn.className = active
            ? "nav-btn flex items-center gap-gutter-sm px-gutter-md py-3 rounded-md text-left font-label text-label-lg bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container"
            : "nav-btn flex items-center gap-gutter-sm px-gutter-md py-3 rounded-md text-left font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container";
        });
        document.querySelectorAll(".nav-btn-mobile").forEach((btn) => {
          const active = btn.dataset.nav === view;
          btn.className = active
            ? "nav-btn-mobile shrink-0 px-gutter-md py-2 rounded-full font-label text-label-md bg-light-primary text-light-on-primary"
            : "nav-btn-mobile shrink-0 px-gutter-md py-2 rounded-full font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant";
        });
        const meta = VIEW_META[view] || VIEW_META.dashboard;
        document.getElementById("page-title").textContent = meta.title;
        document.getElementById("page-subtitle").textContent = meta.sub;
        if (view === "riwayat") renderHistory();
      }

      document.querySelectorAll("[data-nav]").forEach((el) => {
        el.addEventListener("click", () => navigateTo(el.dataset.nav));
      });

      // Dark / Light Mode Toggle
      function applyTheme(isDark) {
        document.documentElement.classList.toggle("dark", isDark);
        document.getElementById("theme-icon").textContent = isDark ? "light_mode" : "dark_mode";
        document.getElementById("theme-label").textContent = isDark ? "Mode Terang" : "Mode Gelap";
        safeSetStorage(STORAGE_KEYS.theme, isDark ? "dark" : "light");
      }

      document.getElementById("btn-theme-toggle").addEventListener("click", () => {
        const isDark = !document.documentElement.classList.contains("dark");
        applyTheme(isDark);
      });
      if (safeGetStorage(STORAGE_KEYS.theme, "light") === "dark") applyTheme(true);

      // ==========================================================
      // 7. DASHBOARD RENDER
      // ==========================================================
      function renderDashboard() {
        const balEl = document.getElementById("dashboard-balance");
        balEl.textContent = state.hideBalance ? "Rp••••••••" : formatRupiah(state.balance);
        document.getElementById("balance-eye-icon").textContent = state.hideBalance ? "visibility_off" : "visibility";

        document.getElementById("stat-total-tx").textContent = state.history.length;
        const totalSpent = state.history.reduce((acc, tx) => acc + tx.amount, 0);
        document.getElementById("stat-total-spent").textContent = formatRupiah(totalSpent);

        const recentEl = document.getElementById("dashboard-recent-list");
        const recent = state.history.slice(0, 4);
        if (recent.length === 0) {
          recentEl.innerHTML = `<p class="p-gutter-lg text-center text-body-md text-light-on-surface-variant">Belum ada transaksi tercatat.</p>`;
          return;
        }
        recentEl.innerHTML = recent.map((tx) => `
          <div class="flex items-center justify-between gap-gutter-md p-gutter-md">
            <div>
              <p class="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">${tx.service}</p>
              <p class="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">${tx.target} • ${tx.date}</p>
            </div>
            <div class="text-right">
              <p class="font-mono text-mono-md font-semibold tabular-nums">${formatRupiah(tx.amount)}</p>
              <span class="inline-block px-2 py-0.5 rounded-full bg-success-container text-on-success-container text-label-sm">${tx.status}</span>
            </div>
          </div>
        `).join("");
      }

      document.getElementById("btn-toggle-balance").addEventListener("click", () => {
        state.hideBalance = !state.hideBalance;
        renderDashboard();
      });

      document.getElementById("btn-topup-saldo").addEventListener("click", () => {
        state.balance += 1000000;
        safeSetStorage(STORAGE_KEYS.balance, state.balance);
        renderDashboard();
        showToast("Saldo simulasi bertambah Rp1.000.000", "success");
      });

      document.querySelectorAll("[data-quick-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          setBillCategory(btn.dataset.quickCat);
          navigateTo("tagihan");
        });
      });

      // ==========================================================
      // 8. BAYAR TAGIHAN UMUM (PLN, PDAM, INTERNET, SEMINAR)
      // ==========================================================
      const BILL_CAT_META = {
        pln: { title: "Cek Tagihan Listrik PLN", desc: "Masukkan 8–12 digit ID Pelanggan PLN Anda.", label: "ID Pelanggan PLN", placeholder: "Contoh: 512345678901", badge: "Listrik PLN" },
        pdam: { title: "Cek Tagihan Air PDAM", desc: "Masukkan 8–12 digit Nomor Sambungan PDAM.", label: "Nomor Pelanggan PDAM", placeholder: "Contoh: 3001122334", badge: "Air PDAM" },
        internet: { title: "Cek Tagihan Internet & TV", desc: "Masukkan 8–12 digit Nomor Pelanggan Internet.", label: "ID Pelanggan Internet", placeholder: "Contoh: 12233445566", badge: "Internet" },
        seminar: { title: "Cek Tiket Seminar & Event", desc: "Masukkan 8–16 karakter Kode Referensi / Booking.", label: "Kode Referensi Seminar", placeholder: "Contoh: SEM-2026-TECH", badge: "Seminar / Event" }
      };

      function setBillCategory(cat) {
        state.activeBillCat = cat;
        const meta = BILL_CAT_META[cat];
        document.getElementById("bill-form-title").textContent = meta.title;
        document.getElementById("bill-form-desc").textContent = meta.desc;
        document.getElementById("bill-input-label").textContent = meta.label;
        const input = document.getElementById("input-bill-id");
        input.placeholder = meta.placeholder;
        input.value = "";
        document.getElementById("bill-input-error").hidden = true;
        document.getElementById("bill-result-card").hidden = true;
        document.getElementById("bill-empty-state").hidden = false;

        document.querySelectorAll(".bill-cat-tab").forEach((t) => {
          const active = t.dataset.billCat === cat;
          t.className = active
            ? "bill-cat-tab inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-full font-label text-label-lg border border-light-primary bg-light-primary text-light-on-primary transition-colors"
            : "bill-cat-tab inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 rounded-full font-label text-label-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low text-light-on-surface dark:text-dark-on-surface hover:border-light-primary transition-colors";
        });

        const chips = document.getElementById("bill-sample-chips");
        chips.innerHTML = Object.keys(BILL_DATA[cat]).slice(0, 3).map((id) =>
          `<button type="button" data-sample-bill="${id}" class="px-gutter-sm py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container font-mono text-mono-sm hover:bg-light-secondary-container">${id}</button>`
        ).join("");

        chips.querySelectorAll("[data-sample-bill]").forEach((c) => {
          c.addEventListener("click", () => {
            input.value = c.dataset.sampleBill;
            document.getElementById("bill-input-error").hidden = true;
          });
        });
      }

      document.querySelectorAll(".bill-cat-tab").forEach((tab) => {
        tab.addEventListener("click", () => setBillCategory(tab.dataset.billCat));
      });

      document.getElementById("form-cek-tagihan").addEventListener("submit", (e) => {
        e.preventDefault();
        const cat = state.activeBillCat;
        const val = document.getElementById("input-bill-id").value.trim();
        const errEl = document.getElementById("bill-input-error");

        const isValid = cat === "seminar"
          ? /^[A-Za-z0-9-]{8,16}$/.test(val)
          : /^\d{8,12}$/.test(val);

        if (!isValid) {
          errEl.textContent = cat === "seminar"
            ? "Kode referensi harus 8–16 karakter alfanumerik (huruf, angka, atau tanda hubung)."
            : "Nomor pelanggan harus terdiri dari 8–12 digit angka.";
          errEl.hidden = false;
          return;
        }
        errEl.hidden = true;

        document.getElementById("bill-empty-state").hidden = true;
        document.getElementById("bill-result-card").hidden = true;
        document.getElementById("bill-loading-state").hidden = false;

        setTimeout(() => {
          document.getElementById("bill-loading-state").hidden = true;
          const record = BILL_DATA[cat][val];
          if (!record) {
            document.getElementById("bill-empty-state").hidden = false;
            errEl.textContent = "Nomor pelanggan tidak ditemukan. Silakan pilih salah satu contoh nomor yang tersedia.";
            errEl.hidden = false;
            showToast("Data pelanggan tidak ditemukan.", "error");
            return;
          }
          const admin = 2500;
          const total = record.base + record.fine + admin;
          state.currentBill = { id: val, cat, ...record, admin, total };

          document.getElementById("res-bill-badge").textContent = BILL_CAT_META[cat].badge;
          document.getElementById("res-bill-name").textContent = record.name;
          document.getElementById("res-bill-address").textContent = record.address;
          document.getElementById("res-bill-due").textContent = record.due;
          document.getElementById("res-bill-id").textContent = val;
          document.getElementById("res-bill-period").textContent = record.period;
          document.getElementById("res-bill-base").textContent = formatRupiah(record.base);
          document.getElementById("res-bill-fine").textContent = formatRupiah(record.fine);
          document.getElementById("res-bill-admin").textContent = formatRupiah(admin);
          document.getElementById("res-bill-total").textContent = formatRupiah(total);

          document.getElementById("bill-result-card").hidden = false;
          mountPaymentSelector("bill-payment-methods-container", `bill-${cat}`, (methodLabel) => {
            processPayment({
              category: "Tagihan",
              service: BILL_CAT_META[cat].badge,
              target: `${val} (${record.name})`,
              method: methodLabel,
              amount: total
            });
          });
        }, 850);
      });

      // ==========================================================
      // 9. BIAYA KULIAH / SPP (FITUR UNGGULAN)
      // ==========================================================
      function setSppMode(mode) {
        state.sppMode = mode;
        document.getElementById("spp-panel-nim").hidden = mode !== "nim";
        document.getElementById("spp-panel-kode").hidden = mode !== "kode";
        const btnNim = document.getElementById("btn-spp-mode-nim");
        const btnKode = document.getElementById("btn-spp-mode-kode");
        btnNim.className = mode === "nim"
          ? "spp-mode-btn px-gutter-md py-2.5 rounded-full font-label text-label-lg border border-light-primary bg-light-primary text-light-on-primary"
          : "spp-mode-btn px-gutter-md py-2.5 rounded-full font-label text-label-lg border border-light-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low";
        btnKode.className = mode === "kode"
          ? "spp-mode-btn px-gutter-md py-2.5 rounded-full font-label text-label-lg border border-light-primary bg-light-primary text-light-on-primary"
          : "spp-mode-btn px-gutter-md py-2.5 rounded-full font-label text-label-lg border border-light-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low";
      }

      document.getElementById("btn-spp-mode-nim").addEventListener("click", () => setSppMode("nim"));
      document.getElementById("btn-spp-mode-kode").addEventListener("click", () => setSppMode("kode"));

      document.querySelectorAll(".sample-nim-btn").forEach((b) => {
        b.addEventListener("click", () => {
          document.getElementById("input-nim").value = b.dataset.sampleNim;
          document.getElementById("nim-error").hidden = true;
        });
      });

      function isItemPaid(nim, item) {
        if (item.status === "paid") return true;
        const paidList = state.sppPaidMap[nim] || [];
        return paidList.includes(item.id);
      }

      function renderSppTable(nim) {
        const student = SPP_STUDENTS[nim];
        if (!student) return;
        document.getElementById("spp-student-name").textContent = `${student.name} (${nim})`;
        document.getElementById("spp-student-meta").textContent = `${student.prodi} • ${student.semester}`;

        const tbody = document.getElementById("spp-installments-tbody");
        tbody.innerHTML = student.items.map((item, idx) => {
          const paid = isItemPaid(nim, item);
          const checked = !paid && state.selectedSppIds.includes(item.id);
          return `
            <tr class="${checked ? 'bg-light-secondary-container/30 dark:bg-dark-secondary-container/30' : ''}">
              <td class="px-gutter-md py-3">
                <input type="checkbox" data-spp-id="${item.id}" ${paid ? "disabled" : ""} ${checked ? "checked" : ""} class="spp-chk rounded-sm border-light-outline text-light-primary focus:ring-light-primary disabled:opacity-40">
              </td>
              <td class="px-gutter-md py-3 font-mono text-mono-sm">${idx + 1}</td>
              <td class="px-gutter-md py-3 text-body-md">${item.desc}</td>
              <td class="px-gutter-md py-3 text-right font-mono text-mono-md tabular-nums">${formatRupiah(item.amount)}</td>
              <td class="px-gutter-md py-3 text-center">
                <span class="inline-block px-2.5 py-0.5 rounded-full text-label-sm font-label ${paid ? 'bg-success-container text-on-success-container' : 'bg-warning-container text-on-warning-container'}">
                  ${paid ? "Lunas" : "Belum Lunas"}
                </span>
              </td>
            </tr>
          `;
        }).join("");

        tbody.querySelectorAll(".spp-chk").forEach((chk) => {
          chk.addEventListener("change", () => {
            const id = Number(chk.dataset.sppId);
            if (chk.checked) {
              if (!state.selectedSppIds.includes(id)) state.selectedSppIds.push(id);
            } else {
              state.selectedSppIds = state.selectedSppIds.filter((x) => x !== id);
            }
            updateSppSummary(nim);
          });
        });

        updateSppSummary(nim);
      }

      function updateSppSummary(nim) {
        const student = SPP_STUDENTS[nim];
        const selectedItems = student.items.filter((i) => state.selectedSppIds.includes(i.id) && !isItemPaid(nim, i));
        const total = selectedItems.reduce((sum, i) => sum + i.amount, 0);
        document.getElementById("spp-selected-count").textContent = `${selectedItems.length} cicilan`;
        document.getElementById("spp-selected-total").textContent = formatRupiah(total);
      }

      document.getElementById("btn-spp-select-all").addEventListener("click", () => {
        if (!state.currentNim) return;
        const student = SPP_STUDENTS[state.currentNim];
        state.selectedSppIds = student.items.filter((i) => !isItemPaid(state.currentNim, i)).map((i) => i.id);
        renderSppTable(state.currentNim);
      });

      document.getElementById("form-cek-nim").addEventListener("submit", (e) => {
        e.preventDefault();
        const nim = document.getElementById("input-nim").value.trim();
        const errEl = document.getElementById("nim-error");
        if (!/^\d{9,12}$/.test(nim)) {
          errEl.textContent = "Format NIM tidak valid. Masukkan 9–12 digit angka.";
          errEl.hidden = false;
          return;
        }
        if (!SPP_STUDENTS[nim]) {
          errEl.textContent = "NIM tidak terdaftar. Silakan gunakan salah satu contoh NIM di bawah.";
          errEl.hidden = false;
          return;
        }
        errEl.hidden = true;
        document.getElementById("spp-result-container").hidden = true;
        document.getElementById("spp-loading").hidden = false;

        setTimeout(() => {
          document.getElementById("spp-loading").hidden = true;
          state.currentNim = nim;
          state.selectedSppIds = [];
          renderSppTable(nim);
          document.getElementById("spp-result-container").hidden = false;

          mountPaymentSelector("spp-payment-methods-container", "spp-nim", (methodLabel) => {
            const student = SPP_STUDENTS[nim];
            const selectedItems = student.items.filter((i) => state.selectedSppIds.includes(i.id) && !isItemPaid(nim, i));
            if (selectedItems.length === 0) {
              showToast("Pilih minimal 1 cicilan yang belum lunas.", "error");
              return;
            }
            const total = selectedItems.reduce((sum, i) => sum + i.amount, 0);
            processPayment({
              category: "SPP",
              service: "Biaya Kuliah / SPP",
              target: `NIM ${nim} (${selectedItems.length} item)`,
              method: methodLabel,
              amount: total,
              onComplete: () => {
                const prev = state.sppPaidMap[nim] || [];
                state.sppPaidMap[nim] = [...new Set([...prev, ...selectedItems.map((i) => i.id)])];
                safeSetStorage(STORAGE_KEYS.sppPaid, state.sppPaidMap);
                state.selectedSppIds = [];
                renderSppTable(nim);
              }
            });
          });
        }, 850);
      });

      // Mode 2 SPP: Kode Tagihan
      document.querySelectorAll(".sample-kode-btn").forEach((b) => {
        b.addEventListener("click", () => {
          document.getElementById("input-kode-spp").value = b.dataset.sampleKode;
          document.getElementById("kode-spp-error").hidden = true;
        });
      });

      document.getElementById("form-cek-kode-spp").addEventListener("submit", (e) => {
        e.preventDefault();
        const code = document.getElementById("input-kode-spp").value.trim();
        const errEl = document.getElementById("kode-spp-error");
        const rec = SPP_KODE_DATA[code];
        if (!/^\d{10,16}$/.test(code) || !rec) {
          errEl.textContent = "Kode tagihan tidak ditemukan. Gunakan contoh: 986248962486438.";
          errEl.hidden = false;
          return;
        }
        errEl.hidden = true;
        document.getElementById("kode-res-code").textContent = rec.code;
        document.getElementById("kode-res-title").textContent = rec.title;
        document.getElementById("kode-res-semester").textContent = rec.semester;
        document.getElementById("kode-res-amount").textContent = formatRupiah(rec.amount);
        const statusEl = document.getElementById("kode-res-status");
        statusEl.textContent = rec.status;
        statusEl.className = rec.status === "Lunas"
          ? "px-gutter-md py-1 rounded-full font-label text-label-md bg-success-container text-on-success-container"
          : "px-gutter-md py-1 rounded-full font-label text-label-md bg-warning-container text-on-warning-container";
        document.getElementById("kode-spp-result").hidden = false;

        mountPaymentSelector("kode-spp-payment-methods", "spp-kode", (methodLabel) => {
          if (rec.status === "Lunas") {
            showToast("Tagihan ini sudah lunas.", "error");
            return;
          }
          processPayment({
            category: "SPP",
            service: rec.title,
            target: `${rec.code} (${rec.semester})`,
            method: methodLabel,
            amount: rec.amount,
            onComplete: () => {
              rec.status = "Lunas";
              statusEl.textContent = "Lunas";
              statusEl.className = "px-gutter-md py-1 rounded-full font-label text-label-md bg-success-container text-on-success-container";
            }
          });
        });
      });

      // ==========================================================
      // 10. ISI PULSA & PAKET DATA
      // ==========================================================
      function renderProviders() {
        const grid = document.getElementById("provider-grid");
        grid.innerHTML = PROVIDERS.map((p) => {
          const active = state.selectedProvider.id === p.id;
          return `
            <button type="button" data-provider="${p.id}" class="flex items-center gap-gutter-sm p-gutter-sm rounded-md border text-left transition-colors ${active ? 'border-light-primary bg-light-secondary-container/40 dark:bg-dark-secondary-container/40' : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary'}">
              <div class="w-9 h-9 rounded-sm bg-light-primary text-light-on-primary flex items-center justify-center font-mono text-mono-sm font-bold shrink-0">${p.code}</div>
              <span class="font-label text-label-md">${p.name}</span>
            </button>
          `;
        }).join("");

        grid.querySelectorAll("[data-provider]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.selectedProvider = PROVIDERS.find((x) => x.id === btn.dataset.provider);
            renderProviders();
            updatePulsaPreview();
          });
        });
      }

      function renderPulsaOptions() {
        const nomGrid = document.getElementById("pulsa-nominal-grid");
        nomGrid.innerHTML = PULSA_NOMINALS.map((amt) => {
          const active = state.pulsaType === "pulsa" && state.selectedPulsaAmount === amt;
          return `
            <button type="button" data-nom="${amt}" class="p-gutter-md rounded-md border text-left transition-colors ${active ? 'border-light-primary bg-light-secondary-container/40 dark:bg-dark-secondary-container/40' : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary'}">
              <span class="font-headline text-title-md block tabular-nums">${formatRupiah(amt)}</span>
              <span class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">Harga: ${formatRupiah(amt + 1500)}</span>
            </button>
          `;
        }).join("");

        nomGrid.querySelectorAll("[data-nom]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.selectedPulsaAmount = Number(btn.dataset.nom);
            document.getElementById("input-pulsa-custom").value = "";
            renderPulsaOptions();
            updatePulsaPreview();
          });
        });

        const pktGrid = document.getElementById("panel-paket-data");
        pktGrid.innerHTML = DATA_PACKAGES.map((pkg) => {
          const active = state.pulsaType === "data" && state.selectedDataPkg && state.selectedDataPkg.id === pkg.id;
          return `
            <button type="button" data-pkg="${pkg.id}" class="p-gutter-md rounded-md border text-left transition-colors ${active ? 'border-light-primary bg-light-secondary-container/40 dark:bg-dark-secondary-container/40' : 'border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary'}">
              <span class="font-title text-title-md block">${pkg.name}</span>
              <span class="font-mono text-mono-md text-light-primary dark:text-dark-primary block mt-1 tabular-nums">${formatRupiah(pkg.price)}</span>
            </button>
          `;
        }).join("");

        pktGrid.querySelectorAll("[data-pkg]").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.selectedDataPkg = DATA_PACKAGES.find((x) => x.id === btn.dataset.pkg);
            renderPulsaOptions();
            updatePulsaPreview();
          });
        });
      }

      function setPulsaType(type) {
        state.pulsaType = type;
        document.getElementById("panel-nominal-pulsa").hidden = type !== "pulsa";
        document.getElementById("panel-paket-data").hidden = type !== "data";
        document.getElementById("tab-produk-pulsa").className = type === "pulsa"
          ? "pulsa-type-tab px-gutter-md py-2 rounded-md font-label text-label-lg bg-light-primary text-light-on-primary"
          : "pulsa-type-tab px-gutter-md py-2 rounded-md font-label text-label-lg text-light-on-surface-variant";
        document.getElementById("tab-produk-data").className = type === "data"
          ? "pulsa-type-tab px-gutter-md py-2 rounded-md font-label text-label-lg bg-light-primary text-light-on-primary"
          : "pulsa-type-tab px-gutter-md py-2 rounded-md font-label text-label-lg text-light-on-surface-variant";
        if (type === "data" && !state.selectedDataPkg) state.selectedDataPkg = DATA_PACKAGES[0];
        renderPulsaOptions();
        updatePulsaPreview();
      }

      document.getElementById("tab-produk-pulsa").addEventListener("click", () => setPulsaType("pulsa"));
      document.getElementById("tab-produk-data").addEventListener("click", () => setPulsaType("data"));

      document.getElementById("input-pulsa-custom").addEventListener("input", (e) => {
        const val = Number(e.target.value);
        if (val >= 5000) {
          state.selectedPulsaAmount = val;
          renderPulsaOptions();
          updatePulsaPreview();
        }
      });

      document.getElementById("input-phone").addEventListener("input", (e) => {
        const phone = e.target.value.replace(/\D/g, "");
        e.target.value = phone;
        const prefix = phone.slice(0, 4);
        const found = PROVIDERS.find((p) => p.prefixes.includes(prefix));
        const badge = document.getElementById("pulsa-detected-provider");
        if (found) {
          state.selectedProvider = found;
          badge.textContent = `Terdeteksi: ${found.name}`;
          renderProviders();
        } else {
          badge.textContent = "";
        }
        document.getElementById("phone-error").hidden = true;
        updatePulsaPreview();
      });

      function updatePulsaPreview() {
        const phone = document.getElementById("input-phone").value.trim() || "-";
        document.getElementById("prev-pulsa-phone").textContent = phone;
        document.getElementById("prev-pulsa-provider").textContent = state.selectedProvider.name;
        const basePrice = state.pulsaType === "pulsa"
          ? state.selectedPulsaAmount
          : (state.selectedDataPkg ? state.selectedDataPkg.price : 0);
        const itemLabel = state.pulsaType === "pulsa"
          ? `Pulsa ${formatRupiah(basePrice)}`
          : (state.selectedDataPkg ? state.selectedDataPkg.name : "-");
        document.getElementById("prev-pulsa-item").textContent = itemLabel;
        document.getElementById("prev-pulsa-total").textContent = formatRupiah(basePrice + 1500);
      }

      mountPaymentSelector("pulsa-payment-methods-container", "pulsa", (methodLabel) => {
        const phone = document.getElementById("input-phone").value.trim();
        const errEl = document.getElementById("phone-error");
        if (!/^08\d{8,11}$/.test(phone)) {
          errEl.textContent = "Nomor HP harus diawali 08 dan terdiri dari 10–13 digit angka.";
          errEl.hidden = false;
          showToast("Periksa kembali nomor HP Anda.", "error");
          return;
        }
        const basePrice = state.pulsaType === "pulsa"
          ? state.selectedPulsaAmount
          : (state.selectedDataPkg ? state.selectedDataPkg.price : 0);
        if (basePrice < 5000) {
          showToast("Minimal pengisian pulsa Rp5.000.", "error");
          return;
        }
        const serviceLabel = state.pulsaType === "pulsa"
          ? `Pulsa ${state.selectedProvider.name}`
          : `Paket Data ${state.selectedProvider.name}`;
        processPayment({
          category: "Pulsa",
          service: serviceLabel,
          target: phone,
          method: methodLabel,
          amount: basePrice + 1500
        });
      });

      // ==========================================================
      // 11. RIWAYAT TRANSAKSI & CHART.JS
      // ==========================================================
      function renderHistory() {
        const q = document.getElementById("history-search").value.toLowerCase();
        const cat = document.getElementById("history-filter-cat").value;
        const filtered = state.history.filter((tx) => {
          const matchCat = cat === "all" || tx.category === cat;
          const matchQ = !q || tx.id.toLowerCase().includes(q) || tx.service.toLowerCase().includes(q) || tx.target.toLowerCase().includes(q);
          return matchCat && matchQ;
        });

        document.getElementById("history-count-label").textContent = `Menampilkan ${filtered.length} dari ${state.history.length} transaksi`;
        const tbody = document.getElementById("history-tbody");
        if (filtered.length === 0) {
          tbody.innerHTML = `<tr><td colspan="6" class="px-gutter-md py-gutter-xl text-center text-body-md text-light-on-surface-variant">Tidak ada transaksi yang cocok.</td></tr>`;
        } else {
          tbody.innerHTML = filtered.map((tx) => `
            <tr class="hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60">
              <td class="px-gutter-md py-3">
                <span class="font-mono text-mono-sm font-semibold block">${tx.id}</span>
                <span class="text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">${tx.date}</span>
              </td>
              <td class="px-gutter-md py-3 text-body-md font-semibold">${tx.service}</td>
              <td class="px-gutter-md py-3 text-body-md">${tx.target}</td>
              <td class="px-gutter-md py-3 text-body-md">${tx.method}</td>
              <td class="px-gutter-md py-3 text-right font-mono text-mono-md tabular-nums font-semibold">${formatRupiah(tx.amount)}</td>
              <td class="px-gutter-md py-3 text-center">
                <button type="button" data-view-tx="${tx.id}" class="px-gutter-sm py-1 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm hover:opacity-90">Struk</button>
              </td>
            </tr>
          `).join("");

          tbody.querySelectorAll("[data-view-tx]").forEach((btn) => {
            btn.addEventListener("click", () => {
              const tx = state.history.find((x) => x.id === btn.dataset.viewTx);
              if (tx) openReceiptModal(tx);
            });
          });
        }

        // Update Chart.js
        const canvas = document.getElementById("spending-chart");
        if (canvas && typeof Chart !== "undefined") {
          const totals = { Tagihan: 0, SPP: 0, Pulsa: 0 };
          state.history.forEach((tx) => {
            if (totals[tx.category] !== undefined) totals[tx.category] += tx.amount;
          });
          if (state.chartInstance) state.chartInstance.destroy();
          state.chartInstance = new Chart(canvas, {
            type: "doughnut",
            data: {
              labels: ["Tagihan Umum", "Biaya Kuliah / SPP", "Pulsa & Paket"],
              datasets: [{
                data: [totals.Tagihan, totals.SPP, totals.Pulsa],
                backgroundColor: ["#005C55", "#0F766E", "#7F4025"],
                borderWidth: 0
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              plugins: { legend: { position: "right" } }
            }
          });
        }
      }

      document.getElementById("history-search").addEventListener("input", renderHistory);
      document.getElementById("history-filter-cat").addEventListener("change", renderHistory);

      document.getElementById("btn-clear-history").addEventListener("click", () => {
        document.getElementById("modal-confirm-clear").showModal();
      });
      document.getElementById("btn-cancel-clear").addEventListener("click", () => {
        document.getElementById("modal-confirm-clear").close();
      });
      document.getElementById("btn-confirm-clear").addEventListener("click", () => {
        state.history = [];
        safeSetStorage(STORAGE_KEYS.history, []);
        document.getElementById("modal-confirm-clear").close();
        renderDashboard();
        renderHistory();
        showToast("Seluruh riwayat transaksi telah dihapus.", "info");
      });

      // Profil simulasi
      document.getElementById("form-profil").addEventListener("submit", (e) => {
        e.preventDefault();
        const newName = document.getElementById("input-profile-name").value.trim() || "Raka Pratama";
        document.getElementById("header-user-name").textContent = newName;
        document.getElementById("profile-display-name").textContent = newName;
        showToast("Profil simulasi diperbarui.", "success");
      });

      // ==========================================================
      // 12. INISIALISASI AWAL
      // ==========================================================
      navigateTo("dashboard");
      renderDashboard();
      setBillCategory("pln");
      setSppMode("nim");
      renderProviders();
      setPulsaType("pulsa");
      renderHistory();
    })();
