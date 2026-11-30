-- Başlangıç menüsü (iki şube). Tekrar çalıştırmak güvenli: mevcut kayıtları değiştirmez.
insert into public.categories (branch,id,name,icon,sort_order) values
('afilli','tatli','Tatlı & Pastalar','🍰',1),
('afilli','icecek','İçecekler','☕',2)
on conflict (branch,id) do nothing;
insert into public.products (id,branch,category,name,description,price,tag,image,sort_order,is_available) values
('afilli-t1','afilli','tatli','San Sebastian','Eşsiz akışkan kıvamı ve nefis fırın yanığı lezzetiyle, Belçika çikolatası eşliğinde sunulur.',280,'Çok Satan','images/menu/san_sebastian.jpg',1,true),
('afilli-t2','afilli','tatli','Waffle','Taze çilek, muz ve bol Belçika çikolatası ile hazırlanan çıtır lezzet şöleni.',250,null,'images/menu/waffle.jpg',2,true),
('afilli-t3','afilli','tatli','Tiramisu','Orijinal İtalyan espressosu ile ıslatılmış savoyer bisküvileri ve özel mascarpone kreması dokusuyla.',250,'İmza Lezzet','images/menu/tiramisu.jpg',3,true),
('afilli-t4','afilli','tatli','İbiza','Taze çilek ve muzlu, bisküvi tabanlı hafif ve özel rulo pasta sunumuyla.',250,null,'images/menu/ibiza.jpg',4,true),
('afilli-t5','afilli','tatli','Trileçe','Karamel, frambuaz veya Lotus seçenekleriyle sunulan, üç farklı sütle ıslatılmış hafif sütlü tatlı.',150,null,'images/menu/trilece.jpg',5,true),
('afilli-t6','afilli','tatli','Magnolia','Muzlu, çilekli veya Oreolu seçenekleriyle, taze ev yapımı pastacı kreması katmanları ve çıtır bisküvi.',180,'Çok Satan','images/menu/magnolia.jpg',6,true),
('afilli-t7','afilli','tatli','Supangle','Yoğun bitter çikolatalı ve kek tabanlı, geleneksel Türk tatlısı lezzeti.',150,null,'images/menu/supangle.jpg',7,true),
('afilli-t8','afilli','tatli','Profiterol','İçi özel pastacı kreması dolgulu şu hamurları, üzerinde enfes ılık Belçika çikolatası sosuyla.',150,null,'images/menu/profiterol.jpg',8,true),
('afilli-t9','afilli','tatli','Sütlaç','Taş fırında fırınlanmış, üzeri nar gibi kızarmış geleneksel hafif sütlü tatlı.',150,null,'images/menu/sutlac.jpg',9,true),
('afilli-t10','afilli','tatli','Spoonful','Kaşık kaşık mutluluk veren, sıcak servis edilen akışkan yoğun çikolata dolgulu gurme tatlı.',250,'Yeni','images/menu/spoonful.jpg',10,true),
('afilli-t11','afilli','tatli','Ekler (4 Adet)','Çikolatalı veya meyveli seçenekleriyle, çıtır çıtır şu hamuru arası enfes krema dolgusu.',180,null,'images/menu/ekler.jpg',11,true),
('afilli-t12','afilli','tatli','Kurabiye (150 gr)','Günlük taze hazırlanan, tereyağlı tatlı ve tuzlu butik kurabiye çeşitleri.',120,null,'images/menu/kurabiye.jpg',12,true),
('afilli-t13','afilli','tatli','Markiz','Çilekli veya çikolatalı, ağızda eriyen kıvamı ile özel porsiyonluk tasarım lezzet.',100,null,'images/menu/markiz.jpg',13,true),
('afilli-t14','afilli','tatli','İzmir Bomba','İncecik çıtır hamur içerisinde fırından yeni çıkmış, akışkan sıcak çikolata bombası.',80,null,'images/menu/izmir_bomba.jpg',14,true),
('afilli-t15','afilli','tatli','Malaga','Taze bütün muz ve nefis krema dolgusu üzerine bol sütlü çikolata kaplamalı ve fıstıklı imza pasta.',250,null,'images/menu/malaga.jpg',15,true),
('afilli-i1','afilli','icecek','Türk Kahvesi','Geleneksel bakır cezvede pişirilmiş, lokum ve su eşliğinde sunulan taze çekilmiş kahve keyfi.',100,null,'images/menu/turk_kahvesi.jpg',16,true),
('afilli-i2','afilli','icecek','Menengiç Kahvesi','Kafeinsiz, yabani antep fıstığı (çitlembik) ağacı meyvelerinden üretilen aromatik ve sütlü lezzet.',100,null,'images/menu/menengic_kahvesi.jpg',17,true),
('afilli-i3','afilli','icecek','Dibek Kahvesi','Havanda dövülerek hazırlanan, kakule ve çeşitli bitki karışımlarıyla zenginleştirilmiş yumuşak içimli kahve.',100,null,'images/menu/dibek_kahvesi.jpg',18,true),
('afilli-i4','afilli','icecek','Americano','Double espresso şotunun sıcak su ile buluşması. İsteğe göre sıcak veya buzlu servis edilir.',120,null,'images/menu/americano.jpg',19,true),
('afilli-i5','afilli','icecek','Mocha','Yoğun espresso, kadifemsi süt köpüğü ve eritilmiş Belçika çikolatasının eşsiz uyumu.',150,'Popüler','images/menu/mocha.jpg',20,true),
('afilli-i6','afilli','icecek','Cafe Latte','Tek şot espresso üzerine bol kadifemsi sıcak süt ve süt köpüğü. Sıcak veya soğuk tercih edilebilir.',150,null,'images/menu/cafe_latte.jpg',21,true),
('afilli-i7','afilli','icecek','Espresso','İnce öğütülmüş kahve çekirdeklerinden yüksek basınçla demlenen yoğun ve kremalı İtalyan klasiği.',100,null,'images/menu/espresso.jpg',22,true),
('afilli-i8','afilli','icecek','Taze Çay','Doğu Karadeniz''in seçkin yapraklarından harmanlanmış, tavşan kanı demlenmiş geleneksel lezzet.',30,null,'images/menu/taze_cay.jpg',23,true),
('afilli-i9','afilli','icecek','Oralet','Kivi, portakal veya karadut aromalı seçenekleriyle nostaljik, meyve aromalı sıcak içecek.',30,null,'images/menu/oralet.jpg',24,true),
('afilli-i10','afilli','icecek','Su','Ferahlatıcı, berrak ve soğuk doğal kaynak suyu.',20,null,'images/menu/su.jpg',25,true),
('afilli-i11','afilli','icecek','Kutu Kola / Fanta','Buzlu bardak ve limon dilimi eşliğinde soğuk kutu içecek seçenekleri.',100,null,'images/menu/kutu_kola_fanta.jpg',26,true),
('afilli-i12','afilli','icecek','Lipton Ice Tea','Şeftali, limon veya mango aromalı serinletici, meyveli soğuk çay.',100,null,'images/menu/lipton_ice_tea.jpg',27,true),
('afilli-i13','afilli','icecek','Maden Suyu (Soda)','Sade doğal maden suyu veya karadut, limon, elma gibi meyve aromalı soda seçenekleri.',30,null,'images/menu/maden_suyu.jpg',28,true),
('afilli-i14','afilli','icecek','Limonata','Taze sıkılmış nane yapraklı ev yapımı limonata veya karadut özlü soğuk limonata.',100,'Ev Yapımı','images/menu/limonata.jpg',29,true)
on conflict (id) do nothing;
insert into public.categories (branch,id,name,icon,sort_order) values
('onessa','tatli','Tatlı & Pastalar','🍰',1),
('onessa','icecek','İçecekler','☕',2)
on conflict (branch,id) do nothing;
insert into public.products (id,branch,category,name,description,price,tag,image,sort_order,is_available) values
('onessa-t1','onessa','tatli','San Sebastian','Eşsiz akışkan kıvamı ve nefis fırın yanığı lezzetiyle, Belçika çikolatası eşliğinde sunulur.',280,'Çok Satan','images/menu/san_sebastian.jpg',1,true),
('onessa-t2','onessa','tatli','Waffle','Taze çilek, muz ve bol Belçika çikolatası ile hazırlanan çıtır lezzet şöleni.',250,null,'images/menu/waffle.jpg',2,true),
('onessa-t3','onessa','tatli','Tiramisu','Orijinal İtalyan espressosu ile ıslatılmış savoyer bisküvileri ve özel mascarpone kreması dokusuyla.',250,'İmza Lezzet','images/menu/tiramisu.jpg',3,true),
('onessa-t4','onessa','tatli','İbiza','Taze çilek ve muzlu, bisküvi tabanlı hafif ve özel rulo pasta sunumuyla.',250,null,'images/menu/ibiza.jpg',4,true),
('onessa-t5','onessa','tatli','Trileçe','Karamel, frambuaz veya Lotus seçenekleriyle sunulan, üç farklı sütle ıslatılmış hafif sütlü tatlı.',150,null,'images/menu/trilece.jpg',5,true),
('onessa-t6','onessa','tatli','Magnolia','Muzlu, çilekli veya Oreolu seçenekleriyle, taze ev yapımı pastacı kreması katmanları ve çıtır bisküvi.',180,'Çok Satan','images/menu/magnolia.jpg',6,true),
('onessa-t7','onessa','tatli','Supangle','Yoğun bitter çikolatalı ve kek tabanlı, geleneksel Türk tatlısı lezzeti.',150,null,'images/menu/supangle.jpg',7,true),
('onessa-t8','onessa','tatli','Profiterol','İçi özel pastacı kreması dolgulu şu hamurları, üzerinde enfes ılık Belçika çikolatası sosuyla.',150,null,'images/menu/profiterol.jpg',8,true),
('onessa-t9','onessa','tatli','Sütlaç','Taş fırında fırınlanmış, üzeri nar gibi kızarmış geleneksel hafif sütlü tatlı.',150,null,'images/menu/sutlac.jpg',9,true),
('onessa-t10','onessa','tatli','Spoonful','Kaşık kaşık mutluluk veren, sıcak servis edilen akışkan yoğun çikolata dolgulu gurme tatlı.',250,'Yeni','images/menu/spoonful.jpg',10,true),
('onessa-t11','onessa','tatli','Ekler (4 Adet)','Çikolatalı veya meyveli seçenekleriyle, çıtır çıtır şu hamuru arası enfes krema dolgusu.',180,null,'images/menu/ekler.jpg',11,true),
('onessa-t12','onessa','tatli','Kurabiye (150 gr)','Günlük taze hazırlanan, tereyağlı tatlı ve tuzlu butik kurabiye çeşitleri.',120,null,'images/menu/kurabiye.jpg',12,true),
('onessa-t13','onessa','tatli','Markiz','Çilekli veya çikolatalı, ağızda eriyen kıvamı ile özel porsiyonluk tasarım lezzet.',100,null,'images/menu/markiz.jpg',13,true),
('onessa-t14','onessa','tatli','İzmir Bomba','İncecik çıtır hamur içerisinde fırından yeni çıkmış, akışkan sıcak çikolata bombası.',80,null,'images/menu/izmir_bomba.jpg',14,true),
('onessa-t15','onessa','tatli','Malaga','Taze bütün muz ve nefis krema dolgusu üzerine bol sütlü çikolata kaplamalı ve fıstıklı imza pasta.',250,null,'images/menu/malaga.jpg',15,true),
('onessa-i1','onessa','icecek','Türk Kahvesi','Geleneksel bakır cezvede pişirilmiş, lokum ve su eşliğinde sunulan taze çekilmiş kahve keyfi.',100,null,'images/menu/turk_kahvesi.jpg',16,true),
('onessa-i2','onessa','icecek','Menengiç Kahvesi','Kafeinsiz, yabani antep fıstığı (çitlembik) ağacı meyvelerinden üretilen aromatik ve sütlü lezzet.',100,null,'images/menu/menengic_kahvesi.jpg',17,true),
('onessa-i3','onessa','icecek','Dibek Kahvesi','Havanda dövülerek hazırlanan, kakule ve çeşitli bitki karışımlarıyla zenginleştirilmiş yumuşak içimli kahve.',100,null,'images/menu/dibek_kahvesi.jpg',18,true),
('onessa-i4','onessa','icecek','Americano','Double espresso şotunun sıcak su ile buluşması. İsteğe göre sıcak veya buzlu servis edilir.',120,null,'images/menu/americano.jpg',19,true),
('onessa-i5','onessa','icecek','Mocha','Yoğun espresso, kadifemsi süt köpüğü ve eritilmiş Belçika çikolatasının eşsiz uyumu.',150,'Popüler','images/menu/mocha.jpg',20,true),
('onessa-i6','onessa','icecek','Cafe Latte','Tek şot espresso üzerine bol kadifemsi sıcak süt ve süt köpüğü. Sıcak veya soğuk tercih edilebilir.',150,null,'images/menu/cafe_latte.jpg',21,true),
('onessa-i7','onessa','icecek','Espresso','İnce öğütülmüş kahve çekirdeklerinden yüksek basınçla demlenen yoğun ve kremalı İtalyan klasiği.',100,null,'images/menu/espresso.jpg',22,true),
('onessa-i8','onessa','icecek','Taze Çay','Doğu Karadeniz''in seçkin yapraklarından harmanlanmış, tavşan kanı demlenmiş geleneksel lezzet.',30,null,'images/menu/taze_cay.jpg',23,true),
('onessa-i9','onessa','icecek','Oralet','Kivi, portakal veya karadut aromalı seçenekleriyle nostaljik, meyve aromalı sıcak içecek.',30,null,'images/menu/oralet.jpg',24,true),
('onessa-i10','onessa','icecek','Su','Ferahlatıcı, berrak ve soğuk doğal kaynak suyu.',20,null,'images/menu/su.jpg',25,true),
('onessa-i11','onessa','icecek','Kutu Kola / Fanta','Buzlu bardak ve limon dilimi eşliğinde soğuk kutu içecek seçenekleri.',100,null,'images/menu/kutu_kola_fanta.jpg',26,true),
('onessa-i12','onessa','icecek','Lipton Ice Tea','Şeftali, limon veya mango aromalı serinletici, meyveli soğuk çay.',100,null,'images/menu/lipton_ice_tea.jpg',27,true),
('onessa-i13','onessa','icecek','Maden Suyu (Soda)','Sade doğal maden suyu veya karadut, limon, elma gibi meyve aromalı soda seçenekleri.',30,null,'images/menu/maden_suyu.jpg',28,true),
('onessa-i14','onessa','icecek','Limonata','Taze sıkılmış nane yapraklı ev yapımı limonata veya karadut özlü soğuk limonata.',100,'Ev Yapımı','images/menu/limonata.jpg',29,true)
on conflict (id) do nothing;
select branch, count(*) from public.products group by branch order by branch;
