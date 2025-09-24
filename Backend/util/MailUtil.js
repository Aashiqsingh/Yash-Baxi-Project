const nodemailer = require('nodemailer');
const dotenv = require('dotenv');
dotenv.config();

const transporter = nodemailer.createTransport({
    service:"Gmail",
    auth:{
        user:process.env.email,
        pass:process.env.app_pass
    }
})

const sendMail = async(to,subject,text)=>{
    try{
        const info = await transporter.sendMail({
            from:process.env.email,
            to,
            subject,
            text
        })
        console.log("Email sent:", info.response);

    }catch(error){
        console.error("Error sending email:", error);
    }
}



module.exports = {
    sendMail
}