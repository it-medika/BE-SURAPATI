"use strict";

const routes = [
  // antrol
  require("./routes/PasienRoute"),
  require("./routes/StockCardRoute"),
  require("./routes/SalesRoute"),
];

module.exports = function router(app, db) {
  return routes.forEach((route) => {
    route(app, db);
  });
};
