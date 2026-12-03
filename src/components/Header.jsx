import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import FlagMark from './FlagMark';

export default function Header() {
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const submit = (event) => {
    event.preventDefault();
    navigate(`/kesfet?q=${encodeURIComponent(query)}`);
    setMenuOpen(false);
  };
  const nav = <>
    <NavLink to="/kesfet" onClick={() => setMenuOpen(false)}>Dosyalar</NavLink>
    <NavLink to="/koleksiyonlar" onClick={() => setMenuOpen(false)}>Koleksiyonlar</NavLink>
    <NavLink to="/konumlar" onClick={() => setMenuOpen(false)}>Haritada</NavLink>
    <NavLink to="/hakkinda" onClick={() => setMenuOpen(false)}>Arşiv hakkında</NavLink>
  </>;
  return <header className="site-header">
    <div className="header-inner wrap">
      <Link to="/" className="brand" aria-label="Gizem Atlası ana sayfa"><FlagMark /><span><b>GİZEM ATLASI</b><small>DÜNYA OLAY ARŞİVİ</small></span></Link>
      <nav className={`main-nav ${menuOpen ? 'main-nav-open' : ''}`}>{nav}</nav>
      <div className="header-actions">
        <form className="header-search" onSubmit={submit}><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Bir dosya ara…" aria-label="Dosya ara" /></form>
        <Link className="saved-link" to="/kaydedilenler" title="Kaydedilen dosyalar"><span>▣</span></Link>
        <button className="mobile-menu" onClick={() => setMenuOpen((v) => !v)} aria-label="Menüyü aç veya kapat"><span></span><span></span></button>
      </div>
    </div>
  </header>;
}
