// Generate a 6-digit OTP
// Math.random() → random number between 0 and 1
// Math.random() * 900000 → number between 0 and 899999
// 100000 + ... → ensures 6-digit OTP (100000–999999)
exports.generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};


// OTP expiry time (10 minutes from now)
// 10 * 60 * 1000 → 10 minutes in milliseconds
// Date.now() + 10 minutes → expiry timestamp
exports.getOtpExpiry = () => {
  return Date.now() + 10 * 60 * 1000;
};
