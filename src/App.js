// src/App.js
import React, { useState } from "react"
import "./App.css"

// =======================
// بيانات صفحة دليل الخدمات
// =======================

// قوائم الفلاتر
const sectors = ["الكل", "الجوازات", "المرور", "الأحوال المدنية"]
const beneficiaries = ["الكل", "مواطن", "مقيم"]
const categories = ["الكل", "الأمهات", "كبار السن", "ذوي الإعاقة"]
const channels = ["الكل", "منصة أبشر", "تطبيق أبشر", "الخدمات الاستباقية"]

// مركز المستندات الحكومية (الخط الزمني أعلى دليل الخدمات)
const documentsStatus = [
  {
    id: 1,
    type: "جواز السفر",
    statusText: "منتهي منذ ٤ أشهر",
    level: "danger",
    badge: "بحاجة إلى تجديد عاجل",
  },
  {
    id: 2,
    type: "الهوية الوطنية",
    statusText: "سارية – ٣ أشهر على الانتهاء",
    level: "warning",
    badge: "يُفضّل التجديد مبكرًا",
  },
  {
    id: 3,
    type: "العمالة المنزلية",
    statusText: "إقامة سارية حتى 1447/02/10",
    level: "ok",
    badge: "لا يوجد إجراء حاليًا",
  },
  {
    id: 4,
    type: "السجل التجاري",
    statusText: "مغلق في وزارة التجارة – ما زال ظاهرًا لدى بعض الجهات",
    level: "info",
    badge: "يمكن متابعة حالة الإغلاق",
  },
]

// بيانات تجريبية لبعض الخدمات
const allServices = [
  {
    id: 1,
    title: "إصدار جواز بدل مفقود",
    sector: "الجوازات",
    beneficiary: "مواطن",
    category: "الكل",
    channel: "منصة أبشر",
    description: "تتيح هذه الخدمة للمواطن طلب إصدار جواز سفر جديد بدل المفقود إلكترونياً.",
  },
  {
    id: 2,
    title: "إصدار هوية وطنية لرب الأسرة",
    sector: "الأحوال المدنية",
    beneficiary: "مواطن",
    category: "الكل",
    channel: "منصة أبشر",
    description: "خدمة لحديثي الزواج لطلب إصدار سجل الأسرة إلكترونياً دون الحاجة لزيارة المكتب.",
  },
  {
    id: 3,
    title: "استعراض رخصة السير الرقمية",
    sector: "المرور",
    beneficiary: "مقيم",
    category: "الكل",
    channel: "تطبيق أبشر",
    description: "تمكّن المستفيد من استعراض بيانات رخصة السير الرقمية عبر التطبيق.",
  },
]

// =======================
// بيانات صفحة لوحة معلوماتي
// =======================

// كروت ملخص لوحة معلوماتي
const dashboardSummaryCards = [
  {
    id: "travelLog",
    title: "سجل السفر",
    icon: "🌍",
    items: ["حالة السفر: متاح", "آخر وجهة: دبي", "تاريخ آخر سفر: 1446/10/01"],
  },
  {
    id: "usage",
    title: "الاستخدام",
    icon: "⚙️",
    items: ["عدد الطلبات: 0", "عدد التنبيهات: 2", "الرصيد المتوفر: 0"],
  },
  {
    id: "trafficFines",
    title: "المخالفات المرورية",
    icon: "🚗",
    items: ["عدد المخالفات غير المدفوعة: 0", "قيمة المخالفات المدفوعة: 250 ريال", "تاريخ آخر مخالفة: -"],
  },
  {
    id: "workers",
    title: "العمالة",
    icon: "👷‍♀️",
    items: ["عدد العمالة: 3", "داخل المملكة: 2", "خارج المملكة: 1"],
  },
  {
    id: "family",
    title: "أفراد الأسرة",
    icon: "👨‍👩‍👧‍👦",
    items: ["عدد أفراد الأسرة: 5", "داخل المملكة: 4", "خارج المملكة: 1"],
  },
]

// كروت "الوثائق الرقمية" في لوحة معلوماتي
const dashboardDigitalDocs = [
  {
    id: "nationalId",
    title: "الهوية الوطنية",
    icon: "🪪",
    items: ["رقم الهوية: ••••••••1234", "تاريخ الانتهاء: 1447/01/15"],
  },
  {
    id: "familyCard",
    title: "سجل الأسرة",
    icon: "📖",
    items: ["رقم السجل: ••••5678", "تاريخ الإصدار: 1443/09/01"],
  },
  {
    id: "passport",
    title: "الجواز",
    icon: "🛂",
    items: ["رقم الجواز: ••••••0987", "الحالة: منتهي منذ 4 أشهر"],
  },
  {
    id: "drivingLicense",
    title: "رخصة القيادة",
    icon: "🚘",
    items: ["عدد الرخص: 1", "رخصة على وشك الانتهاء: 1"],
  },
]

