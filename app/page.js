import Image from "next/image";

const focusAreas = [
  "Çin'den özel yapım makine ithalatı",
  "CNC torna, işleme merkezi, taşlama ve freze",
  "Sanayi makine ve ekipman tedariki",
  "İhracat pazarlama ve operasyon desteği",
];

const services = [
  ["01", "Makine ve ekipman tedariki", "Teknik ihtiyaca göre Çin'deki üretici alternatiflerinin araştırılması, tekliflerin toplanması ve uygun makine gruplarının karşılaştırılması."],
  ["02", "Özel tasarım makine projeleri", "Standart ürün yerine projeye özel üretim gerektiren makine ve hatlarda üretici iletişimi, teknik şartname takibi ve süreç koordinasyonu."],
  ["03", "Üretici araştırması ve doğrulama", "Tedarikçinin kapasitesi, ürün uygunluğu, fiyat/kalite dengesi ve teslim süresi açısından daha kontrollü karar verilmesine destek."],
  ["04", "İthalat, ihracat ve operasyon", "Numune, kontrol, sevkiyat, evrak, gümrük ve teslimat adımlarında proje bazlı dış ticaret operasyon desteği."],
];

const process = [
  "Teknik ihtiyaç ve hedef bütçenin netleştirilmesi",
  "Üretici araştırması ve kısa liste oluşturulması",
  "Teklif, kalite, termin ve ödeme koşullarının karşılaştırılması",
  "Üretim takibi veya sevkiyat öncesi kontrol planı",
  "Lojistik, evrak, gümrük ve teslimat koordinasyonu",
];

