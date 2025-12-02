export default ({ content }: { content: string }) => ({
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TOO Qazaqstan Marine Fuels — Professional Sales Email</title>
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
    .content p {
      font-size: 16px;
      color: #33343A;
      line-height: 1.7;
    }
    .highlight {
      color: #FF6A00;
      font-weight: bold;
    }
    .bullet-list {
      margin-top: 12px;
      padding-left: 18px;
      color: #33343A;
      font-size: 12px;
    }
    .bullet-list-text{
        font-size: 12px;
    }
    .bullet-list li {
      margin-bottom: 8px;
    }
    .dynamic-section {
      margin-top: 22px;
      padding: 16px;
      background-color: #F5F7FA;
      border-left: 4px solid #FF6A00;
      border-radius: 6px;
      font-size: 15px;
      line-height: 1.6;
      color: #33343A;
    }
    .cta-button {
      display: inline-block;
      margin-top: 26px;
      background-color: #0B2340;
      color: #ffffff;
      padding: 14px 28px;
      border-radius: 6px;
      text-decoration: none;
      font-weight: bold;
      letter-spacing: 0.3px;
    }
    .cta-button:hover {
      opacity: 0.9;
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
      .dynamic-section { font-size: 14px; }
      .bullet-list, .bullet-list-text { font-size: 10px; }
      .cta-button { padding: 12px 20px; }
    }
  </style>
</head>
<body>
  <div class="email-container">
    <div class="header">
      <img src="https://res.cloudinary.com/dpmx02shl/image/upload/v1764505207/logo_lad1jd.png" alt="TOO Qazaqstan Marine Fuels Logo" />
    </div>
    
    <div class="content">

        <img src="https://res.cloudinary.com/dpmx02shl/image/upload/v1764603520/sales1_ogk5yk.png" alt="TOO Qazaqstan Marine Fuels Sales Image" />

        <h1>Reliable Marine Fuel Solutions for Global Operations</h1>

      <div class="dynamic-section" style="white-space: pre-wrap;">
        ${content}
      </div>

      <p class="bullet-list-text">Kindly remember, we support shipping companies, offshore fleets, and industrial maritime operators with:</p>
      <ul class="bullet-list">
        <li>✔ MARPOL‑compliant marine fuels and refined petroleum products</li>
        <li>✔ Reliable delivery scheduling at key ports and offshore locations</li>
        <li>✔ Transparent pricing and competitive supply programs</li>
        <li>✔ Technical fuel guidance and quality assurance protocols</li>
      </ul>
      <a href="https://qmfuels.kz/contact" class="cta-button">Get a Customized Supply Quote</a>
    </div>

    <div class="footer">
      <p>TOO Qazaqstan Marine Fuels — Excellence in Marine Energy Supply</p>
      <p><a href="mailto:support@qmfuels.kz">support@qmfuels.kz</a> | <a href="https://qmfuels.kz">www.qmfuels.kz</a></p>
      <p>Disclaimer: TOO Qazaqstan Marine Fuels (QMF) will only contact you from official company domains and email addresses (e.g., @qmfuels.kz, @tooqazaqstanmarinefuels.kz and @qazaqstanmarine.com). We will never use third‑party domains, personal email accounts, or unsolicited messaging services to communicate.</p>
      <p>To opt out of future communications, you may <a href="#">unsubscribe</a>.</p>
    </div>
  </div>
</body>
</html>`
});
