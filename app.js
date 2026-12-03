/* Данные и рендер сайта. Без зависимостей. */
const PHONE = "+7 984 157-92-20";
const WA = "79841579220";

const MODELS = [
  {
    id: "hhx1200", name: "HHX1200", type: "loader",
    cls: "Мини-погрузчик", tag: "Мини-погрузчик · бензин · 4×4",
    sub: "Shandong ZL928 · 2026 год · новый · бензин EURO-5",
    price: 390000,
    short: [["Масса", "850 кг"], ["Грузоподъёмность", "320 кг"], ["Мощность", "23 л.с."], ["Ковш", "0,13 м³"]],
    specs: {
      "Двигатель": "2-цилиндровый бензин Ruidong / Koop · 739 см³",
      "Мощность": "17 кВт · 23 л.с.",
      "Масса": "850 кг",
      "Грузоподъёмность": "320 кг · макс. 400",
      "Ковш": "0,13 м³",
      "Высота подъёма": "2 586 мм",
      "Высота выгрузки": "2 010 мм",
      "Ход": "колёса / гусеницы"
    },
    desc: "Погрузка, планировка, уборка территории. Самая лёгкая машина линейки — для объектов с ограниченным доступом.",
    imgs: ["img/hhx1200-3.jpg", "img/hhx1200-4.jpg", "img/hhx1200-1.jpg", "img/hhx1200-2.jpg", "img/hhx1200-5.jpg"],
    row: ["Мини-погрузчик", "850 кг", "23 л.с. · бензин", "320 кг · макс. 400", "0,13 м³"]
  },
  {
    id: "380", name: "380", type: "loader",
    cls: "Мини-погрузчик", tag: "Мини-погрузчик · бортповорот",
    sub: "380 Skid Steer · новый · бензин EURO-5 · гусеницы или колёса",
    price: 300000,
    short: [["Масса", "700 кг"], ["Грузоподъёмность", "200 кг"], ["Мощность", "23 л.с."], ["Ковш", "0,15 м³"]],
    specs: {
      "Двигатель": "Runtong R740-1 · бензин",
      "Мощность": "16,8 кВт · 23 л.с.",
      "Масса": "700 кг",
      "Грузоподъёмность": "200 кг · макс. 375",
      "Ковш": "0,15 м³",
      "Высота выгрузки": "1 880 мм",
      "Расход": "≤ 6,7 л/ч · бак 30 л",
      "Ход": "гусеницы / колёса"
    },
    desc: "Самая доступная машина линейки. Бортовой поворот — разворот на месте в тесном дворе и на складе.",
    imgs: ["img/380-1.jpg", "img/380-2.jpg", "img/380-3.jpg", "img/380-4.jpg", "img/380-5.jpg", "img/380-6.jpg"],
    row: ["Мини-погрузчик", "700 кг", "23 л.с. · бензин", "200 кг · макс. 375", "0,15 м³"]
  },
  {
    id: "904", name: "904", type: "loader",
    cls: "Мини-погрузчик", tag: "Мини-погрузчик · дизель · 4×4",
    sub: "25 л.с. · 4×4 · 400 кг · ковш 1 м · высота 1,6 м",
    price: 230000,
    badge: "ПОД ЗАКАЗ",
    short: [["Масса", "700 кг"], ["Грузоподъёмность", "400 кг"], ["Мощность", "25 л.с."], ["Ковш", "1 м"]],
    specs: {
      "Двигатель": "дизель · 25 л.с.",
      "Привод": "полный 4×4",
      "Грузоподъёмность": "400 кг",
      "Ковш": "1 м",
      "Высота подъёма": "2 300 мм",
      "Высота выгрузки": "1 700 мм",
      "Масса": "700 кг",
      "Габариты": "2 800 × 1 100 × 1 600 мм"
    },
    desc: "Ферма, склад, теплица и стройка. Проходит в проёмы высотой 1,6 м, поднимает 400 кг.",
    imgs: ["img/904-1.jpg", "img/904-2.jpg", "img/904-3.jpg", "img/904-4.jpg", "img/904-5.jpg"],
    row: ["Мини-погрузчик", "700 кг", "25 л.с. · дизель", "400 кг", "1 м"]
  },
  {
    id: "s70", name: "S70", type: "loader",
    cls: "Мини-погрузчик", tag: "Мини-погрузчик · дизель · 4×4",
    sub: "S70 Skid Steer · 25 л.с. дизель · EURO V / EPA · колёса / гусеницы",
    price: 590000,
    short: [["Масса", "1 200 кг"], ["Грузоподъёмность", "390 кг"], ["Мощность", "25 л.с."], ["Ковш", "0,22 м³"]],
    specs: {
      "Двигатель": "Хайтон 740 · дизель",
      "Мощность": "25 л.с.",
      "Масса": "1 200 кг",
      "Грузоподъёмность": "390 кг · макс. 490",
      "Ковш": "1 000 мм · 0,22 м³",
      "Высота подъёма": "2 900 мм",
      "Высота выгрузки": "2 200 мм",
      "Ход": "колёса / гусеницы"
    },
    desc: "Самый сильный мини-погрузчик линейки: дизель, ковш 0,22 м³, подъём до 2,9 м. Для стройки и склада.",
    imgs: ["img/s70-1.jpg", "img/s70-2.jpg", "img/s70-3.jpg", "img/s70-4.jpg", "img/s70-5.jpg", "img/s70-6.jpg"],
    row: ["Мини-погрузчик", "1 200 кг", "25 л.с. · дизель", "390 кг · макс. 490", "0,22 м³"]
  },
  {
    id: "h600", name: "H600", type: "loader",
    cls: "Мини-погрузчик", tag: "Мини-погрузчик · электрический · 4×4",
    sub: "4 кВт · 500 кг · 4×4 · не требует постановки на учёт",
    price: 350000,
    badge: "ПОД ЗАКАЗ",
    short: [["Масса", "1,1 т"], ["Грузоподъёмность", "500 кг"], ["Мотор", "4 кВт"], ["Время работы", "6–7 ч"]],
    specs: {
      "Мотор": "4 кВт · бесщёточный · версия 6 кВт",
      "Гидромотор": "4 кВт",
      "Грузоподъёмность": "500 кг",
      "Масса": "1,1 т",
      "Высота подъёма": "2 800 мм",
      "Высота выгрузки": "2 100 мм",
      "АКБ": "10 шт. · зарядка 5–7 ч",
      "Время работы": "6–7 ч"
    },
    desc: "Склад, двор и закрытые помещения. Электрический привод без выхлопа, не требует регистрации.",
    imgs: ["img/h600-1.jpg", "img/h600-2.jpg", "img/h600-3.jpg", "img/h600-4.jpg", "img/h600-5.jpg"],
    row: ["Мини-погрузчик", "1,1 т", "4 кВт · электро", "500 кг", "1,2 м · 0,3 м³"]
  },
  {
    id: "907", name: "907", type: "loader",
    cls: "Фронтальный погрузчик", tag: "Фронтальный погрузчик · дизель · 4×4",
    sub: "32 л.с. дизель Changchai · 600 кг · 4×4 · масса 1,1 т",
    price: 280000,
    short: [["Масса", "1,1 т"], ["Грузоподъёмность", "600 кг"], ["Мощность", "32 л.с."], ["Ковш", "1,2 м · 0,3 м³"]],
    specs: {
      "Двигатель": "дизель Changchai · 1 цилиндр",
      "Мощность": "32 л.с. · версии 25 / 28 л.с.",
      "Масса": "1,1 т",
      "Грузоподъёмность": "600 кг",
      "Ковш": "1,2 м · 0,3 м³",
      "Высота подъёма": "2 800 мм",
      "Высота выгрузки": "2 000 мм",
      "Привод": "полный 4×4 · гидроруль"
    },
    desc: "Двор, ферма и склад. Компактный фронтальный погрузчик с полным приводом и гидравлическим рулём.",
    imgs: ["img/907-1.jpg", "img/907-2.jpg", "img/907-3.jpg", "img/907-4.jpg", "img/907-5.jpg"],
    row: ["Фронтальный", "1,1 т", "32 л.с. · дизель", "600 кг", "1,2 м · 0,3 м³"]
  },
  {
    id: "zl932", name: "ZL932", type: "loader",
    cls: "Фронтальный погрузчик", tag: "Фронтальный погрузчик · дизель · 4×4",
    sub: "дизель 490Q 2,2 л · автомат · закрытая кабина · ковш 0,8 м³",
    price: 620000,
    short: [["Грузоподъёмность", "1 500 кг"], ["Ковш", "0,8 м³"], ["Мощность", "58 л.с."], ["Высота подъёма", "4 000 мм"]],
    specs: {
      "Двигатель": "дизель 490Q · 4 цилиндра · 2,2 л",
      "Мощность": "58 л.с.",
      "Грузоподъёмность": "1 500 кг",
      "Ковш": "0,8 м³",
      "Высота подъёма": "4 000 мм",
      "Высота выгрузки": "3 200 мм",
      "КПП": "бесступенчатая · 2 диапазона",
      "Кабина": "закрытая · джойстик"
    },
    desc: "Сыпучие грузы, щебень, песок, погрузка в самосвал. Закрытая кабина и автомат — работа круглый год.",
    imgs: ["img/zl932-1.jpg", "img/zl932-2.jpg", "img/zl932-3.jpg", "img/zl932-4.jpg", "img/zl932-5.jpg", "img/zl932-6.jpg"],
    row: ["Фронтальный", "—", "58 л.с. · дизель", "1 500 кг", "0,8 м³"]
  },
  {
    id: "bizon12", name: "12", type: "excavator",
    cls: "Мини-экскаватор", tag: "Мини-экскаватор · дизель · гусеничный",
    sub: "дизель Kechai 192F · ковш 400 мм · джойстиковое управление",
    price: 280000,
    short: [["Масса", "750 кг"], ["Глубина копания", "1 700 мм"], ["Мощность", "12 л.с."], ["Ковш", "400 мм"]],
    specs: {
      "Двигатель": "дизель Kechai 192F",
      "Мощность": "12 л.с. · 7 кВт",
      "Масса": "750 кг",
      "Габариты": "2 200 × 950 × 2 200 мм",
      "Глубина копания": "1 700 мм",
      "Радиус копания": "3 000 мм",
      "Ковш": "0,025 м³ · 400 мм",
      "Управление": "джойстик · 18 МПа"
    },
    desc: "Траншеи, коммуникации, благоустройство. Проходит в калитку и работает в стеснённых условиях.",
    imgs: ["img/bizon12-1.jpg", "img/bizon12-2.jpg", "img/bizon12-3.jpg", "img/bizon12-4.jpg", "img/bizon12-5.jpg"],
    row: ["Мини-экскаватор", "750 кг", "12 л.с. · дизель", "копание 1 700 мм", "0,025 м³ · 400 мм"]
  },
  {
    id: "bizon18", name: "18", type: "excavator",
    cls: "Мини-экскаватор", tag: "Мини-экскаватор · дизель · гусеничный",
    sub: "3-цилиндровый дизель Laidong · 1 200 кг · ковш 400 мм",
    price: 470000,
    short: [["Масса", "1 200 кг"], ["Глубина копания", "2 200 мм"], ["Мощность", "28 л.с."], ["Ковш", "400 мм"]],
    specs: {
      "Двигатель": "Laidong 380 · 3 цилиндра · дизель",
      "Мощность": "28 л.с. · 20 кВт",
      "Масса": "1 200 кг",
      "Габариты": "2 600 × 1 100 × 2 344 мм",
      "Глубина копания": "2 200 мм",
      "Радиус копания": "3 300 мм",
      "Ковш": "0,035 м³ · 400 мм",
      "Управление": "джойстик · пилотное"
    },
    desc: "Производительность машины классом тяжелее при компактных габаритах: траншеи, демонтаж, благоустройство.",
    imgs: ["img/bizon18-1.jpg", "img/bizon18-2.jpg", "img/bizon18-3.jpg", "img/bizon18-4.jpg", "img/bizon18-5.jpg"],
    row: ["Мини-экскаватор", "1 200 кг", "28 л.с. · дизель", "копание 2 200 мм", "0,035 м³ · 400 мм"]
  },
  {
    id: "kran35", name: "Кран 3,5 т", type: "crane",
    cls: "Погрузчик с краном", tag: "Погрузчик с краном · дизель · 4×4",
    sub: "3,5 т · 42 кВт · 4WD · стрела 12 м · кран 3 т",
    price: 1700000,
    badge: "ПОД ЗАКАЗ",
    short: [["Грузоподъёмность", "3,5 т"], ["Кран", "3 т"], ["Стрела", "12 м"], ["Масса", "5,3 т"]],
    specs: {
      "Двигатель": "Yunnei 490 turbo · 42 кВт",
      "Грузоподъёмность": "3,5 т",
      "Кран": "гидравлическая лебёдка 3 т",
      "Стрела": "3 м · 4 секции · U-образная",
      "Высота подъёма": "до 12 м",
      "Привод": "полный 4WD · мосты с редукторами",
      "Масса": "5,3 т",
      "Габариты": "5,4 × 2 × 3,3 м"
    },
    desc: "Погрузка, разгрузка и монтаж на высоту до 12 м. Погрузчик и кран на одной базе.",
    imgs: ["img/kran35-1.jpg", "img/kran35-2.jpg", "img/kran35-3.jpg", "img/kran35-4.jpg", "img/kran35-5.jpg"],
    row: ["Погрузчик с краном", "5,3 т", "42 кВт · дизель", "3,5 т + кран 3 т", "стрела 12 м"]
  },
  {
    id: "krauler3", name: "Краулер 3 т", type: "crane",
    cls: "Гусеничный мини-кран", tag: "Гусеничный мини-кран · дизель + 380 В",
    sub: "3 т · радиус 10 м · высота 10,8 м · ширина 80 см",
    price: 1420000,
    badge: "ПОД ЗАКАЗ",
    short: [["Грузоподъёмность", "3 т"], ["Рабочий радиус", "10 м"], ["Высота подъёма", "10,8 м"], ["Ширина", "80 см"]],
    specs: {
      "Грузоподъёмность": "3 т",
      "Собственный вес": "2,7 т",
      "Рабочий радиус": "10 м",
      "Высота подъёма": "10,8 м",
      "Стрела": "6 секций · марганцевая сталь",
      "Питание": "дизель Changchai 380G + 380 В",
      "Гусеницы": "резиновые · 220 мм",
      "Габариты": "3 500 × 800 × 1 850 мм"
    },
    desc: "Монтаж на этажах, кровля, подстанции, работа внутри цехов. Ширина 80 см, резиновые гусеницы.",
    imgs: ["img/krauler3-1.jpg", "img/krauler3-2.jpg", "img/krauler3-3.jpg", "img/krauler3-4.jpg", "img/krauler3-5.jpg"],
    row: ["Гусеничный мини-кран", "2,7 т", "14,7 кВт · дизель + 380 В", "3 т", "стрела 10,8 м"]
  },
  {
    id: "krauler5", name: "Краулер 5 т", type: "crane",
    cls: "Гусеничный мини-кран", tag: "Гусеничный мини-кран · дизель + 380 В",
    sub: "5 т · радиус 15 м · высота 17 м · дизель + 380 В",
    price: 2220000,
    badge: "ПОД ЗАКАЗ",
    short: [["Грузоподъёмность", "5 т"], ["Рабочий радиус", "15 м"], ["Высота подъёма", "17 м"], ["Масса", "6,7 т"]],
    specs: {
      "Грузоподъёмность": "5 т",
      "Собственный вес": "6,7 т",
      "Рабочий радиус": "15 м",
      "Высота подъёма": "17 м",
      "Стрела": "4 м × 5 секций · марганцевая сталь",
      "Питание": "дизель Yuchai 490CC + 380 В",
      "Гусеницы": "резиновые · 300 мм",
      "Габариты": "4 700 × 1 500 × 2 250 мм"
    },
    desc: "Тяжёлый монтаж, кровля и подстанции. Радиус 15 м, высота 17 м, резиновые гусеницы.",
    imgs: ["img/krauler5-1.jpg", "img/krauler5-2.jpg", "img/krauler5-3.jpg", "img/krauler5-4.jpg", "img/krauler5-5.jpg"],
    row: ["Гусеничный мини-кран", "6,7 т", "Yuchai 490 · дизель + 380 В", "5 т", "стрела 17 м"]
  }
];

