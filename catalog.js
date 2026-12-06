
const catalogs = {
  freefire: {
    title: "شحن جواهر فري فاير",
    description: "اختار كمية الجواهر المناسبة لحسابك",
    emoji: "💎",
    items: [
      {name:"110 جوهرة", price:null},
      {name:"231 جوهرة", price:null},
      {name:"583 جوهرة", price:null},
      {name:"1188 جوهرة", price:null},
      {name:"2420 جوهرة", price:null}
    ]
  },

  pubg: {
    title: "شحن شدات ببجي",
    description: "باقات UC بأسعار المتجر",
    emoji: "🎯",
    items: [
      {name:"30 UC",price:40.49},
      {name:"60 UC",price:65.99},
      {name:"300 + 25 UC",price:279.99},
      {name:"600 + 60 UC",price:534.99},
      {name:"1500 + 300 UC",price:1299.99},
      {name:"3000 + 850 UC",price:2574.99},
      {name:"6000 + 2100 UC",price:5124.99},
      {name:"12000 + 4200 UC",price:10224.99}
    ]
  },

  accounts: {
    title: "حسابات نقاط التشغيل البرونزية",
    description: "اختار الدولة المناسبة للحساب",
    emoji: "🌍",
    items: [
      {name:"أمريكا 🇺🇸",price:50},
      {name:"بريطانيا 🇬🇧",price:50},
      {name:"فرنسا 🇫🇷",price:50},
      {name:"سويسرا 🇨🇭",price:50},
      {name:"ألمانيا 🇩🇪",price:50},
      {name:"إيطاليا 🇮🇹",price:50},
      {name:"اليابان 🇯🇵",price:50},
      {name:"السعودية 🇸🇦",price:50}
    ]
  }
};

const page = document.body.dataset.catalog;
const catalog = catalogs[page];
const title = document.getElementById("catalogTitle");
const description = document.getElementById("catalogDescription");
const list = document.getElementById("products");

if (catalog && list) {
  title.textContent = catalog.title;
  description.textContent = catalog.description;

  catalog.items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "product";

    const priceText = item.price === null
      ? "السعر غير متاح حاليًا"
      : `${item.price.toFixed(2)} جنيه`;

    const button = item.price === null
      ? `<span class="buy disabled">غير متاح حاليًا</span>`
      : `<a class="buy" href="customer.html?item=${encodeURIComponent(item.name)}&price=${item.price}&category=${page}">اختار الباقة ←</a>`;

    card.innerHTML = `
      <div class="emoji">${catalog.emoji}</div>
      <h3>${item.name}</h3>
      <p>متجر AL OSTORA</p>
      <div class="price">${priceText}</div>
      ${button}
    `;

    list.appendChild(card);
  });
}
