const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'localhost',   
  port: 1025,          
  secure: false,      
  auth: {
    user: 'test@localhost',      
    pass: 'pass'
  }
});

const sendMail = async (recipientEmail, subject, text, html) => {
  return transporter.sendMail({
    from: 'webmaster@localhost',
    to: recipientEmail,
    subject: subject,
    text: text,
    html: html
  })
  .catch(err => {
    console.error('Error sending email:', err);
  });
}

module.exports = {
  transporter,
  sendMail
}