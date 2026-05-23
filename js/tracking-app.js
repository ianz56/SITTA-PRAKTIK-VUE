var appTracking = new Vue({
  el: "#app-tracking",
  data: {
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    pengirimanList: [
      { kode: "REG", nama: "JNE Reguler (3-5 hari)" },
      { kode: "EXP", nama: "JNE Express (1-2 hari)" },
    ],
    paket: [
      {
        kode: "PAKET-UT-001",
        nama: "PAKET IPS Dasar",
        isi: ["EKMA4116", "EKMA4115"],
        harga: 120000,
      },
      {
        kode: "PAKET-UT-002",
        nama: "PAKET IPA Dasar",
        isi: ["BIOL4201", "FISIP4001"],
        harga: 140000,
      },
    ],
    doList: [
      {
        nomorDO: "DO2026-001",
        nim: "123456789",
        nama: "Rina Wulandari",
        status: "Dalam Perjalanan",
        ekspedisi: "JNE",
        tanggalKirim: "2026-05-20",
        paket: "PAKET-UT-001",
        total: 120000,
        perjalanan: [
          {
            waktu: "2026-05-20 10:12:20",
            keterangan: "Penerimaan di Loket: TANGSEL",
          },
          { waktu: "2026-05-20 14:07:56", keterangan: "Tiba di Hub: JAKSEL" },
          {
            waktu: "2026-05-21 08:44:01",
            keterangan: "Diteruskan ke Kantor Tujuan",
          },
        ],
      },
    ],
    formDO: {
      nim: "",
      nama: "",
      ekspedisi: "",
      paket: "",
      tanggalKirim: new Date().toISOString().split("T")[0],
    },
    errorDO: "",
  },

  computed: {
    nomorDOPreview() {
      const tahun = new Date().getFullYear();
      const seq = String(this.doList.length + 1).padStart(3, "0");
      return `DO${tahun}-${seq}`;
    },

    detailPaketSelected() {
      if (!this.formDO.paket) return null;
      return this.paket.find((p) => p.kode === this.formDO.paket) || null;
    },

    totalHargaSelected() {
      if (!this.detailPaketSelected) return 0;
      return this.detailPaketSelected.harga;
    },
  },

  watch: {
    // Watcher 1: reset total saat paket berubah
    "formDO.paket"(newVal) {
      console.log("Paket dipilih:", newVal);
    },

    // Watcher 2: pantau jumlah DO baru
    doList(newList) {
      console.log("Total DO sekarang:", newList.length);
    },
  },

  methods: {
    tambahDO() {
      this.errorDO = "";
      if (
        !this.formDO.nim ||
        !this.formDO.nama ||
        !this.formDO.ekspedisi ||
        !this.formDO.paket ||
        !this.formDO.tanggalKirim
      ) {
        this.errorDO = "Semua field wajib diisi!";
        return;
      }
      if (!/^\d{6,12}$/.test(this.formDO.nim)) {
        this.errorDO = "NIM harus berupa angka 6-12 digit!";
        return;
      }

      const doBaru = {
        nomorDO: this.nomorDOPreview,
        nim: this.formDO.nim,
        nama: this.formDO.nama,
        status: "Diproses",
        ekspedisi: this.formDO.ekspedisi,
        tanggalKirim: this.formDO.tanggalKirim,
        paket: this.formDO.paket,
        total: this.totalHargaSelected,
        perjalanan: [
          {
            waktu: new Date().toLocaleString("id-ID"),
            keterangan: "DO dibuat dan menunggu proses",
          },
        ],
      };

      this.doList.push(doBaru);
      this.formDO = {
        nim: "",
        nama: "",
        ekspedisi: "",
        paket: "",
        tanggalKirim: new Date().toISOString().split("T")[0],
      };
    },

    statusClass(status) {
      if (status === "Terkirim") return "aman";
      if (status === "Dalam Perjalanan") return "menipis";
      return "kosong";
    },
  },
});
