var app = new Vue({
  el: "#app",
  data: {
    upbjjList: ["Jakarta", "Surabaya", "Makassar", "Padang", "Denpasar"],
    kategoriList: ["MK Wajib", "MK Pilihan", "Praktikum", "Problem-Based"],
    stok: [
      {
        kode: "EKMA4116",
        judul: "Pengantar Manajemen",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A3",
        harga: 65000,
        qty: 28,
        safety: 20,
        catatanHTML: "Edisi 2024, cetak ulang",
      },
      {
        kode: "EKMA4115",
        judul: "Pengantar Akuntansi",
        kategori: "MK Wajib",
        upbjj: "Jakarta",
        lokasiRak: "R1-A4",
        harga: 60000,
        qty: 7,
        safety: 15,
        catatanHTML: "Cover baru",
      },
      {
        kode: "BIOL4201",
        judul: "Biologi Umum (Praktikum)",
        kategori: "Praktikum",
        upbjj: "Surabaya",
        lokasiRak: "R3-B2",
        harga: 80000,
        qty: 12,
        safety: 10,
        catatanHTML: "Butuh pendingin untuk kit basah",
      },
      {
        kode: "FISIP4001",
        judul: "Dasar-Dasar Sosiologi",
        kategori: "MK Pilihan",
        upbjj: "Makassar",
        lokasiRak: "R2-C1",
        harga: 55000,
        qty: 2,
        safety: 8,
        catatanHTML: "Stok menipis, prioritaskan reorder",
      },
      {
        kode: "ADPU4330",
        judul: "Perkembangan Administrasi",
        kategori: "MK Pilihan",
        upbjj: "Padang",
        lokasiRak: "R4-D1",
        harga: 70000,
        qty: 0,
        safety: 5,
        catatanHTML: "Stok habis",
      },
    ],
    filterUpbjj: "",
    filterKategori: "",
    filterReorder: false,
    sortBy: "",
    editIndex: null,
    editData: {},
    showTambahForm: false,
    formBaru: {
      kode: "",
      judul: "",
      kategori: "",
      upbjj: "",
      lokasiRak: "",
      harga: 0,
      qty: 0,
      safety: 0,
      catatanHTML: "",
    },
    errorTambah: "",
  },

  computed: {
    filteredStok() {
      let result = this.stok.slice();

      if (this.filterUpbjj) {
        result = result.filter((item) => item.upbjj === this.filterUpbjj);
      }
      if (this.filterUpbjj && this.filterKategori) {
        result = result.filter((item) => item.kategori === this.filterKategori);
      }
      if (this.filterReorder) {
        result = result.filter(
          (item) => item.qty < item.safety || item.qty === 0,
        );
      }
      if (this.sortBy === "judul") {
        result.sort((a, b) => a.judul.localeCompare(b.judul));
      } else if (this.sortBy === "qty") {
        result.sort((a, b) => a.qty - b.qty);
      } else if (this.sortBy === "harga") {
        result.sort((a, b) => a.harga - b.harga);
      }

      return result;
    },

    reorderList() {
      return this.stok.filter(
        (item) => item.qty < item.safety || item.qty === 0,
      );
    },
  },

  watch: {
    filterUpbjj(newVal) {
      this.filterKategori = "";
      if (newVal) {
        console.log("Filter UT-Daerah berubah ke:", newVal);
      }
    },

    stok: {
      deep: true,
      handler(newStok) {
        const kritis = newStok.filter((item) => item.qty === 0);
        if (kritis.length > 0) {
          console.warn(
            "⚠️ Ada",
            kritis.length,
            "bahan ajar dengan stok KOSONG!",
          );
        }
      },
    },
  },

  methods: {
    resetFilter() {
      this.filterUpbjj = "";
      this.filterKategori = "";
      this.filterReorder = false;
      this.sortBy = "";
    },

    mulaiEdit(item) {
      this.editIndex = item.kode;
      this.editData = { ...item };
    },

    simpanEdit(kode) {
      const idx = this.stok.findIndex((s) => s.kode === kode);
      if (idx !== -1) {
        this.stok.splice(idx, 1, { ...this.editData });
      }
      this.editIndex = null;
      this.editData = {};
    },

    batalEdit() {
      this.editIndex = null;
      this.editData = {};
    },

    tambahStok() {
      this.errorTambah = "";
      if (
        !this.formBaru.kode ||
        !this.formBaru.judul ||
        !this.formBaru.kategori ||
        !this.formBaru.upbjj ||
        !this.formBaru.lokasiRak
      ) {
        this.errorTambah = "Semua field bertanda * wajib diisi!";
        return;
      }
      if (this.stok.find((s) => s.kode === this.formBaru.kode)) {
        this.errorTambah = "Kode MK sudah ada!";
        return;
      }
      if (
        this.formBaru.harga < 0 ||
        this.formBaru.qty < 0 ||
        this.formBaru.safety < 0
      ) {
        this.errorTambah = "Harga, stok, dan safety tidak boleh negatif!";
        return;
      }
      this.stok.push({ ...this.formBaru });
      this.formBaru = {
        kode: "",
        judul: "",
        kategori: "",
        upbjj: "",
        lokasiRak: "",
        harga: 0,
        qty: 0,
        safety: 0,
        catatanHTML: "",
      };
      this.showTambahForm = false;
    },
  },
});
