"use strict";

module.exports = (app, db) => {
  var router = require("express").Router();
  var controller = require("../../controllers/AuthController")(db);
  // const auth = require('../../middleware/auth')

  router.route("/getToken").get(controller.getToken);

  // router.route('/signIn')
  //     .post(controller.signIn);

  // router.route('/signUp')
  //     .post(controller.signUp);

  // router.route('/users').get(controller.list);

  // router.route('/user/:id')
  //     .get(controller.get_user)
  //     .put(controller.update)
  //     .delete(controller.delete);

  app.use(router);
};