const ATTACH = [
  ["Отвал бульдозерный", "700 мм · поворот 32° · 140 кг"],
  ["Ковш 635 / 665", "0,16 / 0,20 м³ · 1 150 / 1 235 мм"],
  ["Ковш 4-в-1", "0,15 м³ · 130 кг"],
  ["Скальный ковш", "920 × 373 мм · 99 кг"],
  ["Выравниватель грунта", "1 200 мм · 42 кг"],
  ["Грунтозасыпатель", "1 285 мм · 16 МПа · 124 кг"],
  ["Рыхлитель", "610 мм · 43 кг"],
  ["Вилы поддонные", "200 кг · вилы 910 мм"],
  ["Гидромолот", "80–100 Дж · 130 кг"],
  ["Ямобур", "Ø 150–200 мм · 370 Н·м"],
  ["Траншеекопатель", "120 × 800 мм · 178 кг"],
  ["Щётка снегоуборочная", "1 300 мм · Ø 500 мм"],
  ["Снегоотбрасыватель", "1 075 мм · 148,5 кг"],
  ["Косилка", "1 360 мм · 3 ножа"]
];

const FAQ = [
  ["Подберёте машину под задачу?", "Да. Опишите объём работ, грунт и ширину проезда — предложим 1–2 модели из 12 и комплект навесного, посчитаем под ключ до Уссурийска."],
  ["Почему цены ниже рынка?", "Прямой импорт с завода, без посредников и дилерских наценок. Цена уже включает доставку до Уссурийска."],
  ["Как быстро привезёте?", "Со склада в Уссурийске — от 1 дня. Под заказ с завода — 3–5 недель, срок фиксируем в договоре."],
  ["Есть гарантия и запчасти?", "Гарантия 1 год, запчасти и расходники на складе в Уссурийске, поставка запчастей бесплатная."],
  ["Какая техника не требует регистрации?", "Электрический мини-погрузчик H600 с мотором 4 кВт: не требует постановки на учёт и ПСМ, работает без выхлопа в цеху и на складе."],
  ["Можно купить навесное отдельно?", "Да, навесное и техника — от одной единицы. Для парка техники и дилеров действуют специальные условия."],
  ["Работаете с юрлицами и дилерами?", "Да. Скидки при заказе от 3 единиц, приоритетная отгрузка партий, индивидуальные условия оплаты и доставки по РФ и СНГ."]
];

