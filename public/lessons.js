/* A Glimpse of Revelation: original questions by unit and lesson.
   q: [prompt, answer, wrong, wrong, wrong, explanation]  tf: [statement, true|false, explanation] */
window.BANK.glimpseUnits = [
  { n: 2, title: 'Pillars of Faith', ar: 'أركان الإيمان' },
  { n: 3, title: 'Pillars of Islam', ar: 'أركان الإسلام' }
];
window.BANK.lessons = [
  { id: 'gl21', unit: 2, n: 1, ar: 'الإيمان بالله',
    q: [
      ['The first pillar of faith is belief in ______.', 'Allah (GBTH)', 'the Angels', 'the Last Day', 'the Messengers', 'أول ركن: الإيمان بالله.'],
      ['The Arabic word for monotheism is ______.', 'Tawhid', 'Shirk', 'Zakah', 'Sawm', 'التوحيد = Tawhid.'],
      ['Associating partners with Allah is called ______.', 'Shirk', 'Tawhid', 'Ihsan', 'Sadaqah', 'الشرك = Shirk.'],
      ['Allah (GBTH) is the ______ of the heavens and the earth.', 'Creator', 'visitor', 'servant', 'messenger', 'Creator يعني الخالق.'],
      ['Surah Al-Ikhlas teaches us that Allah is ______.', 'One', 'two', 'three', 'many', '"قل هو الله أحد".'],
      ['Allah (GBTH) neither begets nor is He ______.', 'born', 'worshipped', 'merciful', 'known', '"لم يلد ولم يولد".'],
      ['We know Allah through His beautiful names and ______.', 'attributes', 'pictures', 'partners', 'statues', 'attributes يعني الصفات.'],
      ['Al-Rahman means the Most ______.', 'Merciful', 'Angry', 'Distant', 'Silent', 'الرحمن = the Most Merciful.'],
      ['A Muslim should worship ______.', 'Allah alone', 'the angels', 'the prophets', 'good people', 'العبادة لله وحده.']
    ],
    tf: [
      ['There is no god worthy of worship except Allah.', true, 'دي شهادة التوحيد.'],
      ['Allah (GBTH) needs help to manage the universe.', false, 'الله غني عن العالمين.'],
      ['Allah (GBTH) hears and sees everything.', true, 'السميع البصير.']
    ] },
  { id: 'gl22', unit: 2, n: 2, ar: 'الإيمان بالملائكة',
    q: [
      ['Angels were created from ______.', 'light', 'fire', 'clay', 'water', 'الملائكة من نور.'],
      ['Angel ______ was sent with the revelation to the prophets.', 'Jibril', 'Mikail', 'Israfil', 'Malik', 'جبريل أمين الوحي.'],
      ['Angel ______ is in charge of rain and plants.', 'Mikail', 'Jibril', 'Israfil', 'Malik', 'ميكائيل موكل بالمطر والنبات.'],
      ['Angel ______ will blow the Trumpet before the Day of Resurrection.', 'Israfil', 'Jibril', 'Mikail', 'Ridwan', 'إسرافيل ينفخ في الصور.'],
      ['Angel ______ is the keeper of Hellfire.', 'Malik', 'Ridwan', 'Jibril', 'Israfil', 'مالك خازن النار.'],
      ['Angels never ______ the orders of Allah.', 'disobey', 'obey', 'follow', 'carry out', '"لا يعصون الله ما أمرهم".'],
      ['We cannot normally ______ angels with the naked eye.', 'see', 'believe in', 'respect', 'mention', 'with the naked eye يعني بالعين المجردة.'],
      ['The two angels who write down our deeds are the noble ______.', 'recorders', 'soldiers', 'travellers', 'farmers', 'الكرام الكاتبين.'],
      ['Angels do not eat, drink or ______.', 'sleep', 'worship', 'obey', 'glorify Allah', 'الملائكة لا تنام.']
    ],
    tf: [
      ['Belief in the angels is part of a Muslim\'s faith.', true, 'من أركان الإيمان.'],
      ['Angels were created from fire.', false, 'الجن من نار، والملائكة من نور.'],
      ['Angels glorify Allah day and night.', true, '"يسبحون الليل والنهار لا يفترون".']
    ] },
  { id: 'gl23', unit: 2, n: 3, ar: 'الإيمان بالكتب السماوية',
    q: [
      ['The last divine book is ______.', 'the Holy Qur\'an', 'the Torah', 'the Gospel', 'the Psalms', 'القرآن آخر الكتب.'],
      ['The Torah was revealed to Prophet ______.', 'Musa', 'Isa', 'Dawud', 'Nuh', 'التوراة على موسى.'],
      ['The Gospel was revealed to Prophet ______.', 'Isa', 'Musa', 'Ibrahim', 'Yusuf', 'الإنجيل على عيسى.'],
      ['The Holy Qur\'an was revealed over about ______ years.', 'twenty-three', 'ten', 'forty', 'five', 'حوالي 23 سنة.'],
      ['The first word revealed of the Qur\'an was ______.', 'Read', 'Pray', 'Fast', 'Give', '"اقرأ".'],
      ['The Holy Qur\'an was revealed in ______.', 'Arabic', 'Hebrew', 'Persian', 'Greek', '"بلسان عربي مبين".'],
      ['Allah (GBTH) has promised to ______ the Qur\'an from any change.', 'protect', 'sell', 'hide', 'shorten', '"وإنا له لحافظون".'],
      ['The divine books were sent to ______ mankind.', 'guide', 'confuse', 'divide', 'frighten', 'guide يعني يهدي.'],
      ['The Holy Qur\'an was first revealed in the month of ______.', 'Ramadan', 'Shawwal', 'Safar', 'Rajab', '"شهر رمضان الذي أنزل فيه القرآن".']
    ],
    tf: [
      ['Muslims believe in all the divine books revealed by Allah.', true, 'الإيمان بكل الكتب المنزلة.'],
      ['The Holy Qur\'an has 114 surahs.', true, '114 سورة.'],
      ['The Psalms were revealed to Prophet Isa.', false, 'الزبور على داود.']
    ] },
  { id: 'gl24', unit: 2, n: 4, ar: 'الإيمان بالرسل',
    q: [
      ['The last prophet and messenger is ______ (PBUH).', 'Muhammad', 'Isa', 'Musa', 'Ibrahim', 'خاتم الأنبياء والمرسلين.'],
      ['The first prophet was ______.', 'Adam', 'Nuh', 'Ibrahim', 'Idris', 'أول الأنبياء آدم.'],
      ['Prophet ______ built the Ark.', 'Nuh', 'Yunus', 'Hud', 'Salih', 'سفينة نوح.'],
      ['Prophet ______ is called the close friend of Allah (Khalilullah).', 'Ibrahim', 'Musa', 'Isa', 'Adam', 'إبراهيم خليل الله.'],
      ['Allah (GBTH) spoke directly to Prophet ______.', 'Musa', 'Yusuf', 'Ayyub', 'Nuh', 'موسى كليم الله.'],
      ['Prophet ______ is well known for his great patience in illness.', 'Ayyub', 'Sulayman', 'Dawud', 'Harun', 'صبر أيوب.'],
      ['Allah sent messengers to ______ people to the right path.', 'guide', 'push away', 'forget', 'punish', 'guide people to the right path.'],
      ['All the messengers called people to worship ______.', 'Allah alone', 'idols', 'the sun', 'kings', 'دعوة الرسل واحدة: التوحيد.'],
      ['The messengers were ______ chosen by Allah.', 'human beings', 'angels', 'jinn', 'kings', 'الرسل بشر اختارهم الله.']
    ],
    tf: [
      ['A Muslim must believe in all the prophets of Allah.', true, '"لا نفرق بين أحد من رسله".'],
      ['Prophet Muhammad (PBUH) was sent to all mankind.', true, '"وما أرسلناك إلا كافة للناس".'],
      ['A new prophet will come after Prophet Muhammad with a new book.', false, 'لا نبي بعده.']
    ] },
  { id: 'gl25', unit: 2, n: 5, ar: 'الإيمان باليوم الآخر',
    q: [
      ['The Last Day is also known as the Day of ______.', 'Judgment', 'Harvest', 'Victory', 'Sacrifice', 'يوم الحساب = Day of Judgment.'],
      ['On the Day of Judgment, people will be asked about their ______.', 'deeds', 'houses', 'clothes', 'names', 'deeds يعني الأعمال.'],
      ['The righteous will be rewarded with ______.', 'Paradise', 'Hellfire', 'punishment', 'sorrow', 'Paradise = الجنة.'],
      ['Life in Paradise is ______.', 'eternal', 'short', 'temporary', 'imaginary', 'eternal يعني أبدية.'],
      ['Raising people from their graves is called the ______.', 'Resurrection', 'Migration', 'Pilgrimage', 'Revelation', 'Resurrection = البعث.'],
      ['Only ______ knows the exact time of the Hour.', 'Allah', 'the angels', 'the prophets', 'scientists', 'علم الساعة عند الله.'],
      ['The Scales will weigh people\'s ______.', 'deeds', 'money', 'bodies', 'bags', 'الميزان للأعمال.'],
      ['Belief in the Last Day encourages us to do ______ deeds.', 'good', 'bad', 'useless', 'selfish', 'يدفع للعمل الصالح.'],
      ['The Sirat is a ______ over Hell that people will cross.', 'bridge', 'river', 'mountain', 'door', 'الصراط جسر على جهنم.']
    ],
    tf: [
      ['Death is the end of everything and there is no life after it.', false, 'فيه بعث وحياة أخرى.'],
      ['Belief in the Last Day makes a Muslim more responsible.', true, 'لأنه هيتحاسب على عمله.'],
      ['Everyone will be judged with complete justice.', true, '"ولا يظلم ربك أحدا".']
    ] },
  { id: 'gl26', unit: 2, n: 6, ar: 'الإيمان بالقدر',
    q: [
      ['The Arabic word for Divine Decree is ______.', 'Al-Qadar', 'Al-Zakah', 'Al-Hajj', 'Al-Wudu', 'القدر = Divine Decree.'],
      ['Divine Decree is the ______ pillar of faith.', 'sixth', 'first', 'third', 'fifth', 'الركن السادس.'],
      ['Everything happens by Allah\'s knowledge and ______.', 'will', 'mistake', 'luck', 'surprise', 'will يعني المشيئة.'],
      ['When something bad happens, a Muslim should be ______.', 'patient', 'hopeless', 'careless', 'angry with Allah', 'patient يعني صابر.'],
      ['When something good happens, a Muslim should be ______.', 'grateful', 'proud', 'careless', 'selfish', 'grateful يعني شاكر.'],
      ['Believing in Qadar does NOT mean that we should ______.', 'stop making an effort', 'be patient', 'thank Allah', 'trust Allah', 'لازم ناخد بالأسباب.'],
      ['Tawakkul means ______ Allah while doing our best.', 'trusting', 'forgetting', 'blaming', 'leaving', 'التوكل = trusting Allah.'],
      ['Allah knows the past, the present and the ______.', 'future', 'weather only', 'day only', 'story only', 'علم الله شامل.'],
      ['Belief in Qadar gives a believer peace of ______.', 'mind', 'money', 'food', 'time', 'peace of mind يعني راحة البال.']
    ],
    tf: [
      ['Nothing happens in the universe without Allah\'s knowledge.', true, 'علم الله محيط بكل شيء.'],
      ['A believer does not need to study because the result is already known to Allah.', false, 'الإيمان بالقدر مع العمل والاجتهاد.'],
      ['Patience and gratitude are fruits of believing in Divine Decree.', true, 'الصبر والشكر من ثمرات الإيمان بالقدر.']
    ] },
  { id: 'gl31', unit: 3, n: 1, ar: 'الشهادتان',
    q: [
      ['The first pillar of Islam is the ______.', 'Shahadah', 'Zakah', 'Hajj', 'fast of Ramadan', 'الشهادتان أول ركن.'],
      ['The Shahadah declares that there is no god but Allah and Muhammad is His ______.', 'Messenger', 'angel', 'son', 'partner', 'محمد رسول الله.'],
      ['A person enters Islam by saying the ______.', 'Shahadah', 'Talbiyah', 'Khutbah', 'Tasbih', 'دخول الإسلام بالشهادتين.'],
      ['The pillar that comes after the Shahadah is ______.', 'prayer', 'fasting', 'Zakah', 'Hajj', 'الترتيب: الشهادتان ثم الصلاة.'],
      ['The Shahadah is said with the tongue and believed in the ______.', 'heart', 'hand', 'eye', 'ear', 'نطق باللسان وتصديق بالقلب.'],
      ['The five pillars are the ______ of a Muslim\'s life.', 'foundation', 'end', 'problem', 'holiday', 'foundation يعني الأساس.'],
      ['Prophet Muhammad (PBUH) is the ______ of the prophets.', 'seal', 'first', 'student', 'opposite', 'خاتم النبيين = the seal of the prophets.'],
      ['Believing that Muhammad is the Messenger of Allah means we should ______ him.', 'obey', 'ignore', 'disobey', 'worship', 'نطيعه، والعبادة لله وحده.'],
      ['The Shahadah is called the ______ to Islam.', 'key', 'end', 'wall', 'price', 'مفتاح الإسلام.']
    ],
    tf: [
      ['Islam is built on five pillars.', true, '"بني الإسلام على خمس".'],
      ['Zakah is the first pillar of Islam.', false, 'أول ركن الشهادتان.'],
      ['The pillars of Islam help to build a Muslim\'s character.', true, 'عبادات بتهذب النفس.']
    ] },
  { id: 'gl32', unit: 3, n: 2, ar: 'الصلاة',
    q: [
      ['The first prayer of the day is ______.', 'Fajr', 'Zuhr', 'Asr', 'Isha', 'الفجر.'],
      ['The Fajr prayer has ______ rak\'ahs.', 'two', 'four', 'three', 'five', 'الفجر ركعتان.'],
      ['The Maghrib prayer has ______ rak\'ahs.', 'three', 'two', 'four', 'five', 'المغرب ثلاث ركعات.'],
      ['Before prayer, a Muslim must perform ______.', 'ablution (Wudu)', 'Hajj', 'Zakah', 'fasting', 'ablution = الوضوء.'],
      ['During prayer, Muslims face the ______.', 'Ka\'bah', 'sun', 'Prophet\'s Mosque', 'sea', 'القبلة هي الكعبة.'],
      ['The call to prayer is called the ______.', 'Adhan', 'Khutbah', 'Talbiyah', 'Tashahhud', 'الأذان.'],
      ['The weekly congregational prayer is held on ______.', 'Friday', 'Monday', 'Sunday', 'Saturday', 'صلاة الجمعة.'],
      ['Prayer keeps a Muslim away from ______ and wrongdoing.', 'indecency', 'kindness', 'honesty', 'knowledge', '"تنهى عن الفحشاء والمنكر".'],
      ['Prayer was made obligatory on the night of ______.', 'Al-Isra\' and Al-Mi\'raj', 'Al-Qadr', 'the Hijrah', 'the Eid', 'فرضت ليلة الإسراء والمعراج.']
    ],
    tf: [
      ['Prayer is a direct link between a Muslim and Allah.', true, 'الصلاة صلة بين العبد وربه.'],
      ['A Muslim can pray without performing Wudu when water is available.', false, 'الوضوء شرط للصلاة.'],
      ['The Zuhr prayer has two rak\'ahs for someone who is not travelling.', false, 'الظهر أربع ركعات للمقيم.']
    ] },
  { id: 'gl33', unit: 3, n: 3, ar: 'الزكاة',
    q: [
      ['Zakah is the ______ pillar of Islam.', 'third', 'second', 'fourth', 'fifth', 'الركن الثالث.'],
      ['Zakah is ______ for Muslims whose wealth reaches the Nisab.', 'obligatory', 'optional', 'forbidden', 'disliked', 'obligatory يعني فرض.'],
      ['The minimum amount of wealth that makes Zakah due is called the ______.', 'Nisab', 'Miqat', 'Sirat', 'Qiblah', 'النصاب.'],
      ['The rate of Zakah on saved money is ______.', '2.5%', '10%', '25%', '1%', 'ربع العشر.'],
      ['Zakah on money is paid after one full lunar ______.', 'year', 'day', 'week', 'month', 'حولان الحول.'],
      ['Zakah ______ a Muslim\'s wealth and soul.', 'purifies', 'destroys', 'hides', 'wastes', 'purifies يعني تطهر.'],
      ['Zakat al-Fitr is paid before the ______ prayer.', 'Eid al-Fitr', 'Friday', 'Fajr', 'funeral', 'قبل صلاة عيد الفطر.'],
      ['Voluntary charity is called ______.', 'Sadaqah', 'Nisab', 'Shirk', 'Wudu', 'الصدقة التطوعية.'],
      ['Zakah helps to reduce ______ in society.', 'poverty', 'kindness', 'cooperation', 'mercy', 'poverty يعني الفقر.']
    ],
    tf: [
      ['The poor and the needy are among those who receive Zakah.', true, '"إنما الصدقات للفقراء والمساكين".'],
      ['Zakah is mainly meant to make rich people richer.', false, 'الزكاة للمستحقين.'],
      ['Zakah makes people in society care about one another.', true, 'تكافل اجتماعي.']
    ] },
  { id: 'gl34', unit: 3, n: 4, ar: 'الصيام',
    q: [
      ['Fasting Ramadan is the ______ pillar of Islam.', 'fourth', 'first', 'second', 'fifth', 'الركن الرابع.'],
      ['Ramadan is the ______ month of the Islamic year.', 'ninth', 'first', 'seventh', 'twelfth', 'الشهر التاسع.'],
      ['The meal eaten before dawn is called ______.', 'Suhur', 'Iftar', 'Walimah', 'Aqiqah', 'السحور.'],
      ['The meal that breaks the fast at sunset is called ______.', 'Iftar', 'Suhur', 'Walimah', 'Aqiqah', 'الإفطار.'],
      ['The Night of ______ is better than a thousand months.', 'Al-Qadr', 'Arafah', 'Al-Isra\'', 'the Eid', '"ليلة القدر خير من ألف شهر".'],
      ['Fasting teaches Muslims patience and ______.', 'piety', 'greed', 'anger', 'laziness', 'piety يعني التقوى.'],
      ['A sick person may break the fast and make up the days ______.', 'later', 'never', 'at night', 'before Ramadan', 'القضاء بعد رمضان.'],
      ['At the end of Ramadan, Muslims celebrate ______.', 'Eid al-Fitr', 'Eid al-Adha', 'Hajj', 'Ashura', 'عيد الفطر.'],
      ['From dawn to sunset, a fasting person does not eat or ______.', 'drink', 'pray', 'work', 'study', 'الإمساك عن الطعام والشراب.']
    ],
    tf: [
      ['Fasting Ramadan is obligatory on small children.', false, 'الفرض بعد البلوغ.'],
      ['A traveller may break the fast and make up the days later.', true, 'رخصة المسافر.'],
      ['Fasting helps people feel how the poor suffer.', true, 'من حكم الصيام.']
    ] },
  { id: 'gl35', unit: 3, n: 5, ar: 'الحج',
    q: [
      ['Hajj is the ______ pillar of Islam.', 'fifth', 'first', 'third', 'fourth', 'الركن الخامس.'],
      ['Hajj takes place in the month of ______.', 'Dhul-Hijjah', 'Ramadan', 'Muharram', 'Safar', 'ذو الحجة.'],
      ['The state of the pilgrim, with its special clothing, is called ______.', 'Ihram', 'Wudu', 'Nisab', 'Iftar', 'الإحرام.'],
      ['Going around the Ka\'bah seven times is called ______.', 'Tawaf', 'Sa\'i', 'Ihram', 'Wuquf', 'الطواف.'],
      ['Walking between the hills of Safa and Marwah is called ______.', 'Sa\'i', 'Tawaf', 'Ihram', 'Wudu', 'السعي.'],
      ['The most important rite of Hajj is standing at ______.', 'Arafah', 'Mina', 'Safa', 'Badr', '"الحج عرفة".'],
      ['The Ka\'bah was raised by Prophet Ibrahim and his son ______.', 'Ismail', 'Yusuf', 'Yahya', 'Harun', 'إبراهيم وإسماعيل.'],
      ['Hajj is required from those who are physically and ______ able.', 'financially', 'politically', 'artistically', 'historically', 'القدرة البدنية والمالية.'],
      ['On the tenth of Dhul-Hijjah, Muslims celebrate ______.', 'Eid al-Adha', 'Eid al-Fitr', 'Ramadan', 'Ashura', 'عيد الأضحى.']
    ],
    tf: [
      ['Hajj can be performed in any month of the year.', false, 'العمرة هي اللي في أي وقت.'],
      ['The clothing of Ihram shows that people are equal before Allah.', true, 'المساواة.'],
      ['Hajj requires patience and sacrifice.', true, 'فيه جهد ومال وصبر.']
    ] }
];
