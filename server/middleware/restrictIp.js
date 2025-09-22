module.exports = {
  checkingAllowedIp: (req, res, next) => {
    try {
      // // Get the client's IP address from the request object
      // let clientIP = req.ip || req.connection.remoteAddress

      // // Trim the "::ffff:" prefix if present
      // if (clientIP.startsWith('::ffff:')) {
      //   clientIP = clientIP.slice(7)
      // }

      // // Define the allowed IP range
      // const allowedIPRange = /^192\.168\.0\./

      // // Check if the request is coming from IT Medika based on the User-Agent header
      // const isItMedika = req.get('User-Agent') === 'it-medika'

      // // Check if the client's IP is in the allowed range
      // if (allowedIPRange.test(clientIP) || isItMedika) {
      //   // If the IP is allowed, continue to the next middleware
      //   next()
      // } else {
      //   // If the IP is not allowed, send a 403 Forbidden response
      //   res
      //     .status(403)
      //     .send(
      //       `Forbidden, You're IP Address does not allowed to access this API!`
      //     )
      // }
      next()
    } catch (error) {
      console.log(error?.message)
    }
  },
}
