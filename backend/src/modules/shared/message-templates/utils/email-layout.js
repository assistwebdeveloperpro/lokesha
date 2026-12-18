const BRAND_NAME = "Lokesha Realty";

const EMAIL_FONT_STACK = "'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif";
const OTP_CODE_FONT_STACK = "'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace";

const formatOtpCode = (escapedCode) =>
  `<span style="display:inline-block;margin:4px 0;padding:8px 18px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;color:#1e3a8a;font-family:${OTP_CODE_FONT_STACK};font-size:26px;font-weight:700;letter-spacing:6px;line-height:1.3">${escapedCode}</span>`;

// Table layout and inline styles are used because email clients ignore most modern CSS
function wrapEmailHtml(bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background:#f1f5f9;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:32px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;font-family:${EMAIL_FONT_STACK};">
            <tr>
              <td style="background:#0f2a5c;padding:22px 32px;color:#ffffff;font-size:20px;font-weight:700;letter-spacing:0.3px;">${BRAND_NAME}</td>
            </tr>
            <tr>
              <td style="padding:32px;color:#334155;font-size:15px;line-height:1.7;">${bodyHtml}</td>
            </tr>
            <tr>
              <td style="padding:16px 32px;background:#f8fafc;border-top:1px solid #e2e8f0;color:#94a3b8;font-size:12px;line-height:1.5;">
                This is an automated message from ${BRAND_NAME}. Please do not reply to this email.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

module.exports = { BRAND_NAME, formatOtpCode, wrapEmailHtml };
