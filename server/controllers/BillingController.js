const { QueryTypes } = require("sequelize");

module.exports = (db) => {
  // 🔹 Route 1: Ambil billing saja
  async function getBillingByPeriode(dari, sampai) {
    const query = `
      SELECT *
      FROM t_billing
      WHERE lastUpdate BETWEEN :dari AND :sampai
      ORDER BY lastUpdate DESC
    `;
    return await db.sequelize.query(query, {
      replacements: { dari, sampai },
      type: QueryTypes.SELECT,
    });
  }

  // 🔹 Route 2: Ambil item berdasarkan periode (JOIN)
  async function getBillingItemByPeriode(dari, sampai) {
    const query = `
      SELECT i.*
      FROM t_billing b
      INNER JOIN t_billing_item i ON b.no_reg = i.no_reg
      WHERE b.lastUpdate BETWEEN :dari AND :sampai
      ORDER BY i.no_reg
    `;
    return await db.sequelize.query(query, {
      replacements: { dari, sampai },
      type: QueryTypes.SELECT,
    });
  }

  return {
    // Controller untuk route 1
    getBillingByPeriode: async (req, res) => {
      try {
        const { dari, sampai } = req.params;
        const data = await getBillingByPeriode(dari, sampai);
        res.json({ jumlah_data: data.length, data });
      } catch (err) {
        console.error("Error getBillingByPeriode:", err);
        res.status(500).json({ error: "Terjadi kesalahan server" });
      }
    },

    // Controller untuk route 2
    getBillingItemByPeriode: async (req, res) => {
      try {
        const { dari, sampai } = req.params;
        const item = await getBillingItemByPeriode(dari, sampai);
        res.json({ jumlah_item: item.length, item });
      } catch (err) {
        console.error("Error getBillingItemByPeriode:", err);
        res.status(500).json({ error: "Terjadi kesalahan server" });
      }
    },
  };
};
