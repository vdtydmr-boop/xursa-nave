# Müzik taslakları

Oyun bu klasörü yüklemez. Beğenilen taslaklar ve onları üreten betikler (python, numpy, ffmpeg) burada durur.

- `koy.mp3`: köy ezgisi, tembûr ve def. `koy-bilur.mp3`: aynı ezgi, bilûrla
- `yol.mp3`: eşek yolculuğu, yükselen ve inen uzun düzenleme
- `dengbej-bilur.mp3`: ölçüsüz söyleyişi bilûr yapar
- `tacdin.mp3`: aşağıdaki sözler için hazır müzik, söyleyen yok
- `hayvanlar.mp3`: gerçek hayvan kayıtları (archive.org, SSE Library Animals, CC0)

## Tacdîn'in yanan evi

Mem û Zîn destanındaki olaydan yazıldı, alıntı değildir. Kurmancî'yi iyi bilen birinin okuması iyi olur.

**Serbest (0:03)**: Ey lo lo… Hevalno, guh bidin min, / ez ê çîroka Cizîra Botan bêjim, / çîroka mala ku ji bo hevalekî şewitî.

**Nakarat (0:20, 1:10, 2:14)**: Agir ket malê, lo / mal çû, heval ma, lo // Dûman çû ezman, lo / nav ma li Botan, lo

**Kıta 1 (0:37)**: Mîrê Botan çû nêçîrê / Cizîr ma bêdeng, lo // Mem û Zîn li baxê Mîr in / dil bi dil, deng bi deng // Ji nişka ve siwar hatin / Mîr vegeriya mal // Zîn xwe veşart bin ebayê / Mem ma bê deng, bê hal

**Kıta 2 (1:27)**: Tacdîn dît û tiştek negot / berê xwe da malê // Bi destê xwe agir berda / dîwan û dergehê // Mîr û siwar tev de bezîn / ber bi êgir ve çûn // Zîn derket û xwe xelas kir / her du jî rizgar bûn

**Serbest son (2:01)**: Ax lê lê… Kevir dîsa têne danîn, dîwar dîsa bilind dibin, / lê hevalê ku çû, tu carî nayê.

## Oyundaki müzik (`v/mz_*.mp3`)

Oyun müziği tek parça olarak değil, 5-16 saniyelik bölümler olarak çalar; `muzik.js` bölümleri duruma göre seçer. Bölümleri `oyun.py` üretir (`python3 oyun.py`), `birles.py` küçük dosyaya çevirir. Bölümü değiştirirsen dosyaya yeni ad ver (`v/` dosyaları tarayıcıda saklanır) ve adını `muzik.js` ile `index.html` içindeki `VAR` listesine yaz.

- `k1`-`k9` köy (sakin), `y1`-`y9` eşekte (`y5` tırmanış, `y6` `y7` doruk, `y8` iniş), `a1` `a2` akşam, `g1` `g2` gece, `z1` iş bitti, `z2` göl
