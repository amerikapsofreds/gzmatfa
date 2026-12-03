import { Link } from 'react-router-dom';
import { useState } from 'react';
import { isSaved, toggleSaved } from '../utils';

export default function CaseCard({ item, index = 0, featured = false }) {
  const [saved, setSaved] = useState(() => isSaved(item.id));
  const onSave = (event) => { event.preventDefault(); event.stopPropagation(); toggleSaved(item.id); setSaved((v) => !v); };
  return <article className={`case-card ${featured ? 'case-card-featured' : ''}`} style={{'--delay': `${Math.min(index * 65, 360)}ms`}}>
    <Link to={`/dosya/${item.id}`} className="case-card-link">
      <div className="case-card-image"><img src={item.image} alt={item.imageLabel || item.shortTitle} loading="lazy"/><span className="image-index">DOSYA {item.number}</span><span className="image-arrow">↗</span></div>
      <div className="case-card-body">
        <div className="case-meta"><span>{item.country}</span><i></i><span>{item.year}</span></div>
        <h3>{item.shortTitle}</h3>
        <p>{item.dek}</p>
        <div className="case-card-bottom"><span className={`status-dot status-${item.statusType}`}>{item.category}</span><span className="read-time">{item.reading} OKUMA</span></div>
      </div>
    </Link>
    <button className={`bookmark-button ${saved ? 'is-saved' : ''}`} onClick={onSave} aria-label={saved ? 'Kaydedilenlerden çıkar' : 'Dosyayı kaydet'}>{saved ? '★' : '☆'}</button>
  </article>;
}
