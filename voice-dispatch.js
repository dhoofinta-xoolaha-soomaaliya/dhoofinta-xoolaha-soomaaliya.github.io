// voice-dispatch.js - 100% la jaan qaadaya Supabase code-ka kore
// Design-ka waxba kama beddelo

const SUPABASE_URL = "https://nukkauhdtfihkllhillc.supabase.co";
const SUPABASE_ANON_KEY = "ANON_KEY_GAAGA_HALKAN_GELI"; // <-- Halkan geli eyJ... ka Show anon key
const FORMSPREE_ID = "mqpbpeek"; // ✅ ID-gaagii dhabta ah

async function sendVoiceOrder({ voicePath, sellerWhatsapp, sellerEmail, buyerName, orderId }) {
  try {
    // 1. WhatsApp - Supabase (Owner + Seller)
    const waRes = await fetch(SUPABASE_URL + "/functions/v1/whatsapp-voice-dispatch", {
      method: "POST",
      headers: { "Content-Type": "application/json", "apikey": SUPABASE_ANON_KEY },
      body: JSON.stringify({
        voice_path: voicePath,
        seller_whatsapp: sellerWhatsapp,
        seller_email: sellerEmail,
        buyer_name: buyerName,
        order_id: orderId
      })
    });
    const waData = await waRes.json();
    console.log("WhatsApp:", waData);

    // 2. Email - Formspree (Owner + CC Seller)
    if (sellerEmail) {
      const form = new FormData();
      form.append("buyer_name", buyerName);
      form.append("order_id", orderId);
      form.append("seller_whatsapp", sellerWhatsapp);
      form.append("seller_email", sellerEmail);
      form.append("voice_path", voicePath);
      form.append("_subject", "Dalab Cusub - " + buyerName);
      form.append("_cc", sellerEmail);
      await fetch("https://formspree.io/f/" + FORMSPREE_ID, {
        method: "POST", body: form, headers: { "Accept": "application/json" }
      });
    }
    return waData;
  } catch (e) {
    console.error("Voice dispatch error:", e);
    return { ok: false, error: String(e) };
  }
}

// ISKU XIRKA OTOMAATIGA AH
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  if (!form) return;
  form.addEventListener("submit", async () => {
    const fd = new FormData(form);
    const data = {
      voicePath: fd.get("voice_path") || window.lastVoicePath || "",
      sellerWhatsapp: fd.get("seller_whatsapp") || fd.get("seller_phone") || "",
      sellerEmail: fd.get("seller_email") || "",
      buyerName: fd.get("buyer_name") || fd.get("name") || "Macmiil",
      orderId: fd.get("order_id") || ("ORD-" + Date.now())
    };
    if (data.voicePath && data.sellerWhatsapp) {
      sendVoiceOrder(data);
    }
  });
});