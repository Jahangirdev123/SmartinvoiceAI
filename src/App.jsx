// App.jsx - Smart Invoice AI - UAE E-Invoicing - English + Arabic
// For UAE Clients - EN / AR Toggle - RTL Support

import { useState } from "react";

const TEXT = {
  en: {
    title: "Smart Invoice AI",
    subtitle: "UAE E-Invoicing - Peppol Ready - PINT AE",
    freeDemo: "FREE Demo - WhatsApp",
    stock: "Total Stock",
    pending: "Pending Invoices",
    vatDue: "VAT Due",
    createTitle: "Create E-Invoice - Live Demo",
    company: "Company Name",
    item: "Item",
    amount: "Amount (AED)",
    createBtn: "Create E-Invoice XML",
    ready: "✅ E-Invoice Ready - PINT AE",
    vat: "VAT 5%",
    total: "Total",
    xmlNote: "This XML will go to FTA via Peppol.",
    aiTitle: "AI Assistant - Demo",
    aiHello: "Hi! I am Smart Invoice AI. Steel Pipe stock is 500. Shall I create E-Invoice?",
    ask: "Ask - How much stock? How much VAT?",
    send: "Send",
    footer: "Syed Jahangeer | 8 Years Inventory + Oracle EBS | UAE E-Invoicing Setup - Starting 1500 AED",
    tryBtn: "Try FREE Demo - 15 Min",
    placeholderCompany: "Dubai Trading LLC",
    placeholderItem: "Steel Pipe",
  },
  ar: {
    title: "فاتورة ذكية AI",
    subtitle: "الفوترة الإلكترونية في الإمارات - جاهز لـ Peppol - PINT AE",
    freeDemo: "عرض مجاني - واتساب",
    stock: "إجمالي المخزون",
    pending: "الفواتير المعلقة",
    vatDue: "ضريبة القيمة المضافة المستحقة",
    createTitle: "إنشاء فاتورة إلكترونية - عرض مباشر",
    company: "اسم الشركة",
    item: "الصنف",
    amount: "المبلغ (درهم)",
    createBtn: "إنشاء فاتورة XML",
    ready: "✅ الفاتورة جاهزة - PINT AE",
    vat: "ضريبة 5%",
    total: "الإجمالي",
    xmlNote: "سيتم إرسال هذا الملف إلى الهيئة الاتحادية للضرائب عبر Peppol.",
    aiTitle: "مساعد الذكاء الاصطناعي - عرض",
    aiHello: "مرحباً! أنا فاتورة ذكية. مخزون الأنابيب الفولاذية 500. هل أنشئ فاتورة؟",
    ask: "اسأل - كم المخزون؟ كم الضريبة؟",
    send: "إرسال",
    footer: "سيد جهانغير | 8 سنوات خبرة في المخزون + Oracle EBS | إعداد الفوترة في الإمارات - يبدأ من 1500 درهم",
    tryBtn: "جرب عرض مجاني - 15 دقيقة",
    placeholderCompany: "شركة دبي التجارية",
    placeholderItem: "أنبوب فولاذي",
  }
};

