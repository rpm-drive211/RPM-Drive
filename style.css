:root {
  --red: #e3262e;
  --black: #090909;
  --panel: #141414;
  --white: #f5f5f5;
  --muted: #999;
}
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body {
  background: var(--black);
  color: var(--white);
  font-family: Inter, sans-serif;
}
a { color: inherit; text-decoration: none; }
.header {
  height: 76px; padding: 0 7%;
  display: flex; align-items: center;
  justify-content: space-between;
  background: #090909;
  border-bottom: 1px solid #242424;
  position: sticky; top: 0; z-index: 20;
}
.brand {
  display: flex; align-items: center; gap: 11px;
  font-family: "Barlow Condensed", sans-serif;
  font-size: 25px; font-weight: 800;
}
.brand b { color: var(--red); }
.brand-icon {
  border: 2px solid var(--red); color: var(--red);
  padding: 4px 6px; font-size: 17px; transform: skew(-8deg);
}
nav { display: flex; gap: 30px; }
nav a, footer a { font-size: 12px; color: #bbb; }
nav a:hover, footer a:hover { color: var(--red); }
.header-button, .button {
  display: inline-flex; align-items: center; justify-content: center;
  font-size: 11px; font-weight: 800; letter-spacing: 1px;
  padding: 14px 20px; transition: .25s;
}
.header-button { background: var(--red); }
.button:hover, .header-button:hover { transform: translateY(-3px); filter: brightness(1.2); }
.hero {
  min-height: 650px; position: relative;
  display: flex; align-items: center; padding: 90px 10%;
  background:
    linear-gradient(90deg, #090909 5%, #090909dd 40%, #09090935 100%),
    linear-gradient(0deg, #090909 0%, transparent 45%),
    url("https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=2000&q=85") center/cover;
}
.hero-overlay { position: absolute; inset: 0; border-bottom: 2px solid var(--red); pointer-events: none; }
.hero-content { position: relative; max-width: 650px; }
.eyebrow { color: var(--red); font-size: 11px; font-weight: 800; letter-spacing: 3px; }
h1, h2 { font-family: "Barlow Condensed", sans-serif; font-weight: 900; line-height: .95; }
.hero h1 { font-size: clamp(55px, 8vw, 105px); margin: 22px 0; }
.hero h1 span, h2 span { color: var(--red); }
.hero p, .about-copy p { color: #bbb; line-height: 1.8; max-width: 490px; font-size: 14px; }
.hero-actions { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 30px; }
.primary { background: var(--red); color: white; }
.secondary { border: 1px solid #666; }
.hero-tag { position: absolute; bottom: 32px; right: 7%; font-size: 12px; font-weight: 800; letter-spacing: 2px; }
.hero-tag span { color: var(--red); margin-left: 12px; }
.social-strip {
  min-height: 80px; display: flex; justify-content: center;
  align-items: center; gap: 45px; flex-wrap: wrap;
  padding: 20px; background: #121212; border-bottom: 1px solid #252525;
}
.social-strip div, .social-strip a { font-size: 11px; font-weight: 800; letter-spacing: 1px; }
.social-strip a:hover { color: var(--red); }
.live-dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--red); margin-right: 8px; box-shadow: 0 0 12px var(--red); }
.section { padding: 100px 9%; }
.section-heading { display: flex; align-items: end; justify-content: space-between; gap: 20px; margin-bottom: 40px; }
.section-heading h2, .about h2 { font-size: clamp(42px, 6vw, 66px); margin-top: 12px; }
.text-link { font-size: 11px; font-weight: 800; color: #ccc; }
.video-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 22px; }
.video-card { background: var(--panel); overflow: hidden; border: 1px solid #292929; transition: .3s; }
.video-card:hover { transform: translateY(-7px); border-color: var(--red); }
.video-card img { display: block; width: 100%; aspect-ratio: 16/9; object-fit: cover; }
.video-info { padding: 17px; }
.video-info h3 { font-size: 13px; line-height: 1.5; }
.video-info a { display: inline-block; color: var(--red); font-size: 10px; font-weight: 800; margin-top: 12px; }
.video-empty { color: var(--muted); grid-column: 1/-1; padding: 30px; text-align: center; background: var(--panel); }
.about { display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 50px; padding: 90px 12%; background: #131313; }
.about-mark { font-family: "Barlow Condensed"; font-size: clamp(100px, 18vw, 210px); font-weight: 900; color: #222; text-align: center; }
.about-mark span { color: var(--red); }
.about-copy p { margin: 22px 0; }
.final-cta { text-align: center; padding: 100px 20px; background: linear-gradient(120deg,#151515,#090909); }
.final-cta h2 { font-size: clamp(40px, 7vw, 75px); margin: 18px 0 30px; }
footer { display: flex; justify-content: space-between; align-items: center; gap: 20px; flex-wrap: wrap; padding: 28px 7%; border-top: 1px solid #252525; }
footer p { color: #888; font-size: 11px; }
.reveal { opacity: 0; transform: translateY(25px); transition: opacity .8s, transform .8s; }
.reveal.visible { opacity: 1; transform: translateY(0); }
@media(max-width: 800px) {
  .header { padding: 0 5%; }
  nav { display: none; }
  .hero { min-height: 590px; padding: 75px 7%; background-position: 58% center; }
  .social-strip { gap: 22px; }
  .section { padding: 75px 6%; }
  .video-grid { grid-template-columns: repeat(2,1fr); }
  .about { grid-template-columns: 1fr; padding: 65px 8%; gap: 15px; }
  .about-mark { font-size: 110px; }
}
@media(max-width: 520px) {
  .header-button { padding: 12px; font-size: 9px; }
  .hero h1 { font-size: 58px; }
  .hero-actions { flex-direction: column; align-items: stretch; }
  .section-heading { align-items: start; flex-direction: column; }
  .video-grid { grid-template-columns: 1fr; }
  .social-strip { flex-direction: column; gap: 18px; }
  footer { flex-direction: column; text-align: center; }
}
@media(prefers-reduced-motion: reduce) {
  *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; }
}

