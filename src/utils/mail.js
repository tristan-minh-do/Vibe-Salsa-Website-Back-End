import Mailgen from "mailgen"
import { writeFileSync } from "fs"
import nodemailer from "nodemailer"

console.log("MAILTRAP ENV CHECK", {
  host: process.env.MAILTRAP_SMTP_HOST,
  port: process.env.MAILTRAP_SMTP_PORT,
  user: process.env.MAILTRAP_SMTP_USERNAME ? "SET" : "MISSING",
  pass: process.env.MAILTRAP_SMTP_PASSWORD ? "SET" : "MISSING",
});

const transporter = nodemailer.createTransport({
    host: process.env.MAILTRAP_SMTP_HOST,
    port: Number(process.env.MAILTRAP_SMTP_PORT),
    auth: {
        user: process.env.MAILTRAP_SMTP_USERNAME,
        pass: process.env.MAILTRAP_SMTP_PASSWORD
    }
})

var emailVerificationMailgenContent = (username,verificationURL) => {
    return ({ body: {
        greeting: 'Dear',
        signature: 'Sincerely',
        name: username,
        intro: 'Welcome to my world! We are very excited to have you on board.',
        action: {
            instructions: 'To verify your email, please click on the following button',
            button: {
                color: '#22BC66', // Optional action button color
                text: 'Confirm your account',
                link: verificationURL
            }
        },
        outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
    }
})
};

var forgotPasswordMailgenContent = (username, passwordResetURL) => {
    return ({
        body: {
            greeting: 'Dear',
            signature: 'Sincerely',
            name: username,
            intro: 'Sorry you forgot your passworkd. Let\'s see what we can do to recover your account!',
            action: {
                instructions: 'To reset your password, click here:',
                button: {
                    color: '#bc2222', // Optional action button color
                    text: 'Reset your password',
                    link: passwordResetURL
                }
            },
            outro: 'Need help, or have questions? Just reply to this email, we\'d love to help.'
        }
    })
}

const sendEmail = async (options) => {
    const mailGenerator = new Mailgen({
        theme: "default",
        product: {
            name: "Task Manager",
            link: "https://sailmg.com",
        }
    })

    const emailTextual = mailGenerator.generatePlaintext(options.mailgenContent)
    const emailHTML = mailGenerator.generate(options.mailgenContent)
    writeFileSync("preview.html", emailHTML, "utf8") // Test to see preview of HTML email content
    writeFileSync("preview.text", emailTextual, "utf8") // Test to see preview of textual email content

    const mail = {
        from: "mail.taskmanager@example.com",
        to: options.email,
        subject: options.subject,
        text: emailTextual,
        html: emailHTML,
    }
    try {
        await transporter.sendMail(mail)
    } catch (err) {
        console.log("Email service failed silently. Make sure that you have provided your MAILTRAP credentials in the .env file.")
        console.error("Error: ",err)
    }
}

export { sendEmail,forgotPasswordMailgenContent,emailVerificationMailgenContent }