const crypto = require('crypto')
const lzString = require('lz-string')

require('dotenv').config()
const node = process.env.NODE_ENV
const consId =
  node === 'production' ? process.env.CONS_ID_PROD : process.env.CONS_ID
const userKeyAntrean =
  node === 'production'
    ? process.env.USER_KEY_ANTREAN_PROD
    : process.env.USER_KEY_ANTREAN

const userKeyVclaim =
  node === 'production'
    ? process.env.USER_KEY_VCLAIM_PROD
    : process.env.USER_KEY_VCLAIM
// const userKeyVclaim = process.env.USER_KEY_VCLAIM

const secretKey =
  node === 'production' ? process.env.SECRET_KEY_PROD : process.env.SECRET_KEY

function generateSignature(message) {
  const hmac = crypto.createHmac('sha256', secretKey)
  hmac.update(message)
  return hmac.digest('base64')
}

function generateTimestamp() {
  const currentTime = Math.floor(Date.now() / 1000)

  // Menghitung waktu epoch (1970-01-01) dalam UTC
  const epochTime = Math.floor(new Date('1970-01-01').getTime() / 1000)

  // Menghitung waktu yang akan di-generate oleh client
  const generatedTime = currentTime - epochTime

  return generatedTime
}

function decryptResponseData(encryptedData, key) {
  const keyHash = crypto.createHash('sha256').update(key).digest()
  const iv = keyHash.slice(0, 16)
  const decipher = crypto.createDecipheriv('aes-256-cbc', keyHash, iv)

  let output = decipher.update(Buffer.from(encryptedData, 'base64'))
  output = Buffer.concat([output, decipher.final()])

  const decompressedData = lzString.decompressFromEncodedURIComponent(
    output.toString()
  )

  if (decompressedData) {
    return JSON.parse(decompressedData)
  } else {
    return ''
  }
}

function generateHeaders(jenis) {
  // const consIdDev = process.env.CONS_ID
  // const consID = jenis === 'vclaim' ? consIdDev : consId

  const timestamp = generateTimestamp()
  const signature = generateSignature(`${consId}&${timestamp}`, jenis)

  const userKey = jenis === 'vclaim' ? userKeyVclaim : userKeyAntrean

  const headers = {
    'x-cons-id': consId,
    'x-signature': signature,
    'x-timestamp': timestamp,
    user_key: userKey,
  }

  return headers
}

async function insertLogs(
  db,
  url,
  jenis,
  method,
  headers,
  tgl_request,
  request_body,
  tgl_response,
  response_body,
  response_code,
  response_message
) {
  const query = `INSERT INTO r_bridging_logs (url, jenis, method, headers, tgl_request, request_body,
    tgl_response, response_body, response_code, response_message
    ) VALUES (
      '${url}', '${jenis}', '${method}', '${headers}', '${tgl_request}', '${request_body}', 
      '${tgl_response}', '${response_body}', ${response_code}, '${response_message}'
    )`

  try {
    return await new Promise(function (resolve, reject) {
      try {
        db.sequelize
          .query(query)
          .then(function ([result, metadata]) {
            resolve(true)
          })
          .catch(function (err) {
            console.log('Sequelize Query Error : ', err.message)
            resolve(false)
          })
      } catch (err_1) {
        resolve(false)
      }
    })
  } catch (err) {
    console.log('Promise Error : ', err.message)
    resolve(false)
  }
}

function generateTimeForTaskID(waktu) {
  const ms = Math.floor(Math.random() * 999)
  const second = Math.floor(Math.random() * 60)

  const datetime = waktu.split(':')
  const year = datetime[0]
  const month = datetime[1] - 1
  const day = datetime[2]
  const hour = datetime[3]
  const minute = datetime[4]

  const wkt = new Date(year, month, day, hour, minute, second, ms)

  return Math.floor(wkt.getTime())
}

function formatTo16Digits(input) {
  // Convert to string and remove all non-digit characters
  let digits = input.toString().replace(/\D/g, '');

  // If less than 16 digits, repeat the last digit
  if (digits.length < 16) {
    const lastDigit = digits[digits.length - 1] || '0';
    digits += lastDigit.repeat(16 - digits.length);
  }

  // If more than 16 digits, truncate
  if (digits.length > 16) {
    digits = digits.slice(0, 16);
  }

  return digits;
}

module.exports = {
  generateSignature,
  generateTimestamp,
  generateHeaders,
  decryptResponseData,
  insertLogs,
  generateTimeForTaskID,
  formatTo16Digits
}
