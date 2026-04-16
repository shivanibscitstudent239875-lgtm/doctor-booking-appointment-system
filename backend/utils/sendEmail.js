import nodemailer from 'nodemailer'

const sendEmail = async (options) => {
    // Transporter ka matlab hai ki hum kis service se mail bhej rahe hain
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER, // Aapka Gmail ID (.env file mein hona chahiye)
            pass: process.env.EMAIL_PASS  // Aapka 16-digit App Password (.env file mein)
        }
    });

    const mailOptions = {
        from: 'HealthSync Support <your-email@gmail.com>',
        to: options.email,
        subject: options.subject,
        text: options.message
    };

    // Mail bhejne ka command
    await transporter.sendMail(mailOptions);
};

export default sendEmail;