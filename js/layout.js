/* Ortak header + footer: tüm sayfalarda aynı yapıyı garanti eder.
   Şablonun (Elearn) kendi sınıfları kullanılır; sunucu tarafı include yerine istemci tarafı üretim yapılır. */
(function () {
  'use strict';
  var body = document.body;
  var active = body.getAttribute('data-nav') || '';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  window.esc = esc;

  var catLinks = CATEGORIES.map(function (c) {
    return '<li><a href="courses.html?cat=' + c.id + '">' + esc(c.name) + '</a></li>';
  }).join('');
  var unitLinks = UNITS.map(function (u) {
    return '<li><a href="units.html?u=' + u.id + '">' + esc(u.name) + '</a></li>';
  }).join('');

  var mCat = CATEGORIES.map(function (c) { return '<li class="menu_mm msub"><a href="courses.html?cat=' + c.id + '">' + esc(c.name) + '</a></li>'; }).join('');
  var mUnit = UNITS.map(function (u) { return '<li class="menu_mm msub"><a href="units.html?u=' + u.id + '">' + esc(u.name) + '</a></li>'; }).join('');

  function cls(key) { return active === key ? ' class="active"' : ''; }
  function dd(key) { return 'has_sub' + (active === key ? ' active' : ''); }

  var header =
    '<a class="skip_link" href="#main">İçeriğe geç</a>' +
    '<header class="header">' +
      '<div class="top_bar"><div class="top_bar_container"><div class="container"><div class="row"><div class="col">' +
        '<div class="top_bar_content d-flex flex-row align-items-center justify-content-start">' +
          '<ul class="top_bar_contact_list">' +
            '<li><div class="question">Sorunuz mu var?</div></li>' +
            '<li><div><i class="fa fa-phone" aria-hidden="true"></i> ' + esc(SITE.phone) + '</div></li>' +
            '<li><div><i class="fa fa-envelope-o" aria-hidden="true"></i> ' + esc(SITE.email) + '</div></li>' +
          '</ul>' +
          '<div class="top_bar_login ml-auto"><ul>' +
            '<li><a href="admin/login.html"><i class="fa fa-lock" aria-hidden="true"></i> Yönetim Paneli</a></li>' +
          '</ul></div>' +
        '</div>' +
      '</div></div></div></div></div>' +

      '<div class="header_container"><div class="container"><div class="row"><div class="col">' +
        '<div class="header_content d-flex flex-row align-items-center justify-content-start">' +
          '<div class="logo_container"><a href="index.html" aria-label="' + esc(SITE.name) + ' ana sayfa">' +
            '<div class="logo_content d-flex flex-row align-items-end justify-content-start">' +
              '<div class="logo_img"><img src="images/logo.svg" alt=""></div>' +
              '<div class="logo_text">Ef<span class="logo_accent">e-learn</span></div>' +
            '</div></a></div>' +
          '<nav class="main_nav_contaner ml-auto" aria-label="Ana menü">' +
            '<ul class="main_nav">' +
              '<li' + cls('home') + '><a href="index.html">Ana Sayfa</a></li>' +
              '<li class="' + dd('courses') + '"><a href="courses.html" aria-haspopup="true">Eğitimlerimiz <i class="fa fa-angle-down" aria-hidden="true"></i></a>' +
                '<ul class="sub_menu"><li><a href="courses.html">Tüm Eğitimler</a></li>' + catLinks + '</ul></li>' +
              '<li class="' + dd('units') + '"><a href="units.html" aria-haspopup="true">Birimlerimiz <i class="fa fa-angle-down" aria-hidden="true"></i></a>' +
                '<ul class="sub_menu">' + unitLinks + '</ul></li>' +
              '<li' + cls('announcements') + '><a href="announcements.html">Duyurular</a></li>' +
              '<li' + cls('stats') + '><a href="stats.html">Sayılarla Efelearn</a></li>' +
              '<li' + cls('about') + '><a href="about.html">Hakkımızda</a></li>' +
              '<li' + cls('mission') + '><a href="mission.html">Misyon-Vizyon</a></li>' +
              '<li' + cls('contact') + '><a href="contact.html">İletişim</a></li>' +
            '</ul>' +
            '<button type="button" class="search_button" aria-label="Aramayı aç"><i class="fa fa-search" aria-hidden="true"></i></button>' +
            '<button type="button" class="hamburger menu_mm" aria-label="Menüyü aç"><i class="fa fa-bars menu_mm" aria-hidden="true"></i></button>' +
          '</nav>' +
        '</div>' +
      '</div></div></div></div>' +

      '<div class="header_search_container"><div class="container"><div class="row"><div class="col">' +
        '<div class="header_search_content d-flex flex-row align-items-center justify-content-end">' +
          '<form action="courses.html" method="get" class="header_search_form" role="search">' +
            '<label class="sr_only" for="hdr_q">Eğitim ara</label>' +
            '<input type="search" id="hdr_q" name="q" class="search_input" placeholder="Eğitim ara..." required>' +
            '<button class="header_search_button d-flex flex-column align-items-center justify-content-center" aria-label="Ara"><i class="fa fa-search" aria-hidden="true"></i></button>' +
          '</form>' +
        '</div>' +
      '</div></div></div></div>' +
    '</header>' +

    '<div class="menu d-flex flex-column align-items-end justify-content-start text-right menu_mm trans_400">' +
      '<div class="menu_close_container"><div class="menu_close"><div></div><div></div></div></div>' +
      '<div class="search"><form action="courses.html" method="get" class="header_search_form menu_mm">' +
        '<label class="sr_only" for="mm_q">Eğitim ara</label>' +
        '<input type="search" id="mm_q" name="q" class="search_input menu_mm" placeholder="Eğitim ara..." required>' +
        '<button class="header_search_button d-flex flex-column align-items-center justify-content-center menu_mm" aria-label="Ara"><i class="fa fa-search menu_mm" aria-hidden="true"></i></button>' +
      '</form></div>' +
      '<nav class="menu_nav" aria-label="Mobil menü"><ul class="menu_mm">' +
        '<li class="menu_mm"><a href="index.html">Ana Sayfa</a></li>' +
        '<li class="menu_mm"><a href="courses.html">Eğitimlerimiz</a></li>' + mCat +
        '<li class="menu_mm"><a href="units.html">Birimlerimiz</a></li>' + mUnit +
        '<li class="menu_mm"><a href="announcements.html">Duyurular</a></li>' +
        '<li class="menu_mm"><a href="stats.html">Sayılarla Efelearn</a></li>' +
        '<li class="menu_mm"><a href="about.html">Hakkımızda</a></li>' +
        '<li class="menu_mm"><a href="mission.html">Misyon-Vizyon</a></li>' +
        '<li class="menu_mm"><a href="contact.html">İletişim</a></li>' +
        '<li class="menu_mm"><a href="admin/login.html">Yönetim Paneli</a></li>' +
      '</ul></nav>' +
      '<div class="menu_extra">' +
        '<div class="menu_phone"><span class="menu_title">Telefon:</span>' + esc(SITE.phone) + '</div>' +
      '</div>' +
    '</div>';

  var s = SITE.social;
  var footer =
    '<footer class="footer"><div class="container"><div class="row">' +
      '<div class="col-lg-3 footer_col"><div class="footer_about">' +
        '<div class="logo_container"><a href="index.html"><div class="logo_content d-flex flex-row align-items-end justify-content-start">' +
          '<div class="logo_img"><img src="images/logo.svg" alt=""></div><div class="logo_text">Ef<span class="logo_accent">e-learn</span></div></div></a></div>' +
        '<div class="footer_about_text"><p>Efelearn; yazılım, veri, yabancı dil ve tasarım kurslarını çevrimiçi sunan bir eğitim platformudur.</p></div>' +
        '<div class="footer_social"><ul>' +
          '<li><a href="' + s.instagram + '" target="_blank" rel="noopener" aria-label="Instagram"><i class="fa fa-instagram" aria-hidden="true"></i></a></li>' +
          '<li><a href="' + s.facebook + '" target="_blank" rel="noopener" aria-label="Facebook"><i class="fa fa-facebook" aria-hidden="true"></i></a></li>' +
          '<li><a href="' + s.twitter + '" target="_blank" rel="noopener" aria-label="Twitter"><i class="fa fa-twitter" aria-hidden="true"></i></a></li>' +
          '<li><a href="' + s.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa fa-linkedin" aria-hidden="true"></i></a></li>' +
          '<li><a href="' + s.youtube + '" target="_blank" rel="noopener" aria-label="YouTube"><i class="fa fa-youtube-play" aria-hidden="true"></i></a></li>' +
        '</ul></div>' +
      '</div></div>' +

      '<div class="col-lg-2 col-md-6 footer_col"><div class="footer_links"><div class="footer_title">Hızlı Menü</div><ul class="footer_list">' +
        '<li><a href="index.html">Ana Sayfa</a></li><li><a href="about.html">Hakkımızda</a></li><li><a href="mission.html">Misyon-Vizyon</a></li>' +
        '<li><a href="announcements.html">Duyurular</a></li><li><a href="stats.html">Sayılarla Efelearn</a></li><li><a href="contact.html">İletişim</a></li>' +
      '</ul></div></div>' +

      '<div class="col-lg-2 col-md-6 footer_col"><div class="footer_links"><div class="footer_title">Eğitimlerimiz</div><ul class="footer_list">' +
        catLinks + '<li><a href="units.html">Birimlerimiz</a></li>' +
      '</ul></div></div>' +

      '<div class="col-lg-5 footer_col"><div class="row">' +
        '<div class="col-md-5 footer_sub"><div class="footer_contact"><div class="footer_title">İletişim</div><div class="footer_contact_info">' +
          '<div class="footer_contact_item"><div class="footer_contact_title">Adres:</div><div class="footer_contact_line">' + esc(SITE.address) + '</div></div>' +
          '<div class="footer_contact_item"><div class="footer_contact_title">Telefon:</div><div class="footer_contact_line"><a href="tel:+902625550123">' + esc(SITE.phone) + '</a></div></div>' +
          '<div class="footer_contact_item"><div class="footer_contact_title">E-posta:</div><div class="footer_contact_line">' + esc(SITE.email) + '</div></div>' +
        '</div></div></div>' +
        '<div class="col-md-7 footer_sub"><div class="footer_title">Konum</div>' +
          '<div class="footer_map"><iframe title="Efelearn konumu - Google Haritalar" src="https://www.google.com/maps?q=Kocaeli+%C3%9Cniversitesi+Umuttepe+Kamp%C3%BCs%C3%BC&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>' +
        '</div>' +
      '</div></div>' +
    '</div>' +
    '<div class="row"><div class="col"><div class="footer_bottom">' +
      '<div>&copy; ' + new Date().getFullYear() + ' ' + esc(SITE.name) + '. Tüm hakları saklıdır. | Web tasarım: <strong>' + esc(SITE.designer) + '</strong></div>' +
      '<div class="copyright">Şablon: Elearn, <a href="https://colorlib.com" target="_blank" rel="noopener">Colorlib</a> (CC BY 3.0) - ThemeWagon</div>' +
    '</div></div></div>' +
    '</div></footer>';

  var h = document.getElementById('ak-header');
  var f = document.getElementById('ak-footer');
  if (h) { h.outerHTML = header; }
  if (f) { f.outerHTML = footer; }

  /* Klavye için alt menü: odak içindeyken açık kalsın */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var open = document.querySelector('.main_nav li.has_sub.open');
      if (open) { open.classList.remove('open'); }
    }
  });
  document.querySelectorAll('.main_nav li.has_sub > a').forEach(function (a) {
    a.addEventListener('focus', function () { a.parentNode.classList.add('open'); });
  });
  document.querySelectorAll('.main_nav li.has_sub').forEach(function (li) {
    li.addEventListener('focusout', function (e) {
      if (!li.contains(e.relatedTarget)) { li.classList.remove('open'); }
    });
  });

  /* Kaydırınca beliren öğeler (mikro animasyon) */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.initReveal = function () {
    var els = document.querySelectorAll('.reveal:not(.in)');
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  };
})();
