/* 既存の予約管理用Apps Scriptの公開URL（/execまで）を、この行だけに貼り付けてください。
   管理キー、LINEトークン、問診チケットは入れないでください。 */
const WEB_BOOKING_URL = "https://script.google.com/macros/s/AKfycbzNPGuRQEIje-8Rz11Kb-XfqOgAXs5UVmsul7IvrorufBoZuG6GamW_g5jbjHRjjcEb/exec";

(() => {
  const pending = document.getElementById("web-pending");
  const raw = WEB_BOOKING_URL.trim();
  const valid = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(raw);
  document.querySelectorAll("[data-web-link]").forEach(link => {
    if(valid){
      link.href=raw+"?view=web";
      link.target="_blank";
      link.rel="noopener noreferrer";
    }else{
      link.href="#web-pending";
      link.addEventListener("click",event=>{
        event.preventDefault();
        if(pending){
          pending.hidden=false;
          pending.scrollIntoView({block:"center"});
        }
      });
    }
  });
  if(valid&&pending)pending.hidden=true;
})();
