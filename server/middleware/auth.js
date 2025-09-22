const jwt = require('jsonwebtoken')
const env = require('../config/env')

module.exports = {
  isAuth: (req, res, next) => {
    try {
      //const xtoken = req.headers.token;
      const token = req.header('x-token')

      if (!token) {
        // Token tidak ada
        return res.json({
          metadata: {
            message: 'Token Expired',
            code: 201,
          },
        })
      }

      // Memverifikasi token
      jwt.verify(token, process.env.SECRET_KEY_JWT, (err, decoded) => {
        if (err) {
          // Token tidak valid atau kedaluwarsa
          return res.json({
            metadata: {
              message: 'Token Expired',
              code: 201,
            },
          })
        }

        // Token valid, menyimpan data yang terdekripsi ke dalam objek req.user
        req.user = decoded
        next()
      })
    } catch (err) {
      res.json({
        // message: err.message
        // message: 'Token Not defined!'
        metadata: {
          message: 'Token Expired',
          code: 201,
        },
      })
    }
  },

  isAuthorized: (req, res, next) => {
    if (req.headers.role == 'admin') {
      next()
    } else {
      res.json({
        message: 'User Not Authorized',
      })
    }
  },

  isAllowed: (req, res, next) => {
    // const urlEP= req.originalUrl
    const timestamp = req.header('x-timestamp')
    if (timestamp != '' && timestamp != 0 && timestamp != undefined) {
      if (String(timestamp).length >= 10) {
        if (/^\d+$/.test(timestamp)) {
          next()
        } else {
          console.log('\nYou are not Allowed to access this site!\n')
          res
            .status(403)
            .send({ message: 'You are not Allowed to access this site!' })
        }
      } else {
        console.log('\nYou are not Allowed to access this site!\n')
        res
          .status(403)
          .send({ message: 'You are not Allowed to access this site!' })
      }
    } else {
      console.log('\nYou are not Allowed to access this site!\n')
      res
        .status(403)
        .send({ message: 'You are not Allowed to access this site!' })
    }
  },
}
