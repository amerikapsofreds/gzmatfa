const u = (id, width = 1600) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

export const categories = [
  'Hepsi', 'Kayboluşlar', 'Paranormal', 'Gökyüzü ve UFO', 'Çözülememiş Dosyalar', 'Tarihî Gizemler', 'Efsaneler', 'Bilimsel Gizemler'
];

export const cases = [
  {
    id: 'flannan-isles', number: '001', title: 'Flannan Adaları: Deniz Fenerinde Üç Kişilik Sessizlik', shortTitle: 'Flannan Adaları', country: 'İskoçya', region: 'Outer Hebrides · Eilean Mòr', place: 'Flannan Adaları Deniz Feneri, Eilean Mòr, Outer Hebrides, İskoçya', category: 'Kayboluşlar', tags: ['deniz', 'kayboluş', 'tarihî kayıt'], year: '1900', date: '15 Aralık 1900', status: 'Kayıp kişiler bulunamadı', statusType: 'open', confidence: 'Olay belgeli · Sebep için güçlü doğal açıklama',
    coords: { lat: 58.287, lon: -7.579 }, image: u('photo-1500375592092-40eb2168fd21'), imageLabel: 'Kuzey Atlantik kıyısını temsil eden atmosfer fotoğrafı', reading: '8 dk',
    dek: 'İskoçya’nın batısında, dalgaların ve rüzgârın dışında neredeyse hiçbir şeyin olmadığı küçük bir adada üç deniz feneri görevlisi ortadan kayboldu. Geride çalışan bir fener, yarım kalmış kayıtlar ve denizin yuttuğu bir ihtimal kaldı.',
    opening: 'Eilean Mòr’a yaklaşırken insanın aklına ilk gelen şey yalnızlık olmalı. Ağaç yok, yerleşim yok; yalnızca kayalık kıyı, sert rüzgâr ve açık deniz. 1900 yılının aralık ayında burada görev yapan üç adamın işi basitti ama hafife alınacak gibi değildi: ışığı yakmak ve denizcilerin yolunu kaybetmesini önlemek. Sonra bir gün, ışık söndü. Üç adamdan da haber alınamadı.',
    sections: [
      { heading: 'Işığın sönük kaldığı gece', paragraphs: [
        'James Ducat, Thomas Marshall ve geçici görevli Donald McArthur, Eilean Mòr’daki deniz fenerinde nöbetteydi. 15 Aralık 1900 gecesi bölgeden geçen bir gemi ışığın yanmadığını fark etti. Haber, gerekli birimlere hemen ulaşmadı. Takvimler 26 Aralık’ı gösterdiğinde Hesperus adlı ikmal gemisi adaya yanaştı ve görevlileri bulamadı.',
        'Fenerin kapısı açıldığında içeride bir felaket yaşandığını gösteren açık bir iz yoktu. Lamba temizlenmiş, mekanizma hazırlanmış, mutfak toparlanmıştı. Görevlilerden ikisinin denizde giydikleri kıyafetlerin eksik olması, dışarı çıktıklarını düşündürüyordu. Üçüncü adamın günlük paltosunun içeride kalmış olması ise ayrıntılara daha da fazla anlam yüklenmesine neden oldu.'
      ]},
      { heading: 'Kayıtlarda kalan son izler', paragraphs: [
        'Deniz fenerinin defterindeki son yazılı kayıt 13 Aralık tarihliydi. 14 ve 15 Aralık’a ait bazı hava ölçümleri ise deftere aktarılmak üzere bir arduvaz üzerine not edilmişti. Bu ayrıntı, istasyonda işlerin 15 Aralık sabahına kadar olağan biçimde sürdüğünü düşündürüyor.',
        'Adanın batı iniş noktasında korkutucu ölçüde ağır hava hasarı vardı. Demir korkuluklar yerinden çıkmış, ekipmanlar kaybolmuş, büyük bir taş parçası yerinden oynamıştı. Sorumlu müfettiş Robert Muirhead, üç adamın kötü hava sırasında iniş noktasındaki malzemeleri güvene almaya çalışırken dev bir dalgayla denize sürüklenmiş olabileceğini değerlendirdi.'
      ]},
      { heading: 'Peki gerçekten doğaüstü bir şey mi oldu?', paragraphs: [
        'Bu dosyanın ürpertici tarafı, hayalet ya da gizli bir yaratığa ihtiyaç duymaması. Üç insan, görev yaptıkları adada bir anda yok oldu ve geride kesin bir son bırakmadı. Sonradan dolaşıma giren “fener günlüğünde delilik ve dua kayıtları” gibi dramatik metinlerin bir kısmı güvenilir resmî kayıtlara dayanmıyor.',
        'Bugün en güçlü açıklama, sert deniz koşullarında yaşanan bir kazadır. Fakat kimsenin cesedinin bulunmaması, tam olarak hangi sırayla ne yaşandığının hiçbir zaman kesinleştirilememesi, Flannan dosyasını hâlâ akılda tutuyor.'
      ]}
    ],
    people: [
      { name: 'James Ducat', role: 'Baş fener görevlisi' }, { name: 'Thomas Marshall', role: 'İkinci yardımcı görevli' }, { name: 'Donald McArthur', role: 'Geçici görevli' }, { name: 'Joseph Moore', role: '26 Aralık’ta adaya çıkan görevli' }
    ],
    timeline: [ ['7 Aralık 1899', 'Flannan Adaları Deniz Feneri hizmete girdi.'], ['15 Aralık 1900', 'Yakındaki bir gemi fenerin ışığının yanmadığını fark etti.'], ['26 Aralık 1900', 'Hesperus adaya ulaştı; üç görevli bulunamadı.'], ['8 Ocak 1901', 'Müfettiş Robert Muirhead olası kazaya ilişkin raporunu sundu.'] ],
    evidence: [ ['Belgeli', 'Üç görevlinin kimliği, görev yeri ve kayboluşu resmî kayıtlarda yer alıyor.'], ['Belgeli', 'Batı iniş noktasında ağır fırtına hasarı tespit edildi.'], ['Belirsiz', 'Üç görevlinin son dakikalarını gösteren doğrudan bir tanık veya görüntü yok.'], ['Güçlü olasılık', 'Denize sürüklenme, dönemin soruşturmasında en olası açıklama olarak değerlendirildi.'] ],
    locationNote: 'Eilean Mòr, İskoçya’nın Outer Hebrides takımadalarının açıklarında, yerleşimsiz ve kayalık bir ada. Deniz feneri adanın yüksek noktasında bulunuyor. Burası gündelik bir gezi noktası değil; tekne erişimi hava ve deniz koşullarına bağlı.',
    sources: [ ['Northern Lighthouse Board — Flannan Isles', 'Resmî fener kurumu; olayın tarihçesi ve Muirhead raporundan aktarımlar.', 'https://www.nlb.org.uk/history/flannan-isles/'], ['National Records of Scotland — The Flannan Islands Lighthouse', 'Arşiv kayıtlarının kapsamı, son kayıtlar ve soruşturmanın özeti.', 'https://www.nrscotland.gov.uk/learning-and-events/for-the-safety-of-all-scotlands-lighthouses/the-flannan-islands-lighthouse-a-disappearance/'] ]
  },
  {
    id: 'isdal-woman', number: '002', title: 'Isdal Kadını: Bergen Dağlarında İsimsiz Bir Hayat', shortTitle: 'Isdal Kadını', country: 'Norveç', region: 'Vestland · Bergen', place: 'Isdalen Vadisi, Ulriken çevresi, Bergen, Norveç', category: 'Çözülememiş Dosyalar', tags: ['kimlik', 'gizemli ölüm', 'şifreli notlar'], year: '1970', date: '29 Kasım 1970', status: 'Kimliği kamuya açıklıkla doğrulanmadı', statusType: 'open', confidence: 'Ölüm ve soruşturma belgeli · Kimlik belirsiz',
    coords: { lat: 60.378, lon: 5.397 }, image: 'https://gfx.nrk.no/zd90pa9pgHr4zQskLISJKghRFzs1pwZfLKFHHVV7pI2Q', imageLabel: 'NRK arşivinden Isdalen vadisi fotoğrafı', reading: '9 dk',
    dek: 'Bergen yakınlarındaki Isdalen’de bulunan bir kadının giysilerindeki etiketler sökülmüştü. İstasyondaki valizleri, sahte isimleri ve not defterindeki kodlar ise soruşturmayı sıradan bir kimlik tespitinden çok daha karmaşık bir hâle getirdi.',
    opening: 'Norveç’in Bergen kentinde, Ulriken dağının çevresindeki vadiye yerel halk “Isdalen”, yani Buz Vadisi der. 29 Kasım 1970’te burada yürüyüş yapan kişiler bir kadın cesedi buldu. Olay yerine gelen ekiplerin karşısındaki en tuhaf ayrıntı, kadının kimliğini belirleyecek izlerin neredeyse sistemli biçimde ortadan kaldırılmış olmasıydı.',
    sections: [
      { heading: 'Bir kadının ardından kalan valizler', paragraphs: [
        'Kadının üzerinde bulunan giysilerin etiketleri kesilmiş, bazı eşyalarındaki işaretler kazınmıştı. Soruşturma sırasında Bergen tren istasyonunda ona bağlanan iki valiz bulundu. Valizlerden kıyafetler, peruklar, gözlükler, para birimleri ve seyahat izleri çıktı. Bunlar, kadının Norveç dışına da uzanan hareketli bir hayat sürdüğünü düşündürüyordu.',
        'Polis, farklı otel kayıtlarında kullanılan en az sekiz sahte isim tespit etti. Tanıklar kadını Avrupa’nın çeşitli kentlerinde gördüklerini anlattı. Bazıları İngilizcesinin zayıf olduğunu, bazıları ise Almanca veya Flamancaya benzeyen diller konuştuğunu hatırlıyordu. Ancak hiçbir isim gerçek kimliğine kesin biçimde bağlanamadı.'
      ]},
      { heading: 'Kod mu, seyahat günlüğü mü?', paragraphs: [
        'Eşyalarından çıkan küçük notlardaki harf ve sayı dizileri uzun süre casusluk şüphesini besledi. Bugün bunların bir bölümünün tarih ve seyahat noktalarını kaydetmek için kullanılmış olabileceği düşünülüyor. Bu, kadının bir istihbarat ajanı olduğunu kanıtlamıyor; yalnızca kimliğini gizlemeye çalıştığı izlenimini güçlendiriyor.',
        'Adli incelemede kadının yangın sırasında nefes aldığına işaret eden bulgular kaydedildi. Kanında karbonmonoksit ve sakinleştirici türü bir madde bulunması, ölümün nasıl gerçekleştiğine ilişkin önemli ipuçları sağladı. Ancak bu veriler, kadının kim olduğunu veya neden orada bulunduğunu tek başına açıklamıyor.'
      ]},
      { heading: 'Bugün bildiklerimiz ve bilmediklerimiz', paragraphs: [
        'NRK’nin 2016’da yayımladığı araştırma, yıllardır kapalı duran dosyaya yeniden ilgi çekti. Gazeteciler tanıklarla, arşivlerle ve adli uzmanlarla çalışarak kadının son seyahatlerini yeniden kurmaya çalıştı. BBC de 2017’de soruşturmanın yeniden ele alınışını haberleştirdi.',
        'Bu dosya paranormal bir olay değil; gerçek bir insanın kimliğinin belirsiz kalmasıyla ilgili tarihî bir soruşturma. En rahatsız edici tarafı da tam burada: geride onlarca iz var, ama bu izleri tek bir isme bağlayacak kesin bir sonuç yok.'
      ]}
    ],
    people: [ { name: 'Kimliği bilinmeyen kadın', role: 'Dosyanın merkezindeki kişi' }, { name: 'Bergen polisi', role: '1970 soruşturmasını yürüttü' }, { name: 'NRK araştırma ekibi', role: '2016’da dosyayı yeniden inceledi' } ],
    timeline: [ ['29 Kasım 1970', 'Kadının bedeni Isdalen Vadisi’nde bulundu.'], ['Aralık 1970', 'Bergen tren istasyonundaki iki valiz kadına bağlandı.'], ['1970’ler', 'Otel kayıtları ve sahte isimler üzerinde soruşturma yürütüldü.'], ['14 Aralık 2016', 'NRK, dosyaya ilişkin kapsamlı araştırmasını yayımladı.'], ['13 Mayıs 2017', 'BBC, Isdal Kadını dosyasını uluslararası ölçekte yeniden gündeme taşıdı.'] ],
    evidence: [ ['Belgeli', 'Bedenin bulunduğu yer, valizler ve soruşturma kayıtları.'], ['Belgeli', 'Giysilerdeki etiketlerin kaldırılmış olması ve farklı isimler kullanılması.'], ['Belgeli', 'Notlardaki kodların bir seyahat çizelgesi gibi okunabilmesi.'], ['Açık soru', 'Kadının gerçek kimliği, amacı ve ölümünün tüm koşulları.'] ],
    locationNote: 'Isdalen, Bergen şehir merkezinin doğusunda, Ulriken çevresindeki kayalık ve ormanlık vadidir. Olayın bulunduğu nokta kamusal bir şehir rotası gibi düşünülmemeli; bölgeyi ziyaret edecekler işaretli yürüyüş yollarına bağlı kalmalı.',
    sources: [ ['NRK — The Isdalen Mystery', 'Norveç kamu yayıncısının özgün araştırması, fotoğraflar ve soruşturma ayrıntıları.', 'https://www.nrk.no/dokumentar/xl/the-isdalen-mystery-1.13249066'], ['BBC News — Isdal Woman', 'Tanıklar, sahte kimlikler ve 2017’de yeniden açılan araştırma üzerine haber.', 'https://www.bbc.com/news/world-europe-39369429'] ]
  },
  {
    id: 'dyatlov-pass', number: '003', title: 'Dyatlov Geçidi: Ural Dağları’nda Yarım Kalan Sefer', shortTitle: 'Dyatlov Geçidi', country: 'Rusya', region: 'Kuzey Ural · Sverdlovsk Oblastı', place: 'Kholat Syakhl yamacı, Kuzey Ural Dağları, Rusya', category: 'Kayboluşlar', tags: ['dağ', 'ekspedisyon', 'bilimsel tartışma'], year: '1959', date: '1–2 Şubat 1959', status: 'Resmî açıklama: çığ olasılığı', statusType: 'mixed', confidence: 'Ölümler belgeli · Olayın tüm ayrıntıları tartışmalı',
    coords: { lat: 61.758, lon: 59.455 }, image: u('photo-1464822759023-fed622ff2c3b'), imageLabel: 'Kuzey Ural dağlarını temsil eden kış manzarası', reading: '10 dk',
    dek: 'Dokuz deneyimli yürüyüşçü, gecenin ortasında çadırlarını içeriden keserek dondurucu havaya çıktı. Arama ekipleri onları dağın farklı noktalarında buldu. Yıllar boyunca olay uzaylılardan gizli deneylere kadar sayısız teoriye konu oldu.',
    opening: '1959 kışında Igor Dyatlov’un liderliğindeki grup, Kuzey Ural Dağları’nda zorlu bir kayak yürüyüşüne çıktı. Hepsi deneyimliydi; soğuğu, yükseği ve uzun mesafeyi biliyorlardı. Fakat 1 Şubat gecesi, Kholat Syakhl yamacındaki çadırlarında ne yaşandıysa, grup alışılmış güvenlik kurallarını hiçe sayarak gece karanlığında dışarı çıktı.',
    sections: [
      { heading: 'Çadırdan ormana doğru', paragraphs: [
        'Arama ekipleri günler sonra çadırı bulduğunda kumaşın bazı bölümlerinin içeriden kesildiği görüldü. Ayak izleri, grubun bir bölümünün aşağıdaki orman çizgisine doğru yürüdüğünü düşündürüyordu. Bazı kişiler yeterli kış giysisi ve ayakkabısı olmadan hareket etmişti. Hava sıcaklığı eksi 25 derecenin altına düşebiliyordu.',
        'Dokuz kişinin tamamı hayatını kaybetti. Cesetler aynı yerde değildi: bazıları orman yakınında, bazıları daha ilerideki kar birikintilerinde bulundu. Bazılarında ciddi göğüs veya kafa yaralanmaları vardı. Bu farklılıklar, olayın ilk anlatımlarını daha da karmaşıklaştırdı.'
      ]},
      { heading: 'Söylentiler ve gerçek araştırma', paragraphs: [
        'Radyoaktif izler, gökyüzünde görüldüğü bildirilen ışıklar ve yaralanmaların niteliği, olayın çevresinde sayısız teori doğurdu. Yeti saldırısından gizli askerî deneye kadar uzanan iddiaların çoğu güvenilir kanıtla doğrulanmış değil.',
        'Rus soruşturması 2019’da çığı en olası neden olarak değerlendirdi. 2021’de Nature’da yayımlanan bilimsel çalışma, küçük bir levha çığının gecikmeli biçimde kopup çadıra çarpmasının fiziksel olarak mümkün olabileceğini modelledi. Çalışma her soruyu kapatmıyor; ancak “doğaüstü açıklama” gerektirmeyen, test edilebilir bir senaryo sunuyor.'
      ]},
      { heading: 'Dosya bugün ne söylüyor?', paragraphs: [
        'Dyatlov dosyasında iki şeyi ayrı tutmak gerekiyor: dokuz kişinin ölümü ve çadırdan ayrılmaları tarihî kayıtlarla sabit; gece tam olarak neyin tetiklediği ise tartışmalı. Çığ modeli, doğal açıklamalar arasında ciddi bir aday. Bu, her ayrıntının kesin biçimde çözüldüğü anlamına gelmiyor.',
        'Bu yüzden bu sayfada olayı “uzaylıların yaptığı” ya da “kesinlikle çığdı” diye kapatmıyoruz. Olayın bilinen izlerini, bilimsel modelin neyi açıkladığını ve geride kalan boşlukları ayrı ayrı gösteriyoruz.'
      ]}
    ],
    people: [ { name: 'Igor Dyatlov', role: 'Sefer lideri' }, { name: 'Zinaida Kolmogorova', role: 'Grup üyesi' }, { name: 'Rustem Slobodin', role: 'Grup üyesi' }, { name: 'Yuri Yudin', role: 'Hastalık nedeniyle daha önce ekipten ayrılan tek kişi' } ],
    timeline: [ ['23 Ocak 1959', 'Grup Sverdlovsk’tan yola çıktı.'], ['1 Şubat 1959', 'Kholat Syakhl yamacında kamp kurulduğu düşünülüyor.'], ['Şubat 1959', 'Grubun geri dönmemesi üzerine arama başlatıldı.'], ['Mayıs 1959', 'Son kayıp ekip üyelerinin bedenlerine ulaşıldı.'], ['2019', 'Rusya soruşturması çığı en olası açıklama olarak duyurdu.'], ['28 Ocak 2021', 'Nature’da çığ mekanizmasını modelleyen bilimsel çalışma yayımlandı.'] ],
    evidence: [ ['Belgeli', 'Dokuz kişinin ölümü, arama kayıtları ve çadırın durumu.'], ['Bilimsel model', 'Levha çığının çadırı etkileyebileceğine ilişkin fiziksel model.'], ['Tartışmalı', 'Gece yaşanan olayların tam sırası ve tetikleyici koşullar.'], ['Kanıtsız iddia', 'Yeti, uzaylı veya gizli askerî saldırı anlatıları.'] ],
    locationNote: 'Kholat Syakhl, Kuzey Ural Dağları’ndaki uzak ve sert kış koşullarına sahip bir dağlık bölgedir. Nokta, kolay erişilen bir turistik alan değildir; kış yürüyüşü deneyimi, izinler ve yerel koşullar önemlidir.',
    sources: [ ['Nature — Mechanisms of slab avalanche release', '2021 tarihli hakemli çalışma; çığ modelinin fiziksel olarak nasıl mümkün olabileceğini inceler.', 'https://www.nature.com/articles/s43247-020-00081-8'], ['Encyclopaedia / resmî soruşturma bağlamı', 'Araştırmanın tarihsel arka planı için ek kaynaklar.', 'https://www.nature.com/articles/s43247-020-00081-8'] ]
  },
  {
    id: 'mary-celeste', number: '004', title: 'Mary Celeste: Mürettebatı Olmayan Gemi', shortTitle: 'Mary Celeste', country: 'Atlantik Okyanusu', region: 'Azorlar ile Portekiz açıkları', place: 'Kuzey Atlantik, Azorlar’ın doğusu ile Cebelitarık’ın kuzeybatısı arasındaki deniz rotası', category: 'Kayboluşlar', tags: ['denizcilik', 'terk edilmiş gemi', '19. yüzyıl'], year: '1872', date: '4 Aralık 1872', status: 'Mürettebatın akıbeti bilinmiyor', statusType: 'open', confidence: 'Gemi ve terk ediliş belgeli · Neden belirsiz',
    coords: { lat: 38.2, lon: -23.7 }, image: u('photo-1500530855697-b586d89ba3ee'), imageLabel: 'Açık denizi temsil eden atmosfer fotoğrafı', reading: '8 dk',
    dek: 'Denizde sürüklenen bir yelkenli bulundu. Gemi hâlâ yüzebilecek durumdaydı, yükü büyük ölçüde yerindeydi. Ama kaptan, ailesi ve mürettebattan dokuz kişi ortada yoktu.',
    opening: '4 Aralık 1872’de Dei Gratia adlı geminin mürettebatı, Atlantik’te tuhaf bir manzara gördü: yelkenleri kısmen açık, rotası düzensiz bir gemi. Yaklaştıklarında adının Mary Celeste olduğunu anladılar. Gemi boştu. Ne kaptan Benjamin Briggs ne eşi Sarah ne de iki yaşındaki kızları Sophia oradaydı. Diğer yedi mürettebat üyesi de kayıptı.',
    sections: [
      { heading: 'New York’tan ayrılan on kişi', paragraphs: [
        'Mary Celeste, 7 Kasım 1872’de New York’tan Cebelitarık üzerinden Akdeniz’e doğru yola çıkmıştı. Geminin kaptanı Benjamin Briggs’ti. Yanında eşi ve küçük kızı da vardı. Gemide ayrıca yedi kişilik mürettebat bulunuyordu. Yük, sanayi kullanımına yönelik denatüre alkol fıçılarıydı.',
        'Gemi bulunduğunda yükün büyük bölümü hâlâ yerindeydi. Gövde su almıştı ama gemi batmak üzere değildi. Bazı kapaklar açıktı, donanım ve yelkenlerde dağınıklık vardı. Filika yoktu; bu da herkesin gemiyi bir şekilde terk ettiğini düşündürdü.'
      ]},
      { heading: 'Neden terk edildi?', paragraphs: [
        'Kaptanın gemiyi neden terk etme kararı aldığına dair kesin bir kayıt yok. Alkol buharı veya sızıntı korkusu, pompa ve su seviyesiyle ilgili bir yanlış değerlendirme, hava koşulları ya da başka bir denizcilik acil durumu farklı araştırmacılar tarafından öne sürüldü.',
        'Ancak bunların hiçbiri mürettebatın sonrasında nereye gittiğini açıklayan kesin kanıta dönüşmedi. Korsan saldırısı, deniz canavarı veya isyan gibi popüler anlatılar ise güvenilir belgelerle desteklenmiyor.'
      ]},
      { heading: 'Bir denizcilik dosyası, bir hayalet gemi efsanesi', paragraphs: [
        'Mary Celeste’nin hikâyesi yıllar içinde edebiyat ve gazetecilikle büyüdü. Bazı anlatılarda gemi kusursuz biçimde terk edilmiş, masa hâlâ sıcak yemekle dolu gibi ayrıntılar eklendi. Tarihî kayıtlar ise daha dağınık ve sıradan bir gemi görüntüsü çiziyor.',
        'Bildiğimiz şey şu: gemi 4 Aralık’ta terk edilmiş bulundu ve içindeki on kişi bir daha görülmedi. Neden terk edildiği ve insanların başına ne geldiği hâlâ kesin değil. İşte gerçek gizem, efsanelerin eklediği süslerden daha sade ve daha güçlü.'
      ]}
    ],
    people: [ { name: 'Benjamin Spooner Briggs', role: 'Kaptan' }, { name: 'Sarah Elizabeth Briggs', role: 'Kaptanın eşi' }, { name: 'Sophia Matilda Briggs', role: 'Kaptanın iki yaşındaki kızı' }, { name: 'Dei Gratia mürettebatı', role: 'Terk edilmiş gemiyi bulan denizciler' } ],
    timeline: [ ['7 Kasım 1872', 'Mary Celeste, New York’tan Akdeniz’e doğru yola çıktı.'], ['25 Kasım–4 Aralık', 'Gemi bu aralıkta, tam zamanı bilinmeyen bir noktada terk edildi.'], ['4 Aralık 1872', 'Dei Gratia gemiyi Azorlar ile Portekiz açıklarında boş buldu.'], ['1873', 'Gibraltar’da kurtarma ve hukuk süreci yürütüldü.'] ],
    evidence: [ ['Belgeli', 'Gemi 4 Aralık 1872’de terk edilmiş olarak bulundu.'], ['Belgeli', 'Gemide on kişi bulunuyordu ve hiçbiri bulunamadı.'], ['Belgeli', 'Yük büyük ölçüde yerindeydi; gemi batmış değildi.'], ['Belirsiz', 'Geminin neden ve tam olarak ne zaman terk edildiği.'] ],
    locationNote: 'Mary Celeste’nin bulunduğu nokta kesin koordinatlarla sabitlenmiş bir kara adresi değil; Azorlar ile Portekiz arasındaki Kuzey Atlantik rotasında yaklaşık bir deniz bölgesi. Harita işareti olayın geniş coğrafi bağlamını gösterir.',
    sources: [ ['Historical Association — The Mary Celeste: the history of a mystery', 'Tarihçi Graham Faiella’nın belge ve efsane ayrımına dayanan incelemesi.', 'https://www.history.org.uk/publications/resource/10590/the-mary-celeste-the-history-of-a-mystery'], ['Peabody Essex Museum — Mary Celeste Research Materials', 'Gemi, sefer ve kayıp mürettebat üzerine arşiv koleksiyonu.', 'https://pem.as.atlas-sys.com/repositories/2/resources/290'] ]
  },
  {
    id: 'mothman', number: '005', title: 'Mothman: Point Pleasant’ın Kırmızı Gözlü Ziyaretçisi', shortTitle: 'Mothman', country: 'ABD', region: 'West Virginia · Point Pleasant', place: 'TNT Area çevresi, Point Pleasant, Mason County, West Virginia, ABD', category: 'Paranormal', tags: ['yaratık anlatısı', 'tanıklar', 'şehir efsanesi'], year: '1966–1967', date: '15 Kasım 1966', status: 'Folklor ve tanık anlatıları', statusType: 'legend', confidence: 'Gazete haberleri belgeli · Yaratık iddiası doğrulanmadı',
    coords: { lat: 38.861, lon: -82.135 }, image: u('photo-1519681393784-d120267933ba'), imageLabel: 'Appalachia gecesini temsil eden atmosfer fotoğrafı', reading: '8 dk',
    dek: 'İki genç çift, terk edilmiş bir askerî tesisin yakınında büyük kanatlı ve kırmızı gözlü bir şekil gördüklerini söyledi. Hikâye kısa sürede küçük bir kasabanın kimliğine dönüştü; yıllar sonra Mothman adıyla dünya çapında tanındı.',
    opening: '15 Kasım 1966 gecesi Point Pleasant yakınlarında dört kişi arabayla ilerliyordu. Roger ve Linda Scarberry ile Steve ve Mary Mallette, eski bir askerî tesisin yakınında insan boyundan büyük, kanatlı bir şekil gördüklerini anlattı. Gözlerinin far ışığında kırmızı parladığını söylediler. Ertesi gün kasabanın gazetesi bu tuhaf karşılaşmayı manşetine taşıdı.',
    sections: [
      { heading: 'TNT bölgesindeki ilk anlatı', paragraphs: [
        'Söz konusu yer, II. Dünya Savaşı sırasında patlayıcı depolama ve üretim faaliyetleriyle ilişkilendirilen eski TNT Area bölgesiydi. Görgü tanıkları, yaratığın arabalarını takip ettiğini ve olağanüstü hızla uçtuğunu ileri sürdü. Haber kısa sürede çevre kasabalara yayıldı; yeni tanıklar benzer şekiller gördüklerini söylemeye başladı.',
        'West Virginia arşivlerinde 1966 tarihli Point Pleasant Register ve çevre gazetelerinden haber başlıkları korunuyor. Bu belgeler, insanların gerçekten böyle ihbarlarda bulunduğunu gösteriyor. Ancak bir gazete haberinin, anlatılan canlının varlığını kanıtlamadığını unutmamak gerekiyor.'
      ]},
      { heading: 'Silver Bridge ve efsanenin büyümesi', paragraphs: [
        '15 Aralık 1967’de Ohio Nehri üzerindeki Silver Bridge çöktü ve 46 kişi hayatını kaybetti. Sonraki yıllarda Mothman anlatısı ile köprü faciası arasında bir kehanet bağlantısı kuruldu. Fakat bu bağlantı, olaylardan sonra gelişen popüler bir yorum; Mothman’ın felaketi önceden haber verdiğini gösteren doğrulanmış bir kanıt bulunmuyor.',
        'Kasaba bugün Mothman heykeli, müzesi ve festivaliyle tanınıyor. Hikâye yerel kültürün parçası hâline geldi; gerçek tanık anlatıları, gazeteler, kitaplar ve turizm birbirine karıştı.'
      ]},
      { heading: 'Peki ne görmüş olabilirler?', paragraphs: [
        'Bazı yorumlar büyük bir kuşun, özellikle de bölgede görülebilen turna türlerinin yanlış tanımlanmış olabileceğini öne sürüyor. Karanlık, araç farları, korku ve birbirinden etkilenen tanık anlatıları da algıyı şekillendirmiş olabilir. Bununla birlikte her tanığın tam olarak ne gördüğünü bugün yeniden kurmak mümkün değil.',
        'Mothman dosyası bu yüzden paranormal bir kanıt dosyasından çok, modern bir Amerikan folklorunun nasıl doğduğunu gösteren ilginç bir örnek.'
      ]}
    ],
    people: [ { name: 'Roger ve Linda Scarberry', role: 'İlk geniş yankı bulan tanıklardan' }, { name: 'Steve ve Mary Mallette', role: 'İlk karşılaşmayı birlikte bildiren tanıklar' }, { name: 'Mary Hyre', role: 'Olayları takip eden gazeteci' }, { name: 'John Keel', role: 'Efsaneyi geniş kitlelere taşıyan yazar ve araştırmacı' } ],
    timeline: [ ['15 Kasım 1966', 'İki genç çift TNT Area yakınında kanatlı bir şekil gördüklerini bildirdi.'], ['16 Kasım 1966', 'Point Pleasant Register haberi yayımlandı.'], ['1966–1967', 'Bölgede farklı Mothman tanıklıkları kayda geçti.'], ['15 Aralık 1967', 'Silver Bridge çöktü; daha sonra olay efsaneyle ilişkilendirildi.'], ['Bugün', 'Point Pleasant’ta Mothman müzesi, heykeli ve festivali bulunuyor.'] ],
    evidence: [ ['Belgeli', 'Dönemin gazetelerinde yayımlanmış tanık haberleri.'], ['Tanıklık', 'Görgü tanıklarının kanatlı ve kırmızı gözlü şekil anlatıları.'], ['Kanıt yok', 'Mothman adlı biyolojik bir varlığın varlığına ilişkin doğrulanmış fiziksel kanıt.'], ['Sonradan kurulan bağ', 'Silver Bridge faciası ile yaratık arasında kehanet ilişkisi.'] ],
    locationNote: 'Point Pleasant, Ohio Nehri kıyısında, West Virginia’nın Mason County bölgesinde küçük bir kent. İlk anlatılar kasabanın kuzeyindeki eski TNT Area çevresinde yoğunlaşıyor.',
    sources: [ ['Smithsonian — An Ode to a Hometown Creature', 'İlk görgü anlatıları, kasabanın kültürü ve efsanenin gelişimi.', 'https://folklife.si.edu/magazine/mothman-point-pleasant-west-virginia'], ['West Virginia Archives — Mothman', 'Eyalet arşivinin konuya ilişkin bibliyografyası ve tarihî gazete kupürleri.', 'https://archive.wvculture.org/history/notewv/mothman.html'] ]
  },
  {
    id: 'marfa-lights', number: '006', title: 'Marfa Işıkları: Teksas Çölünde Ufukta Beliren Parıltılar', shortTitle: 'Marfa Işıkları', country: 'ABD', region: 'Texas · Presidio County', place: 'Marfa ile Paisano Pass arası, Presidio County, Texas, ABD', category: 'Bilimsel Gizemler', tags: ['ışıklar', 'atmosfer', 'gözlem'], year: '1883–günümüz', date: '1883’ten beri anlatılıyor', status: 'Gözlemler var · Açıklama tartışmalı', statusType: 'mixed', confidence: 'Tarihî tanıklıklar belgeli · Her gözlem aynı olmayabilir',
    coords: { lat: 30.308, lon: -103.92 }, image: u('photo-1509316785289-025f5b846b35'), imageLabel: 'Batı Teksas çölünü temsil eden atmosfer fotoğrafı', reading: '6 dk',
    dek: 'Marfa yakınlarında bazı geceler ufukta beliren ışıkların hareket ettiği, ayrıldığı ve tekrar birleştiği anlatılıyor. Yüz yılı aşan gözlemler var; bilimsel açıklamalar arasında atmosferik serap olasılığı öne çıkıyor.',
    opening: 'Batı Teksas’ta, Marfa kasabasının dışında gece çöktüğünde ufuk çizgisine bakanlar bazen küçük ışıklar gördüklerini anlatır. Kimi zaman beyaz, kimi zaman sarı veya turuncu görünen bu noktalar hareket eder, kaybolur, yeniden belirir. İlk kayıtlardan biri 1883’e kadar uzanıyor.',
    sections: [
      { heading: 'Bir kovboyun gördüğü ışık', paragraphs: [
        'Texas State Historical Association’ın aktardığına göre, 1883’te sığır güden Robert Reed Ellison Paisano Pass yakınlarında titrek bir ışık gördü. Önce kamp ateşi sandı; ancak yaklaştığında yerde ateş kalıntısı bulamadı. Bölgedeki diğer yerleşimciler de benzer ışıklar gördüklerini söylüyordu.',
        'Yıllar boyunca çiftçiler, sürücüler, askerî personel ve ziyaretçiler benzer gözlemler bildirdi. Işıkların kimi zaman sabit kaldığı, kimi zaman hareket edip ikiye ayrıldığı anlatıldı. Bu tanıklıkların hepsinin aynı fiziksel olaya işaret edip etmediği ise kesin değil.'
      ]},
      { heading: 'Çöl serabı ihtimali', paragraphs: [
        'Önerilen açıklamalardan biri, sıcak ve soğuk hava katmanlarının ışığı bükmesiyle oluşan atmosferik kırılma veya serap etkisi. Uzak araç farları ve diğer yapay ışıklar da kimi gözlemleri açıklayabilir. Texas State Historical Association, özellikle serap benzeri atmosferik koşulları makul bir açıklama olarak aktarır.',
        'Bölgede ziyaretçilerin ışıkları gözlemleyebildiği bir seyir alanı bulunuyor. Ancak buradan görülen her ışığın aynı gizemli fenomen olduğuna dair garanti yok; ufukta görülen sıradan araç farları da benzer izlenim yaratabiliyor.'
      ]},
      { heading: 'Gizem nerede başlıyor?', paragraphs: [
        'Marfa Işıkları’nın ilginçliği, “uzaylılar” gibi bir sonuca varmakta değil; insanın uzak mesafedeki ışıkları nasıl yorumladığında. Gözlemcinin konumu, hava durumu ve ışık kaynağı değiştikçe görünen şey de değişebilir.',
        'Bugün en dürüst yaklaşım, tarihî tanıklıkları kabul etmek ama hepsini tek bir paranormal açıklama altında toplamamak.'
      ]}
    ],
    people: [ { name: 'Robert Reed Ellison', role: '1883 tarihli erken gözlem anlatısında adı geçen sığır çobanı' }, { name: 'Joe ve Sally Humphreys', role: '1885’te gözlem bildiren erken dönem yerleşimciler' } ],
    timeline: [ ['1883', 'Robert Reed Ellison’ın ışık gözlemi tarihî kaynaklarda aktarıldı.'], ['1885', 'Joe ve Sally Humphreys’in gözleminden söz edildi.'], ['1919', 'Çobanlar ışıkların kaynağını araştırmak için araziye çıktı.'], ['1940’lar', 'Yakındaki askerî üslerden pilotlar ışıkların kaynağını havadan aradı.'], ['2003', 'Marfa Mystery Lights Viewing Center seyir alanı açıldı.'] ],
    evidence: [ ['Belgeli', '1880’lerden itibaren basılı kaynaklarda yer alan gözlem anlatıları.'], ['Olası açıklama', 'Sıcak-soğuk hava katmanları nedeniyle atmosferik kırılma.'], ['Olası karışıklık', 'Uzak araç farları ve yerleşim ışıkları.'], ['Açık soru', 'Farklı gecelerde görülen tüm ışıkların tek bir nedenle açıklanıp açıklanamayacağı.'] ],
    locationNote: 'Gözlemler Marfa ile Paisano Pass arasında, Presidio County’de anlatılır. Teksas Ulaştırma Bakanlığı’nın US Highway 90 doğusunda bir seyir alanı bulunur; kasabadan yaklaşık dokuz mil doğuda olduğu aktarılır.',
    sources: [ ['Handbook of Texas — Marfa Lights', 'Teksas Eyaleti tarih ansiklopedisi; 1883 kayıtları ve olası açıklamalar.', 'https://www.tshaonline.org/handbook/entries/marfa-lights'] ]
  },
  {
    id: 'roswell', number: '007', title: 'Roswell: Çölde Bulunan En Ünlü Enkaz', shortTitle: 'Roswell', country: 'ABD', region: 'New Mexico · Chaves County', place: 'Corona çevresi ve Roswell, New Mexico, ABD', category: 'Gökyüzü ve UFO', tags: ['UFO', 'askerî kayıt', 'popüler kültür'], year: '1947', date: 'Temmuz 1947', status: 'Resmî açıklama: Project Mogul enkazı', statusType: 'explained', confidence: 'Enkaz olayı belgeli · Uzaylı iddiası desteklenmiyor',
    coords: { lat: 33.394, lon: -104.523 }, image: u('photo-1509316785289-025f5b846b35'), imageLabel: 'New Mexico çölünü temsil eden atmosfer fotoğrafı', reading: '7 dk',
    dek: '1947’de New Mexico’da bulunan enkaz, önce “uçan disk” haberine konu oldu; ardından askerî açıklama değişti. On yıllar sonra olay UFO kültürünün en büyük sembollerinden birine dönüştü.',
    opening: 'Temmuz 1947’de New Mexico’da bulunan enkaz, küçük bir haber olarak başlayıp dünya çapında bir UFO efsanesine dönüştü. İlk açıklamada “uçan disk” ifadesi kullanıldı; kısa süre sonra askerî yetkililer bunun bir hava balonu olduğunu söyledi. Bu çelişkili ilk günler, Roswell dosyasının onlarca yıl boyunca büyümesine zemin hazırladı.',
    sections: [
      { heading: 'İlk haber, geri çekilen açıklama', paragraphs: [
        'Roswell Army Air Field’dan 8 Temmuz 1947’de yayılan açıklama, bölgede bir uçan disk ele geçirildiği izlenimini verdi. Aynı gün içinde açıklama değişti ve enkazın bir meteoroloji balonuna ait olduğu belirtildi. Haberlerin bu kadar hızlı değişmesi, kamuoyunda örtbas şüphesinin doğmasına neden oldu.',
        'Olayın yeri, Roswell kentinin kuzeybatısındaki geniş çöl ve çiftlik arazileriyle ilişkilendirildi. Enkazı bulan çiftçi Mac Brazel’in anlattıkları, dönemin gazetelerinde ve sonraki araştırmalarda önemli yer tuttu.'
      ]},
      { heading: 'Project Mogul açıklaması', paragraphs: [
        'ABD Hava Kuvvetleri 1994’te yayımladığı araştırmada, 1947’de toplanan malzemenin Sovyet nükleer denemelerini izlemek amacıyla tasarlanmış gizli balon programı Project Mogul ile tutarlı olduğunu bildirdi. 1997’deki ek rapor ise sonradan “uzaylı bedeni” olarak anlatılan bazı iddiaların, yıllar sonra kullanılan antropomorfik test mankenleriyle karışmış olabileceğini savundu.',
        'Bu açıklama, UFO meraklılarının tümünü ikna etmiş değil. Ancak bugün erişilebilen resmî askerî araştırmalar, uzay aracı veya dünya dışı beden kurtarıldığına dair kanıt bulamadığını açıkça söylüyor.'
      ]},
      { heading: 'Roswell neden hâlâ konuşuluyor?', paragraphs: [
        'Roswell, yalnızca bir enkaz soruşturması değil; Soğuk Savaş’ın gizlilik atmosferi, değişen açıklamalar ve popüler kültürün birleştiği bir hikâye. İlk haberin yarattığı etki, yıllar sonra anlatılan tanıklıklar ve komplo teorileriyle büyüdü.',
        'Burada resmî raporu ve tanık anlatılarını yan yana okumak mümkün. Ama arşivin editoryal notu net: uzaylı ziyareti iddiası kanıtlanmış bir tarihî gerçek olarak sunulamaz.'
      ]}
    ],
    people: [ { name: 'Mac Brazel', role: 'Enkazı bulan çiftçi' }, { name: 'Jesse Marcel', role: 'Enkazla ilişkilendirilen askerî istihbarat görevlisi' }, { name: 'Walter Haut', role: 'Roswell Army Air Field basın sorumlusu' } ],
    timeline: [ ['Temmuz 1947', 'New Mexico’daki çiftlik arazisinde enkaz bulundu.'], ['8 Temmuz 1947', '“Uçan disk” ifadesi içeren ilk askerî açıklama yayıldı.'], ['Aynı gün', 'Açıklama balon enkazı olarak değiştirildi.'], ['1994', 'Hava Kuvvetleri Project Mogul açıklamasını yayımladı.'], ['1997', 'Hava Kuvvetleri ek raporu test mankenleri iddialarını ele aldı.'], ['2024', 'AARO tarihsel raporu önceki resmî sonuçları yeniden özetledi.'] ],
    evidence: [ ['Belgeli', '1947’de enkaz bulunduğuna ve askerî açıklamalara ilişkin kayıtlar.'], ['Resmî sonuç', 'Hava Kuvvetleri enkazı Project Mogul balon programıyla ilişkilendirdi.'], ['Kanıt bulunmadı', 'Uzay aracı veya dünya dışı canlıların kurtarıldığını doğrulayan kayıt.'], ['Tartışmalı', 'Bazı tanıkların yıllar sonra verdiği, birbiriyle uyuşmayan anlatılar.'] ],
    locationNote: 'Roswell, New Mexico’nun güneydoğusunda, Chaves County’dedir. 1947 enkaz anlatıları kent merkezinden kuzeybatıdaki geniş kırsal alanla ilişkilidir; tek bir kesin kamusal enkaz noktası olarak düşünülmemelidir.',
    sources: [ ['U.S. Air Force — The Roswell Report', '1994 tarihli resmî araştırma ve Project Mogul değerlendirmesi.', 'https://www.af.mil/The-Roswell-Report/'], ['AARO — Historical Record Report, Volume I', 'ABD Savunma Bakanlığı’nın 2024 tarihli UAP tarihsel kayıt raporu.', 'https://media.defense.gov/2024/Mar/08/2003409233/-1/-1/0/DOPSR-2024-0263-AARO-HISTORICAL-RECORD-REPORT-VOLUME-1-2024.PDF'] ]
  },
  {
    id: 'enfield-poltergeist', number: '008', title: 'Enfield Poltergeist: Green Street’teki Evden Gelen Sesler', shortTitle: 'Enfield Poltergeist', country: 'İngiltere', region: 'Greater London · Enfield', place: '284 Green Street, Enfield, Greater London, İngiltere', category: 'Paranormal', tags: ['poltergeist', 'tanıklar', 'tartışmalı kayıt'], year: '1977–1979', date: '31 Ağustos 1977', status: 'Tartışmalı · Bazı hileler kabul edildi', statusType: 'mixed', confidence: 'Tanık ve araştırmacı kayıtları var · Doğaüstü açıklama kanıtlanmadı',
    coords: { lat: 51.6553, lon: 0.0356 }, image: u('photo-1518780664697-55e3ad937233'), imageLabel: 'İngiliz banliyö evlerini temsil eden atmosfer fotoğrafı', reading: '9 dk',
    dek: 'Hodgson ailesinin evinde geceleri sesler duyulduğu, mobilyaların hareket ettiği ve çocuklardan birinin farklı bir sesle konuştuğu ileri sürüldü. Olayı araştıranlar arasında görüş ayrılıkları vardı; çocuklar bazı numaraları yaptıklarını da kabul etti.',
    opening: 'Londra’nın kuzeyindeki Enfield’da sıradan bir belediye evinde yaşayan Hodgson ailesi, 1977 yazının sonunda evde açıklayamadıkları sesler duyduklarını bildirdi. Önce duvarlardan gelen vuruşlar, ardından hareket ettiği söylenen mobilyalar ve çocuklardan Janet’in farklı bir sesle konuştuğu iddiaları gündeme geldi. Kısa sürede gazeteciler, polis ve psişik araştırmacılar eve gelmeye başladı.',
    sections: [
      { heading: '284 Green Street’te neler anlatıldı?', paragraphs: [
        'Peggy Hodgson, 31 Ağustos 1977 gecesi yatak odasındaki çekmeceli dolabın hareket ettiğini söyledi. Komşular da vuruş seslerini duyduklarını bildirdi. Olayı incelemeye gelen polis memuru WPC Carolyn Heeps’in daha sonra aktarılan ifadesi, bir sandalyenin odada kaydığını gördüğünü söylüyordu.',
        'Daily Mirror muhabiri ve fotoğrafçısı da eve gitti. Bazı nesnelerin hareket ettiğini gördüklerini yazdılar. Bu dönemden kalan fotoğraflar ve ses kayıtları olayın popülerliğini artırdı; fakat görüntülerin her biri kendi başına doğaüstü bir açıklama sağlamıyor.'
      ]},
      { heading: 'Araştırmacılar bile aynı fikirde değildi', paragraphs: [
        'Society for Psychical Research üyelerinden Maurice Grosse ve Guy Lyon Playfair aileyi uzun süre gözlemledi. Derneğin bazı üyeleri tanıkların bir bölümünü inandırıcı buldu; başka araştırmacılar ise çocukların oyun, taklit ve hile ihtimalini yeterince dışlamadığını savundu.',
        'Janet ve Margaret’in bazı olayları taklit ettikleri yakalandı. Janet daha sonra bazı numaraları yaptıklarını kabul etti. Bu itiraf, bütün anlatıların sahte olduğunu tek başına kanıtlamıyor; ama dosyanın güvenilirliğini değerlendirirken göz ardı edilemeyecek bir ayrıntı.'
      ]},
      { heading: 'Bir ev efsaneye nasıl dönüşür?', paragraphs: [
        'Enfield dosyasını ilginç kılan, yalnızca anlatılan olaylar değil; tanıkların, araştırmacıların, gazetecilerin ve şüphecilerin aynı vakayı farklı biçimlerde yorumlaması. Bazıları paranormal etkinlik gördüğüne inandı, bazıları ise çocukların davranışlarını ve medya ilgisini merkeze aldı.',
        'Bugün ev özel mülk. Bu nedenle hikâyenin meraklılarının adrese gidip sakinleri rahatsız etmesi doğru değil. Dosyayı anlamanın en iyi yolu, yayınlanmış tanıklıkları ve eleştirileri birlikte okumak.'
      ]}
    ],
    people: [ { name: 'Peggy Hodgson', role: 'Evde yaşayan anne' }, { name: 'Janet Hodgson', role: 'Olayların merkezindeki çocuklardan biri' }, { name: 'Margaret Hodgson', role: 'Ailenin diğer kızı' }, { name: 'Maurice Grosse', role: 'Psişik araştırmacı' }, { name: 'Guy Lyon Playfair', role: 'Psişik araştırmacı ve yazar' }, { name: 'WPC Carolyn Heeps', role: 'Eve gelen polis memuru' } ],
    timeline: [ ['31 Ağustos 1977', 'Aile ilk olağandışı hareket ve sesleri bildirdi.'], ['Eylül 1977', 'Daily Mirror muhabirleri ve araştırmacılar eve geldi.'], ['Aralık 1977', 'SPR üyeleri vaka üzerine inceleme yaptı.'], ['Mayıs 1978', 'SPR içinde araştırmayı değerlendirmek üzere komite kuruldu.'], ['1979', 'Olaylara ilişkin kamuoyu ilgisi sürerken vaka yavaşladı.'] ],
    evidence: [ ['Tanıklık', 'Aile, komşular, polis ve gazetecilerin aktardığı deneyimler.'], ['Kayıt', 'Fotoğraf ve ses kayıtlarının bir bölümü yayımlandı.'], ['Kabul edilmiş hile', 'Çocuklar bazı olayları taklit ettiklerini söyledi.'], ['Tartışmalı', 'Kalan olayların paranormal olup olmadığı konusunda uzlaşma yok.'] ],
    locationNote: '284 Green Street, Enfield’da özel bir konut adresidir. Ziyaret noktası değildir; meraklıların eve giderek mevcut sakinleri rahatsız etmemesi gerekir. Harita yalnızca tarihî adresin bulunduğu mahalleyi gösterir.',
    sources: [ ['Society for Psychical Research / Psi Encyclopedia — Enfield Poltergeist', 'Tanık anlatıları, SPR değerlendirmesi ve araştırmacılar arasındaki görüş ayrılıkları.', 'https://open-data.spr.ac.uk/articles/enfield-poltergeist/'], ['IOPAR — The Enfield poltergeist, 1977–79', 'Kaynakları ve karşı görüşleri bir araya getiren güncel dosya özeti.', 'https://www.iopar.org/reports/enfield-poltergeist'] ]
  },
  {
    id: 'nazca-lines', number: '009', title: 'Nazca Çizgileri: Çölde Yere Çizilmiş Dev Şekiller', shortTitle: 'Nazca Çizgileri', country: 'Peru', region: 'Ica · Nazca ve Palpa', place: 'Pampa de Jumana, Nazca ve Palpa, Ica Bölgesi, Peru', category: 'Tarihî Gizemler', tags: ['arkeoloji', 'jeoglif', 'antik uygarlık'], year: 'MÖ 500 – MS 500', date: 'Antik dönem', status: 'Arkeolojik alan · İşlevi üzerine araştırma sürüyor', statusType: 'mixed', confidence: 'Çizgiler belgeli · Bazı işlevsel yorumlar tartışmalı',
    coords: { lat: -14.739, lon: -75.13 }, image: u('photo-1500530855697-b586d89ba3ee'), imageLabel: 'Peru çölünü temsil eden atmosfer fotoğrafı', reading: '7 dk',
    dek: 'Peru’nun kurak kıyı ovasında, ancak yukarıdan bakıldığında bütünü görülebilen dev hayvan figürleri ve geometrik çizgiler uzanıyor. Binlerce yıl önce kimlerin, hangi amaçla yaptığı sorusu hâlâ araştırılıyor.',
    opening: 'Nazca’ya yukarıdan baktığında çöl yüzeyinin üzerinde dev bir çizim defteri açılmış gibi görünür. Bir örümcek, bir maymun, kuşlar, uzun düz çizgiler ve geometrik şekiller… Bu desenlerin bazıları kilometrelerce uzanır. Onları ilk kez görenlerin aklına doğal olarak şu soru gelir: İnsanlar, gökyüzünden görülecek kadar büyük çizimleri neden yaptı?',
    sections: [
      { heading: 'Çizgiler nasıl oluştu?', paragraphs: [
        'Nazca ve Palpa çizgileri, Peru’nun Lima’nın yaklaşık 400 kilometre güneyindeki kurak kıyı ovasında bulunur. UNESCO alanı yaklaşık 450 kilometrekarelik bir bölgeyi kapsar. Açık renkli yüzeyin üst tabakası kaldırılarak altındaki daha koyu zemin açığa çıkarılmış, böylece çizgiler oluşturulmuştur.',
        'UNESCO, bu jeogliflerin büyük bölümünü MÖ 500 ile MS 500 arasındaki döneme tarihlendirir. Hayvanlar, bitkiler, hayalî varlıklar ve kilometrelerce uzanan geometrik çizgiler, bölgede gelişen Kolomb öncesi toplumların dünyasına dair önemli izler taşır.'
      ]},
      { heading: 'Uzaylılar mı, ritüeller mi?', paragraphs: [
        'Popüler kültür çizgileri sık sık dünya dışı ziyaretçilerle ilişkilendirdi. Ancak arkeolojik araştırmalar, çizgilerin ritüel, tören, su ve peyzajla ilişkili olabileceği yönünde daha güçlü açıklamalar sunuyor. UNESCO da bunların ritüel-astronomik işlevleri olabileceğini belirtir.',
        'Bütün çizgilerin tek bir amaçla yapıldığını söylemek de kolay değil. Bazı düz hatlar ve geometrik şekillerin işlevi, hayvan figürlerinden farklı olabilir. Yeni arkeolojik çalışmalar ve uzaktan algılama yöntemleri alanın haritasını daha ayrıntılı hâle getiriyor.'
      ]},
      { heading: 'Bu dosyada kesin olan ne?', paragraphs: [
        'Çizgiler gerçek, antik ve insan eliyle yapılmış. Onları yapan topluluklar ve yaklaşık tarihler konusunda arkeolojik veriler var. Tartışma, çizgilerin hangi toplumsal ve törensel işlevleri taşıdığı üzerine sürüyor.',
        'Bu nedenle Nazca’yı “uzaylıların bıraktığı işaretler” diye anlatmak yerine, insanlığın geçmişte ne kadar büyük ölçekli ve karmaşık işler yapabildiğini gösteren bir arkeoloji gizemi olarak ele alıyoruz.'
      ]}
    ],
    people: [ { name: 'Nazca kültürünün toplulukları', role: 'Jeoglifleri oluşturan tarihî topluluklar' }, { name: 'Maria Reiche', role: 'Çizgilerin korunması ve araştırılmasıyla tanınan matematikçi ve arkeolog' } ],
    timeline: [ ['MÖ 500 – MS 200', 'Erken ve Orta dönem çizgileri oluşturuldu.'], ['MS 200 – 500', 'Nazca döneminde jeoglif geleneği sürdü.'], ['20. yüzyıl', 'Havacılık ve arkeolojik araştırmalar çizgilerin geniş ölçekte fark edilmesini sağladı.'], ['1994', 'Nazca ve Palpa çizgileri UNESCO Dünya Mirası Listesi’ne alındı.'], ['Günümüz', 'Uzaktan algılama ve saha çalışmaları yeni çizgileri ve bağlantıları inceliyor.'] ],
    evidence: [ ['Belgeli', 'Yüzlerce hayvan figürü, geometrik şekil ve düz çizgi.'], ['Arkeolojik veri', 'Yapım teknikleri ve yaklaşık kronoloji.'], ['Olası işlev', 'Ritüel, tören ve astronomik ilişkiler.'], ['Kanıt yok', 'Uzaylıların çizgileri yaptığı iddiası.'] ],
    locationNote: 'Nazca ve Palpa jeoglifleri, Peru’nun Ica Bölgesi’nde, Lima’nın yaklaşık 400 kilometre güneyindeki kurak kıyı ovasındadır. Alan koruma altındadır; ziyaretlerde resmî seyir ve tur rotaları kullanılmalıdır.',
    sources: [ ['UNESCO World Heritage Centre — Lines and Geoglyphs of Nasca and Palpa', 'Alan sınırları, tarih aralığı ve arkeolojik önem.', 'https://whc.unesco.org/en/list/700/'] ]
  },
  {
    id: 'hessdalen-lights', number: '010', title: 'Hessdalen Işıkları: Norveç Vadisinde Ölçülen Parıltılar', shortTitle: 'Hessdalen Işıkları', country: 'Norveç', region: 'Trøndelag · Hessdalen', place: 'Hessdalen Vadisi, Røros’un kuzeybatısı, Trøndelag, Norveç', category: 'Bilimsel Gizemler', tags: ['ışık fenomeni', 'bilimsel gözlem', 'Norveç'], year: '1981–günümüz', date: 'Aralık 1981’den itibaren', status: 'Gözlemler sürüyor · Mekanizma kesinleşmedi', statusType: 'open', confidence: 'Ölçümler ve gözlem kayıtları var · Kaynak mekanizma belirsiz',
    coords: { lat: 62.79, lon: 11.19 }, image: u('photo-1475274047050-1d0c0975c63e'), imageLabel: 'Gece gökyüzünü temsil eden atmosfer fotoğrafı', reading: '7 dk',
    dek: 'Norveç’in küçük bir vadisinde 1980’lerin başında sıklaşan ışık gözlemleri, amatör meraklıların ve araştırmacıların ortak çalışmasına dönüştü. Radar ve kamera kayıtları alındı; ışıkların kaynağı ise kesin bir sonuca bağlanmadı.',
    opening: 'Trondheim’ın güneydoğusundaki Hessdalen, dağlarla çevrili sakin bir Norveç vadisi. 1981’in sonlarına doğru sakinler gökyüzünde açıklayamadıkları ışıklar görmeye başladı. Bazen uzun süre aynı yerde duruyor, bazen yavaşça hareket ediyor, bazen de aniden kayboluyorlardı. Bir süre sonra bu yalnızca kasaba sohbeti olmaktan çıktı.',
    sections: [
      { heading: 'Köylülerin anlattığı ışıklar', paragraphs: [
        '1980’lerin başında gözlem sayısı arttı. Proje Hessdalen’in tarihçesine göre, yoğun dönemde haftada yaklaşık yirmi bildirim alınabiliyordu. Işıklar farklı renklerdeydi; bazı tanıklar sabit kaldıklarını, bazıları vadinin üzerinde hareket ettiklerini anlattı.',
        '1983’te bir grup araştırmacı, fenomeni daha sistemli incelemek için Project Hessdalen’i kurdu. 21 Ocak–26 Şubat 1984 arasındaki saha çalışmasında 53 ışık gözlemi kayda geçirildi. Fotoğraf, radar ve manyetometre gibi ölçüm araçları kullanıldı.'
      ]},
      { heading: 'Bilim insanları ne ölçtü?', paragraphs: [
        '1984 teknik raporu, ışıkların yalnızca sözlü anlatılardan ibaret olmadığını ve bazı gözlemlerin cihazlarla kaydedildiğini gösteriyor. Daha sonraki yıllarda otomatik gözlem istasyonları kuruldu ve rapor, fotoğraf ve videolar çevrimiçi arşivlendi.',
        'Bununla birlikte, “ölçüldü” demek “kaynağı çözüldü” demek değil. Farklı ışık gözlemleri aynı mekanizmayla oluşmayabilir. Atmosfer, toz, elektriksel süreçler ve sıradan ışık kaynakları gibi hipotezler üzerinde durulsa da bütün vakaları açıklayan tek bir sonuç yok.'
      ]},
      { heading: 'Bu yüzden Hessdalen ilginç', paragraphs: [
        'Hessdalen’i diğer UFO hikâyelerinden ayıran nokta, gözlemcilerin ve araştırmacıların veriyi açıkça paylaşmaya çalışması. Projenin sitesinde eski raporlar, görüntüler ve ölçüm kayıtları bulunuyor.',
        'Bu dosyanın sonucu “uzay gemisi bulundu” değil. Sonuç daha mütevazı ama bilim açısından daha değerli: bazı ışık gözlemleri kaydedildi; ne olduklarını anlamak için daha iyi ölçümlere ihtiyaç var.'
      ]}
    ],
    people: [ { name: 'Erling Strand', role: '1984 saha çalışmasının teknik raporunu hazırlayan araştırmacı' }, { name: 'Project Hessdalen ekibi', role: 'Gözlem ve ölçüm projesini yürüten gönüllü araştırmacılar' } ],
    timeline: [ ['Aralık 1981', 'Vadide olağandışı ışık bildirimleri artmaya başladı.'], ['1983', 'Project Hessdalen kuruldu.'], ['21 Ocak – 26 Şubat 1984', 'Saha çalışmasında 53 ışık gözlemi kaydedildi.'], ['1998', 'Otomatik gözlem istasyonu devreye alındı.'], ['Günümüz', 'Proje arşivinde gözlem, fotoğraf ve raporlar tutuluyor.'] ],
    evidence: [ ['Ölçüm', 'Saha çalışmasında fotoğraf, radar ve manyetometre kayıtları alındı.'], ['Gözlem', 'Yerel halkın yıllara yayılan bildirimleri.'], ['Belirsiz', 'Tüm gözlemleri tek bir fiziksel mekanizmaya bağlayan açıklama.'], ['Dikkat', 'Her ışık gözlemi aynı olayın parçası olmayabilir.'] ],
    locationNote: 'Hessdalen, Norveç’in orta kesiminde, Røros’un yaklaşık 30 kilometre kuzeybatısında bulunan bir vadidir. Gözlem noktaları kırsal yollara ve hava koşullarına bağlıdır.',
    sources: [ ['Project Hessdalen — About', 'Projenin tarihçesi ve kaydedilen gözlem sayıları.', 'https://web.hessdalen.org/home/about'], ['Project Hessdalen — Final Technical Report 1984', 'Erling Strand’ın özgün saha raporu ve ölçüm sonuçları.', 'https://old.hessdalen.org/reports/hpreport84.shtml'] ]
  },
  {
    id: 'hinterkaifeck', number: '011', title: 'Hinterkaifeck: Çiftlikteki Altı Kişinin Katili Kimdi?', shortTitle: 'Hinterkaifeck', country: 'Almanya', region: 'Bavyera · Gröbern yakınları', place: 'Eski Hinterkaifeck çiftliği çevresi, Waidhofen yakınları, Bavyera, Almanya', category: 'Çözülememiş Dosyalar', tags: ['çözülememiş cinayet', 'kırsal çiftlik', 'adli tarih'], year: '1922', date: '31 Mart – 4 Nisan 1922', status: 'Fail tespit edilemedi', statusType: 'open', confidence: 'Cinayetler ve soruşturma belgeli · Fail bilinmiyor',
    coords: { lat: 48.58, lon: 11.38 }, image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3a/Hinterkaifeck-Hof_%28cropped%29.jpg/1024px-Hinterkaifeck-Hof_%28cropped%29.jpg', imageLabel: '1922 tarihli Hinterkaifeck çiftliği fotoğrafı · Wikimedia Commons', reading: '9 dk',
    dek: 'Bavyera kırsalındaki tenha bir çiftlikte aynı aileden altı kişi öldürüldü. Olay yerindeki izler, cinayetten sonra çiftlikte bir süre daha birinin kalmış olabileceği şüphesini doğurdu. Yüzden fazla soruşturma girişimine rağmen katil bulunamadı.',
    opening: 'Hinterkaifeck, Bavyera’da orman ve tarlalar arasında tek başına duran bir çiftlikti. Mart 1922’nin son günlerinde burada yaşayan aile üyelerinin çevresinde tuhaf şeyler yaşandığı sonradan anlatıldı: karda eve doğru gelen ama geri dönmeyen ayak izleri, tavan arasında duyulan sesler ve kaybolan bir anahtar. 4 Nisan’da çiftlikte altı kişinin cansız bedeni bulundu.',
    sections: [
      { heading: 'Sessiz çiftlikteki cinayet', paragraphs: [
        'Aileden Andreas ve Cäzilia Gruber, kızları Viktoria Gabriel, torunları Cäzilia ve Josef ile evin hizmetçisi Maria Baumgartner öldürülmüştü. Bavyera Devlet Arşivleri, cesetlerin 4 Nisan 1922’de bulunduğunu ve ölüm zamanının 31 Mart gecesi 19.00–22.00 aralığı olarak değerlendirildiğini aktarıyor.',
        'Soruşturma, olay yerinin meraklı kalabalık tarafından kirletilmesi nedeniyle zorlaştı. Birçok kişi çiftliğe girdi, izler bozuldu. Cinayetlerde kullanıldığı düşünülen alet ise ancak çiftlik 1923’te yıkılırken çatının bir bölümünde bulundu.'
      ]},
      { heading: 'Cinayetten sonra biri çiftlikte kaldı mı?', paragraphs: [
        'Dosyanın en ürpertici ayrıntılarından biri, hayvanların beslenmiş olduğuna ve evde bir süre daha yaşam belirtisi bulunduğuna dair anlatımlar. Bu, failin cinayetlerden sonra bir süre çiftlikte kalmış olabileceği ihtimalini doğurdu. Ancak bu ayrıntıların ne kadarının kesin gözlem, ne kadarının sonradan aktarılan yorum olduğu dikkatle ele alınmalı.',
        'Polis farklı şüphelileri değerlendirdi. Komşular, aileyle geçmişte sorun yaşayan kişiler ve bölgeden geçen yabancılar üzerinde duruldu. 1930’a kadar yüzü aşkın soruşturma işlemi yürütülmesine rağmen fail kesin olarak belirlenemedi.'
      ]},
      { heading: 'Bugünün arşivinden bakınca', paragraphs: [
        'Hinterkaifeck, paranormal bir olay değil; çözülememiş, son derece ağır bir cinayet dosyası. Çiftliğin kendisi 1923’te yıkıldı. Bugün olay, Bavyera Devlet Arşivleri’nin sergilerine ve tarih araştırmalarına konu oluyor.',
        'Bu hikâyeyi korku malzemesine çevirmeden okumak önemli. Altı kişinin, aralarında çocukların da bulunduğu bir ailenin hayatı sona erdi. Gizem, failin bulunamaması ve soruşturmanın bıraktığı boşluklar.'
      ]}
    ],
    people: [ { name: 'Andreas Gruber', role: 'Çiftlik sahibi' }, { name: 'Cäzilia Gruber', role: 'Aile üyesi' }, { name: 'Viktoria Gabriel', role: 'Ailenin kızı' }, { name: 'Cäzilia ve Josef', role: 'Çocuklar' }, { name: 'Maria Baumgartner', role: 'Yeni hizmetçi' } ],
    timeline: [ ['Mart 1922', 'Çiftlik çevresinde sonradan şüpheli görülen bazı olaylar yaşandığı anlatıldı.'], ['31 Mart 1922', 'Arşiv kaydına göre cinayetlerin işlendiği tahmin edilen gece.'], ['4 Nisan 1922', 'Altı kişinin bedeni çiftlikte bulundu.'], ['1923', 'Çiftlik yıkılırken cinayette kullanıldığı düşünülen alet bulundu.'], ['1930’a kadar', 'Münih polisi yüzü aşkın soruşturma işlemi yürüttü; sonuç alınamadı.'], ['2026', 'Bavyera Devlet Arşivleri olaya ilişkin arşiv sergisi yayımladı.'] ],
    evidence: [ ['Belgeli', 'Altı kişinin öldürülmesi ve 4 Nisan 1922’de bulunmaları.'], ['Belgeli', 'Polis soruşturması ve 1923’te bulunan cinayet aleti.'], ['Tartışmalı yorum', 'Failin cinayetten sonra çiftlikte kalmış olabileceği.'], ['Çözülemedi', 'Failin kimliği ve kesin motivasyon.'] ],
    locationNote: 'Eski çiftlik, Bavyera’da Waidhofen ve Gröbern yakınlarındaki kırsal alandaydı. Yapılar 1923’te yıkıldı; haritadaki işaret yaklaşık tarihî konumu gösterir ve bir ziyaret alanı anlamına gelmez.',
    sources: [ ['Bavyera Devlet Arşivleri — Der sechsfache Mord in Hinterkaifeck', 'Altı kurban, ölüm tarihi, deliller ve soruşturmanın kapsamı.', 'https://www.gda.bayern.de/de/aktuelles/17/03/2026/der-sechsfache-mord-in-hinterkaifeck/index.html'] ]
  },
  {
    id: 'lead-masks', number: '012', title: 'Kurşun Maskeler Vakası: Vintém Tepesi’ndeki İki Adam', shortTitle: 'Kurşun Maskeler', country: 'Brezilya', region: 'Rio de Janeiro · Niterói', place: 'Morro do Vintém, Santa Rosa, Niterói, Rio de Janeiro, Brezilya', category: 'Çözülememiş Dosyalar', tags: ['gizemli ölüm', 'şifreli not', 'Brezilya'], year: '1966', date: '17–20 Ağustos 1966', status: 'Ölüm nedeni kesinleşmedi', statusType: 'open', confidence: 'Cesetler ve ilk polis tutanağı belgeli · Amaç ve neden belirsiz',
    coords: { lat: -22.902, lon: -43.099 }, image: u('photo-1518709268805-4e9042af9f23'), imageLabel: 'Niterói tepelerini temsil eden atmosfer fotoğrafı', reading: '8 dk',
    dek: 'İki elektronik teknisyeni, Rio de Janeiro yakınlarındaki bir tepede ölü bulundu. Yanlarında kurşundan yapılmış göz maskeleri ve saatleri belirten tuhaf bir not vardı: 16.30’da buluş, 18.30’da kapsülü al, sonra sinyali bekle.',
    opening: '20 Ağustos 1966’da Niterói’deki Morro do Vintém’in sık bitki örtüsüyle kaplı yamacında iki erkek bedeni bulundu. Üzerlerinde olağan dışı bir düzen yoktu; ancak yanlarında duran kurşun maskeler, su şişesi ve el yazısı not, olayı kısa sürede ülke çapında konuşulan bir gizeme dönüştürdü.',
    sections: [
      { heading: 'İki teknisyen ve iki maske', paragraphs: [
        'İlk polis tutanağının bir kopyasında bulunan isimler Miguel José Viana ve Manoel Pereira da Cruz olarak geçiyor. İkisi de elektronik alanında çalışan teknisyenlerdi. Cesetlerin yanında, gözleri kapatacak biçimde hazırlanmış kurşun levhalar bulundu. Bu yüzden olay “Kurşun Maskeler Vakası” adıyla anılmaya başladı.',
        'En dikkat çekici nesne, pembe kâğıda yazılmış zaman çizelgesiydi: “16:30 belirlenen yerde ol; 18:30 kapsülü al; etkisinden sonra metalleri koru; işaretli sinyali bekle.” Notun tam olarak neyi anlattığı bilinmiyor. Bir deney, kişisel bir ritüel, dolandırıcılık ya da başka bir plan olup olmadığı kesinleştirilemedi.'
      ]},
      { heading: 'Soruşturmanın düğümlendiği yer', paragraphs: [
        'Olayın ilk günlerinde radyoaktivite, deneysel cihazlar ve bilinmeyen maddeler üzerine spekülasyonlar yapıldı. Kurşun maskelerin radyoaktif olmadığına ilişkin dönemin gazetelerinde haberler yayımlandı. Ancak ölüm nedenini net biçimde ortaya koyacak toksikolojik ve adli sonuçlar kamuya açık kaynaklarda kesin bir yanıt sunmuyor.',
        'Olayla ilgili polis dosyasının tam hâlinin günümüze ulaşıp ulaşmadığı da tartışmalı. Araştırmacılar dönemin gazetelerini, tutanak kopyalarını ve tanık ifadelerini bir araya getirerek olayın izini sürüyor.'
      ]},
      { heading: 'Neyi biliyoruz, neyi bilmiyoruz?', paragraphs: [
        'İki teknisyenin ölü bulunduğu, kurşun maskelerin ve notun olay yerinde olduğu belgelenmiş ayrıntılar. Ancak “uzaylılarla temas”, “ölümcül deney” veya “gizli tarikat” gibi iddialar kanıtlanmış değil.',
        'Bu dosyanın en dürüst hâli, eksik arşivlerin ve çözülememiş adli ayrıntıların etrafında duruyor. Notun anlamı hâlâ açık değil; bu da hikâyeyi gizemli kılıyor.'
      ]}
    ],
    people: [ { name: 'Miguel José Viana', role: 'Elektronik teknisyeni; olay yerinde bulunan kişilerden biri' }, { name: 'Manoel Pereira da Cruz', role: 'Elektronik teknisyeni; olay yerinde bulunan kişilerden biri' }, { name: 'Niterói 2. Bölge Polis Merkezi', role: 'İlk olay tutanağını düzenledi' } ],
    timeline: [ ['17 Ağustos 1966', 'İki teknisyenin son hareketleri bu tarihle ilişkilendirildi.'], ['20 Ağustos 1966', 'Morro do Vintém’de iki beden bulundu.'], ['21 Ağustos 1966', 'İlk polis tutanağı düzenlendi.'], ['24 Ağustos 1966', 'Kurşun maskelerin radyoaktif olmadığı yönünde haber yayımlandı.'], ['1967–1969', 'Brezilya gazeteleri soruşturma ve olası açıklamaları haberleştirmeyi sürdürdü.'] ],
    evidence: [ ['Belgeli', 'İki kişinin bulunması ve kimlik bilgileri ilk polis tutanağında yer alıyor.'], ['Belgeli', 'Kurşun maske biçimli levhalar ve yazılı not.'], ['Belirsiz', 'Notta geçen kapsülün içeriği ve “metalleri koruma” ifadesi.'], ['Çözülemedi', 'Ölüm nedeni ve iki adamın oraya neden gittiği.'] ],
    locationNote: 'Morro do Vintém, Rio de Janeiro metropol bölgesindeki Niterói kentinin Santa Rosa mahallesindedir. Olay yeri yaklaşık konum olarak gösterilmiştir; tepe çevresi yerleşim ve doğal alanlardan oluşur.',
    sources: [ ['Weight of Evidence — Morro do Vintém 1966', 'Dönemin gazeteleri, Hemeroteca Digital Brasileira kayıtları ve olay yeri kronolojisi.', 'https://weightofevidence.org/cases/morro-do-vintem-1966'], ['Lead Masks Case — Initial Police Report transcription', '21 Ağustos 1966 tarihli ilk polis tutanağının bir kopyasından aktarım; ikincil araştırma kaynağı.', 'https://pmig96.wordpress.com/2026/08/16/the-initial-police-report/'] ]
  },
  {
    id: 'taos-hum', number: '013', title: 'Taos Uğultusu: Bazı İnsanların Duyduğu Bitmeyen Ses', shortTitle: 'Taos Uğultusu', country: 'ABD', region: 'New Mexico · Taos', place: 'Taos ve çevresi, New Mexico, ABD', category: 'Bilimsel Gizemler', tags: ['ses', 'algı', 'bilimsel araştırma'], year: '1990’lar', date: '1990’ların başında gündeme geldi', status: 'Kaynağı kesinleşmedi', statusType: 'open', confidence: 'Şikâyetler ve ölçüm araştırması belgeli · Tek bir kaynak bulunmadı',
    coords: { lat: 36.407, lon: -105.573 }, image: u('photo-1500534623283-312aade485b7'), imageLabel: 'New Mexico çevresini temsil eden atmosfer fotoğrafı', reading: '6 dk',
    dek: 'Taos çevresindeki bazı sakinler, uzak bir motoru andıran düşük frekanslı bir uğultu duyduklarını söyledi. 1993’te laboratuvarlar kapsamlı ölçümler yaptı; duyulan sesi açıklayacak bir sinyal tespit edilemedi.',
    opening: 'Bir ses düşün: çok yüksek değil, hatta bazı insanlar hiç duymuyor. Ama duyanlar onu geceleri, evlerinin içinde veya açık arazide hissediyor. Sanki uzaktan çalışan dev bir motor var. New Mexico’daki Taos çevresinde 1990’ların başında bu şikâyetler artınca bilim insanlarından yardım istendi.',
    sections: [
      { heading: 'Bir kasabanın ortak şikâyeti', paragraphs: [
        'Taos Uğultusu olarak anılan ses, çoğu tarifte düşük frekanslı, aralıklı veya sürekli bir uğultu şeklinde anlatılıyor. Bazı kişiler bunu buzdolabı, jeneratör ya da uzaktaki kamyon motoruna benzetiyor. Ancak herkes duymuyor ve duyanların tarifleri de aynı değil.',
        '1993 yazında Sandia ve Los Alamos ulusal laboratuvarları, Air Force Phillips Laboratory ve New Mexico Üniversitesi’nden ekipler eş zamanlı ölçümler yaptı. Akustik, sismik, elektrik ve elektromanyetik sinyaller incelendi.'
      ]},
      { heading: 'Ölçüm neden bir cevap vermedi?', paragraphs: [
        '1994’te Journal of the Acoustical Society of America’da yayımlanan çalışmada, dinleyicilerin tarif ettiği 30–100 Hz aralığına özel dikkat verildi. Araştırmacılar tarif edilen sesle eşleşen bir hava kaynaklı sinyal bulamadı.',
        'Bu sonuç, insanların bir şey yaşamadığını göstermez; yalnızca o ölçüm döneminde, kullanılan cihazların tarif edilen uğultuyu açıklayacak ortak bir sinyal saptamadığını söyler. İşitme algısı, çevresel düşük frekanslı sesler ve kişiden kişiye değişen duyarlılık gibi ihtimaller araştırılmaya devam etti.'
      ]},
      { heading: 'Gizemli olan ses mi, algımız mı?', paragraphs: [
        'Taos Uğultusu, paranormal bir varlık kanıtı değil. Bir grup insanın benzer bir duyusal deneyim yaşadığını söylemesi ve ölçümlerin bunu tek bir kaynağa bağlayamamasıyla ilgili bilimsel bir soru.',
        'Bazen en tuhaf dosyalar, açıklanamayan bir nesne değil, ölçmekte zorlandığımız bir deneyim olur.'
      ]}
    ],
    people: [ { name: 'Joe H. Mullins', role: '1994 araştırmasının yazarlarından, New Mexico Üniversitesi' }, { name: 'Horace Poteet', role: 'Sandia National Laboratories araştırmacısı' }, { name: 'Taos sakinleri', role: 'Ses deneyimini bildiren kişiler' } ],
    timeline: [ ['1990’ların başı', 'Taos çevresinde düşük frekanslı ses şikâyetleri kamuoyuna yansıdı.'], ['1993 yazı', 'Laboratuvarlar ve üniversiteler ortak ölçüm çalışması yaptı.'], ['1 Kasım 1994', 'Araştırma Journal of the Acoustical Society of America’da yayımlandı.'] ],
    evidence: [ ['Belgeli', 'Sakinlerin ses şikâyetleri ve 1993 ölçüm çalışması.'], ['Ölçüm sonucu', 'Tarif edilen sesi karşılayan ortak bir hava kaynaklı sinyal bulunmadı.'], ['Açık soru', 'Farklı kişilerin duyduğu seslerin aynı kaynaktan gelip gelmediği.'], ['Kanıt yok', 'Sesin doğaüstü bir varlık tarafından üretildiği iddiası.'] ],
    locationNote: 'Taos, New Mexico’nun kuzeyinde, Sangre de Cristo Dağları eteklerinde yer alır. Uğultu belirli tek bir sokak veya binaya bağlanmış değildir; şikâyetler daha geniş çevreden gelmiştir.',
    sources: [ ['Journal of the Acoustical Society of America — A perceived low-frequency sound in Taos', '1993 saha ölçümlerini ve 1994’te yayımlanan bulguları özetleyen bilimsel makale.', 'https://doi.org/10.1121/1.410687'] ]
  },
  {
    id: 'rendlesham', number: '014', title: 'Rendlesham Ormanı: Soğuk Savaş Gecelerinde Görülen Işıklar', shortTitle: 'Rendlesham Ormanı', country: 'İngiltere', region: 'Suffolk · Woodbridge', place: 'Rendlesham Forest, RAF Woodbridge ve RAF Bentwaters çevresi, Suffolk, İngiltere', category: 'Gökyüzü ve UFO', tags: ['UFO raporu', 'askerî üs', 'tanık anlatısı'], year: '1980', date: '26–28 Aralık 1980', status: 'Tanık raporları mevcut · Kaynak açıklaması tartışmalı', statusType: 'mixed', confidence: 'Askerî yazışmalar belgeli · Olağanüstü araç iddiası doğrulanmadı',
    coords: { lat: 52.128, lon: 1.45 }, image: u('photo-1448375240586-882707db888b'), imageLabel: 'Rendlesham çevresini temsil eden orman fotoğrafı', reading: '8 dk',
    dek: 'Suffolk’taki iki askerî üssün yakınında görevli personel, orman içinde tuhaf ışıklar gördüklerini bildirdi. Olay, bir komutanın Savunma Bakanlığı’na gönderdiği “Unexplained Lights” başlıklı notla resmî kayıtlara girdi.',
    opening: 'Aralık 1980’in son günlerinde, RAF Woodbridge ve RAF Bentwaters üslerinde görevli bazı ABD Hava Kuvvetleri personeli, Rendlesham Ormanı yönünde ışıklar gördüklerini bildirdi. Soğuk Savaş’ın en gergin dönemlerinden biriydi; orman iki askerî tesisin arasındaydı. Bu yüzden sıradan bir ışık gözlemi bile güvenlik açısından dikkat çekiciydi.',
    sections: [
      { heading: 'Ormana çıkan devriye', paragraphs: [
        '26 Aralık gecesi güvenlik personeli, üssün arka kapısı yakınında orman yönünden gelen ışıkları araştırdı. Sonraki iki gece farklı askerî personel de gözlem bildirdi. Olayın en bilinen belgelerinden biri, üs komutan yardımcısı Yarbay Charles Halt’ın 13 Ocak 1981’de İngiltere Savunma Bakanlığı’na gönderdiği nottu.',
        'Halt’ın notu ve diğer yazışmalar bugün Birleşik Krallık Ulusal Arşivleri’nde yer alıyor. Bu belgeler, personelin ışık gördüğünü ve konuyu resmî kanallara taşıdığını gösteriyor. Ancak belgelerde yer alan gözlem, otomatik olarak dünya dışı bir araç bulunduğunu kanıtlamıyor.'
      ]},
      { heading: 'Işıkların ne olabileceği', paragraphs: [
        'Olay için deniz feneri, yıldızlar, atmosferik etkiler, yanlış mesafe algısı ve insan yapımı ışıklar gibi açıklamalar önerildi. Bazı tanıklar bunları yetersiz buluyor; bazı araştırmacılar ise gözlemlerin birden fazla sıradan ışık kaynağının karıştırılmasından oluştuğunu savunuyor.',
        'Tanıkların anlatımları arasında zaman, mesafe ve nesnenin şekli bakımından farklılıklar var. O yüzden “orman zemininde bir uzay aracı indi” gibi tek ve kesin bir sahne anlatmak doğru değil.'
      ]},
      { heading: 'Belge var, kesin sonuç yok', paragraphs: [
        'Rendlesham dosyasının güçlü yanı, resmî yazışmaların erişilebilir olması. Ulusal Arşivler, Charles Halt’ın raporunu ve olayın parlamentoda da gündeme geldiğini doğruluyor. Zayıf yanı ise gözlemlerin fiziksel bir araç veya dünya dışı varlıkla ilişkilendirilebilecek bağımsız kanıt bırakmaması.',
        'Bu dosyayı okurken tanıkların gördüğünü düşündükleri şeyle, bugün belgelerin kesin olarak kanıtladığı şeyi birbirinden ayırmak gerekiyor.'
      ]}
    ],
    people: [ { name: 'Charles I. Halt', role: 'RAF Woodbridge komutan yardımcısı; Savunma Bakanlığı’na not gönderdi' }, { name: 'ABD Hava Kuvvetleri güvenlik personeli', role: 'Orman çevresindeki ışıkları araştıran askerler' } ],
    timeline: [ ['26 Aralık 1980', 'İlk askerî personel ışıklar hakkında bildirimde bulundu.'], ['27–28 Aralık 1980', 'Ormanda ve üs çevresinde yeni gözlemler yapıldı.'], ['13 Ocak 1981', 'Charles Halt “Unexplained Lights” başlıklı notu gönderdi.'], ['Sonraki yıllar', 'Dosya kamuoyunda ve parlamentoda tartışılmaya devam etti.'] ],
    evidence: [ ['Belgeli', 'Halt’ın Savunma Bakanlığı’na gönderdiği yazışma.'], ['Tanıklık', 'Üs personelinin orman yönünde ışıklar gördüğüne ilişkin anlatıları.'], ['Tartışmalı', 'Işıkların mesafesi, şekli ve hareketi.'], ['Kanıt yok', 'Dünya dışı bir aracın indiğini doğrulayan fiziksel kanıt.'] ],
    locationNote: 'Rendlesham Forest, Suffolk’ta Woodbridge ve eski RAF üsleri çevresindedir. Orman halka açık yürüyüş alanlarına sahip olsa da askerî mülk ve işaretli rotalara ilişkin yerel kurallara uyulmalıdır.',
    sources: [ ['The National Archives — UFO reports / Rendlesham correspondence', 'Charles Halt’ın 1980 olayına ilişkin yazışması ve arşiv bağlamı.', 'https://www.nationalarchives.gov.uk/explore-the-collection/explore-by-time-period/postwar/ufo-reports/'] ]
  },
  {
    id: 'max-headroom', number: '015', title: 'Max Headroom Sinyal Korsanlığı: Chicago Yayınına Giren Maskeli Adam', shortTitle: 'Max Headroom Sinyal Baskını', country: 'ABD', region: 'Illinois · Chicago', place: 'WGN-TV ve WTTW yayın noktaları, Chicago, Illinois, ABD', category: 'Çözülememiş Dosyalar', tags: ['teknoloji', 'televizyon', 'kimliği bilinmeyen kişi'], year: '1987', date: '22 Kasım 1987', status: 'Sorumlu kişi tespit edilmedi', statusType: 'open', confidence: 'Yayın kesintileri belgeli · Fail bilinmiyor',
    coords: { lat: 41.878, lon: -87.63 }, image: u('photo-1516321318423-f06f85e504b3'), imageLabel: '1980’ler televizyon teknolojisini temsil eden görsel', reading: '6 dk',
    dek: 'Chicago’da iki televizyon kanalının yayını kısa süreliğine ele geçirildi. Ekrana Max Headroom maskesi takan biri çıktı; bozuk sesler ve tuhaf hareketlerle yaklaşık bir dakika boyunca izleyicilerin karşısında kaldı.',
    opening: '22 Kasım 1987 Pazar gecesi Chicago’da televizyon izleyenler, alışılmadık bir kesintiyle karşılaştı. WGN kanalının haber yayını kısa süreliğine bozuldu; aynı gece WTTW’de Doctor Who izleyenlerin ekranına Max Headroom maskesi takan bir kişi çıktı. Görüntü hem komik hem de tekinsizdi. Daha tuhafı, yayın korsanının kim olduğu hiçbir zaman açıklanmadı.',
    sections: [
      { heading: 'İki kanala giren tekinsiz yayın', paragraphs: [
        'WGN’deki ilk kesinti yaklaşık 30 saniye sürdü ve teknik ekip yayını geri almayı başardı. Daha sonra WTTW sinyaline giren görüntü yaklaşık 90 saniye ekranda kaldı. Maskeli kişi, anlaşılması güç cümleler söylüyor ve tuhaf hareketler yapıyordu. Görüntü bir anda kesildi ve normal program geri döndü.',
        'WTTW mühendisleri, bunu gerçekleştiren kişinin yayın vericileri ve sinyal aktarımı hakkında teknik bilgiye sahip olması gerektiğini düşündü. Olay, sıradan bir stüdyo şakasından daha karmaşık bir müdahaleydi.'
      ]},
      { heading: 'Kim yaptı?', paragraphs: [
        'Federal Communications Commission olayı araştırdı. Ancak yayın korsanının kimliği kamuoyuna açıklanmadı ve WTTW’nin 2017’de yayımladığı geriye dönük habere göre soruşturma faili ortaya çıkaramadı.',
        'Yıllar içinde çeşitli isimler ve teknik açıklamalar öne sürüldü. Fakat doğrulanmış bir itiraf veya kesin biçimde kanıtlanmış fail yok. İnternet çağından önce, canlı yayın sinyalini ele geçirmenin nasıl mümkün olduğu da olayın teknik merakını artırdı.'
      ]},
      { heading: 'Bir internet efsanesi olmadan önce', paragraphs: [
        'Bugün Max Headroom saldırısı, televizyon tarihinin en tuhaf korsan yayınlarından biri olarak hatırlanıyor. Olayın görüntüleri internette defalarca paylaşıldı; fakat klibin viral olması, arkasındaki kişinin kimliğini çözmedi.',
        'Bu dosyanın gizemi doğaüstü değil; teknik bilgi, yayın güvenliği ve anonim bir kişinin kısa süreliğine milyonların ekranına çıkabilmesi.'
      ]}
    ],
    people: [ { name: 'Maskeli yayın korsanı', role: 'Kimliği belirlenemeyen kişi veya kişiler' }, { name: 'Paul Rizzo', role: 'WTTW yayın yönetmeni; olayı sonradan anlattı' }, { name: 'Al Skierkiewicz', role: 'WTTW yayın mühendisi' }, { name: 'Gary Zielinski', role: 'Yayın sırasında Doctor Who izleyen tanıklardan' } ],
    timeline: [ ['22 Kasım 1987, 21.00 civarı', 'WGN yayını yaklaşık 30 saniye ele geçirildi.'], ['22 Kasım 1987, daha sonra', 'WTTW yayını yaklaşık 90 saniye boyunca kesildi.'], ['23 Kasım 1987', 'WTTW mühendisleri sinyal müdahalesini araştırmaya başladı.'], ['2017', 'WTTW, olayın 30. yılında tanıklarla yeniden konuştu; fail hâlâ bilinmiyordu.'] ],
    evidence: [ ['Belgeli', 'WGN ve WTTW yayınlarındaki görüntü kayıtları.'], ['Belgeli', 'Federal Communications Commission soruşturması.'], ['Belirsiz', 'Saldırının tam teknik yöntemi ve kullanılan ekipman.'], ['Çözülemedi', 'Yayını yapan kişi veya kişilerin kimliği.'] ],
    locationNote: 'Olay Chicago’daki iki televizyon istasyonunun yayınlarını hedef aldı. Bu bir sokak olayı değil; yayın sinyali üzerinden gerçekleştiği için harita kent merkezini ve yayın kurumlarının bulunduğu bölgeyi gösterir.',
    sources: [ ['WTTW — 30 Years Later, Notorious Max Headroom Incident Remains a Mystery', 'Yayın ekibinin tanıklıkları ve FCC soruşturmasının sonucu.', 'https://news.wttw.com/2017/11/21/30-years-later-notorious-max-headroom-incident-remains-mystery'] ]
  },
  {
    id: 'bhangarh-fort', number: '016', title: 'Bhangarh Kalesi: Rajasthan’da Gün Batımından Sonra Girilmeyen Harabeler', shortTitle: 'Bhangarh Kalesi', country: 'Hindistan', region: 'Rajasthan · Alwar', place: 'Bhangarh Fort, Alwar District, Rajasthan, Hindistan', category: 'Efsaneler', tags: ['lanet efsanesi', 'kale', 'yerel folklor'], year: '17. yüzyıl', date: 'Yerel anlatılar yüzyıllardır aktarılıyor', status: 'Yerel folklor · Tarihî yapı gerçek', statusType: 'legend', confidence: 'Kale tarihî · Lanet anlatıları folklor',
    coords: { lat: 27.097, lon: 76.285 }, image: u('photo-1518709268805-4e9042af9f23'), imageLabel: 'Rajasthan’daki tarihî harabeleri temsil eden atmosfer fotoğrafı', reading: '7 dk',
    dek: 'Aravalli tepelerinin eteklerinde, bir zamanlar canlı bir yerleşim olan Bhangarh’ın taş sokakları ve tapınak kalıntıları uzanıyor. Yerel anlatılar kaleyi lanetlerle ilişkilendiriyor; gerçek tarih ise kıtlık, terk ediliş ve mimari mirasla örülü.',
    opening: 'Rajasthan’da Jaipur ile Alwar arasında, Aravalli tepelerinin gölgesinde Bhangarh’ın harabeleri bulunur. Giriş kapılarından içeri girdiğinde eski çarşı sokakları, tapınaklar ve saray kalıntılarıyla karşılaşırsın. Burası yalnızca “lanetli kale” diye anılan bir turistik yer değil; bir zamanlar insanların yaşadığı, ticaret yaptığı ve ibadet ettiği tarihî bir yerleşim.',
    sections: [
      { heading: 'Kalenin gerçek tarihi', paragraphs: [
        'Bhangarh, 16. ve 17. yüzyıl Rajput tarihinin izlerini taşır. Hindistan’ın resmî turizm tanıtımı, kalenin Man Singh I’in torunu Madho Singh ile bağlantılı olduğunu ve 17. yüzyılda geliştiğini aktarır. Yerleşimde tapınaklar, saray yapıları, haveliler ve dört ana giriş kapısı bulunur.',
        'Yerleşimin terk edilmesi zaman içinde farklı anlatılarla açıklanmıştır. Tarihî kaynaklarda kıtlık ve bölgesel siyasi değişimler gibi dünyevi etkenler de yer alır. Harabelerin bugünkü sessizliği, efsanelerin kolayca tutunabildiği bir atmosfer yaratıyor.'
      ]},
      { heading: 'İki büyük lanet hikâyesi', paragraphs: [
        'En bilinen anlatılardan birinde, Baba Balanath adlı bir bilge, yapılacak sarayın gölgesinin kendi evine düşmemesini şart koşar. Prens bu koşulu bozunca bilgenin kasabayı lanetlediği söylenir. Başka bir hikâyede ise Singhiya adlı bir tantrik, prensesle ilgili başarısız bir büyü girişiminin ardından yerleşime lanet eder.',
        'Bu anlatıların yerel folklor olarak değeri var; fakat kalenin terk edilmesinin doğaüstü bir sebepten kaynaklandığını gösteren tarihî kanıt değiller. Resmî turizm metinleri de lanet öykülerini “legend” olarak aktarır.'
      ]},
      { heading: 'Neden akşam kapalı?', paragraphs: [
        'Bhangarh’ın gün batımı sonrası ziyarete kapalı olması, hayalet hikâyelerinin en çok tekrar edilen ayrıntılarından biri. Ancak korunan tarihî alanların açılış saatleri, güvenlik ve alan yönetimiyle ilgili kurallara da dayanıyor. Kapanış saatini doğaüstü bir kanıt gibi okumamak gerekiyor.',
        'Bhangarh’ı en iyi şekilde anlamak için gündüz ziyaret etmek, mimariyi incelemek ve yerel rehberlerden anlatıların farklı versiyonlarını dinlemek mümkün.'
      ]}
    ],
    people: [ { name: 'Madho Singh I', role: 'Kalenin kuruluşuyla ilişkilendirilen tarihî yönetici' }, { name: 'Baba Balanath', role: 'Lanet anlatılarından birinin merkezindeki bilge figür' }, { name: 'Singhiya', role: 'Prenses efsanesinde geçen tantrik figür' } ],
    timeline: [ ['16.–17. yüzyıl', 'Bhangarh yerleşimi ve kale kompleksi gelişti.'], ['17. yüzyıl', 'Man Singh I ve Madho Singh I ile ilişkilendirilen yapılaşma dönemi.'], ['1783', 'Bölgenin terk edilmesi, kıtlık anlatısıyla ilişkilendiriliyor.'], ['Günümüz', 'Kale korunan tarihî alan ve turistik ziyaret noktası olarak açık.'] ],
    evidence: [ ['Tarihî yapı', 'Kale, tapınaklar, çarşı ve saray kalıntıları günümüze ulaştı.'], ['Yerel folklor', 'Bilge ve tantrik etrafında gelişen lanet anlatıları.'], ['Tarihî açıklama', 'Siyasi ve ekonomik değişimler ile kıtlık gibi etkenler.'], ['Kanıt yok', 'Lanetin veya hayaletlerin yerleşimin terk edilmesine neden olduğu iddiası.'] ],
    locationNote: 'Bhangarh, Rajasthan’ın Alwar bölgesinde, Jaipur ile Alwar arasında Aravalli tepelerinin eteklerinde bulunur. Hindistan’ın resmî turizm sayfası alanın gün batımından sonra kapalı olduğunu belirtiyor; ziyaret saatlerini gitmeden önce yeniden kontrol et.',
    sources: [ ['Incredible India — Bhangarh Fort', 'Hindistan resmî turizm portalı; tarihî yapı, yerel lanet anlatıları ve ziyaret saatleri.', 'https://www.incredibleindia.gov.in/en/rajasthan/alwar/bhangarh-fort'] ]
  },
  {
    id: 'bermuda-triangle', number: '017', title: 'Bermuda Şeytan Üçgeni: Gerçekten Diğer Denizlerden Daha mı Tehlikeli?', shortTitle: 'Bermuda Üçgeni', country: 'Kuzey Atlantik', region: 'Bermuda · Florida · Porto Riko', place: 'Bermuda, Florida ve Porto Riko arasında popüler kültürde çizilen deniz bölgesi', category: 'Efsaneler', tags: ['deniz', 'şehir efsanesi', 'bilimsel değerlendirme'], year: '20. yüzyıl popüler kültürü', date: 'Sınırları resmî olarak tanımlı değil', status: 'Doğaüstü iddia desteklenmiyor', statusType: 'explained', confidence: 'Deniz kazaları gerçek · Olağanüstü yoğunluk kanıtlanmadı',
    coords: { lat: 25.0, lon: -71.0 }, image: u('photo-1500375592092-40eb2168fd21'), imageLabel: 'Kuzey Atlantik’i temsil eden atmosfer fotoğrafı', reading: '7 dk',
    dek: 'Gemiler ve uçaklar bu bölgede gerçekten kayboldu. Ancak NOAA’ya göre, Bermuda Üçgeni’nde kayboluşların diğer yoğun deniz bölgelerinden daha sık yaşandığına ilişkin kanıt yok. Efsane, gerçek deniz riskleriyle popüler anlatıların iç içe geçmesinden doğdu.',
    opening: 'Bermuda Şeytan Üçgeni denince çoğumuzun aklına pusulaların şaştığı, gemilerin iz bırakmadan yok olduğu ve uçakların bir anda kaybolduğu bir bölge geliyor. Haritada genellikle Bermuda, Florida ve Porto Riko arasında üçgen çizilir. Fakat ilginç bir ayrıntı var: bu sınırları belirleyen resmî bir harita bulunmuyor.',
    sections: [
      { heading: 'Gerçek kazalar, büyüyen anlatılar', paragraphs: [
        'Kuzey Atlantik’te tropik fırtınalar ve kasırgalar sık görülür. Gulf Stream akıntısı hava ve deniz koşullarını hızla değiştirebilir. Karayipler’deki sığlıklar ve adalar da denizcilik açısından risk yaratır. NOAA, bu etkenlerin geçmişte özellikle hava tahmininin bugünkü kadar gelişmediği dönemlerde tehlikeli olduğunu belirtiyor.',
        'Bölge, çok yoğun gemi ve uçak trafiğine sahip. Dolayısıyla burada kaza yaşanması şaşırtıcı değil. Ancak kazaların sayısını tek başına olağanüstü bir fenomenin kanıtı olarak sunmak doğru değil.'
      ]},
      { heading: 'Pusulalar gerçekten şaşırıyor mu?', paragraphs: [
        'Manyetik kuzey ile coğrafi kuzey aynı şey değildir; pusula sapması dünyanın her yerinde değişir. Bu durum Bermuda’ya özgü doğaüstü bir özellik değil. NOAA, bazı pusula anlatılarının manyetik ve gerçek kuzey arasındaki farkın yanlış anlaşılmasından kaynaklanabileceğini açıklıyor.',
        'ABD Donanması ve Sahil Güvenlik, denizde yaşanan kayıpların doğaüstü sebeplerle açıklanmasını destekleyen bir kanıt bulunmadığını belirtiyor.'
      ]},
      { heading: 'Efsane ile coğrafyayı ayıralım', paragraphs: [
        'Bermuda Üçgeni’nin hikâyesi kitaplar, dergiler ve televizyon programları sayesinde büyüdü. Gerçek kayıp olayları, eksik kayıtlar ve dramatik yeniden anlatımlar zamanla tek bir büyük sır gibi sunuldu.',
        'Bugün NOAA’nın değerlendirmesi net: bu bölgede gizemli kayboluşların diğer büyük ve yoğun deniz alanlarından daha sık yaşandığına dair kanıt yok. Bu dosya, efsane kontrolü için arşivimizde yer alıyor.'
      ]}
    ],
    people: [ { name: 'ABD Sahil Güvenliği ve Donanması', role: 'Deniz güvenliği ve kayıp vakaları üzerine resmî değerlendirmeler' }, { name: 'NOAA', role: 'Bölgenin çevresel ve denizcilik koşullarını açıklayan kurum' } ],
    timeline: [ ['20. yüzyıl ortası', 'Bölgedeki deniz kazaları popüler basında gizemli olaylar olarak anlatılmaya başladı.'], ['1960’lar–1970’ler', '“Bermuda Triangle” ifadesi popüler kitap ve makalelerle yaygınlaştı.'], ['2010', 'NOAA, Bermuda Üçgeni hakkındaki bilimsel değerlendirmesini yayımladı.'], ['Günümüz', 'Terim popüler kültürde yaşamaya devam ediyor; resmî coğrafi sınırları yok.'] ],
    evidence: [ ['Gerçek', 'Bölgede gemi ve uçak kazaları yaşandı.'], ['Coğrafi risk', 'Fırtınalar, Gulf Stream ve sığlıklar seyir riskleri oluşturur.'], ['Resmî değerlendirme', 'NOAA olağanüstü kayboluş sıklığına dair kanıt olmadığını belirtiyor.'], ['Efsane', 'Pusulaların ve araçların doğaüstü güçlerle kaybolduğu iddiaları doğrulanmadı.'] ],
    locationNote: '“Bermuda Üçgeni”nin resmî sınırları yoktur. Popüler anlatıda Bermuda, Florida’nın güneyi ve Porto Riko arasında yaklaşık bir üçgen çizilir; harita bir bölgeyi temsilen gösterir.',
    sources: [ ['NOAA Ocean Service — What is the Bermuda Triangle?', 'Bölgenin coğrafi statüsü, çevresel riskleri ve kayboluşların sıklığı hakkındaki resmî değerlendirme.', 'https://oceanservice.noaa.gov/facts/bermudatri.html'] ]
  },
  {
    id: 'lost-colony-roanoke', number: '018', title: 'Roanoke Kolonisi: Haritadan Silinen Yerleşim', shortTitle: 'Roanoke Kolonisi', country: 'ABD', region: 'North Carolina · Outer Banks', place: 'Roanoke Island, Outer Banks, North Carolina, ABD', category: 'Kayboluşlar', tags: ['koloni', 'tarih', 'kayıp yerleşim'], year: '1587–1590', date: '1590’da terk edilmiş bulundu', status: 'Koloninin akıbeti kesin değil', statusType: 'open', confidence: 'Koloni ve kazı bulguları belgeli · Sonraki akıbet belirsiz',
    coords: { lat: 35.887, lon: -75.66 }, image: u('photo-1500530855697-b586d89ba3ee'), imageLabel: 'Outer Banks kıyılarını temsil eden atmosfer fotoğrafı', reading: '8 dk',
    dek: 'John White 1590’da adaya döndüğünde yerleşim boştu. Bir direğe kazınmış “CROATOAN” kelimesi dışında açıklayıcı bir mesaj yoktu. İngiliz kolonistlerin nereye gittiği hâlâ tarihçilerin araştırdığı sorulardan biri.',
    opening: '1587’de İngiltere’den gelen bir grup yerleşimci, bugünkü North Carolina kıyılarındaki Roanoke Adası’nda yeni bir koloni kurmaya çalıştı. Aralarında çocuklar da vardı. Koloninin valisi John White, malzeme ve destek getirmek için İngiltere’ye geri döndü. Savaş ve lojistik sorunlar dönüşünü geciktirdi. 1590’da adaya ulaştığında ise koloniden geriye neredeyse hiçbir şey kalmamıştı.',
    sections: [
      { heading: 'Boş evler ve tek kelimelik iz', paragraphs: [
        'White’ın bulduğu yerleşim terk edilmişti. Evler ve savunma yapıları sökülmüş gibi görünüyordu. Bir ağaca veya direğe “CRO” harflerinin kazındığını, yakınındaki bir palisade üzerinde ise “CROATOAN” yazdığını bildirdi. Bu kelime, yakındaki Croatoan Adası ve orada yaşayan yerli topluluklarla bağlantılıydı.',
        'White, önceden kararlaştırıldığı üzere tehlike varsa Malta haçı işareti bırakılmasını bekliyordu; böyle bir işaret görmedi. Bu durum, kolonistlerin belki de yakındaki bir yerli topluluğa katılmak üzere ayrıldıkları ihtimalini güçlendirdi.'
      ]},
      { heading: 'Nereye gittiler?', paragraphs: [
        'Bir teori, kolonistlerin Croatoan halkıyla birleştiğini veya yardım aramak için başka bir bölgeye geçtiğini öne sürüyor. Arkeolojik kazılar ve yerli sözlü tarihleri bu ihtimalleri araştırdı; ancak tüm koloniyi tek bir yerde kesin biçimde tanımlayan kanıt bulunmuş değil.',
        'Hastalık, açlık, çatışma veya farklı gruplara dağılma gibi açıklamalar da değerlendirildi. Tek bir kesin senaryo üzerinde uzlaşma yok.'
      ]},
      { heading: 'Kayıp koloni efsanesi', paragraphs: [
        'Roanoke hikâyesi zamanla “kolonideki herkes bir gecede yok oldu” biçiminde anlatıldı. Tarihî kayıtlar ise John White’ın dönüşte bulduğu terk edilmiş yerleşimi ve CROATOAN yazısını gösteriyor. Kolonistlerin kesin olarak öldürüldüğü ya da doğaüstü biçimde kaybolduğu kanıtlanmış değil.',
        'Bu dosyanın en değerli yanı, tek bir kelimenin yüzyıllar boyunca tarihçileri, arkeologları ve yerel toplulukları aynı sorunun peşinden sürüklemesi.'
      ]}
    ],
    people: [ { name: 'John White', role: 'Koloni valisi; İngiltere’ye gidip 1590’da geri döndü' }, { name: 'Eleanor Dare', role: 'Kolonistlerden biri; Virginia Dare’in annesi' }, { name: 'Virginia Dare', role: 'İngiliz yerleşiminde doğan ilk İngiliz çocuk olarak bilinir' }, { name: 'Croatoan topluluğu', role: 'Adanın yerli halkı; kolonicilerin katılmış olabileceği topluluk' } ],
    timeline: [ ['1587', 'İkinci Roanoke kolonisi adaya yerleşti.'], ['1587 sonu', 'John White destek ve erzak için İngiltere’ye döndü.'], ['1588–1590', 'Savaş ve deniz koşulları nedeniyle dönüş gecikti.'], ['1590', 'White adaya döndüğünde koloni terk edilmişti; CROATOAN yazısını buldu.'], ['Günümüz', 'Arkeolojik ve tarihî araştırmalar olası yerleşim izlerini inceliyor.'] ],
    evidence: [ ['Belgeli', 'John White’ın 1590’da terk edilmiş yerleşime dönüşü.'], ['Belgeli', 'CROATOAN yazısının kayda geçirilmesi.'], ['Olası açıklama', 'Kolonistlerin Croatoan halkına katılması veya başka yere göç etmesi.'], ['Belirsiz', 'Yerleşimcilerin tümünün nihai akıbeti.'] ],
    locationNote: 'Roanoke Island, North Carolina’nın Outer Banks kıyı bölgesinde, bugünkü Manteo yakınındadır. Fort Raleigh National Historic Site, koloninin tarihini anlatan başlıca ziyaret alanıdır.',
    sources: [ ['National Park Service — Fort Raleigh National Historic Site', 'Roanoke kolonilerinin tarihî bağlamı ve arkeolojik alan.', 'https://www.nps.gov/fora/learn/historyculture/index.htm'] ]
  }
];

