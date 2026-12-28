(() => {
  const photo = (name, detail, imageId, alt, creditUrl) => ({
    name,
    detail,
    image: `https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=1100&q=82`,
    alt,
    credit: "Unsplash",
    creditUrl: creditUrl || "https://unsplash.com/?utm_source=mymimarlik&utm_medium=referral"
  });

  window.galleryCatalog = {
    doors: {
      number: "03",
      title: "Kapı",
      kicker: "İLK BAKIŞTA DOĞRU",
      description: "Ölçüye özel iç kapı tasarımları için ahşap, lake ve modern model fikirlerini inceleyin. My Mimarlık, Esenyurt, Avcılar ve İstanbul'da hizmet verir.",
      items: [
        photo("Koyu ahşap panel", "Ahşap · Klasik çizgi", "1536160885591-301854e2ed04", "Koyu ahşap panelli kapı"),
        photo("Doğal ahşap kapı", "Ahşap · Sade yüzey", "1544641724-73f0d1bee38b", "Beyaz duvar önünde kapalı ahşap kapı"),
        photo("Çift ahşap kapı", "Ahşap · Geleneksel detay", "1603673298820-40d77252226d", "Beyaz duvar yanında kahverengi ahşap kapı"),
        photo("Cam detaylı koyu kapı", "Ahşap · Cam panel", "1785819860446-e3f652ee6a0e", "Cam panelli koyu ahşap kapı ve kol"),
        photo("Eski yapı kapısı", "Ahşap · Mimari karakter", "1780728940501-759e9687241c", "Eski bir yapıda açık ahşap kapı ve pencereler"),
        photo("Oyma kapı kolu", "Ahşap · Pirinç detay", "1797324565671-3655741883fa", "Parlak ahşap kapıda oymalı metal kapı kolu"),
        photo("Taş duvarda ahşap kapı", "Ahşap · Rustik görünüm", "1773414018033-67895da8ea33", "Taş duvarda aralık duran süslü ahşap kapı"),
        photo("Gün ışığına açılan kapı", "Ahşap · Sıcak ton", "1797324565655-0730768c1ac2", "Gün ışığı alan odaya açılan ahşap kapı"),
        photo("Spot ışıklı modern kapı", "Ahşap · Modern görünüm", "1764592119348-0aaeab50e2d0", "Üzerinde spot ışık bulunan modern ahşap kapı"),
        photo("Koyu yüzeyli kapı", "Ahşap · Derin ton", "1769971343851-6cb873927415", "Karanlık bir ortamda ahşap kapı ve kapı kolu"),
        photo("Çiçek motifli oyma", "Ahşap · El işçiliği", "1644761749118-1cefa9f78860", "Arka planda çiçekler olan oyma ahşap kapı"),
        photo("Kırmızı çift kanat", "Renkli ahşap · Giriş", "1650966117875-7cf4ecd74261", "Bir binada yan yana duran kırmızı kapılar"),
        photo("Kemerli yeşil kapı", "Renkli ahşap · Kemer", "1650966118742-f5f209e51287", "Mavi çinilerle çevrili kemerli yeşil kapı"),
        photo("Yarı açık kapı", "Ahşap · Günlük kullanım", "1669996506925-497bec5f7a2a", "Aralık duran ahşap sokak kapısı"),
        photo("Kemerli ahşap kapı", "Ahşap · Taş duvar", "1673731763730-f5a7328964ea", "Taş duvarda kemerli ahşap kapı"),
        photo("Mavi çift kapı", "Renkli ahşap · Cesur ton", "1709627373135-2c10575ec331", "Tuğla duvar önünde mavi ahşap çift kapı"),
        photo("Sarı giriş kapısı", "Renkli ahşap · Canlı ton", "1671613966329-073b352e5d71", "Sarı kapısı ve penceresi bulunan eski yapı"),
        photo("Ahşap kapı detayı", "Ahşap · Doğal yüzey", "1631843728708-a2c999e3e2d2", "Ahşap kapı üzerindeki çıkış işareti"),
        photo("Lacivert kapı", "Renkli ahşap · Kontrast", "1678373765691-9547b573cb62", "Beyaz duvar önünde koyu mavi ahşap kapı"),
        photo("Yüksek ahşap kapı", "Ahşap · Büyük ölçek", "1702234856200-f7cd2f6095b6", "Eski bir yapıda büyük ahşap kapı")
      ]
    },
    kitchens: {
      number: "01",
      title: "Mutfak",
      kicker: "GÜNÜN MERKEZİ",
      description: "Ölçüye özel mutfak dolabı, tezgâh ve depolama tasarımları. My Mimarlık, Esenyurt, Avcılar ve İstanbul genelinde mutfak projeleri üretir.",
      items: [
        photo("Beyaz / Grafit", "Beyaz lake · Antrasit tezgâh", "1484154218962-a197022b5858", "Beyaz dolaplı, koyu tezgâhlı modern mutfak", "https://unsplash.com/photos/gray-steel-3-door-refrigerator-near-modular-kitchen-MP0bgaS_d1c"),
        photo("Açık meşe ada", "Meşe · Gün ışığı", "1502005097973-6a7082348e28", "Açık meşe dolaplı, gün ışığı alan ada mutfak", "https://unsplash.com/photos/white-wooden-kitchen-island-and-cupboard-cabinets-near-glass-panel-door-AQl-J19ocWE"),
        photo("Yeşil dokunuş", "Beyaz · Doğal bitki", "1565538810643-b5bdb714032a", "Yeşillikler ve ahşap taburelerle beyaz mutfak", "https://unsplash.com/photos/two-brown-wooden-bar-stools-cc0Gg3BegjE"),
        photo("Gri ada", "Mat gri · Beyaz tezgâh", "1602028915047-37269d1a73f7", "Gri dolaplı ve beyaz adalı modern mutfak", "https://unsplash.com/photos/modern-kitchen-with-grey-cabinets-RwXneIyqxAw"),
        photo("Bohem siyah", "Siyah · Beyaz · Açık raf", "1609241506098-80fc37c6325f", "Siyah ve beyaz dolaplı bohem mutfak", "https://unsplash.com/photos/white-and-black-kitchen-cabinet-jylx7bVZMIk"),
        photo("Ceviz & ankastre", "Ahşap · Paslanmaz çelik", "1610733374054-59454fe657cd", "Ahşap dolaplı ve ankastre buzdolaplı mutfak", "https://unsplash.com/photos/brown-and-white-wooden-kitchen-cabinet-DQpUeNzRj6s"),
        photo("Rustik ada", "Ahşap · Bar taburesi", "1628797285815-453c1d0d21e3", "Ahşap ada ve tabureleri olan rustik mutfak", "https://unsplash.com/photos/rustic-kitchen-with-wooden-island-and-stools-YABErdnJPGc"),
        photo("Mermer ada", "Beyaz dolap · Mermer", "1682888813913-e13f18692019", "Mermer adalı ve beyaz dolaplı geniş mutfak", "https://unsplash.com/photos/a-large-kitchen-with-a-marble-island-and-white-cabinets-o-uPDNNSsDA"),
        photo("Ahşap zemin", "Açık yüzey · Doğal ton", "1737233463795-34fccdfc67bb", "Ahşap zeminli, beyaz duvarlı mutfak", "https://unsplash.com/photos/a-kitchen-with-a-wooden-floor-and-white-walls-Xx02G9SYjlY"),
        photo("Bar adası", "Mermer · Bar taburesi", "1785535573585-8f962fa3cda5", "Mermer adalı ve bar tabureli modern mutfak", "https://unsplash.com/photos/modern-kitchen-with-a-large-marble-island-and-bar-stools-xCAMk7wFZC4")
      ]
    },
    mdf: {
      number: "02",
      title: "MDF özel işler",
      kicker: "SANA ÖZEL. TAM ÖLÇÜ.",
      description: "Ölçüye özel MDF mobilya; TV ünitesi, duvar paneli, raf ve niş çözümleri. My Mimarlık, Esenyurt, Avcılar ve İstanbul genelinde üretim yapar.",
      items: [
        photo("TV ünitesi", "Ahşap · Medya duvarı", "1746439324747-bdda31a83533", "Modern ahşap TV ünitesi"),
        photo("Kitaplıklı duvar", "Ahşap · Açık raf", "1588111948296-83a8e036e004", "Oturma alanında ahşap kitap rafları"),
        photo("Duvar nişi", "Beyaz yüzey · Ahşap raf", "1650315532817-02e0e9245e74", "Duvar nişinde yer alan ahşap raflar"),
        photo("Dekoratif raf ünitesi", "Ahşap · Açık depolama", "1647481045013-8efc5594369d", "Dekoratif eşyalarla düzenlenmiş ahşap raf"),
        photo("Kitaplık ve depolama", "Ahşap · Salon çözümü", "1633919746064-b026505043fa", "Duvar boyunca uzanan kitaplık ve raf ünitesi")
      ]
    },
    bathroom: {
      number: "04",
      title: "Banyo",
      kicker: "KÜÇÜK ALAN. AKILLI ÇÖZÜM.",
      description: "Ölçüye özel banyo dolabı, lavabo altı ünite ve depolama çözümleri. My Mimarlık, Esenyurt, Avcılar ve İstanbul'da proje hizmeti sunar.",
      items: [
        photo("Yeşil çift lavabo", "Yeşil lake · Mermer", "1682888818696-906287d759f5", "Mermer tezgâhlı ve yeşil dolaplı banyo"),
        photo("Çift lavabo", "Mermer · Sıcak metal", "1564540579594-0930edb6de43", "İki lavabo ve geniş aynalara sahip banyo"),
        photo("Doğal taş banyo", "Ahşap · Doğal ton", "1620626011761-996317b8d101", "Ahşap detaylı çağdaş banyo"),
        photo("Mavi lavabo dolabı", "Mavi lake · Mermer", "1609946860463-34b73d0d4d8c", "Mermer tezgâhlı mavi banyo dolabı"),
        photo("Ahşap lavabo dolabı", "Ahşap · Küvet", "1779078653008-be54f09b2029", "Ahşap lavabo dolabı ve küvet bulunan modern banyo")
      ]
    },
    flooring: {
      number: "05",
      title: "Parke & zemin",
      kicker: "BASTIĞIN YERDEN BAŞLAR.",
      description: "Parke ve zemin kaplama fikirleri; ahşap tonları, balıksırtı desenler ve bitiş örnekleri. My Mimarlık, Esenyurt, Avcılar ve İstanbul'da hizmet verir.",
      items: [
        photo("Balıksırtı parke", "Meşe · Balıksırtı", "1761053130711-2515ef532bb5", "Balıksırtı desenli ahşap zemin"),
        photo("Sıcak ahşap zemin", "Ahşap · Herringbone", "1548268364-3acee266b695", "Herringbone desenli ahşap parke"),
        photo("Açık tonlu döşeme", "Ahşap · Doğal ışık", "1585128792020-803d29415281", "Aydınlık odada ahşap zemin"),
        photo("Modern iç mekân", "Parke · Açık meşe", "1600607687920-4e2a09cf159d", "Açık renk ahşap zeminli modern iç mekân"),
        photo("Sıcak tonlu salon", "Parke · Ceviz tonu", "1600607687644-c7171b42498f", "Ahşap zeminli sıcak tonlarda oturma alanı")
      ]
    },
    wardrobes: {
      number: "06",
      title: "Dolap & vestiyer",
      kicker: "HER ŞEYİN BİR YERİ VAR.",
      description: "Ölçüye özel gömme dolap, gardırop, vestiyer ve depolama fikirleri. My Mimarlık, Esenyurt, Avcılar ve İstanbul genelinde proje hizmeti sunar.",
      items: [
        photo("Giyinme odası", "Açık raf · Ayna", "1672137233327-37b0c1049e77", "Ayna ve oturma alanı olan giyinme odası"),
        photo("Düzenli gardırop", "Raf · Askı alanı", "1778731660303-1fa5ede75477", "Düzenli kıyafet ve raflara sahip modern giyinme odası"),
        photo("Beyaz raf sistemi", "Beyaz · Açık depolama", "1629078691371-2c83d139c986", "Beyaz raflı giyinme odası"),
        photo("Özel ölçü dolap", "Ahşap · Aksesuar düzeni", "1618236444721-4a8dba415c15", "Aksesuarlarla düzenlenmiş özel üretim giyinme odası"),
        photo("Modern vestiyer", "Düzenli depolama · Raf", "1595428774223-ef52624120d2", "Modern dolap ve düzenli depolama alanı")
      ]
    }
  };
})();
