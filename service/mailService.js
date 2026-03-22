var nodemailer = require("nodemailer");
//-----------------------------------------------------------------------------
export async function sendMail(fromEmail,name, message , number , place) {
  var transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.NODEMAILER_EMAIL,
      pass: process.env.NODEMAILER_PW,
    },
  });

  var mailOptions = {
    to: process.env.NODEMAILER_EMAIL,
    subject: "Techbees Enquiry",
    text: `From: ${fromEmail}\nName: ${name}\nMessage: ${message}\nPlace:${place}\nContact Number:${number}`,
  };

  //   transporter.sendMail(mailOptions, function (error, info) {
  //     if (error) {
  //       throw new Error(error);
  //     } else {
  //       console.log("Email Sent");
  //       return true;
  //     }
  //   });

  await new Promise((resolve, reject) => {
    // send mail
    transporter.sendMail(mailOptions, (err, response) => {
      if (err) {
        reject(err);
      } else {
        resolve(response);
      }
    });
  });
}