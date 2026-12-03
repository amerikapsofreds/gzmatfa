import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { cases } from '../data/cases';
export default function Places() {
  const [selected, setSelected] = useState('Hepsi');
  const countries = useMemo(() => ['Hepsi', ...new Set(cases.map((item) => item.country))], []);
  const filtered = cases.filter((item) => selected === 'Hepsi' || item.country === selected);
  const groups = Object.entries(filtered.reduce((acc, item) => { (acc[item.country] ||= []).push(item); return acc; }, {}));
  return <div className="page-wrap wrap"><div className="page-intro"><div><span className="eyebrow">COĞRAFİ İNDEKS / DÜNYA</span><h1>Olayın izi<br/><em>nerede?</em></h1><p>Gizemler tek bir ülkeye ait değil. Küçük kasabalardan dağ geçitlerine, kıyı kentlerinden eski yerleşimlere uzanan konum indeksini dolaş.</p></div><div className="intro-stamp"><b>12</b><span>ÜLKE /<br/>BÖLGE</span></div></div>
    <div className="world-index-banner"><div className="world-map-graphic"><div className="map-grid-lines"/><span className="map-pulse pulse-1"/><span className="map-pulse pulse-2"/><span className="map-pulse pulse-3"/><span className="map-pulse pulse-4"/><span className="map-pulse pulse-5"/><b>ATLAS / 01</b></div><div><span className="eyebrow">KONUM ARŞİVİ</span><h2>Her dosyanın<br/><em>bir koordinatı var.</em></h2><p>Haritadaki noktalar yaklaşık olay alanlarını gösterir. Özel mülk, hassas bölge veya erişimi sınırlı yerler için ziyaret önerisi değildir.</p></div></div>
    <div className="country-filter"><span>ÜLKEYE GÖRE FİLTRELE</span><select value={selected} onChange={(e) => setSelected(e.target.value)}>{countries.map((country) => <option key={country}>{country}</option>)}</select><b>{filtered.length} DOSYA</b></div>
    <div className="place-groups">{groups.map(([country, items]) => <section className="place-group" key={country}><div className="place-group-title"><h2>{country}</h2><span>{items.length} DOSYA / {new Set(items.map((x) => x.region)).size} BÖLGE</span></div><div className="place-group-grid">{items.map((item) => <Link to={`/dosya/${item.id}`} className="place-entry" key={item.id}><div className="place-entry-image"><img src={item.image} alt={item.imageLabel}/><span>⌖</span></div><div><small>{item.region}</small><b>{item.shortTitle}</b><p>{item.place}</p><span>Dosyaya git ↗</span></div></Link>)}</div></section>)}</div>
  </div>;
}
