# Gizem Atlası — Dünya Olay Arşivi

Dünyanın farklı yerlerinden tarihî gizemler, kayboluşlar, paranormal iddialar, sıra dışı gözlemler ve bilimsel açıdan ilginç vakalar için hazırlanmış çok sayfalı React/Vite projesi.

## Çalıştırma

1. Bu klasörü VS Code ile aç.
2. Terminali aç ve çalıştır:

```bash
npm install
npm run dev
```

3. Terminalde gösterilen yerel adresi tarayıcıda aç.

## Üretim derlemesi

```bash
npm run build
npm run preview
```

Derleme çıktısı `dist/` klasörüne yazılır.

## Vercel'e yayınlama

- Repository kök dizini: `./`
- Framework: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

`vercel.json`, React Router sayfalarının doğrudan URL ile açılabilmesi için tüm istekleri `index.html` dosyasına yönlendirir.

## Sayfa yapısı

- `/` — Ana sayfa
- `/kesfet` — Arama, ülke ve kategori filtreleri
- `/dosya/:id` — Her olay için ayrı dosya sayfası
- `/koleksiyonlar` — Tematik hikâye koleksiyonları
- `/konumlar` — Ülke ve konum indeksi
- `/kaydedilenler` — Tarayıcıda saklanan kişisel dosyalar
- `/hakkinda` — Projenin ve editoryal yaklaşımın hikâyesi

## İçerik yaklaşımı

Arşivde tarihî olarak belgelenmiş olaylar, tanık anlatıları, folklor ve bilimsel olarak araştırılan fenomenler birlikte yer alır; ancak aynı kanıt seviyesinde sunulmaz. Her dosyada durum/kanıt notu ve kaynak bağlantıları bulunur. Harita işaretleri, bazı vakalarda yaklaşık bölgeyi gösterir; özel mülk veya hassas konumlar ziyaret önerisi değildir.

## Önemli teknik notlar

- Fotoğraflar internet üzerinden yüklenir. Bazıları atmosfer/temsilî görseldir; kaynak fotoğraf olmayan görseller olayın kanıtı olarak kullanılmamalıdır.
- Harita katmanı OpenStreetMap iframe'i kullanır.
- Kaydedilen dosyalar `localStorage` içinde tutulur; hesaplar arası senkronizasyon yoktur.
- Bu sürüm statik içerik arşividir; yönetim paneli veya kullanıcıların olay gönderdiği arka uç sistemi içermez.
