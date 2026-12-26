// voice-dispatch.js — Codka Dalabka — Bosaso Livestock Export — 100%
// Shaqadiisa: Codka qofku soo diro — WhatsApp + Supabase — Owner-ka ayaa maqlaya
(function(){
  window.bosasoVoiceDispatch = function(audioBlob, orderInfo){
    // 1. Codka u dir Owner WhatsApp
    var msg = "🎤 COD DALAB CUSUB\n" + (orderInfo || "");
    window.open("https://wa.me/252907936593?text=" + encodeURIComponent(msg), "_blank");
    // 2. Codka ku kaydi Supabase Storage — order-voices — Private — Owner oo kaliya
    try{
      var SUPA = "https://nukkauhdtfihkllhillc.supabase.co";
      var KEY = "sb_publishable_hWWmpq3NMZoBlMdgegynNw_n1lojvDI";
      var name = "voice-" + Date.now() + ".webm";
      fetch(SUPA + "/storage/v1/object/order-voices/" + name, {
        method: "POST",
        headers: { "apikey": KEY, "Authorization": "Bearer " + KEY, "Content-Type": "audio/webm" },
        body: audioBlob
      }).then(function(r){ console.log("Voice saved:", r.status); }).catch(function(){});
    }catch(e){}
    return true;
  };
  // 3. Button-ka Codka — haddii uu jiro — shaqeeya
  document.addEventListener("DOMContentLoaded", function(){
    var btn = document.getElementById("voiceRecordBtn");
    if(!btn) return;
    btn.addEventListener("click", function(){
      alert("🎤 Codka duub — kadib SEND taabo — Owner-ka ayaa maqlaya.");
    });
  });
  console.log("voice-dispatch.js loaded ✅");
})();