// كروت "وثائقي الحكومية"
const govDocumentsCards = [
  {
    id: "bankAccounts",
    title: "الحسابات البنكية",
    icon: "🏦",
    status: "٣ حسابات نشطة",
    description: "جميع الحسابات البنكية المسجلة برقم هويتك في البنوك المختلفة.",
  },
  {
    id: "simCards",
    title: "شرائح الاتصالات",
    icon: "📱",
    status: "٤ شرائح مسجلة",
    description: "عدد الشرائح المسجّلة باسمك لدى شركات الاتصالات.",
  },
  {
    id: "properties",
    title: "العقارات",
    icon: "🏠",
    status: "٢ عقارات مسجّلة",
    description: "أراضٍ وعقارات مسجلة برقم هويتك في الجهات الحكومية.",
  },
  {
    id: "deeds",
    title: "الصكوك",
    icon: "📜",
    status: "صكّان إلكترونيان",
    description: "صكوك الملكية الإلكترونية المرتبطة برقم الهوية.",
  },
  {
    id: "commercialReg",
    title: "السجل التجاري",
    icon: "🏢",
    status: "سجل واحد مغلق",
    description: "السجلات التجارية المفعّلة أو المغلقة لدى وزارة التجارة.",
  },
  {
    id: "rentContracts",
    title: "عقود الإيجار",
    icon: "📝",
    status: "عقدان ساريان",
    description: "عقود الإيجار الموحدة المسجّلة باسمك في شبكة إيجار.",
  },
]

// =======================
// صفحة دليل الخدمات
// =======================

