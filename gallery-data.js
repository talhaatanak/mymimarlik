(() => {
  const photo = (name, detail, imageId, alt) => ({
    name,
    detail,
    image: `https://images.unsplash.com/photo-${imageId}?auto=format&fit=crop&w=1100&q=82`,
    alt,
    credit: "Unsplash",
    creditUrl: "https://unsplash.com/?utm_source=mymimarlik&utm_medium=referral"
  });

  window.galleryCatalog = {
    doors: {
      number: "03",
      title: "Kapı",
      kicker: "İLK BAKIŞTA DOĞRU",
      description: "Ahşap dokulardan renkli girişlere, gerçek mekânlardan 20 kapı fotoğrafı. Beğendiğin örneği ölçüne ve evinin tarzına göre birlikte yorumlayalım.",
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
      description: "Açık meşe, sıcak taş ve sade yüzeylerle 10 mutfak fotoğrafı. Yerleşimi ve depolamayı senin alanına göre planlayalım.",
      items: [
        photo("Yalın / Açık meşe", "Meşe · Kırık beyaz", "1600607687939-ce8a6c25118c", "Açık tonlarda çağdaş mutfak"),
        photo("Ada / Doğal taş", "Taş · Sıcak ahşap", "1600210492486-724fe5c67fb0", "Ahşap ve doğal tonlarda mutfak"),
        photo("Sade / Kum", "Kum beji · Meşe", "1600607687920-4e2a09cf159d", "Sade renklerde ferah mutfak"),
        photo("Atelier / Ceviz", "Ceviz · Mat krem", "1600210491369-e753d80a41f3", "Ceviz ve krem tonlarında mutfak"),
        photo("Lento / Açık ton", "Açık meşe · Beyaz", "1600566753190-17f0baa2a6c3", "Açık ahşap detaylı aydınlık mutfak"),
        photo("Terra / Sıcak", "Toprak · Doğal taş", "1600607687644-c7171b42498f", "Sıcak tonlarda mutfak ve doğal yüzeyler"),
        photo("Mono / Grafit", "Grafit · Açık meşe", "1600566753086-00f18fb6b3ea", "Koyu ve açık dolapları bir arada kullanan mutfak"),
        photo("Nord / Ferah", "Adaçayı · Keten", "1600566752355-35792bedcfea", "Yumuşak renklerle tasarlanmış mutfak"),
        photo("Mira / Şehir", "Taş grisi · Ceviz", "1600573472591-ee6b68d14c68", "Modern şehir dairesinde mutfak"),
        photo("Arco / Işık", "Krem · Bal meşe", "1616486338812-3dadae4b4ace", "Krem ve ahşap tonlarında mutfak")
      ]
    },
    mdf: {
      number: "02",
      title: "MDF özel işler",
      kicker: "SANA ÖZEL. TAM ÖLÇÜ.",
      description: "TV üniteleri, duvar rafları ve niş çözümleri için gerçek iç mekân fotoğrafları. Boş duvarları işlevli, karakterli alanlara dönüştür.",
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
      description: "Lavabo altı dolaplar, geniş aynalar ve sakin malzeme birliktelikleri için banyo fotoğraf galerisi. Neme uygun çözümü birlikte seçelim.",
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
      description: "Herringbone, doğal ahşap ve açık tonlu zeminlerden gerçek fotoğraflar. Renk ve döşeme yönünü mekânın ışığına göre değerlendirelim.",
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
      description: "Gömme dolap, giyinme odası ve düzenli depolama için fotoğraf örnekleri. İç düzeni ve ölçüyü kullanım alışkanlıklarına göre kuralım.",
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
