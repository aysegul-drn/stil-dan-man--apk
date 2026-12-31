# Stil Danışmanı · Android ve Cursor yol haritası

## 4.0 · Fotoğraflı kabin

FASHN VTON 1.5, bilgisayarda deneme, USB üzerinden Android bağlantısı ve Kaggle defteri eklendi. Gerçek telefonda bağlantı ve dokunmatik kontrolü bekliyor.

## 3.0 · Değişen kombinler

Tarz, ana renk, parça sabitleme, görsel paleti ve Pin açıklamasına göre öneriler eklendi. Canlı Pinterest erişimi için onaylı uygulama ve entegrasyon testi bekleniyor.

## 2.0 · StyloAI

Altı sekme, yerel profil, fotoğraf seçici, temsili önce/sonra kabini, ürün karşılaştırma ve çevrimdışı stil rehberi eklendi. Ayrıntılı form ve eski gardırop korundu. Cihazda güncelleme, fotoğraf seçimi ve dokunmatik kullanım ayrıca doğrulanmalı.

## 1.0 · Çevrimdışı ilk sürüm

İlk sürümde Java WebView yerel HTML, CSS ve JavaScript dosyalarını gösterir. Sunucuya, üyeliğe ve API anahtarına ihtiyaç duymaz. Uygulama ilk açılışta ağdan dosya indirmez. Ürün ve mağaza bağlantıları harici tarayıcıda açılır.

| Plan | Durum |
| --- | --- |
| 0 · Hazırlık | Cursor çalışma alanı, Node testleri ve APK derleme komutu hazır. |
| 1 · Kimlik | Tek cihazda yerel kullanım var. Hesap ve sunucu sonraki sürüme kaldı. |
| 2 · Profil | Göğüs, bel ve basen çevreleri isteğe bağlı saklanır. Fotoğraf işlenmez. |
| 3 · Ürün | Android metin paylaşımı, bağlantı ve elle düzenlenen XS–3XL giysi ölçüleri var. Görsel okuma yok. |
| 4 · Uyum | Kategori, duruş ve esnekliğe göre puan, alternatif beden ve bölgesel farklar gösterilir. |
| 5 · Sanal giydirme | Henüz uygulanmadı. |
| 6 · Gardırop | Rapor kaydetme, favoriler, silme, renk ve kategoriye göre üç öneri var. |
| 7 · Test | Motor ve uygulama akışı için otomatik testler var. Fiziksel cihaz ve mağaza yayını bekliyor. |

## Puan nasıl hesaplanır?

Giysi çevresinden vücut çevresi çıkarılır. Dar kesimde hedef esnek kumaşta −1 cm, diğerinde 0 cm olur. Standart duruşta +2, bol duruşta +7 cm hedeflenir. Eksik çevre için esnek kumaşta 3 cm tolerans vardır. Hedefe mutlak uzaklığa toleransın altındaki eksikliğin iki katı eklenir. En yüksek kaybın %60'ı ve ortalama kaybın %40'ı toplanır. Sonuç altıyla çarpılıp 100'den çıkarılır, sıfırın altına düşürülmez. Bu bir yaklaşık sıralama puanıdır. Marka doğruluğu veya başarı olasılığı göstermez.

## Sonraki çalışmalar

- Android 8 ve 15 üzerinde paylaşım, klavye, geri tuşu, çevrimdışı açılış, yeniden başlatma ve veri silmeyi doğrula.
- Marka tablosunda bulunmayan bedenleri devre dışı bırakma ve farklı adlandırmaları destekle.
- Sunucu gerektiğinde önce OpenAPI sözleşmesini, ardından FastAPI katmanını ve Kotlin/Compose geçişini planla.
- Görsel işleme öncesinde yetişkin doğrulaması, açık rıza, özel depolama, silme ve sağlayıcı lisansını değerlendir. Fotoğrafları ve ölçüleri loglama.
- Mağaza yayını için ayrı imza, erişilebilirlik testleri ve gizlilik incelemesi yap.

