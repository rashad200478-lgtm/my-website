/* main.js - handles theme, language (EN/AR), and page rendering for City Events Guide */
/* Cleaned, fixed, and optimized version by ChatGPT */

const App = (() => {
  // --- Data (events include Arabic translations) ---
  const events = [
    { id:1, title_en:"University Orientation Day", title_ar:"يوم التوجيه الجامعي", date:"2025-10-01", location_en:"University Hall", location_ar:"قاعة الجامعة", category:"Education", image:"assets/img/event-1.svg", description_en:"Welcome day for new students.", description_ar:"يوم ترحيبي للطلاب الجدد." },
    { id:2, title_en:"Marathon 10K", title_ar:"ماراثون 10 كم", date:"2025-10-12", location_en:"River Park", location_ar:"منتزه النهر", category:"Sports", image:"assets/img/event-2.svg", description_en:"A scenic 10K race for runners.", description_ar:"سباق 10 كم ذو مناظر خلابة." },
    { id:3, title_en:"Tech Meetup", title_ar:"ملتقى التقنية", date:"2025-10-02", location_en:"Innovation Hub", location_ar:"مركز الابتكار", category:"Tech", image:"assets/img/event-3.svg", description_en:"Networking and tech talks.", description_ar:"تواصل ومناقشات تقنية." },
    { id:4, title_en:"Family Picnic Day", title_ar:"يوم النزهة العائلية", date:"2025-10-06", location_en:"Green Meadows", location_ar:"مروج الخضراء", category:"Family", image:"assets/img/event-4.svg", description_en:"Games and outdoor fun for all ages.", description_ar:"ألعاب وأنشطة خارجية لجميع الأعمار." },
    { id:5, title_en:"Modern Art Expo", title_ar:"معرض الفن الحديث", date:"2025-10-08", location_en:"City Museum", location_ar:"متحف المدينة", category:"Culture", image:"assets/img/event-5.svg", description_en:"Contemporary artworks from local artists.", description_ar:"أعمال فنية معاصرة من فنانين محليين." },
    { id:6, title_en:"Gourmet Street Fest", title_ar:"مهرجان الشارع الذواقي", date:"2025-10-03", location_en:"Old Town", location_ar:"البلدة القديمة", category:"Food", image:"assets/img/event-6.svg", description_en:"Taste dishes from top chefs.", description_ar:"تذوق أطباق من كبار الطهاة." },
    { id:7, title_en:"Symphony in the Park", title_ar:"السيمفونية في الحديقة", date:"2025-10-15", location_en:"Central Park", location_ar:"الحديقة المركزية", category:"Music", image:"assets/img/event-7.svg", description_en:"Outdoor performance by the city symphony.", description_ar:"عرض موسيقي خارجي لأوركسترا المدينة." },
    { id:8, title_en:"Annual Book Fair", title_ar:"معرض الكتاب السنوي", date:"2025-10-09", location_en:"Expo Center", location_ar:"مركز المعارض", category:"Culture", image:"assets/img/event-8.svg", description_en:"Meet authors and discover new books.", description_ar:"التقي بالمؤلفين واكتشف كتبًا جديدة." },
    { id:9, title_en:"Kids Science Day", title_ar:"يوم العلوم للأطفال", date:"2025-10-10", location_en:"Science Hall", location_ar:"قاعة العلوم", category:"Education", image:"assets/img/event-9.svg", description_en:"Interactive experiments for kids.", description_ar:"تجارب تفاعلية للأطفال." },
    { id:10, title_en:"Coding Bootcamp", title_ar:"معسكر البرمجة المكثف", date:"2025-10-18", location_en:"Tech Campus", location_ar:"حرم التقنية", category:"Tech", image:"assets/img/event-10.svg", description_en:"Intensive web development training.", description_ar:"تدريب مكثف في تطوير الويب." },
    { id:11, title_en:"City Cycling Tour", title_ar:"جولة الدراجات في المدينة", date:"2025-10-20", location_en:"Main Square", location_ar:"الساحة الرئيسية", category:"Sports", image:"assets/img/event-11.svg", description_en:"Explore the city by bike.", description_ar:"استكشف المدينة بالدراجة." },
    { id:12, title_en:"Farmers Market", title_ar:"سوق المزارعين", date:"2025-10-22", location_en:"Market Street", location_ar:"شارع السوق", category:"Community", image:"assets/img/event-12.svg", description_en:"Fresh local produce and crafts.", description_ar:"منتجات طازجة وحرف محلية." },
    { id:13, title_en:"Museum Night", title_ar:"ليلة المتحف", date:"2025-10-30", location_en:"City Museum", location_ar:"متحف المدينة", category:"Culture", image:"assets/img/event-13.svg", description_en:"Nighttime museum tour and activities.", description_ar:"جولة ليلية في المتحف وأنشطة متنوعة." }
  ];

  // --- UI text translations ---
  const i18n = {
    en: { siteTitle:"City Events", home:"Home", events:"Events", about:"About", contact:"Contact", featured:"Featured events of the week", quickCategories:"Quick Categories", latestEvents:"Latest Events", viewAll:"View all", searchPlaceholder:"Search events", addToCalendar:"Add to calendar", share:"Share", relatedEvents:"Related events", contactUs:"Contact Us", name:"Name", email:"Email", message:"Message", send:"Send", contactSuccess:"Thank you! Your message has been sent.", contactFill:"Please fill in all fields.", contactInvalidEmail:"Please enter a valid email address.", aboutTitle:"About City Events Guide", vision:"Vision", mission:"Mission", publishingPolicy:"Publishing Policy", team:"Our Team", idLabel:"ID" },
    ar: { siteTitle:"دليل فعاليات المدينة", home:"الرئيسية", events:"الفعاليات", about:"حول", contact:"اتصل", featured:"فعاليات مميزة هذا الأسبوع", quickCategories:"فئات سريعة", latestEvents:"أحدث الفعاليات", viewAll:"عرض الكل", searchPlaceholder:"ابحث عن فعاليات", addToCalendar:"أضف إلى التقويم", share:"مشاركة", relatedEvents:"فعاليات ذات صلة", contactUs:"اتصل بنا", name:"الاسم", email:"البريد الإلكتروني", message:"الرسالة", send:"إرسال", contactSuccess:"شكرًا! تم إرسال رسالتك.", contactFill:"يرجى تعبئة جميع الحقول.", contactInvalidEmail:"الرجاء إدخال بريد إلكتروني صالح.", aboutTitle:"حول دليل فعاليات المدينة", vision:"الرؤية", mission:"المهمة", publishingPolicy:"سياسة النشر", team:"فريقنا", idLabel:"الهوية" }
  };

  // --- Utilities ---
  const $ = (sel, root=document) => root.querySelector(sel);
  const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));

  const saveTheme = theme => localStorage.setItem('city_theme', theme);
  const loadTheme = () => localStorage.getItem('city_theme') || 'light';

  const saveLang = lang => localStorage.setItem('city_lang', lang);
  const loadLang = () => localStorage.getItem('city_lang') || 'en';

  // --- Theme ---
  function applyTheme(theme) {
    const html = document.documentElement;
    html.classList.toggle('theme-dark', theme === 'dark');
    const btn = $('#themeToggle');
    if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  // --- Language ---
  function applyLang(lang) {
    if (!lang) lang = loadLang();

    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    $$('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const txt = i18n[lang]?.[key] || '';
      if (['input', 'textarea'].includes(el.tagName.toLowerCase())) {
        el.placeholder = txt;
      } else el.textContent = txt;
    });

    // Dynamic updates
    if ($('#featuredCarouselInner')) renderFeatured(lang);
    if ($('#latestEventsGrid')) renderLatest(lang);
    if ($('#eventsList')) initEventsPage(lang);
    if ($('#eventDetails')) initEventDetails(lang);
    if ($('#contactForm')) initContact(lang);

    const langBtn = $('#langToggle');
    if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'AR';
  }

  // --- Render helpers ---
  const formatDate = (iso, lang='en') => {
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString(lang === 'ar' ? 'ar' : undefined, { year:'numeric', month:'short', day:'numeric' });
  };

  const createCardHtml = (e, lang) => `
    <div class="col-sm-6 col-lg-4">
      <div class="card event-card h-100" data-event-id="${e.id}">
        <img src="${e.image}" class="card-img-top" alt="${lang==='ar'?e.title_ar:e.title_en}">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${lang==='ar'?e.title_ar:e.title_en}</h5>
          <p class="card-text small text-muted mb-2">${formatDate(e.date,lang)} · ${(lang==='ar')?e.location_ar:e.location_en} · ${e.category}</p>
          <p class="card-text">${lang==='ar'?e.description_ar:e.description_en}</p>
          <div class="mt-auto d-flex gap-2">
            <a href="event.html?id=${e.id}" class="btn btn-primary btn-sm">${lang==='ar'?'عرض':'View'}</a>
            <a href="events.html?category=${encodeURIComponent(e.category)}" class="btn btn-outline-secondary btn-sm">${lang==='ar'?'عرض الكل':'View all'}</a>
          </div>
        </div>
      </div>
    </div>
  `;

  // --- Page renderers ---
  function renderFeatured(lang=loadLang()) {
    const wrap = $('#featuredCarouselInner'); if (!wrap) return;
    const featured = [...events].sort((a,b)=>new Date(a.date)-new Date(b.date)).slice(0,3);
    wrap.innerHTML = featured.map((e,i)=>`
      <div class="carousel-item ${i===0?'active':''}">
        <img src="${e.image}" class="d-block w-100" alt="${lang==='ar'?e.title_ar:e.title_en}">
        <div class="carousel-caption d-none d-md-block text-start bg-dark bg-opacity-50 p-3 rounded">
          <h5>${lang==='ar'?e.title_ar:e.title_en}</h5>
          <p>${formatDate(e.date,lang)} · ${(lang==='ar')?e.location_ar:e.location_en} · ${e.category}</p>
          <a class="btn btn-primary btn-sm" href="event.html?id=${e.id}">${i18n[lang].viewAll}</a>
        </div>
      </div>`).join('');
  }

  function renderQuickCategories() {
    const wrap = $('#quickCategories'); if (!wrap) return;
    const categories = ["Culture","Sports","Music","Family","Tech","Food"];
    wrap.innerHTML = categories.map(cat=>`<div class="col-auto"><a class="category-chip" href="events.html?category=${encodeURIComponent(cat)}">${cat}</a></div>`).join('');
  }

  function renderLatest(lang=loadLang()) {
    const grid = $('#latestEventsGrid'); if (!grid) return;
    const latest = [...events].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,6);
    grid.innerHTML = latest.map(e=>createCardHtml(e,lang)).join('');
  }

  function initEventsPage(lang=loadLang()) {
    const container = $('#eventsList'); if (!container) return;
    const searchInput = $('#eventsSearch'); const categorySelect = $('#eventsCategory');
    const dateInput = $('#eventsDate'); const locationSelect = $('#eventsLocation');

    if (locationSelect) {
      const locations = [...new Set(events.map(e=>lang==='ar'?e.location_ar:e.location_en))];
      locationSelect.innerHTML = `<option value="">${lang==='ar'?'الكل':'All'}</option>` + locations.map(l=>`<option>${l}</option>`).join('');
    }

    const q = new URLSearchParams(window.location.search);
    if(q.get('q') && searchInput) searchInput.value = q.get('q');
    if(q.get('category') && categorySelect) categorySelect.value = q.get('category');

    const applyFilter = () => {
      const term = (searchInput?.value || '').trim().toLowerCase();
      const cat = categorySelect?.value || '';
      const date = dateInput?.value || '';
      const loc = locationSelect?.value || '';
      const filtered = events.filter(e=>{
        const title = lang==='ar'?e.title_ar:e.title_en;
        const desc = lang==='ar'?e.description_ar:e.description_en;
        const locVal = lang==='ar'?e.location_ar:e.location_en;
        return (!term || (title+desc+locVal).toLowerCase().includes(term))
          && (!cat || e.category===cat)
          && (!date || e.date>=date)
          && (!loc || locVal===loc);
      });
      container.innerHTML = filtered.length
        ? filtered.map(e=>createCardHtml(e,lang)).join('')
        : `<div class="alert alert-warning">${lang==='ar'?'لا توجد فعاليات مطابقة':'No events match your filters.'}</div>`;
    };

    ['input','change'].forEach(evt=>{
      [searchInput,categorySelect,dateInput,locationSelect].forEach(el=>el?.addEventListener(evt,applyFilter));
    });

    applyFilter();
  }

  function initEventDetails(lang=loadLang()) {
    const wrap = $('#eventDetails'); if (!wrap) return;

    const q = new URLSearchParams(window.location.search);
    const id = Number(q.get('id'));
    const ev = events.find(e=>e.id===id);
    if (!ev) {
      wrap.innerHTML = `<div class="alert alert-danger text-center py-4">${lang==='ar'?'الحدث غير موجود':'Event not found.'}</div>`;
      return;
    }

    document.title = lang==='ar'?ev.title_ar:ev.title_en;
    wrap.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-7">
          <img class="w-100 rounded mb-3" src="${ev.image}" alt="${lang==='ar'?ev.title_ar:ev.title_en}">
        </div>
        <div class="col-lg-5">
          <h1>${lang==='ar'?ev.title_ar:ev.title_en}</h1>
          <p class="text-muted">${formatDate(ev.date,lang)} · ${(lang==='ar')?ev.location_ar:ev.location_en} · ${ev.category}</p>
          <p>${lang==='ar'?ev.description_ar:ev.description_en}</p>
          <div class="d-flex gap-2 mb-4">
            <button class="btn btn-primary" id="btnCalendar">${i18n[lang].addToCalendar}</button>
            <button class="btn btn-outline-secondary" id="btnShare">${i18n[lang].share}</button>
          </div>
        </div>
      </div>`;

    $('#btnCalendar')?.addEventListener('click',()=>{
      const dt = ev.date.replace(/[-:]/g,'')+'T090000Z';
      const ics = `BEGIN:VCALENDAR\nVERSION:2.0\nBEGIN:VEVENT\nSUMMARY:${lang==='ar'?ev.title_ar:ev.title_en}\nDTSTART:${dt}\nDTEND:${dt}\nDESCRIPTION:${lang==='ar'?ev.description_ar:ev.description_en}\nEND:VEVENT\nEND:VCALENDAR`;
      const blob = new Blob([ics],{type:'text/calendar;charset=utf-8'});
      const url = URL.createObjectURL(blob);
      const a=document.createElement('a');
      a.href=url; a.download=`${lang==='ar'?ev.title_ar:ev.title_en}.ics`; a.click();
      URL.revokeObjectURL(url);
    });

    $('#btnShare')?.addEventListener('click', async ()=>{
      const shareData={title:lang==='ar'?ev.title_ar:ev.title_en,text:lang==='ar'?ev.description_ar:ev.description_en,url:window.location.href};
      try{
        if(navigator.share) await navigator.share(shareData);
        else{await navigator.clipboard.writeText(shareData.url); alert(lang==='ar'?'تم نسخ الرابط':'Link copied');}
      }catch(_){}
    });
  }

  function initContact(lang=loadLang()) {
    const form = $('#contactForm'); if (!form) return;
    const alertWrap = $('#contactAlert');
    const show = (type,msg)=>{ if(alertWrap) alertWrap.innerHTML=`<div class="alert alert-${type}">${msg}</div>`; };
    form.addEventListener('submit',ev=>{
      ev.preventDefault();
      const name=$('#name').value.trim(), email=$('#email').value.trim(), msg=$('#message').value.trim();
      const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if(!name||!email||!msg) return show('warning',i18n[lang].contactFill);
      if(!valid) return show('danger',i18n[lang].contactInvalidEmail);
      form.reset(); show('success',i18n[lang].contactSuccess);
    });
  }

  // --- UI Controls ---
  function bindUiControls(){
    $('#themeToggle')?.addEventListener('click',()=>{
      const next=loadTheme()==='dark'?'light':'dark'; applyTheme(next); saveTheme(next);
    });
    $('#langToggle')?.addEventListener('click',()=>{
      const next = loadLang() === 'ar' ? 'en' : 'ar';
      saveLang(next);
      applyLang(next);
    });
  }

  // --- Initialization ---
  function init() {
    const theme = loadTheme();
    const lang = loadLang();

    applyTheme(theme);
    applyLang(lang);
    renderQuickCategories();
    bindUiControls();

    console.log(`✅ App initialized with theme="${theme}" and lang="${lang}"`);
  }

  // --- Public API ---
  return { init };
})();

// Initialize app after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(App.init, 100);
});

