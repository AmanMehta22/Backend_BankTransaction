import dotenv from "dotenv"
import nodemailer from "nodemailer"

dotenv.config()

const transporter=nodemailer.createTransport({
    service:"gmail",

    auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
    }
});

const verifyEmailConnection=async()=>{
    try{
        await transporter.verify();
        console.log("Email server is ready");
    }
    catch(error){
        console.log("Email connection failed: ",error);
    }
};

const sendMail=async(to,subject,html)=>{
    try{
        const info=await transporter.sendMail({
            from:`My Application <${process.env.EMAIL_USER}>`,
            to:to,
            subject:subject,
            html:html
        });
        console.log("Email sent successfully:",info.messageId);
        return info;
    }
    catch(error){
        console.log("Email sending failed : ",error.message);
        throw error;
    }
}

export{verifyEmailConnection,sendMail}