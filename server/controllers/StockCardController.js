const { QueryTypes } = require("sequelize");

module.exports = (db) => {
  async function getStockCardByPeriode(dari, sampai) {
    try {
      const query = `
      SELECT *
      FROM t_stock_card
      WHERE lastUpdate BETWEEN :dari AND :sampai
      ORDER BY lastUpdate DESC
    `;

      const results = await db.sequelize.query(query, {
        replacements: { dari, sampai },
        type: QueryTypes.SELECT,
      });

      return results;
    } catch (err) {
      console.error("getStockCardByPeriode Error:", err.message);
      throw err;
    }
  }

  return {
    getStockCardByPeriode: async (req, res) => {
      try {
        const { dari, sampai } = req.params;
        const data = await getStockCardByPeriode(dari, sampai);
        res.json({ jumlah_data: data.length, data });
      } catch (err) {
        console.error("Error getStockCardByPeriode:", err);
        res.status(500).json({ error: "Terjadi kesalahan server" });
      }
    },
  };
};
