"use strict";

module.exports = (app, db) => {
  const router = require("express").Router();
  const controller = require("../../controllers/SalesController")(db);

  router.get("/getSalesByPeriode/:dari/:sampai", controller.getSalesByPeriode);
  router.get(
    "/getSalesItemByPeriode/:dari/:sampai",
    controller.getSalesItemByPeriode
  );

  app.use("/sales", router);
};
