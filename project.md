# Talkty web sitesi — proje belgesi

Talkty iOS uygulamasının (ayrı, private repo: `../talkty`) tanıtım, destek ve gizlilik sayfaları. GitHub Pages ile yayınlanır.
Bu belge siteyi sıfırdan bugünkü haline getirecek kadar eksiksiz tutulur; her değişiklik aynı turda buraya işlenir.

## Yayın

- Repo: `https://github.com/git-muhammedunal/talkty-website` (**public**; ücretsiz hesapta Pages yalnız public repodan yayınlanır,
  uygulama kodu private repoda kalır).
- Pages ayarı: Settings → Pages → Source "Deploy from a branch" → `main` / `/ (root)`.
- Adresler:
  - Ana sayfa: `https://git-muhammedunal.github.io/talkty-website/`
  - Gizlilik (App Store Privacy Policy URL, uygulamadaki `TalktyLegal.privacyPolicyURL`): `…/privacy.html`
  - Destek (App Store Support URL): `…/support.html`
  - Pazarlama URL'si (isteğe bağlı): ana sayfa
- `.nojekyll`: Jekyll işlemesi kapalı, dosyalar olduğu gibi sunulur.
- Önbellek: Pages `max-age=600` verir. `style.css` ve `slider.js` bağlantılarında sürüm eki var (`?v=4`); CSS/JS değişince beş dosyada (4 sayfa + `tools/privacy.template.html`) sayı bir artırılır. Tarayıcıda eski görünürse ⌘⇧R.
- Derleme adımı yok; düz HTML + tek CSS. Push sonrası Pages 1–2 dakikada güncellenir.

## Dosya yapısı

```
index.html            ana sayfa (tanıtım)
support.html          destek: e-posta kutusu + sık sorulanlar
guide.html            kılavuz: Talkty'de neler var, nasıl kullanılır
privacy.html          gizlilik politikası — ELLE DÜZENLENMEZ, tools/ ile üretilir
assets/style.css      ortak stil
assets/logo.png       512 px, TalktyLogo.png'den (köşeleri yuvarlak)
assets/apple-touch-icon.png  180 px, AppIcon.png'den
assets/favicon.png    64 px, TalktyLogo.png'den
assets/screens/*.jpg  App Store görselleri (01-konusma, 02-bugun, 03-kelime, 04-okuma, 05-tamamlama), ~/Desktop/talkty-app-store/yuklenecek-1206x2622/'den 599×1304 JPEG %78 (105–135 KB)
assets/slider.js      ana sayfa ekran kaydırıcısı
tools/build_privacy.py       privacy.html üretici
tools/privacy.template.html  gizlilik sayfası iskeleti
.nojekyll
```

## Gizlilik sayfası (kaynak: talkty `docs/16-gizlilik.md`)

Metnin tek kaynağı uygulama reposundaki `docs/16-gizlilik.md` alıntı bloğudur (uygulama içi `PrivacyPolicyContent` ile birebir).
Gizlilik metni değişince:

```sh
python3 -I tools/build_privacy.py ../talkty/docs/16-gizlilik.md tools/privacy.template.html > privacy.html
```

Betik: ilk alıntı satırından başlık ve "Son güncelleme" tarihini alır; `**N. Başlık.**` → `<h2>`, `• ` satırları → `<ul>`,
boş alıntı satırı → paragraf sonu, art arda satırlar → `<br>`, `**…**` → `<strong>`, destek e-postası → `mailto:` bağlantısı.
Ortaya 16 numaralı bölüm + "İletişim" çıkar.

## İçerik kaynakları

