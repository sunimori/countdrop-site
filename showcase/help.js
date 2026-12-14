// The build supplies the UI labels. Product copy stays in the site's own dictionaries.
(() => {
  'use strict';
  const labels = {"en":{"home":"Overview","support":"Support","privacy":"Privacy policy","terms":"Terms of use","website-privacy":"Website privacy","hero":"How can we help?","search":"Search questions","faq":"FAQ","jump":"Contact support","contact":"Contact support","copy":"Copy email address","copied":"Copied","manual":"Select and copy the address","send":"Send email","empty":"No matches. Try another keyword or email us.","toc":"On this page","top":"Back to top","skip":"Skip to content","free":"What can I play for free?"},"zh-Hans":{"home":"产品首页","support":"技术支持","privacy":"隐私政策","terms":"使用条款","website-privacy":"网站隐私","hero":"有什么可以帮你？","search":"搜索常见问题","faq":"常见问题","jump":"联系支持","contact":"联系支持团队","copy":"复制邮箱地址","copied":"已复制","manual":"请手动复制邮箱地址","send":"发送邮件","empty":"没有找到相关问题。换个关键词，或直接给我们发邮件。","toc":"本页目录","top":"回到顶部","skip":"跳到正文","free":"哪些内容可以免费体验？"},"zh-Hant":{"home":"產品首頁","support":"技術支援","privacy":"隱私權政策","terms":"使用條款","website-privacy":"網站隱私權","hero":"有什麼可以幫你？","search":"搜尋常見問題","faq":"常見問題","jump":"聯絡支援","contact":"聯絡支援團隊","copy":"複製電子郵件地址","copied":"已複製","manual":"請手動複製電子郵件地址","send":"傳送郵件","empty":"找不到相關問題。請換個關鍵字，或直接寫信給我們。","toc":"本頁目錄","top":"回到頂端","skip":"跳到本文","free":"哪些內容可以免費體驗？"},"ja":{"home":"製品トップ","support":"サポート","privacy":"プライバシーポリシー","terms":"利用規約","website-privacy":"サイトのプライバシー","hero":"お困りですか？","search":"よくある質問を検索","faq":"よくある質問","jump":"お問い合わせ","contact":"サポートに問い合わせる","copy":"メールアドレスをコピー","copied":"コピーしました","manual":"アドレスを手動でコピーしてください","send":"メールを送る","empty":"該当する質問がありません。別の言葉で検索するか、メールでお問い合わせください。","toc":"このページの目次","top":"ページの先頭へ","skip":"本文へ移動","free":"無料でどこまで遊べますか？"},"ko":{"home":"제품 홈","support":"지원","privacy":"개인정보 처리방침","terms":"이용약관","website-privacy":"웹사이트 개인정보 처리방침","hero":"무엇을 도와드릴까요?","search":"자주 묻는 질문 검색","faq":"자주 묻는 질문","jump":"문의하기","contact":"지원팀에 문의하기","copy":"이메일 주소 복사","copied":"복사했습니다","manual":"주소를 직접 복사해 주세요","send":"이메일 보내기","empty":"일치하는 질문이 없습니다. 다른 검색어를 입력하거나 이메일을 보내 주세요.","toc":"이 페이지의 목차","top":"맨 위로","skip":"본문으로 건너뛰기","free":"어디까지 무료로 플레이할 수 있나요?"},"es":{"home":"Inicio","support":"Soporte","privacy":"Política de privacidad","terms":"Condiciones de uso","website-privacy":"Privacidad del sitio web","hero":"¿Cómo podemos ayudarte?","search":"Buscar preguntas","faq":"Preguntas frecuentes","jump":"Contactar","contact":"Contactar con soporte","copy":"Copiar correo electrónico","copied":"Copiado","manual":"Copia la dirección manualmente","send":"Enviar correo","empty":"No hay resultados. Prueba con otra palabra o escríbenos.","toc":"En esta página","top":"Volver arriba","skip":"Saltar al contenido","free":"¿A qué puedo jugar gratis?"},"fr":{"home":"Accueil","support":"Assistance","privacy":"Politique de confidentialité","terms":"Conditions d’utilisation","website-privacy":"Confidentialité du site","hero":"Besoin d’aide ?","search":"Rechercher une question","faq":"Questions fréquentes","jump":"Nous contacter","contact":"Contacter l’assistance","copy":"Copier l’adresse e-mail","copied":"Adresse copiée","manual":"Copiez l’adresse manuellement","send":"Envoyer un e-mail","empty":"Aucun résultat. Essayez un autre mot ou écrivez-nous.","toc":"Sur cette page","top":"Retour en haut","skip":"Aller au contenu","free":"À quoi puis-je jouer gratuitement ?"},"de":{"home":"Übersicht","support":"Support","privacy":"Datenschutz","terms":"Nutzungsbedingungen","website-privacy":"Datenschutz der Website","hero":"Wie können wir helfen?","search":"Fragen durchsuchen","faq":"Häufige Fragen","jump":"Kontakt","contact":"Support kontaktieren","copy":"E-Mail-Adresse kopieren","copied":"Kopiert","manual":"Bitte die Adresse manuell kopieren","send":"E-Mail senden","empty":"Keine Treffer. Versuche ein anderes Stichwort oder schreib uns.","toc":"Auf dieser Seite","top":"Nach oben","skip":"Zum Inhalt","free":"Was kann ich kostenlos spielen?"},"pt-BR":{"home":"Início","support":"Suporte","privacy":"Política de privacidade","terms":"Termos de uso","website-privacy":"Privacidade do site","hero":"Como podemos ajudar?","search":"Pesquisar perguntas","faq":"Perguntas frequentes","jump":"Fale conosco","contact":"Fale com o suporte","copy":"Copiar endereço de e-mail","copied":"Copiado","manual":"Copie o endereço manualmente","send":"Enviar e-mail","empty":"Nenhum resultado. Tente outra palavra ou envie um e-mail.","toc":"Nesta página","top":"Voltar ao topo","skip":"Ir para o conteúdo","free":"O que posso jogar de graça?"},"it":{"home":"Home","support":"Assistenza","privacy":"Informativa sulla privacy","terms":"Termini di utilizzo","website-privacy":"Privacy del sito","hero":"Come possiamo aiutarti?","search":"Cerca una domanda","faq":"Domande frequenti","jump":"Contattaci","contact":"Contatta l’assistenza","copy":"Copia indirizzo e-mail","copied":"Copiato","manual":"Copia l’indirizzo manualmente","send":"Invia e-mail","empty":"Nessun risultato. Prova un’altra parola o scrivici.","toc":"In questa pagina","top":"Torna in alto","skip":"Vai al contenuto","free":"A cosa posso giocare gratis?"},"ru":{"home":"Обзор","support":"Поддержка","privacy":"Конфиденциальность","terms":"Условия использования","website-privacy":"Конфиденциальность сайта","hero":"Чем мы можем помочь?","search":"Поиск по вопросам","faq":"Частые вопросы","jump":"Связаться","contact":"Служба поддержки","copy":"Скопировать адрес почты","copied":"Скопировано","manual":"Скопируйте адрес вручную","send":"Написать письмо","empty":"Ничего не найдено. Попробуйте другое слово или напишите нам.","toc":"На этой странице","top":"Наверх","skip":"Перейти к содержанию","free":"Во что можно играть бесплатно?"},"ar":{"home":"الرئيسية","support":"الدعم","privacy":"سياسة الخصوصية","terms":"شروط الاستخدام","website-privacy":"خصوصية الموقع","hero":"كيف يمكننا مساعدتك؟","search":"ابحث في الأسئلة","faq":"الأسئلة الشائعة","jump":"تواصل معنا","contact":"تواصل مع فريق الدعم","copy":"نسخ عنوان البريد الإلكتروني","copied":"تم النسخ","manual":"انسخ العنوان يدويًا","send":"إرسال بريد إلكتروني","empty":"لم نعثر على نتائج. جرّب كلمة أخرى أو راسلنا.","toc":"في هذه الصفحة","top":"العودة إلى الأعلى","skip":"الانتقال إلى المحتوى","free":"ما الذي يمكنني لعبه مجانًا؟"}};
  const root = document.documentElement;
  const query = document.querySelector('#query');
  const entries = [...document.querySelectorAll('.questions details')];
  const empty = document.querySelector('.empty');
  const copy = document.querySelector('.copy');
  const status = document.querySelector('.email [role=status]');
  const brand = document.querySelector('.brand');
  let ui, timer;
  const fold = text => text.normalize('NFKC').toLocaleLowerCase(root.lang).trim();
  function filter() {
    const words = fold(query.value).split(/\s+/);
    let found = 0;
    entries.forEach(entry => {
      const answer = fold(entry.textContent);
      entry.hidden = !words.every(word => answer.includes(word));
      if (!entry.hidden) found++;
    });
    empty.hidden = found > 0;
  }
  if (query) {
    query.addEventListener('input', filter);
    document.addEventListener('keydown', e => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || e.isComposing ||
          e.target.closest('input,textarea,[contenteditable],#languages')) return;
      e.preventDefault();
      query.focus();
    });
    window.addEventListener('pageshow', filter);
  }
  const links = [...document.querySelectorAll('.toc nav a')];
  const sections = [...document.querySelectorAll('article section')];
  let active = -1;
  function track() {
    if (!sections.length) return;
    let current = 0;
    sections.forEach((section, i) => {
      if (section.getBoundingClientRect().top <= 85) current = i;
    });
    if (scrollY + innerHeight >= root.scrollHeight - 2) {
      const target = sections.findIndex(s => '#' + s.id === location.hash);
      current = target >= 0 && sections[target].getBoundingClientRect().top >= 0 ? target : sections.length - 1;
    }
    if (active === current) return;
    active = current;
    links.forEach((link, i) => {
      link.classList.toggle('active', i === current);
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }
  if (links.length) {
    for (const event of ['scroll','resize','hashchange','pageshow']) {
      window.addEventListener(event, track, { passive:true });
    }
  }
  function localize() {
    ui = labels[root.lang] || labels.en;
    const studio = new URL(brand.href);
    studio.searchParams.set('lang', root.lang);
    brand.href = studio.href;
    if (document.body.dataset.app === 'kotobaia') {
      const route = location.pathname.split('/')[1];
      if (ui[route]) document.title = ui[route] + ' — Kotobaia';
    }
    document.querySelectorAll('[data-help]').forEach(node => {
      node.textContent = ui[node.dataset.help];
    });
    document.querySelectorAll('[data-help-label]').forEach(node => {
      const label = ui[node.dataset.helpLabel];
      node.setAttribute('aria-label', label);
      if (node === query) node.placeholder = label;
      if (node === copy) node.title = label;
    });
    // The original Kotobaia translations include chapter numbers. The template supplies them.
    document.querySelectorAll('.policy [data-en].chapter').forEach(node => {
      node.textContent = node.textContent.replace(/^\s*[0-9٠-٩]+[.、．]\s*/, '');
    });
    if (query) {
      query.value = '';
      filter();
    }
    status.textContent = '';
    track();
  }
  copy.addEventListener('click', async () => {
    clearTimeout(timer);
    const address = copy.previousElementSibling;
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      status.textContent = ui.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = ui.manual;
    }
    timer = setTimeout(() => { status.textContent = ''; }, 2600);
  });
  localize();
  root.classList.add('enhanced');
  if (document.querySelector('[data-help]')) {
    new MutationObserver(localize).observe(root, {attributes:true, attributeFilter:['lang']});
  }
})();
