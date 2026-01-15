const env = require('dotenv').config()

const config = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    server: process.env.DB_SERVER,
    database: process.env.DB_DATABASE,
    port: parseInt(process.env.DB_PORT),
    dialect: "mssql",
    synchronize: true,
    trustServerCertificate: true,
    options: {
        encrypt: false
    }
};

module.exports = config;