const money = n => n.toLocaleString("ru-RU") + " ₽";
const waLink = text => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;

/* ---------- карточки ---------- */
const cardsEl = document.getElementById("cards");
cardsEl.innerHTML = MODELS.map(m => `
  <article class="card" data-type="${m.type}">
    <div class="card__img">
      <img src="${m.imgs[0]}" alt="${m.cls} ${m.name}" loading="lazy">
      <span class="card__tag">${m.cls}</span>
    </div>
    <div class="card__body">
      <div class="card__top"><h3>${m.name}</h3></div>
      <div class="card__sub">${m.sub}</div>
      <div class="card__price"><b>${money(m.price)}</b><span>${m.badge || "ПОД КЛЮЧ"}</span></div>
      <ul class="card__specs">
        ${m.short.map(([k, v]) => `<li>${k}<b>${v}</b></li>`).join("")}
      </ul>
      <div class="card__btn">
        <button class="btn btn--primary" data-open="${m.id}">Подробнее</button>
        <a class="btn btn--ghost" href="${waLink(`Здравствуйте! Интересует ${m.cls} ${m.name} — ${money(m.price)}. Расскажите подробнее.`)}" target="_blank" rel="noopener">Запрос</a>
      </div>
    </div>
  </article>`).join("");

/* ---------- фильтр ---------- */
function applyFilter(f) {
  document.querySelectorAll("#filter button").forEach(x => x.classList.toggle("is-active", x.dataset.f === f));
  document.querySelectorAll(".card").forEach(c => {
    c.style.display = f === "all" || c.dataset.type === f ? "" : "none";
  });
}

