# 26 Kasım 2026 güncellemesi

Mevcut tek sayfalı uygulama korunmuştur. `APP_DATA` içindeki meal ve sure verileri değiştirilmemiştir. Yedek: `backup/pre-update-2026-11-26`, başlangıç commit'i `d2ee22564b3ddd85f5f0944e63dbe34a3d13cdba`.

Eklenenler: iki uçta isimli sure geçişleri, seçilen sıranın kaydı, yatay kaydırma, tarayıcıda otomatik konum ve ayet bazında yüzde, kişisel notlar, gece modu, çok kelimeli arama ve `53:4` biçiminde ayete gitme. Yer imi eklerken önceki işaretlerin temizlenmesi düzeltildi. Eski depolama anahtarı ve alanlar korunur; ilk güncellemede cihaz içinde ek durum kopyası alınır. Mevcut dışa aktarma kişisel notları da kapsar.

## Kaynak ve telif sınırları

Diyanet Kur’an Yolu tefsiri ve Quranic Arabic Corpus için ayete bağlı dış bağlantılar sunulur; içerikleri kopyalanmaz. Bağlantılar yalnızca kullanıcı açtığında yüklenir. Kaynağın kendi Rowad dipnotları ayrı açılır bölümde gösterilir. Mevcut Rowad erişimi ve Elmalılı arşivi korunur. Elmalılı nüshasının yayınevi/dizgi kaynağı önceki uygulamada olduğu gibi doğrulanmamıştır; tüm mevcut içeriğin telif uygunluğu bu güncellemeyle onaylanmış değildir.

Uygulama içinde tam tefsir karşılaştırması, tüm ayetler için nüzul sebebi/tarihsel bağlam ve konuşan–muhatap–hakkında konuşulan kişi açıklamaları, yerleşik kelime/kök veri tabanı henüz sunulmaz. Bunlar için güvenilir kaynak, kullanım izni ve ayet düzeyinde içerik doğrulaması gerekir. Dış bağlantılar bu özelliklerin tam uygulama içi karşılığı değildir.

## Gizlilik

Notlar ve okuma geçmişi yalnızca localStorage içindedir; yeni kod bunları sunucuya göndermez. Yeni analiz/telemetri eklenmedi. Mevcut Rowad isteği üçüncü taraf QuranEnc sunucusuna sure numarasıyla gider. Dış kaynakları açmak ilgili hizmetlere normal bağlantı kurulmasına neden olur. Tarayıcı verileri temizlenirse yerel kayıtlar kaybolabilir; mevcut yedek indirme kullanılmalıdır. Aynı GitHub Pages adresi korunmalıdır; farklı alan adına geçiş yerel kayıtları taşımaz.

## Doğrulama

`node tests/check.cjs`: meal verisi birebir aynı; JavaScript sözdizimi; her iki 114 sure sıralaması; eski depolama anahtarı; yer imlerini koruma; ek kodda ağ gönderimi bulunmaması.

Chrome önizlemesinde Alak→Kalem (nüzul), Kalem→Mülk (Mushaf), kişisel notun yeniden yükleme sonrası korunması ve gece modunun kalıcılığı doğrulandı. Gerçek Android cihazında dokunma/kaydırma ve mobil görünüm henüz doğrulanmadı. Önizleme ortamında bağımsız Playwright başlatılamadı; kontroller mevcut Chrome önizlemesi üzerinden yapıldı.

## Sonraki yararlı geliştirmeler

İzinli tefsir içerikleriyle kaynak/yorum bazında karşılaştırma; doğrulanmış Arapça morfoloji veri kümesi; cihazlar arasında kullanıcının seçtiği şifreli yedek aktarımı; açık izin durumuna göre çevrimdışı/PWA desteği.
