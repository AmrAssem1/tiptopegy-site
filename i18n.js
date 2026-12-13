/* Arabic version: the Arabic pages live in ar/ with their text already in Arabic (built by _tools/build_pages.py).
   The language button links each page to the same page in the other language and remembers the choice.
   On Arabic pages, text that scripts add later (news bar, machine details, messages) is translated from the
   dictionary below, which the page builder also uses; anything not listed stays as it is. */
(function(){
  var AR={"Buy machine":"شراء الماكينة","Business name":"اسم المحل",
    "Free machine (consignment)":"ماكينة مجانية (أمانة)",
    "Shop / business name":"اسم المحل / النشاط",
    "Specialty coffee":"قهوة مختصة",
    "Fast food":"وجبات سريعة",
    "Gaming & entertainment":"ألعاب وترفيه",
    "Shop":"محل",
    "Kiosk / partition":"كشك / بارتيشن",
    "Cairo":"القاهرة",
    "Giza":"الجيزة",
    "Alexandria":"الإسكندرية",
    "Hurghada":"الغردقة",
    "Sharm El Sheikh":"شرم الشيخ",
    "Mansoura":"المنصورة",
    "Ismailia":"الإسماعيلية",
    "Port Said":"بورسعيد",
    "Tanta":"طنطا",
    "Zagazig":"الزقازيق",
    "Assiut":"أسيوط",
    "Luxor":"الأقصر",
    "Aswan":"أسوان",
    "Other area":"منطقة أخرى",
    "13 December 2026":"13 ديسمبر 2026",
    "13 Dec 2026":"13 ديسمبر 2026",
    "29 September 2026":"29 سبتمبر 2026",
    "25 November 2026":"25 نوفمبر 2026",
    "29 Sep 2026":"29 سبتمبر 2026",
    "25 Nov 2026":"25 نوفمبر 2026",
    "Read the story ›":"اقرأ الخبر ›",
    "News":"الأخبار",
    "The result is Nutella and Kinder Bueno soft serve, made with TipTop's recipe and materials: the same French-ingredient powders we supply to our partners across Egypt.":"والنتيجة: سوفت آيس كريم نوتيلا وكيندر بوينو بوصفة تيب توب وخاماتها، نفس البودرة بالمكونات الفرنسية التي نورّدها لشركائنا في كل مصر.",
    "Ask us how your place can serve it too.":"اسألنا كيف يقدّمه مكانك أيضًا.",
    "Both Drip shops serve soft serve made with TipTop powders on TipTop machines.":"فرعا دريب يقدمان سوفت آيس كريم ببودرة تيب توب وعلى ماكينات تيب توب.",
    "Congratulations to the Drip team on the new opening.":"مبروك لفريق دريب على الافتتاح الجديد.",
    "Our most compact machine is on its way: one flavor, 1200 W, 50 kg, 650 × 230 × 720 mm, made for cafés, kiosks and small counters.":"أصغر ماكيناتنا في الطريق: نكهة واحدة، 1200 واط، 50 كجم، 650 × 230 × 720 مم، مصممة للكافيهات والأكشاك والكاونترات الصغيرة.",
    "Reserve yours now, before the new stock lands.":"احجز ماكينتك الآن قبل وصول الشحنة الجديدة.",
    "Request a call back":"اطلب مكالمة",
    "Your name":"اسمك",
    "Phone / WhatsApp":"الهاتف / واتساب",
    "Café":"كافيه",
    "Restaurant":"مطعم",
    "Dessert shop":"محل حلويات",
    "Kiosk":"كشك",
    "Supermarket":"سوبر ماركت",
    "Other":"أخرى",
    "Over counter machine":"ماكينة كاونتر",
    "One hand machine":"ماكينة يد واحدة",
    "Not sure yet":"لم أحدد بعد",
    "Send on WhatsApp ›":"أرسل عبر واتساب ›",
    "Opens WhatsApp with your details filled in. We answer within the day.":"يفتح واتساب برسالة جاهزة ببياناتك، ونرد عليك في نفس اليوم.",
    "Open ›":"افتح ›",
    "Channel 1 of 5":"القناة 1 من 5",
    "Channel 2 of 5":"القناة 2 من 5",
    "Channel 3 of 5":"القناة 3 من 5",
    "Channel 4 of 5":"القناة 4 من 5",
    "Channel 5 of 5":"القناة 5 من 5",
    "Talk to our team about machines, deals and delivery. Second line: 015 0311 9028.":"تحدث مع فريقنا عن الماكينات وأنظمة التعاقد والتوصيل. خط ثانٍ: 015 0311 9028.",
    "Message us any time, in Arabic or English. We reply within the day.":"راسلنا في أي وقت بالعربية أو الإنجليزية، ونرد عليك في نفس اليوم.",
    "For quotations, contracts and partnerships. Also: t.barmada@tiptopegy.com.":"لعروض الأسعار والعقود والشراكات. أيضًا: t.barmada@tiptopegy.com",
    "News, openings and our partners. The website link is in our profile.":"الأخبار والافتتاحات وشركاؤنا. رابط الموقع في البروفايل.",
    "Visit us and see the machines and flavors before you decide.":"زُرنا وشاهد الماكينات والنكهات قبل أن تقرر.",
    "Call now":"اتصل الآن",
    "Open WhatsApp":"افتح واتساب",
    "Write to us":"راسلنا",
    "Follow us":"تابعنا",
    "Open Google Maps":"افتح خرائط جوجل",
    "Included with every deal":"مضمون في كل نظام تعاقد",
    "Take a machine at no charge and pay only for the powder you use.":"استلم ماكينة بدون مقابل وادفع فقط ثمن البودرة التي تستخدمها.",
    "Own your machine; routine maintenance and spare parts are on us.":"امتلك ماكينتك، والصيانة الدورية وقطع الغيار علينا.",
    "Free machine":"ماكينة مجانية",
    "and maintenance":"وصيانة مجانية",
    "On-consignment deal":"نظام الأمانة",
    "Installed at your place at no charge":"تُركّب في مكانك بدون مقابل",
    "Monthly maintenance and spare parts":"صيانة شهرية وقطع غيار",
    "Machine replaced during a breakdown":"استبدال الماكينة عند أي عطل",
    "all inclusive":"بصيانة شاملة",
    "Free maintenance and spare parts":"صيانة وقطع غيار مجانية",
    "100% of routine maintenance covered":"100% من الصيانة الدورية علينا",
    "Spare parts for standard operation":"قطع الغيار اللازمة للتشغيل",
    "Activated with 250 kg of materials a year":"يُفعّل بشراء 250 كجم خامات سنويًا",
    /* titles */
    "TipTop · Soft ice cream solutions":"تيب توب · حلول السوفت آيس كريم",
    "What we offer · TipTop":"خدماتنا · تيب توب",
    "Flavors & how to mix · TipTop":"النكهات وطريقة التحضير · تيب توب",
    /* top bar */
    "Get a soft serve machine at no charge with our consignment deal":"ماكينة سوفت آيس كريم بدون مقابل بنظام الأمانة",
    "Buy a machine and get 100% maintenance and spare parts coverage":"امتلك ماكينتك، والصيانة وقطع الغيار علينا 100%",
    "1 pack + 2 liters of water = 30 scoops of soft serve":"كيس واحد + 2 لتر ماء = 30 حصة سوفت آيس كريم",
    "Training and monthly maintenance by the TipTop team":"تدريب وصيانة شهرية على يد فريق تيب توب",
    "Previous message":"الرسالة السابقة","Next message":"الرسالة التالية",
    /* header and menu */
    "Open menu":"افتح القائمة","Close menu":"أغلق القائمة","Menu":"القائمة","TipTop home":"الصفحة الرئيسية",
    "Machines":"الماكينات","Flavors":"النكهات","Partner with us":"كن شريكنا",
    "Home":"الرئيسية","What we offer":"خدماتنا","Deals":"أنظمة التعاقد","How to mix":"طريقة التحضير","Brands we serve":"علامات تثق في تيب توب",
    /* hero */
    "Soft ice cream solutions for your business":"سوفت آيس كريم يليق بمشروعك",
    "Machines, premium powders, training and maintenance: everything you need to serve great soft serve.":"ماكينات، خامات فاخرة، تدريب وصيانة… نوفّر لك كل ما تحتاجه لتقدّم لعملائك أفضل سوفت آيس كريم.",
    "More than 2 million soft serves delivered":"أكثر من 2 مليون قطعة سوفت آيس كريم",
    "swirls of happiness":"سعادة في كل قطعة",
    "soft serves delivered across Egypt":"قطعة سوفت آيس كريم قدّمناها في مصر",
    /* why */
    "Why TipTop":"لماذا تيب توب؟","More than just ice cream":"شراكة تتجاوز الآيس كريم",
    "Free machine provision":"ماكينة بدون مقابل",
    "Start your soft ice cream journey with our top-tier machines at no cost.":"ابدأ مشروعك بأحدث الماكينات دون أن تدفع ثمنها.",
    "Comprehensive training":"تدريب متكامل",
    "Master machine operation and soft serve skills with our expert guidance.":"ندرّب فريقك على تشغيل الماكينة وتقديم السوفت آيس كريم باحتراف.",
    "Hassle-free maintenance":"صيانة بلا قلق",
    "We handle regular upkeep, so you can focus on delighting customers.":"الصيانة الدورية مسؤوليتنا، لتتفرغ أنت لعملائك.",
    "Premium ingredient supplies":"خامات فاخرة",
    "Top-quality powders with a flexible withdrawal plan.":"بودرة بأعلى جودة، تطلبها حسب احتياجك.",
    "Diverse add-ons":"إضافات تُثري قائمتك",
    "Cones, biscuits, sauces and cups to expand your menu.":"بسكويت وكونات وصوصات وأكواب تمنح عملاءك خيارات أكثر.",
    /* machines */
    "Pick the right machine":"اختر الماكينة التي تناسب مكانك","All machines":"كل الماكينات",
    "Floor Machine":"ماكينة أرضية","Over Counter Machine":"ماكينة كاونتر","One Hand Machine":"ماكينة ذراع واحد",
    "Floor":"أرضية","Over Counter":"كاونتر","One Hand":"ذراع واحد",
    "See details":"التفاصيل","Full details":"كل التفاصيل",
    "Previous machine":"الماكينة السابقة","Next machine":"الماكينة التالية",
    "Everything your place needs to start selling soft serve, from the machine to the cone.":"من الماكينة إلى البسكويت… كل ما يلزمك لتبدأ بيع السوفت آيس كريم.",
    "Dimensions":"الأبعاد","Specifications":"المواصفات","Features & mechanism":"المميزات وآلية العمل","Close":"إغلاق",
    "Capacity":"الإنتاجية","Mixture hoppers":"أحواض الخليط","Rated power":"القدرة","Voltage":"الجهد الكهربائي","Refrigerant":"غاز التبريد",
    "Cooling":"التبريد","Control panel":"لوحة التحكم","Housing":"جسم الماكينة","Certification":"الشهادات","Weight":"الوزن",
    "25–28 L/hour":"25–28 لتر/ساعة","12–16 L/hour":"12–16 لتر/ساعة","3 flavors (2 + 1 mixed)":"3 نكهات (2 + 1 ميكس)","1 flavor":"نكهة واحدة",
    "2 × 6 L":"2 × 6 لتر","2150 W":"2150 واط","1200 W":"1200 واط","220 V / 50 Hz or 220 V / 60 Hz":"220 فولت / 50 هرتز أو 220 فولت / 60 هرتز",
    "220 V or 110 V":"220 فولت أو 110 فولت","Air cooling":"تبريد بالهواء","LED screen":"شاشة LED","Stainless steel":"ستانلس ستيل",
    "110 kg":"110 كجم","100 kg":"100 كجم","50 kg":"50 كجم",
    "555 × 760 × 1350 mm":"555 × 760 × 1350 مم","555 × 760 × 780 mm":"555 × 760 × 780 مم","650 × 230 × 720 mm":"650 × 230 × 720 مم",
    /* deals */
    "Two ways to start":"ابدأ بالطريقة التي تناسبك","Choose your deal":"اختر نظام التعاقد","Full deal details":"تفاصيل النظامين",
    "Take a machine on consignment at no charge, or buy your own machine.":"استلم ماكينة بنظام الأمانة دون مقابل، أو امتلك ماكينتك الخاصة.",
    "Free Machine":"ماكينة بدون مقابل","On-consignment machine":"ماكينة بنظام الأمانة",
    "We install the machine, clean it and maintain it every month. You order a monthly minimum of TipTop powder.":"نركّب الماكينة ونتولى تنظيفها وصيانتها شهريًا، وعليك فقط حد أدنى من طلبات بودرة تيب توب كل شهر.",
    "All-inclusive program":"برنامج الصيانة الشاملة","Buy the machine":"امتلك ماكينتك",
    "Own your machine with 100% of routine maintenance and spare parts covered by TipTop.":"اشترِ الماكينة، وتتحمل تيب توب 100% من الصيانة الدورية وقطع الغيار.",
    "The machine is installed at your place":"نركّب الماكينة في مكانك",
    "at no charge":"دون مقابل",
    "after signing the participation agreement.":"فور توقيع عقد الشراكة.",
    "After contracting, the machine is handled and cleaned by our team.":"بعد التعاقد، يتولى فريقنا متابعة الماكينة وتنظيفها.",
    "TipTop is committed to":"تلتزم تيب توب بإجراء",
    "monthly maintenance":"صيانة شهرية",
    ", replacement of spare parts, and replacement of the machine during a short breakdown.":"، وتغيير قطع الغيار، وتوفير ماكينة بديلة عند أي عطل مؤقت.",
    "The customer is committed to a monthly withdrawal of TipTop powder:":"يلتزم العميل بحد أدنى شهري من بودرة تيب توب:",
    "Machine":"الماكينة","May to end of November":"مايو – نهاية نوفمبر","December to end of April":"ديسمبر – نهاية أبريل",
    "Floor and Over Counter":"أرضية وكاونتر",
    "50 kg a month":"50 كجم شهريًا","20 kg a month":"20 كجم شهريًا","25 kg a month":"25 كجم شهريًا","15 kg a month":"15 كجم شهريًا",
    "The contract is signed and stamped by the owner of the place.":"يوقّع مالك المكان العقد ويختمه.",
    "All-inclusive maintenance & spare parts":"صيانة شاملة وقطع غيار",
    "Eligibility:":"شرط التغطية:",
    "coverage is activated with the annual purchase and supply of at least":"تبدأ التغطية عند توريد ما لا يقل سنويًا عن",
    "250 kg of TipTop raw materials per machine":"250 كجم من خامات تيب توب لكل ماكينة",
    "Inclusions:":"ما تشمله:",
    "TipTop covers":"تتحمل تيب توب",
    "100% of the costs":"100% من تكاليف",
    "of routine maintenance and the spare parts needed for the standard operation of the machine.":"الصيانة الدورية وقطع الغيار اللازمة للتشغيل المعتاد.",
    "Exclusions:":"ما لا تشمله:",
    "costs arising from machine misuse, operator neglect or accidental damage are not covered under this agreement.":"الأعطال الناتجة عن سوء الاستخدام أو الإهمال أو الحوادث.",
    "Ready to start?":"مستعد للبدء؟",
    "Tell us about your place and we will recommend the right machine and deal.":"حدّثنا عن مكانك، ونرشّح لك الماكينة ونظام التعاقد الأنسب.",
    /* flavors */
    "Our flavors":"نكهاتنا","Soft serve powders":"بودرة السوفت آيس كريم",
    "1 pack + 2 liters of water, mixed for 10 minutes, makes 30 scoops of 100 g.":"كيس واحد + 2 لتر ماء، وبعد 10 دقائق من الخلط تحصل على 30 حصة (100 جم للحصة).",
    "Tap a bag to see it full size with all its details.":"اضغط على أي كيس لتراه بالحجم الكامل.",
    "Tap to zoom":"اضغط للتكبير","Zoomed image":"صورة مكبّرة",
    "Vanilla":"فانيليا","Chocolate":"شوكولاتة","Milk":"حليب",
    "Net weight 960 g · The classic creamy vanilla soft serve.":"الوزن الصافي 960 جم · طعم الفانيليا الكريمي الأصيل.",
    "Net weight 900 g · Rich chocolate soft serve.":"الوزن الصافي 900 جم · شوكولاتة غنية المذاق.",
    "Net weight 960 g · A milk base: add your own ingredients to make your own flavor.":"الوزن الصافي 960 جم · قاعدة حليب تبتكر بها نكهتك الخاصة.",
    "Net weight 960 g":"الوزن الصافي 960 جم","Net weight 900 g":"الوزن الصافي 900 جم",
    "The classic creamy vanilla soft serve.":"طعم الفانيليا الكريمي الأصيل.",
    "Rich chocolate soft serve.":"شوكولاتة غنية المذاق.",
    "A milk base: add your own ingredients to make your own flavor.":"قاعدة حليب تبتكر بها نكهتك الخاصة.",
    "100% French ingredients":"مكونات فرنسية 100%",
    "Every ingredient in our powders is imported from France, even the milk. Just add water: no milk needed.":"جميع مكوناتنا مستوردة من فرنسا، حتى الحليب. فقط أضف الماء، دون حاجة إلى أي حليب.",
    "Ready in 10 minutes":"جاهز في 10 دقائق",
    "1 pack":"كيس واحد","of any flavor":"من أي نكهة","+ 2 liters":"+ 2 لتر","of water":"ماء",
    "Mix 10 min":"اخلط 10 دقائق","until smooth":"حتى يتجانس","= 30 scoops":"= 30 حصة","of 100 g soft serve":"100 جم للحصة",
    /* news */
    "TipTop news":"أخبار تيب توب","Latest news":"آخر الأخبار",
    "Partnership":"شراكة","Coming soon":"قريبًا","New opening":"افتتاح جديد","End of February":"نهاية فبراير","Reserve yours":"احجز ماكينتك",
    "Willy's × Nutella: a first for the region":"ويليز × نوتيلا: الأولى من نوعها في المنطقة",
    "Willy's has teamed up with Ferrero in Nutella's first official collaboration with a local brand in the Middle East and North Africa. The result: Nutella and Kinder Bueno soft serve, made with TipTop's recipe and materials.":"أعلنت ويليز شراكتها مع فيريرو، في أول تعاون رسمي لنوتيلا مع علامة محلية في الشرق الأوسط وشمال أفريقيا. والنتيجة: سوفت آيس كريم نوتيلا وكيندر بوينو، بتركيبة وخامات تيب توب.",
    "New One Hand machines arrive at the end of February":"دفعة جديدة من ماكينات الذراع الواحد نهاية فبراير",
    "Our most compact machine is on its way. Reserve yours now, before the new stock lands.":"أصغر ماكيناتنا حجمًا في الطريق إليك. احجز ماكينتك الآن قبل وصول الدفعة الجديدة.",
    "Drip by Tortina is now open in District 5":"دريب باي تورتينا تفتتح فرعها في ديستريكت 5",
    "After its first shop in O1, Drip has opened its second in District 5, and you can enjoy TipTop soft serve there.":"بعد فرعها الأول في O1، افتتحت دريب فرعها الثاني في ديستريكت 5، وهناك تستمتع بسوفت آيس كريم تيب توب.",
    "Christmas":"الكريسماس",
    "Canelé's Christmas edition, topped with TipTop soft serve":"كانيليه تطلق إصدار الكريسماس مع سوفت آيس كريم تيب توب",
    "Canelé Pâtisserie has launched its Christmas edition: Brownies with Chocolate Fudge, crowned with a swirl of TipTop soft serve.":"أطلقت كانيليه باتيسري إصدارها الخاص بالكريسماس: براونيز بفدج الشوكولاتة تعلوها دوّامة من سوفت آيس كريم تيب توب.",
    "Canelé serves soft serve made with TipTop powders on TipTop machines.":"تقدّم كانيليه سوفت آيس كريم ببودرة تيب توب وعلى ماكينات تيب توب.",
    "Congratulations to the Canelé team on the new Christmas edition.":"مبروك لفريق كانيليه على إصدار الكريسماس الجديد.",
    "Canelé brownies with chocolate fudge and TipTop soft serve":"براونيز كانيليه بفدج الشوكولاتة مع سوفت آيس كريم تيب توب",
    "Willy's and Nutella soft serve":"سوفت آيس كريم ويليز ونوتيلا","Drip by Tortina shop in District 5":"فرع دريب باي تورتينا في ديستريكت 5",
    /* brands */
    "Trusted by":"شركاء النجاح","brands serve TipTop across Egypt":"علامة تجارية تقدّم تيب توب في أنحاء مصر",
    "See them on Instagram":"تابعهم على إنستجرام","Play video":"شغّل الفيديو",
    /* contact and footer */
    "Ready to serve soft ice cream?":"مستعد لتقديم السوفت آيس كريم في مكانك؟",
    "Call or message us and our team will help you choose the machine and the deal that fit your place.":"اتصل بنا أو راسلنا، وفريقنا يساعدك في اختيار الماكينة ونظام التعاقد الأنسب لمكانك.",
    "Call":"اتصال","WhatsApp":"واتساب","Instagram":"إنستجرام","Email":"البريد الإلكتروني",
    "Our factory":"مصنعنا","Get directions on Google Maps":"افتح الموقع على خرائط جوجل",
    "Premium soft ice cream solutions: machines, powders, training and support.":"حلول متكاملة للسوفت آيس كريم: ماكينات، خامات، تدريب ودعم.",
    "Explore":"روابط سريعة","Contact":"تواصل معنا","Factory":"المصنع","Get directions":"الموقع على الخريطة","Follow":"تابعنا",
    "© 2026 TipTop · Soft ice cream solutions":"جميع الحقوق محفوظة لـ تيب توب © 2026",
    "Chat with TipTop on WhatsApp":"تحدث مع تيب توب على واتساب",

    /* product showcase */
    "Machine 1 of 3":"الماكينة 1 من 3","Machine 2 of 3":"الماكينة 2 من 3","Machine 3 of 3":"الماكينة 3 من 3",
    "Flavor 1 of 3":"النكهة 1 من 3","Flavor 2 of 3":"النكهة 2 من 3","Flavor 3 of 3":"النكهة 3 من 3",
    "Floor machine":"ماكينة أرضية","Over counter":"ماكينة كاونتر","One hand":"يد واحدة",
    "Floor Machine":"الماكينة الأرضية","Over Counter Machine":"ماكينة الكاونتر","One Hand Machine":"ماكينة اليد الواحدة",
    "Floor":"أرضية","3 flavors":"3 نكهات","1 flavor":"نكهة واحدة","base":"القاعدة","Full details":"كل التفاصيل","Full size":"بالحجم الكامل",
    "Pick a flavor to see it, then open the bag full size with all its details.":"اختر نكهة لتراها، ثم افتح الكيس بالحجم الكامل مع كل التفاصيل.",
    "Our highest-capacity machine for busy shops and food courts. Three flavors, built to run all day.":"أعلى ماكيناتنا سعةً للمحلات المزدحمة والفود كورت. ثلاث نكهات، مصممة للعمل طوال اليوم.",
    "The same three-flavor power on your counter. Ideal for restaurants, dessert shops and cafés.":"نفس قوة الثلاث نكهات على الكاونتر. مثالية للمطاعم ومحلات الحلويات والكافيهات.",
    "Our most compact machine for cafés, kiosks and small counters. One flavor, quick to clean.":"أصغر ماكيناتنا للكافيهات والأكشاك والكاونترات الصغيرة. نكهة واحدة وسهلة التنظيف.",
    "flavors":"نكهات","flavor":"نكهة","power":"القدرة","weight":"الوزن","mm":"مم","per hour":"في الساعة","Compact":"مدمجة","counter top":"على الكاونتر",
    "See details":"التفاصيل","Reserve yours":"احجز ماكينتك","All machines":"كل الماكينات","All flavors":"كل النكهات","How to mix":"طريقة التحضير",
    "Vanilla":"فانيليا","Chocolate":"شوكولاتة","Milk":"حليب","classic":"الكلاسيكية","rich":"غنية","your base":"قاعدتك الخاصة",
    "The classic creamy vanilla soft serve. Net weight 960 g.":"الفانيليا الكريمية الكلاسيكية. الوزن الصافي 960 جم.",
    "Rich chocolate soft serve. Net weight 900 g.":"سوفت آيس كريم شوكولاتة غني. الوزن الصافي 900 جم.",
    "A milk base: add your own ingredients to make your own flavor. Net weight 960 g.":"قاعدة حليب: أضف مكوناتك لتصنع نكهتك الخاصة. الوزن الصافي 960 جم.",
    "1 pack":"كيس واحد","= 30 scoops":"= 30 حصة","Water only":"ماء فقط","no milk needed":"بدون حليب","10 min":"10 دقائق","mixing":"خلط","Made in Egypt":"صناعة مصرية",
    "Share website":"شارك الموقع"
  };
  var root=document.documentElement,ar=root.lang==="ar";

  /* language button beside the menu button, and at the top of the menu: a link to the same page in the other language */
  function other(){var p=location.pathname,f=p.slice(p.lastIndexOf("/")+1);if(f==="index.html")f="";return (ar?"/":"/ar/")+f}
  function mk(cls){var b=document.createElement("a");b.className=cls;b.href=other();b.setAttribute("data-noi18n","");b.hreflang=ar?"en":"ar";
    b.lang=ar?"en":"ar";b.textContent=ar?"English":"العربية";b.setAttribute("aria-label",ar?"Switch to English":"التحويل إلى العربية");
    b.addEventListener("click",function(e){e.stopPropagation();try{localStorage.setItem("tt-lang",ar?"en":"ar")}catch(x){}
      if(e.button||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();location.href=b.href+location.hash});return b}
  var mb=document.getElementById("menuOpen");
  if(mb){var box=document.createElement("div");box.className="top-left";mb.parentNode.insertBefore(box,mb);box.appendChild(mb);box.appendChild(mk("lang-btn"))}
  var pn=document.querySelector("#drawer .panel");
  if(pn){var cl=pn.querySelector(".close");var lb=mk("lang-btn lang-drawer");if(cl&&cl.nextSibling)pn.insertBefore(lb,cl.nextSibling);else pn.appendChild(lb)}

  if(!ar)return;
  root.lang="ar";root.dir="rtl";root.classList.add("ar");
  if(!document.querySelector('link[href*="family=Cairo"]')){var f=document.createElement("link");f.rel="stylesheet";f.href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap";document.head.appendChild(f)}
  function norm(s){return s.replace(/\s+/g," ").trim()}
  function skip(n){for(var p=n.nodeType===1?n:n.parentNode;p&&p!==document;p=p.parentNode){var t=p.nodeName;if(t==="SCRIPT"||t==="STYLE"||(p.hasAttribute&&p.hasAttribute("data-noi18n")))return true}return false}
  function tx(n){var v=n.nodeValue,k=norm(v);if(!k)return;var a=AR[k];if(a===undefined)return;
    n.nodeValue=(/^\s/.test(v)?" ":"")+a+(/\s$/.test(v)?" ":"")}
  var ATTR=["aria-label","alt","title","placeholder"];
  function el(e){for(var i=0;i<ATTR.length;i++){var v=e.getAttribute&&e.getAttribute(ATTR[i]);if(v){var a=AR[norm(v)];if(a!==undefined)e.setAttribute(ATTR[i],a)}}}
  function walk(node){if(node.nodeType===3){if(!skip(node))tx(node);return}
    if(node.nodeType!==1||skip(node))return;el(node);
    var w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,null),n;
    while((n=w.nextNode())){if(n.nodeType===3){if(!skip(n))tx(n)}else if(!skip(n))el(n)}}
  if(AR[norm(document.title)])document.title=AR[norm(document.title)];
  walk(document.body);
  new MutationObserver(function(ms){ms.forEach(function(m){
    if(m.type==="characterData"){if(!skip(m.target))tx(m.target)}
    else [].forEach.call(m.addedNodes,walk)})}).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