document.getElementById("filter").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) applyFilter(b.dataset.f);
});

document.querySelectorAll("[data-fam]").forEach(el => {
  el.addEventListener("click", () => applyFilter(el.dataset.fam));
});

/* ---------- таблица ---------- */
document.getElementById("cmp").innerHTML = `
  <thead><tr><th>Модель</th><th>Класс</th><th>Масса</th><th>Мощность</th><th>Грузоподъёмность / копание</th><th>Ковш / стрела</th><th>Цена</th></tr></thead>
  <tbody>${MODELS.map(m => `
    <tr>
      <td>${m.name}</td>
      <td class="cls">${m.row[0]}</td>
      <td>${m.row[1]}</td>
      <td>${m.row[2]}</td>
      <td>${m.row[3]}</td>
      <td>${m.row[4]}</td>
      <td>${money(m.price)}</td>
    </tr>`).join("")}
  </tbody>`;

/* ---------- навесное ---------- */
document.getElementById("attach-grid").innerHTML = ATTACH.map(([n, s]) => `
  <article class="att"><h4>${n}</h4><p>${s}</p><span>Цена по запросу</span></article>`).join("");

/* ---------- faq ---------- */
document.getElementById("faq-list").innerHTML = FAQ.map(([q, a]) => `
  <details><summary>${q}</summary><p>${a}</p></details>`).join("");

