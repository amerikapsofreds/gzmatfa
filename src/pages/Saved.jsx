import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { cases } from '../data/cases';
import { getSaved } from '../utils';
import CaseCard from '../components/CaseCard';
export default function Saved() {
  const [saved, setSaved] = useState(getSaved());
  useEffect(() => { const onFocus = () => setSaved(getSaved()); window.addEventListener('focus', onFocus); return () => window.removeEventListener('focus', onFocus); }, []);
  const items = cases.filter((item) => saved.includes(item.id));
  return <div className="page-wrap wrap"><div className="page-intro"><div><span className="eyebrow">KİŞİSEL RAFIN</span><h1>Sonra okumak<br/><em>için ayırdıkların.</em></h1><p>Kaydettiğin dosyalar bu tarayıcıda saklanır. Başka bir cihazda görünmeleri için ayrıca hesap sistemi gerekir.</p></div><div className="intro-stamp"><b>{String(items.length).padStart(2,'0')}</b><span>KAYITLI<br/>DOSYA</span></div></div>{items.length ? <div className="case-grid explore-grid">{items.map((item, i) => <CaseCard item={item} index={i} key={item.id}/>)}</div> : <div className="empty-state"><span>☆</span><h2>Henüz bir dosya ayırmadın.</h2><p>İlginç bulduğun dosyalardaki yıldız simgesine dokun. Sonra burada tekrar bulabilirsin.</p><Link to="/kesfet" className="button button-primary">Dosyalara göz at ↗</Link></div>}</div>;
}
