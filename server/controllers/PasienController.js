const { QueryTypes } = require("sequelize");

module.exports = (db) => {
  async function searchPasienByKtp(noka) {
    const safeNoka = noka.replace(/[^0-9A-Za-z]/g, "");
    const sql = `
      SELECT TOP 10 *
      FROM dbo.m_pasien
      WHERE no_ktp = '${safeNoka}'
      ORDER BY no_ktp
    `;
    return db.sequelize.query(sql, { type: QueryTypes.SELECT });
  }

  async function searchPasienByName(nama_pasien) {
    const safeNama = nama_pasien.replace(/[^0-9A-Za-z\s]/g, "");
    const sql = `
      SELECT TOP 10 *
      FROM dbo.m_pasien
      WHERE nama_pasien LIKE '%${safeNama}%'
      ORDER BY nama_pasien
    `;
    return db.sequelize.query(sql, { type: QueryTypes.SELECT });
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

  function createMergePasien(tableName, COLS, UPDATEABLE, rows) {
    const rowPlaceholders = `(${COLS.map(() => `?`).join(",")})`;
    const valuesClause = rows.map(() => rowPlaceholders).join(", ");
    const replacements = [];
    for (const r of rows) {
      for (const c of COLS) replacements.push(r[c] === undefined ? null : r[c]);
    }

    const srcCols = COLS.join(", ");
    const setList = UPDATEABLE.map((c) => `t.${c} = src.${c}`).join(", ");

    // Jika keduanya ada -> AND, jika salah satu kosong -> fallback
    const sql = `
      MERGE INTO ${tableName} AS t
      USING (
        VALUES ${valuesClause}
      ) AS src (${srcCols})
      ON (
        (src.id IS NOT NULL AND src.kode_pasien IS NOT NULL AND t.id = src.id AND t.kode_pasien = src.kode_pasien)
        OR
        ((src.id IS NULL OR src.id = 0) AND src.kode_pasien IS NOT NULL AND t.kode_pasien = src.kode_pasien)
        OR
        (src.kode_pasien IS NULL AND src.id IS NOT NULL AND t.id = src.id)
      )
      WHEN MATCHED THEN
        UPDATE SET ${setList}
      WHEN NOT MATCHED BY TARGET THEN
        INSERT (${srcCols})
        VALUES (${COLS.map((c) => `src.${c}`).join(", ")})
      OUTPUT $action AS action;  -- ambil INSERT/UPDATE
    `;
    return { sql, replacements };
  }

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

    // === controller: addPasien (hitung pasien_baru/pasien_lama dan ubah pesan) ===
    addPasien: async (req, res) => {
      try {
        const rows = Array.isArray(req.body) ? req.body : [req.body];
        if (!rows.length) {
          return res
            .status(400)
            .json({ message: "Body kosong. Kirim array pasien." });
        }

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
        const UPDATEABLE = COLS.filter((c) => c !== "id");

        // batasi batch berdasar limit 2100 parameter MSSQL
        const maxParams = 2000;
        const paramsPerRow = COLS.length;
        let batchSize = Math.max(1, Math.floor(maxParams / paramsPerRow));
        batchSize = Math.min(batchSize, 50);

        let inserted = 0;
        let updated = 0;

        for (let i = 0; i < rows.length; i += batchSize) {
          const batch = rows.slice(i, i + batchSize);
          const { sql, replacements } = createMergePasien(
            "m_pasien",
            COLS,
            UPDATEABLE,
            batch
          );

          // pakai SELECT agar baris OUTPUT $action terbaca
          const out = await db.sequelize.transaction(async (t) => {
            return db.sequelize.query(sql, {
              replacements,
              type: QueryTypes.SELECT,
              transaction: t,
            });
          });

          const results = Array.isArray(out) ? out : [out];
          for (const r of results) {
            if (!r || !r.action) continue;
            if (r.action === "INSERT") inserted++;
            else if (r.action === "UPDATE") updated++;
          }
        }

        return res.json({
          message: "Migrasi Data Pasien Selesai",
          pasien_baru: inserted,
          pasien_lama: updated,
        });
      } catch (err) {
        console.error("addPasien MERGE error:", err);
        return res.status(500).json({
          message: "Terjadi kesalahan saat migrasi pasien",
          error: err.message,
        });
      }
    },
  };
};
