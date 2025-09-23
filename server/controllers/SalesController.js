const { QueryTypes } = require("sequelize");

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

  return {
    // Controller untuk route 1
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

    // Controller untuk route 2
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
  };
};