export default function App() {
  const [lang, setLang] = useState("en"); // en or ar
  const t = TEXT[lang];
  const isArabic = lang === "ar";

  const [company, setCompany] = useState(lang === "en" ? "Dubai Trading LLC" : "شركة دبي التجارية");
  const [item, setItem] = useState(lang === "en" ? "Steel Pipe" : "أنبوب فولاذي");
  const [amount, setAmount] = useState(5000);
  const [invoice, setInvoice] = useState(null);
  const [chat, setChat] = useState([{ from: "ai", text: t.aiHello }]);
  const [msg, setMsg] = useState("");

  const switchLang = (l) => {
    setLang(l);
    setCompany(l === "en" ? "Dubai Trading LLC" : "شركة دبي التجارية");
    setItem(l === "en" ? "Steel Pipe" : "أنبوب فولاذي");
    setChat([{ from: "ai", text: TEXT[l].aiHello }]);
    setInvoice(null);
  };

  const makeInvoice = () => {
    const vat = (amount * 0.05).toFixed(2);
    const total = (parseFloat(amount) + parseFloat(vat)).toFixed(2);
    const xml = `<Invoice><Company>${company}</Company><Item>${item}</Item><Amount>${amount}</Amount><VAT>${vat}</VAT><Total>${total}</Total></Invoice>`;
    setInvoice({ vat, total, xml });
  };

  const sendMsg = () => {
    if (!msg) return;
    let aiReply = isArabic ? "فهمت. يمكنني إنشاء الفاتورة. اضغط على زر إنشاء فاتورة." : "Got it. I can create E-Invoice. Press Create E-Invoice button.";
    const low = msg.toLowerCase();
    if (low.includes("stock") || msg.includes("مخزون") || msg.includes("المخزون")) aiReply = isArabic ? "مخزون الأنابيب الفولاذية 500. السعر 500 درهم. هل أنشئ فاتورة؟" : "Steel Pipe stock is 500. Price 500 AED. Shall I create E-Invoice?";
    if (low.includes("vat") || msg.includes("ضريبة")) aiReply = isArabic ? "الضريبة 5%. على 5000 درهم الضريبة 250 درهم. الإجمالي 5250 درهم." : "VAT is 5%. On 5000 AED, VAT is 250 AED. Total 5250 AED.";
    if (low.includes("invoice") || msg.includes("فاتورة")) aiReply = isArabic ? "نعم، سأنشئ الفاتورة. اكتب اسم الشركة والمبلغ ثم اضغط إنشاء." : "Yes, I will create Invoice. Write company name and amount, then press Create.";
    setChat([...chat, { from: "user", text: msg }, { from: "ai", text: aiReply }]);
    setMsg("");
  };

  return (
    <div dir={isArabic ? "rtl" : "ltr"} className="min-h-screen bg-green-50 p-3 md:p-6 font-sans">
      {/* NAVBAR */}
      <div className="bg-white p-4 rounded-xl flex justify-between items-center shadow flex-wrap gap-2">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-green-900">{t.title}</h1>
          <p className="text-xs text-gray-500">{t.subtitle}</p>
        </div>
        <div className="flex gap-2 items-center">
          {/* LANGUAGE TOGGLE - EN / AR */}
          <button onClick={() => switchLang("en")} className={`px-3 py-2 rounded-lg text-sm font-bold ${lang === "en" ? "bg-green-600 text-white" : "bg-gray-100"}`}>English</button>
          <button onClick={() => switchLang("ar")} className={`px-3 py-2 rounded-lg text-sm font-bold ${lang === "ar" ? "bg-green-600 text-white" : "bg-gray-100"}`}>عربي</button>
          <a href="https://wa.me/923237035144" target="_blank" rel="noreferrer">
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm">{t.freeDemo}</button>
          </a>
        </div>
      </div>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-gray-500 text-sm">{t.stock}</p><h2 className="text-2xl font-bold">1250</h2></div>
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-gray-500 text-sm">{t.pending}</p><h2 className="text-2xl font-bold">12</h2></div>
        <div className="bg-white p-4 rounded-xl shadow"><p className="text-gray-500 text-sm">{t.vatDue}</p><h2 className="text-2xl font-bold">4500 AED / درهم</h2></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        {/* INVOICE */}
        <div className="bg-white p-5 rounded-xl shadow">
          <h2 className="text-lg font-bold text-green-900 mb-3">{t.createTitle}</h2>
          <label className="text-sm text-gray-600">{t.company}</label>
          <input value={company} onChange={(e) => setCompany(e.target.value)} className="w-full p-2 border rounded-lg mt-1 mb-3" placeholder={t.placeholderCompany} />
          <label className="text-sm text-gray-600">{t.item}</label>
          <input value={item} onChange={(e) => setItem(e.target.value)} className="w-full p-2 border rounded-lg mt-1 mb-3" placeholder={t.placeholderItem} />
          <label className="text-sm text-gray-600">{t.amount}</label>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="w-full p-2 border rounded-lg mt-1 mb-3" />
          <button onClick={makeInvoice} className="w-full bg-green-600 text-white py-3 rounded-lg font-bold">{t.createBtn}</button>
          {invoice && (
            <div className="bg-green-100 p-3 rounded-lg mt-4 text-sm">
              <p className="font-bold">{t.ready}</p>
              <p>{t.company}: {company}</p>
              <p>{t.item}: {item}</p>
              <p>{t.amount}: {amount} AED</p>
              <p>{t.vat}: {invoice.vat} AED</p>
              <p>{t.total}: {invoice.total} AED</p>
              <p className="mt-2 bg-white p-2 rounded text-xs break-all">{invoice.xml}</p>
              <p className="mt-1 text-green-700">{t.xmlNote}</p>
            </div>
          )}
        </div>

        {/* AI CHAT */}
        <div className="bg-white p-5 rounded-xl shadow flex flex-col">
          <h2 className="text-lg font-bold text-green-900 mb-3">{t.aiTitle}</h2>
          <div className="flex-1 space-y-2 max-h-[300px] overflow-auto">
            {chat.map((c, i) => (
              <div key={i} className={c.from === "ai" ? "bg-gray-100 p-2 rounded-lg text-sm" : "bg-green-600 text-white p-2 rounded-lg text-sm ms-10"}>
                <b>{c.from === "ai" ? "🤖 AI: " : "👤 You: "}</b>{c.text}
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <input value={msg} onChange={(e) => setMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMsg()} className="flex-1 p-2 border rounded-lg" placeholder={t.ask} />
            <button onClick={sendMsg} className="bg-green-600 text-white px-4 rounded-lg">{t.send}</button>
          </div>
          <p className="text-xs text-gray-500 mt-3">{t.footer}</p>
          <a href="https://wa.me/923237035144" target="_blank" rel="noreferrer">
            <button className="w-full mt-2 bg-green-600 text-white py-2 rounded-lg text-sm font-bold">{t.tryBtn}</button>
          </a>
        </div>
      </div>
    </div>
  );
}