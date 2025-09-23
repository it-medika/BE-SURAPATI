const { QueryTypes } = require("sequelize");
const { makeBulkMergeUpsertHandler } = require("../utils/mergeUpsertFactory");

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

  const COLS_STOCK_CARD = [
    "id",
    "deptGroupId",
    "branch",
    "month",
    "year",
    "itemId",
    "invType",
    "docId",
    "docDate",
    "supplierId",
    "fakturId",
    "deptId",
    "warehouseId",
    "inOut",
    "sQty",
    "sPrice",
    "sValue",
    "iQty",
    "iPrice",
    "iValue",
    "oQty",
    "oPrice",
    "oValue",
    "qty",
    "saldo",
    "status",
    "batchNo",
    "expireDate",
    "remark",
    "updateBy",
    "lastUpdate",
  ];

  const KEYS_STOCK_CARD = ["id", "itemId", "docId"];

  const addStockCard = makeBulkMergeUpsertHandler(db, {
    table: "t_stock_card",
    cols: COLS_STOCK_CARD,
    keys: KEYS_STOCK_CARD,
    // update semua kolom kecuali kunci
    updateable: COLS_STOCK_CARD.filter((c) => !KEYS_STOCK_CARD.includes(c)),
    labelForMessage: "Data Stock Card",
  });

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
    addStockCard,
  };
};
