const { QueryTypes } = require("sequelize");

module.exports = (db) => {
  async function searchPasienByKtp(noka) {
    // pastikan hanya digit, spasi, atau huruf yang diizinkan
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
    // Sanitasi input: hanya huruf, angka, spasi
    const safeNama = nama_pasien.replace(/[^0-9A-Za-z\s]/g, "");

    const sql = `
    SELECT TOP 10 *
    FROM dbo.m_pasien
    WHERE nama_pasien LIKE '%${safeNama}%'
    ORDER BY nama_pasien
  `;

    return db.sequelize.query(sql, { type: QueryTypes.SELECT });
  }

  async function cekPasienDuplicate(ktp) {
    try {
      const query = `
      SELECT COUNT(*) AS count
      FROM m_pasien
      WHERE no_ktp = :ktp
    `;

      const [result] = await db.sequelize.query(query, {
        replacements: { ktp: ktp }, // mencegah SQL Injection
        type: QueryTypes.SELECT,
      });

      return result.count > 0; // langsung kembalikan true/false
    } catch (err) {
      console.error("cekPasienDuplicate Error:", err.message);
      throw err;
    }
  }
  async function getPasienByPeriode(dari, sampai) {
    try {
      const query = `
      SELECT *
      FROM m_pasien 
      WHERE lastUpdate BETWEEN :dari AND :sampai
      ORDER BY lastUpdate DESC
    `;

      const results = await db.sequelize.query(query, {
        replacements: { dari, sampai },
        type: QueryTypes.SELECT,
      });

      return results;
    } catch (err) {
      console.error("getPasienByPeriode Error:", err.message);
      throw err;
    }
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
    pasienBaru: async (req, res) => {
      const {
        nomorkartu,
        nik,
        nomorkk,
        nama,
        jeniskelamin,
        tanggallahir,
        nohp,
        alamat,
        kodeprop,
        namaprop,
        kodedati2,
        namadati2,
        kodekec,
        namakec,
        kodekel,
        namakel,
        rw,
        rt,
      } = req.body;

      const isPasienDuplicate = await cekPasienDuplicate(nik);
      if (isPasienDuplicate) {
        return res.json({
          metadata: {
            message: "NIK Pasien Sudah Terdaftar",
            code: 201,
          },
        });
      }

      console.log(isPasienDuplicate);
      console.log("ok");

      // const { new_id, new_kode_pasien } = await getKodePasien();

      // const isSave = await savePasien(
      //   new_id,
      //   new_kode_pasien,
      //   nomorkartu,
      //   nik,
      //   nomorkk,
      //   nama,
      //   jeniskelamin,
      //   tanggallahir,
      //   nohp,
      //   alamat,
      //   kodeprop,
      //   namaprop,
      //   kodedati2,
      //   namadati2,
      //   kodekec,
      //   namakec,
      //   kodekel,
      //   namakel,
      //   rw,
      //   rt
      // );

      // if (isSave) {
      //   res.json({
      //     response: {
      //       norm: new_kode_pasien,
      //     },
      //     metadata: {
      //       message: "Harap datang ke admisi untuk melengkapi data rekam medis",
      //       code: 200,
      //     },
      //   });
      // } else {
      //   res.json({
      //     metadata: {
      //       message: "Terjadi Kesalahan",
      //       code: 201,
      //     },
      //   });
      // }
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
  };
};