/* ---------- select в форме ---------- */
document.getElementById("form-model").insertAdjacentHTML("beforeend",
  MODELS.map(m => `<option value="${m.name}">${m.name} — ${m.cls}</option>`).join(""));

/* ---------- модалка ---------- */
const modal = document.getElementById("modal");
const modalBody = document.getElementById("modal-body");
let lastFocus = null;

function openModel(id) {
  const m = MODELS.find(x => x.id === id);
  if (!m) return;
  lastFocus = document.activeElement;
  modalBody.innerHTML = `
    <div class="m-grid">
      <div class="m-gal">
        <div class="m-gal__main"><img id="m-main" src="${m.imgs[0]}" alt="${m.cls} ${m.name}"></div>
        <div class="m-thumbs">
          ${m.imgs.map((s, i) => `<img src="${s}" data-src="${s}" class="${i === 0 ? "is-active" : ""}" alt="">`).join("")}
        </div>
      </div>
      <div class="m-info">
        <span class="card__tag">${m.tag}</span>
        <h3>${m.name}</h3>
        <div class="card__sub">${m.sub}</div>
        <div class="m-price">${money(m.price)}<small>${m.badge === "ПОД ЗАКАЗ" ? "ПОД ЗАКАЗ · ЦЕНА ФИКСИРУЕТСЯ" : "ПОД КЛЮЧ ДО УССУРИЙСКА"}</small></div>
        <p class="m-desc">${m.desc}</p>
        <dl class="m-specs">
          ${Object.entries(m.specs).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}
        </dl>
        <div class="m-btns">
          <a class="btn btn--wa" href="${waLink(`Здравствуйте! Интересует ${m.cls} ${m.name} — ${money(m.price)}. Пришлите подробности и условия.`)}" target="_blank" rel="noopener">Запросить в WhatsApp</a>
          <a class="btn btn--tg" href="https://t.me/+79841579220" target="_blank" rel="noopener">Telegram</a>
          <a class="btn btn--max" href="https://max.ru/u/f9LHodD0cOKyXiundPWgkjgE7OD3C8a8BjaXvgNV9zVBAqx8MDlEKkrBc9o" target="_blank" rel="noopener">MAX</a>
        </div>
      </div>
    </div>`;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  modalBody.querySelector(".m-thumbs").addEventListener("click", e => {
    const t = e.target.closest("img");
    if (!t) return;
    modalBody.querySelector("#m-main").src = t.dataset.src;
    modalBody.querySelectorAll(".m-thumbs img").forEach(i => i.classList.toggle("is-active", i === t));
  });
  document.getElementById("modal-x").focus();
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}

