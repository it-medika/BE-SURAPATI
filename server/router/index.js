"use strict";

const routes = [
  // antrol
  require("./routes/AuthRoute"),
  require("./routes/UserRoute"),
  require("./routes/PasienRoute"),
  require("./routes/StockCardRoute"),
  require("./routes/BillingRoute"),
];

module.exports = function router(app, db) {
  return routes.forEach((route) => {
    route(app, db);
  });
};
