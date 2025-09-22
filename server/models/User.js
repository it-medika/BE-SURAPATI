'use strict';
const bcrypt = require('bcrypt');

module.exports = (sequelize, DataTypes) => {
  var Users = sequelize.define('m_user', {
    userId: DataTypes.STRING,
    username: DataTypes.STRING,
    password: DataTypes.STRING,
    namaLengkap: DataTypes.STRING,
    jenisUser: DataTypes.STRING,
  }, {
    // don't add the timestamp attributes (updatedAt, createdAt)
    timestamps: false,

    // don't delete database entries but set the newly added attribute deletedAt
    // to the current date (when deletion was done). paranoid will only work if
    // timestamps are enabled
    paranoid: false,

    // don't use camelcase for automatically added attributes but underscore style
    // so updatedAt will be updated_at
    underscored: false,

    // disable the modification of tablenames; By default, sequelize will automatically
    // transform all passed model names (first parameter of define) into plural.
    // if you don't want that, set the following
    freezeTableName: true,

    // define the table's name
    tableName: 'm_user'

});
  
  Users.beforeCreate((Users) => {
    Users.password = bcrypt.hashSync(Users.password,10);
  });
    
  return Users;
};
