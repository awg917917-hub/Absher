// src/App.js
import React, { useState } from "react"
import "./App.css"

/* =======================
   بيانات صفحة دليل الخدمات
======================= */

// قوائم الفلاتر
const sectors = ["الكل", "الجوازات", "المرور", "الأحوال المدنية"]
const beneficiaries = ["الكل", "مواطن", "مقيم"]
const categories = ["الكل", "الأمهات", "كبار السن", "ذوي الإعاقة"]
const channels = ["الكل", "منصة أبشر", "تطبيق أبشر", "الخدمات الاستباقية"]

// مركز المستندات الحكومية
const documentsStatus = [
  { id: 1, type: "جواز السفر", statusText: "منتهي منذ ٤ أشهر", level: "danger", badge: "بحاجة إلى تجديد عاجل" },
  { id: 2, type: "الهوية الوطنية", statusText: "سارية – ٣ أشهر على الانتهاء", level: "warning", badge: "يُفضّل التجديد مبكرًا" },
  { id: 3, type: "العمالة المنزلية", statusText: "إقامة سارية حتى 1447/02/10", level: "ok", badge: "لا يوجد إجراء حاليًا" },
  { id: 4, type: "السجل التجاري", statusText: "مغلق في وزارة التجارة – ما زال ظاهرًا لدى بعض الجهات", level: "info", badge: "يمكن متابعة حالة الإغلاق" },
]
// بيانات الخدمات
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

/* =======================
   بيانات لوحة معلوماتي
======================= */

const dashboardSummaryCards = [
  { id: "travelLog", title: "سجل السفر", icon: "🌍", items: ["حالة السفر: متاح", "آخر وجهة: دبي", "تاريخ آخر سفر: 1446/10/01"] },
  { id: "usage", title: "الاستخدام", icon: "⚙️", items: ["عدد الطلبات: 0", "عدد التنبيهات: 2", "الرصيد المتوفر: 0"] },
  {
    id: "trafficFines",
    title: "المخالفات المرورية",
    icon: "🚗",
    items: ["عدد المخالفات غير المدفوعة: 0", "قيمة المخالفات المدفوعة: 250 ريال", "تاريخ آخر مخالفة: -"],
  },
  { id: "workers", title: "العمالة", icon: "👷‍♀️", items: ["عدد العمالة: 3", "داخل المملكة: 2", "خارج المملكة: 1"] },
  { id: "family", title: "أفراد الأسرة", icon: "👨‍👩‍👧‍👦", items: ["عدد أفراد الأسرة: 5", "داخل المملكة: 4", "خارج المملكة: 1"] },
]

const dashboardDigitalDocs = [
  { id: "nationalId", title: "الهوية الوطنية", icon: "🪪", items: ["رقم الهوية: ••••••••1234", "تاريخ الانتهاء: 1447/01/15"] },
  { id: "familyCard", title: "سجل الأسرة", icon: "📖", items: ["رقم السجل: ••••5678", "تاريخ الإصدار: 1443/09/01"] },
  { id: "passport", title: "الجواز", icon: "🛂", items: ["رقم الجواز: ••••••0987", "الحالة: منتهي منذ 4 أشهر"] },
  { id: "drivingLicense", title: "رخصة القيادة", icon: "🚘", items: ["عدد الرخص: 1", "رخصة على وشك الانتهاء: 1"] },
]

const govDocumentsCards = [
  { id: "bankAccounts", title: "الحسابات البنكية", icon: "🏦", status: "٣ حسابات نشطة", description: "جميع الحسابات البنكية المسجلة برقم هويتك في البنوك المختلفة." },
  { id: "simCards", title: "شرائح الاتصالات", icon: "📱", status: "٤ شرائح مسجلة", description: "عدد الشرائح المسجّلة باسمك لدى شركات الاتصالات." },
  { id: "properties", title: "العقارات", icon: "🏠", status: "٢ عقارات مسجّلة", description: "أراضٍ وعقارات مسجلة برقم هويتك في الجهات الحكومية." },
  { id: "deeds", title: "الصكوك", icon: "📜", status: "صكّان إلكترونيان", description: "صكوك الملكية الإلكترونية المرتبطة برقم الهوية." },
  { id: "commercialReg", title: "السجل التجاري", icon: "🏢", status: "سجل واحد مغلق", description: "السجلات التجارية المفعّلة أو المغلقة لدى وزارة التجارة." },
  { id: "rentContracts", title: "عقود الإيجار", icon: "📝", status: "عقدان ساريان", description: "عقود الإيجار الموحدة المسجّلة باسمك في شبكة إيجار." },
]

/* =======================
   الصفحة الرئيسية (Home)
======================= */

