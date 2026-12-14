/* Efelearn - genel sayfa mantığı (sunucusuz). Veriler data.js / localStorage'dan gelir. */
(function ($) {
  'use strict';
  var page = document.body.getAttribute('data-page');
  var qs = new URLSearchParams(location.search);
  var TEACHERS = ['images/teacher_1.jpg', 'images/teacher_2.jpg', 'images/teacher_3.jpg', 'images/teacher_4.jpg', 'images/teacher_5.jpg', 'images/teacher_6.jpg'];

  function money(n) { return Number(n).toLocaleString('tr-TR') + ' ₺'; }
  function fdate(d) {
    var t = new Date(d + 'T00:00:00');
    return isNaN(t) ? d : t.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function teacherImg(c) { return TEACHERS[(c.id || 0) % TEACHERS.length]; }
  function nl2p(t) { return '<p>' + esc(t).replace(/\n+/g, '</p><p>') + '</p>'; }
  window.akMoney = money; window.akDate = fdate;

  /* ---------- Sayfa başlığı (hero) ---------- */
  var heroEl = document.getElementById('ak-hero');
  if (heroEl) {
    var title = heroEl.getAttribute('data-title');
    var crumbs = (heroEl.getAttribute('data-crumbs') || '').split('|').filter(Boolean);
    var crumbHtml = '<li><a href="index.html">Ana Sayfa</a></li>' + crumbs.map(function (c) {
      var p = c.split('>');
      return p[1] ? '<li><a href="' + p[1] + '">' + esc(p[0]) + '</a></li>' : '<li aria-current="page">' + esc(p[0]) + '</li>';
    }).join('');
    heroEl.outerHTML =
      '<div class="home"><div class="home_background parallax_background parallax-window" data-parallax="scroll" data-image-src="' + heroEl.getAttribute('data-img') + '" data-speed="0.8"></div>' +
      '<div class="home_container"><div class="container"><div class="row"><div class="col"><div class="home_content text-center">' +
      '<h1 class="home_title">' + esc(title) + '</h1><nav aria-label="Sayfa yolu" class="breadcrumbs"><ul>' + crumbHtml + '</ul></nav>' +
      '</div></div></div></div></div></div>';
  }

  /* ---------- Eğitim kartı ---------- */
  function courseCard(c) {
    var cat = Store.category(c.category);
    var badge = c.oldPrice ? 'İndirimli' : (c.featured ? 'Öne Çıkan' : (cat ? cat.name : 'Eğitim'));
    return '<div class="course">' +
      '<div class="course_image"><a href="course.html?id=' + c.id + '" tabindex="-1" aria-hidden="true"><img src="' + esc(c.image) + '" alt="' + esc(c.title) + ' görseli" loading="lazy"></a></div>' +
      '<div class="course_body">' +
        '<div class="course_header d-flex flex-row align-items-center justify-content-start">' +
          '<div class="course_tag"><a href="courses.html?cat=' + esc(c.category) + '">' + esc(badge) + '</a></div>' +
          '<div class="course_price ml-auto">' + (c.oldPrice ? '<s class="old_price">' + money(c.oldPrice) + '</s> ' : '') + '<span>' + money(c.price) + '</span></div>' +
        '</div>' +
        '<div class="course_title"><h3><a href="course.html?id=' + c.id + '">' + esc(c.title) + '</a></h3></div>' +
        '<div class="course_text">' + esc(c.short) + '</div>' +
        '<div class="course_footer d-flex align-items-center justify-content-start">' +
          '<div class="course_author_image"><img src="' + teacherImg(c) + '" alt=""></div>' +
          '<div class="course_author_name">' + esc(c.instructor) + '</div>' +
          '<div class="course_sales ml-auto"><i class="fa fa-star" aria-hidden="true"></i> <span>' + esc(c.rating) + '</span></div>' +
        '</div>' +
      '</div></div>';
  }

  /* ---------- Duyuru modalı ---------- */
  function attachHtml(list) {
    if (!list || !list.length) { return ''; }
    var imgs = list.filter(function (a) { return /^image\//.test(a.type); });
    var files = list.filter(function (a) { return !/^image\//.test(a.type); });
    var h = '';
    imgs.forEach(function (a) { h += '<img class="modal_img" src="' + a.data + '" alt="' + esc(a.name) + '">'; });
    if (files.length) {
      h += '<div class="modal_files"><strong>Ekler</strong><ul>';
      files.forEach(function (a) {
        var ic = /pdf/.test(a.type) ? 'fa-file-pdf-o' : 'fa-file-word-o';
        h += '<li><a href="' + a.data + '" download="' + esc(a.name) + '"><i class="fa ' + ic + '" aria-hidden="true"></i> ' + esc(a.name) + '</a></li>';
      });
      h += '</ul></div>';
    }
    return h;
  }
  function ensureModal() {
    if (document.getElementById('annModal')) { return; }
    $('body').append(
      '<div class="modal fade" id="annModal" tabindex="-1" role="dialog" aria-labelledby="annTitle" aria-hidden="true">' +
      '<div class="modal-dialog modal-lg modal-dialog-centered" role="document"><div class="modal-content">' +
      '<div class="modal-header"><div><span class="ann_tag" id="annTag"></span><h2 class="modal-title" id="annTitle"></h2><div class="ann_date" id="annDate"></div></div>' +
      '<button type="button" class="close" data-dismiss="modal" aria-label="Kapat"><span aria-hidden="true">&times;</span></button></div>' +
      '<div class="modal-body" id="annBody"></div>' +
      '<div class="modal-footer"><button type="button" class="btn btn-ak" data-dismiss="modal">Kapat</button></div>' +
      '</div></div></div>');
  }
  function openAnn(id, opener) {
    var a = Store.announcements().filter(function (x) { return String(x.id) === String(id); })[0];
    if (!a) { return; }
    ensureModal();
    $('#annTag').text(a.tag || 'Duyuru');
    $('#annTitle').text(a.title);
    $('#annDate').text(fdate(a.date));
    $('#annBody').html(nl2p(a.content) + attachHtml(a.attachments));
    var $m = $('#annModal');
    $m.one('hidden.bs.modal', function () { if (opener) { $(opener).trigger('focus'); } });
    $m.modal('show');
  }
  function annItem(a) {
    var day = new Date(a.date + 'T00:00:00');
    var attach = (a.attachments && a.attachments.length) ? '<span class="ann_clip" title="Ek dosya var"><i class="fa fa-paperclip" aria-hidden="true"></i> ' + a.attachments.length + ' ek</span>' : '';
    return '<button type="button" class="ann_item reveal" data-ann="' + a.id + '" aria-haspopup="dialog">' +
      '<span class="ann_date_box"><b>' + (isNaN(day) ? '' : day.getDate()) + '</b><small>' + (isNaN(day) ? '' : day.toLocaleDateString('tr-TR', { month: 'short' })) + '</small></span>' +
      '<span class="ann_main"><span class="ann_tag">' + esc(a.tag || 'Duyuru') + '</span><span class="ann_title">' + esc(a.title) + '</span>' +
      '<span class="ann_excerpt">' + esc((a.content || '').slice(0, 110)) + '…</span></span>' + attach +
      '<span class="ann_go" aria-hidden="true"><i class="fa fa-angle-right"></i></span></button>';
  }
  $(document).on('click', '[data-ann]', function () { openAnn($(this).attr('data-ann'), this); });

  /* ---------- Sayfalar ---------- */
  var pages = {};

  pages.home = function () {
    var courses = Store.all('courses');
    var featured = courses.filter(function (c) { return c.featured; });
    if (featured.length < 3) { featured = courses.slice(0, 3); }
    var bg = ['images/index.jpg', 'images/courses.jpg', 'images/about.jpg', 'images/tab.jpg'];

    $('.home_slider').html(featured.map(function (c, i) {
      return '<div class="owl-item"><a class="slide_link" href="course.html?id=' + c.id + '" aria-label="' + esc(c.title) + ' eğitim detayına git">' +
        '<div class="home_slider_background" style="background-image:url(' + bg[i % bg.length] + ')"></div>' +
        '<div class="home_container"><div class="container"><div class="row"><div class="col"><div class="home_content text-center">' +
          '<div class="slide_badge">' + esc((Store.category(c.category) || {}).name || 'Eğitim') + '</div>' +
          '<h2 class="home_title">' + esc(c.title) + '</h2>' +
          '<div class="home_subtitle">' + esc(c.short) + '</div>' +
          '<div class="slide_meta"><span><i class="fa fa-clock-o" aria-hidden="true"></i> ' + esc(c.duration) + '</span><span><i class="fa fa-signal" aria-hidden="true"></i> ' + esc(c.level) + '</span><span class="slide_price">' + money(c.price) + '</span></div>' +
          '<span class="slide_cta">Detayları incele <i class="fa fa-angle-right" aria-hidden="true"></i></span>' +
        '</div></div></div></div></div></a></div>';
    }).join(''));

    $('.courses_slider').html(courses.map(function (c) { return '<div class="owl-item">' + courseCard(c) + '</div>'; }).join(''));

    var anns = Store.announcements().slice(0, 5);
    $('#ann_list').html(anns.map(annItem).join(''));
  };

  pages.courses = function () {
    var cat = qs.get('cat') || '', q = (qs.get('q') || '').trim(), level = qs.get('level') || '';
    var $f = $('#cat_filters');
    $f.html('<a class="filter_pill' + (cat ? '' : ' active') + '" href="courses.html">Tümü</a>' + CATEGORIES.map(function (c) {
      return '<a class="filter_pill' + (cat === c.id ? ' active' : '') + '" href="courses.html?cat=' + c.id + '"><i class="fa ' + c.icon + '" aria-hidden="true"></i> ' + esc(c.name) + '</a>';
    }).join(''));
    $('#q').val(q); $('#level').val(level); $('#cat_hidden').val(cat);
    var list = Store.all('courses').filter(function (c) {
      return (!cat || c.category === cat) && (!level || c.level === level) &&
        (!q || (c.title + ' ' + c.short + ' ' + c.instructor).toLowerCase().indexOf(q.toLowerCase()) > -1);
    });
    var c = Store.category(cat);
    if (c) { $('#courses_heading').text(c.name); }
    $('#result_count').text(list.length + ' eğitim bulundu');
    $('#course_grid').html(list.length ? list.map(function (x) { return '<div class="col-lg-4 col-md-6 mb-4 reveal">' + courseCard(x) + '</div>'; }).join('')
      : '<div class="col"><p class="empty_state">Aramanıza uygun eğitim bulunamadı. <a href="courses.html">Tüm eğitimleri gör</a></p></div>');
  };

  pages.course = function () {
    var c = Store.course(qs.get('id'));
    if (!c) { $('#course_detail').html('<div class="container"><p class="empty_state">Eğitim bulunamadı. <a href="courses.html">Eğitim listesine dön</a></p></div>'); return; }
    var cat = Store.category(c.category);
    document.title = c.title + ' | Efelearn';
    var others = Store.all('courses').filter(function (x) { return x.id !== c.id && x.category === c.category; }).slice(0, 3);
    $('#course_detail').html(
      '<div class="container"><div class="row">' +
      '<div class="col-lg-8">' +
        '<div class="detail_img"><img src="' + esc(c.image) + '" alt="' + esc(c.title) + ' görseli"></div>' +
        '<span class="ann_tag">' + esc(cat ? cat.name : '') + '</span>' +
        '<h2 class="detail_title">' + esc(c.title) + '</h2>' +
        '<div class="detail_meta"><span><i class="fa fa-user" aria-hidden="true"></i> ' + esc(c.instructor) + '</span><span><i class="fa fa-star" aria-hidden="true"></i> ' + esc(c.rating) + ' puan</span><span><i class="fa fa-users" aria-hidden="true"></i> ' + Number(c.students).toLocaleString('tr-TR') + ' öğrenci</span></div>' +
        '<h3 class="detail_h">Eğitim Açıklaması</h3>' + nl2p(c.description) +
        '<h3 class="detail_h">Eğitim Özellikleri</h3><ul class="check_list">' + (c.features || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>' +
      '</div>' +
      '<aside class="col-lg-4" aria-label="Eğitim bilgileri"><div class="detail_card">' +
        '<div class="detail_price">' + (c.oldPrice ? '<s>' + money(c.oldPrice) + '</s>' : '') + '<span>' + money(c.price) + '</span></div>' +
        '<ul class="detail_facts">' +
          '<li><span>Süre</span><b>' + esc(c.duration) + '</b></li><li><span>Seviye</span><b>' + esc(c.level) + '</b></li>' +
          '<li><span>Eğitmen</span><b>' + esc(c.instructor) + '</b></li><li><span>Sertifika</span><b>Var</b></li><li><span>Dil</span><b>Türkçe</b></li>' +
        '</ul>' +
        '<a class="btn btn-ak btn-block" href="kayit.html?id=' + c.id + '">Kayıt Talebi Oluştur</a>' +
        '<a class="btn btn-ak-outline btn-block" href="courses.html?cat=' + esc(c.category) + '">Benzer Eğitimler</a>' +
      '</div></aside></div>' +
      (others.length ? '<div class="row mt-5"><div class="col"><h3 class="detail_h">Bu kategorideki diğer eğitimler</h3></div></div><div class="row">' + others.map(function (x) { return '<div class="col-lg-4 col-md-6 mb-4">' + courseCard(x) + '</div>'; }).join('') + '</div>' : '') +
      '</div>');
  };

  pages.announcements = function () {
    $('#all_ann').html(Store.announcements().map(annItem).join(''));
    var id = qs.get('id'); if (id) { openAnn(id); }
  };

  pages.units = function () {
    var id = qs.get('u');
    var u = UNITS.filter(function (x) { return x.id === id; })[0];
    var tabs = '<div class="filter_bar">' + UNITS.map(function (x) {
      return '<a class="filter_pill' + (u && u.id === x.id ? ' active' : '') + '" href="units.html?u=' + x.id + '"><i class="fa ' + x.icon + '" aria-hidden="true"></i> ' + esc(x.name) + '</a>';
    }).join('') + '</div>';
    if (!u) {
      $('#units_view').html(tabs + '<div class="row">' + UNITS.map(function (x) {
        return '<div class="col-lg-4 col-md-6 mb-4 reveal"><a class="unit_card" href="units.html?u=' + x.id + '"><img src="' + x.image + '" alt=""><div class="unit_body"><i class="fa ' + x.icon + '" aria-hidden="true"></i><h3>' + esc(x.name) + '</h3><p>' + esc(x.summary) + '</p><span>Detaylar <i class="fa fa-angle-right" aria-hidden="true"></i></span></div></a></div>';
      }).join('') + '</div>');
      return;
    }
    document.title = u.name + ' | Efelearn';
    $('#units_view').html(tabs +
      '<div class="row"><div class="col-lg-7"><h2 class="detail_title">' + esc(u.name) + '</h2>' + nl2p(u.content) +
      '<ul class="check_list">' + u.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="col-lg-5"><div class="detail_img"><img src="' + u.image + '" alt="' + esc(u.name) + ' görseli"></div></div></div>');
    if (u.id === 'egitmenler') {
      var seen = {}, people = [];
      Store.all('courses').forEach(function (c) {
        if (!c.instructor) { return; }
        if (!seen[c.instructor]) { seen[c.instructor] = { name: c.instructor, courses: [] }; people.push(seen[c.instructor]); }
        seen[c.instructor].courses.push(c);
      });
      var initials = function (n) {
        var w = n.replace(/^(Prof\.|Doç\.|Dr\.|Öğr\.|Gör\.)\s*/g, '').replace(/^(Prof\.|Doç\.|Dr\.)\s*/g, '').trim().split(/\s+/);
        return (w[0].charAt(0) + (w.length > 1 ? w[w.length - 1].charAt(0) : '')).toUpperCase();
      };
      $('#units_view').append('<h2 class="detail_title mt-5">Eğitmenlerimiz</h2><div class="row">' + people.map(function (p) {
        return '<div class="col-lg-3 col-md-6 mb-4 reveal"><div class="teacher_card"><div class="teacher_initials" aria-hidden="true">' + esc(initials(p.name)) + '</div><h3>' + esc(p.name) + '</h3>' +
          '<ul>' + p.courses.map(function (c) { return '<li><a href="course.html?id=' + c.id + '">' + esc(c.title) + '</a></li>'; }).join('') + '</ul></div></div>';
      }).join('') + '</div>');
    }
    $('#unit_title').text(u.name);
  };

  pages.contact = function () {
    var konu = qs.get('konu'); if (konu) { $('#subject').val(konu); }
    var form = document.getElementById('contact_form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var $alert = $('#form_alert');
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        $alert.attr('class', 'alert alert-danger').text('Lütfen işaretli alanları doldurun.').show();
        return;
      }
      var msg = {
        id: 0, date: new Date().toISOString(), type: $('#type').val(), name: $('#fullname').val().trim(),
        email: $('#email').val().trim(), subject: $('#subject').val().trim(), content: $('#content').val().trim(), read: false
      };
      var list = Store.all('messages'); msg.id = Store.nextId(list); list.unshift(msg); Store.save('messages', list);
      /* Sunucu kodu yok: e-posta, kullanıcının posta istemcisiyle müşteri ilişkileri temsilcisine gönderilir. */
      var body = 'Gönderen: ' + msg.name + '\nE-posta: ' + msg.email + '\nTür: ' + msg.type + '\n\n' + msg.content;
      var mailto = 'mailto:' + SITE.crmEmail + '?subject=' + encodeURIComponent('[' + msg.type + '] ' + msg.subject) + '&body=' + encodeURIComponent(body);
      $alert.attr('class', 'alert alert-success').html('Teşekkürler! Mesajınız kaydedildi ve müşteri ilişkileri temsilcimize iletilmek üzere e-posta uygulamanız açılıyor. Açılmazsa <a href="' + mailto + '">buraya tıklayın</a>.').show();
      form.reset(); form.classList.remove('was-validated');
      window.location.href = mailto;
    });
  };

  pages.enroll = function () {
    var courses = Store.all('courses');
    var $sel = $('#e_course');
    $sel.html('<option value="">Seçiniz</option>' + courses.map(function (c) { return '<option value="' + c.id + '">' + esc(c.title) + '</option>'; }).join(''));
    if (qs.get('id')) { $sel.val(qs.get('id')); }
    function summary() {
      var c = Store.course($sel.val());
      $('#e_summary').html(c
        ? '<img class="enroll_img" src="' + esc(c.image) + '" alt=""><h3>' + esc(c.title) + '</h3>' +
          '<div class="detail_price">' + (c.oldPrice ? '<s>' + money(c.oldPrice) + '</s>' : '') + '<span>' + money(c.price) + '</span></div>' +
          '<ul class="detail_facts"><li><span>Süre</span><b>' + esc(c.duration) + '</b></li><li><span>Seviye</span><b>' + esc(c.level) + '</b></li><li><span>Eğitmen</span><b>' + esc(c.instructor) + '</b></li></ul>' +
          '<a href="course.html?id=' + c.id + '">Eğitim detayını gör</a>'
        : '<h3>Eğitim seçilmedi</h3><p>Soldaki listeden bir eğitim seçtiğinizde ücret, süre ve eğitmen bilgisi burada görünür.</p>');
    }
    $sel.on('change', summary); summary();

    var form = document.getElementById('enroll_form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var $alert = $('#form_alert');
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        $alert.attr('class', 'alert alert-danger').text('Lütfen işaretli alanları doldurun.').show();
        var bad = form.querySelector(':invalid'); if (bad) { bad.focus(); }
        return;
      }
      var c = Store.course($sel.val());
      var list = Store.all('messages');
      var msg = {
        id: Store.nextId(list), date: new Date().toISOString(), type: 'Kayıt talebi', name: $('#e_name').val().trim(),
        email: $('#e_email').val().trim(), phone: $('#e_phone').val().trim(), course: c.title,
        subject: 'Kayıt talebi: ' + c.title,
        content: 'Bilgi düzeyi: ' + $('#e_level').val() + '\nBaşlangıç tercihi: ' + $('#e_start').val() + (($('#e_note').val().trim()) ? '\nNot: ' + $('#e_note').val().trim() : ''),
        read: false
      };
      list.unshift(msg); Store.save('messages', list);
      var code = 'KYT-' + String(msg.id).padStart(4, '0');
      var body = 'Kayıt talebi ' + code + '\nEğitim: ' + c.title + ' (' + money(c.price) + ')\nAd Soyad: ' + msg.name + '\nTelefon: ' + msg.phone + '\nE-posta: ' + msg.email + '\n' + msg.content;
      var mailto = 'mailto:' + SITE.crmEmail + '?subject=' + encodeURIComponent('[Kayıt talebi] ' + c.title) + '&body=' + encodeURIComponent(body);
      $('#enroll_wrap').hide();
      $('#enroll_done').html('<i class="fa fa-check-circle" aria-hidden="true"></i><h2>Talebiniz alındı</h2>' +
        '<p>Talep numaranız: <strong>' + code + '</strong></p>' +
        '<p><b>' + esc(c.title) + '</b> eğitimi için talebiniz kaydedildi. Eğitim danışmanımız <b>' + esc(msg.phone) + '</b> numarasından veya <b>' + esc(msg.email) + '</b> adresinden size dönecek.</p>' +
        '<p class="small">E-posta uygulamanız açılmadıysa <a href="' + mailto + '">talebi e-posta ile göndermek için tıklayın</a>.</p>' +
        '<a class="btn btn-ak" href="courses.html">Diğer eğitimlere bak</a>').show().trigger('focus');
      window.location.href = mailto;
    });
  };

  pages.stats = function () {
    if (typeof Chart === 'undefined') { $('#charts_fallback').show(); return; }
    var css = getComputedStyle(document.documentElement);
    var P = ['#0e7490', '#f59e0b', '#14b8a6', '#6366f1', '#e11d48', '#64748b'];
    Chart.defaults.font.family = "'Poppins', sans-serif";
    Chart.defaults.color = '#334155';
    var years = ['2022', '2023', '2024', '2025', '2026'];
    var motion = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var base = { responsive: true, maintainAspectRatio: false, animation: motion ? { duration: 1200 } : false };

    new Chart(document.getElementById('chStudents'), {
      type: 'line',
      data: { labels: years, datasets: [{ label: 'Kayıtlı öğrenci', data: [140, 410, 880, 1620, 2340], borderColor: P[0], backgroundColor: 'rgba(14,116,144,.15)', fill: true, tension: .35, pointRadius: 5, pointBackgroundColor: P[1] }] },
      options: Object.assign({}, base, { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } })
    });
    new Chart(document.getElementById('chCategory'), {
      type: 'doughnut',
      data: { labels: CATEGORIES.map(function (c) { return c.name; }), datasets: [{ data: [41, 24, 21, 14], backgroundColor: P.slice(0, 4), borderWidth: 2, borderColor: '#fff' }] },
      options: Object.assign({}, base, { cutout: '58%', plugins: { legend: { position: 'bottom' } } })
    });
    new Chart(document.getElementById('chCert'), {
      type: 'bar',
      data: { labels: years, datasets: [{ label: 'Verilen sertifika', data: [60, 190, 410, 720, 1180], backgroundColor: P[2], borderRadius: 6 }] },
      options: Object.assign({}, base, { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } })
    });
    new Chart(document.getElementById('chSector'), {
      type: 'bar',
      data: { labels: ['Yazılım', 'Veri / Yapay Zekâ', 'Tasarım', 'Pazarlama', 'Eğitim'], datasets: [{ label: 'İstihdam oranı (%)', data: [72, 66, 61, 54, 48], backgroundColor: P[3], borderRadius: 6 }] },
      options: Object.assign({}, base, { indexAxis: 'y', plugins: { legend: { display: false } }, scales: { x: { beginAtZero: true, max: 100 } } })
    });
    new Chart(document.getElementById('chSatisfaction'), {
      type: 'radar',
      data: { labels: ['İçerik kalitesi', 'Eğitmen', 'Destek', 'Sertifika değeri', 'Esneklik', 'Fiyat/performans'], datasets: [{ label: 'Memnuniyet (5 üzerinden)', data: [4.6, 4.8, 4.2, 4.5, 4.3, 4.1], borderColor: P[4], backgroundColor: 'rgba(225,29,72,.15)', pointBackgroundColor: P[4] }] },
      options: Object.assign({}, base, { scales: { r: { min: 0, max: 5, ticks: { stepSize: 1 } } }, plugins: { legend: { position: 'bottom' } } })
    });
    new Chart(document.getElementById('chDevice'), {
      type: 'pie',
      data: { labels: ['Mobil', 'Masaüstü', 'Tablet'], datasets: [{ data: [61, 33, 6], backgroundColor: [P[1], P[0], P[5]], borderWidth: 2, borderColor: '#fff' }] },
      options: Object.assign({}, base, { plugins: { legend: { position: 'bottom' } } })
    });
  };

  /* Arka plan görselleri: parallax eklentisi yerine düz CSS arka planı kullanılır.
     (Eklentinin "ayna" katmanı bazı tarayıcılarda sayfaya geri dönüşte çizilmiyor, görsel kayboluyordu.) */
  document.querySelectorAll('[data-parallax="scroll"][data-image-src]').forEach(function (el) {
    el.style.backgroundImage = 'url("' + el.getAttribute('data-image-src') + '")';
    el.classList.add('bg_cover');
    el.removeAttribute('data-parallax');
  });

  if (pages[page]) { pages[page](); }
  if (window.initReveal) { window.initReveal(); }
})(jQuery);
