"use strict";

const env = {
  // DATABASE_NAME: process.env.DATABASE_NAME || "pss_scmsa",
  // DATABASE_HOST: process.env.DATABASE_HOST || "192.168.0.77",
  // DATABASE_USERNAME: process.env.DATABASE_USERNAME || "sa",
  // DATABASE_PASSWORD: process.env.DATABASE_PASSWORD || "DBAdmin1989",
  // DATABASE_PORT: process.env.DATABASE_PORT || 1433,
  // DATABASE_DIALECT: process.env.DATABASE_DIALECT || "mssql",
  // DATABASE_INSTANCE: "MSSQLSERVER",

  DATABASE_NAME: process.env.DATABASE_NAME || "pss_scmsa",
  DATABASE_HOST: process.env.DATABASE_HOST || "DESKTOP-1U3SJV1",
  DATABASE_USERNAME: process.env.DATABASE_USERNAME || "sa",
  DATABASE_PASSWORD: process.env.DATABASE_PASSWORD || "P@ssw0rd",
  DATABASE_PORT: process.env.DATABASE_PORT || 1433,
  DATABASE_DIALECT: process.env.DATABASE_DIALECT || "mssql",
  DATABASE_INSTANCE: "MSSQLSERVER",

  NODE_ENV: process.env.NODE_ENV || "development",

  // AUTH_SCKY:
  //   process.env.AUTH_SCKY ||
  //   '09f26e402586e2faa8da4c98a35f1b20d6b033c6097befa8be3486a829587fe2f90a832bd3ff9d42710a4da095a2ce285b009f0c3730cd9b8e1af3eb84df6611',
};

module.exports = env;
