import "./globals.css";

const criticalCss = `
:root{--bg:#f5f2eb;--ink:#101828;--muted:#667085;--line:rgba(16,24,40,.12);--red:#b42318;--dark:#111827;--white:#fff}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;text-rendering:geometricPrecision}a{color:inherit;text-decoration:none}svg{width:1rem;height:1rem}main{overflow:hidden}.container{max-width:1240px;margin:0 auto;padding-left:24px;padding-right:24px}
.site-header{position:fixed;inset:0 0 auto 0;z-index:50;border-bottom:1px solid var(--line);background:rgba(245,242,235,.9);backdrop-filter:blur(22px)}.nav-wrap{max-width:1240px;margin:0 auto;padding:16px 24px;display:flex;align-items:center;justify-content:space-between;gap:24px}.brand{display:flex;align-items:center;gap:12px;font-size:20px;font-weight:800;letter-spacing:-.03em}.brand-mark{display:grid;place-items:center;width:38px;height:38px;border-radius:999px;background:var(--dark);color:white;font-size:14px}.nav-links{display:flex;align-items:center;gap:28px;color:#344054;font-size:14px;font-weight:750}.nav-links a:hover{color:var(--red)}
.button{display:inline-flex;align-items:center;justify-content:center;gap:9px;border-radius:999px;font-weight:850;line-height:1;padding:15px 20px;transition:.18s ease}.button-dark{background:var(--dark);color:#fff;box-shadow:0 16px 34px rgba(17,24,39,.16)}.button-dark:hover{background:var(--red);transform:translateY(-1px)}.button-light{background:rgba(255,255,255,.72);border:1px solid var(--line);color:var(--ink)}.button-light:hover{background:#fff;color:var(--red);transform:translateY(-1px)}.button-white{background:#fff;color:var(--dark)}.button-white:hover{background:#fef2f2;color:#991b1b}
.hero{position:relative;padding:150px 24px 96px;max-width:1240px;margin:0 auto;display:grid;grid-template-columns:.92fr 1.08fr;gap:56px;align-items:center}.hero:before{content:"";position:absolute;inset:72px -120px 0;background-image:radial-gradient(circle,#101828 1px,transparent 1px);background-size:22px 22px;opacity:.07;pointer-events:none}.hero-copy,.hero-media{position:relative;z-index:1}.eyebrow{margin:0;color:var(--red);font-size:12px;font-weight:950;letter-spacing:.22em;text-transform:uppercase}.hero h1{max-width:680px;margin:22px 0 0;font-size:clamp(52px,6vw,82px);line-height:.96;letter-spacing:-.06em}.lead{max-width:640px;margin:28px 0 0;color:#526071;font-size:20px;line-height:1.65}.hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin-top:34px}.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;max-width:560px;margin-top:42px;padding:22px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.metrics strong{display:block;font-size:28px;letter-spacing:-.05em}.metrics span{display:block;margin-top:4px;color:#667085;font-size:13px;font-weight:800}
.hero-media{border-radius:32px;overflow:hidden;background:#111827;box-shadow:0 28px 80px rgba(16,24,40,.22)}.hero-media img{display:block;width:100%;height:auto;aspect-ratio:1.55/1;object-fit:cover}.route-card{position:absolute;left:28px;right:28px;bottom:26px;display:flex;align-items:center;justify-content:space-between;gap:18px;padding:18px 20px;border:1px solid rgba(255,255,255,.16);border-radius:24px;background:rgba(17,24,39,.7);color:white;backdrop-filter:blur(18px)}.route-card span{display:block;color:rgba(255,255,255,.55);font-size:12px;font-weight:900;letter-spacing:.22em;text-transform:uppercase}.route-card strong{display:block;margin-top:7px;font-size:20px;letter-spacing:-.03em}.route-card em{font-style:normal;white-space:nowrap;border-radius:999px;background:#dc2626;padding:10px 14px;font-size:14px;font-weight:900}
.focus-strip{background:#fff;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}.focus-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px}.focus-grid article{padding:28px 22px;border-right:1px solid var(--line)}.focus-grid article:last-child{border-right:0}.focus-grid span{color:var(--red);font-size:12px;font-weight:900;letter-spacing:.18em;text-transform:uppercase}.focus-grid h2{margin:12px 0 0;font-size:21px;line-height:1.2;letter-spacing:-.03em}
.section{padding-top:104px;padding-bottom:104px}.section-head{display:grid;grid-template-columns:.78fr 1.22fr;gap:56px;align-items:end}.section h2,.section-head h2,.process-section h2,.about-grid h2,.machinery-grid h2,.contact-panel h2{margin:14px 0 0;font-size:clamp(38px,5vw,64px);line-height:1;letter-spacing:-.055em}.section-head p{margin:0;max-width:650px;color:#5f6b7a;font-size:18px;line-height:1.7;justify-self:end}.service-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-top:48px}.service-card{min-height:340px;padding:28px;border:1px solid var(--line);border-radius:24px;background:#fff;box-shadow:0 1px 0 rgba(16,24,40,.04);transition:.2s ease}.service-card:hover{transform:translateY(-4px);border-color:rgba(180,35,24,.25);box-shadow:0 28px 70px rgba(16,24,40,.1)}.service-card>span{color:var(--red);font-weight:950}.service-card h3{margin:72px 0 0;font-size:25px;line-height:1.1;letter-spacing:-.04em}.service-card p{margin:16px 0 0;color:#667085;line-height:1.65}
.process-section{background:#111827;color:#fff;padding:104px 0}.process-grid{display:grid;grid-template-columns:.82fr 1.18fr;gap:60px}.process-section .eyebrow{color:#fca5a5}.process-section p{color:rgba(255,255,255,.65);font-size:18px;line-height:1.7}.process-list article{display:grid;grid-template-columns:58px 1fr;gap:20px;align-items:center;padding:24px 0;border-bottom:1px solid rgba(255,255,255,.14)}.process-list span{color:#fca5a5;font-weight:950}.process-list strong{font-size:clamp(20px,2.3vw,30px);line-height:1.2;letter-spacing:-.035em}
.about-grid{display:grid;grid-template-columns:.88fr 1.12fr;gap:64px}.about-copy>p{margin:0;color:#344054;font-size:27px;line-height:1.55;letter-spacing:-.035em}.check-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:16px;margin-top:34px}.check-grid div,.pill-grid div{display:flex;gap:12px;align-items:flex-start}.check-grid svg,.pill-grid svg{flex:0 0 auto;color:var(--red);margin-top:2px}.check-grid span{color:#475467;font-weight:800;line-height:1.45}
.machinery-section{background:#fff;padding:104px 0}.machinery-grid{display:grid;grid-template-columns:.8fr 1.2fr;gap:60px}.pill-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}.pill-grid div{align-items:center;border:1px solid var(--line);border-radius:999px;background:#f8fafc;padding:17px 18px;color:#344054;font-weight:850}
.contact-section{padding:0 0 72px}.contact-panel{display:grid;grid-template-columns:1.05fr .95fr;overflow:hidden;border-radius:32px;background:#111827;color:#fff;box-shadow:0 28px 90px rgba(16,24,40,.2);padding:0}.contact-panel>div{padding:56px}.contact-panel>div+div{border-left:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.04)}.contact-panel .eyebrow{color:#fca5a5}.contact-panel p{color:rgba(255,255,255,.68);font-size:18px;line-height:1.7}.contact-panel .button{margin-top:24px}.contact-list{display:grid;gap:26px}.contact-list p{margin:0}.contact-list span{display:block;color:rgba(255,255,255,.46);font-size:12px;font-weight:950;letter-spacing:.18em;text-transform:uppercase}.contact-list a,.contact-list strong{display:block;margin-top:7px;color:white;font-size:20px;line-height:1.35}
footer{border-top:1px solid var(--line);padding:32px 0;color:#667085}.footer-inner{display:flex;align-items:center;justify-content:space-between;gap:24px}.footer-inner strong{display:block;color:#101828;font-size:20px}.footer-inner span{display:block;margin-top:3px}
@media (max-width:1024px){.nav-links{display:none}.hero,.section-head,.process-grid,.about-grid,.machinery-grid,.contact-panel{grid-template-columns:1fr}.service-grid,.focus-grid{grid-template-columns:repeat(2,1fr)}.contact-panel>div+div{border-left:0;border-top:1px solid rgba(255,255,255,.12)}}
@media (max-width:640px){.container{padding-left:20px;padding-right:20px}.nav-wrap{padding:16px 20px}.brand{font-size:19px}.site-header .button{padding:14px 18px}.hero{padding:122px 20px 72px;gap:40px}.hero h1{font-size:48px;letter-spacing:-.052em}.lead{font-size:18px;line-height:1.7}.hero-actions{display:grid}.metrics{gap:10px}.metrics strong{font-size:24px}.hero-media{border-radius:24px}.hero-media img{aspect-ratio:1.08/1}.route-card{position:relative;left:auto;right:auto;bottom:auto;margin:0;border-radius:0;display:grid;background:#111827}.route-card em{justify-self:start}.focus-grid,.service-grid,.check-grid,.pill-grid{grid-template-columns:1fr}.focus-grid article{border-right:0;border-bottom:1px solid var(--line)}.section,.machinery-section,.process-section{padding-top:76px;padding-bottom:76px}.section h2,.section-head h2,.process-section h2,.about-grid h2,.machinery-grid h2,.contact-panel h2{font-size:40px}.section-head{gap:24px}.section-head p{justify-self:start}.service-card{min-height:auto}.service-card h3{margin-top:48px}.about-copy>p{font-size:22px;line-height:1.6}.pill-grid div{border-radius:18px}.contact-panel{border-radius:24px}.contact-panel>div{padding:32px 24px}.footer-inner{align-items:flex-start;flex-direction:column}}
`;

export const metadata = {
  title: "Odimak | Türkiye-Çin Makine Ticareti ve Dış Ticaret Çözümleri",
  description:
    "Odimak, Çin'den sanayi makinesi ithalatı, üretici araştırması, özel yapım makine tedariki ve dış ticaret operasyonlarında proje bazlı destek sağlar.",
  keywords: [
    "Odimak",
    "Türkiye Çin ticaret",
    "industrial machinery sourcing",
    "makine ithalatı",
    "üretici araştırması",
    "özel yapım makine",
    "dış ticaret İstanbul",
  ],
  openGraph: {
    title: "Odimak | Türkiye-Çin Makine Ticareti",
    description:
      "Sanayi makinesi tedariki, üretici araştırması, ithalat, ihracat ve operasyon desteği.",
    type: "website",
    locale: "tr_TR",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <head>
        <style dangerouslySetInnerHTML={{ __html: criticalCss }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
