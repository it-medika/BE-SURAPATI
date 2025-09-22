const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const Sequelize = require("sequelize");
const { QueryTypes } = require("sequelize");

module.exports = (db) => {
  // ================================================================================
  // list
  // ================================================================================

  function selectAllUser() {
    const { QueryTypes } = require("sequelize");
    const query = "SELECT * FROM m_user";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query, { type: QueryTypes.SELECT })
          .then(function (result) {
            resolve(result);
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

  function cekSelectAllUser() {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query = "SELECT COUNT(*) AS count FROM m_user";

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
              resolve(LastField);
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

  // ================================================================================
  // getByKode
  // ================================================================================

  function selectbyLogin(v_username, v_password) {
    const { QueryTypes } = require("sequelize");
    const query =
      "SELECT TOP 1 * FROM m_user where active=1 and username='" +
      v_username +
      "' and password='" +
      v_password +
      "'";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query, { type: QueryTypes.SELECT })
          .then(function (result) {
            resolve(result[0]);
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

  function cekSelectbyLogin(v_username, v_password) {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query =
      "SELECT COUNT(*) AS count FROM m_user where active=1 and username='" +
      v_username +
      "' and password='" +
      v_password +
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
              resolve(LastField);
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

  // ================================================================================
  // getByKode
  // ================================================================================

  function selectbyKode(v_userId) {
    const { QueryTypes } = require("sequelize");
    const query =
      "SELECT TOP 1 * FROM m_user where active=1 and userId='" + v_userId + "'";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query, { type: QueryTypes.SELECT })
          .then(function (result) {
            resolve(result[0]);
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

  function cekSelectbyKode(v_userId) {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query =
      "SELECT COUNT(*) AS count FROM m_user where active=1 and userId='" +
      v_userId +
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
              resolve(LastField);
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

  // ================================================================================
  // getLikeName
  // ================================================================================

  function selectLikeName(v_username) {
    const { QueryTypes } = require("sequelize");
    const query =
      "SELECT TOP 100 * FROM m_user where active=1 and username LIKE '%" +
      v_username +
      "%' ";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query, { type: QueryTypes.SELECT })
          .then(function (result) {
            resolve(result);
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

  function cekSelectLikeName(v_username) {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query =
      "SELECT COUNT(*) AS count FROM m_user where active=1 and username LIKE '%" +
      v_username +
      "%' ";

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
              resolve(LastField);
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

  // ================================================================================
  // create
  // ================================================================================

  function newId() {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query = "SELECT TOP 1 id FROM m_user order by id desc";
    let id;

    return new Promise(function (resolve, reject) {
      // setTimeout(function () {
      try {
        db.sequelize
          .query(query, { type: QueryTypes.SELECT })
          .then(function (result) {
            if (result.length != 0) {
              id = parseInt(result[0].id) + 1;
              resolve(id);
            } else {
              id = 1;
              resolve(id);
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

  function newKode(v_id) {
    let lengId, u, kode;
    const id = v_id;
    const awal = "UR";

    return new Promise(function (resolve, reject) {
      try {
        lengId = id.toString().length;
        if (lengId == 1) {
          u = awal + "00000";
        } else if (lengId == 2) {
          u = awal + "0000";
        } else if (lengId == 3) {
          u = awal + "000";
        } else if (lengId == 4) {
          u = awal + "00";
        } else if (lengId == 5) {
          u = awal + "0";
        } else {
          u = awal + "";
        }
        kode = u + id;
        resolve(kode);
      } catch (err) {
        reject(err.message);
      }

      // }, 0);
    }).catch(function (err) {
      console.log("Promise Error : ", err.message);
      reject(err.message);
    });
  }

  function cekKode(v_userId) {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query = "SELECT COUNT(*) AS count FROM m_user where userId= :vkode";

    return new Promise(function (resolve, reject) {
      // setTimeout(function () {
      try {
        db.sequelize
          .query(
            query,
            { replacements: { vkode: v_userId } },
            { raw: false },
            { type: QueryTypes.SELECT }
          )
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
              resolve(LastField);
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

  function cekNama(v_username) {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query = "SELECT COUNT(*) AS count FROM m_user where username= :vkode";

    return new Promise(function (resolve, reject) {
      // setTimeout(function () {
      try {
        db.sequelize
          .query(
            query,
            { replacements: { vkode: v_username } },
            { raw: false },
            { type: QueryTypes.SELECT }
          )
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
              resolve(LastField);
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

  function saveUser(
    v_id,
    v_userId,
    v_username,
    v_password,
    v_namaLengkap,
    v_jenisUser,
    v_isUpdate,
    v_isDelete,
    v_last_update,
    v_user_update,
    v_active
  ) {
    const { QueryTypes } = require("sequelize");

    const query =
      "INSERT INTO m_user (id, userId, username, password, namaLengkap, jenisUser, isUpdate, isDelete, last_update, user_update, active) " +
      "VALUES " +
      "(" +
      v_id +
      " , '" +
      v_userId +
      "' , '" +
      v_username +
      "' , '" +
      v_password +
      "' , '" +
      v_namaLengkap +
      "' , '" +
      v_jenisUser +
      "' , '" +
      v_isUpdate +
      "' , '" +
      v_isDelete +
      "' , '" +
      v_last_update +
      "' , '" +
      v_user_update +
      "' ,1)";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query)
          .then(function ([result, metadata]) {
            resolve(metadata);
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

  // ================================================================================
  // update
  // ================================================================================

  function getName(v_userId) {
    const { QueryTypes } = require("sequelize");
    const jsonToTxt = require("json-to-txt");
    const query = "SELECT username FROM m_user where userId='" + v_userId + "'";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query, { type: QueryTypes.SELECT })
          .then(function (result) {
            if (result[0].length != 0) {
              resolve(result[0].username);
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
    }).catch(function (err) {
      console.log("Promise Error : ", err.message);
      reject(err.message);
    });
  }

  function editUser(
    v_userId,
    v_username,
    v_password,
    v_last_update,
    v_user_update
  ) {
    const { QueryTypes } = require("sequelize");
    const query =
      "UPDATE m_user SET " +
      "username = '" +
      v_username +
      "' ," +
      "password = '" +
      v_password +
      "' ," +
      "last_update = '" +
      v_last_update +
      "' ," +
      "user_update = '" +
      v_user_update +
      "' " +
      "WHERE userId = '" +
      v_userId +
      "'";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query)
          .then(function ([result, metadata]) {
            resolve("1");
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

  // ================================================================================
  // delete
  // ================================================================================

  function deleteUser(v_userId) {
    const { QueryTypes } = require("sequelize");
    const query =
      "UPDATE m_user SET " +
      // "last_update = '"+ v_last_update +"' ," +
      // "user_update = '"+ v_user_update +"' ," +
      "active=0" +
      "WHERE userId = '" +
      v_userId +
      "'";

    return new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query)
          .then(function ([result, metadata]) {
            resolve("1");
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

  return {
    list: async (req, res) => {
      const data = await selectAllUser();
      const jumlah_data = await cekSelectAllUser();
      res.json({ data, jumlah_data });
    },

    create: async (req, res) => {
      const {
        username,
        password,
        namaLengkap,
        jenisUser,
        last_update,
        user_update,
      } = req.body;
      const id = await newId();
      const userId = await newKode(id);
      const unique_nama = await cekNama(username);
      const unique_kode = await cekKode(userId);
      let save_user;

      if (unique_kode == 0 && unique_nama == 0) {
        save_user = await saveUser(
          id,
          userId,
          username,
          password,
          namaLengkap,
          jenisUser,
          1,
          1,
          last_update,
          user_update,
          1
        );
      } else {
        save_user = 0;
      }

      res.json({
        id,
        userId,
        username,
        password,
        namaLengkap,
        jenisUser,
        save_user,
        unique_nama,
        unique_kode,
      });
    },

    login: async (req, res) => {
      const { username, password } = req.body;
      const data = await selectbyLogin(username, password);
      const jumlah_data = await cekSelectbyLogin(username, password);
      res.json({ data, jumlah_data });
    },

    getByKode: async (req, res) => {
      const { userId } = req.params;
      const data = await selectbyKode(userId);
      const jumlah_data = await cekSelectbyKode(userId);
      res.json({ data, jumlah_data });
    },

    getLikeName: async (req, res) => {
      const { username } = req.body;
      const data = await selectLikeName(username);
      const jumlah_data = await cekSelectLikeName(username);
      res.json({ keyword: username, data, jumlah_data });
    },

    update: async (req, res) => {
      const { userId } = req.params;
      const { username, password, last_update, user_update } = req.body;
      let unique_nama;

      if ((userId, username, last_update, user_update)) {
        const old_name = await getName(userId);

        if (old_name != username) {
          unique_nama = await cekNama(username);
        } else {
          unique_nama = 0;
        }

        if (unique_nama > 0) {
          res.json({ unique_nama, username });
        } else {
          const edit_user = await editUser(
            userId,
            username,
            password,
            last_update,
            user_update
          );
          res.json({
            edit_user,
            username,
          });
        }
      } else {
        res.json({ msg: "lengkapi semua data" });
      }
    },

    delete: async (req, res) => {
      const { userId } = req.params;
      // const {last_update, user_update} = req.body

      if (userId) {
        const delete_user = await deleteUser(userId);
        res.json({ delete_user });
      } else {
        res.json({ msg: "lengkapi semua data" });
      }
    },
  }; //EOF Return
};
