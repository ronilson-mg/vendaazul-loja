export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, erro: 'metodo' });
  }
  const corpo = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  if (corpo.website) return res.status(200).json({ ok: true });
  const nome = String(corpo.nome || '').trim();
  const whatsappDigitos = String(corpo.whatsapp || '').replace(/\D/g, '');
  const email = String(corpo.email || '').trim().toLowerCase();
  const consentimento = corpo.consentimento === true;
  const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  const whatsappValido = whatsappDigitos.length >= 10 && whatsappDigitos.length <= 13;
  if (nome.length < 2 || nome.length > 120 || !whatsappValido || !emailValido || !consentimento) {
    return res.status(400).json({ ok: false, erro: 'dados' });
  }
  if (!process.env.LEAD_WEBHOOK_URL || !process.env.LEAD_TOKEN) {
    return res.status(500).json({ ok: false, erro: 'configuracao' });
  }
  try {
    const resposta = await fetch(process.env.LEAD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        token: process.env.LEAD_TOKEN,
        nome,
        whatsapp: whatsappDigitos,
        email,
        consentimento,
        origem: 'checklist.vendaazul.com.br'
      })
    });
    const resultado = await resposta.json().catch(() => null);
    if (!resposta.ok || !resultado || resultado.ok !== true) {
      return res.status(502).json({ ok: false, erro: 'destino' });
    }
    return res.status(200).json({ ok: true });
  } catch (erro) {
    return res.status(502).json({ ok: false, erro: 'destino' });
  }
}
