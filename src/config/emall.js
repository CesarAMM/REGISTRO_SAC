const nodemailer = require('nodemailer');
const env = require('dotenv').config()

const transporter = nodemailer.createTransport({
    service: process.env.EMAIL_SERVICE,
    secure: false,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

let enviar_correo = (cuerpo, adunto) => {
    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_SEND_USER1+ ', ' + process.env.EMAIL_SEND_USER2,
        subject: adunto,
        text: cuerpo
    }
    transporter.sendMail(mailOptions, (err, inf) => {
        if (err) {
            console.log(err)
            return 1
        }
    })
    return 0
}

module.exports = enviar_correo;