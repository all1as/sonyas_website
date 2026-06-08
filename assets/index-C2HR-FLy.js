(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const i of a)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function o(a){const i={};return a.integrity&&(i.integrity=a.integrity),a.referrerPolicy&&(i.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?i.credentials="include":a.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(a){if(a.ep)return;a.ep=!0;const i=o(a);fetch(a.href,i)}})();const w={logoName:"СОНЯ",logoSub:"фотограф",langSwitch:"EN",nav:{home:"ГЛАВНАЯ",standard:"ТАРИФ СТАНДАРТ",pro:"ТАРИФ ПРО",portfolio:"ПОРТФОЛИО",reviews:"ОТЗЫВЫ"},home:{greeting:"Привет, я Соня",bio:["Я фотограф, влюблённая в живой свет и настоящие эмоции.","Снимаю людей такими, какие они есть — без лишних поз и надуманных сюжетов. Мой стиль — нежный, атмосферный, с теплом внутри.","Если тебе близко то, что ты видишь — приходи на съёмку."],instagramNote:"Запись на съёмку — через Instagram",instagramBtn:"Перейти в Instagram"},standard:{title:"Тариф Стандарт",subtitle:"идеально для первой съёмки",backLabel:"← Главная",cards:[{name:"Стандарт",price:"...",features:["Продолжительность: ...","Количество обработанных фото: ...","Локация: ...","Срок сдачи: ..."]}],note:"Запись через Instagram",cta:"Записаться"},pro:{title:"Тариф Про",subtitle:"для тех, кто хочет большего",backLabel:"← Главная",cards:[{name:"Про",price:"...",features:["Продолжительность: ...","Количество обработанных фото: ...","Локация: ...","Образы: ...","Срок сдачи: ..."]}],note:"Запись через Instagram",cta:"Записаться"},portfolio:{title:"Портфолио",subtitle:"избранные работы",backLabel:"← Главная",labels:["фото 1","фото 2","фото 3","фото 4","фото 5","фото 6"]},reviews:{title:"Отзывы",subtitle:"что говорят клиенты",backLabel:"← Главная",items:[{author:"Аня",text:"Потрясающая съёмка! Соня умеет создать атмосферу, в которой чувствуешь себя абсолютно расслабленно. Результат превзошёл все ожидания."},{author:"Катя",text:"Лучший фотограф, с которым я работала. Очень внимательный подход, красивые кадры, приятная обработка — всё на высшем уровне."},{author:"Маша",text:"Спасибо за незабываемые фото! Всем советую — это было что-то волшебное. Обязательно приду ещё раз."}]}},B={logoName:"SONYA",logoSub:"photographer",langSwitch:"RU",nav:{home:"HOME",standard:"STANDARD PACKAGE",pro:"PRO PACKAGE",portfolio:"PORTFOLIO",reviews:"REVIEWS"},home:{greeting:"Hi, I'm Sonya",bio:["I'm a photographer in love with natural light and real emotions.","I capture people as they are — without forced poses or staged stories. My style is soft, atmospheric, and full of warmth.","If you feel a connection with what you see — come shoot with me."],instagramNote:"Book a session through Instagram",instagramBtn:"Go to Instagram"},standard:{title:"Standard Package",subtitle:"perfect for a first shoot",backLabel:"← Home",cards:[{name:"Standard",price:"...",features:["Duration: ...","Edited photos: ...","Location: ...","Delivery time: ..."]}],note:"Book via Instagram",cta:"Book Now"},pro:{title:"Pro Package",subtitle:"for those who want more",backLabel:"← Home",cards:[{name:"Pro",price:"...",features:["Duration: ...","Edited photos: ...","Location: ...","Outfits: ...","Delivery time: ..."]}],note:"Book via Instagram",cta:"Book Now"},portfolio:{title:"Portfolio",subtitle:"selected works",backLabel:"← Home",labels:["photo 1","photo 2","photo 3","photo 4","photo 5","photo 6"]},reviews:{title:"Reviews",subtitle:"what clients say",backLabel:"← Home",items:[{author:"Anna",text:"An amazing shoot! Sonya creates an atmosphere where you feel completely at ease. The result exceeded all expectations."},{author:"Kate",text:"The best photographer I have ever worked with. Very attentive, beautiful shots, lovely editing — everything at the highest level."},{author:"Maria",text:"Thank you for the unforgettable photos! Highly recommend — it was something magical. I will definitely come back."}]}},A={ru:w,en:B};let m="ru",c="home",v=!1,l=0;const b="https://www.instagram.com/",g=[{type:"img",src:"/sonyas_website/images/photo1.jpg"},{type:"ph",bg:"linear-gradient(145deg, #B4C0AE 0%, #9FADA2 100%)"},{type:"ph",bg:"linear-gradient(145deg, #C6B8AF 0%, #B0A49A 100%)"},{type:"ph",bg:"linear-gradient(145deg, #ADBDBC 0%, #9AACAB 100%)"},{type:"ph",bg:"linear-gradient(145deg, #C0BACC 0%, #A8A0B8 100%)"}],E=["linear-gradient(145deg, #C4BEB6 0%, #AEA89F 100%)","linear-gradient(145deg, #B4C0AE 0%, #9FADA2 100%)","linear-gradient(145deg, #C6B8AF 0%, #B0A49A 100%)","linear-gradient(145deg, #ADBDBC 0%, #9AACAB 100%)","linear-gradient(145deg, #C0BACC 0%, #A8A0B8 100%)","linear-gradient(145deg, #BFC4AE 0%, #A9AE9A 100%)"],r=()=>A[m];function k(){const e=document.getElementById("app");e.innerHTML=L(),j()}function L(){return`
    ${I()}
    <div class="overlay" id="overlay"></div>
    ${S()}
    <main class="main">
      ${C()}
      ${O()}
      ${x()}
      ${N()}
      ${D()}
    </main>
  `}function I(){return`
    <header class="header">
      <button class="logo" id="logoBtn">
        <span class="logo-name">${r().logoName}</span>
        <span class="logo-sub">${r().logoSub}</span>
      </button>
      <div class="header-right">
        <button class="lang-btn" id="langBtn">${r().langSwitch}</button>
        <button class="burger" id="burgerBtn" aria-label="Меню">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `}function S(){const e=r().nav,t=[{key:"home",label:e.home},{key:"standard",label:e.standard},{key:"pro",label:e.pro},{key:"portfolio",label:e.portfolio},{key:"reviews",label:e.reviews}];return`
    <nav class="sidebar ${v?"open":""}" id="sidebar">
      <button class="sidebar-close" id="sidebarClose">✕</button>
      <ul class="sidebar-nav">
        ${t.map(o=>`
          <li>
            <a href="#" data-route="${o.key}" class="${c===o.key?"active-link":""}">
              ${o.label}
            </a>
          </li>
        `).join("")}
      </ul>
    </nav>
  `}function C(){const e=r().home,t=g.map((s,a)=>`
    <div class="carousel-slide">
      ${s.type==="img"?`<img class="carousel-img" src="${s.src}" alt="фото ${a+1}">`:`<div class="photo-ph" style="background:${s.bg}">фото ${a+1}</div>`}
    </div>
  `).join(""),o=g.map((s,a)=>`
    <button class="dot ${a===l?"active":""}" data-dot="${a}"></button>
  `).join("");return`
    <section class="section ${c==="home"?"active":""}" id="s-home">
      <div class="carousel-wrap">
        <div class="carousel">
          <div class="carousel-track" id="track" style="transform:translateX(-${l*100}%)">
            ${t}
          </div>
        </div>
        <button class="carousel-btn prev" id="prevBtn">&#8249;</button>
        <button class="carousel-btn next" id="nextBtn">&#8250;</button>
        <div class="carousel-dots">${o}</div>
      </div>

      <div class="about">
        <h1>${e.greeting}</h1>
        ${e.bio.map(s=>`<p>${s}</p>`).join("")}
      </div>

      <div class="insta-cta">
        <p>${e.instagramNote}</p>
        <a class="btn" href="${b}" target="_blank" rel="noopener noreferrer">
          ${e.instagramBtn}
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
            <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
          </svg>
        </a>
      </div>
    </section>
  `}function O(){const e=r().standard;return`
    <section class="section ${c==="standard"?"active":""}" id="s-standard">
      <div class="page-wrap">
        <a href="#" class="back-link" data-route="home">${e.backLabel}</a>
        <h2 class="page-title">${e.title}</h2>
        <p class="page-subtitle">${e.subtitle}</p>
        ${e.cards.map(t=>`
          <div class="price-card">
            <div class="price-name">${t.name}</div>
            <div class="price-amount">${t.price}</div>
            <ul class="price-features">
              ${t.features.map(o=>`<li>${o}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
        <p class="price-note">${e.note}</p>
        <a class="btn" href="${b}" target="_blank" rel="noopener noreferrer">${e.cta}</a>
      </div>
    </section>
  `}function x(){const e=r().pro;return`
    <section class="section ${c==="pro"?"active":""}" id="s-pro">
      <div class="page-wrap">
        <a href="#" class="back-link" data-route="home">${e.backLabel}</a>
        <h2 class="page-title">${e.title}</h2>
        <p class="page-subtitle">${e.subtitle}</p>
        ${e.cards.map(t=>`
          <div class="price-card">
            <div class="price-name">${t.name}</div>
            <div class="price-amount">${t.price}</div>
            <ul class="price-features">
              ${t.features.map(o=>`<li>${o}</li>`).join("")}
            </ul>
          </div>
        `).join("")}
        <p class="price-note">${e.note}</p>
        <a class="btn" href="${b}" target="_blank" rel="noopener noreferrer">${e.cta}</a>
      </div>
    </section>
  `}function N(){const e=r().portfolio;return`
    <section class="section ${c==="portfolio"?"active":""}" id="s-portfolio">
      <div class="portfolio-wrap">
        <a href="#" class="back-link" data-route="home">${e.backLabel}</a>
        <h2 class="page-title">${e.title}</h2>
        <p class="page-subtitle">${e.subtitle}</p>
        <div class="portfolio-grid">
          ${E.map((t,o)=>`
            <div class="portfolio-ph" style="background:${t}">${e.labels[o]??""}</div>
          `).join("")}
        </div>
      </div>
    </section>
  `}function D(){const e=r().reviews;return`
    <section class="section ${c==="reviews"?"active":""}" id="s-reviews">
      <div class="page-wrap">
        <a href="#" class="back-link" data-route="home">${e.backLabel}</a>
        <h2 class="page-title">${e.title}</h2>
        <p class="page-subtitle">${e.subtitle}</p>
        ${e.items.map(t=>`
          <div class="review-card">
            <div class="review-author">${t.author}</div>
            <p class="review-text">&ldquo;${t.text}&rdquo;</p>
          </div>
        `).join("")}
      </div>
    </section>
  `}function $(e){c=e,h(),document.querySelectorAll(".section").forEach(t=>{t.classList.toggle("active",t.id===`s-${e}`)}),document.querySelectorAll(".sidebar-nav a").forEach(t=>{t.classList.toggle("active-link",t.dataset.route===e)}),window.scrollTo({top:0,behavior:"smooth"})}function p(e){l=(e+g.length)%g.length;const t=document.getElementById("track");t&&(t.style.transform=`translateX(-${l*100}%)`),document.querySelectorAll(".dot").forEach((o,s)=>{o.classList.toggle("active",s===l)})}function P(){var e,t;v=!0,(e=document.getElementById("sidebar"))==null||e.classList.add("open"),(t=document.getElementById("overlay"))==null||t.classList.add("open"),document.body.style.overflow="hidden"}function h(){var e,t;v=!1,(e=document.getElementById("sidebar"))==null||e.classList.remove("open"),(t=document.getElementById("overlay"))==null||t.classList.remove("open"),document.body.style.overflow=""}function j(){var o,s,a,i,d,f,y;(o=document.getElementById("logoBtn"))==null||o.addEventListener("click",()=>$("home")),(s=document.getElementById("langBtn"))==null||s.addEventListener("click",()=>{m=m==="ru"?"en":"ru",k()}),(a=document.getElementById("burgerBtn"))==null||a.addEventListener("click",P),(i=document.getElementById("sidebarClose"))==null||i.addEventListener("click",h),(d=document.getElementById("overlay"))==null||d.addEventListener("click",h),document.querySelectorAll("[data-route]").forEach(n=>{n.addEventListener("click",u=>{u.preventDefault(),$(n.dataset.route)})}),(f=document.getElementById("prevBtn"))==null||f.addEventListener("click",()=>p(l-1)),(y=document.getElementById("nextBtn"))==null||y.addEventListener("click",()=>p(l+1)),document.querySelectorAll(".dot").forEach(n=>{n.addEventListener("click",()=>p(Number(n.dataset.dot)))});let e=0;const t=document.querySelector(".carousel");t==null||t.addEventListener("touchstart",n=>{e=n.touches[0].clientX},{passive:!0}),t==null||t.addEventListener("touchend",n=>{const u=e-n.changedTouches[0].clientX;Math.abs(u)>45&&p(l+(u>0?1:-1))})}k();
