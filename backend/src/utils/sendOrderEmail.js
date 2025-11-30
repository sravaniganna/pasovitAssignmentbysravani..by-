const nodemailer = require("nodemailer");

const createTransporter = async () => {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  // fallback to ethereal for dev if not configured
  const testAccount = await nodemailer.createTestAccount();
  return nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: testAccount.user,
      pass: testAccount.pass,
    },
  });
};

const sendOrderEmail = async ({ to, order, urlPreviewCallback }) => {
  const transporter = await createTransporter();

  const itemsHtml = order.items
    .map(
      (item) =>
        `<li>${item.name} - Size: ${item.size} x ${item.quantity} = ₹${(
          item.price * item.quantity
        ).toFixed(2)}</li>`
    )
    .join("");

  const mailOptions = {
    from: process.env.FROM_EMAIL || "no-reply@pasovit.com",
    to,
    subject: `Order Confirmation - ${order._id}`,
    html: `
      <h2>Thank you for your order!</h2>
      <p>Order ID: <strong>${order._id}</strong></p>
      <p>Order Date: <strong>${order.createdAt.toDateString()}</strong></p>
      <h3>Order Summary</h3>
      <ul>${itemsHtml}</ul>
      <p><strong>Total: ₹${order.totalPrice.toFixed(2)}</strong></p>
    `,
  };

  const info = await transporter.sendMail(mailOptions);
  if (urlPreviewCallback) {
    const previewUrl = nodemailer.getTestMessageUrl(info);
    if (previewUrl) urlPreviewCallback(previewUrl);
  }
};

module.exports = sendOrderEmail;
