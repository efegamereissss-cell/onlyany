# 0nlyAny — kişisel vitrin

Tek sayfalık statik site. Vercel'de build gerektirmez (framework: **Other**, output: **.**).

## Dosyalar
```
index.html         tüm site (HTML + CSS + JS tek dosyada)
assets/ikilik.jpg  zorunlu giriş ekranı görseli
assets/voice.mp3   giriş sesi (ElevenLabs) — ses bitince siteye geçer
assets/music.mp3   arka plan müziği (sağ üstteki düğmeyle aç/kapat)
assets/bg.mp4      hero arka plan videosu
assets/poster.jpg  video posteri
assets/pp.jpg      profil görseli / favicon
vercel.json        önbellek + güvenlik başlıkları + yönlendirmeler
robots.txt         arama motoru kuralları
sitemap.xml        site haritası
```

## Giriş akışı (zorunlu)
1. Site açılınca tam ekran `ikilik.jpg` gelir; üzerinde çızırtılı çizgiler, tarama ve gürültü animasyonu var.
2. "▶ Sesle gir" → `voice.mp3` çalar. **Giriş geçilmez**, ses bitene kadar beklenir.
3. Ses bitince ışık huzmesi + parlama + perde animasyonu ile siteye geçilir.
4. Bu sırada arka plan müziği başlar; sağ üstteki 🔊 düğmesiyle kapatılıp açılabilir.

## Proje eklemek
`index.html` içindeki `PROJELER` dizisine bir satır ekle:

```js
{ ad:"Proje adı", aciklama:"Kısa açıklama", etiket:"Web", ikon:"🚀",
  link:"https://...", teknolojiler:["HTML","JS"] }
```

## Bilgiler
- Site: https://0nlyany.vercel.app
- Discord sunucusu: https://discord.gg/T8vERxUjZb
- Discord kullanıcı adı: `0nlyany_`
- Valorant: `nawy#flick`

## Vercel
1. vercel.com/new → **Import Git Repository** → `efegamereissss-cell/onlyany`
2. Framework Preset: **Other**, Build Command: boş, Output Directory: `.`
3. Deploy.

## Notlar
- Kaynak kodu görünürlüğü azaltıldı: sağ tık, F12, Ctrl+U ve metin seçimi kapatıldı. Bu tam bir koruma değildir (tarayıcı dosyaları indirir); gerçek gizleme için sunucu tarafı gerekir.
- Büyük medya dosyaları (`bg.mp4`, `music.mp3`) yalnızca gerekli olduğunda indirilir.
