const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FROM_ADDRESS = 'TILA Web <no-reply@tilalogistica.com>';
const TO_ADDRESS = 'contacto@tilalogistica.com';

const LIMITS = {
  nombre: 100,
  empresa: 150,
  email: 254,
  tipo: 50,
  mensaje: 3000
};

function sanitizeText(value, options) {
  var allowNewlines = (options && options.allowNewlines) || false;
  var maxLength = (options && options.maxLength) || 500;
  if (typeof value !== 'string') return '';
  var clean = '';
  for (var i = 0; i < value.length; i++) {
    var code = value.charCodeAt(i);
    var ch = value[i];
    if (ch === '<' || ch === '>') continue;
    var isControlChar = code < 32 || code === 127;
    if (isControlChar) {
      var isAllowedNewline = allowNewlines && (code === 10 || code === 13);
      if (!isAllowedNewline) continue;
    }
    clean += ch;
  }
  return clean.trim().slice(0, maxLength);
}

function escapeHtml(value) {
  return String(value)
    .split('&').join('&amp;')
    .split('"').join('&quot;')
    .split("'").join('&#39;');
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Método no permitido.' });
  }

  const contentType = req.headers['content-type'] || '';
  if (!contentType.includes('application/json')) {
    return res.status(400).json({ ok: false, error: 'Formato de solicitud inválido.' });
  }

  let payload = req.body;
  if (typeof payload === 'string') {
    try {
      payload = JSON.parse(payload);
    } catch (parseErr) {
      return res.status(400).json({ ok: false, error: 'JSON inválido.' });
    }
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return res.status(400).json({ ok: false, error: 'Solicitud inválida.' });
  }

  const nombre = sanitizeText(payload.nombre, { maxLength: LIMITS.nombre });
  const empresa = sanitizeText(payload.empresa, { maxLength: LIMITS.empresa });
  const email = sanitizeText(payload.email, { maxLength: LIMITS.email });
  const tipo = sanitizeText(payload.tipo, { maxLength: LIMITS.tipo });
  const mensaje = sanitizeText(payload.mensaje, { allowNewlines: true, maxLength: LIMITS.mensaje });

  if (!nombre || !email || !mensaje || !EMAIL_REGEX.test(email)) {
    return res.status(400).json({ ok: false, error: 'Revisá los campos del formulario e intentá nuevamente.' });
  }

  if (!process.env.RESEND_API_KEY) {
    console.error('Falta configurar RESEND_API_KEY en el entorno de Vercel.');
    return res.status(500).json({ ok: false, error: 'No se pudo enviar el mensaje. Intentá nuevamente más tarde.' });
  }

  const subject = `Nueva consulta desde TILA Web — ${nombre}`;

  const text = [
    `Nombre: ${nombre}`,
    `Empresa: ${empresa || 'No especificado'}`,
    `Email: ${email}`,
    `Tipo: ${tipo || 'No especificado'}`,
    '',
    'Mensaje:',
    mensaje
  ].join('\n');

  const html = `
    <div style="font-family:Arial,sans-serif;font-size:14px;color:#111;line-height:1.6">
      <h2 style="color:#111">Nueva consulta desde TILA Web</h2>
      <p><strong>Nombre:</strong> ${escapeHtml(nombre)}</p>
      <p><strong>Empresa:</strong> ${escapeHtml(empresa) || 'No especificado'}</p>
      <p><strong>Email:</strong> ${escapeHtml(email)}</p>
      <p><strong>Tipo:</strong> ${escapeHtml(tipo) || 'No especificado'}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${escapeHtml(mensaje).split('\n').join('<br>')}</p>
    </div>
  `;

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [TO_ADDRESS],
        reply_to: email,
        subject: subject,
        text: text,
        html: html
      })
    });

    if (!resendResponse.ok) {
      let details = '';
      try {
        details = await resendResponse.text();
      } catch (readErr) {
        details = '';
      }
      console.error('Error de Resend', resendResponse.status, details);
      return res.status(502).json({ ok: false, error: 'No se pudo enviar el mensaje. Intentá nuevamente más tarde.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Error inesperado al enviar el correo de contacto', err);
    return res.status(500).json({ ok: false, error: 'Ocurrió un error inesperado. Intentá nuevamente más tarde.' });
  }
};
