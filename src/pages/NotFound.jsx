import { Link } from 'react-router-dom';
export default function NotFound() { return <div className="wrap not-found"><span className="eyebrow">404 / KAYIT DIŞI</span><h1>Burada iz yok.</h1><p>Aradığın sayfa arşivde bulunamadı.</p><Link to="/" className="button button-primary">Ana sayfaya dön ↗</Link></div>; }