- Ana sayfa: talkty `docs/24-tanitim-icerikleri.md` §24.7, şu düzeltmelerle (8 Ara 2026; uygulamanın son haline göre):
  "Konuş, dinle, oku, yaz" → "Konuş, dinle, oku" (Yazma 2 Ara'da kalktı); "Beş temel mod" → "Dört temel mod";
  "tamamen cihazında" / "Yapay zeka cihazında çalışır" → "Apple Intelligence ile" (PCC kullanılıyor, §16 28 Kas notu);
  "hazır bir listeden gelmez … üretilir" → "seviyene ve seçtiğin konuya göre hazırlanır" (artık katalog var);
  Pro listesine Hikayeler eklendi. Düğme "Yakında App Store'da" (pasif); App Store kimliği alınınca gerçek bağlantıyla değiştirilir.
- Kılavuz (`guide.html`, 8 Ara 2026): kaynak uygulamadaki Kullanım kılavuzu ekranı (talkty `Talkty/Features/Settings/UserGuideView.swift`): Başlarken, Modlar, Tekrar, Talkty Pro, Widget'lar, Cihaz hazırlığı, Sık sorulanlar metinleri neredeyse birebir (noktalı virgüllü uzun cümleler noktayla bölündü; Nasıl Söylerim? kotası `HowToSayFreeQuota.limit` = 5; Pro listesine "bütün karakter sesleri ve Private Cloud Compute ile daha akıllı yanıtlar" eklendi; Cihaz hazırlığına iOS 27 / Apple Intelligence / Gemini satırı ve Menü → Cihaz uygunluğu yolu). Üstte "Talkty'de neler var?" kutucukları (11 adet: Konuşma #5856d6, Kelimeler #af52de, Tamamlama #007aff, Okuma #30b0c7, Defterim #34c759, Bugün #ff9500; Pro olanlar Senaryolar, Nasıl Söylerim?, Hikayeler, Sınav, Dinle sonra çalış altın #c9a227 + PRO rozeti), 4 px renkli üst kenar, `minmax(150px, 1fr)` ızgara (telefonda 2 sütun). Başlık altında bölümlere atlayan hap bağlantılar (`.toc`). **Uygulamadaki kılavuz metni değişince bu sayfa elle güncellenir.**
- Destek: talkty `docs/17-app-store.md` "Destek URL'si" metni + §24.10 SSS birleştirildi; "İnternet gerekiyor mu?" yanıtı
  PCC'ye göre yeniden yazıldı ("Zorunlu değil…"), Hikayeler eklendi, "Satın alımımı nasıl geri yüklerim?" ayrı soru.

## Görünüm

- Apple tarzı sade tek sütun, en fazla 760 px; sistem yazı tipi (`-apple-system`), 17 px gövde.
- Renkler (açık / koyu, `prefers-color-scheme` ile kendiliğinden): zemin #ffffff / #000000, kart #f5f5f7 / #1c1c1e,
  metin #1d1d1f / #f5f5f7, ikincil #6e6e73 / #a1a1a6, çizgi #d2d2d7 / #38383a, vurgu (Talkty Mavisi) #0066cc / #2997ff.
- Yapışkan üst çubuk (52 px, bulanık zemin): logo + "Talkty", sağda Ana sayfa · Kılavuz · Destek · Gizlilik (geçerli sayfa kalın; 480 px altında "Ana sayfa" gizli, logo ana sayfaya gider).
- Ana sayfanın kart listesinin sonunda kılavuza giden bağlantı kartı ("Talkty'de neler var, nasıl kullanılır?", mavi "Kılavuza göz at ›"); destek sayfasının alt başlığında da Kılavuz bağlantısı.
- Ana sayfa: 128 px logo (başlık ve alt başlık `text-wrap: balance`), başlık "Her gün biraz İngilizce pratik yap.", alt başlık ("…Bildiğin İngilizceyi konuşarak, dinleyerek ve okuyarak pekiştir. Apple Intelligence ile çalışır."), sekme başlığı "Talkty: İngilizce pratik uygulaması", düğme, altı kart (18 px köşe).
- Ekran kaydırıcısı (slider; 8 Ara 2026'da şeritten çevrildi): başlık bloğu ile kartlar arasında, `.wrap` dışında (en fazla 1100 px, kenarları %8 maskeyle solar). Etkin görsel ortada, 260 px (640 px altında 66vw), tam opak; komşular %45 opak ve %90 ölçekli, 20 px (telefonda 12 px) aralık, 24 px köşe, gölge. Yatay scroll-snap; altında ‹ · noktalar · › (36 px yuvarlak ok düğmeleri; etkin nokta 22 px geniş, vurgu renginde). `assets/slider.js`: 4 sn'de bir kendiliğinden ilerler, sondan başa döner; fare üstündeyken, sekme gizliyken durur; ok, nokta, komşu görsele tıklama, klavye ←/→ ya da dokunup kaydırma kendiliğinden geçişi kapatır; `prefers-reduced-motion` açıksa kendiliğinden geçiş ve yumuşak kaydırma yok. İlk görsel hemen, kalanlar `loading="lazy"`; alt metinleri görselin başlığı.
- Alt bilgi: "© 2026 Muhammed Ünal" · e-posta · Kılavuz · Destek · Gizlilik.

## Karar kaydı

- **8 Ara 2026:** Kılavuz sayfası eklendi (kullanıcı: "Talkty'de neler var, nasıl kullanılır gibi içerikler eklensin"). Ayrı sayfa seçildi, ana sayfa tanıtım olarak kısa kalsın diye; metin uygulama içi kılavuzdan alındı ki site ile uygulama aynı şeyi söylesin.

- **8 Ara 2026:** ekran şeridi kaydırıcıya (slider) çevrildi (kullanıcı isteği). Oklar önce görsellerin iki yanındaydı, komşu görselin üstüne bindiği için noktaların iki yanına alındı.

- **8 Ara 2026:** ana sayfaya App Store görselleri eklendi (kullanıcı onayı). Neden: sayfada uygulamayı gösteren görüntü yoktu; görsellerde başlık ve cihaz çerçevesi hazır. Asıllar (~1,2 MB) yerine küçültülmüş JPEG. Uygulama arayüzü değişince App Store görselleriyle birlikte burada da yenilenir.

- **8 Ara 2026:** sitede uzun tire (—) kullanılmaz (kullanıcı: yapay zeka yazısını çağrıştırıyor); yerine nokta, iki nokta ya da virgül. Ana sayfadaki üç tire kaldırıldı (sekme başlığı, alt başlık, "Seviyene göre" kartı). Gizlilik metninde tire yok.

- **8 Ara 2026:** başlık "İngilizceni konuşarak pratik yap." → "Her gün biraz İngilizce pratik yap." (kullanıcı: önceki cümle devrik/akışsız; aday "Her gün biraz konuşarak İngilizce pratik yap" uzun bulundu, "konuşarak" alt başlıkta ve ilk kartta zaten var). Alt başlıktan "her gün" tekrarı çıktı.

- **8 Ara 2026:** başlık "İngilizceyi konuşarak öğren." → "İngilizceni konuşarak pratik yap." (kullanıcı: uygulamanın ana amacı pratik yapmak, öğretmek değil; hedef kitle İngilizceyi bilen ama konuşurken takılan, talkty §24.1). Alt başlık ve sekme başlığı da pratiğe göre.

- **8 Ara 2026:** ilk push; Pages kullanıcı tarafından açıldı (bu makinede `gh` yok); dört adres 200 döndü. Uygulamadaki gizlilik adresi bu siteye geçti.

- **8 Ara 2026:** Gizlilik/destek sitesi Google Sites yerine GitHub Pages. Neden: yeni Google Sites HTML içe aktarmıyor
  (yalnız iframe içinde gömme; kaydırma, mobil ölçek, bağlantı sorunları), her metin değişikliğinde elle kopyalamak gerekiyordu.
  Reddedilen: Google Sites'ta elle kurmak; private repodan Pages (GitHub Pro gerekir). Netlify/Cloudflare Pages de uygundu,
  repo zaten GitHub'da olduğu için Pages seçildi.
- **8 Ara 2026:** Yalnız Türkçe (uygulama ve gizlilik metni Türkçe). Gerekirse ileride `en/` altında İngilizce sürüm.
- **8 Ara 2026:** CSS düzeltmesi — `.doc` yalnız üst/alt boşluk verir; önce `padding` kısaltması `.wrap`'ın 22 px yan boşluğunu eziyordu
  (telefonda metin kenara yapışıyordu).
- **9 Ara 2026:** Cihaz satırlarından iPad çıktı (`index.html` gereksinimler, `support.html` SSS, `guide.html`): Talkty 1.0 yalnız iPhone gönderiliyor (talkty §17 "1.0 yalnız iPhone"). iPad güncellemeyle gelince geri eklenir.
- **10 Ara 2026:** `privacy.html` yeniden üretildi (talkty §16, son güncelleme 10 Aralık 2026): App Store 5.1.1(i)/5.1.2(i) reddi sonrası Gemini kullanım amacı (bölüm 5), ücretsiz/ücretli katman farkı ve "Üçüncü tarafla paylaşım ve koruma" paragrafı (bölüm 6), "yalnız açık izninizle" (bölüm 11). Commit 7030c15.
