const axios = require('axios')
require('dotenv').config()

const node = process.env.NODE_ENV

//ANTROL
const baseUrl_antrolDev =
  'https://apijkn-dev.bpjs-kesehatan.go.id/antreanrs_dev/'
const baseUrl_antrolProd = 'https://apijkn.bpjs-kesehatan.go.id/antreanrs/'

const baseURLAntrol =
  node === 'production' ? baseUrl_antrolProd : baseUrl_antrolDev

const API = axios.create({
  baseURL: baseURLAntrol,
})

// VCLAIM
const baseUrl_vclaimDev =
  'https://apijkn-dev.bpjs-kesehatan.go.id/vclaim-rest-dev/'
const baseUrl_vclaimProd = 'https://apijkn.bpjs-kesehatan.go.id/vclaim-rest/'

const baseURLVclaim =
  node === 'production' ? baseUrl_vclaimProd : baseUrl_vclaimDev
// const baseURLVclaim = 'https://apijkn-dev.bpjs-kesehatan.go.id/vclaim-rest-dev/'

const API_VClaim = axios.create({
  baseURL: baseURLVclaim,
})

//ICARE
const baseUrl_icareDev = ' https://apijkn-dev.bpjs-kesehatan.go.id/ihs_dev/'
const baseUrl_icareProd = 'https://apijkn.bpjs-kesehatan.go.id/wsihs/'

const baseURLICare =
  node === 'production' ? baseUrl_icareProd : baseUrl_icareDev

const API_ICare = axios.create({
  baseURL: baseURLICare,
})

module.exports = {
  API,
  baseURLAntrol,
  API_VClaim,
  baseURLVclaim,
  API_ICare,
  baseURLICare,
}
