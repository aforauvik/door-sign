import nodemailer from "nodemailer";

const DEFAULT_SMTP_HOST = "smtp.resend.com";
const DEFAULT_SMTP_PORT = 465;
const DEFAULT_SMTP_USER = "resend";

function getSmtpConfig() {
	const host = process.env.SMTP_HOST || DEFAULT_SMTP_HOST;
	const port = Number(process.env.SMTP_PORT || DEFAULT_SMTP_PORT);
	const user = process.env.SMTP_USER || DEFAULT_SMTP_USER;
	const pass = process.env.SMTP_PASS;
	const from = process.env.SMTP_FROM;

	if (!pass) {
		throw new Error("Missing SMTP_PASS environment variable.");
	}
	if (!from) {
		throw new Error("Missing SMTP_FROM environment variable.");
	}

	return {
		host,
		port,
		secure: port === 465,
		auth: {
			user,
			pass,
		},
		from,
	};
}

function getTransporter() {
	const config = getSmtpConfig();
	const cacheKey = `${config.host}:${config.port}:${config.auth.user}:${config.auth.pass.slice(-6)}`;

	if (
		globalThis.__knockLaterMailer &&
		globalThis.__knockLaterMailerKey === cacheKey
	) {
		return {transporter: globalThis.__knockLaterMailer, from: config.from};
	}

	const transporter = nodemailer.createTransport({
		host: config.host,
		port: config.port,
		secure: config.secure,
		auth: config.auth,
	});

	globalThis.__knockLaterMailer = transporter;
	globalThis.__knockLaterMailerKey = cacheKey;

	return {transporter, from: config.from};
}

function buildOtpEmailHtml(otp) {
	return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your Knock Later verification code</title>
</head>
<body style="margin:0;padding:0;background-color:#09090b;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#f4f4f5;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#09090b;padding:40px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:440px;background-color:#18181b;border:1px solid #27272a;border-radius:16px;padding:32px;">
          <tr>
            <td style="text-align:center;padding-bottom:20px;">
              <div style="font-size:18px;font-weight:700;color:#fafafa;letter-spacing:-0.01em;">
                Knock Later
              </div>
              <div style="font-size:13px;color:#a1a1aa;margin-top:6px;">
                Sign in verification code
              </div>
            </td>
          </tr>
          <tr>
            <td style="font-size:14px;line-height:1.6;color:#d4d4d8;text-align:center;padding-bottom:24px;">
              Enter the one-time code below to sign in to your Knock Later account.
            </td>
          </tr>
          <tr>
            <td align="center" style="padding-bottom:24px;">
              <div style="display:inline-block;background-color:#09090b;border:1px solid #3f3f46;border-radius:12px;padding:16px 28px;font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:32px;font-weight:700;letter-spacing:0.35em;color:#fafafa;padding-left:38px;">
                ${otp}
              </div>
            </td>
          </tr>
          <tr>
            <td style="font-size:12px;line-height:1.5;color:#71717a;text-align:center;">
              This code expires shortly and can only be used once.<br />
              If you didn't request this email, you can safely ignore it.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendOtpEmail({to, otp}) {
	const {transporter, from} = getTransporter();

	await transporter.sendMail({
		from,
		to,
		subject: `${otp} is your Knock Later login code`,
		text: `Your Knock Later login code is: ${otp}\n\nEnter this code in the app to sign in. This code can only be used once. If you didn't request it, you can safely ignore this email.`,
		html: buildOtpEmailHtml(otp),
	});
}
