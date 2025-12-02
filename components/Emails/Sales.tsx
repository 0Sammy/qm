export default ({ content }: { content: string }) => ({
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TOO Qazaqstan Marine Fuels — Sales Email</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #F5F7FA;
      font-family: Arial, sans-serif;
    }
    .email-container {
      max-width: 600px;
      margin: auto;
      background-color: #ffffff;
      border-radius: 12px;
      padding: 24px;
      border: 1px solid #E5E7EB;
    }
    .header {
      text-align: left;
      padding-bottom: 20px;
    }
    .header img {
      width: 80px;
    }
    .content img {
      width: 100%;
      border-radius: 1rem;
      margin-bottom: 1rem;
    }
    .content h1 {
      font-size: 20px;
      color: #0B2340;
      margin: 1rem 0;
    }
    .content p {
      font-size: 16px;
      line-height: 1.6;
      color: #33343A;
    }
    .highlight {
      color: #FF6A00;
      font-weight: bold;
    }
    .cta-button {
      display: inline-block;
      margin-top: 22px;
      background-color: #FF6A00;
      color: #ffffff;
      padding: 12px 24px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: bold;
    }
    .dynamic-section {
      margin-top: 20px;
      padding: 16px;
      background-color: #F5F7FA;
      border-left: 4px solid #FF6A00;
      border-radius: 6px;
      color: #33343A;
      font-size: 15px;
      line-height: 1.6;
    }
    .footer {
      text-align: center;
      font-size: 12px;
      color: #616161;
      margin-top: 28px;
    }
    .footer a {
      color: #0B2340;
      text-decoration: none;
      font-weight: 600;
    }
    @media screen and (max-width: 480px) {
      .content h1 { font-size: 16px; }
      .content p, .dynamic-section { font-size: 14px; }
      .cta-button { padding: 10px 18px; }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <img src="https://res.cloudinary.com/dpmx02shl/image/upload/v1764505207/logo_lad1jd.png" alt="TOO Qazaqstan Marine Fuels Logo" />
    </div>

    <div class="content">

      <img src="https://res.cloudinary.com/dpmx02shl/image/upload/v1764603519/sales_vfit2y.png" alt="TOO Qazaqstan Marine Fuels Sales Image" />

      <h1>Your Trusted Partner in Marine Fuel and Product Supply</h1>

      <div class="dynamic-section" style="white-space: pre-wrap;">
        ${content}
      </div>

      <a href="https://qmfuels.kz/contact" class="cta-button">Contact Sales Team</a>
    </div>

    <div class="footer">
      <p>TOO Qazaqstan Marine Fuels — Premium Marine Fuels and Petroleum Products</p>
      <p><a href="mailto:support@qmfuels.kz">support@qmfuels.kz</a> | <a href="http://qmfuels.kz">www.qmfuels.kz</a></p>
      <p>Disclaimer: TOO Qazaqstan Marine Fuels (QMF) will only contact you from official company domains and email addresses (e.g., @qmfuels.kz, @tooqazaqstanmarinefuels.kz and @qazaqstanmarine.com). We will never use third‑party domains, personal email accounts, or unsolicited messaging services to communicate.</p>
      <p>If you'd like to stop receiving these emails, <a href="#">unsubscribe</a>.</p>
    </div>
  </div>
</body>
</html>`
});