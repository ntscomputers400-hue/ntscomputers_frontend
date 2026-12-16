// Branded email templates for the NTS site. The backend only sends admin sale
// alerts; these are the customer-facing messages the frontend/notifier renders.
// The NTS logo is used as both the header image and the avatar-style mark.

const LOGO_URL = `${typeof window !== 'undefined' ? window.location.origin : ''}/nts-computers.png`;
const BRAND = '#0b1f3a';

function shell({ title, preheader, body }) {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${title}</title>
  </head>
  <body style="margin:0;background:#f4f6f9;font-family:Arial,Helvetica,sans-serif;color:#1f2933;">
    <div style="display:none;max-height:0;overflow:hidden;">${preheader || ''}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f9;padding:24px 0;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden;">
            <tr>
              <td style="background:${BRAND};padding:20px 24px;">
                <img src="${LOGO_URL}" alt="NTS Computers" height="44" style="height:44px;display:block;" />
              </td>
            </tr>
            <tr>
              <td style="padding:28px 24px;">
                ${body}
              </td>
            </tr>
            <tr>
              <td style="padding:16px 24px;background:#f0f3f7;color:#6b7280;font-size:12px;">
                NTS Computers · Starlink, servers, networking and IT services · All prices in NGN.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export function enquiryReceivedEmail({ name, service }) {
  return shell({
    title: 'We received your enquiry',
    preheader: 'Your NTS enquiry is in.',
    body: `
      <h2 style="margin:0 0 12px;color:${BRAND};">Thanks, ${name}.</h2>
      <p>We received your enquiry${service ? ` about <strong>${service}</strong>` : ''} and our team will follow up shortly with a quote.</p>
      <p style="color:#6b7280;">You can reply to this email with any extra detail.</p>`,
  });
}

export function orderConfirmationEmail({ name, orderId, total }) {
  return shell({
    title: 'Your NTS order',
    preheader: 'Your order is confirmed.',
    body: `
      <h2 style="margin:0 0 12px;color:${BRAND};">Order received</h2>
      <p>Hi ${name || 'there'}, we have your order <strong>#${String(orderId).slice(0, 8)}</strong>.</p>
      <p>Total: <strong>${total}</strong></p>
      <p style="color:#6b7280;">We will email you again once payment clears and it ships.</p>`,
  });
}

export function paymentReceiptEmail({ name, reference, amount }) {
  return shell({
    title: 'Payment received',
    preheader: 'Your NTS payment cleared.',
    body: `
      <h2 style="margin:0 0 12px;color:${BRAND};">Payment confirmed</h2>
      <p>Hi ${name || 'there'}, we received <strong>${amount}</strong> for reference <code>${reference}</code>.</p>
      <p style="color:#6b7280;">Your invoice is available in your account.</p>`,
  });
}

export const emails = {
  enquiryReceivedEmail,
  orderConfirmationEmail,
  paymentReceiptEmail,
};