const HomePage = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [otp, setOtp] = useState("")
  const [serverOtp, setServerOtp] = useState("")
  const [step, setStep] = useState("login")
  const [error, setError] = useState("")

  const [extraPass, setExtraPass] = useState("")

  const startLogin = (e) => {
    e.preventDefault()
    setError("")

    // ديمو: دخول صحيح فقط بهذه القيم
    if (username.trim() !== "admin" || password.trim() !== "1234") {
      setError("اسم المستخدم أو كلمة المرور غير صحيحة")
      return
    }

    const generated = String(Math.floor(100000 + Math.random() * 900000))
    setServerOtp(generated)
    setStep("mfa")
    console.log("Demo OTP:", generated)
  }

  const verifyOtp = (e) => {
    e.preventDefault()
    setError("")

    if (otp.trim() !== serverOtp) {
      setError("الـ OTP خطأ — أدخلي الرمز الصحيح")
      return
    }

    setStep("done")
  }

  return (
    <main className="home-container">
      {/* 👇 درع أبشر السلوكي عند تسجيل الدخول */}
      <div className="demo-annotation demo-login-right pulse">
        <span className="demo-label">درع أبشر السلوكي</span>
        <span className="demo-arrow">➜</span>
      </div>
      <section className="login-panel">
        <h2 className="login-title">تسجيل الدخول</h2>

        {/* رسالة الخطأ */}
        {error && <p className="error-text">{error}</p>}

        {/* ====== STEP 1: LOGIN ====== */}
        {step === "login" && (
          <form onSubmit={startLogin}>
            <div className="form-group">
              <label>اسم المستخدم أو رقم الهوية</label>
              <input type="text" className="input" placeholder="اسم المستخدم أو رقم الهوية" value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>

            <div className="form-group">
              <label>كلمة المرور</label>
              <div className="password-wrapper">
                <input type={showPassword ? "text" : "password"} className="input" placeholder="كلمة المرور" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button type="button" className="icon-button small" onClick={() => setShowPassword((v) => !v)}>
                  👁
                </button>
              </div>
            </div>

            <button className="link-like" type="button">
              نسيت كلمة المرور؟
            </button>

            {/* 👇 هذا أهم سطر */}
            {/* 
            <button className="primary-button" type="submit" onClick={startLogin}>
              تسجيل الدخول
            </button> */}
            <button className="primary-button" type="submit" onClick={startLogin}>
              تسجيل الدخول
            </button>

            <button className="link-like" type="button">
              مستخدم جديد؟
            </button>
          </form>
        )}

        {/* ====== STEP 2: MFA / OTP ====== */}
        {step === "mfa" && (
          <form onSubmit={verifyOtp}>
            <div className="form-group">
              <label>رمز التحقق (OTP)</label>
              <input type="text" className="input" placeholder="أدخل رمز التحقق" value={otp} onChange={(e) => setOtp(e.target.value)} />
            </div>

            <button className="primary-button" type="submit">
              تأكيد الرمز
            </button>
          </form>
        )}

        {/* ====== STEP 3: SUCCESS ====== */}
        {step === "done" && (
          <div className="success-box">
            <p>✅ تم تسجيل الدخول بنجاح</p>
          </div>
        )}
      </section>

      {/* <section className="login-panel">
        <h2 className="login-title">تسجيل الدخول</h2>

        <div className="form-group">
          <label>اسم المستخدم أو رقم الهوية</label>
          <input type="text" className="input" placeholder="اسم المستخدم أو رقم الهوية" />
        </div>

        <div className="form-group">
          <label>كلمة المرور</label>
          <div className="password-wrapper">
            <input type={showPassword ? "text" : "password"} className="input" placeholder="كلمة المرور" />
            <button type="button" className="icon-button small" onClick={() => setShowPassword((v) => !v)}>
              👁
            </button>
          </div>
        </div>

        <button className="link-like" type="button">
          نسيت كلمة المرور؟
        </button>
        <button className="primary-button" type="button">
          تسجيل الدخول
        </button>
        <button className="link-like" type="button">
          مستخدم جديد؟
        </button>
      </section> */}

      <section className="hero-slider" />
    </main>
  )
}

/* =======================
   صفحة دليل الخدمات
======================= */

