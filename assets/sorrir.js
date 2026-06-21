// Instituto Sorrir — hi-fi interactions
(function(){
  'use strict';

  // ── text size (acessibilidade p/ público sênior) ──
  var scale = parseFloat(localStorage.getItem('sorrir-text-scale') || '1');
  var root = document.documentElement;
  function applyScale(){ root.style.setProperty('--text-scale', scale); }
  applyScale();
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-text]');
    if(!t) return;
    scale += (t.dataset.text === 'inc' ? 0.1 : -0.1);
    scale = Math.min(1.35, Math.max(0.85, Math.round(scale*100)/100));
    localStorage.setItem('sorrir-text-scale', scale);
    applyScale();
  });

  // ── quiz: single-select ──
  var options = document.querySelectorAll('.option');
  options.forEach(function(opt){
    opt.addEventListener('click', function(){
      options.forEach(function(o){ o.classList.remove('sel'); });
      opt.classList.add('sel');
    });
  });

  // ── faq accordion (<details> handles it; ensure single-open feel) ──
  var items = document.querySelectorAll('.faq-item');
  items.forEach(function(it){
    it.addEventListener('toggle', function(){
      if(it.open){
        items.forEach(function(o){ if(o !== it) o.open = false; });
      }
    });
  });

  // ── floating whatsapp bubble dismiss ──
  var dismiss = document.querySelector('[data-dismiss-bubble]');
  if(dismiss){
    dismiss.addEventListener('click', function(){
      var b = document.querySelector('.wpp-bubble');
      if(b) b.style.display = 'none';
    });
  }

  // ── redirecionamento para número de WhatsApp aleatório ──
  var wppNumbers = [
    '5535999991111', // Exemplo Clínica Varginha Centro
    '5535999992222', // Exemplo Clínica Varginha Jardim
    '5535999993333'  // Exemplo Clínica Varginha Norte
  ];

  var wppTriggers = document.querySelectorAll('.wpp-trigger');
  wppTriggers.forEach(function(trigger){
    trigger.addEventListener('click', function(e){
      e.preventDefault();
      var randomNum = wppNumbers[Math.floor(Math.random() * wppNumbers.length)];
      var message = encodeURIComponent('Olá! Gostaria de agendar uma avaliação gratuita no Instituto Sorrir.');
      var url = 'https://wa.me/' + randomNum + '?text=' + message;
      window.open(url, '_blank');
    });
  });
})();
