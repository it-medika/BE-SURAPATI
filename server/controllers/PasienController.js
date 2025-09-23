// controllers/PasienController.js
const { QueryTypes } = require("sequelize");
const { makeBulkMergeUpsertHandler } = require("../utils/mergeUpsertFactory");

module.exports = (db) => {
  // ---- SEARCH (parameterized) ----
  async function searchPasienByKtp(noka) {
    const safeNoka = String(noka || "").replace(/[^0-9A-Za-z]/g, "");
    const sql = `
      SELECT TOP 10 *
      FROM dbo.m_pasien
      WHERE no_ktp = :noka
      ORDER BY no_ktp
    `;
    return db.sequelize.query(sql, {
      type: QueryTypes.SELECT,
      replacements: { noka: safeNoka },
    });
  }

  async function searchPasienByName(nama_pasien) {
    const safeNama = String(nama_pasien || "").replace(/[^0-9A-Za-z\s]/g, "");
    const sql = `
      SELECT TOP 10 *
      FROM dbo.m_pasien
      WHERE nama_pasien LIKE '%' + :nama + '%'
      ORDER BY nama_pasien
    `;
    return db.sequelize.query(sql, {
      type: QueryTypes.SELECT,
      replacements: { nama: safeNama },
    });
  }

  async function getPasienByPeriode(dari, sampai) {
    const query = `
      SELECT *
      FROM m_pasien 
      WHERE lastUpdate BETWEEN :dari AND :sampai
      ORDER BY lastUpdate DESC
    `;
    return db.sequelize.query(query, {
      replacements: { dari, sampai },
      type: QueryTypes.SELECT,
    });
  }

  // ---- BULK UPSERT (pakai util) ----
  const COLS = [
    "id",
    "branch",
    "klinik_id",
    "no_ff",
    "kode_kontraktor",
    "kode_kontraktor1",
    "kode_anggota",
    "kode_anggota1",
    "kode_kartu",
    "kode_pasien",
    "no_ktp",
    "no_kk",
    "no_sim",
    "no_pasport",
    "nama_pasien",
    "nama_panggilan",
    "tempat_lahir",
    "tgl_lahir",
    "jenis_kelamin",
    "gol_darah",
    "nama_ibu",
    "nama_ayah",
    "suku_adat",
    "bahasa",
    "agama",
    "status_kawin",
    "warga_negara",
    "status_tmptTgal",
    "alamat",
    "rt",
    "rw",
    "kelurahan",
    "kecamatan",
    "kodepos",
    "kab_kota",
    "provinsi",
    "telepon",
    "no_hp1",
    "no_hp2",
    "email",
    "pendidikan",
    "pekerjaan",
    "nama_pers",
    "alamat_pers",
    "telepon_pers",
    "tgl_daftar",
    "kode_pasien_lama",
    "hmbtn_bljr",
    "keb_ibadah",
    "keb_rohani",
    "keyakinan_smbh",
    "thdp_tndkMedis",
    "keb_berobat",
    "psikologis",
    "lain2",
    "isPxNapza",
    "isPxKp",
    "isPxKu",
    "isPxJKN",
    "jml_kunjungan",
    "lastVisit",
    "tovPx",
    "kode_rak",
    "active",
    "status_asr",
    "status_asr1",
    "status",
    "ket",
    "isAdmin",
    "idSimgosKp1",
    "idSimgosKu1",
    "idSimgosKu2",
    "idSimgosLab",
    "lastUpdate",
    "updateBy",
  ];
  const KEYS = ["id", "kode_pasien"]; // match pakai id & kode_pasien (AND jika keduanya ada)

  // format response sesuai permintaanmu
  const addPasien = makeBulkMergeUpsertHandler(db, {
    table: "m_pasien",
    cols: COLS,
    keys: KEYS,
    labelForMessage: "Data Pasien",
    formatResponse: ({ inserted, updated }) => ({
      message: "Migrasi Data Pasien Selesai",
      pasien_baru: inserted,
      pasien_lama: updated,
    }),
  });

  return {
    getPasienByKTP: async (req, res) => {
      const { noka } = req.params;
      const data = await searchPasienByKtp(noka);
      res.json({ jumlah_data: data.length, data });
    },
    getPasienByName: async (req, res) => {
      try {
        const { nama_pasien } = req.params;
        const data = await searchPasienByName(nama_pasien);
        res.json({ jumlah_data: data.length, data });
      } catch (err) {
        console.error("Error getPasienByName:", err);
        res.status(500).json({ error: "Terjadi kesalahan server" });
      }
    },
    getPasienByPeriode: async (req, res) => {
      try {
        const { dari, sampai } = req.params;
        const data = await getPasienByPeriode(dari, sampai);
        res.json({ jumlah_data: data.length, data });
      } catch (err) {
        console.error("Error getPasienByPeriode:", err);
        res.status(500).json({ error: "Terjadi kesalahan server" });
      }
    },
    addPasien,
  };
};
