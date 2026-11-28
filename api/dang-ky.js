// Nhận form đăng ký trên Cổng AI → gửi tin vào bot Telegram của anh Phong.
// Mã bot KHÔNG nằm ở đây: đặt trong Vercel → Settings → Environment Variables:
//   TELEGRAM_BOT_TOKEN  (anh tự dán)      TELEGRAM_CHAT_ID  (số chat của anh)
// Không lưu thông tin khách ở đâu cả, chỉ chuyển tiếp 1 tin nhắn.

const cat = (s, n) => String(s ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.status(405).json({ ok: false, loi: 'Chỉ nhận POST' }); return; }

  let b = req.body;
  if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};

  // Ô bẫy: người thật không thấy ô này, máy spam hay điền vào → giả vờ thành công, không gửi.
  if (cat(b.website, 100)) { res.status(200).json({ ok: true }); return; }

  const ten = cat(b.ten, 80), truong = cat(b.truong, 120), zalo = cat(b.zalo, 20).replace(/\s/g, '');
  const goi = cat(b.goi, 80), nhuCau = cat(b.nhuCau, 600);
  if (!ten || !/^0\d{9}$/.test(zalo)) { res.status(400).json({ ok: false, loi: 'Thiếu họ tên hoặc số Zalo chưa đúng' }); return; }

  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) { res.status(503).json({ ok: false, loi: 'Chưa cài bot' }); return; }

  const gio = new Date().toLocaleString('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh' });
  const text = [
    '🔔 ĐĂNG KÝ MỚI – Cổng Nhật Phong AI',
    `👤 ${ten}`,
    truong && `🏫 ${truong}`,
    `📱 Zalo: ${zalo}  →  https://zalo.me/${zalo}`,
    goi && `📦 Quan tâm: ${goi}`,
    nhuCau && `📝 ${nhuCau}`,
    `🕒 ${gio}`
  ].filter(Boolean).join('\n');

  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chat, text, disable_web_page_preview: true })
    });
    const d = await r.json().catch(() => ({}));
    if (!d.ok) { res.status(502).json({ ok: false, loi: 'Telegram không nhận' }); return; }
    res.status(200).json({ ok: true });
  } catch (e) {
    res.status(502).json({ ok: false, loi: 'Không gửi được' });
  }
};
