import { bySlug, eur } from "./products";

/**
 * Cart reminder emails, written as plain table HTML so they hold up in Gmail, Outlook and Apple Mail.
 * Draft: nothing sends them yet. They need an email service and a checkout that saves the address.
 */
type Line = { slug: string; size: string };
type Mail = { id: string; when: string; subject: string; preview: string; html: string };

const FONT = "font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;";
const CAP = `${FONT}font-size:11px;letter-spacing:1px;text-transform:uppercase;`;

const button = (href: string, label: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr><td bgcolor="#111111" style="border-radius:4px;"><a href="${href}" style="${CAP}display:inline-block;padding:17px 34px;color:#ffffff;text-decoration:none;font-weight:bold;">${label}</a></td></tr></table>`;

const items = (base: string, lines: Line[]) =>
  lines.map((l) => {
    const p = bySlug(l.slug);
    if (!p) return "";
    return `<tr><td width="104" style="padding:14px 0;border-top:1px solid #e8e8e8;"><a href="${base}/p/${p.slug}"><img src="${base}${p.images[0]}" width="88" alt="${p.title}" style="display:block;width:88px;height:auto;border:0;"></a></td>
<td style="${CAP}padding:14px 0;border-top:1px solid #e8e8e8;color:#111111;line-height:18px;">${p.title}<br><span style="color:#767676;">${p.colour} &middot; ${l.size}</span></td>
<td align="right" style="${CAP}padding:14px 0;border-top:1px solid #e8e8e8;color:#111111;">${eur(p.price)}</td></tr>`;
  }).join("");

function layout(base: string, { preview, image, alt, title, body, lines, cta, foot }: { preview: string; image?: string; alt?: string; title: string; body: string; lines: Line[]; cta: string; foot: string }) {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${title}</title></head>
<body style="margin:0;padding:0;background:#f6f6f6;">
<div style="display:none;max-height:0;overflow:hidden;">${preview}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#f6f6f6"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="max-width:560px;">
<tr><td align="center" style="${FONT}padding:26px 0;font-size:16px;font-weight:800;letter-spacing:5px;color:#111111;">FOR FAITH</td></tr>
${image ? `<tr><td><img src="${base}${image}" width="560" alt="${alt ?? ""}" style="display:block;width:100%;height:auto;border:0;"></td></tr>` : ""}
<tr><td align="center" style="padding:36px 32px 26px;">
<h1 style="${FONT}margin:0;font-size:24px;line-height:30px;letter-spacing:1.4px;text-transform:uppercase;color:#111111;">${title}</h1>
<div style="${FONT}font-size:15px;line-height:24px;color:#444444;">${body}</div></td></tr>
<tr><td style="padding:0 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${items(base, lines)}</table></td></tr>
<tr><td style="padding:26px 32px 40px;">${button(`${base}/checkout`, cta)}</td></tr>
<tr><td align="center" style="${FONT}padding:22px 32px;border-top:1px solid #e8e8e8;font-size:12px;line-height:19px;color:#767676;">${foot}<br>You asked us to remind you about your cart. <a href="#" style="color:#767676;">Unsubscribe</a></td></tr>
</table></td></tr></table></body></html>`;
}

export function cartEmails(base: string, lines: Line[]): Mail[] {
  const verse = bySlug(lines[0].slug)?.verse;
  const drafts = [
    {
      id: "reminder", when: "1 hour later", subject: "You left something behind", preview: "Your cart is saved.",
      title: "Still here for you", cta: "Return to your cart",
      body: `<p style="margin:16px 0 0;">You left a few pieces in your cart. We saved them, so you can pick up where you stopped.</p>`,
      foot: "Questions about size or delivery? Reply to this email.",
    },
    {
      id: "verse", when: "1 day later", subject: "The verse behind your piece", preview: verse ? `${verse.ref}` : "",
      image: "/images/growth/kitchen-reading.jpg", alt: "Woman in a For Faith hoodie reading a Bible at a kitchen table",
      title: "It carries a verse", cta: "Complete your order",
      body: verse ? `<p style="margin:18px 0 0;font-family:Georgia,serif;font-style:italic;font-size:19px;line-height:28px;color:#111111;">&ldquo;${verse.text}&rdquo;</p><p style="${CAP}margin:10px 0 0;color:#767676;">${verse.ref}</p>` : "",
      foot: `Free express shipping over €150. Returns within 14 days of delivery.`,
    },
    {
      id: "offer", when: "3 days later", subject: "10% off what you left behind", preview: "Use code BACK10 at checkout.",
      title: "10% off your cart", cta: "Use my 10%",
      body: `<p style="margin:16px 0 0;">Your cart is still saved. If you were waiting for a reason, here is one.</p><p style="margin:20px 0 0;"><span style="${FONT}display:inline-block;border:1px dashed #111111;padding:12px 22px;font-size:17px;font-weight:bold;letter-spacing:3px;color:#111111;">BACK10</span></p>`,
      foot: "One code per order. This is the last reminder about this cart.",
    },
  ];
  return drafts.map((d) => ({ id: d.id, when: d.when, subject: d.subject, preview: d.preview, html: layout(base, { ...d, lines }) }));
}
