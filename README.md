# OnlyAny — kişisel site

Tek sayfalık statik site. Vercel'de build gerektirmez (framework: **Other**, output: **.**).

## Dosyalar
```
index.html        tüm site (HTML + CSS + JS tek dosyada)
assets/ikilik.jpg giriş ekranı görseli
assets/voice.mp3  giriş sesi (ElevenLabs)
assets/pp.jpg     yedek görsel
assets/poster.jpg yedek görsel
vercel.json       önbellek + güvenlik başlıkları
```

## Giriş ekranı
- Site açılınca tam ekran **ikilik.jpg** gelir; üzerinde çızırtılı çizgiler, tarama çizgileri ve gürültü animasyonu var.
- "▶ Sesle gir" → `assets/voice.mp3` çalar ve ekran yumuşak şekilde kapanır.
- "sessiz gir →" veya `Esc` → ses çalmadan geçer. `Enter` / boşluk → sesle girer.
- Ana sayfadaki "▶ Tanıtımı dinle" butonu sesi tekrar çalar.

## Proje eklemek
`index.html` içindeki `PROJELER` dizisine bir satır ekle:

```js
{ ad:"Proje adı", aciklama:"Kısa açıklama", etiket:"Web", ikon:"🚀",
  link:"https://...", teknolojiler:["HTML","JS"] }
```

## Discord
- Sunucu: https://discord.gg/T8vERxUjZb
- Kullanıcı adı: `0nlyany_` (sitede tıklayınca kopyalanır)

## GitHub
https://github.com/efegamereissss-cell/onlyany

## Vercel
1. vercel.com/new → **Import Git Repository** → `efegamereissss-cell/onlyany`
2. Framework Preset: **Other**, Build Command: boş, Output Directory: `.`
3. Deploy.
