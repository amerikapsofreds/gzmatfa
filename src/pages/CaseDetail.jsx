import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findCase, cases } from '../data/cases';
import LocationPanel from '../components/LocationPanel';
import SourceList from '../components/SourceList';
import { isSaved, toggleSaved } from '../utils';

function Accordion({ title, subtitle, children, defaultOpen = false, icon = '＋' }) {
  const [open, setOpen] = useState(defaultOpen);
  return <section className={`detail-accordion ${open ? 'detail-accordion-open' : ''}`}>
    <button className="accordion-trigger" onClick={() => setOpen((v) => !v)} aria-expanded={open}><span><b>{title}</b>{subtitle && <small>{subtitle}</small>}</span><i>{open ? '−' : icon}</i></button>
    <div className={`accordion-body ${open ? 'accordion-body-open' : ''}`}><div>{children}</div></div>
  </section>;
}

export default function CaseDetail() {
  const { id } = useParams();
  const item = findCase(id);
  const [saved, setSaved] = useState(() => item ? isSaved(item.id) : false);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  useEffect(() => { setSaved(item ? isSaved(item.id) : false); setProgress(0); }, [id]);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
    return () => window.removeEventListener('scroll', update);
  }, [id]);
  if (!item) return <div className="wrap not-found"><span className="eyebrow">DOSYA BULUNAMADI</span><h1>Bu kayıt arşivde yok.</h1><Link to="/kesfet" className="button button-primary">Dosyalara dön ↗</Link></div>;
  const toggle = () => { toggleSaved(item.id); setSaved((v) => !v); };
  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { setCopied(false); }
  };
  const related = cases.filter((x) => x.id !== item.id && (x.category === item.category || x.country === item.country)).slice(0,3);
  return <>
    <div className="reading-progress"><span style={{width: `${progress}%`}}/></div>
    <div className="detail-topline wrap"><Link to="/kesfet">← DOSYA ARŞİVİ</Link><span>GİZEM ATLASI / {item.number}</span><button onClick={share}>{copied ? 'Bağlantı kopyalandı ✓' : 'Bağlantıyı kopyala ↗'}</button></div>
    <section className="detail-hero wrap">
      <div className="detail-hero-image"><img src={item.image} alt={item.imageLabel}/><span className="detail-image-label">{item.imageLabel}</span><span className="detail-image-number">DOSYA {item.number}</span></div>
      <div className="detail-hero-copy"><div className="case-meta"><span>{item.country}</span><i></i><span>{item.year}</span><i></i><span>{item.category}</span></div><h1>{item.title}</h1><p>{item.dek}</p><div className="detail-hero-bottom"><span className={`status-pill status-pill-${item.statusType}`}><i/> {item.status}</span><span>{item.reading.toUpperCase()} OKUMA</span></div></div>
    </section>
    <div className="detail-layout wrap">
      <article className="story-article">
        <div className="story-opening"><span className="dropcap">{item.opening.charAt(0)}</span><p>{item.opening.slice(1)}</p></div>
        <div className="article-editorial-note"><span>ARŞİV NOTU</span><p>{item.confidence}. Bu sayfada belgelendirilmiş ayrıntılarla yorumları ayrı tutuyoruz.</p></div>
        <div className="story-toc"><span>BU DOSYADA</span><div>{item.sections.map((section, i) => <a key={section.heading} href={`#section-${i}`}>{String(i+1).padStart(2,'0')} · {section.heading}</a>)}<a href="#timeline">Kronoloji</a><a href="#sources">Kaynaklar</a></div></div>
        {item.sections.map((section, i) => <section className="article-section" id={`section-${i}`} key={section.heading}><div className="article-section-head"><span>0{i+1}</span><h2>{section.heading}</h2></div>{section.paragraphs.map((paragraph, j) => <p key={j}>{paragraph}</p>)}</section>)}
        <section className="article-section evidence-section" id="evidence"><div className="article-section-head"><span>04</span><h2>Dosyanın kanıt tablosu</h2></div><p>Bir anlatının içinde farklı türde bilgiler bulunabilir. Aşağıda bu dosyada hangi ayrıntının neye dayandığını ayırdık.</p><div className="evidence-table">{item.evidence.map(([label, description], i) => <div className="evidence-row" key={i}><span className={`evidence-label evidence-${label.toLocaleLowerCase('tr-TR').replaceAll(' ', '-')}`}>{label}</span><p>{description}</p></div>)}</div></section>
        <section className="article-section timeline-section" id="timeline"><div className="article-section-head"><span>05</span><h2>Olayın kronolojisi</h2></div><div className="timeline-list">{item.timeline.map(([date, text], i) => <div className="timeline-item" key={i}><div className="timeline-node"><i/></div><div><time>{date}</time><p>{text}</p></div></div>)}</div></section>
        <section className="article-section people-section"><div className="article-section-head"><span>06</span><h2>Bu dosyada adı geçenler</h2></div><div className="people-list">{item.people.map((person, i) => <div className="person-row" key={i}><span className="person-number">0{i+1}</span><div><b>{person.name}</b><small>{person.role}</small></div></div>)}</div></section>
        <section className="article-section sources-section" id="sources"><div className="article-section-head"><span>07</span><h2>Kaynakça ve izler</h2></div><p>Bu dosyanın hazırlanırken başvurulan temel kaynakları. Bağlantılar yeni sekmede açılır; iddiaları kaynağından kontrol edebilirsin.</p><SourceList sources={item.sources}/><div className="source-disclaimer">Editoryal not: Kaynakların niteliği ve kapsamı her dosyada aynı değildir. Birincil kayıt, resmî açıklama, akademik çalışma ve haber dosyası birbirinin yerine geçmez.</div></section>
        <div className="article-end-card"><span>✳</span><div><b>Bu dosyayı arşivine ekle</b><p>Daha sonra yeniden okumak veya benzer vakalarla karşılaştırmak için kaydet.</p></div><button className={saved ? 'saved-action active' : 'saved-action'} onClick={toggle}>{saved ? '★ Kaydedildi' : '☆ Dosyayı kaydet'}</button></div>
      </article>
      <aside className="detail-sidebar">
        <div className="sidebar-sticky">
          <LocationPanel item={item}/>
          <div className="quick-detail-card"><span className="eyebrow">DOSYA KÜNYESİ</span><div><small>TARİH</small><b>{item.date}</b></div><div><small>ÜLKE / BÖLGE</small><b>{item.country} · {item.region}</b></div><div><small>KONUMLANDIRMA</small><b>{item.place}</b></div><div><small>DEĞERLENDİRME</small><b>{item.confidence}</b></div><button onClick={toggle} className={saved ? 'sidebar-save saved' : 'sidebar-save'}>{saved ? '★ Arşivimde' : '☆ Arşivime kaydet'}</button></div>
          <Accordion title="Tanıklar ve kişiler" subtitle={`${item.people.length} kişi / grup`}><div className="sidebar-people">{item.people.map((person, i) => <div key={i}><b>{person.name}</b><small>{person.role}</small></div>)}</div></Accordion>
          <Accordion title="Kısa zaman çizelgesi" subtitle={`${item.timeline.length} kayıt`}><div className="sidebar-timeline">{item.timeline.map(([date, text], i) => <div key={i}><time>{date}</time><p>{text}</p></div>)}</div></Accordion>
        </div>
      </aside>
    </div>
    <section className="related-section wrap"><div className="related-heading"><span className="eyebrow">DOSYAYI KAPATMADAN</span><h2>Buradan sonra <em>nereye bakalım?</em></h2></div><div className="case-grid related-grid">{related.map((entry, i) => <div key={entry.id} className="related-card"><Link to={`/dosya/${entry.id}`}><img src={entry.image} alt={entry.imageLabel}/><small>{entry.country} · {entry.year}</small><b>{entry.shortTitle}</b><span>Dosyayı aç ↗</span></Link></div>)}</div></section>
  </>;
}
