const nodemailer = require('nodemailer');

module.exports = nodemailer.createTransport({
  host: 'localhost',   
  port: 1025,          
  secure: false,      
  auth: {
    user: 'test@localhost',      
    pass: 'pass'
  }
});