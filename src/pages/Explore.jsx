import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { cases, categories } from '../data/cases';
import CaseCard from '../components/CaseCard';

export default function Explore() {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');
  const [active, setActive] = useState(params.get('category') || 'Hepsi');
  const [country, setCountry] = useState('Tüm bölgeler');
  const [sort, setSort] = useState('newest');
  const countries = useMemo(() => ['Tüm bölgeler', ...new Set(cases.map((item) => item.country))], []);
  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('tr-TR');
    return cases.filter((item) => {
      const categoryMatch = active === 'Hepsi' || item.category === active;
      const countryMatch = country === 'Tüm bölgeler' || item.country === country;
      const haystack = `${item.title} ${item.country} ${item.region} ${item.dek} ${item.tags.join(' ')}`.toLocaleLowerCase('tr-TR');
      return categoryMatch && countryMatch && (!q || haystack.includes(q));
    }).sort((a,b) => sort === 'oldest' ? Number(a.number) - Number(b.number) : sort === 'az' ? a.title.localeCompare(b.title, 'tr') : Number(b.number) - Number(a.number));
  }, [query, active, country, sort]);
  const chooseCategory = (cat) => { setActive(cat); setParams((old) => { const next = new URLSearchParams(old); if (cat === 'Hepsi') next.delete('category'); else next.set('category', cat); return next; }); };
  return <div className="page-wrap wrap">
    <div className="page-intro"><div><span className="eyebrow">DOSYA ODASI / 001—018</span><h1>Arşivin tamamı.</h1><p>Bir kelime yaz, bir kategori seç veya ülke ülke dolaş. Her dosyada konum, kronoloji, kişi ve kaynak bilgisi seni bekliyor.</p></div><div className="intro-stamp"><b>G.A.</b><span>İNCELEME<br/>ARŞİVİ</span></div></div>
    <div className="explore-toolbar"><label className="large-search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Olay, kişi, ülke veya yer ara…"/><kbd>⌕</kbd></label><label className="select-wrap"><span>ÜLKE</span><select value={country} onChange={(e) => setCountry(e.target.value)}>{countries.map((item) => <option key={item}>{item}</option>)}</select></label><label className="select-wrap"><span>SIRALA</span><select value={sort} onChange={(e) => setSort(e.target.value)}><option value="newest">Arşiv numarası</option><option value="oldest">Önce eski dosyalar</option><option value="az">A–Z</option></select></label></div>
    <div className="filter-row">{categories.map((cat) => <button key={cat} onClick={() => chooseCategory(cat)} className={`filter-chip ${active === cat ? 'active' : ''}`}>{cat}</button>)}</div>
    <div className="results-heading"><span><b>{filtered.length}</b> DOSYA BULUNDU</span><span>SEÇİLİ KATEGORİ: {active.toLocaleUpperCase('tr-TR')}</span></div>
    {filtered.length ? <div className="case-grid explore-grid">{filtered.map((item, i) => <CaseCard key={item.id} item={item} index={i}/>)}</div> : <div className="empty-state"><span>⌕</span><h2>Bu aramada iz bulamadık.</h2><p>Başka bir kelime, ülke veya kategori deneyebilirsin.</p><button className="button button-outline" onClick={() => {setQuery('');setCountry('Tüm bölgeler');chooseCategory('Hepsi');}}>Filtreleri temizle</button></div>}
    <div className="archive-end-note"><span>✳</span><p>Bu arşiv yaşayan bir çalışma. Yeni dosyalar araştırıldıkça eklenecek; mevcut dosyalar da yeni kaynaklarla güncellenecek.</p></div>
  </div>;
}
