import { Link } from 'react-router-dom';
import { collections, findCase } from '../data/cases';
export default function Collections() {
  return <div className="page-wrap wrap"><div className="page-intro"><div><span className="eyebrow">OKUMA ROTASI / TEMATİK DOSYALAR</span><h1>Bir izden<br/>diğerine.</h1><p>Birbiriyle aynı olmayan ama aynı duyguda buluşan olayları temalarına göre bir araya getirdik. Bir koleksiyona gir, dosyaları kendi sıranla oku.</p></div><div className="intro-stamp"><b>04</b><span>ÖZEL<br/>SEÇKİ</span></div></div>
    <div className="collections-page-list">{collections.map((collection, i) => <section id={collection.id} className={`collection-detail collection-detail-${collection.accent}`} key={collection.id}><div className="collection-detail-head"><span>KOLEKSİYON 0{i+1} / {collection.ids.length} DOSYA</span><h2>{collection.title}</h2><p>{collection.intro}</p></div><div className="collection-item-row">{collection.ids.map((id, j) => { const item = findCase(id); return item && <Link to={`/dosya/${item.id}`} key={id} className="collection-mini"><span className="collection-mini-num">{String(j+1).padStart(2,'0')}</span><img src={item.image} alt={item.imageLabel}/><span className="collection-mini-info"><small>{item.country} · {item.year}</small><b>{item.shortTitle}</b><i>Dosyayı oku ↗</i></span></Link>; })}</div></section>)}</div>
  </div>;
}
