/* Fonds d'ecran : uniquement Avengers + licorne (15/12/2026 — demande Frederic). */
(function(){
  window.BG_ALL = function(){
    if (window.AV_BGS && window.AV_BGS.length) return window.AV_BGS.slice();
    return (window.BGS || []).slice();
  };
  var refresh = function(){ try { if (window.setBg) window.setBg(); } catch(e){} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(refresh, 100); });
  else setTimeout(refresh, 300);
})();