document.addEventListener("click", e => {
  const b = e.target.closest("[data-open]");
  if (b) openModel(b.dataset.open);
});
document.getElementById("modal-x").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
});

/* ---------- меню ---------- */
const nav = document.getElementById("nav");
document.getElementById("burger").addEventListener("click", () => nav.classList.toggle("is-open"));
nav.addEventListener("click", e => { if (e.target.tagName === "A") nav.classList.remove("is-open"); });

/* ---------- копирование ---------- */
const toast = document.createElement("div");
toast.className = "toast";
document.body.appendChild(toast);
function say(t) {
  toast.textContent = t;
  toast.classList.add("is-on");
  clearTimeout(say._t);
  say._t = setTimeout(() => toast.classList.remove("is-on"), 2200);
}
document.getElementById("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(PHONE);
    say("Номер скопирован: " + PHONE);
  } catch {
    say(PHONE);
  }
});

/* ---------- форма ---------- */
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const name = f.name.value.trim();
  const phone = f.phone.value.trim();
  let ok = true;
  [f.name, f.phone].forEach(i => {
    const bad = !i.value.trim();
    i.classList.toggle("err", bad);
    if (bad) ok = false;
  });
  if (!ok) { say("Заполните имя и телефон"); return; }
  const model = f.model.value;
  const task = f.task.value.trim();
  const text = `Заявка с сайта\nИмя: ${name}\nТелефон: ${phone}\nМодель: ${model || "подберите сами"}\nЗадача: ${task || "—"}`;
  window.open(waLink(text), "_blank");
  say("Открываем WhatsApp…");
});
