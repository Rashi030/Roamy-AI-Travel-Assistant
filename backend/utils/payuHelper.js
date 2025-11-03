const crypto = require('crypto');

/**
 * Generate PayU hash for transaction verification
 * @param {string} key - PayU merchant key
 * @param {string} salt - PayU merchant salt
 * @param {string} txnid - Transaction ID
 * @param {number} amount - Transaction amount
 * @param {string} productinfo - Product information
 * @param {string} firstname - Customer first name
 * @param {string} email - Customer email
 * @returns {string} - Generated hash
 */
const generatePayUHash = (key, salt, txnid, amount, productinfo, firstname, email) => {
  const hashString = `${key}|${txnid}|${amount}|${productinfo}|${firstname}|${email}|||||||||||${salt}`;
  return crypto.createHash('sha512').update(hashString).digest('hex');
};

/**
 * Verify PayU hash from callback
 * @param {string} key - PayU merchant key
 * @param {string} salt - PayU merchant salt
 * @param {string} txnid - Transaction ID
 * @param {number} amount - Transaction amount
 * @param {string} productinfo - Product information
 * @param {string} firstname - Customer first name
 * @param {string} email - Customer email
 * @param {string} receivedHash - Hash received from PayU
 * @returns {boolean} - True if hash matches
 */
const verifyPayUHash = (key, salt, txnid, amount, productinfo, firstname, email, receivedHash) => {
  const calculatedHash = generatePayUHash(key, salt, txnid, amount, productinfo, firstname, email);
  return calculatedHash === receivedHash;
};

/**
 * Generate unique transaction ID
 * @returns {string} - Unique transaction ID
 */
const generateTransactionId = () => {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).substring(2, 15);
  return `TXN_${timestamp}_${random}`.toUpperCase();
};

/**
 * Format PayU request data
 * @param {Object} orderData - Order data
 * @param {Object} userData - User data
 * @param {Object} payuConfig - PayU configuration
 * @returns {Object} - Formatted PayU request
 */
const formatPayURequest = (orderData, userData, payuConfig) => {
  const txnid = generateTransactionId();
  const amount = orderData.totalAmount;
  const productinfo = orderData.items.map(item => item.package.name).join(', ');
  const firstname = userData.name.split(' ')[0];
  const email = userData.email;
  
  const hash = generatePayUHash(
    payuConfig.key,
    payuConfig.salt,
    txnid,
    amount,
    productinfo,
    firstname,
    email
  );

  return {
    key: payuConfig.key,
    salt: payuConfig.salt,
    txnid,
    amount,
    productinfo,
    firstname,
    lastname: userData.name.split(' ').slice(1).join(' ') || '',
    email,
    phone: userData.phone || '',
    surl: `${payuConfig.baseUrl}/api/payment/payu/callback`,
    furl: `${payuConfig.baseUrl}/api/payment/payu/callback`,
    curl: `${payuConfig.baseUrl}/api/payment/payu/callback`,
    hash,
    mode: 'dropout',
    udf1: orderData._id.toString(),
    udf2: userData._id.toString()
  };
};

/**
 * Validate PayU response
 * @param {Object} response - PayU response data
 * @param {Object} payuConfig - PayU configuration
 * @returns {Object} - Validation result
 */
const validatePayUResponse = (response, payuConfig) => {
  const {
    txnid,
    amount,
    productinfo,
    firstname,
    email,
    status,
    hash,
    mode,
    bankcode,
    bank_ref_num,
    error_code,
    error_Message
  } = response;

  // Verify hash
  const calculatedHash = generatePayUHash(
    payuConfig.key,
    payuConfig.salt,
    txnid,
    amount,
    productinfo,
    firstname,
    email
  );

  const isValidHash = calculatedHash === hash;
  const isSuccess = status === 'success';

  return {
    isValidHash,
    isSuccess,
    transactionId: txnid,
    amount: parseFloat(amount),
    status,
    bankCode: bankcode,
    bankRefNum: bank_ref_num,
    errorCode: error_code,
    errorMessage: error_Message,
    mode
  };
};

module.exports = {
  generatePayUHash,
  verifyPayUHash,
  generateTransactionId,
  formatPayURequest,
  validatePayUResponse
};
