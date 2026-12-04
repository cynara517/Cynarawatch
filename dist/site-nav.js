/* Keep language explicit across sections, even without local storage. */
(()=>{
  window.carrySiteLanguage=()=>{
    for(const link of document.querySelectorAll('a[href]')){
      const href=link.getAttribute('href');
      if(!href||href.startsWith('#')||link.hasAttribute('download'))continue;
      const target=new URL(href,location.href);
      if(target.origin==='https://scholar.google.com' && target.pathname==='/citations'){
        target.searchParams.set('hl',language==='zh'?'zh-CN':'en');
        link.href=target.href;
        continue;
      }
      if(target.origin!==location.origin||!target.pathname.endsWith('.html'))continue;
      target.searchParams.set('lang',language);link.href=target.href;
    }
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', carrySiteLanguage, {once: true});
  } else {
    carrySiteLanguage();
  }
  document.addEventListener('chemwatch-language',carrySiteLanguage);
})();
