const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

module.exports = (db) => {
  function cekUsername(v_username) {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query =
      "SELECT COUNT(*) AS count FROM s_user_bridge where username='" +
      v_username +
      "'";

    return new Promise(function (resolve, reject) {
      // setTimeout(function () {
      try {
        db.sequelize
          .query(query, { raw: false }, { type: QueryTypes.SELECT })
          .then(function (result) {
            if (result[0].length != 0) {
              var dataInString = jsonToTxt({ data: result[0] })
                .replace("\n", "")
                .trimLeft()
                .trimRight();
              var LastField = dataInString
                .substr(dataInString.length - 5)
                .trimLeft()
                .trimRight();
              if (LastField > 0) {
                resolve(true);
              } else {
                resolve(false);
              }
              // resolve(LastField)
            } else {
              console.log("Empty.Result ===> ", result[0]);
              resolve("ERROR");
            }
          })
          .catch(function (err) {
            console.log("Sequelize Query Error : ", err.message);
            reject("LastField");
          });
      } catch (err) {
        reject(err.message);
      }

      // }, 0);
    }).catch(function (err) {
      console.log("Promise Error : ", err.message);
      reject(err.message);
    });
  }

  function selectPasswordDB(v_username) {
    const { QueryTypes } = require("sequelize");
    const query =
      "SELECT TOP 1 * FROM s_user_bridge where username='" + v_username + "'";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query, { type: QueryTypes.SELECT })
          .then(function (result) {
            resolve(result[0].password);
          })
          .catch(function (err) {
            console.log("Sequelize Query Error : ", err.message);
            reject("LastField");
          });
      } catch (err) {
        reject(err.message);
      }
    }).catch(function (err) {
      console.log("Promise Error : ", err.message);
      reject(err.message);
    });
  }

  function compare_password(v_password_f_user, v_password_f_db) {
    return new Promise(function (resolve, reject) {
      try {
        bcrypt.compare(v_password_f_user, v_password_f_db, (err, result) => {
          if (result) {
            resolve(true);
          } else {
            resolve(false);
          }
        });
      } catch (err) {
        reject(err.message);
      }

      // }, 0);
    }).catch(function (err) {
      console.log("Promise Error : ", err.message);
      reject(err.message);
    });
  }

  return {
    getToken: async (req, res) => {
      let password_enc_db,
        token,
        metadata_code = 200,
        metadata_message = "Ok";

      const username = req.header("x-username");
      const password = req.header("x-password");
      const isUsername = await cekUsername(username);

      isUsername
        ? (password_enc_db = await selectPasswordDB(username))
        : (password_enc_db = null);
      const isPassword = await compare_password(password, password_enc_db);

      if (isPassword) {
        token = jwt.sign({ username }, process.env.SECRET_KEY_JWT, {
          // expiresIn: '1m',
          expiresIn: "24h",
        });
      } else {
        token = null;
        metadata_code = 201;
        metadata_message = "Username atau Password Tidak Sesuai";
      }

      if (token == null) {
        res.json({
          metadata: {
            message: metadata_message,
            code: metadata_code,
          },
        });
      } else {
        res.json({
          response: {
            token,
          },
          metadata: {
            message: metadata_message,
            code: metadata_code,
          },
        });
      }
    },
  }; //EOF Return
};