export const collections = [
  { id: 'lost', title: 'Geride İz Bırakmadan', intro: 'Bir gemi, bir ada, bir çiftlik… İnsanların veya toplulukların akıbetinin belirsiz kaldığı dosyalar.', ids: ['flannan-isles','isdal-woman','mary-celeste','dyatlov-pass','lost-colony-roanoke'], accent: 'blue' },
  { id: 'sky', title: 'Gökyüzünde Ne Vardı?', intro: 'Işıklar, tanık raporları ve UFO anlatıları. Belge ile yorumu yan yana oku.', ids: ['roswell','rendlesham','hessdalen-lights','marfa-lights'], accent: 'red' },
  { id: 'haunt', title: 'Perde Arkasındaki Sesler', intro: 'Hayalet anlatıları, yerel efsaneler ve paranormal olduğu iddia edilen olaylar.', ids: ['enfield-poltergeist','mothman','bhangarh-fort'], accent: 'gold' },
  { id: 'archive', title: 'Arşivde Kalanlar', intro: 'Tarihî kayıtları, soruşturma raporları ve bilimsel çalışmaları izlenebilen dosyalar.', ids: ['hinterkaifeck','lead-masks','max-headroom','nazca-lines','taos-hum','bermuda-triangle'], accent: 'green' }
];

export const findCase = (id) => cases.find((item) => item.id === id);
