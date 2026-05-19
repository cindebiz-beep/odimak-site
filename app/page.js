"use client";

import Image from "next/image";
import { useState } from "react";

const dictionary = {
  tr: {
    nav: ["Uzmanlık", "Hizmetler", "Süreç", "Hakkımızda", "İletişim"],
    cta: "Teklif Al",
    eyebrow: "Turkey - China Trade Solutions",
    title: "Sanayi makinelerinde güvenilir tedarik ve dış ticaret köprüsü.",
    lead: "Odi-Mak, Çin'den kaliteli makine ithalatı ve Türk makinelerinin global pazarlara sunumu için üretici araştırması, tedarik, kontrol, lojistik ve ihracat operasyonlarını proje bazlı yönetir.",
    primary: "Projenizi Görüşelim",
    secondary: "Hizmetleri İncele",
    metrics: [["2012", "Kuruluş yılı"], ["TR / CN", "Pazar odağı"], ["B2B", "Sanayi odağı"]],
    routeLabel: "Operasyon hattı",
    route: "İhtiyaç → Üretici → Kontrol → Teslimat",
    mini: ["Üretici araştırması", "Kontrol yaklaşımı", "Sevkiyat koordinasyonu"],
    focusLabel: "Odak",
    focus: [
      ["Çin'den özel yapım makine ithalatı", "Proje bazlı teknik tedarik"],
      ["CNC torna, işleme merkezi, taşlama ve freze", "Sanayi üretimine uygun ekipman"],
      ["Üretici araştırması ve doğrulama", "Tedarik kararında daha az belirsizlik"],
      ["İhracat pazarlama ve operasyon desteği", "Türk makineleri için global açılım"],
    ],
    servicesLabel: "Hizmetler",
    servicesTitle: "Makine ticaretinin kritik noktalarında net destek.",
    servicesIntro: "Amaç yalnızca ürün bulmak değil; doğru üreticiyi, gerçekçi maliyeti, takip edilebilir kaliteyi ve sorunsuz teslimatı aynı proje planında birleştirmek.",
    services: [
      ["SearchIcon", "Makine ve ekipman tedariki", "Teknik ihtiyaca göre Çin'deki üretici alternatiflerinin araştırılması, tekliflerin toplanması ve uygun makine gruplarının karşılaştırılması."],
      ["MachineIcon", "Özel tasarım makine projeleri", "Standart ürün yerine projeye özel üretim gerektiren makine ve hatlarda üretici iletişimi, teknik şartname takibi ve süreç koordinasyonu."],
      ["ShieldIcon", "Üretici araştırması ve doğrulama", "Tedarikçinin kapasitesi, ürün uygunluğu, fiyat/kalite dengesi ve teslim süresi açısından daha kontrollü karar verilmesine destek."],
      ["LogisticsIcon", "İthalat, ihracat ve operasyon", "Numune, kontrol, sevkiyat, evrak, gümrük ve teslimat adımlarında proje bazlı dış ticaret operasyon desteği."],
    ],
    processLabel: "Süreç",
    processTitle: "Talep netliğinden teslimata kadar kontrollü akış.",
    processIntro: "Her proje aynı riskleri taşımaz. Odi-Mak süreci, teknik ihtiyaç ve ürün grubuna göre esneyen ancak karar noktaları net olan bir çalışma planıyla yürütür.",
    process: ["Teknik ihtiyaç ve hedef bütçenin netleştirilmesi", "Üretici araştırması ve kısa liste oluşturulması", "Teklif, kalite, termin ve ödeme koşullarının karşılaştırılması", "Üretim takibi veya sevkiyat öncesi kontrol planı", "Lojistik, evrak, gümrük ve teslimat koordinasyonu"],
    aboutLabel: "Hakkımızda",
    aboutTitle: "Sanayi makinesi odağında çalışan dış ticaret partneri.",
    aboutText: "Odi-Mak, kaliteli ithal makine alımı ve ihracata uygun makinelerin yurt dışı pazarlarda değerlendirilmesi amacıyla kurulmuş; sanayi makine ve ekipmanları, özel yapım makine grupları ve üretici bağlantıları üzerine çalışan bir dış ticaret yapısıdır.",
    principles: ["Kaliteyi şansa bırakmayan tedarik yaklaşımı", "Türkiye ve Çin pazarları arasında pratik iletişim", "Sanayi ürünlerine odaklanan proje disiplini", "Müşteri güveni ve memnuniyetini merkeze alan iş modeli"],
    machineryLabel: "Makine Grupları",
    machineryTitle: "Standart tedarikten özel projeye kadar.",
    machinery: ["Özel yapım makineler", "CNC torna ve işleme merkezleri", "Taşlama makineleri", "Freze makineleri", "Endüstriyel ekipman ve yedek parçalar", "Türk makinelerinin dış pazarlara sunumu"],
    contactLabel: "İletişim",
    contactTitle: "Makine tedarik veya ihracat projenizi birlikte netleştirelim.",
    contactText: "İhtiyacınız olan makine, teknik şartname, hedef ülke veya sevkiyat planını paylaşın; Odi-Mak proje kapsamını değerlendirsin.",
    emailButton: "E-posta Gönder",
    contactFields: ["E-posta", "Telefon", "Konum", "Çalışma Alanı"],
    scope: "İthalat, ihracat, makine tedariki ve üretici araştırması",
    footer: "Türkiye - Çin ithalat, ihracat ve endüstriyel makine çözümleri",
    rights: "Tüm hakları saklıdır.",
  },
  en: {
    nav: ["Expertise", "Services", "Process", "About", "Contact"],
    cta: "Get a Quote",
    eyebrow: "Turkey - China Trade Solutions",
    title: "Reliable sourcing and foreign trade bridge for industrial machinery.",
    lead: "Odi-Mak manages manufacturer research, sourcing, inspection coordination, logistics and export operations for companies importing quality machinery from China or presenting Turkish machinery to global markets.",
    primary: "Discuss Your Project",
    secondary: "Explore Services",
    metrics: [["2012", "Founded"], ["TR / CN", "Market focus"], ["B2B", "Industrial focus"]],
    routeLabel: "Operation line",
    route: "Requirement → Manufacturer → Control → Delivery",
    mini: ["Manufacturer research", "Control mindset", "Shipment coordination"],
    focusLabel: "Focus",
    focus: [
      ["Custom machinery imports from China", "Project-based technical sourcing"],
      ["CNC lathes, machining centers, grinding and milling", "Equipment for industrial production"],
      ["Manufacturer research and verification", "Less uncertainty in sourcing decisions"],
      ["Export marketing and operation support", "Global access for Turkish machinery"],
    ],
    servicesLabel: "Services",
    servicesTitle: "Clear support at the critical points of machinery trade.",
    servicesIntro: "The goal is not only finding a product; it is combining the right manufacturer, realistic cost, traceable quality and smooth delivery in one project plan.",
    services: [
      ["SearchIcon", "Machinery and equipment sourcing", "Researching manufacturer alternatives in China, collecting offers and comparing suitable machinery groups according to technical requirements."],
      ["MachineIcon", "Custom machinery projects", "Manufacturer communication, technical specification follow-up and process coordination for machinery or lines that require project-specific production."],
      ["ShieldIcon", "Manufacturer research and verification", "Support for better decisions by checking capacity, product suitability, price-quality balance and delivery timing."],
      ["LogisticsIcon", "Import, export and operation", "Project-based support for samples, controls, shipment, documents, customs and delivery coordination."],
    ],
    processLabel: "Process",
    processTitle: "A controlled flow from requirement clarity to delivery.",
    processIntro: "Not every project carries the same risks. Odi-Mak works with a flexible plan shaped around technical needs and product groups, while keeping decision points clear.",
    process: ["Clarifying technical requirements and target budget", "Manufacturer research and shortlist creation", "Comparing price, quality, lead time and payment terms", "Production follow-up or pre-shipment control plan", "Logistics, documentation, customs and delivery coordination"],
    aboutLabel: "About",
    aboutTitle: "A foreign trade partner focused on industrial machinery.",
    aboutText: "Odi-Mak works around industrial machinery and equipment, custom machinery groups and manufacturer connections for quality imported machinery and export-ready Turkish machinery in international markets.",
    principles: ["A sourcing approach that does not leave quality to chance", "Practical communication between Turkish and Chinese markets", "Project discipline focused on industrial products", "A business model centered on customer trust and satisfaction"],
    machineryLabel: "Machinery Groups",
    machineryTitle: "From standard sourcing to custom projects.",
    machinery: ["Custom machinery", "CNC lathes and machining centers", "Grinding machines", "Milling machines", "Industrial equipment and spare parts", "Turkish machinery for global markets"],
    contactLabel: "Contact",
    contactTitle: "Let’s clarify your machinery sourcing or export project.",
    contactText: "Share your machinery need, technical specification, target market or shipment plan; Odi-Mak will evaluate the project scope.",
    emailButton: "Send Email",
    contactFields: ["Email", "Phone", "Location", "Scope"],
    scope: "Import, export, machinery sourcing and manufacturer research",
    footer: "Turkey - China import, export and industrial machinery solutions",
    rights: "All rights reserved.",
  },
  zh: {
    nav: ["专业领域", "服务", "流程", "关于我们", "联系"],
    cta: "获取报价",
    eyebrow: "土耳其 - 中国贸易解决方案",
    title: "工业机械采购与外贸运营的可靠桥梁。",
    lead: "Odi-Mak 为从中国进口优质机械或将土耳其机械推向全球市场的企业，提供制造商调研、采购、检验协调、物流和出口运营支持。",
    primary: "讨论项目",
    secondary: "查看服务",
    metrics: [["2012", "成立年份"], ["TR / CN", "市场重点"], ["B2B", "工业领域"]],
    routeLabel: "运营路径",
    route: "需求 → 制造商 → 控制 → 交付",
    mini: ["制造商调研", "质量控制思维", "运输协调"],
    focusLabel: "重点",
    focus: [
      ["从中国进口定制机械", "项目制技术采购"],
      ["数控车床、加工中心、磨床和铣床", "适用于工业生产的设备"],
      ["制造商调研与核验", "降低采购决策的不确定性"],
      ["出口营销与运营支持", "帮助土耳其机械进入全球市场"],
    ],
    servicesLabel: "服务",
    servicesTitle: "在机械贸易关键环节提供清晰支持。",
    servicesIntro: "目标不仅是找到产品，而是把合适制造商、合理成本、可追踪质量和顺畅交付整合在同一个项目计划中。",
    services: [
      ["SearchIcon", "机械与设备采购", "根据技术需求调研中国制造商，收集报价，并比较合适的机械设备方案。"],
      ["MachineIcon", "定制机械项目", "针对需要项目制生产的机械或生产线，进行制造商沟通、技术规格跟进和流程协调。"],
      ["ShieldIcon", "制造商调研与核验", "从产能、产品适配、价格质量平衡和交期等方面支持更可靠的采购决策。"],
      ["LogisticsIcon", "进口、出口与运营", "为样品、检验、运输、文件、清关和交付协调提供项目制支持。"],
    ],
    processLabel: "流程",
    processTitle: "从需求明确到交付的受控流程。",
    processIntro: "不同项目风险不同。Odi-Mak 根据技术需求和产品类别制定灵活计划，同时保持关键决策点清晰。",
    process: ["明确技术需求和目标预算", "制造商调研并建立候选名单", "比较价格、质量、交期和付款条件", "生产跟进或装运前检验计划", "物流、文件、清关和交付协调"],
    aboutLabel: "关于我们",
    aboutTitle: "专注工业机械的外贸合作伙伴。",
    aboutText: "Odi-Mak 专注于工业机械设备、定制机械项目和制造商资源，为进口优质机械以及土耳其机械进入国际市场提供支持。",
    principles: ["不把质量交给运气的采购方式", "土耳其与中国市场之间的务实沟通", "专注工业产品的项目纪律", "以客户信任和满意为核心的业务模式"],
    machineryLabel: "机械类别",
    machineryTitle: "从标准采购到定制项目。",
    machinery: ["定制机械", "数控车床和加工中心", "磨床", "铣床", "工业设备和备件", "面向全球市场的土耳其机械"],
    contactLabel: "联系",
    contactTitle: "让我们一起明确您的机械采购或出口项目。",
    contactText: "请分享您的机械需求、技术规格、目标市场或运输计划；Odi-Mak 将评估项目范围。",
    emailButton: "发送邮件",
    contactFields: ["邮箱", "电话", "地点", "业务范围"],
    scope: "进口、出口、机械采购和制造商调研",
    footer: "土耳其 - 中国进口、出口和工业机械解决方案",
    rights: "版权所有。",
  },
};

