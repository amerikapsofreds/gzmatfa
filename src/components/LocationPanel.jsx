import { useState } from 'react';
export default function LocationPanel({ item, compact = false }) {
  const [expanded, setExpanded] = useState(!compact);
  const { lat, lon } = item.coords;
  const bbox = `${lon - 0.08}%2C${lat - 0.05}%2C${lon + 0.08}%2C${lat + 0.05}`;
  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lon}`;
  const mapLink = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=11/${lat}/${lon}`;
  return <section className={`location-panel ${compact ? 'location-panel-compact' : ''}`}>
    <button className="location-panel-head" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded}>
      <span className="location-pin">⌖</span><span><small>OLAYIN GEÇTİĞİ YER</small><b>{item.country} · {item.region}</b></span><span className={`chevron ${expanded ? 'chevron-open' : ''}`}>⌄</span>
    </button>
    <div className={`location-panel-content ${expanded ? 'is-open' : ''}`}>
      <div>
        <p>{item.locationNote}</p>
        <div className="map-frame"><iframe title={`${item.shortTitle} konum haritası`} src={mapUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
        <div className="location-coordinates"><span>{lat.toFixed(4)}° {lat >= 0 ? 'K' : 'G'} / {Math.abs(lon).toFixed(4)}° {lon >= 0 ? 'D' : 'B'}</span><a href={mapLink} target="_blank" rel="noreferrer">Haritada aç ↗</a></div>
      </div>
    </div>
  </section>;
}
