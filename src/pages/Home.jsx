import { Link } from 'react-router-dom';
import { useState } from 'react';
import { cases, collections } from '../data/cases';
import CaseCard from '../components/CaseCard';
import SectionTitle from '../components/SectionTitle';

const featured = cases.find((item) => item.id === 'flannan-isles');
const picks = ['isdal-woman', 'dyatlov-pass', 'mothman', 'hessdalen-lights'].map((id) => cases.find((item) => item.id === id));
const iconFor = { 'Kayboluşlar': '⌁', 'Paranormal': '◉', 'Gökyüzü ve UFO': '✧', 'Çözülememiş Dosyalar': '▤', 'Tarihî Gizemler': '⌘', 'Efsaneler': '☾', 'Bilimsel Gizemler': '⌬' };

export default function Home() {
  const [mystery, setMystery] = useState(cases[6]);
  const nextMystery = () => {
    const options = cases.filter((item) => item.id !== mystery.id);
    setMystery(options[Math.floor(Math.random() * options.length)]);
  };
  return <>
    <section className="home-hero wrap">
      <div className="hero-main-panel" style={{'--hero-image': `url(${featured.image})`}}>
        <div className="hero-grain" />
        <div className="hero-content">
          <span className="hero-overline"><i/> DOSYA ARŞİVİ / 2026</span>
          <h1>Dünya, sandığından<br/><em>daha tuhaf.</em></h1>
          <p>Bir vadide kaybolan insanlar, gecenin ortasında beliren ışıklar, yarım kalmış soruşturmalar… Gerçek kayıtların ve eski anlatıların izini sür.</p>
          <div className="hero-actions"><Link to="/kesfet" className="button button-primary">Dosyalara göz at <span>↗</span></Link><Link to="/hakkinda" className="hero-sub-link">Bu arşiv nasıl çalışır? <span>→</span></Link></div>
        </div>
        <div className="hero-bottom-meta"><span>01 / 018</span><span>FLANNAN ADALARI · İSKOÇYA</span><span>ÖNE ÇIKAN DOSYA</span></div>
      </div>
      <aside className="hero-side-card">
        <div className="side-card-top"><span className="eyebrow">BU HAFTANIN DOSYASI</span><span className="small-stamp">GİZEM<br/>NO. 001</span></div>
        <div className="side-feature-image"><img src={featured.image} alt="Kuzey Atlantik kayalık kıyısı"/><span className="side-photo-caption">EILEAN MÒR / 1900</span></div>
        <div className="side-feature-copy"><small>{featured.country} · {featured.year}</small><h2>{featured.shortTitle}</h2><p>Üç fener görevlisi, çalışan bir istasyon ve geride kalan tek bir kesin cevap bile yok.</p><Link to={`/dosya/${featured.id}`} className="under-link">Dosyayı aç <span>↗</span></Link></div>
        <div className="side-card-footer"><span>OKUMA SÜRESİ</span><b>{featured.reading.toUpperCase()}</b></div>
      </aside>
    </section>

    <section className="archive-statbar wrap"><div><b>18</b><span>araştırılmış<br/>dosya</span></div><div><b>11</b><span>farklı<br/>ülke / bölge</span></div><div><b>07</b><span>hikâye<br/>kategorisi</span></div><p>Burada her anlatının bir izi, her iddianın da kontrol edilecek bir kaynağı var.</p></section>

    <section className="category-section wrap"><div className="category-intro"><span className="eyebrow">ARŞİVDE NE ARIYORSUN?</span><h2>Merak ettiğin<br/><em>kapıyı aç.</em></h2><p>Bir kategori seç; benzer dosyaları, olayları ve yerleri bir arada bul.</p><Link to="/kesfet" className="text-link">Bütün dosyaları gör ↗</Link></div><div className="category-grid">{['Kayboluşlar','Paranormal','Gökyüzü ve UFO','Çözülememiş Dosyalar','Tarihî Gizemler','Efsaneler'].map((cat, i) => <Link key={cat} to={`/kesfet?category=${encodeURIComponent(cat)}`} className={`category-tile category-tile-${i+1}`}><span>{iconFor[cat]}</span><b>{cat}</b><small>{cases.filter((item) => item.category === cat).length} DOSYA <i>↗</i></small></Link>)}</div></section>

    <section className="featured-section wrap"><SectionTitle eyebrow="ARŞİVİN İÇİNDEN" title={<>Birbirinden uzak, <em>aynı derecede tuhaf.</em></>} text="Kimi olayın arkasında bir soruşturma dosyası var. Kimisi nesiller boyu anlatılagelmiş. Hepsini aynı ciddiyetle, ama aynı kefeye koymadan inceliyoruz." action={<Link to="/kesfet" className="text-link">Tüm dosyalar ↗</Link>}/><div className="case-grid case-grid-home">{picks.map((item, i) => <CaseCard key={item.id} item={item} index={i}/>)}</div></section>

    <section className="editor-note-section"><div className="wrap editor-note-inner"><div className="editor-note-mark">“</div><div><span className="eyebrow">ARŞİVİN KÜÇÜK BİR NOTU</span><h2>Gizem başka,<br/><em>kanıt başka.</em></h2><p>Bir olayın ilginç olması, anlatılan her şeyin doğru olduğu anlamına gelmez. Bu yüzden sayfalarda tanıklıkları, resmî kayıtları, bilimsel açıklamaları ve halk anlatılarını ayrı ayrı işaretliyoruz.</p><Link to="/hakkinda" className="text-link">Editoryal yaklaşımı oku ↗</Link></div><div className="editor-note-seal"><span>FACT</span><b>≠</b><span>FOLKLORE</span></div></div></section>

    <section className="collections-section wrap"><SectionTitle eyebrow="KENDİ ROTANI SEÇ" title={<>Dosyaları <em>birbirine bağla.</em></>} text="Bazen en iyi başlangıç, tek bir olay değil; ortak bir temanın peşinden gitmektir." action={<Link to="/koleksiyonlar" className="text-link">Koleksiyonlar ↗</Link>}/><div className="collection-cards">{collections.slice(0,3).map((collection, i) => <Link className={`collection-card collection-${i+1}`} to={`/koleksiyonlar#${collection.id}`} key={collection.id}><span className="collection-count">{String(collection.ids.length).padStart(2,'0')} DOSYA</span><div><small>KOLEKSİYON 0{i+1}</small><h3>{collection.title}</h3><p>{collection.intro}</p><b>İçine gir <span>↗</span></b></div></Link>)}</div></section>

    <section className="mystery-picker wrap"><div className="picker-copy"><span className="eyebrow">BUGÜN NEYİ KURCALASAK?</span><h2>Rastgele bir<br/><em>dosya aç.</em></h2><p>Karar veremiyorsan arşiv senin için bir dosya seçsin.</p><button onClick={nextMystery} className="button button-outline">Başka bir dosya seç <span>⤨</span></button></div><div className="picker-result"><img src={mystery.image} alt={mystery.imageLabel}/><div><small>{mystery.country} · {mystery.year}</small><h3>{mystery.title}</h3><p>{mystery.dek}</p><Link to={`/dosya/${mystery.id}`} className="text-link">Bu dosyayı oku ↗</Link></div></div></section>

    <section className="home-last-cta wrap"><div><span className="eyebrow">MERAKIN BİTTİ Mİ?</span><h2>Henüz arşivin<br/><em>yarısını bile görmedin.</em></h2></div><Link to="/kesfet" className="button button-primary">Keşfe devam et <span>↗</span></Link></section>
  </>;
}
