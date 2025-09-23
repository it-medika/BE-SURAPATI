const { QueryTypes } = require("sequelize");
const { makeBulkMergeUpsertHandler } = require("../utils/mergeUpsertFactory");

module.exports = (db) => {
  // 🔹 Route 1: Ambil sales saja
  async function getSalesByPeriode(dari, sampai) {
    const query = `
      SELECT *
      FROM t_sales
      WHERE tgl_faktur BETWEEN :dari AND :sampai
      ORDER BY tgl_faktur DESC
    `;
    return await db.sequelize.query(query, {
      replacements: { dari, sampai },
      type: QueryTypes.SELECT,
    });
  }

  // 🔹 Route 2: Ambil item berdasarkan periode (JOIN)
  async function getSalesItemByPeriode(dari, sampai) {
    const query = `
      SELECT i.*
      FROM t_sales b
      INNER JOIN t_sales_item i ON b.no_faktur = i.no_faktur
      WHERE b.tgl_faktur BETWEEN :dari AND :sampai
      ORDER BY i.no_faktur
    `;
    return await db.sequelize.query(query, {
      replacements: { dari, sampai },
      type: QueryTypes.SELECT,
    });
  }

  // =======================
  // 🔹 BULK UPSERT: SALES
  // =======================
  // TODO: sesuaikan kolom-kolom di bawah agar sama persis dengan tabel t_sales
  const COLS_SALES = [
    "id",
    "company",
    "branch",
    "deptGroupId",
    "deptId",
    "warehouseId",
    "year",
    "month",
    "jenis_jual",
    "isOnline",
    "mpId",
    "no_reg",
    "no_antrian",
    "no_faktur",
    "tgl_faktur",
    "kode_kontraktor",
    "nama_kontraktor",
    "wilayah_kontraktor",
    "ppk",
    "rs_asal",
    "no_kupon",
    "kode_anggota",
    "nama_anggota",
    "diagnosa",
    "kode_kartu",
    "kode_pasien",
    "nama_pasien",
    "umur",
    "alamat_pasien",
    "telepon",
    "customerPIC",
    "kode_klinik",
    "kode_dokter",
    "nama_dokter",
    "no_resep",
    "jenis_bayar",
    "asrPayMethode",
    "edcId",
    "jenis_kartu",
    "no_kartu",
    "nama_pemilik",
    "total_cost_price",
    "total_basic_sale",
    "sub_total_obat",
    "diskon_obat_persen",
    "diskon_obat_jml",
    "total_after_diskon_obat",
    "total_obat",
    "jml_tuslag",
    "total_obat_tuslag",
    "jasa_dokter",
    "jasa_tindakan",
    "jasa_wt",
    "jasa_obs_dokter",
    "jasa_obs_perawat",
    "jasa_ekg",
    "jasa_nebu",
    "jasa_alat",
    "jasa_ruangan",
    "sub_total_jasa",
    "diskon_jasa_persen",
    "diskon_jasa_jml",
    "total_after_diskon_jasa",
    "total_jasa",
    "adm",
    "grand_total",
    "jml_dibulatkan",
    "selisih_pembulatan",
    "bayar",
    "kembali",
    "piutang",
    "jml_r",
    "jml_poin",
    "has_group",
    "nama_kasir",
    "shift",
    "keterangan",
    "acc_debet",
    "acc_debet_lbhFlafon",
    "acc_credit",
    "acc_credit_tuslag",
    "acc_credit_lbhFlafon",
    "acc_credit_tax",
    "acc_debet_stock",
    "acc_credit_stock",
    "rcio_bpjs",
    "serviceStatus",
    "isCall",
    "isPaid",
    "done",
    "post",
    "gjId",
    "trafic",
    "updateBy",
    "lastUpdate",
    "lastTime",
    "lastTimeCall",
    "elapsedTime",
    "taskId5",
    "taskId6",
    "taskId7",
  ];

  const KEYS_SALES = ["id", "no_faktur"];

  const addSales = makeBulkMergeUpsertHandler(db, {
    table: "t_sales",
    cols: COLS_SALES,
    keys: KEYS_SALES,
    // kolom yang di-update: semua kecuali kunci
    updateable: COLS_SALES.filter((c) => !KEYS_SALES.includes(c)),
    labelForMessage: "Data Sales",
  });

  // ===========================
  // 🔹 BULK UPSERT: SALES ITEM
  // ===========================
  // TODO: sesuaikan kolom-kolom di bawah agar sama persis dengan tabel t_sales_item
  const COLS_SALES_ITEM = [
    "id",
    "no_faktur",
    "tgl_faktur",
    "groupId",
    "productId",
    "productName",
    "qty",
    "unit",
    "costPrice",
    "basicSalePrice",
    "salePrice",
    "brutto",
    "discPercent",
    "discTotal",
    "tuslag",
    "netto",
    "etiket",
    "has_group",
    "addProfit",
    "topMargin",
    "stock",
    "LockStockMode",
    "isNonInv",
  ];

  // Kunci unik komposit untuk t_sales_item: id & no_faktur & productId
  const KEYS_SALES_ITEM = ["id", "no_faktur", "productId"];

  const addSalesItem = makeBulkMergeUpsertHandler(db, {
    table: "t_sales_item",
    cols: COLS_SALES_ITEM,
    keys: KEYS_SALES_ITEM,
    labelForMessage: "Data Sales Item",
  });

  return {
    // existing
    getSalesByPeriode: async (req, res) => {
      try {
        const { dari, sampai } = req.params;
        const data = await getSalesByPeriode(dari, sampai);
        res.json({ jumlah_data: data.length, data });
      } catch (err) {
        console.error("Error getSalesByPeriode:", err);
        res.status(500).json({ error: "Terjadi kesalahan server" });
      }
    },

    // existing
    getSalesItemByPeriode: async (req, res) => {
      try {
        const { dari, sampai } = req.params;
        const item = await getSalesItemByPeriode(dari, sampai);
        res.json({ jumlah_item: item.length, item });
      } catch (err) {
        console.error("Error getSalesItemByPeriode:", err);
        res.status(500).json({ error: "Terjadi kesalahan server" });
      }
    },

    // new
    addSales,
    addSalesItem,
  };
};
