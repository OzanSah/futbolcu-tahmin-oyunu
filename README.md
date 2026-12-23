# Futbolcu Tahmin Oyunu

Tarayıcıda çalışan futbolcu tahmin oyunu prototipi. Kurulum veya paket indirme gerektirmez.

## Açma

`index.html` dosyasını tarayıcıda aç. Sağ üstten Türkçe veya İngilizce seçilebilir. 1–4 kişilik maçta başlangıç ekranından Normal veya Kolay mod seçilir. Normal mod sıfır ratingli oyuncular hariç tüm havuzu kullanır. Kolay mod yalnızca rating 7–9 profillerini kullanır; Türkiye'de kulüp kariyeri bulunan oyuncular için ilk ipucuna Türkiye'de oynadığı bilgisi eklenir. Her tahmin hakkı 20 saniyedir. Maç bitince **Yeni maç başlat** düğmesi kurulum ekranına döndürür; katılımcı sayısını yeniden seçebilirsin.

Cevap kontrolü tam adı, alternatif adları ve futbolcunun soyadı/bileşik soyadını kabul eder. Örneğin “Mohamed Salah” için “Salah”, “Robin van Persie” için “Van Persie” de doğru yanıttır.

Rating kararları admin tarafından `data/master_player_pool_review_excel.csv` dosyasında tutulur ve `data/player_admin_ratings.js` üzerinden oyuna aktarılır. Rating 0 olan oyuncular `data/player_exclusions.csv` listesine eklenerek normal havuzdan çıkarılır. Rating 1–4 için tur puanı ×5, rating 5 için ×2, 6–9 için normal puan uygulanır. EA FC genel puanı yalnızca admin incelemesine yardımcı olur; ratingi otomatik belirlemez ve oyuncuya gösterilmez. Cevap açıldığında eşleşen profillerin mevkii gösterilir.

Emekli oyuncu sınırı kariyer geçmişindeki kulüp dönemlerinden tahmin edilir: açık bitiş tarihi olan kayıtlar emekli sayılmaz; son kayıtlı kulüp dönemi 2020 veya daha eski bitenler emekli kabul edilir. Bu profiller 5 turluk maçta en fazla 1, 10 turluk maçta en fazla 2 kez seçilir. Kaynak kariyer geçmişi eksik olabileceğinden bu, kesin emeklilik doğrulaması değildir.

Tamamlanan maçlardaki oyuncu puanları tarih ve saat ile en iyi 100 skor listesine eklenir. Skor tablosu bu tarayıcının `localStorage` alanında tutulur; GitHub Pages üzerinde oyuncular arasında cihazlar arası ortak kayıt yapılmaz.

## Soru havuzunu düzenleme

Elle hazırlanan başlangıç profilleri `players.js` dosyasındadır. Wikidata kataloğu `data/wikidata_player_catalog.json`, OpenFootballBase kataloğu `data/openfootballbase_player_catalog.json` içindedir; tarayıcı sürümleri aynı adlı `.js` dosyalarıdır. `data/master_player_pool_review_excel.csv` admin puanlarının master inceleme dosyasıdır. `python scripts/build_manual_player_ratings.py` puanları oyuna aktarır ve yeni 0 kararlarını mevcut dışlama listesine ekler; ardından `python scripts/build_player_exclusions.py` tarayıcı dışlama listesini yeniler. `data/player_exclusions.csv`, önceki dışlama kararlarını korur; ana katalog kayıtları geri alınabilmesi için yerinde kalır. Oyun, en az dört kulüp geçmişi olan kayıtları kullanır.

Wikidata alanları CC0'dır. OpenFootballBase kariyer ve ödül verileri Wikipedia (CC BY-SA 4.0), Wikidata (CC0) ve OpenFootball oyuncu dizininden (CC0) derlenir. EA puanları ve güncel takım bilgisi [EA FC 27 puan veritabanından](https://www.ea.com/games/ea-sports-fc/ratings) alınır; geçmiş kulüp ipuçları EA verisinden üretilmez. Katalogdaki fotoğraflar OpenFootballBase'ın non-free lisanslı olanları çıkardığı fotoğraf alanından alınır; sonuç kartındaki Wikipedia bağlantısı oyuncu maddesine gider. Atıflar sayfanın altbilgisinde de gösterilir. Veriler topluluk katkılı olduğundan eksik veya hatalı olabilir. Otomatik ipuçları kariyer yılları, doğum yeri, kulüp geçmişi ve varsa ödül gibi kayıtlı olguları harmanlar: ilk ipucunda ülke ve kariyer kulübü; ikinci ipucunda doğum yeri ve başka bir kulüp; sonraki ipuçlarında kariyer olgusu/başarısı ve tam kulüp listesi görünür. Millî takımın şampiyon kadrosunda listelenme ipucu oyuncunun maçta oynadığını iddia etmez. Kataloğu yenilemek için `python -m pip install duckdb`, `python scripts/import_openfootballbase_catalog.py --limit 2500`, `python scripts/enrich_player_countries.py` ve EA bonus eşiklerini yeniden eşleştirmek için `python scripts/enrich_ea_ratings.py` komutları kullanılır. Ülke alanı için Wikidata'da önce sporcunun temsil ettiği ülke (P1532), bu yoksa tek vatandaşlık kaydı (P27) tercih edilir; birden fazla vatandaşlık varsa ülke uydurmak yerine boş bırakılır. Ana ekrandaki açık kariyer dönemi sayısı kaynak kayıtlarına göre yaklaşık aktiflik göstergesidir, kesin aktif oyuncu sayısı değildir.

Elle hazırlanan kayıtlar şu alanları kullanır:

```js
{ id, name, aliases, country, flag, rating, clubs, clues }
```

`clues` dizisinde dört ipucu bulunmalı ve sıralama zordan kolaya gitmelidir. `rating` alanı hedef kitleye göre elle belirlenir: 1–4 rating için tur puanı ×5 ve yanıp sönen yıldız, 5 rating için ×2 ve sabit yıldız, 6–10 için normal puan uygulanır. Rating boşsa bonus yoktur. Çarpan, ek ipucu cezasından sonra hesaplanan puana uygulanır.
