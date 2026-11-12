/* ============================================================
   SETTINGS — the only part you need to edit
   ------------------------------------------------------------
   PHOTOS: put the picture files in folders next to this page
   (photos/ and gallery/) and write their paths below, e.g.
       photos:  ["photos/1.jpg", "photos/2.jpg", "", "", ""]
   Slots left as "" are hidden: no empty frames are shown, and
   the whole gallery stays hidden until at least one is filled.

   RSVP: write a number with country code, e.g. "+91 98100 00000".
   Leave "" to hide that button.

   HINDI: the Hindi wording is in the LANGUAGE block, just above
   the three.js script, under window.WEDDING_HINDI.
   ============================================================ */
window.WEDDING_MEDIA = {
  photos:  ["", "", "", "", ""],   /* Our Journey: 2016, 2018, 2021, 2024, 2026 */
  gallery: ["", "", "", "", "", ""]
};
window.WEDDING_RSVP = {
  phone:    "",   /* shows a "Call" button */
  whatsapp: "",   /* shows a "Reply on WhatsApp" button */
  message:  "Hello! I'll be attending Tushar & Uma's reception on 27 November.",
  /* the same message, sent when the guest chose Hindi on the cover */
  message_hi: "नमस्ते! 27 नवंबर को तुषार और उमा के रिसेप्शन में मेरी उपस्थिति पक्की है।"
};

/* hide empty photo slots and add the RSVP buttons (runs before the page script) */
(function(){
  var media = window.WEDDING_MEDIA || {};
  function has(group, i){ var a = media[group] || []; return !!(a[i] && String(a[i]).trim()); }

  document.querySelectorAll('.jp-item').forEach(function(item){
    var fig = item.querySelector('.jp-photo');
    if(!fig) return;
    if(!has('photos', Number(fig.getAttribute('data-photo')) - 1)){
      var m = item.querySelector('.jp-media'); if(m) m.remove();
      item.classList.add('no-photo');
    }
  });

  var cards = document.querySelectorAll('#galTrack .gal-card'), kept = 0;
  cards.forEach(function(card){
    if(has('gallery', Number(card.getAttribute('data-photo')) - 1)) kept++;
    else card.remove();
  });
  if(!kept){ var g = document.getElementById('gallery'); if(g) g.remove(); }
  else if(kept === 1){ document.querySelectorAll('.gal-nav, #galDots, .gal-hint').forEach(function(e){ e.style.display = 'none'; }); }

  var r = window.WEDDING_RSVP || {}, row = document.getElementById('rsvpActions');
  if(!row) return;
  function digits(v){ return String(v || '').replace(/[^0-9]/g, ''); }
  var html = '';
  if(digits(r.whatsapp)) html += '<a class="btn" data-i18n="rsvp_whatsapp" data-wa="' + digits(r.whatsapp) + '" href="https://wa.me/' + digits(r.whatsapp) +
      '?text=' + encodeURIComponent(r.message || '') + '" target="_blank" rel="noopener">Reply on WhatsApp</a>';
  if(digits(r.phone)) html += '<a class="btn btn--ghost" data-i18n="rsvp_call" href="tel:+' + digits(r.phone) + '">Call</a>';
  if(html){ row.innerHTML = html; row.hidden = false; if(window.WeddingLang) window.WeddingLang.refresh(); }
})();
