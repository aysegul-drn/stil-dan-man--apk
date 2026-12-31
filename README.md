# stil-dan-man--apk

## StyloAI 4.0 · Stil Danışmanı

[Android APK dosyasını indir](https://github.com/aysegul-drn/stil-dan-man--apk/raw/refs/heads/main/StilDanismani.apk)

Android 8.0 ve üzeri için kişisel deneme sürümü. Güncel Android Sistem WebView kullanın. APK geliştirme anahtarıyla imzalanır. Google Play yayın paketi değildir.

## Fotoğrafta dene · 4.0

[Önceden eğitilmiş FASHN VTON 1.5](https://github.com/fashn-AI/fashn-vton-1.5) ile kişi ve giysi fotoğrafından tek açılı bir görüntü üretir. Desen, yazı ve vücut hatlarında hata olabilir. Sonuç döndürülebilir 3B model veya beden ölçümü sağlamaz. [Ağırlıklar](https://huggingface.co/fashn-ai/fashn-vton-1.5) ve yardımcı modeller bilgisayarda tutulur. APK tek başına yapay zekâ işlemini çalıştırmaz.

### Windows ve Cursor

1. StyloAI.code-workspace dosyasını açın. Yeni bilgisayarda Python 3.12, Git ve güncel NVIDIA sürücüsü kullanın. Terminalde bir kez `py -3.12 kabin.py install` çalıştırın. Python 3.12 varsayılan ise Cursor görevlerinden **Stylo • Modeli kur** da kullanılabilir. Birkaç GB indirme yapılır. `python kabin.py check` ağırlıkları doğrular ve eksikleri indirir.
2. Telefonsuz kullanım için **Kabin.cmd** dosyasına çift tıklayın veya **Stylo • Bilgisayarda dene** veya `python kabin.py pc` ile pencereyi açın. Önden çekilmiş, kolların gövdeyi kapatmadığı aydınlık bir fotoğraf ve tek giysi seçin. Kategoriyi ve giysinin manken üzerinde mi düz zeminde mi olduğunu belirtin.
3. Telefon için Android SDK Platform Tools gerekir. APK'yı kurun. Yalnızca güvendiğiniz bilgisayarda USB hata ayıklamaya izin verin. Tek telefonu veri kablosuyla bağlayın. **Stylo • Telefonu bağla** veya `python kabin.py` çalıştırın. Terminali açık tutun.
4. Profil fotoğrafınızı ekleyin. Kabin'de giysi görselini, türünü ve kategorisini seçin. USB bölümünde terminaldeki 16 karakterlik oturum kodunu girin. İşleme onayını verip **Fotoğrafta dene** seçeneğine dokunun. Sonucu kaydırarak karşılaştırın.
5. Bitince Ctrl+C ile hizmeti durdurun ve USB hata ayıklamayı kapatın. Hizmet yalnızca 127.0.0.1:8765 üzerinde çalışır. USB modunda görseller bilgisayarda bellekte işlenir. Eşleştirme kodunu paylaşmayın.

Windows kurulumunda poz analizi CPU üzerinde çalıştığından ONNX Runtime'ın CPU paketi kullanılır. Bu nedenle pip check, ana paketin bildirdiği onnxruntime-gpu bağımlılığını eksik gösterebilir.

### İsteğe bağlı Kaggle denemesi

[StyloAI-Kaggle.ipynb](StyloAI-Kaggle.ipynb) dosyasını özel bir Kaggle Notebook olarak içe aktarın. GPU ve interneti açıp hücreleri sırayla çalıştırın. Önce örnekleri deneyin. Kaggle'a yüklediğiniz görüntüler o hizmetle paylaşılır. Sonucu indirip uygulamada içe aktarabilirsiniz. USB için Kaggle hesabı gerekmez.

Sunucu testlerini kurulumdan sonra PowerShell'de `.\.vton\Scripts\python.exe -m unittest test_tryon` ile çalıştırın.

## Kombinler · 3.0

Ürün sekmesinde bir fotoğraf seçin veya bağlantı yapıştırın. Otomatik önerilen ana rengi ve türü kontrol edip **Bu parçayla kombin yap** düğmesine dokunun. Fotoğraftan yalnızca orta alanın rengi alınır. Tür tahmini dosya adı veya URL kelimelerine dayanır.

- Kabin her açıldığında öneriler değişir. Otomatik değiştir seçeneği açıkken sabitlenmeyen parçalar 12 saniyede bir yenilenir. Günlük, ofis, spor veya davet seçin. Sabitle ile parçayı koruyup Yeni kombin ile diğerlerini değiştirin. Tarz değişikliği sabitlemeleri sıfırlar.
- Pinterest araması yalnızca parça türü, renk, tarz ve koleksiyon tercihini tarayıcıya gönderir. Fotoğraflar ve ölçüler cihazda kalır. Beğendiğiniz Pin açıklamasını paylaşın veya Pinterest’ten ilham al bölümünde ekran görüntüsü seçin. Uygulama üç bölgeden renk alır. Bunları elle düzeltmek mümkündür. Bağlantı tek başına Pin içeriğini getirmez.
- Kaydedilen son 50 set Gardırop bölümündedir. Mağaza bağlantıları arama açar. Ürün mevcudiyeti doğrulanmaz.

### İsteğe bağlı Pinterest verileri

Dağıtılan APK'da canlı Pinterest servisi yoktur. Onaylı Partner Search erişimi bulunan geliştiriciler PINTEREST_ACCESS_TOKEN ortam değişkenini yalnızca derleme bilgisayarında tanımlayıp `node sync-pinterest.js` ardından `node build.js` çalıştırabilir. Bu işlem katalog türlerine göre arama yapar, Pin açıklamalarından yerel katalogla eşleşen terimleri pins.js dosyasına kaydeder. Gizli anahtar APK'ya konmaz. Canlı erişim olmadan yalnızca örnek API yanıtıyla test edilmiştir.

## 2.0 sürümü

Önceki sürümle aynı uygulama kimliği ve imza kullanılır. Eski uygulamayı kaldırmadan güncelleyin. Önceki raporlarınıza Gardırop → Kayıtlı ayrıntılı raporlarım bölümünden ulaşabilirsiniz.

- Profilim bölümündeki örnek ölçüleri güncelleyin. Kadın, erkek veya unisex koleksiyonunu seçin.
- Ürün ekranından örnek parçaları inceleyin. Bağlantılar kaydedilir, ekran görüntüsü elle karşılaştırma için gösterilir.
- Rapor ve Kabin ekranlarında beden tavsiyesini, önce/sonra kaydırıcısını ve kombinleri inceleyin.
- Kabin, model sonucu gelene kadar örnek çizim gösterir. Stil rehberi yerel kurallarla çalışır. Profil fotoğrafı yetişkin onayıyla cihazda saklanır. İzni kaldırmak fotoğrafı siler.

## İlk deneme

1. Ürün sekmesinden **Giysi ölçülerini elle karşılaştır** bağlantısına dokunun. Elbise seçip göğüs 88, bel 70, basen 94 cm girin.
2. Standart duruşu seçin ve **Bedenimi bul** düğmesine dokunun. Örnek tabloda M görünür.
3. Gerçek ürün için **Giysi ölçülerini düzenle** bölümüne giysinin tam çevrelerini yazın. Yalnızca en verilmişse ikiyle çarpın. Marka tablolarındaki vücut ölçülerini giysi çevresi olarak kullanmayın.
4. Raporu gardıroba kaydedin. Sonradan favori yapabilir veya silebilirsiniz. Android paylaşım menüsünden metin ve ürün bağlantısı alabilirsiniz.

Ürün sayfaları otomatik okunmaz. Rapor tahminidir. Profil ve favoriler bu cihazda saklanır. Ayrıntılı formdaki ölçüleri hatırlama isteğe bağlıdır. Kaydedilen raporlar cihazdaki WebView alanında tutulur. Uygulama kaldırıldığında veriler silinebilir.

## Cursor ile çalışma

Depoyu klonlayın veya GitHub Code → Download ZIP ile indirip açın. Cursor içinde **File → Open Workspace from File** ile **StyloAI.code-workspace** dosyasını seçin. Terminali proje kökünde açın.

| İşlem | Komut |
| --- | --- |
| Yerel önizleme | `node preview.js` |
| Testler | `node --test fit.test.js flow.test.js stylo.test.js outfits.test.js` |
| APK oluşturma | `node build.js` veya Ctrl+Shift+B |

Önizleme için http://127.0.0.1:4173 adresini açın. Dosyaları düzenledikten sonra sayfayı yenileyin. Ctrl+C sunucuyu kapatır. Android paylaşımı sadece telefonda çalışır.

Windows, Node.js 20+, JDK 17, Android SDK Platform 35 ve Build Tools 35.0.0 gerekir. SDK varsayılan konumunda değilse ANDROID_HOME ayarlayın. npm install gerekmez. Yeni APK **build/StilDanismani.apk** konumuna yazılır. Kök dizindeki APK son paylaşılan sürümdür. Başka bilgisayarda derlenen farklı imzalı APK mevcut kurulumun üzerine kurulamaz. Özel anahtarı depoya koymayın.

## Geliştirme

Ana arayüz index.html, ui.css ve stylo.js, ayrıntılı form detay.html, style.css, bridge.js ve app.js, beden hesabı fit.js, Android kabuğu Main.java içindedir. Ayrıntılar için [yol haritasına](YOL-HARITASI.md) bakın.