const machinery = [
  "Özel yapım makineler",
  "CNC torna ve işleme merkezleri",
  "Taşlama makineleri",
  "Freze makineleri",
  "Endüstriyel ekipman ve yedek parçalar",
  "Türk makinelerinin dış pazarlara sunumu",
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M5 12h14m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="m5.4 12.2 4.1 4.1L18.8 7" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <nav className="nav-wrap">
          <a href="#" className="brand" aria-label="Odimak ana sayfa">
            <span className="brand-mark">O</span>
            <span>Odimak</span>
          </a>
          <div className="nav-links">
            <a href="#uzmanlik">Uzmanlık</a>
            <a href="#hizmetler">Hizmetler</a>
            <a href="#surec">Süreç</a>
            <a href="#hakkimizda">Hakkımızda</a>
            <a href="#iletisim">İletişim</a>
          </div>
          <a className="button button-dark" href="mailto:info@odimak.com?subject=Odimak%20proje%20gorusmesi">Teklif Al</a>
        </nav>
      </header>

      <section className="hero section-grid">
        <div className="hero-copy">
          <p className="eyebrow">Türkiye - Çin Makine Ticareti</p>
          <h1>Sanayi makinelerinde güvenilir dış ticaret köprüsü.</h1>
          <p className="lead">
            Odimak, Çin'den kaliteli makine ithalatı ve Türk makinelerinin global pazarlara sunumu için üretici araştırması, tedarik, kontrol, lojistik ve ihracat operasyonlarını proje bazlı yönetir.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="mailto:info@odimak.com?subject=Makine%20tedarik%20projesi">Projenizi Görüşelim <ArrowIcon /></a>
            <a className="button button-light" href="#hizmetler">Hizmetleri İncele</a>
          </div>
          <div className="metrics">
            <div><strong>2012</strong><span>Kuruluş yılı</span></div>
            <div><strong>TR / CN</strong><span>Pazar odağı</span></div>
            <div><strong>B2B</strong><span>Sanayi odağı</span></div>
          </div>
        </div>

        <div className="hero-media">
          <Image
            src="/images/odimak-industrial-trade-hero.png"
            alt="Endüstriyel makine tedariki ve uluslararası ticaret operasyonu"
            width={1717}
            height={916}
            priority
          />
          <div className="route-card">
            <div>
              <span>Operasyon hattı</span>
              <strong>İhtiyaç → Üretici → Kontrol → Teslimat</strong>
            </div>
            <em>China ⇄ Türkiye</em>
          </div>
        </div>
      </section>

      <section id="uzmanlik" className="focus-strip">
        <div className="container focus-grid">
          {focusAreas.map((item) => (
            <article key={item}>
              <span>Odak</span>
              <h2>{item}</h2>
            </article>
          ))}
        </div>
      </section>

      <section id="hizmetler" className="section container">
        <div className="section-head">
          <div>
            <p className="eyebrow">Hizmetler</p>
            <h2>Makine ticaretinin kritik noktalarında net destek.</h2>
          </div>
          <p>Amaç yalnızca ürün bulmak değil; doğru üreticiyi, gerçekçi maliyeti, takip edilebilir kaliteyi ve sorunsuz teslimatı aynı proje planında birleştirmek.</p>
        </div>
        <div className="service-grid">
          {services.map(([number, title, text]) => (
            <article className="service-card" key={title}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="surec" className="process-section">
        <div className="container process-grid">
          <div>
            <p className="eyebrow">Süreç</p>
            <h2>Talep netliğinden teslimata kadar kontrollü akış.</h2>
            <p>Her proje aynı riskleri taşımaz. Odimak süreci, teknik ihtiyaç ve ürün grubuna göre esneyen ancak karar noktaları net olan bir çalışma planıyla yürütür.</p>
          </div>
          <div className="process-list">
            {process.map((step, index) => (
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
          <p className="eyebrow">Hakkımızda</p>
          <h2>Sanayi makinesi odağında çalışan dış ticaret partneri.</h2>
        </div>
        <div className="about-copy">
          <p>
            Odimak, kaliteli ithal makine alımı ve ihracata uygun makinelerin yurt dışı pazarlarda değerlendirilmesi amacıyla kurulmuş; sanayi makine ve ekipmanları, özel yapım makine grupları ve üretici bağlantıları üzerine çalışan bir dış ticaret yapısıdır.
          </p>
          <div className="check-grid">
            {["Kaliteyi şansa bırakmayan tedarik yaklaşımı", "Türkiye ve Çin pazarları arasında pratik iletişim", "Sanayi ürünlerine odaklanan proje disiplini", "Müşteri güveni ve memnuniyetini merkeze alan iş modeli"].map((item) => (
              <div key={item}><CheckIcon /><span>{item}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section className="machinery-section">
        <div className="container machinery-grid">
          <div>
            <p className="eyebrow">Makine Grupları</p>
            <h2>Standart tedarikten özel projeye kadar.</h2>
          </div>
          <div className="pill-grid">
            {machinery.map((item) => (
              <div key={item}><CheckIcon /><span>{item}</span></div>
            ))}
          </div>
        </div>
      </section>

      <section id="iletisim" className="contact-section">
        <div className="container contact-panel">
          <div>
            <p className="eyebrow">İletişim</p>
            <h2>Makine tedarik veya ihracat projenizi birlikte netleştirelim.</h2>
            <p>İhtiyacınız olan makine, teknik şartname, hedef ülke veya sevkiyat planını paylaşın; Odimak proje kapsamını değerlendirsin.</p>
            <a className="button button-white" href="mailto:info@odimak.com?subject=Odimak%20dis%20ticaret%20projesi">E-posta Gönder <ArrowIcon /></a>
          </div>
          <div className="contact-list">
            <p><span>E-posta</span><a href="mailto:info@odimak.com">info@odimak.com</a></p>
            <p><span>Telefon</span><strong>+90 ___ ___ __ __</strong></p>
            <p><span>Konum</span><strong>İstanbul, Türkiye / Chongqing, Çin odağı</strong></p>
            <p><span>Çalışma Alanı</span><strong>İthalat, ihracat, makine tedariki ve üretici araştırması</strong></p>
          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-inner">
          <div>
            <strong>Odimak</strong>
            <span>Türkiye - Çin ithalat, ihracat ve endüstriyel makine çözümleri</span>
          </div>
          <p>© {new Date().getFullYear()} Odimak. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </main>
  );
}
