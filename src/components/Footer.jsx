import { Link } from 'react-router-dom';
import FlagMark from './FlagMark';
export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap footer-top">
      <div className="footer-brand"><Link to="/" className="brand"><FlagMark /><span><b>GİZEM ATLASI</b><small>DÜNYA OLAY ARŞİVİ</small></span></Link><p>Dünyanın dört bir yanından tuhaf olaylar, tarihî dosyalar ve anlatıların izini sürüyoruz. Merakla, ama kanıtı unutmadan.</p></div>
      <div className="footer-col"><b>ARŞİV</b><Link to="/kesfet">Tüm dosyalar</Link><Link to="/koleksiyonlar">Koleksiyonlar</Link><Link to="/konumlar">Olay haritası</Link></div>
      <div className="footer-col"><b>PROJE</b><Link to="/hakkinda">Hakkımızda</Link><Link to="/kaydedilenler">Kaydettiklerim</Link><a href="https://www.nationalarchives.gov.uk/" target="_blank" rel="noreferrer">Arşiv kaynakları ↗</a></div>
    </div>
    <div className="wrap footer-bottom"><span>© 2026 GİZEM ATLASI · MADE BY REALEXANTOS</span><span>MERAK ET. SORGULA. KAYNAĞINA BAK.</span></div>
  </footer>;
}
