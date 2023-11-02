var CryptoJS = require("crypto-js");

function decrypt(cipherText){
    var bytes = CryptoJS.AES.decrypt(cipherText, 'clientSecretId');
    return bytes.toString(CryptoJS.enc.Utf8);
}

module.exports = decrypt;