const ServicesPage = ({ query, setQuery, selectedSector, setSelectedSector, selectedBeneficiary, setSelectedBeneficiary, selectedCategory, setSelectedCategory, selectedChannel, setSelectedChannel }) => {
  // فلترة الخدمات
  const filteredServices = allServices.filter((service) => {
    const matchSector = selectedSector === "الكل" || service.sector === selectedSector
    const matchBeneficiary = selectedBeneficiary === "الكل" || service.beneficiary === selectedBeneficiary
    const matchCategory = selectedCategory === "الكل" || service.category === selectedCategory
    const matchChannel = selectedChannel === "الكل" || service.channel === selectedChannel
    const matchQuery = query.trim() === "" || service.title.includes(query.trim()) || service.description.includes(query.trim())

    return matchSector && matchBeneficiary && matchCategory && matchChannel && matchQuery
  })

  return (
    <main className="content">
      <div className="page-title-row">
        <h1 className="page-title">دليل الخدمات</h1>
        <span className="page-help">؟</span>
      </div>

      {/* مركز المستندات الحكومية */}
      <section className="user-timeline">
        <div className="user-timeline-header">
          <div className="timeline-icon">🗂</div>
          <div>
            <div className="timeline-title">مركز المستندات الحكومية</div>
            <div className="timeline-subtitle">يعرض لك حالة أهم وثائقك: جواز السفر، الهوية، العمالة المنزلية، والسجل التجاري.</div>
          </div>
        </div>

        <ul className="documents-list">
          {documentsStatus.map((doc) => (
            <li key={doc.id} className={`document-row document-${doc.level}`}>
              <div className="doc-main">
                <span className="doc-icon">📄</span>
                <div>
                  <div className="doc-name">{doc.type}</div>
                  <div className="doc-status">{doc.statusText}</div>
                </div>
              </div>

              <div className="doc-meta">
                <span className="doc-badge">{doc.badge}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* البحث */}
      <div className="search-box">
        <input type="text" placeholder="ابحث عن خدمة… مثل: إصدار رخصة" className="search-input" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="search-btn">بحث</button>
      </div>

      {/* الفلاتر */}
      <section className="filters-row">
        <div className="filter-group">
          <label>القطاع</label>
          <select className="filter-select" value={selectedSector} onChange={(e) => setSelectedSector(e.target.value)}>
            {sectors.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>نوع المستفيد</label>
          <select className="filter-select" value={selectedBeneficiary} onChange={(e) => setSelectedBeneficiary(e.target.value)}>
            {beneficiaries.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>الفئة المستهدفة</label>
          <select className="filter-select" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label>قنوات تقديم الخدمة</label>
          <select className="filter-select" value={selectedChannel} onChange={(e) => setSelectedChannel(e.target.value)}>
            {channels.map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* كروت الخدمات */}
      <section className="services-section">
        <h2 className="section-title">تصفّح الخدمات</h2>

        {filteredServices.length === 0 ? (
          <div className="no-results">لا توجد خدمات مطابقة للفلاتر الحالية.</div>
        ) : (
          <div className="services-grid">
            {filteredServices.map((service) => (
              <article className="service-card" key={service.id}>
                <span className="service-sector">{service.sector}</span>

                <h3 className="service-title">{service.title}</h3>

                <p className="service-desc">{service.description}</p>

                <div className="service-meta">
                  <span className="badge">{service.beneficiary}</span>
                  <span className="badge badge-outline">{service.channel}</span>
                </div>

                <button className="details-btn">تفاصيل الخدمة</button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

// =======================
// صفحة لوحة معلوماتي
// =======================

const DashboardPage = () => {
  return (
    <main className="content dashboard-page">
      <div className="page-title-row">
        <h1 className="page-title">لوحة معلوماتي</h1>
      </div>

      {/* ملخص معلوماتي */}
      <section className="dashboard-section">
        <h2 className="section-title">ملخص معلوماتي</h2>

        <div className="dashboard-grid">
          {dashboardSummaryCards.map((card) => (
            <article key={card.id} className="info-card">
              <div className="info-card-header">
                <div className="info-card-title-row">
                  <span className="info-card-icon">{card.icon}</span>
                  <h3 className="info-card-title">{card.title}</h3>
                </div>
                <button className="pill-link">تفاصيل أكثر</button>
              </div>

              <ul className="info-card-list">
                {card.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* الوثائق الرقمية */}
      <section className="dashboard-section">
        <h2 className="section-title">الوثائق الرقمية</h2>

        <div className="dashboard-grid">
          {dashboardDigitalDocs.map((doc) => (
            <article key={doc.id} className="info-card info-card-small">
              <div className="info-card-header">
                <div className="info-card-title-row">
                  <span className="info-card-icon">{doc.icon}</span>
                  <h3 className="info-card-title">{doc.title}</h3>
                </div>
              </div>

              <ul className="info-card-list">
                {doc.items.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* وثائقي الحكومية */}
      <section className="dashboard-section">
        <h2 className="section-title">وثائقي الحكومية</h2>

        <div className="dashboard-grid">
          {govDocumentsCards.map((doc) => (
            <article key={doc.id} className="info-card gov-doc-card">
              <div className="info-card-header">
                <div className="info-card-title-row">
                  <span className="info-card-icon">{doc.icon}</span>
                  <h3 className="info-card-title">{doc.title}</h3>
                </div>
              </div>

              <p className="gov-doc-status">{doc.status}</p>
              <p className="gov-doc-desc">{doc.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

// =======================
// الكومبوننت الرئيسي App
// =======================

function App() {
  const [activePage, setActivePage] = useState("services") // services | dashboard

  // حالات دليل الخدمات
  const [query, setQuery] = useState("")
  const [selectedSector, setSelectedSector] = useState("الكل")
  const [selectedBeneficiary, setSelectedBeneficiary] = useState("الكل")
  const [selectedCategory, setSelectedCategory] = useState("الكل")
  const [selectedChannel, setSelectedChannel] = useState("الكل")

  return (
    <div className="app">
      {/* الهيدر */}
      <header className="header">
        <div className="logo">أبشر+</div>

        <nav className="nav">
          <button className={`nav-link ${activePage === "services" ? "active" : ""}`} onClick={() => setActivePage("services")}>
            دليل الخدمات
          </button>

          <button className={`nav-link ${activePage === "dashboard" ? "active" : ""}`} onClick={() => setActivePage("dashboard")}>
            لوحة معلوماتي
          </button>
        </nav>
      </header>

      {/* المحتوى */}
      {activePage === "dashboard" ? <DashboardPage /> : <ServicesPage query={query} setQuery={setQuery} selectedSector={selectedSector} setSelectedSector={setSelectedSector} selectedBeneficiary={selectedBeneficiary} setSelectedBeneficiary={setSelectedBeneficiary} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} selectedChannel={selectedChannel} setSelectedChannel={setSelectedChannel} />}
    </div>
  )
}

export default App
