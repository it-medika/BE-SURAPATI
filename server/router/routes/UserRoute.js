"use strict";

module.exports = (app, db) => {
  var router = require("express").Router();
  var controller = require("../../controllers/UserController")(db);
  const auth = require("../../middleware/auth");

  //   router.route(auth.isAuth, "/users").get(controller.list);

  router.route("/users").get(controller.list);
  router.route("/user").post(controller.create);
  router.route("/user-login").post(controller.login);
  router.route("/user-like-name").post(controller.getLikeName);

  router.route("/user/:kode_user").get(controller.getByKode);
  router.route("/user/:kode_user").put(controller.update);
  router.route("/user/:kode_user").delete(controller.delete);

  app.use(router);
};
