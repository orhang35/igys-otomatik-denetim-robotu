# YEĞİTEK / İGYS — E-İçerik Senaryo Denetleme Robotu

Tamamen tarayıcı tabanlı (client-side), sunucu kurulumu ve derleme aracı gerektirmeyen, 3D etkileşimli arayüze sahip **YEĞİTEK / İGYS E-İçerik Senaryo Denetleme Robotu**.

## Özellikler

- **İstemci Taraflı Çalışma & Paylaşılabilirlik:** Harici backend gerektirmez; herkes kendi Google Gemini API anahtarını girip doğrulayarak (`localStorage` üzerinde yerel saklama) güvenle kullanabilir.
- **Dinamik Gemini Model Keşfi:** API bağlantısı kurulduğunda hesabınızın erişebildiği aktif `gemini-*` modelleri (`gemini-3.8-flash`, `gemini-2.5-flash`, `gemini-2.5-pro` vb.) otomatik olarak listelenir.
- **Adım Adım Denetim Akışı:** Kademe (İlkokul / Ortaokul / Lise) → Dinamik MEB Müfredat Dersleri → Uzmanlık Rolü → Dosya Yükleme (`.pdf` ve `.docx`).
- **Doğrudan Çok Modlu PDF (Vision + OCR) ve Word Desteği:** 14 MB'a kadar olan tüm PDF dosyaları (görsel/taranmış PDF'ler dâhil) doğrudan Gemini'nin çok modlu PDF motoruyla; Word (`.docx`) belgeleri ise `mammoth.js` ile yerel olarak çözümlenir.
- **Resmi İGYS Kriter Eşleşmeleri (`kriterler.js`):** 8 bölüm ve 96 kriter kodu (`1.1.1` – `8.6.1`) uzmanlık alanlarına ve **Tam Değerlendirme (Bütün Uzmanlık Alanları)** seçeneğine eşleştirilmiştir.
- **3D Revizeler Paneli ve Dışa Aktarma:** Yapısal revize kartları veya yeşil **UYGUNDUR** onay rozeti; tek tıkla **Kopyala**, **Word (`.doc`) İndir** ve **Metin (`.txt`) İndir**.