const languageLabels = { tr: "TR", en: "EN", zh: "中文" };

function ArrowIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" /></svg>;
}

function CheckIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5.4 12.2 4.1 4.1L18.8 7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg>;
}

function SearchIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m20 20-4.7-4.7M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" /></svg>;
}

function MachineIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 18h16M6 18V7h9l3 3v8M8.5 10.5h5M8.5 14h7M18 10h-3V7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" /></svg>;
}

function ShieldIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 3.5 18.5 6v5.2c0 4.1-2.6 7.5-6.5 9.3-3.9-1.8-6.5-5.2-6.5-9.3V6L12 3.5Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" /><path d="m8.8 12 2.2 2.2 4.5-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" /></svg>;
}

function LogisticsIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3.8 7.5h10.8v9H3.8v-9ZM14.6 11h3.2l2.4 2.7v2.8h-5.6V11Z" fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.8" /><path d="M7.2 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM17.7 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;
}

const iconMap = { SearchIcon, MachineIcon, ShieldIcon, LogisticsIcon };

function BrandLogo() {
  return (
    <Image
      src="/images/odimak-logo-wide.png"
      alt="Odi-Mak Turkey China Trade Solutions logo"
      width={1532}
      height={316}
      priority
      className="brand-logo-image"
    />
  );
}

