/* Efelearn - Yönetim paneli (sunucusuz).
   Veri girişi/düzenleme arayüzüdür; kayıtlar tarayıcının localStorage alanına yazılır.
   Gerçek bir sistemde aynı formlar bir sunucu API'sine bağlanırdı. */
(function ($) {
  'use strict';
  var page = document.body.getAttribute('data-admin');
  var DEMO = { user: 'admin', pass: 'admin123' };
  var MAX_FILE = 1.5 * 1024 * 1024;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fdate(d) { var t = new Date(d); return isNaN(t) ? d : t.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' }); }
  function money(n) { return Number(n).toLocaleString('tr-TR') + ' ₺'; }
  function toast(msg, type) {
    var $t = $('<div class="ad_toast ' + (type || 'ok') + '" role="status"></div>').text(msg).appendTo('body');
    setTimeout(function () { $t.addClass('show'); }, 10);
    setTimeout(function () { $t.removeClass('show'); setTimeout(function () { $t.remove(); }, 300); }, 2600);
  }
  function persist(name, list) {
    if (!Store.save(name, list)) { toast('Kayıt başarısız: tarayıcı depolama alanı doldu. Daha küçük dosya yükleyin.', 'err'); return false; }
    return true;
  }
  function readFile(file) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { res({ name: file.name, type: file.type || 'application/octet-stream', size: file.size, data: r.result }); };
      r.onerror = rej; r.readAsDataURL(file);
    });
  }

  /* ---------- Giriş ---------- */
  if (page === 'login') {
    if (sessionStorage.getItem('efelearn_admin')) { location.replace('dashboard.html'); return; }
    $('#login_form').on('submit', function (e) {
      e.preventDefault();
      if ($('#user').val() === DEMO.user && $('#pass').val() === DEMO.pass) {
        sessionStorage.setItem('efelearn_admin', '1'); location.href = 'dashboard.html';
      } else { $('#login_err').text('Kullanıcı adı veya şifre hatalı.').show(); $('#pass').val('').trigger('focus'); }
    });
    return;
  }
  if (!sessionStorage.getItem('efelearn_admin')) { location.replace('login.html'); return; }

  /* ---------- Ortak iskelet ---------- */
  var nav = [
    ['dashboard', 'dashboard.html', 'fa-tachometer', 'Panel'],
    ['announcements', 'announcements.html', 'fa-bullhorn', 'Duyurular'],
    ['courses', 'courses.html', 'fa-graduation-cap', 'Eğitimler'],
    ['messages', 'messages.html', 'fa-envelope-o', 'Mesajlar']
  ];
  var unread = Store.all('messages').filter(function (m) { return !m.read; }).length;
  $('#admin_shell').html(
    '<a class="skip_link" href="#ad_main">İçeriğe geç</a>' +
    '<aside class="ad_side" aria-label="Yönetim menüsü"><div class="ad_brand"><img src="../images/logo.svg" alt=""><span class="ad_name">Ef<em>e-learn</em></span> <span>Yönetim</span></div><nav><ul>' +
    nav.map(function (n) {
      return '<li><a href="' + n[1] + '" class="' + (page === n[0] ? 'active' : '') + '"' + (page === n[0] ? ' aria-current="page"' : '') + '><i class="fa ' + n[2] + '" aria-hidden="true"></i> ' + n[3] +
        (n[0] === 'messages' && unread ? ' <b class="ad_badge">' + unread + '</b>' : '') + '</a></li>';
    }).join('') +
    '</ul></nav><div class="ad_side_foot"><a href="../index.html"><i class="fa fa-external-link" aria-hidden="true"></i> Siteyi görüntüle</a>' +
    '<button type="button" id="ad_logout"><i class="fa fa-sign-out" aria-hidden="true"></i> Çıkış yap</button></div></aside>' +
    '<main class="ad_main" id="ad_main"><div id="ad_view"></div></main>');
  $('#ad_logout').on('click', function () { sessionStorage.removeItem('efelearn_admin'); location.href = 'login.html'; });

  var views = {};

  /* ---------- Panel ---------- */
  views.dashboard = function () {
    var courses = Store.all('courses'), anns = Store.all('announcements'), msgs = Store.all('messages');
    var students = courses.reduce(function (s, c) { return s + (Number(c.students) || 0); }, 0);
    $('#ad_view').html(
      '<h1>Panel</h1><p class="ad_sub">Sitenin içerik durumuna genel bakış.</p>' +
      '<div class="row">' +
      card('fa-graduation-cap', courses.length, 'Eğitim', 'courses.html') + card('fa-bullhorn', anns.length, 'Duyuru', 'announcements.html') +
      card('fa-envelope-o', msgs.length + (unread ? ' (' + unread + ' yeni)' : ''), 'Gelen mesaj', 'messages.html') + card('fa-users', students.toLocaleString('tr-TR'), 'Toplam öğrenci', 'courses.html') +
      '</div><div class="row">' +
      '<div class="col-lg-6 mb-4"><div class="ad_card"><h2>Kategoriye göre eğitim sayısı</h2><div class="ad_chart"><canvas id="c1" role="img" aria-label="Kategoriye göre eğitim sayısı"></canvas></div></div></div>' +
      '<div class="col-lg-6 mb-4"><div class="ad_card"><h2>Eğitim ücretleri (₺)</h2><div class="ad_chart"><canvas id="c2" role="img" aria-label="Eğitim ücretleri"></canvas></div></div></div>' +
      '<div class="col-lg-6 mb-4"><div class="ad_card"><h2>Mesaj türleri</h2><div class="ad_chart"><canvas id="c3" role="img" aria-label="Mesaj türleri dağılımı"></canvas></div></div></div>' +
      '<div class="col-lg-6 mb-4"><div class="ad_card"><h2>Duyuru etiketleri</h2><div class="ad_chart"><canvas id="c4" role="img" aria-label="Duyuru etiketleri dağılımı"></canvas></div></div></div>' +
      '</div><div class="ad_card"><h2>Veriler</h2><p>Örnek verileri ilk haline döndürmek için kullanın. Eklediğiniz tüm içerik silinir.</p><button class="btn btn-outline-danger" id="reset_all">Verileri sıfırla</button></div>');
    $('#reset_all').on('click', function () { if (confirm('Tüm içerik varsayılan örnek verilere döndürülecek. Emin misiniz?')) { Store.reset(); toast('Veriler sıfırlandı.'); setTimeout(function () { location.reload(); }, 600); } });
    function count(arr, fn) { var m = {}; arr.forEach(function (x) { var k = fn(x); m[k] = (m[k] || 0) + 1; }); return m; }
    function card(ic, num, label, href) { return '<div class="col-lg-3 col-6 mb-4"><a class="ad_stat" href="' + href + '"><i class="fa ' + ic + '" aria-hidden="true"></i><b>' + num + '</b><span>' + label + '</span></a></div>'; }
    if (typeof Chart === 'undefined') { return; }
    var P = ['#0e7490', '#f59e0b', '#14b8a6', '#6366f1', '#e11d48'];
    var o = { responsive: true, maintainAspectRatio: false };
    var cc = count(courses, function (c) { return (Store.category(c.category) || { name: c.category }).name; });
    new Chart('c1', { type: 'bar', data: { labels: Object.keys(cc), datasets: [{ label: 'Eğitim', data: Object.values(cc), backgroundColor: P[0], borderRadius: 6 }] }, options: Object.assign({}, o, { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true, ticks: { precision: 0 } } } }) });
    new Chart('c2', { type: 'bar', data: { labels: courses.map(function (c) { return c.title.slice(0, 22) + '…'; }), datasets: [{ label: 'Ücret', data: courses.map(function (c) { return c.price; }), backgroundColor: P[1], borderRadius: 6 }] }, options: Object.assign({}, o, { indexAxis: 'y', plugins: { legend: { display: false } } }) });
    var mc = count(msgs, function (m) { return m.type; });
    new Chart('c3', { type: 'doughnut', data: { labels: Object.keys(mc).length ? Object.keys(mc) : ['Henüz mesaj yok'], datasets: [{ data: Object.keys(mc).length ? Object.values(mc) : [1], backgroundColor: Object.keys(mc).length ? P : ['#cbd5e1'] }] }, options: Object.assign({}, o, { plugins: { legend: { position: 'bottom' } } }) });
    var ac = count(anns, function (a) { return a.tag || 'Duyuru'; });
    new Chart('c4', { type: 'pie', data: { labels: Object.keys(ac), datasets: [{ data: Object.values(ac), backgroundColor: P }] }, options: Object.assign({}, o, { plugins: { legend: { position: 'bottom' } } }) });
  };

  /* ---------- Duyurular ---------- */
  views.announcements = function () {
    var pending = [];
    $('#ad_view').html(
      '<h1>Duyurular</h1><p class="ad_sub">Başlık, içerik ve PDF / Word / resim dosyaları ekleyerek duyuru oluşturun.</p>' +
      '<div class="row"><div class="col-lg-5 mb-4"><div class="ad_card"><h2 id="form_title">Yeni duyuru</h2>' +
      '<form id="ann_form" novalidate><input type="hidden" id="a_id">' +
      '<div class="form-group"><label for="a_title">Başlık *</label><input class="form-control" id="a_title" required></div>' +
      '<div class="form-row"><div class="form-group col-6"><label for="a_date">Tarih *</label><input type="date" class="form-control" id="a_date" required></div>' +
      '<div class="form-group col-6"><label for="a_tag">Etiket</label><select class="form-control" id="a_tag"><option>Duyuru</option><option>Kampanya</option><option>Fırsat</option><option>Etkinlik</option></select></div></div>' +
      '<div class="form-group"><label for="a_content">İçerik *</label><textarea class="form-control" id="a_content" rows="6" required></textarea></div>' +
      '<div class="form-group"><label for="a_files">Ek dosyalar (PDF, Word, resim; dosya başına en fazla 1,5 MB)</label>' +
      '<input type="file" class="form-control-file" id="a_files" multiple accept=".pdf,.doc,.docx,image/*"><ul id="a_filelist" class="ad_files"></ul></div>' +
      '<button class="btn btn-ak" type="submit">Kaydet</button> <button class="btn btn-light" type="button" id="a_cancel" style="display:none">Vazgeç</button></form></div></div>' +
      '<div class="col-lg-7"><div class="ad_card"><h2>Kayıtlı duyurular</h2><div class="table-responsive"><table class="table ad_table"><thead><tr><th>Tarih</th><th>Başlık</th><th>Ek</th><th><span class="sr_only">İşlemler</span></th></tr></thead><tbody id="ann_rows"></tbody></table></div></div></div></div>');

    function renderFiles() {
      $('#a_filelist').html(pending.map(function (f, i) { return '<li>' + esc(f.name) + ' <button type="button" class="btn btn-sm btn-link text-danger" data-rm="' + i + '" aria-label="' + esc(f.name) + ' dosyasını kaldır"><i class="fa fa-times"></i></button></li>'; }).join(''));
    }
    function rows() {
      var list = Store.announcements();
      $('#ann_rows').html(list.length ? list.map(function (a) {
        return '<tr><td>' + fdate(a.date) + '</td><td><b>' + esc(a.title) + '</b><br><small class="text-muted">' + esc(a.tag) + '</small></td><td>' + ((a.attachments || []).length || '-') + '</td>' +
          '<td class="text-right text-nowrap"><button class="btn btn-sm btn-outline-primary" data-edit="' + a.id + '" aria-label="Düzenle: ' + esc(a.title) + '"><i class="fa fa-pencil"></i></button> ' +
          '<button class="btn btn-sm btn-outline-danger" data-del="' + a.id + '" aria-label="Sil: ' + esc(a.title) + '"><i class="fa fa-trash"></i></button></td></tr>';
      }).join('') : '<tr><td colspan="4" class="text-center text-muted">Henüz duyuru yok.</td></tr>');
    }
    function reset() { $('#ann_form')[0].reset(); $('#a_id').val(''); pending = []; renderFiles(); $('#form_title').text('Yeni duyuru'); $('#a_cancel').hide(); $('#a_date').val(new Date().toISOString().slice(0, 10)); }
    reset(); rows();

    $('#a_files').on('change', function () {
      var files = Array.prototype.slice.call(this.files), input = this;
      Promise.all(files.map(function (f) {
        if (f.size > MAX_FILE) { toast(f.name + ' çok büyük (en fazla 1,5 MB).', 'err'); return null; }
        return readFile(f);
      })).then(function (r) { pending = pending.concat(r.filter(Boolean)); renderFiles(); input.value = ''; });
    });
    $('#a_filelist').on('click', '[data-rm]', function () { pending.splice(+$(this).attr('data-rm'), 1); renderFiles(); });
    $('#a_cancel').on('click', reset);
    $('#ann_form').on('submit', function (e) {
      e.preventDefault();
      if (!this.checkValidity()) { this.classList.add('was-validated'); toast('Zorunlu alanları doldurun.', 'err'); return; }
      var list = Store.all('announcements'), id = $('#a_id').val();
      var rec = { id: id ? +id : Store.nextId(list), title: $('#a_title').val().trim(), date: $('#a_date').val(), tag: $('#a_tag').val(), content: $('#a_content').val().trim(), attachments: pending.slice() };
      if (id) { list = list.map(function (x) { return x.id === rec.id ? rec : x; }); } else { list.push(rec); }
      if (persist('announcements', list)) { toast(id ? 'Duyuru güncellendi.' : 'Duyuru eklendi.'); this.classList.remove('was-validated'); reset(); rows(); }
    });
    $('#ann_rows').on('click', '[data-edit]', function () {
      var a = Store.all('announcements').filter(function (x) { return String(x.id) === $(this).attr('data-edit'); }.bind(this))[0]; if (!a) { return; }
      $('#a_id').val(a.id); $('#a_title').val(a.title); $('#a_date').val(a.date); $('#a_tag').val(a.tag); $('#a_content').val(a.content);
      pending = (a.attachments || []).slice(); renderFiles(); $('#form_title').text('Duyuruyu düzenle'); $('#a_cancel').show(); $('#a_title').trigger('focus');
    });
    $('#ann_rows').on('click', '[data-del]', function () {
      if (!confirm('Bu duyuru silinsin mi?')) { return; }
      var id = $(this).attr('data-del'); if (persist('announcements', Store.all('announcements').filter(function (x) { return String(x.id) !== id; }))) { toast('Duyuru silindi.'); rows(); }
    });
  };

  /* ---------- Eğitimler ---------- */
  views.courses = function () {
    var images = ['course_1', 'course_2', 'course_3', 'course_4', 'course_5', 'course_6', 'course_7', 'course_8', 'course_9'];
    $('#ad_view').html(
      '<h1>Eğitimler</h1><p class="ad_sub">Ana sayfa slider\'ı ve eğitim kataloğu bu verilerden beslenir. "Slider\'da göster" işaretli eğitimler ana sayfada kayar.</p>' +
      '<div class="row"><div class="col-lg-5 mb-4"><div class="ad_card"><h2 id="c_form_title">Yeni eğitim</h2>' +
      '<form id="c_form" novalidate><input type="hidden" id="c_id">' +
      '<div class="form-group"><label for="c_title">Eğitim adı *</label><input class="form-control" id="c_title" required></div>' +
      '<div class="form-row"><div class="form-group col-6"><label for="c_cat">Kategori</label><select class="form-control" id="c_cat">' + CATEGORIES.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + '</option>'; }).join('') + '</select></div>' +
      '<div class="form-group col-6"><label for="c_level">Seviye</label><select class="form-control" id="c_level"><option>Başlangıç</option><option>Orta</option><option>İleri</option></select></div></div>' +
      '<div class="form-row"><div class="form-group col-6"><label for="c_price">Ücret (₺) *</label><input type="number" min="0" class="form-control" id="c_price" required></div>' +
      '<div class="form-group col-6"><label for="c_old">Eski ücret (₺)</label><input type="number" min="0" class="form-control" id="c_old"></div></div>' +
      '<div class="form-row"><div class="form-group col-6"><label for="c_dur">Süre</label><input class="form-control" id="c_dur" placeholder="48 saat"></div>' +
      '<div class="form-group col-6"><label for="c_inst">Eğitmen *</label><input class="form-control" id="c_inst" required></div></div>' +
      '<div class="form-group"><label for="c_img">Görsel</label><select class="form-control" id="c_img">' + images.map(function (i) { return '<option value="images/' + i + '.jpg">' + i + '</option>'; }).join('') + '</select>' +
      '<small class="text-muted">veya kendi görselinizi yükleyin (en fazla 1,5 MB):</small><input type="file" class="form-control-file" id="c_imgfile" accept="image/*"></div>' +
      '<div class="form-group"><label for="c_short">Kısa açıklama *</label><input class="form-control" id="c_short" required maxlength="140"></div>' +
      '<div class="form-group"><label for="c_desc">Ayrıntılı açıklama *</label><textarea class="form-control" id="c_desc" rows="4" required></textarea></div>' +
      '<div class="form-group"><label for="c_feat">Özellikler (her satıra bir tane)</label><textarea class="form-control" id="c_feat" rows="4"></textarea></div>' +
      '<div class="custom-control custom-checkbox mb-3"><input type="checkbox" class="custom-control-input" id="c_feat_slider"><label class="custom-control-label" for="c_feat_slider">Slider\'da göster</label></div>' +
      '<button class="btn btn-ak" type="submit">Kaydet</button> <button class="btn btn-light" type="button" id="c_cancel" style="display:none">Vazgeç</button></form></div></div>' +
      '<div class="col-lg-7"><div class="ad_card"><h2>Kayıtlı eğitimler</h2><div class="table-responsive"><table class="table ad_table"><thead><tr><th>Eğitim</th><th>Ücret</th><th>Slider</th><th><span class="sr_only">İşlemler</span></th></tr></thead><tbody id="c_rows"></tbody></table></div></div></div></div>');
    var uploaded = null;
    function rows() {
      $('#c_rows').html(Store.all('courses').map(function (c) {
        return '<tr><td><b>' + esc(c.title) + '</b><br><small class="text-muted">' + esc((Store.category(c.category) || {}).name) + ' · ' + esc(c.instructor) + '</small></td><td>' + money(c.price) + '</td><td>' + (c.featured ? '<i class="fa fa-check text-success" aria-label="Evet"></i>' : '-') + '</td>' +
          '<td class="text-right text-nowrap"><button class="btn btn-sm btn-outline-primary" data-edit="' + c.id + '" aria-label="Düzenle: ' + esc(c.title) + '"><i class="fa fa-pencil"></i></button> <button class="btn btn-sm btn-outline-danger" data-del="' + c.id + '" aria-label="Sil: ' + esc(c.title) + '"><i class="fa fa-trash"></i></button></td></tr>';
      }).join(''));
    }
    function reset() { $('#c_form')[0].reset(); $('#c_id').val(''); uploaded = null; $('#c_form_title').text('Yeni eğitim'); $('#c_cancel').hide(); }
    rows();
    $('#c_imgfile').on('change', function () {
      var f = this.files[0]; if (!f) { return; }
      if (f.size > MAX_FILE) { toast('Görsel çok büyük (en fazla 1,5 MB).', 'err'); this.value = ''; return; }
      readFile(f).then(function (r) { uploaded = r.data; toast('Görsel hazır.'); });
    });
    $('#c_cancel').on('click', reset);
    $('#c_form').on('submit', function (e) {
      e.preventDefault();
      if (!this.checkValidity()) { this.classList.add('was-validated'); toast('Zorunlu alanları doldurun.', 'err'); return; }
      var list = Store.all('courses'), id = $('#c_id').val(), old = list.filter(function (x) { return String(x.id) === id; })[0] || {};
      var rec = {
        id: id ? +id : Store.nextId(list), title: $('#c_title').val().trim(), category: $('#c_cat').val(), level: $('#c_level').val(),
        price: +$('#c_price').val(), oldPrice: +$('#c_old').val() || 0, duration: $('#c_dur').val() || '-', instructor: $('#c_inst').val().trim(),
        image: uploaded || $('#c_img').val(), short: $('#c_short').val().trim(), description: $('#c_desc').val().trim(),
        features: $('#c_feat').val().split('\n').map(function (s) { return s.trim(); }).filter(Boolean), featured: $('#c_feat_slider').is(':checked'),
        rating: old.rating || 4.5, students: old.students || 0
      };
      if (id) { list = list.map(function (x) { return x.id === rec.id ? rec : x; }); } else { list.push(rec); }
      if (persist('courses', list)) { toast(id ? 'Eğitim güncellendi.' : 'Eğitim eklendi.'); this.classList.remove('was-validated'); reset(); rows(); }
    });
    $('#c_rows').on('click', '[data-edit]', function () {
      var c = Store.course($(this).attr('data-edit')); if (!c) { return; }
      $('#c_id').val(c.id); $('#c_title').val(c.title); $('#c_cat').val(c.category); $('#c_level').val(c.level); $('#c_price').val(c.price); $('#c_old').val(c.oldPrice || '');
      $('#c_dur').val(c.duration); $('#c_inst').val(c.instructor); $('#c_short').val(c.short); $('#c_desc').val(c.description); $('#c_feat').val((c.features || []).join('\n'));
      $('#c_feat_slider').prop('checked', !!c.featured);
      if (/^data:/.test(c.image)) { uploaded = c.image; } else { uploaded = null; $('#c_img').val(c.image); }
      $('#c_form_title').text('Eğitimi düzenle'); $('#c_cancel').show(); $('#c_title').trigger('focus');
    });
    $('#c_rows').on('click', '[data-del]', function () {
      if (!confirm('Bu eğitim silinsin mi?')) { return; }
      var id = $(this).attr('data-del'); if (persist('courses', Store.all('courses').filter(function (x) { return String(x.id) !== id; }))) { toast('Eğitim silindi.'); rows(); }
    });
  };

  /* ---------- Mesajlar ---------- */
  views.messages = function () {
    $('#ad_view').html('<h1>Mesajlar</h1><p class="ad_sub">Kayıt talepleri ve iletişim sayfasındaki şikayet/öneri formundan gelen mesajlar. ' +
      'Temsilci e-posta adresi: <b>' + esc(SITE.crmEmail) + '</b></p><div id="msg_list"></div>');
    function render() {
      var list = Store.all('messages');
      $('#msg_list').html(list.length ? list.map(function (m) {
        return '<div class="ad_card ad_msg' + (m.read ? '' : ' unread') + '"><div class="d-flex justify-content-between flex-wrap"><div><span class="ann_tag">' + esc(m.type) + '</span> <b>' + esc(m.subject) + '</b></div><small class="text-muted">' + fdate(m.date) + '</small></div>' +
          '<div class="text-muted small mb-2">' + esc(m.name) + ' &lt;' + esc(m.email) + '&gt;' + (m.phone ? ' &middot; <i class="fa fa-phone"></i> ' + esc(m.phone) : '') + '</div><p>' + esc(m.content).replace(/\n/g, '<br>') + '</p>' +
          '<a class="btn btn-sm btn-ak" href="mailto:' + esc(m.email) + '?subject=' + encodeURIComponent('Re: ' + m.subject) + '"><i class="fa fa-reply"></i> Yanıtla</a> ' +
          '<button class="btn btn-sm btn-outline-secondary" data-read="' + m.id + '">' + (m.read ? 'Okunmadı yap' : 'Okundu işaretle') + '</button> ' +
          '<button class="btn btn-sm btn-outline-danger" data-del="' + m.id + '"><i class="fa fa-trash"></i> Sil</button></div>';
      }).join('') : '<div class="ad_card text-center text-muted">Henüz mesaj yok. İletişim sayfasından bir form gönderdiğinizde burada görünür.</div>');
    }
    render();
    $('#msg_list').on('click', '[data-read]', function () { var id = $(this).attr('data-read'); persist('messages', Store.all('messages').map(function (m) { if (String(m.id) === id) { m.read = !m.read; } return m; })); render(); });
    $('#msg_list').on('click', '[data-del]', function () { if (!confirm('Mesaj silinsin mi?')) { return; } var id = $(this).attr('data-del'); persist('messages', Store.all('messages').filter(function (m) { return String(m.id) !== id; })); render(); });
  };

  if (views[page]) { views[page](); }
})(jQuery);
