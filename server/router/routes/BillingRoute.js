"use strict";

module.exports = (app, db) => {
  const router = require("express").Router();
  const controller = require("../../controllers/BillingController")(db);

  router.get(
    "/getBillingByPeriode/:dari/:sampai",
    controller.getBillingByPeriode
  );
  router.get(
    "/getBillingItemByPeriode/:dari/:sampai",
    controller.getBillingItemByPeriode
  );

  app.use("/billing", router);
};