export default function Home() {
  const [language, setLanguage] = useState("tr");
  const t = dictionary[language];
  const langPrefix = language === "zh" ? "zh" : language;

  return (
    <main lang={langPrefix}>
      <header className="site-header">
        <nav className="nav-wrap">
          <a href="#" className="brand" aria-label="Odimak ana sayfa">
            <span className="brand-logo-crop"><BrandLogo /></span>
          </a>
          <div className="nav-links">
            <a href="#uzmanlik">{t.nav[0]}</a>
            <a href="#hizmetler">{t.nav[1]}</a>
            <a href="#surec">{t.nav[2]}</a>
            <a href="#hakkimizda">{t.nav[3]}</a>
            <a href="#iletisim">{t.nav[4]}</a>
          </div>
          <div className="nav-actions">
            <div className="language-switcher" aria-label="Language selector">
              {Object.keys(dictionary).map((key) => (
                <button key={key} type="button" className={language === key ? "active" : ""} onClick={() => setLanguage(key)}>
                  {languageLabels[key]}
                </button>
              ))}
            </div>
            <a className="button button-dark" href="mailto:info@odimak.com?subject=Odimak%20proje%20gorusmesi">{t.cta}</a>
          </div>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">{t.eyebrow}</p>
          <h1>{t.title}</h1>
          <p className="lead">{t.lead}</p>
          <div className="hero-actions">
            <a className="button button-dark" href="mailto:info@odimak.com?subject=Makine%20tedarik%20projesi">{t.primary} <ArrowIcon /></a>
            <a className="button button-light" href="#hizmetler">{t.secondary}</a>
          </div>
          <div className="metrics">
            {t.metrics.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </div>

        <div className="hero-visual-stack">
          <div className="hero-media">
            <Image src="/images/odimak-industrial-trade-hero.png" alt="Industrial machinery sourcing and international trade operation" width={1717} height={916} priority />
            <div className="route-card">
              <div>
                <span>{t.routeLabel}</span>
                <strong>{t.route}</strong>
              </div>
              <em>China ⇄ Türkiye</em>
            </div>
          </div>
          <div className="mini-dashboard" aria-label="Odi-Mak operations summary">
            <div><SearchIcon /><span>{t.mini[0]}</span></div>
            <div><ShieldIcon /><span>{t.mini[1]}</span></div>
            <div><LogisticsIcon /><span>{t.mini[2]}</span></div>
          </div>
        </div>
      </section>

      <section id="uzmanlik" className="focus-strip">
        <div className="container focus-grid">
          {t.focus.map(([title, text]) => (
            <article key={title}>
              <span>{t.focusLabel}</span>
              <h2>{title}</h2>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="hizmetler" className="section container">
        <div className="section-head">
          <div>
            <p className="eyebrow">{t.servicesLabel}</p>
            <h2>{t.servicesTitle}</h2>
          </div>
          <p>{t.servicesIntro}</p>
        </div>
        <div className="service-grid">
          {t.services.map(([icon, title, text], index) => {
            const Icon = iconMap[icon];
            return (
              <article className="service-card" key={title}>
                <div className="service-icon"><Icon /></div>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="surec" className="process-section">
        <div className="container process-grid">
          <div>
            <p className="eyebrow">{t.processLabel}</p>
            <h2>{t.processTitle}</h2>
            <p>{t.processIntro}</p>
          </div>
          <div className="process-list">
            {t.process.map((step, index) => (
              <article key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="hakkimizda" className="section container about-grid">
        <div>
          <p className="eyebrow">{t.aboutLabel}</p>
          <h2>{t.aboutTitle}</h2>
        </div>
        <div className="about-copy">
          <p>{t.aboutText}</p>
          <div className="check-grid">
            {t.principles.map((item) => <div key={item}><CheckIcon /><span>{item}</span></div>)}
          </div>
        </div>
      </section>

      <section className="machinery-section">
        <div className="container machinery-grid">
          <div>
            <p className="eyebrow">{t.machineryLabel}</p>
            <h2>{t.machineryTitle}</h2>
          </div>
          <div className="pill-grid">
            {t.machinery.map((item) => <div key={item}><CheckIcon /><span>{item}</span></div>)}
          </div>
        </div>
      </section>

      <section id="iletisim" className="contact-section">
        <div className="container contact-panel">
          <div>
            <p className="eyebrow">{t.contactLabel}</p>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <a className="button button-white" href="mailto:info@odimak.com?subject=Odimak%20dis%20ticaret%20projesi">{t.emailButton} <ArrowIcon /></a>
          </div>
          <div className="contact-list">
            <p><span>{t.contactFields[0]}</span><a href="mailto:info@odimak.com">info@odimak.com</a></p>
            <p><span>{t.contactFields[1]}</span><strong>+90 ___ ___ __ __</strong></p>
            <p><span>{t.contactFields[2]}</span><strong>İstanbul, Türkiye / Chongqing, China</strong></p>
            <p><span>{t.contactFields[3]}</span><strong>{t.scope}</strong></p>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="footer-logo-wrap"><BrandLogo /></span>
            <span>{t.footer}</span>
          </div>
          <p>© {new Date().getFullYear()} Odi-Mak. {t.rights}</p>
        </div>
      </footer>
    </main>
  );
}
