const express = require('express');
const axios = require('axios');
const app = express();
app.use(express.json());

const TOKEN = process.env.WHATSAPP_TOKEN; // Token-ka joogtada ah
const PHONE_ID = process.env.PHONE_NUMBER_ID; // 1333875486479051
const VERIFY_TOKEN = process.env.VERIFY_TOKEN; // bosaso123

// 1. Meta oo xaqiijinaya Webhook-ka
app.get('/webhook', (req, res) => {
  if (req.query['hub.verify_token'] === VERIFY_TOKEN) {
    return res.send(req.query['hub.challenge']);
  }
  res.sendStatus(403);
});

// 2. Fariin soo gasha -> Jawaab
app.post('/webhook', async (req, res) => {
  res.sendStatus(200);
  try {
    const msg = req.body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (!msg) return;
    const from = msg.from;
    const text = msg.text?.body?.toLowerCase() || '';

    let reply = '';

    if (text.includes('salam') || text.includes('hello') || text.includes('asc')) {
      reply = `Assalamu alaikum! 👋\nKu soo dhawoow *Bosaso Livestock Export* 🐪🐐🐄\n\nDooro:\n1️⃣ Qiimaha Xoolaha\n2️⃣ Dalab cusub\n3️⃣ La hadal shaqaale\n\nQor 1, 2 ama 3`;
    } else if (text === '1') {
      reply = `*QIIMAHA MAANTA:*\n🐐 Ari: $...\n🐪 Geel: $...\n🐄 Lo': $...\n\nDalab, qor 2`;
    } else if (text === '2') {
      reply = `Fadlan ii soo dir:\n👤 Magacaaga\n📍 Magaaladaada\n🐐 Nooca & Tirada xoolaha\n\nShaqaale ayaa kula soo xiriiri doona Insha Allah.`;
    } else if (text === '3') {
      reply = `Waan ku xirayaa shaqaale... Fadlan sug. Qor lambarkaaga haddii aad degdegto.`;
    } else {
      reply = `Mahadsanid! Qor *Salam* si aan kuu caawiyo. Bosaso Livestock Export 🐪`;
    }

    await axios.post(`https://graph.facebook.com/v21.0/${PHONE_ID}/messages`, {
      messaging_product: 'whatsapp',
      to: from,
      text: { body: reply }
    }, { headers: { Authorization: `Bearer ${TOKEN}` } });

  } catch (e) { console.log(e.response?.data || e.message); }
});

app.get('/', (req,res)=> res.send('Bosaso Bot waa shaqeynayaa ✅'));
app.listen(process.env.PORT || 3000, ()=> console.log('Bot waa shaqeynayaa'));