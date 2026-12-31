// Seeded examples for the first playable prototype. Career details are kept
// intentionally compact so this file can be edited by hand as the pool grows.
window.PLAYER_POOL = [
  { id:'vidic', name:'Nemanja Vidić', country:'Sırbistan', flag:'🇷🇸', rating:5, clubs:['Spartak Moskova','Manchester United','Inter'], clues:['Bu Sırp stoper, Spartak Moskova’dan Manchester United’a transfer oldu.','Kariyerinde Sırbistan, Rusya, İngiltere ve İtalya liglerinde oynadı.','Manchester United’da beş Premier League şampiyonluğu kazandı.','2008’de Manchester United’la Şampiyonlar Ligi kupasını kaldırdı.'] },
  { id:'aimar', name:'Pablo Aimar', country:'Arjantin', flag:'🇦🇷', rating:6, clubs:['Valencia','Real Zaragoza','Benfica','River Plate'], clues:['Bu Arjantinli oyun kurucu Valencia, Zaragoza ve Benfica formaları giydi.','Valencia formasıyla iki kez UEFA Şampiyonlar Ligi finalinde oynadı.','Lakabı “El Payaso” idi.','River Plate’de yetişti ve Valencia’da uzun süre forma giydi.'] },
  { id:'ruicosta', name:'Rui Costa', country:'Portekiz', flag:'🇵🇹', rating:7, clubs:['Benfica','Fiorentina','AC Milan'], clues:['Bu Portekizli oyun kurucu Fiorentina ve Milan’da oynadı.','Benfica formasını da giydi ve Portekiz millî takımıyla üç Avrupa Şampiyonası’na katıldı.','Oyun görüşü nedeniyle “Maestro” lakabıyla anıldı.','2008’de futbolu bırakıp Benfica’da sportif direktör oldu.'] },
  { id:'ribery', name:'Franck Ribéry', country:'Fransa', flag:'🇫🇷', rating:8, clubs:['Bayern Münih','Galatasaray','Marseille','Fiorentina'], clues:['Bu Fransız kanat oyuncusu 2013’te Şampiyonlar Ligi’ni kazandı ve UEFA Yılın Futbolcusu seçildi.','Bayern Münih’te uzun yıllar oynadı; kariyerinde Galatasaray forması da giydi.','Fransa millî takımıyla 2006 Dünya Kupası finalinde yer aldı.','Bayern Münih’in 2013’teki üç kupalı sezonunda takımın önemli oyuncularındandı.'] },
  { id:'carrick', name:'Michael Carrick', country:'İngiltere', flag:'🏴', rating:9, clubs:['West Ham United','Tottenham','Manchester United'], clues:['Bu İngiliz orta saha oyuncusu West Ham, Tottenham ve Manchester United’da oynadı.','2006’da Tottenham’dan Manchester United’a transfer oldu.','United’da 12 sezon forma giydi; futbolu bıraktıktan sonra kulüpte antrenörlük yaptı.','Manchester United ile beş Premier League şampiyonluğu kazandı.'] },
  { id:'messi', name:'Lionel Messi', country:'Arjantin', flag:'🇦🇷', rating:10, clubs:['Barcelona','Paris Saint-Germain','Inter Miami'], clues:['Bu Arjantinli futbolcu 2022 Dünya Kupası’nı kazandı ve turnuvanın en iyi oyuncusu seçildi.','Barcelona tarihinde en çok gol atan oyuncu oldu ve sekiz Ballon d’Or kazandı.','Paris Saint-Germain ve Inter Miami’de de forma giydi.','Arjantin millî takımının kaptanlığını yaptı ve Dünya Kupası’nı kaldırdı.'] },
  { id:'arda', name:'Arda Güler', country:'Türkiye', ratingBand:'6+', flag:'🇹🇷', clubs:['Fenerbahçe','Real Madrid'], clues:['Bu futbolcu A millî takımdaki ilk maçına 17 yaşında, Fenerbahçe’de oynarken çıktı.','Fenerbahçe’den 2023’te İspanya’ya transfer oldu.','Real Madrid forması giyen Türk hücum oyuncusu.','Genç yaşında Real Madrid’e transfer olan Türk millî futbolcu.'] },
  { id:'ardaturan', name:'Arda Turan', country:'Türkiye', ratingBand:'6+', flag:'🇹🇷', clubs:['Galatasaray','Atlético Madrid','Barcelona','İstanbul Başakşehir'], clues:['Bu Türk millî futbolcu, Avrupa kariyerinde LaLiga’da forma giydi.','Atlético Madrid ve Barcelona’da oynadı.','Atlético Madrid’le UEFA Avrupa Ligi ve LaLiga şampiyonluğu kazandı.','Kariyerinde Galatasaray ve İstanbul Başakşehir formalarını da giydi.'] },
  { id:'suarez', name:'Luis Suárez', country:'Uruguay', flag:'🇺🇾', rating:10, clubs:['Groningen','Ajax','Liverpool','Barcelona','Atlético Madrid'], clues:['Bu Uruguaylı forvet kariyerinde Groningen’de oynadı.','Ajax ve Liverpool formaları giydi.','Barcelona ve Atlético Madrid’de de oynadı.','Lakabı “El Pistolero” olan Uruguaylı santrfor.'] },
  { id:'yaya', name:'Yaya Touré', country:'Fildişi Sahili', flag:'🇨🇮', rating:10, clubs:['Olympiacos','Monaco','Barcelona','Manchester City'], clues:['Bu Fildişi Sahilli orta saha oyuncusu Olympiacos ve Monaco’da da oynadı.','Barcelona ve Manchester City formaları giydi.','Barcelona ile Şampiyonlar Ligi, Manchester City ile Premier League şampiyonluğu kazandı.','Kolo Touré’nin kardeşi olan eski Fildişi Sahilli kaptan.'] },
  { id:'fabregas', name:'Cesc Fàbregas', country:'İspanya', flag:'🇪🇸', rating:9, clubs:['Arsenal','Barcelona','Chelsea','Monaco','Como'], clues:['Bu İspanyol orta saha oyuncusu Monaco ve Chelsea’de forma giydi.','Arsenal ve Barcelona’da da oynadı.','2010 Dünya Kupası’nı kazanan İspanya kadrosundaydı.','Arsenal’de çok genç yaşta takım kaptanlığı yaptı.'] },
  { id:'neymar', name:'Neymar', country:'Brezilya', flag:'🇧🇷', rating:10, clubs:['Santos','Barcelona','Paris Saint-Germain','Al-Hilal'], clues:['Bu Brezilyalı hücum oyuncusu Avrupa’ya Barcelona’ya transfer olarak geldi.','Paris Saint-Germain’de de oynadı.','Barcelona’da Lionel Messi ve Luis Suárez’le aynı hücum hattında yer aldı.','Santos’ta yetişti ve Brezilya millî takımının en golcü oyuncularından biri oldu.'] },
  { id:'lewandowski', name:'Robert Lewandowski', country:'Polonya', flag:'🇵🇱', rating:10, clubs:['Borussia Dortmund','Bayern Münih','Barcelona'], clues:['Bu Polonyalı forvet bir Bundesliga maçında dokuz dakikada beş gol attı.','Borussia Dortmund ve Bayern Münih’te oynadı.','Barcelona forması da giyen Polonyalı golcü.','2020 ve 2021’de FIFA The Best erkek oyuncu ödülünü kazandı.'] },
  { id:'modric', name:'Luka Modrić', country:'Hırvatistan', flag:'🇭🇷', rating:10, clubs:['Dinamo Zagreb','Tottenham','Real Madrid'], clues:['Bu Hırvat orta saha oyuncusu Tottenham’dan Real Madrid’e transfer oldu.','Ülkesi 2018 Dünya Kupası finaline çıktı; kendisi turnuvanın en iyi oyuncusu seçildi.','2018’de Ballon d’Or kazandı.','Hırvatistan millî takımının uzun süre kaptanlığını yaptı.'] },
  { id:'salah', name:'Mohamed Salah', aliases:['Muhammed Salah','Muhammad Salah','Mo Salah','Salah'], country:'Mısır', flag:'🇪🇬', rating:10, clubs:['Basel','Chelsea','Roma','Liverpool'], clues:['Bu Mısırlı hücum oyuncusu kariyerinde Basel ve Roma formaları giydi.','Chelsea’den sonra Liverpool’a transfer oldu.','Liverpool’la Premier League ve Şampiyonlar Ligi kazandı.','Liverpool taraftarları ona “Egyptian King” lakabını taktı.'] },
  { id:'sergenyalcin', name:'Sergen Yalçın', country:'Türkiye', flag:'🇹🇷', clubs:['Beşiktaş','İstanbulspor','Fenerbahçe','Galatasaray','Trabzonspor','Etimesgut Şekerspor','Eskişehirspor'], clues:['Bu Türk oyun kurucu kariyerinde Etimesgut Şekerspor’da da oynadı.','Trabzonspor ve İstanbulspor formalarını da giydi.','Beşiktaş, Fenerbahçe, Galatasaray ve Trabzonspor’da oynayan ilk futbolcu oldu.','Kariyerindeki kulüpler: Beşiktaş, İstanbulspor, Fenerbahçe, Galatasaray, Trabzonspor, Etimesgut Şekerspor ve Eskişehirspor.'], sourceUrl:'https://www.tff.org/default.aspx?ftxtID=51696&pageID=285' },
  { id:'tuncaysanli', name:'Tuncay Şanlı', country:'Türkiye', flag:'🇹🇷', clubs:['Sakaryaspor','Fenerbahçe','Middlesbrough','Stoke City','VfL Wolfsburg','Bolton Wanderers','Bursaspor','Umm Salal','Pune City'], clues:['Bu Türk hücum oyuncusu profesyonel kariyerine Sakaryaspor’da başladı.','Fenerbahçe ve Middlesbrough formalarını da giydi.','Manchester United’a karşı Şampiyonlar Ligi maçında hat-trick yaptı.','Kariyerinde Sakaryaspor, Fenerbahçe, Middlesbrough, Stoke City, Wolfsburg, Bolton Wanderers, Bursaspor, Umm Salal ve Pune City’de oynadı.'], sourceUrl:'https://www.tff.org/Resources/TFF/Documents/2-95%20Ingilizce.pdf#page=36' },
  { id:'hami', name:'Hami Mandıralı', country:'Türkiye', flag:'🇹🇷', clubs:['Trabzonspor','Schalke 04','Ankaragücü'], clues:['Bu Türk santrfor kariyerinde Schalke 04’te de forma giydi.','Profesyonel futbol hayatına başladığı Trabzonspor’da 17 sezon oynadı.','Trabzonspor tarihinin en golcü futbolcusu oldu.','Kariyerinde Trabzonspor, Schalke 04 ve Ankaragücü formalarını giydi.'], sourceUrl:'https://www.tff.org/default.aspx?5518pg=9&ftxtID=45536&pageID=628' },
  { id:'fatihtekke', name:'Fatih Tekke', country:'Türkiye', flag:'🇹🇷', clubs:['Trabzonspor','Altay','Gaziantepspor','Zenit Saint Petersburg','Rubin Kazan','Beşiktaş','Ankaragücü','Orduspor'], clues:['Bu Türk santrfor kariyerinde Gaziantepspor’da da oynadı.','Trabzonspor’dan sonra Zenit Saint Petersburg’a transfer oldu.','Rubin Kazan ve Beşiktaş formalarını da giydi.','Kariyerindeki kulüpler: Trabzonspor, Altay, Gaziantepspor, Zenit, Rubin Kazan, Beşiktaş, Ankaragücü ve Orduspor.'], sourceUrl:'https://www.fotmob.com/tr/players/34943/fatih-tekke' },
  { id:'selcukin', name:'Selçuk İnan', country:'Türkiye', flag:'🇹🇷', clubs:['Çanakkale Dardanelspor','Manisaspor','Trabzonspor','Galatasaray'], clues:['Bu Türk orta saha oyuncusu profesyonel kariyerine Çanakkale Dardanelspor’da başladı.','Manisaspor’dan Trabzonspor’a transfer oldu.','Galatasaray’da kaptanlık yaptı ve Süper Lig şampiyonluğu yaşadı.','Kariyerindeki kulüpler: Çanakkale Dardanelspor, Manisaspor, Trabzonspor ve Galatasaray.'], sourceUrl:'https://www.tff.org/Resources/Tamsaha/169/files/assets/common/downloads/publication.pdf?uni=8845d1cf7df876f0afbb89fa032eee03#page=34' },
  { id:'tumermetin', name:'Tümer Metin', country:'Türkiye', flag:'🇹🇷', clubs:['Zonguldakspor','Vanspor','Samsunspor','Beşiktaş','Fenerbahçe','AEL','Kerkyra'], clues:['Bu Türk orta saha oyuncusu kariyerine Zonguldakspor’da başladı.','Samsunspor’dan Beşiktaş’a, ardından Fenerbahçe’ye geçti.','Hem Beşiktaş hem Fenerbahçe ile Süper Lig şampiyonluğu yaşadı.','Kariyerinde Zonguldakspor, Vanspor, Samsunspor, Beşiktaş, Fenerbahçe, AEL ve Kerkyra’da oynadı.'], sourceUrl:'https://www.uefa.com/news-media/news/01b5-0f848866644a-f4c38feacc47-1000--tumer-signs-on-for-fenerbahce/' },
  { id:'umitkaran', name:'Ümit Karan', country:'Türkiye', flag:'🇹🇷', clubs:['Türkiyemspor Berlin','Gençlerbirliği','Galatasaray','Ankaraspor','Eskişehirspor'], clues:['Bu Türk forvet Almanya’da Türkiyemspor Berlin’de oynadı.','Gençlerbirliği’nden Galatasaray’a transfer oldu.','Eskişehirspor’da da forma giydi.','Kariyerindeki kulüpler: Türkiyemspor Berlin, Gençlerbirliği, Galatasaray, Ankaraspor ve Eskişehirspor.'], sourceUrl:'https://www.tff.org/Default.aspx?kisiID=28144&pageId=30' },
  { id:'necatiates', name:'Necati Ateş', country:'Türkiye', flag:'🇹🇷', clubs:['Altay','Aydınspor','Adanaspor','Galatasaray','Ankaraspor','İstanbul Büyükşehir Belediyespor','Real Sociedad','Antalyaspor','Eskişehirspor','Kayseri Erciyesspor','Karşıyaka'], clues:['Bu Türk forvet profesyonel kariyerine Altay’da başladı.','Galatasaray ve Real Sociedad’da forma giydi.','Antalyaspor’da da oynadı; kariyerinde birçok Süper Lig kulübü vardı.','Kariyerinde Altay, Aydınspor, Adanaspor, Galatasaray, Ankaraspor, İstanbul Büyükşehir Belediyespor, Real Sociedad, Antalyaspor, Eskişehirspor, Kayseri Erciyesspor ve Karşıyaka’da oynadı.'], sourceUrl:'https://www.tff.org/Default.aspx?kisiID=259968&pageID=526' },
  { id:'okanburuk', name:'Okan Buruk', country:'Türkiye', flag:'🇹🇷', clubs:['Galatasaray','Inter','Beşiktaş','İstanbul Büyükşehir Belediyespor'], clues:['Bu Türk orta saha oyuncusu kariyerinde İtalya’da Inter’de oynadı.','Galatasaray ve Beşiktaş formalarını giydi.','Galatasaray’la UEFA Kupası’nı kazanan kadrodaydı.','Kariyerinde Galatasaray, Inter, Beşiktaş ve İstanbul Büyükşehir Belediyespor’da oynadı.'], sourceUrl:'https://www.tff.org/default.aspx?ftxtID=9977&pageID=202' },
  { id:'mehmettopal', name:'Mehmet Topal', country:'Türkiye', flag:'🇹🇷', clubs:['Çanakkale Dardanelspor','Galatasaray','Valencia','Fenerbahçe','İstanbul Başakşehir','Beşiktaş'], clues:['Bu Türk orta saha oyuncusu profesyonel kariyerine Dardanelspor’da başladı.','Galatasaray’dan İspanya’nın Valencia takımına transfer oldu.','Fenerbahçe ve Beşiktaş’ta da forma giydi.','Kariyerinde Dardanelspor, Galatasaray, Valencia, Fenerbahçe, İstanbul Başakşehir ve Beşiktaş’ta oynadı.'], sourceUrl:'https://www.tff.org/Default.aspx?kisiID=174456&pageID=30' },
  { id:'gokhangonul', name:'Gökhan Gönül', country:'Türkiye', flag:'🇹🇷', clubs:['Gençlerbirliği','Gençlerbirliği Oftaş','Hacettepe','Fenerbahçe','Beşiktaş','Çaykur Rizespor'], clues:['Bu Türk sağ bek kariyerinde Gençlerbirliği Oftaş ve Hacettepe’de oynadı.','Fenerbahçe’de uzun yıllar forma giydi.','Beşiktaş ve Çaykur Rizespor’da da oynadı.','Kariyerinde Gençlerbirliği, Gençlerbirliği Oftaş, Hacettepe, Fenerbahçe, Beşiktaş ve Çaykur Rizespor’da forma giydi.'], sourceUrl:'https://www.tff.org/Resources/TFF/Auto/fe6f7608bbed4cac8be43461ff6015b5.pdf#page=13' },
  { id:'alexdesouza', name:'Alex de Souza', country:'Brezilya', flag:'🇧🇷', clubs:['Coritiba','Palmeiras','Flamengo','Parma','Cruzeiro','Fenerbahçe'], clues:['Bu Brezilyalı oyun kurucu kariyerinin sekiz yılını Fenerbahçe’de geçirdi.','Palmeiras, Cruzeiro ve Flamengo formalarını da giydi.','Fenerbahçe’de 245 lig maçında 136 gol attı.','Kariyerinde Coritiba, Palmeiras, Flamengo, Parma, Cruzeiro ve Fenerbahçe’de oynadı.'], sourceUrl:'https://www.uefa.com/news/021c-0e8ebcd2eb84-ed98821737e2-1000--fenerbahce-great-alex-calls-time-on-career/' },
  { id:'shota', name:'Shota Arveladze', country:'Gürcistan', flag:'🇬🇪', clubs:['Dinamo Tbilisi','Trabzonspor','Ajax','Rangers','AZ Alkmaar','Levante'], clues:['Bu Gürcü forvet Trabzonspor’da forma giydi.','Ajax ve Rangers’ta da oynadı.','Kariyerinin son döneminde İspanya’da Levante’de yer aldı.','Kariyerinde Dinamo Tbilisi, Trabzonspor, Ajax, Rangers, AZ Alkmaar ve Levante’de oynadı.'], sourceUrl:'https://georgianencyclopedia.ge/ka/form_eng/367' },
  { id:'mariojardel', name:'Mário Jardel', country:'Brezilya', flag:'🇧🇷', clubs:['Vasco da Gama','Grêmio','Porto','Galatasaray','Sporting CP','Bolton Wanderers','Ancona','Newell’s Old Boys','Goiás','Beira-Mar','Anorthosis','Newcastle Jets','Criciúma','Ferroviário','America-RJ','Flamengo-PI','Cherno More','Rio Negro'], clues:['Bu Brezilyalı golcü Galatasaray’da da forma giydi.','Porto ve Sporting CP’de çok yüksek gol ortalamaları yakaladı.','2000 UEFA Süper Kupa finalinde Galatasaray adına Real Madrid’e karşı iki gol attı.','Kariyerindeki kulüpler arasında Vasco da Gama, Grêmio, Porto, Galatasaray, Sporting CP ve Bolton Wanderers da vardı.'], sourceUrl:'https://footballpathfinder.com/players/mario-jardel' },
  { id:'elano', name:'Elano', country:'Brezilya', flag:'🇧🇷', clubs:['Santos','Shakhtar Donetsk','Manchester City','Galatasaray','Grêmio','Flamengo','Chennaiyin'], clues:['Bu Brezilyalı orta saha oyuncusu Galatasaray’da forma giydi.','Shakhtar Donetsk ve Manchester City’de de oynadı.','Santos’ta yetişti; kariyerinde Hindistan’da Chennaiyin forması da giydi.','Kariyerinde Santos, Shakhtar Donetsk, Manchester City, Galatasaray, Grêmio, Flamengo ve Chennaiyin’de oynadı.'], sourceUrl:'https://footballpathfinder.com/players/elano' },
  { id:'guti', name:'Guti', aliases:['José María Gutiérrez','Guti Hernández'], country:'İspanya', flag:'🇪🇸', clubs:['Real Madrid','Beşiktaş'], clues:['Bu İspanyol orta saha oyuncusu kariyerinin büyük bölümünü Real Madrid’de geçirdi.','Real Madrid’de üç Şampiyonlar Ligi şampiyonluğu yaşadı.','Futbolculuk kariyerinin son sezonunda Beşiktaş’a transfer oldu.','Kariyerinde Real Madrid ve Beşiktaş formalarını giydi.'], sourceUrl:'https://www.uefa.com/uefaeuropaleague/news/01e7-0e74f5417819-d8b614b3e6a5-1000--besiktas-take-on-madrid-stalwart-guti/' },
  { id:'metinoktay', name:'Metin Oktay', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['İzmirspor','Galatasaray','Palermo'], clues:['Bu Türk futbolcu profesyonel kariyerine İzmirspor’da başladı.','1961’de Galatasaray’dan Palermo’ya transfer oldu.','1969’da Galatasaray ile lig şampiyonu olduğu sezonda gol kralı oldu.','Kariyerinde İzmirspor, Galatasaray ve Palermo formalarını giydi.'], sourceUrl:'https://www.galatasaray.org/haber/kulup-haberleri/metin-oktay-i-saygiyla-ve-hasretle-aniyoruz/3048' },
  { id:'bulentkorkmaz', name:'Bülent Korkmaz', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Galatasaray'], clues:['Bu Türk savunma oyuncusu kulüp kariyerinin tamamını Galatasaray’da geçirdi.','Galatasaray kaptanı olarak 2000 UEFA Kupası’nı kazandı.','Arsenal’e karşı oynanan finalde omzu çıkmasına rağmen maça devam etti.','Türkiye ile 2002 Dünya Kupası’nda üçüncü oldu.'], sourceUrl:'https://www.uefa.com/uefaeuropaleague/news/01d4-0e7080da61e6-2e2d0909856d-1000--cup-carries-special-resonance-for-korkmaz/' },
  { id:'yildiraybasturk', name:'Yıldıray Baştürk', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['SG Wattenscheid 09','VfL Bochum','Bayer Leverkusen','Hertha Berlin','VfB Stuttgart','Blackburn Rovers'], clues:['Bu Türk millî oyuncu Bayer Leverkusen’le Şampiyonlar Ligi finalinde oynadı.','Bayer Leverkusen, Hertha Berlin ve VfB Stuttgart’ta forma giydi.','İngiltere’de Blackburn Rovers’ta da oynadı.','Kariyerinde SG Wattenscheid 09, VfL Bochum, Bayer Leverkusen, Hertha Berlin, VfB Stuttgart ve Blackburn Rovers’ta forma giydi.'], sourceUrl:'https://datencenter.dfb.de/datencenter/personen/yildiray-bastuerk/spieler' },
  { id:'canererkin', name:'Caner Erkin', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Manisaspor','CSKA Moskova','Galatasaray','Fenerbahçe','Inter','Beşiktaş','Fatih Karagümrük','İstanbul Başakşehir','Eyüpspor','Sakaryaspor'], clues:['Bu Türk sol bek profesyonel kariyerine Manisaspor’da başladı.','Kariyerinde CSKA Moskova ve Inter formaları da giydi.','Galatasaray, Fenerbahçe ve Beşiktaş’ta oynadı.','Kariyerinde Manisaspor, CSKA Moskova, Galatasaray, Fenerbahçe, Inter, Beşiktaş, Fatih Karagümrük, İstanbul Başakşehir, Eyüpspor ve Sakaryaspor’da forma giydi.'], sourceUrl:'https://www.aa.com.tr/tr/spor/eski-milli-futbolcu-caner-erkin-kariyerini-noktaladi/3971959' },
  { id:'volkandemirel', name:'Volkan Demirel', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Kartalspor','Fenerbahçe'], clues:['Bu Türk kaleci profesyonel kariyerine Kartalspor’da başladı.','2002’de Fenerbahçe’ye transfer oldu.','Rüştü Reçber Barcelona’ya gidince Fenerbahçe’nin birinci kalecisi oldu.','Kulüp kariyerindeki takımlar Kartalspor ve Fenerbahçe’ydi.'], sourceUrl:'https://www.tff.org/Resources/TFF/Documents/2-95%20Ingilizce.pdf#page=13' },
  { id:'pierrevanhooijdonk', name:'Pierre van Hooijdonk', country:'Hollanda', flag:'🇳🇱', rating:8, clubs:['RBC Roosendaal','NAC Breda','Celtic','Nottingham Forest','Vitesse','Benfica','Feyenoord','Fenerbahçe'], clues:['Bu Hollandalı forvet Celtic forması giydi.','Feyenoord ile 2002 UEFA Kupası’nı kazandı ve finalde iki gol attı.','Fenerbahçe’deki ilk sezonunda ligde 24 gol atıp şampiyonluk yaşadı.','Kariyerinde RBC Roosendaal, NAC Breda, Celtic, Nottingham Forest, Vitesse, Benfica, Feyenoord ve Fenerbahçe’de oynadı.'], sourceUrl:'https://www.uefa.com/news-media/news/01b1-0f847d5fd049-75faf7dd80ac-1000--van-hooijdonk-rejoins-feyenoord/' },
  { id:'pascalnouma', name:'Pascal Nouma', country:'Fransa', flag:'🇫🇷', rating:8, clubs:['Paris Saint-Germain','Lille','Caen','Strasbourg','Lens','Beşiktaş','Olympique Marseille','Al Khor','Livingston'], clues:['Bu Fransız hücum oyuncusu Beşiktaş’ta iki ayrı dönemde oynadı.','Paris Saint-Germain, Lille ve Caen formaları da giydi.','Beşiktaş’ın yanı sıra Lens ve Olympique Marseille’de oynadı.','Kariyerinde Paris Saint-Germain, Lille, Caen, Strasbourg, Lens, Beşiktaş, Olympique Marseille, Al Khor ve Livingston’da forma giydi.'], sourceUrl:'https://www.uefa.com/uefaeuropaleague/news/0187-0e6a43c0d9f4-a665ef51485a-1000--freedom-of-istanbul-for-nouma/' },
  { id:'nihatkahveci', name:'Nihat Kahveci', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Beşiktaş','Real Sociedad','Villarreal'], clues:['Bu Türk forvet Beşiktaş’tan Real Sociedad’a transfer oldu.','Real Sociedad’da 142 maçta 58 gol kaydetti.','2006’da Real Sociedad’dan Villarreal’e geçti.','Kariyerinde Beşiktaş, Real Sociedad ve Villarreal’de forma giydi.'], sourceUrl:'https://www.realsociedad.eus/en/historical-file/player/883' },
  { id:'hasansas', name:'Hasan Şaş', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['MKE Ankaragücü','Galatasaray'], clues:['Bu Türk kanat oyuncusu 2002 Dünya Kupası’nın All-Star takımına seçildi.','Galatasaray’la 2000 UEFA Kupası’nı kazanan kadrodaydı.','Profesyonel kariyerinde MKE Ankaragücü ve Galatasaray’da oynadı.','2002’de Türkiye ile Dünya Kupası’nda üçüncü oldu.'], sourceUrl:'https://www.tff.org/Default.aspx?kisiID=26252&pageId=30' },
  { id:'oguzcetin', name:'Oğuz Çetin', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Sakaryaspor','Fenerbahçe','İstanbulspor','Adanaspor'], clues:['Bu Türk orta saha oyuncusu kariyerine Sakaryaspor’da başladı.','1988’de Fenerbahçe’ye transfer oldu ve takımın kaptanlığını yaptı.','İstanbulspor ve Adanaspor formalarını da giydi.','Kariyerinde Sakaryaspor, Fenerbahçe, İstanbulspor ve Adanaspor’da oynadı.'], sourceUrl:'https://www.tff.org/Resources/TFF/Documents/2-95%20Turkce.pdf#page=8' },
  { id:'aykutkocaman', name:'Aykut Kocaman', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Sakaryaspor','Fenerbahçe','İstanbulspor'], clues:['Bu Türk forvet profesyonel kariyerine Sakaryaspor’da başladı.','1988’de Fenerbahçe’ye transfer oldu.','Süper Lig’de üç kez gol kralı oldu.','Kariyerinde Sakaryaspor, Fenerbahçe ve İstanbulspor’da oynadı.'], sourceUrl:'https://www.tff.org/Default.aspx?kisiId=22305&pageId=30' },
  { id:'ariferdem', name:'Arif Erdem', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Zeytinburnuspor','Galatasaray','Real Sociedad'], clues:['Bu Türk forvet Galatasaray’a Zeytinburnuspor’dan transfer oldu.','Galatasaray’da 14 sezon oynadı ve 2000 UEFA Kupası’nı kazandı.','İspanya’da kısa süre Real Sociedad forması giydi.','Kariyerinde Zeytinburnuspor, Galatasaray ve Real Sociedad’da oynadı.'], sourceUrl:'https://www.galatasaray.org/haber/futbol/super-lig/maca-dogru-galatasaray-istanbul-bsb/5178' },
  { id:'tanjucolak', name:'Tanju Çolak', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Samsunspor','Galatasaray','Fenerbahçe','İstanbulspor'], clues:['Bu Türk golcü Samsunspor’da gol krallığı yaşadı.','1987–88 sezonunda Galatasaray formasıyla 39 lig golü attı.','Fenerbahçe ve İstanbulspor’da da forma giydi.','Kariyerinde Samsunspor, Galatasaray, Fenerbahçe ve İstanbulspor’da oynadı.'], sourceUrl:'https://samsun.ktb.gov.tr/TR-280958/tanju-colak.html' },
  { id:'gokdenizkaradeniz', name:'Gökdeniz Karadeniz', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Trabzonspor','Rubin Kazan'], clues:['Bu Türk millî futbolcu Trabzonspor’da profesyonel oldu.','2008’de Trabzonspor’dan Rubin Kazan’a transfer edildi.','Rubin Kazan’la Camp Nou’da Barcelona’yı yenen golü attı.','Kariyerinde Trabzonspor ve Rubin Kazan formalarını giydi.'], sourceUrl:'https://www.uefa.com/uefaeuropaleague/news/025a-0ea9251358a8-5fc7efd69f49-1000--rubin-s-gokdeniz-loving-life-in-kazan/' },
  { id:'hakanunsal', name:'Hakan Ünsal', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Karabükspor','Galatasaray','Blackburn Rovers','Çaykur Rizespor'], clues:['Bu Türk sol bek Galatasaray’a Karabükspor’dan geldi.','Galatasaray’ın 2000 UEFA Kupası’nı kazanan kadrosundaydı.','2002’de Blackburn Rovers’a geçti, ardından Galatasaray’a döndü.','Kariyerinde Karabükspor, Galatasaray, Blackburn Rovers ve Çaykur Rizespor’da oynadı.'], sourceUrl:'https://www.uefa.com/uefachampionsleague/news/0188-0eaa56204b63-d68ab51c1f71-1000--hakan-back-at-galatasaray/' },
  { id:'umitdavala', name:'Ümit Davala', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Türkspor Mannheim','Afyonspor','Diyarbakırspor','İstanbulspor','Galatasaray','Milan','Inter','Werder Bremen'], clues:['Bu Türk futbolcu Afyonspor, Diyarbakırspor ve İstanbulspor’da forma giydi.','Galatasaray’da dört lig şampiyonluğu ve UEFA Kupası kazandı.','Inter’e transferinden sonra Galatasaray’a kiralandı; Werder Bremen’le Almanya’da çifte kupa aldı.','Kariyerinde Türkspor Mannheim, Afyonspor, Diyarbakırspor, İstanbulspor, Galatasaray, Milan, Inter ve Werder Bremen’de oynadı.'], sourceUrl:'https://www.tff.org/Default.aspx?kisiID=25555&pageID=30' },
  { id:'metintekin', name:'Metin Tekin', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Beşiktaş','Vanspor'], clues:['Bu Türk kanat oyuncusu Beşiktaş A takımına 18 yaşında yükseldi.','Beşiktaş’ta 1982’den 1997’ye kadar forma giydi.','Beş lig şampiyonluğu kazandı ve Metin-Ali-Feyyaz üçlüsünde yer aldı.','Kariyerinde Beşiktaş ve kiralık olarak Vanspor’da oynadı.'], sourceUrl:'https://www.bjk.com.tr/tr/oyuncu/366/metin_tekin.html' },
  { id:'feyyazucar', name:'Feyyaz Uçar', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Beşiktaş','Fenerbahçe','Kuşadasıspor','Antalyaspor'], clues:['Bu Türk forvet Metin-Ali-Feyyaz üçlüsünün en golcü ismiydi.','Beşiktaş’ta 320 lig maçında 170 gol attı.','1994–95 sezonunda Beşiktaş’tan Fenerbahçe’ye transfer oldu.','Kariyerinde Beşiktaş, Fenerbahçe, Kuşadasıspor ve Antalyaspor’da oynadı.'], sourceUrl:'https://bjk.com.tr/tr/oyuncu/367/feyyaz_ucar.html' },
  { id:'aligultiken', name:'Ali Gültiken', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Beşiktaş','Kayserispor'], clues:['Bu Türk hücum oyuncusu Beşiktaş A takımına 1984’te yükseldi.','1987–88 sezonunda 38 maçta 30 gol attı.','Beşiktaş’la beş lig şampiyonluğu kazandı ve Metin-Ali-Feyyaz üçlüsünde oynadı.','Kariyerinde Beşiktaş ve Kayserispor’da forma giydi.'], sourceUrl:'https://bjk.com.tr/en/player/368/ali_gultiken.html' },
  { id:'selcukyula', name:'Selçuk Yula', country:'Türkiye', flag:'🇹🇷', rating:8, clubs:['Şekerspor','Fenerbahçe','Blau-Weiß 90 Berlin','Sarıyer','Galatasaray'], clues:['Bu Türk forvet kariyerine Şekerspor’da başladı.','Fenerbahçe’de 134 gol attı ve iki kez lig gol kralı oldu.','Almanya’da Blau-Weiß 90 Berlin’de, Türkiye’de Sarıyer ve Galatasaray’da oynadı.','Kariyerinde Şekerspor, Fenerbahçe, Blau-Weiß 90 Berlin, Sarıyer ve Galatasaray formalarını giydi.'], sourceUrl:'https://www.uefa.com/news-media/news/020c-0f887e97a3c4-077010af8b68-1000--fenerbahce-and-turkey-mourn-yula/' },
  { id:'tugaykerimoglu', name:'Tugay Kerimoğlu', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['Galatasaray','Rangers','Blackburn Rovers'], clues:['Bu Türk orta saha oyuncusu Galatasaray’da yetişti ve 1987–2000 arasında kulüpte oynadı.','2000’de İskoçya’ya gidip Rangers forması giydi.','Blackburn Rovers’ta sekiz sezon geçirdi.','Kariyerinin ana kulüpleri Galatasaray, Rangers ve Blackburn Rovers’tı.'], sourceUrl:'https://en.wikipedia.org/wiki/Tugay_Kerimo%C4%9Flu' },
  { id:'semihsenturk', name:'Semih Şentürk', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['Fenerbahçe','İzmirspor','Antalyaspor','İstanbul Başakşehir','Eskişehirspor'], clues:['Bu Türk forvet Fenerbahçe’de yetişti ve ilk profesyonel dönemini burada geçirdi.','2001–02 sezonunda kiralık olarak İzmirspor’da oynadı.','Fenerbahçe’de 2007–08 Süper Lig gol kralı oldu.','Kariyerinin son bölümünde Antalyaspor, İstanbul Başakşehir ve Eskişehirspor formaları giydi.'], sourceUrl:'https://www.tff.org/Default.aspx?kisiID=267117&pageId=30' },
  { id:'emremor', name:'Emre Mor', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['FC Nordsjælland','Borussia Dortmund','Celta Vigo','Galatasaray','Fatih Karagümrük','Fenerbahçe','Eyüpspor'], clues:['Bu Türk millî futbolcu Kopenhag’da doğdu ve Avrupa’daki çıkışını FC Nordsjælland’da yaptı.','2016’da Borussia Dortmund’a transfer oldu.','Celta Vigo’da oynadıktan sonra Türkiye’ye döndü.','Türkiye’de Galatasaray, Fatih Karagümrük, Fenerbahçe ve Eyüpspor formalarını giydi.'], sourceUrl:'https://www.tff.org/Default.aspx?kisiId=1898460&pageId=30' },
  { id:'cengizunder', name:'Cengiz Ünder', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['Altınordu','İstanbul Başakşehir','Roma','Leicester City','Olympique Marseille','Fenerbahçe'], clues:['Bu Türk kanat oyuncusu Bucaspor altyapısından sonra Altınordu’da profesyonel oldu.','İstanbul Başakşehir’deki sezonunda ligde 32 maçta yedi gol attı.','2017’de Roma’ya transfer oldu ve Şampiyonlar Ligi’nde gol attı.','Kariyerinde Leicester City, Olympique Marseille ve Fenerbahçe formaları da giydi.'], sourceUrl:'https://www.uefa.com/news-media/news/0236-0f8e4b51b8f5-7a741b82b74b-1000--uefa-com-s-weekly-wonderkid-cengiz-under/' },
  { id:'caglarsoyuncu', name:'Çağlar Söyüncü', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['Altınordu','SC Freiburg','Leicester City','Atlético Madrid','Fenerbahçe'], clues:['Bu Türk stoper Altınordu’da profesyonel oldu.','Almanya’da SC Freiburg forması giydi.','Leicester City ile Premier League’de oynadı.','Kariyerinde Atlético Madrid ve Fenerbahçe’de de forma giydi.'], sourceUrl:'https://www.uefa.com/uefachampionsleague/clubs/players/250082679--caglar-soyuncu/' },
  { id:'orkunkokcu', name:'Orkun Kökçü', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['Feyenoord','Benfica','Beşiktaş'], clues:['Bu Türk millî orta saha oyuncusu Haarlem’de doğdu ve 2014’te Feyenoord akademisine katıldı.','Feyenoord’da 175 maçta 32 gol attı.','2022–23 sezonunda Feyenoord’u lig şampiyonluğuna kaptan olarak taşıdı.','2023’te Benfica’ya, 2025’te Beşiktaş’a geçti.'], sourceUrl:'https://www.uefa.com/uefachampionsleague/news/0292-1c198b78ba10-9c05d5480e90-1000--benfica-vs-feyenoord-facts/' },
  { id:'irfancankahveci', name:'İrfan Can Kahveci', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['Gençlerbirliği','İstanbul Başakşehir','Fenerbahçe'], clues:['Bu Türk hücum oyuncusu Gençlerbirliği’nde profesyonel oldu.','İstanbul Başakşehir ile 2019–20 Süper Lig şampiyonluğu yaşadı.','2021’de Fenerbahçe’ye transfer oldu.','Türkiye’nin EURO 2020 kadrosunda yer aldı.'], sourceUrl:'https://www.uefa.com/uefachampionsleague/clubs/players/250046542--irfan-can-kahveci/' },
  { id:'keremakturkoglu', name:'Kerem Aktürkoğlu', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['Gölcükspor','24 Erzincanspor','Galatasaray','Benfica','Fenerbahçe'], clues:['Bu Türk kanat oyuncusu profesyonel çıkışını alt liglerde yaptı.','Galatasaray’da lig şampiyonlukları yaşadı ve Avrupa kupalarında öne çıktı.','2024’te Benfica’ya transfer oldu.','Benfica’dan sonra Fenerbahçe forması giydi.'], sourceUrl:'https://www.slbenfica.pt/en-us/agora/noticias/2024/09/02/futebol-benfica-kerem-akturkoglu-contratacao' },
  { id:'ferdikadioglu', name:'Ferdi Kadıoğlu', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['NEC Nijmegen','Fenerbahçe','Brighton & Hove Albion'], clues:['Bu Türk millî oyuncu Hollanda’da doğdu ve profesyonel kariyerine NEC Nijmegen’de başladı.','2018’de Fenerbahçe’ye katıldı.','Fenerbahçe’deki yıllarının ardından Premier League’e geçti.','2024’te Brighton & Hove Albion’a transfer oldu.'], sourceUrl:'https://www.brightonandhovealbion.com/media-article-popup/mft-transfer-news-ferdi-kadioglu-joins-albion-from-fenerbahce-august-2024' },
  { id:'ugurcancakir', name:'Uğurcan Çakır', country:'Türkiye', flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:['Trabzonspor','Galatasaray'], clues:['Bu Türk kaleci, Trabzonspor’da profesyonel kariyer yaptı.','EURO 2020’de Türkiye’nin kalesini korudu.','Trabzonspor ile 2021–22 Süper Lig şampiyonluğu yaşadı.','2025’te Galatasaray’a transfer oldu.'], sourceUrl:'https://www.galatasaray.org/p/1-ugurcan-cakir/3548' },
  { id:"berkankutlu", name:"Berkan Kutlu", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["FC Sion", "Alanyaspor", "Galatasaray", "Konyaspor", "Kocaelispor"], clues:["İsviçre’nin Monthey kentinde doğan bu Türk orta saha, Alanyaspor’da dikkat çekti.", "Alanyaspor’dan 2021’de Galatasaray’a transfer oldu.", "Konyaspor’da kiralık oynadıktan sonra Kocaelispor’a geçti.", "Kariyerinde FC Sion, Alanyaspor, Galatasaray, Konyaspor ve Kocaelispor formaları giydi."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=2292522&pageId=526" },
  { id:"abdulkerimbardakci", name:"Abdülkerim Bardakcı", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["Konyaspor", "Adana Demirspor", "Samsunspor", "Giresunspor", "Denizlispor", "Altay", "Galatasaray"], clues:["Konya doğumlu bu millî stoper, profesyonel kariyerinin büyük bölümünü Türkiye’de geçirdi.", "Konyaspor’dan kiralık olarak Adana Demirspor, Samsunspor, Giresunspor, Denizlispor ve Altay’da oynadı.", "2022’de Galatasaray’a katıldı ve kulüpte üst üste dört lig şampiyonluğu yaşadı.", "Kariyerindeki kulüpler arasında Konyaspor ve Galatasaray’ın yanı sıra beş kiralık durağı da var."], sourceUrl:"https://www.galatasaray.org/p/42-abdulkerim-bardakci/2924" },
  { id:"mertmuldur", name:"Mert Müldür", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["Rapid Wien", "Sassuolo", "Fenerbahçe"], clues:["Viyana’da doğan Türk millî sağ bek, profesyonel kariyerine Avusturya’da başladı.", "Rapid Wien’de forma giydikten sonra İtalya’ya, Sassuolo’ya transfer oldu.", "2023’te Fenerbahçe’ye katıldı.", "Kariyerindeki üç ana kulüp Rapid Wien, Sassuolo ve Fenerbahçe."], sourceUrl:"https://theanalyst.com/players/8889/mert-muldur/career" },
  { id:"yunusakgun", name:"Yunus Akgün", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["Galatasaray", "Adana Demirspor", "Leicester City"], clues:["Galatasaray altyapısında yetişen bu Türk hücum oyuncusu ilk lig maçına 2018’de çıktı.", "Adana Demirspor’da kiralık oynadığı dönemde A millî takıma yükseldi.", "Leicester City’de kiralık bir sezon geçirdikten sonra Galatasaray’a döndü.", "Galatasaray, Adana Demirspor ve Leicester City kariyerindeki kulüpler arasında."], sourceUrl:"https://www.galatasaray.org/p/11-yunus-akgun/872" },
  { id:"ismailyuksek", name:"İsmail Yüksek", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["Gölcükspor", "Balıkesirspor", "Adana Demirspor", "Bursaspor", "Fenerbahçe"], clues:["Bursa’da doğan bu Türk orta saha, profesyonel kariyerine Gölcükspor’da başladı.", "Fenerbahçe’ye gitmeden önce Balıkesirspor, Adana Demirspor ve Bursaspor’da kiralık oynadı.", "Fenerbahçe formasıyla Avrupa kupalarında ve Türkiye millî takımında sahaya çıktı.", "Kariyerindeki kulüpler Gölcükspor, Balıkesirspor, Adana Demirspor, Bursaspor ve Fenerbahçe."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=1427164&pageId=30" },
  { id:"salihozcan", name:"Salih Özcan", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["1. FC Köln", "Holstein Kiel", "VfL Wolfsburg", "Borussia Dortmund", "Beşiktaş"], clues:["Almanya’da doğan Türk millî orta saha, futbola Köln altyapısında başladı.", "Köln ve Holstein Kiel’in ardından Borussia Dortmund’da oynadı.", "Wolfsburg’da kiralık forma giydikten sonra Beşiktaş’a katıldı.", "Kariyerinde Köln, Holstein Kiel, Wolfsburg, Borussia Dortmund ve Beşiktaş var."], sourceUrl:"https://www.bjk.com.tr/tr/oyuncu/5378/salih-ozcan.html" },
  { id:"yusufyazici", name:"Yusuf Yazıcı", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["Trabzonspor", "Lille", "CSKA Moskova", "Olympiacos"], clues:["Trabzon’da yetişen bu Türk millî oyuncu, ilk takımında 120 maça çıktı.", "2019’da Trabzonspor’dan Lille’e transfer oldu.", "Lille ile Fransa şampiyonluğu kazandı ve CSKA Moskova’da kiralık oynadı.", "Kariyerindeki kulüpler Trabzonspor, Lille, CSKA Moskova ve Olympiacos."], sourceUrl:"https://www.olympiacos.org/en/2024/09/28/yusuf-yazici-joins-olympiacos/" },
  { id:"cenktosun", name:"Cenk Tosun", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["Eintracht Frankfurt", "Gaziantepspor", "Beşiktaş", "Everton", "Fenerbahçe"], clues:["Almanya’da yetişen bu Türk santrfor, profesyonel kariyerinin başında Eintracht Frankfurt’ta oynadı.", "Gaziantepspor’daki döneminden sonra Beşiktaş’a transfer oldu.", "Everton’da Premier League deneyimi yaşadı ve Türkiye’ye dönünce yeniden Beşiktaş forması giydi.", "Kariyerinde Frankfurt, Gaziantepspor, Beşiktaş, Everton ve Fenerbahçe formaları var."], sourceUrl:"https://bjk.com.tr/tr/haber/72062/cenk_tosun_un_28_milyon_euro_yu_asan_transferinin_ekonomik_kazanimlariyla_ilgili_bilgilendirme.html" },
  { id:"kaanayhan", name:"Kaan Ayhan", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["Schalke 04", "Eintracht Frankfurt", "Fortuna Düsseldorf", "Sassuolo", "Galatasaray"], clues:["Almanya’nın Gelsenkirchen kentinde doğan bu Türk millî savunmacı Schalke altyapısında yetişti.", "Schalke’den sonra Eintracht Frankfurt’ta kiralık, ardından Fortuna Düsseldorf’ta oynadı.", "Sassuolo’dan Galatasaray’a önce kiralık, ardından kalıcı olarak katıldı.", "Kariyerinde Schalke 04, Eintracht Frankfurt, Fortuna Düsseldorf, Sassuolo ve Galatasaray var."], sourceUrl:"https://www.galatasaray.org/p/23-kaan-ayhan/3108" },
  { id:"barisalperyilmaz", name:"Barış Alper Yılmaz", country:"Türkiye", flag:"🇹🇷", rating:8, playedInTurkey:true, clubs:["Rize Özel İdare Spor", "Ankara Demirspor", "Ankara Keçiörengücü", "Galatasaray"], clues:["Rize’de doğan Türk hücum oyuncusu futbola memleketindeki Rize Özel İdare Spor’da başladı.", "Profesyonel kariyerinin ilk durağı Ankara Demirspor oldu.", "Ankara Keçiörengücü’ndeki sezonunun ardından Galatasaray’a transfer edildi.", "Kariyerinde Rize Özel İdare Spor, Ankara Demirspor, Ankara Keçiörengücü ve Galatasaray formaları var."], sourceUrl:"https://www.galatasaray.org/p/53-baris-alper-yilmaz/2666" },
  { id:"erenelmali", name:"Eren Elmalı", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Kartalspor", "Kasımpaşa", "Trabzonspor", "Galatasaray"], clues:["İstanbul’da doğan bu Türk sol bek, futbola Kartalspor altyapısında başladı.", "Kasımpaşa’da gösterdiği performansın ardından Trabzonspor’a transfer oldu.", "Trabzonspor’da 111 maça çıktı; 2025’te Galatasaray’a katıldı.", "Kariyerinde Kartalspor, Kasımpaşa, Trabzonspor ve Galatasaray formaları giydi."], sourceUrl:"https://www.galatasaray.org/p/17-eren-elmali/3473" },
  { id:"taylanantalyali", name:"Taylan Antalyalı", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Muğlaspor", "Bucaspor", "Gençlerbirliği", "Kayseri Erciyesspor", "Hacettepe", "Erzurumspor", "Galatasaray", "Ankaragücü", "Samsunspor"], clues:["Muğla’nın Yatağan ilçesinde doğan bu Türk orta saha, futbola Muğlaspor’da başladı.", "Bucaspor’dan sonra Gençlerbirliği, Kayseri Erciyesspor ve Hacettepe’de forma giydi.", "Erzurumspor’dan Galatasaray’a geçti ve sarı-kırmızılı formayla 100 maça çıktı.", "Kariyerinde Galatasaray’ın yanı sıra Ankaragücü ve Samsunspor’da da oynadı."], sourceUrl:"https://www.galatasaray.org/haber/futbol/taylan-antalyali-galatasaray-la-100-macina-cikti/50971" },
  { id:"emrekilinc", name:"Emre Kılınç", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Boluspor", "Sivasspor", "Galatasaray", "Ankaragücü", "Samsunspor"], clues:["Sakarya’da doğan Türk kanat oyuncusu, profesyonel kariyerine Boluspor’da başladı.", "Sivasspor’da üç sezon oynadı ve A millî takıma yükseldi.", "2020’de Galatasaray’a katıldı; sonrasında Ankaragücü’nde kiralık oynadı.", "2023’te Samsunspor’a geçti; kariyerindeki kulüpler arasında Boluspor, Sivasspor ve Galatasaray da var."], sourceUrl:"https://www.samsunspor.com.tr/emre-kilinc-tr" },
  { id:"emreakbaba", name:"Emre Akbaba", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Antalyaspor", "Kahramanmaraşspor", "Alanyaspor", "Galatasaray"], clues:["Fransa’da doğan Türk orta saha, profesyonel kariyerine Antalyaspor’da başladı.", "Alanyaspor’da yükselişe geçip takımının Süper Lig’e çıkmasına katkı sağladı.", "2018’de Galatasaray’a transfer oldu ve Alanyaspor’a kiralık döndü.", "Kariyerinde Antalyaspor, Kahramanmaraşspor, Alanyaspor ve Galatasaray formaları giydi."], sourceUrl:"https://www.galatasaray.org/haber/futbol/hos-geldin-emre-akbaba/40131" },
  { id:"ozantufan", name:"Ozan Tufan", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Bursaspor", "Fenerbahçe", "Watford", "Hull City", "Trabzonspor"], clues:["Bursa’da doğan bu Türk orta saha, futbola Bursaspor altyapısında başladı.", "2015’te Bursaspor’dan Fenerbahçe’ye transfer oldu.", "İngiltere’de Watford ve Hull City’de oynadı.", "2024’te Trabzonspor’a katıldı; kariyerinde Bursaspor ve Fenerbahçe de var."], sourceUrl:"https://www.trabzonspor.org.tr/tr/branslar/futbol/a-takimi-5/ozan-tufan-38" },
  { id:"oguzaydin", name:"Oğuz Aydın", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Bucaspor", "Karacabey Belediyespor", "Alanyaspor", "Fenerbahçe"], clues:["A millî takım tercihini Türkiye’den yana kullanan bu kanat oyuncusu, kariyerine Bucaspor’da başladı.", "Alanyaspor’da çıkış yaptı ve 2024’te Fenerbahçe’ye transfer oldu.", "A millî takımdaki ilk maçına 2024’te İtalya karşısında çıktı.", "Kariyerinde Bucaspor, Karacabey Belediyespor, Alanyaspor ve Fenerbahçe formaları var."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=1884156&pageId=526" },
  { id:"halildervisoglu", name:"Halil Dervişoğlu", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Sparta Rotterdam", "Brentford", "Twente", "Galatasaray", "Burnley"], clues:["Rotterdam’da doğan Türk millî forvet, profesyonel kariyerine Sparta Rotterdam’da başladı.", "2020’de İngiltere’ye gidip Brentford’a transfer oldu.", "Twente ve Burnley’de kiralık oynadı; Galatasaray’da da iki ayrı dönemi oldu.", "Kariyerindeki kulüpler arasında Sparta Rotterdam, Brentford, Twente, Burnley ve Galatasaray var."], sourceUrl:"https://www.galatasaray.org/haber/futbol/evine-yeniden-hos-geldin-halil-dervisoglu/53553" },
  { id:"abdulkadiromur", name:"Abdülkadir Ömür", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Trabzonspor", "Hull City"], clues:["Trabzon doğumlu bu Türk hücum oyuncusu, Trabzonspor altyapısında yetişti.", "Trabzonspor A takımında ilk maçına 16 yaşındayken çıktı.", "2021–22 Süper Lig şampiyonluğunu Trabzonspor’la kazandı.", "Sekiz yıl A takımında oynadığı Trabzonspor’dan 2024’te Hull City’ye transfer oldu."], sourceUrl:"https://www.aa.com.tr/tr/futbol/abdulkadir-omur-trabzonsporda-8-yil-gecirdi/3125319" },
  { id:"canuzun", name:"Can Uzun", country:"Türkiye", flag:'🇹🇷', rating:6, playedInTurkey:false, clubs:["SSV Jahn Regensburg", "FC Ingolstadt 04", "1. FC Nürnberg", "Eintracht Frankfurt"], clues:["Regensburg doğumlu bu Türk millî hücum oyuncusunun Almanya ve Türkiye vatandaşlığı var.", "SSV Jahn Regensburg ve FC Ingolstadt altyapılarından sonra 15 yaşında Nürnberg’e geçti.", "Nürnberg’de 2023–24 sezonunda 19 gol attı.", "2024’te Eintracht Frankfurt’a transfer oldu; kariyerinde Nürnberg ve Frankfurt öne çıkıyor."], sourceUrl:"https://en.eintracht.de/squad/can-uzun/" },
  { id:"denizgul", name:"Deniz Gül", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Hammarby TFF", "FC Porto", "Galatasaray"], clues:["Stockholm doğumlu Türk millî forvet, İsveç altyapı kulüplerinde yetişti.", "2023’te Hammarby TFF’de 23 maçta 14 gol kaydetti.", "2024’te FC Porto’ya transfer oldu ve Portekiz şampiyonluğu yaşadı.", "2026’da Galatasaray’a katıldı; Türkiye A millî takımında da forma giydi."], sourceUrl:"https://www.galatasaray.org/p/deniz-gul/3757" },
  { id:"kenanyildiz", name:"Kenan Yıldız", country:"Türkiye", flag:'🇹🇷', rating:9, playedInTurkey:false, clubs:["Bayern Münih", "Juventus"], clues:["Almanya’da doğan bu Türk hücum oyuncusu, Türkiye A millî takımını seçti.", "Yedi yaşında Bayern Münih altyapısına girdi ve yaklaşık on yıl orada kaldı.", "2022’de Juventus’a katılıp genç takımlardan A takıma yükseldi.", "Juventus’ta 10 numaralı formayı giyiyor; sözleşmesi 2030’a kadar uzatıldı."], sourceUrl:"https://www.juventus.com/en/news/articles/kenan-yildiz-renews-until-2030?appview=true" },
  { id:"ozankabak", name:"Ozan Kabak", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Galatasaray", "VfB Stuttgart", "Schalke 04", "Liverpool", "Norwich City", "TSG Hoffenheim"], clues:["Ankara’da doğan Türk stoper, Galatasaray altyapısında yetişti.", "18 yaşındayken Almanya’ya gidip Stuttgart’a transfer oldu.", "Schalke ve Liverpool’un ardından Hoffenheim’da forma giydi.", "Kariyerinde Galatasaray, Stuttgart, Schalke, Liverpool, Norwich City ve Hoffenheim var."], sourceUrl:"https://datencenter.dfb.de/datencenter/personen/ozan-kabak/spieler" },
  { id:"ahmetcankaplan", name:"Ahmetcan Kaplan", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Trabzonspor", "Ajax", "NEC Nijmegen"], clues:["Trabzon doğumlu bu Türk stoper, şehrinin takımı Trabzonspor’un altyapısında yetişti.", "2022 yazında Ajax’a transfer oldu.", "Ajax A takımında 25 kez oynadı; bir sezon NEC Nijmegen’de kiralık kaldı.", "2026’da NEC’ye kalıcı olarak geçti."], sourceUrl:"https://english.ajax.nl/articles/ahmetcan-kaplan-joins-nec" },
  { id:"serdaraziz", name:"Serdar Aziz", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Bursaspor", "Galatasaray", "Fenerbahçe"], clues:["Bursa’da doğan bu Türk stoper, Bursaspor’da yetişip A takıma çıktı.", "2016’da Bursaspor’dan Galatasaray’a transfer oldu.", "2019’da Galatasaray’dan Fenerbahçe’ye geçti.", "Türkiye millî takımıyla EURO 2016 geniş kadrosunda yer aldı."], sourceUrl:"https://haberintelifi.aa.com.tr/tr/futbol/serdar-aziz-fenerbahcede/1379550" },
  { id:"ahmedkutucu", name:"Ahmed Kutucu", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Schalke 04", "İstanbul Başakşehir", "Eyüpspor", "Galatasaray", "Çaykur Rizespor"], clues:["Gelsenkirchen’de doğan Türk hücum oyuncusu Schalke altyapısında yetişti.", "2023’te Eyüpspor’a katıldı ve takımının Süper Lig’e çıkışında 14 gol attı.", "2025’te Galatasaray’a transfer oldu.", "Kariyerinde Schalke, İstanbul Başakşehir, Eyüpspor, Galatasaray ve Çaykur Rizespor var."], sourceUrl:"https://www.galatasaray.org/en/haber/football/galatasaray-sign-ahmed-kutucu/57047" },
  { id:"mertgunok", name:"Mert Günok", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Fenerbahçe", "Bursaspor", "İstanbul Başakşehir", "Beşiktaş"], clues:["Fenerbahçe altyapısında yetişen bu Türk kaleci, A millî takıma genç yaşta çağrıldı.", "Fenerbahçe’den sonra Bursaspor ve İstanbul Başakşehir’de birinci kaleci olarak oynadı.", "2021’de Beşiktaş’a katıldı; kulüple iki Süper Kupa ve bir Türkiye Kupası kazandı.", "EURO 2024’te Avusturya maçının son anlarında yaptığı kurtarışla öne çıktı."], sourceUrl:"https://bjk.com.tr/tr/mobil/haber?news_id=93308" },
  { id:"tayfurbingol", name:"Tayfur Bingöl", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Gençlerbirliği", "Hacettepe", "Alanyaspor", "Beşiktaş", "Eyüpspor", "Kocaelispor"], clues:["Çankaya doğumlu bu Türk oyuncu, Gençlerbirliği altyapısından yetişti.", "Hacettepe ve Alanyaspor’da oynadı; 2022’de Beşiktaş’a kiralık geldi.", "2023’te Beşiktaş onu Alanyaspor’dan bonservisiyle aldı.", "2025’te Kocaelispor’a geçti; kariyerinde Eyüpspor’da kiralık dönemi de var."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=649160&pageId=30" },
  { id:"berkayozcan", name:"Berkay Özcan", country:"Türkiye", flag:'🇹🇷', rating:6, playedInTurkey:true, clubs:["VfB Stuttgart", "Hamburger SV", "İstanbul Başakşehir", "Çaykur Rizespor", "Fatih Karagümrük"], clues:["Karlsruhe’de doğan bu Türk millî orta saha Almanya’da yetişti.", "VfB Stuttgart’ta profesyonel oldu ve Hamburg’da kiralık oynadı.", "2019’da İstanbul Başakşehir’e transfer edildi.", "TFF kayıtlarında Rizespor ve Fatih Karagümrük kiralık dönemleri de yer alıyor."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=2217525&pageId=30" },
  { id:"bartugelmaz", name:"Bartuğ Elmaz", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Galatasaray", "Fenerbahçe", "Sivasspor", "Fatih Karagümrük"], clues:["Çerkezköy doğumlu Türk orta saha, Galatasaray altyapısında yetişti.", "2023’te Fenerbahçe’ye transfer oldu.", "Sivasspor’da kiralık oynadı ve 2026’da yeniden Fenerbahçe’yle sözleşme yeniledi.", "Kariyerinde Galatasaray, Fenerbahçe, Sivasspor ve Fatih Karagümrük bulunuyor."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=1571223&pageId=526" },
  { id:"dogukansinik", name:"Doğukan Sinik", country:"Türkiye", flag:'🇹🇷', rating:6, playedInTurkey:true, clubs:["Antalyaspor", "Hull City", "Hatayspor"], clues:["Antalya doğumlu Türk kanat oyuncusu, Antalyaspor altyapısında yetişti.", "2022’de Hull City’ye transfer oldu.", "Hull’dan Antalyaspor’a ve ardından Hatayspor’a kiralık döndü.", "2025–26 sezonunda yeniden Antalyaspor’a katıldı; Türkiye A millî takımında altı kez oynadı."], sourceUrl:"https://www.antalyaspor.com.tr/tr/a-takim/dogukan-sinik.html" },
  { id:"yusufsari", name:"Yusuf Sarı", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Trabzonspor", "Çaykur Rizespor", "Adana Demirspor", "İstanbul Başakşehir"], clues:["Fransa’da doğan Türk millî kanat oyuncusu profesyonel kariyerine Fransa’da başladı.", "2019’da Trabzonspor’a katıldı.", "Çaykur Rizespor ve Adana Demirspor’da forma giydi.", "2025’te İstanbul Başakşehir’e transfer oldu."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=2089857&pageId=526" },
  { id:"merthakanyandas", name:"Mert Hakan Yandaş", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Bursa Güven", "Bucaspor", "Menemen Belediyespor", "Sivasspor", "Fenerbahçe"], clues:["Bursa’da doğan bu Türk orta saha amatör futbola Bursa Güven’de başladı.", "Bucaspor ve Menemen’in ardından Sivasspor’da çıkış yaptı.", "2020’de Fenerbahçe’ye transfer oldu.", "TFF kariyer kaydında Bursa Güven, Bucaspor, Menemen, Sivasspor ve Fenerbahçe var."], sourceUrl:"https://www.tff.org/Default.aspx?kisiID=976675&pageID=30" },
  { id:"beratozdemir", name:"Berat Özdemir", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Gençlerbirliği", "Trabzonspor", "Al-Ettifaq"], clues:["Kayseri doğumlu Türk orta saha, Gençlerbirliği’nde profesyonel oldu.", "2021’de Trabzonspor’a transfer edildi ve lig şampiyonluğu kazandı.", "2022’de Suudi Arabistan’ın Al-Ettifaq takımına geçti.", "2023’te Trabzonspor’a kiralık olarak döndü."], sourceUrl:"https://www.trabzonspor.org.tr/tr/haberler/kamuoyuna-duyuru-04-09-2023" },
  { id:"umutbulut", name:"Umut Bulut", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Petrolofisi", "MKE Ankaragücü", "Trabzonspor", "Toulouse", "Galatasaray", "Kayserispor", "Yeni Malatyaspor", "Sarıyer"], clues:["Yeşilhisar’da doğan Türk santrfor, futbol hayatına Petrolofisi’nde başladı.", "Ankaragücü ve İnegölspor dönemlerinin ardından 2006’da Trabzonspor’a transfer oldu.", "Toulouse’da oynadıktan sonra Galatasaray forması giydi.", "TFF kayıtlarında Kayserispor, Yeni Malatyaspor ve Sarıyer dönemleri de var."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=527720&pageId=526" },
  { id:"volkansen", name:"Volkan Şen", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Bursaspor", "Trabzonspor", "Fenerbahçe", "Adana Demirspor"], clues:["Bursa’da yetişen bu Türk kanat oyuncusu Bursaspor’da profesyonel oldu.", "Bursaspor’un 2009–10 şampiyonluğunda önemli rol oynadı.", "2011’de Trabzonspor’a, 2015’te Fenerbahçe’ye transfer oldu.", "Kariyerinin ilerleyen döneminde Adana Demirspor forması da giydi."], sourceUrl:"https://www.tff.org/Default.aspx?kisiID=427346&pageId=526" },
  { id:"olcanadin", name:"Olcan Adın", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Fenerbahçe", "Karşıyaka", "Gaziantepspor", "Trabzonspor", "Galatasaray"], clues:["Türk millî oyuncu, genç yaşta Fenerbahçe’de futbola başladı.", "Gaziantepspor’da 2010–11 sezonunda 12 gol attı.", "2011 sonunda Trabzonspor’a transfer oldu.", "2014’te Galatasaray’a katıldı; kariyerinde Karşıyaka da var."], sourceUrl:"https://www.galatasaray.org/p/olcan-adin/37" },
  { id:"tolgazengin", name:"Tolga Zengin", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Trabzon İdmanocağı", "Trabzonspor", "Beşiktaş"], clues:["Hopa doğumlu Türk kaleci futbola Trabzon İdmanocağı’nda başladı.", "1998’de Trabzonspor altyapısına geçti ve 2003’te A takıma yükseldi.", "2013’te Trabzonspor kaptanıyken Beşiktaş’a transfer oldu.", "Türkiye A millî takımında 22 kez forma giydi."], sourceUrl:"https://www.bjk.com.tr/tr/haber/56137/" },
  { id:"semihkaya", name:"Semih Kaya", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Aliağa Petkimspor", "Galatasaray", "Gaziantepspor", "Kartalspor", "Sparta Prag", "Yeni Malatyaspor"], clues:["Bergama’da doğan Türk stoper, Aliağa Petkimspor’dan Galatasaray altyapısına geçti.", "Gaziantepspor ve Kartalspor’da kiralık oynadıktan sonra 2011’de Galatasaray’a döndü.", "Sparta Prag ve Yeni Malatyaspor’da da forma giydi.", "Galatasaray’la dört lig şampiyonluğu kazandı ve 2022’de profesyonel kariyerini bitirdi."], sourceUrl:"https://www.trthaber.com/haber/spor/semih-kaya-profesyonel-futbol-kariyerini-noktaladi-701079.html" },
  { id:"yasinoztekin", name:"Yasin Öztekin", country:"Türkiye", flag:'🇹🇷', rating:8, playedInTurkey:true, clubs:["Borussia Dortmund", "Gençlerbirliği", "Trabzonspor", "Kayseri Erciyesspor", "Galatasaray", "Göztepe", "Sivasspor", "Uşakspor"], clues:["Dortmund’da doğan bu Türk kanat oyuncusu Borussia Dortmund altyapısında on yıl geçirdi.", "2011’de Gençlerbirliği’ne, ardından Trabzonspor ve Kayseri Erciyesspor’a geçti.", "2014’te Galatasaray’a katıldı ve 2015’te kazanılan üç kupada önemli rol oynadı.", "2026 TFF kayıtlarında Uşakspor’da görünüyor; kariyerinde Göztepe ve Sivasspor da var."], sourceUrl:"https://www.tff.org/Default.aspx?kisiID=1384873&pageId=526" },
  { id:"alisasalvural", name:"Ali Şaşal Vural", country:"Türkiye", flag:'🇹🇷', rating:6, playedInTurkey:true, clubs:["Altay", "Eskişehirspor", "Sivasspor"], clues:["İzmir’in Konak ilçesinde doğan Türk kaleci futbola Altay’da başladı.", "2009’da Altay’da profesyonel oldu.", "2014’te Eskişehirspor’a transfer oldu.", "2018’den beri Sivasspor forması giyiyor."], sourceUrl:"https://www.tff.org/Default.aspx?kisiId=876250&pageId=526" },

  {
      "id": "gokhantore",
      "name": "Gökhan Töre",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Hamburg",
        "Chelsea",
        "Beşiktaş",
        "Yeni Malatyaspor",
        "Adana Demirspor",
        "Konyaspor"
      ],
      "clues": [
        "Bu Türk kanat oyuncusu kariyerinde Hamburg forması giydi.",
        "Köln’de doğdu ve 17 yaşında Chelsea’ye transfer oldu.",
        "Chelsea genç takımıyla FA Gençlik Kupası ve Rezerv Lig zaferleri yaşadı.",
        "Kariyerinde Hamburg, Chelsea, Beşiktaş, Yeni Malatyaspor, Adana Demirspor ve Konyaspor’da oynadı."
      ],
      "articleUrl": "https://www.tff.org/Default.aspx?kisiID=1063503&pageId=526"
    },
    {
      "id": "sabrisaroglu",
      "name": "Sabri Sarıoğlu",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Yeni Özkartalspor",
        "Galatasaray",
        "Göztepe"
      ],
      "clues": [
        "Bu Türk futbolcu kariyerinde Galatasaray forması giydi.",
        "Çarşamba’da doğdu; 1995’te Yeni Özkartalspor’da futbola başladı.",
        "Galatasaray altyapısından A takıma yükselip kulüple beş lig şampiyonluğu yaşadı.",
        "Kariyerindeki kulüpler Yeni Özkartalspor, Galatasaray ve Göztepe’dir."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Default.aspx?kisiID=481718&pageId=526"
    },
    {
      "id": "ugurboral",
      "name": "Uğur Boral",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Gaziosmanpaşa Karadenizspor",
        "Alibeyköyspor",
        "Kocaelispor",
        "Gençlerbirliği",
        "Ankaraspor",
        "Fenerbahçe"
      ],
      "clues": [
        "Bu Türk oyuncu kariyerinde Kocaelispor forması giydi.",
        "İstanbul’da doğdu; futbola Gaziosmanpaşa Karadenizspor’da başladı.",
        "Kocaelispor, Gençlerbirliği ve Ankaraspor’dan sonra 2006’da Fenerbahçe’ye transfer edildi.",
        "Kariyerinde Gaziosmanpaşa Karadenizspor, Alibeyköyspor, Kocaelispor, Gençlerbirliği, Ankaraspor ve Fenerbahçe’de oynadı."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Resources/TFF/Documents/2-95%20Turkce.pdf#page=25"
    },
    {
      "id": "tayfurhavutcu",
      "name": "Tayfur Havutçu",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "SV Darmstadt 98",
        "Fenerbahçe",
        "Kocaelispor",
        "Beşiktaş"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Kocaelispor forması giydi.",
        "1970’te Almanya’da doğdu ve kariyerinin bir bölümünü SV Darmstadt 98’de geçirdi.",
        "Fenerbahçe ve Kocaelispor’da oynadıktan sonra Beşiktaş’a katıldı.",
        "Kulüp kariyerinde SV Darmstadt 98, Fenerbahçe, Kocaelispor ve Beşiktaş yer aldı."
      ],
      "retired": true,
      "articleUrl": "https://bjk.com.tr/tr/oyuncu/372/tayfur_havutcu.html?fromMobile=true"
    },
    {
      "id": "ergunpenbe",
      "name": "Ergün Penbe",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Gençlerbirliği",
        "Galatasaray",
        "Gaziantepspor"
      ],
      "clues": [
        "Bu Türk futbolcu kariyerinde Gençlerbirliği forması giydi.",
        "1972 doğumlu oyuncu profesyonel kariyerinin erken döneminde Galatasaray’a geçti.",
        "Galatasaray’da uzun yıllar oynadı; 2000 Avrupa Şampiyonası ve 2002 Dünya Kupası kadrolarında yer aldı.",
        "Kariyerindeki kulüpler Gençlerbirliği, Galatasaray ve Gaziantepspor’dur."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Default.aspx?kisiId=23330&pageId=30"
    },
    {
      "id": "hakanbalta",
      "name": "Hakan Balta",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Hertha Berlin",
        "Vestel Manisaspor",
        "Galatasaray"
      ],
      "clues": [
        "Bu Türk savunma oyuncusu kariyerinde Vestel Manisaspor forması giydi.",
        "Berlin’de doğdu ve Hertha Berlin altyapısında yetişti.",
        "2007’de Galatasaray’a transfer oldu; kulüple beş lig şampiyonluğu kazandı ve 2018’de futbolu bıraktı.",
        "Kariyerinde Hertha Berlin, Vestel Manisaspor ve Galatasaray’da oynadı."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Default.aspx?ftxtId=47951&pageId=200"
    },
    {
      "id": "servetcetin",
      "name": "Servet Çetin",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Kartalspor",
        "Göztepe",
        "Denizlispor",
        "Fenerbahçe",
        "Sivasspor",
        "Galatasaray",
        "Mersin İdman Yurdu"
      ],
      "clues": [
        "Bu Türk stoper kariyerinde Denizlispor forması giydi.",
        "Iğdır’ın Tuzluca ilçesinde doğdu ve 1999’da Kartalspor’da profesyonel oldu.",
        "Fenerbahçe’den Sivasspor’a geçti; Sivasspor’daki performansıyla Galatasaray’a transfer edildi.",
        "Kariyerinde Kartalspor, Göztepe, Denizlispor, Fenerbahçe, Sivasspor, Galatasaray ve Mersin İdman Yurdu var."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Default.aspx?kisiId=443959&pageId=30"
    },
    {
      "id": "gokhanzan",
      "name": "Gökhan Zan",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Hatayspor",
        "Dardanelspor",
        "Beşiktaş",
        "Gaziantepspor",
        "Galatasaray"
      ],
      "clues": [
        "Bu Türk stoper kariyerinde Dardanelspor forması giydi.",
        "Antakya doğumlu oyuncu 1999’da Hatayspor’da profesyonel oldu.",
        "2003’te Beşiktaş’a transfer edildi ve 2004–05 sezonunu Gaziantepspor’da kiralık geçirdi.",
        "Kariyerinde Hatayspor, Dardanelspor, Beşiktaş, Gaziantepspor ve Galatasaray’da oynadı."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Resources/TFF/Documents/2-95%20Turkce.pdf#page=19"
    },
    {
      "id": "emreask",
      "name": "Emre Aşık",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Sönmez Filamentspor",
        "Balıkesirspor",
        "Fenerbahçe",
        "İstanbulspor",
        "Galatasaray",
        "Beşiktaş",
        "Ankaraspor"
      ],
      "clues": [
        "Bu Türk savunma oyuncusu kariyerinde Balıkesirspor forması giydi.",
        "Profesyonel futbola Sönmez Filamentspor’da başladı.",
        "Galatasaray, Beşiktaş ve Fenerbahçe’de forma giydi; 2002 Dünya Kupası’nda üçüncü olan Türkiye kadrosundaydı.",
        "Kariyerinde Balıkesirspor, Fenerbahçe, İstanbulspor, Galatasaray, Beşiktaş ve Ankaraspor’da oynadı."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Resources/TFF/Documents/2-95%20Turkce.pdf#page=20"
    },
    {
      "id": "ibrahimuzulmez",
      "name": "İbrahim Üzülmez",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Gönen Spor",
        "İskenderun Demir Çelikspor",
        "Kardemir Karabükspor",
        "Amasyaspor",
        "Gaziantepspor",
        "Beşiktaş"
      ],
      "clues": [
        "Bu Türk sol bek kariyerinde Gaziantepspor forması giydi.",
        "Beşiktaş’a geçmeden önce İskenderun Demir Çelikspor ve Kardemir Karabükspor’da oynadı.",
        "35 yaşındayken yeniden A Millî Takım’a çağrıldı ve İspanya maçlarında forma giydi.",
        "Kariyerinde Gönen Spor, İskenderun Demir Çelikspor, Kardemir Karabükspor, Amasyaspor, Gaziantepspor ve Beşiktaş’ta oynadı."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Default.aspx?kisiId=24959&pageId=526"
    },
    {
      "id": "ibrahimtoraman",
      "name": "İbrahim Toraman",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "GASKİ Spor",
        "Gaziantepspor",
        "Beşiktaş"
      ],
      "clues": [
        "Bu Türk savunma oyuncusu kariyerinde Gaziantepspor forması giydi.",
        "Profesyonel kariyerinin ilk döneminde GASKİ Spor’da oynadı.",
        "2004’te Beşiktaş’a transfer oldu ve kulüpte uzun süre forma giydi.",
        "Kariyerindeki kulüpler GASKİ Spor, Gaziantepspor ve Beşiktaş’tır."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Default.aspx?kisiId=618819&pageId=30"
    },
    {
      "id": "mehmetaurelio",
      "name": "Mehmet Aurelio",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Olaria",
        "Trabzonspor",
        "Fenerbahçe",
        "Real Betis",
        "Beşiktaş"
      ],
      "clues": [
        "Bu Türk millî orta saha oyuncusu kariyerinde Trabzonspor forması giydi.",
        "Rio de Janeiro’da doğdu; Türkiye’ye gelmeden önce Olaria’da oynuyordu.",
        "2006’da Türk vatandaşlığına geçti ve Mehmet adını aldı; EURO 2008’de Türkiye ile yarı finale çıktı.",
        "Kariyerinde Trabzonspor, Fenerbahçe, Real Betis ve Beşiktaş’ta oynadı."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Default.aspx?kisiId=29812&pageId=30"
    },
    {
      "id": "omererdogan",
      "name": "Ömer Erdoğan",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "FC St. Pauli",
        "Erzurumspor",
        "Diyarbakırspor",
        "Galatasaray",
        "Malatyaspor",
        "Bursaspor"
      ],
      "clues": [
        "Bu Türk savunma oyuncusu kariyerinde Diyarbakırspor forması giydi.",
        "Kassel’de doğdu ve genç yaşta FC St. Pauli’ye geçti.",
        "Erzurumspor ve Galatasaray’dan sonra Bursaspor’a katıldı; 2010’da lig şampiyonluğu yaşadı.",
        "Kariyerinde FC St. Pauli, Erzurumspor, Diyarbakırspor, Galatasaray, Malatyaspor ve Bursaspor var."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/default.aspx?1317pg=12&ftxtid=1604&pageid=286"
    },
    {
      "id": "fatihakyel",
      "name": "Fatih Akyel",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Galatasaray",
        "Real Mallorca",
        "Fenerbahçe"
      ],
      "clues": [
        "Bu Türk savunma oyuncusu kariyerinde Real Mallorca forması giydi.",
        "Galatasaray altyapısından A takıma yükseldi.",
        "Galatasaray’la üç lig şampiyonluğu, UEFA Kupası ve UEFA Süper Kupası kazandı.",
        "2001’de Mallorca’ya geçti; aynı yıl Türkiye’ye dönüp Fenerbahçe’de oynadı."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Resources/Tamsaha/225/44-45/"
    },
    {
      "id": "serhatakn",
      "name": "Serhat Akın",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Fenerbahçe",
        "RSC Anderlecht",
        "1. FC Köln"
      ],
      "clues": [
        "Bu Türk forvet kariyerinde Fenerbahçe forması giydi.",
        "Fenerbahçe’deki beş sezonunda “Kadıköy’ün Boğası” lakabıyla tanındı.",
        "Belçika’da Anderlecht’e transfer oldu; bu dönemde ağır bir sakatlık yaşadı.",
        "Kariyerinde Fenerbahçe, Anderlecht ve 1. FC Köln formaları giydi."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/default.aspx?1317pg=3&ftxtID=5589&pageID=286"
    },
    {
      "id": "ayhanakman",
      "name": "Ayhan Akman",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Gaziantepspor",
        "Beşiktaş",
        "Galatasaray"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Gaziantepspor forması giydi.",
        "1995’te Gaziantepspor’da profesyonel oldu.",
        "Üç yıl sonra Beşiktaş’a transfer edildi; Galatasaray’da çıkış yaptı.",
        "Kariyerindeki kulüpler arasında Gaziantepspor, Beşiktaş ve Galatasaray bulunuyor."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Resources/TFF/Documents/2-95%20Ingilizce.pdf#page=34"
    },
    {
      "id": "umitozat",
      "name": "Ümit Özat",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Gençlerbirliği",
        "Bursaspor",
        "Fenerbahçe",
        "1. FC Köln"
      ],
      "clues": [
        "Bu Türk sol bek kariyerinde Bursaspor forması giydi.",
        "Gençlerbirliği’nde profesyonel oldu ve 2000’de Bursaspor’a geçti.",
        "2001’de Fenerbahçe’ye transfer edildi, takım kaptanlığı yaptı ve 2007’de FC Köln’e gitti.",
        "Kariyerinde Gençlerbirliği, Bursaspor, Fenerbahçe ve 1. FC Köln formaları giydi."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Resources/TFF/Documents/002011/Mac-Kitaplari/2010-2011-Turkiye-Kupasi-Kitabi.pdf#page=35"
    },
    {
      "id": "egemenkorkmaz",
      "name": "Egemen Korkmaz",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Balıkesirspor",
        "Kartalspor",
        "Bursaspor",
        "Trabzonspor",
        "Beşiktaş",
        "Fenerbahçe",
        "FC Wil 1900",
        "İstanbul Başakşehir",
        "BB Erzurumspor"
      ],
      "clues": [
        "Bu Türk stoper kariyerinde Kartalspor forması giydi.",
        "Futbol hayatına Balıkesirspor’da başladı.",
        "Trabzonspor, Beşiktaş ve Fenerbahçe’de oynadı; Fenerbahçe ile lig, kupa ve Süper Kupa kazandı.",
        "Kariyerinde Bursaspor, Trabzonspor, Beşiktaş, Fenerbahçe, FC Wil 1900 ve İstanbul Başakşehir de var."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/Default.aspx?ftxtId=47725&pageId=200"
    },
    {
      "id": "serkanbalc",
      "name": "Serkan Balcı",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Pamukspor",
        "Bodrum Yalıkavakspor",
        "Gençlerbirliği",
        "Fenerbahçe",
        "Trabzonspor",
        "Antalyaspor"
      ],
      "clues": [
        "Bu Türk sağ bek kariyerinde Gençlerbirliği forması giydi.",
        "Futbola Pamukspor’da başladı, Bodrum Yalıkavakspor’da oynadı.",
        "Gençlerbirliği’nden sonra Fenerbahçe’ye geçti ve lig şampiyonluğu yaşadı.",
        "Kariyerinde Trabzonspor ve Antalyaspor’da da forma giydi."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/default.aspx?ftxtID=3148&pageID=286"
    },
    {
      "id": "gokhanunal",
      "name": "Gökhan Ünal",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Yozgatspor",
        "Kayserispor",
        "Trabzonspor",
        "Fenerbahçe",
        "İstanbul Başakşehir"
      ],
      "clues": [
        "Bu Türk forvet kariyerinde Yozgatspor forması giydi.",
        "Kayserispor’da gösterdiği performansla millî takıma yükseldi.",
        "2005–06 sezonunda Kayserispor formasıyla Süper Lig gol kralı oldu.",
        "Kariyerinde Trabzonspor, Fenerbahçe ve İstanbul Başakşehir’de de oynadı."
      ],
      "retired": true,
      "articleUrl": "https://www.tff.org/default.aspx?kisiId=557340&pageId=30"
    },

  {
      "id": "salihucan",
      "name": "Salih Uçan",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Bucaspor",
        "Fenerbahçe",
        "Roma",
        "Empoli",
        "Alanyaspor",
        "Beşiktaş",
        "İstanbul Başakşehir",
        "Gençlerbirliği"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Bucaspor forması giydi.",
        "Bucaspor’da 16 yaşındayken Süper Lig’de şans buldu.",
        "Fenerbahçe’den İtalya’ya gidip Roma ve Empoli’de oynadı.",
        "Kariyerinde Alanyaspor, Beşiktaş, İstanbul Başakşehir ve Gençlerbirliği de var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=884378&pageId=526"
    },
    {
      "id": "efecankaraca",
      "name": "Efecan Karaca",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Kireçburnu",
        "Galatasaray",
        "Kartalspor",
        "Adanaspor",
        "Karabükspor",
        "Alanyaspor",
        "Sarıyer"
      ],
      "clues": [
        "Bu Türk kanat oyuncusu kariyerinde Alanyaspor forması giydi.",
        "İstanbul’da doğdu ve Galatasaray altyapısında yetişti.",
        "Uzun süre alt liglerde oynadıktan sonra 29 yaşında A Millî Takım’a seçildi.",
        "Kariyerinde Galatasaray, Adanaspor, Karabükspor, Alanyaspor ve Sarıyer de var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=707223&pageId=526"
    },
    {
      "id": "alperpotuk",
      "name": "Alper Potuk",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Eskişehirspor",
        "Fenerbahçe",
        "MKE Ankaragücü",
        "Bodrum FK"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Eskişehirspor forması giydi.",
        "Bolvadin’de doğdu ve Eskişehirspor’da profesyonel oldu.",
        "2013’te Fenerbahçe’ye transfer edildi; Türkiye A millî takımında da oynadı.",
        "Kariyerinde Eskişehirspor, Fenerbahçe, Ankaragücü ve Bodrum FK var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiID=845749&pageID=30"
    },
    {
      "id": "oguzhanozyakup",
      "name": "Oğuzhan Özyakup",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "AZ Alkmaar",
        "Arsenal",
        "Beşiktaş",
        "Feyenoord"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Arsenal forması giydi.",
        "Hollanda’da doğdu ve genç yaşta AZ Alkmaar altyapısından Arsenal’e geçti.",
        "2012’de Beşiktaş’a katıldı; 2015–16 sezonundaki şampiyonlukta takımın önemli oyuncularındandı.",
        "Kariyerinde AZ Alkmaar, Arsenal, Beşiktaş ve Feyenoord var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiID=1344467&pageID=30"
    },
    {
      "id": "yunusmall",
      "name": "Yunus Mallı",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Borussia Mönchengladbach",
        "Mainz 05",
        "Wolfsburg",
        "Trabzonspor",
        "Konyaspor"
      ],
      "clues": [
        "Bu Türk oyun kurucu kariyerinde Mainz 05 forması giydi.",
        "Almanya’da yetişti ve genç millî takımlarda Almanya’yı temsil etti.",
        "A millî takım tercihini Türkiye’den yana yaptı ve Katar maçında ilk kez oynadı.",
        "Kariyerinde Mainz 05, Wolfsburg, Trabzonspor ve Konyaspor da bulunuyor."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=1856350&pageId=30"
    },
    {
      "id": "sinangumus",
      "name": "Sinan Gümüş",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "VfB Stuttgart",
        "Galatasaray",
        "Genoa",
        "Antalyaspor",
        "Eyüpspor"
      ],
      "clues": [
        "Bu Türk hücum oyuncusu kariyerinde Galatasaray forması giydi.",
        "Almanya’nın Pfullendorf kentinde doğdu ve futbola Almanya’da başladı.",
        "Galatasaray’a Stuttgart’tan transfer edildi; A takımla çıktığı ilk maçta gol attı.",
        "Kariyerinde Genoa, Antalyaspor ve Eyüpspor’da da oynadı."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=1724376&pageId=526"
    },
    {
      "id": "ahmetoguz",
      "name": "Ahmet Oğuz",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Hacettepe",
        "Gençlerbirliği",
        "Sivasspor",
        "Konyaspor"
      ],
      "clues": [
        "Bu Türk sağ bek kariyerinde Hacettepe forması giydi.",
        "Gençlerbirliği altyapısında yetişti ve 2012’de Hacettepe’de profesyonel oldu.",
        "2014’te Gençlerbirliği A takımına geçti.",
        "Kariyerinde Sivasspor ve Konyaspor da bulunuyor."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiID=654985&pageID=30"
    },
    {
      "id": "mustafapektemek",
      "name": "Mustafa Pektemek",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Sakaryaspor",
        "Sarıyer",
        "Gençlerbirliği",
        "Beşiktaş",
        "İstanbul Başakşehir",
        "Kasımpaşa",
        "Kayserispor",
        "Güzide Gebze"
      ],
      "clues": [
        "Bu Türk forvet kariyerinde Sakaryaspor forması giydi.",
        "Akyazı’da amatör olarak futbola başladı ve Sarıyer’de kiralık oynadı.",
        "Gençlerbirliği’nde parladı; ardından Beşiktaş’a transfer oldu.",
        "TFF kayıtlarında kariyerinde Başakşehir, Kasımpaşa, Kayserispor ve Güzide Gebze de var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiID=770691&pageId=526"
    },
    {
      "id": "ersangulum",
      "name": "Ersan Gülüm",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Manisaspor",
        "Elazığspor",
        "Adanaspor",
        "Beşiktaş",
        "Shanghai Shenhua",
        "Antalyaspor"
      ],
      "clues": [
        "Bu Türk stoper kariyerinde Elazığspor forması giydi.",
        "Avustralya’da doğdu ve Türkiye’ye gelmeden önce Avustralya’da futbol oynadı.",
        "Adanaspor’daki çıkışından sonra Beşiktaş’a transfer edildi.",
        "Kariyerinde Manisaspor, Elazığspor, Adanaspor, Beşiktaş ve Antalyaspor var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiID=981559&pageID=30"
    },
    {
      "id": "omertoprak",
      "name": "Ömer Toprak",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "FV Ravensburg",
        "SC Freiburg",
        "Bayer Leverkusen",
        "Borussia Dortmund",
        "Werder Bremen",
        "Antalyaspor"
      ],
      "clues": [
        "Bu Türk stoper kariyerinde Bayer Leverkusen forması giydi.",
        "Ravensburg’da doğdu ve futbola memleketinin takımı FV Ravensburg’da başladı.",
        "Freiburg’dan sonra Leverkusen’e transfer oldu; Almanya U19 ile Avrupa şampiyonluğu yaşadı.",
        "Türkiye millî takımını seçtikten sonra Dortmund, Werder Bremen ve Antalyaspor’da da oynadı."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/default.aspx?ftxtID=13478&pageID=202"
    },
    {
      "id": "mevluterdinc",
      "name": "Mevlüt Erdinç",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Sochaux",
        "Paris Saint-Germain",
        "Rennes",
        "Saint-Étienne",
        "Hannover 96",
        "İstanbul Başakşehir",
        "Fenerbahçe",
        "Kocaelispor",
        "Ümraniyespor"
      ],
      "clues": [
        "Bu Türk forvet kariyerinde Sochaux forması giydi.",
        "Fransa’da doğdu; 14 yaşında Sochaux altyapısına katıldı.",
        "Türkiye millî takımındaki ilk maçında, U19 seviyesinde gol attı.",
        "Fransa’daki Rennes ve PSG’nin yanı sıra Fenerbahçe, Başakşehir ve Kocaelispor’da da oynadı."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiID=1063461&pageId=526"
    },
    {
      "id": "mehmettopuz",
      "name": "Mehmet Topuz",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Kayseri Yolspor",
        "Kayserispor",
        "Fenerbahçe"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Kayserispor forması giydi.",
        "Yozgat’ta doğdu ve futbola Kayseri Yolspor’da başladı.",
        "Kayserispor’daki performansının ardından Fenerbahçe’ye transfer edildi.",
        "Türkiye A millî takımında forma giydi; kariyerinde Kayserispor ve Fenerbahçe öne çıktı."
      ],
      "retired": true,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=530312&pageId=526"
    },
    {
      "id": "aydnylmaz",
      "name": "Aydın Yılmaz",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Galatasaray",
        "İstanbul Başakşehir",
        "Kasımpaşa",
        "Karabükspor",
        "Göztepe",
        "Menemen",
        "İskenderunspor"
      ],
      "clues": [
        "Bu Türk kanat oyuncusu kariyerinde Galatasaray forması giydi.",
        "Galatasaray altyapısında yetişti ve 2005–06 sezonunda A takımda oynamaya başladı.",
        "İlk A takım maçında gol attı; Türkiye millî takımına dört yıl aradan sonra yeniden çağrıldı.",
        "Kariyerinde Başakşehir, Kasımpaşa, Karabükspor, Göztepe ve İskenderunspor da var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=690325&pageId=526"
    },
    {
      "id": "yektakurtulus",
      "name": "Yekta Kurtuluş",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "İzmirspor",
        "Kasımpaşa",
        "Galatasaray",
        "Antalyaspor",
        "Sivasspor"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Kasımpaşa forması giydi.",
        "İzmirspor altyapısında yetişti ve bu kulüpte 14 yıl geçirdi.",
        "Kasımpaşa’daki çıkışının ardından Galatasaray’a transfer edildi.",
        "Kariyerinde İzmirspor, Kasımpaşa, Galatasaray, Antalyaspor ve Sivasspor var."
      ],
      "retired": true,
      "sourceUrl": "https://www.tff.org/default.aspx?1317pg=1&ftxtID=8810&pageID=286"
    },
    {
      "id": "sercansararer",
      "name": "Sercan Sararer",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Greuther Fürth",
        "VfB Stuttgart",
        "Fortuna Düsseldorf",
        "Gençlerbirliği",
        "Fatih Karagümrük"
      ],
      "clues": [
        "Bu Türk kanat oyuncusu kariyerinde Greuther Fürth forması giydi.",
        "Almanya’da doğdu ve futbol hayatını Almanya’da sürdürdü.",
        "Türkiye A millî takımında Avrupa turnesi sırasında gösterdiği performansla dikkat çekti.",
        "Kariyerinde Stuttgart, Fortuna Düsseldorf, Gençlerbirliği ve Fatih Karagümrük de var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/default.aspx?ftxtID=15571&pageID=286"
    },
    {
      "id": "barsozbek",
      "name": "Barış Özbek",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Schwerin",
        "Galatasaray",
        "Trabzonspor",
        "Kayserispor",
        "Fatih Karagümrük"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Galatasaray forması giydi.",
        "Almanya’da doğdu ve futbola Schwerin’de başladı.",
        "Galatasaray’dan sonra Trabzonspor’da da forma giydi.",
        "TFF kariyer kaydında Kayserispor ve Fatih Karagümrük de yer alıyor."
      ],
      "retired": true,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=1064222&pageId=30"
    },
    {
      "id": "hakanarkan",
      "name": "Hakan Arıkan",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Kocaelispor",
        "Ankaraspor",
        "Beşiktaş",
        "Mersin İdman Yurdu",
        "Kayserispor",
        "Trabzonspor",
        "Antalyaspor"
      ],
      "clues": [
        "Bu Türk kaleci kariyerinde Beşiktaş forması giydi.",
        "Karamürsel’de doğdu ve Kullar 1975’te futbola başladı.",
        "Mersin İdman Yurdu ve Kayserispor’da da kalecilik yaptı.",
        "Kariyerinde Kocaelispor, Ankaraspor, Beşiktaş, Trabzonspor ve Antalyaspor var."
      ],
      "retired": true,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=336983&pageId=30"
    },
    {
      "id": "serdarkesimal",
      "name": "Serdar Kesimal",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "1. FC Köln II",
        "Kayserispor",
        "Fenerbahçe"
      ],
      "clues": [
        "Bu Türk stoper kariyerinde Kayserispor forması giydi.",
        "Almanya’da Wuppertal’de futbol oynadıktan sonra Köln’ün ikinci takımına geçti.",
        "Köln II’deki ilk sezonunda şampiyonluk yaşadı ve ardından Kayserispor’a transfer oldu.",
        "Fenerbahçe’de de forma giydi ve Türkiye A millî takımında oynadı."
      ],
      "retired": true,
      "sourceUrl": "https://www.tff.org/default.aspx?ftxtID=7568&pageID=286"
    },
    {
      "id": "mehmetekici",
      "name": "Mehmet Ekici",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Unterhaching",
        "Bayern Münih",
        "1. FC Nürnberg",
        "Werder Bremen",
        "Trabzonspor",
        "Fenerbahçe"
      ],
      "clues": [
        "Bu Türk orta saha oyuncusu kariyerinde Werder Bremen forması giydi.",
        "Münih’te doğdu; futbola Unterhaching’de başlayıp Bayern Münih altyapısına geçti.",
        "Almanya genç millî takımlarında oynadıktan sonra A millî takım tercihini Türkiye’den yana yaptı.",
        "Kariyerinde Nürnberg, Trabzonspor ve Fenerbahçe de var."
      ],
      "retired": true,
      "sourceUrl": "https://www.tff.org/Default.aspx?ftxtID=11147&pageID=202"
    },
    {
      "id": "yusuferdogan",
      "name": "Yusuf Erdoğan",
      "country": "Türkiye",
      "flag": "🇹🇷",
      "ratingBand": "6+",
      "clubs": [
        "Araklıspor",
        "1461 Trabzon",
        "Trabzonspor",
        "Bursaspor",
        "Kasımpaşa",
        "Adana Demirspor",
        "Galatasaray",
        "Esenler Erokspor"
      ],
      "clues": [
        "Bu Türk kanat oyuncusu kariyerinde 1461 Trabzon forması giydi.",
        "Araklıspor’da oynarken keşfedildi ve 1461 Trabzon’a geçti.",
        "1461 Trabzon’un Galatasaray’ı Türkiye Kupası’ndan elemesiyle futbol kamuoyunun dikkatini çekti.",
        "Kariyerinde Trabzonspor, Bursaspor, Kasımpaşa, Adana Demirspor ve Esenler Erokspor var."
      ],
      "retired": false,
      "sourceUrl": "https://www.tff.org/Default.aspx?kisiId=1003853&pageId=526"
    }
];
