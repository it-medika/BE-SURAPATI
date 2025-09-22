"use strict";

module.exports = (app, db) => {
  const router = require("express").Router();
  const controller = require("../../controllers/StockCardController")(db);

  router.get(
    "/getStockCardByPeriode/:dari/:sampai",
    controller.getStockCardByPeriode
  );

  app.use("/stockcard", router);
};