const ServicesPage = ({ query, setQuery, selectedSector, setSelectedSector, selectedBeneficiary, setSelectedBeneficiary, selectedCategory, setSelectedCategory, selectedChannel, setSelectedChannel }) => {
  const filteredServices = allServices.filter((s) => {
    const q = query.trim()
    return (selectedSector === "الكل" || s.sector === selectedSector) && (selectedBeneficiary === "الكل" || s.beneficiary === selectedBeneficiary) && (selectedCategory === "الكل" || s.category === selectedCategory) && (selectedChannel === "الكل" || s.channel === selectedChannel) && (q === "" || s.title.includes(q) || s.description.includes(q))
  })

  return (
    <main className="content">
      <div className="page-title-row">
        <h1 className="page-title">دليل الخدمات</h1>
        <span className="page-help">؟</span>
      </div>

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

      <div className="search-box">
        <input className="search-input" placeholder="ابحث عن خدمة… مثل: إصدار رخصة" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button className="search-btn" type="button">
          بحث
        </button>
      </div>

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

      <section className="services-section">
        <h2 className="section-title">تصفّح الخدمات</h2>

        {filteredServices.length === 0 ? (
          <div className="no-results">لا توجد خدمات مطابقة للفلاتر الحالية.</div>
        ) : (
          <div className="services-grid">
            {filteredServices.map((service) => (
              <article key={service.id} className="service-card">
                <span className="service-sector">{service.sector}</span>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="service-meta">
                  <span className="badge">{service.beneficiary}</span>
                  <span className="badge badge-outline">{service.channel}</span>
                </div>
                <button className="details-btn" type="button">
                  تفاصيل الخدمة
                </button>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

/* =======================
   صفحة لوحة معلوماتي
======================= */

const DashboardPage = () => {
  return (
    <main className="content dashboard-page">
      <div className="page-title-row">
        <h1 className="page-title">لوحة معلوماتي</h1>
      </div>
      {/* 👇 تنويه الخدمات المدفوعة */}
      <div className="demo-annotation demo-dashboard-down pulse">
        <span className="demo-label">خدمات مدفوعة إضافية باسم وثائقي الحكومية متواجدة في تطبيقات حكومية أخرى، ولأهميتها أُضيفت للمستخدم ونقول له: أبشر</span>
        <span className="demo-arrow">⬇</span>
      </div>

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
                <button className="pill-link" type="button">
                  تفاصيل أكثر
                </button>
              </div>
              <ul className="info-card-list">
                {card.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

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
                {doc.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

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

/* =======================
   App الرئيسي
======================= */

function App() {
  const [activePage, setActivePage] = useState("home")

  // حالات دليل الخدمات
  const [query, setQuery] = useState("")
  const [selectedSector, setSelectedSector] = useState("الكل")
  const [selectedBeneficiary, setSelectedBeneficiary] = useState("الكل")
  const [selectedCategory, setSelectedCategory] = useState("الكل")
  const [selectedChannel, setSelectedChannel] = useState("الكل")

  return (
    <div className="app">
      {/* ===== Annotation فوق التابات (يومض) ===== */}
      {/* {activePage === "home" && (
        <div className="demo-annotation demo-tabs-top pulse">
          <div className="demo-highlight">
            <span className="demo-icon">⬆</span>
            <span className="demo-label">تطوير تطبيق أبشر</span>
          </div>
        </div>
      )} */}
      <header className="header">
        <div className="logo">أبشر+</div>

        <nav className="nav">
          <button className={`nav-link ${activePage === "home" ? "active" : ""}`} onClick={() => setActivePage("home")}>
            الرئيسية
          </button>

          <div className="nav-with-demo">
            <button className={`nav-link ${activePage === "services" ? "active" : ""}`} onClick={() => setActivePage("services")}>
              دليل الخدمات
            </button>

            {/* 👇 تطوير تطبيق أبشر تحت التبويب */}
            {activePage === "home" && (
              <div className="demo-annotation demo-under-tab pulse">
                <span className="demo-label">تطوير تطبيق أبشر</span>
                <span className="demo-arrow">⬆</span>
              </div>
            )}
          </div>

          <button className={`nav-link ${activePage === "dashboard" ? "active" : ""}`} onClick={() => setActivePage("dashboard")}>
            لوحة معلوماتي
          </button>
        </nav>
      </header>

      {/* <header className="header">
        <div className="logo">أبشر+</div>
        <nav className="nav">
          <button className={`nav-link ${activePage === "home" ? "active" : ""}`} onClick={() => setActivePage("home")}>
            الرئيسية
          </button>
          <button className={`nav-link ${activePage === "services" ? "active" : ""}`} onClick={() => setActivePage("services")}>
            دليل الخدمات
          </button>
          <button className={`nav-link ${activePage === "dashboard" ? "active" : ""}`} onClick={() => setActivePage("dashboard")}>
            لوحة معلوماتي
          </button>
        </nav>
      </header> */}

      {activePage === "home" && <HomePage />}
      {activePage === "services" && <ServicesPage query={query} setQuery={setQuery} selectedSector={selectedSector} setSelectedSector={setSelectedSector} selectedBeneficiary={selectedBeneficiary} setSelectedBeneficiary={setSelectedBeneficiary} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} selectedChannel={selectedChannel} setSelectedChannel={setSelectedChannel} />}
      {activePage === "dashboard" && <DashboardPage />}
    </div>
  )
}

export default App
