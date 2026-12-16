# VYORA — ilk sürüm

Bu başlangıç paketi, Supabase ile e-posta üyeliği/girişi ve metin gönderisi akışı sağlayan basit bir web uygulamasıdır.

## Kurulum özeti
1. Supabase'te ücretsiz proje oluştur: https://supabase.com/dashboard
2. SQL Editor > New query bölümünde `supabase.sql` içeriğini çalıştır.
3. Project Settings > API bölümünden Project URL ve Publishable key (eski projelerde anon key) değerlerini al.
4. `index.html` dosyasını açıp VYORA bağlantısı bölümüne bu iki değeri gir.
5. GitHub'da yeni bir repository oluşturup `index.html` dosyasını yükle.
6. Vercel'de Add New > Project ile GitHub deposunu içe aktar. Framework Preset: Other; Build/Output ayarlarını boş bırakıp deploy et.

Notlar:
- `service_role` / secret anahtarını tarayıcıya veya GitHub'a koyma.
- Bu ilk sürümde gönderiler metin tabanlıdır; fotoğraf/video, yorum, beğeni, takip ve DM henüz eklenmedi.
- Gerçek kullanıma açmadan önce spam önleme, içerik şikâyeti/moderasyon, gizlilik metni ve güvenlik kontrolleri eklenmelidir.
- Supabase ücretsiz planı limitlidir; ücretsiz hizmetlerin koşulları değişebilir.
