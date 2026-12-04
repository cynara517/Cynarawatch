"use strict";
const languageKey = "chemwatch-language";
const supportedLanguage = lang => ["zh","en"].includes(lang);
function savedLanguage() {
  try {
    const saved=localStorage.getItem(languageKey);
    if (supportedLanguage(saved)) return saved;
  } catch {}
  return null;
}
const requestedLanguage=new URLSearchParams(location.search).get("lang");
const returningToPage=performance.getEntriesByType("navigation")[0]?.type==="back_forward";
function initialLanguage() {
  const saved=savedLanguage();
  if (returningToPage && saved) return saved;
  if (supportedLanguage(requestedLanguage)) return requestedLanguage;
  if (saved) return saved;
  return navigator.language?.toLowerCase().startsWith("en") ? "en" : "zh";
}

let language=initialLanguage();
const tr=(zh,en)=>language==="en"?en:zh;
const locale=()=>tr("zh-CN","en-US");
const staticCopy=[];
for (const [key,attribute] of [["en",null],["enAria","aria-label"],["enPlaceholder","placeholder"],["enContent","content"],["enAlt","alt"]]) {
  const selector="[data-"+key.replace(/[A-Z]/g,c=>"-"+c.toLowerCase())+"]";
  for (const element of document.querySelectorAll(selector)) {
    staticCopy.push({element,attribute,zh:attribute?element.getAttribute(attribute):element.textContent,en:element.dataset[key]});
  }
}
function translatePage() {
  document.documentElement.lang=locale();
  for (const {element,attribute,zh,en} of staticCopy) {
    if (attribute) element.setAttribute(attribute,tr(zh,en));
    else element.textContent=tr(zh,en);
  }
  document.querySelectorAll("[data-lang]").forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.lang===language)));
}
function selectLanguage(next) {
  const url=new URL(location.href);
  if (url.searchParams.get("lang")!==next) {
    url.searchParams.set("lang",next);
    window.history.replaceState(window.history.state,"",url);
  }
  try { localStorage.setItem(languageKey,next); } catch {}
  if (language===next) return;
  language=next;
  translatePage();
  document.dispatchEvent(new Event("chemwatch-language"));
}
translatePage();
if (returningToPage || supportedLanguage(requestedLanguage)) selectLanguage(language);
for (const button of document.querySelectorAll("[data-lang]")) {
  button.addEventListener("click",()=>selectLanguage(button.dataset.lang));
}
window.addEventListener("pageshow",event=>{
  if (!event.persisted) return;
  const saved=savedLanguage();
  if (saved && saved!==language) selectLanguage(saved);
});
