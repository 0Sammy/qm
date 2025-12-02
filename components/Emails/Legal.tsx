export default ({ content }: { content: string }) => ({
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TOO Qazaqstan Marine Fuels — Legal Notice</title>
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
      padding: 28px;
      border: 1px solid #E5E7EB;
    }
    .header {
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
      font-weight: 700;
    }
    .content h2 {
      font-size: 18px;
      color: #444;
      margin-top: 0;
      line-height: 1.4;
    }
    .content p {
      font-size: 16px;
      color: #33343A;
      line-height: 1.7;
    }
    .notice-box {
      margin-top: 22px;
      padding: 16px;
      background-color: #F5F7FA;
      border-left: 4px solid #C62828;
      border-radius: 6px;
      font-size: 15px;
      line-height: 1.6;
      color: #33343A;
    }
    .footer {
      text-align: center;
      margin-top: 30px;
      color: #616161;
      font-size: 12px;
    }
    .footer a {
      color: #0B2340;
      font-weight: 600;
      text-decoration: none;
    }
    @media screen and (max-width: 480px) {
      .content h1 { font-size: 16px; }
      .content h2 { font-size: 14px; }
      .content p,
      .notice-box { font-size: 14px; }
    }
  </style>
</head>

<body>
  <div class="email-container">
    <div class="header">
      <img src="https://res.cloudinary.com/dpmx02shl/image/upload/v1764505207/logo_lad1jd.png" alt="TOO Qazaqstan Marine Fuels Logo" />
    </div>
    
    <div class="content">

      <img src="https://res.cloudinary.com/dpmx02shl/image/upload/v1764603542/legal1_sar0ky.png" alt="TOO Qazaqstan Marine Fuels Legal Image" />

      <h1>Official Legal Notice</h1>

      <div class="notice-box" style="white-space: pre-wrap;">
        ${content}
      </div>

      <p>
        Please review the details above and respond within the required timeframe. 
        Failure to comply may result in administrative action, suspension of services, 
        or procedures permitted under applicable agreements and governing regulations.
      </p>
    </div>

    <div class="footer">
      <p>TOO Qazaqstan Marine Fuels — Legal & Compliance Division</p>
      <p><a href="mailto:support@qmfuels.kz">support@qmfuels.kz</a> | <a href="https://qmfuels.kz">www.qmfuels.kz</a></p>
      <p>Disclaimer: TOO Qazaqstan Marine Fuels (QMF) will only contact you from official company domains and email addresses (e.g., @qmfuels.kz, @tooqazaqstanmarinefuels.kz and @qazaqstanmarine.com). We will never use third‑party domains, personal email accounts, or unsolicited messaging services to communicate.</p>
      <p>This notice is issued for legal and regulatory purposes. If you received this in error, please contact us immediately.</p>
    </div>
  </div>
</body>
</html>`
});
