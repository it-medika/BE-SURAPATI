// utils/mergeUpsertFactory.js
const { QueryTypes } = require("sequelize");

// --- kecil: normalisasi nilai kosong ---
function sanitizeRows(rows, cols) {
  const clean = (v) => (typeof v === "string" ? v.trim() : v);
  const emptyToNull = (v) => (v === "" || v === "-" ? null : v);
  return rows.map((r) => {
    const out = {};
    for (const c of cols) {
      let v = r[c];
      if (typeof v === "string") v = emptyToNull(clean(v));
      out[c] = v === undefined ? null : v;
    }
    return out;
  });
}

// --- bangun MERGE dengan kunci komposit fleksibel (AND pada key yang ada) ---
function buildMergeSQL(table, cols, updateable, keyFields, batch) {
  const rowPh = `(${cols.map(() => `?`).join(",")})`;
  const valuesClause = batch.map(() => rowPh).join(", ");

  const replacements = [];
  for (const r of batch) for (const c of cols) replacements.push(r[c] ?? null);

  // quote identifier pakai bracket biar aman dari reserved words
  const qi = (name) => `[${String(name).replace(/\]/g, "]]")}]`;

  const qTable = qi(table);
  const qCols = cols.map(qi);
  const srcCols = qCols.join(", ");
  const setList = updateable.map((c) => `t.${qi(c)} = src.${qi(c)}`).join(", ");

  // minimal ada 1 key disuplai
  const anyKeySupplied = `(${keyFields
    .map((k) => `src.${qi(k)} IS NOT NULL`)
    .join(" OR ")})`;
  // semua key yang disuplai harus match (key yang NULL diabaikan)
  const allSuppliedMatch = keyFields
    .map((k) => `(src.${qi(k)} IS NULL OR t.${qi(k)} = src.${qi(k)})`)
    .join(" AND ");

  const sql = `
MERGE INTO ${qTable} WITH (HOLDLOCK) AS t
USING (VALUES ${valuesClause}) AS src (${srcCols})
ON (
  ${anyKeySupplied}
  AND
  ${allSuppliedMatch}
)
WHEN MATCHED THEN
  UPDATE SET ${setList}
WHEN NOT MATCHED BY TARGET THEN
  INSERT (${srcCols})
  VALUES (${cols.map((c) => `src.${qi(c)}`).join(", ")})
OUTPUT $action AS action;
`;
  return { sql, replacements };
}

// --- factory handler: bikin controller add* generik ---
function makeBulkMergeUpsertHandler(
  db,
  { table, cols, keys, updateable, labelForMessage = "Data", formatResponse }
) {
  const UPDATEABLE = updateable ?? cols.filter((c) => c !== "id");

  return async function addHandler(req, res) {
    try {
      const rows = Array.isArray(req.body) ? req.body : [req.body];
      if (!rows.length) {
        return res
          .status(400)
          .json({ message: "Body kosong. Kirim array data." });
      }

      // validasi minimal: harus ada setidaknya 1 key terisi di tiap baris
      const bad = rows.filter((r) =>
        keys.every((k) => r[k] == null || r[k] === "" || r[k] === "-")
      );
      if (bad.length) {
        return res.status(400).json({
          message: `Beberapa record tidak memiliki minimal satu key (${keys.join(
            ", "
          )}).`,
          invalidCount: bad.length,
        });
      }

      const cleaned = sanitizeRows(rows, cols);

      // MSSQL limit 2100 param → hitung batch aman
      const maxParams = 2000;
      const paramsPerRow = cols.length;
      let batchSize = Math.max(1, Math.floor(maxParams / paramsPerRow));
      batchSize = Math.min(batchSize, 100); // ceiling agar query tetap ringan

      let inserted = 0,
        updated = 0;

      for (let i = 0; i < cleaned.length; i += batchSize) {
        const batch = cleaned.slice(i, i + batchSize);
        const { sql, replacements } = buildMergeSQL(
          table,
          cols,
          UPDATEABLE,
          keys,
          batch
        );

        const out = await db.sequelize.transaction(async (t) => {
          return db.sequelize.query(sql, {
            replacements,
            type: QueryTypes.SELECT, // ambil OUTPUT $action rows
            transaction: t,
          });
        });

        const rowsOut = Array.isArray(out) ? out : [out];
        for (const r of rowsOut) {
          if (!r || !r.action) continue;
          if (r.action === "INSERT") inserted++;
          else if (r.action === "UPDATE") updated++;
        }
      }

      const payload = formatResponse
        ? formatResponse({ inserted, updated, batchSize })
        : {
            message: `Migrasi ${labelForMessage} Selesai`,
            insert: inserted,
            update: updated,
          };

      return res.json(payload);
    } catch (err) {
      console.error(`MERGE ${table} error:`, err);
      return res.status(500).json({
        message: `Terjadi kesalahan saat migrasi ${labelForMessage}`,
        error: err.message,
      });
    }
  };
}

module.exports = {
  makeBulkMergeUpsertHandler,
};
