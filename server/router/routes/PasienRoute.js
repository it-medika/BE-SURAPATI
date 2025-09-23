"use strict";

module.exports = (app, db) => {
  const router = require("express").Router();
  const controller = require("../../controllers/PasienController")(db);

  router.get("/getPasienByKTP/:noka", controller.getPasienByKTP);
  router.get("/getPasienByName/:nama_pasien", controller.getPasienByName);
  // router.post("/pasienBaru", controller.pasienBaru);

  router.get(
    "/getPasienByPeriode/:dari/:sampai",
    controller.getPasienByPeriode
  );

  router.post("/addPasien", controller.addPasien);

  app.use("/pasien", router);
};
