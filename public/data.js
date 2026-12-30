// بنك الأسئلة. في كل سؤال اختيارات: أول اختيار هو الصح، والموقع بيلخبط الترتيب لوحده.
// [السؤال, الصح, غلط, غلط, غلط, الشرح]
window.BANK = {
  units: [
    {
      id: 'u1', n: 1, title: "Egypt's Heritage", ar: 'تراث مصر', grammar: 'used to، would، الماضي المستمر',
      words: [
        ['ancestor', 'سَلَف، جَد قديم'], ['heritage', 'تراث'], ['legacy', 'إرث'], ['monument', 'أثر، نصب تذكاري'],
        ['civilization', 'حضارة'], ['preserve', 'يحافظ على'], ['restore', 'يرمّم'], ['inherit', 'يرث'],
        ['identity', 'هوية'], ['merchant', 'تاجر'], ['crossroads', 'ملتقى طرق'], ['magnificent', 'رائع ومهيب'],
        ['archaeologist', 'عالم آثار'], ['generation', 'جيل'], ['determination', 'إصرار'], ['pride', 'فخر']
      ],
      q: [
        ['Our ______ built the pyramids thousands of years ago.', 'ancestors', 'visitors', 'tourists', 'neighbours', 'ancestors يعني أجدادنا اللي عاشوا زمان.'],
        ['Experts are working to ______ the old mosque to its original beauty.', 'restore', 'destroy', 'forget', 'replace', 'restore يعني يرمّم ويرجّع الشيء لأصله.'],
        ['Egypt was a ______ for trade between Africa, Asia and Europe.', 'crossroads', 'monument', 'wisdom', 'generation', 'crossroads for trade يعني ملتقى طرق التجارة.'],
        ['We should ______ our heritage for future generations.', 'preserve', 'waste', 'ignore', 'damage', 'preserve يعني نحافظ على.'],
        ['Many stories are ______ from grandparents to grandchildren.', 'passed down', 'passed away', 'broken down', 'given up', 'pass down يعني ينقل من جيل لجيل، و pass away يعني يتوفى.'],
        ['Ancient Egyptians wrote using ______.', 'hieroglyphs', 'keyboards', 'Latin letters', 'emails', 'hieroglyphs هي الكتابة الهيروغليفية.'],
        ['The Sphinx is a famous ______ in Giza.', 'monument', 'merchant', 'survey', 'campaign', 'monument يعني أثر.'],
        ['A person who studies the past by digging for ancient things is an ______.', 'archaeologist', 'architect', 'author', 'astronaut', 'archaeologist عالم آثار، و architect مهندس معماري.'],
        ['Thanks to hard work and ______, she finished the long project.', 'determination', 'pollution', 'traffic', 'appearance', 'determination يعني إصرار.'],
        ['Language and traditions are part of our national ______.', 'identity', 'traffic', 'pollution', 'merchant', 'national identity يعني الهوية الوطنية.'],
        ['Tourism is very important for the Egyptian ______.', 'economy', 'poet', 'courage', 'scene', 'economy يعني الاقتصاد.'],
        ['The word "magnificent" means ______.', 'very beautiful and impressive', 'very small', 'very dirty', 'very cheap', 'magnificent يعني رائع ومهيب.'],
        ['My grandfather ______ live in a village, but now he lives in Cairo.', 'used to', 'would', 'is used to', 'was used', 'used to لحالة كانت زمان ومبقتش. would مش بتيجي مع أفعال الحالة زي live.'],
        ['When I was a child, I ______ play in the street every evening.', 'would', 'am used to', 'was used', 'used', 'would + مصدر لعادة متكررة في الماضي.'],
        ['She didn\'t ______ to like vegetables, but she does now.', 'use', 'used', 'using', 'uses', 'بعد didn\'t الفعل بيرجع للمصدر: use to.'],
        ['While the tourists ______ the temple, it started to rain.', 'were visiting', 'visit', 'have visited', 'are visiting', 'بعد while ماضي مستمر للحدث الطويل.'],
        ['As I ______ to school, I saw an old friend.', 'was walking', 'walk', 'am walking', 'have walked', 'حدث مستمر في الماضي اتقطع بحدث تاني.'],
        ['A thermometer is used ______ temperature.', 'to measure', 'measure', 'measured', 'to measured', 'be used to + مصدر = يُستخدم في.'],
        ['He is used to ______ up early, so it is easy for him.', 'getting', 'get', 'got', 'gets', 'be used to + V-ing = متعود على.'],
        ['______ you use to walk to school when you were young?', 'Did', 'Do', 'Were', 'Have', 'السؤال: Did + فاعل + use to.'],
        ['Ali ______ be shy, but now he is very confident.', 'used to', 'would', 'is used to', 'use to', 'مع فعل الحالة be نستخدم used to مش would.'],
        ['The workers ______ when they found the tomb.', 'were digging', 'dig', 'are digging', 'have dug', 'ماضي مستمر + when + ماضي بسيط.']
      ]
    },
    {
      id: 'u2', n: 2, title: 'Hands Help, Hearts Care', ar: 'أيادٍ تساعد وقلوب تهتم', grammar: 'must، mustn\'t، have to، needn\'t',
      words: [
        ['volunteer', 'متطوّع'], ['charity', 'جمعية خيرية'], ['donate', 'يتبرّع'], ['community', 'المجتمع'],
        ['support', 'يدعم'], ['awareness', 'وعي'], ['elderly', 'كبار السن'], ['orphanage', 'دار أيتام'],
        ['organise', 'ينظّم'], ['encourage', 'يشجّع'], ['kindness', 'طيبة ولطف'], ['responsibility', 'مسؤولية'],
        ['effort', 'مجهود'], ['teamwork', 'العمل الجماعي']
      ],
      q: [
        ['A ______ is a person who helps others without being paid.', 'volunteer', 'merchant', 'customer', 'tourist', 'volunteer يعني متطوع.'],
        ['Many people ______ money and clothes to charities in Ramadan.', 'donate', 'waste', 'borrow', 'steal', 'donate يعني يتبرع.'],
        ['We started a campaign to raise ______ about caring for the elderly.', 'awareness', 'prices', 'traffic', 'rumours', 'raise awareness يعني ينشر الوعي.'],
        ['An ______ is a home for children who have lost their parents.', 'orphanage', 'orchard', 'office', 'opera', 'orphanage دار أيتام.'],
        ['Voluntary work helps to build a strong ______.', 'community', 'landfill', 'monument', 'slogan', 'community يعني المجتمع.'],
        ['Our school will ______ a visit to the children\'s hospital next week.', 'organise', 'destroy', 'forget', 'deceive', 'organise a visit يعني ينظم زيارة.'],
        ['Good friends always ______ each other in hard times.', 'support', 'cheat', 'ignore', 'waste', 'support يعني يدعم ويساند.'],
        ['Helping my neighbours is part of my ______ to society.', 'responsibility', 'pollution', 'appearance', 'depletion', 'responsibility يعني مسؤولية.'],
        ['You ______ smoke in hospitals. It is against the rules.', 'mustn\'t', 'needn\'t', 'don\'t have to', 'should', 'mustn\'t = ممنوع.'],
        ['Tomorrow is a holiday, so we ______ get up early.', 'don\'t have to', 'mustn\'t', 'must', 'can\'t', 'don\'t have to = مش لازم (مفيش ضرورة).'],
        ['You ______ bring any food. We have plenty.', 'needn\'t', 'mustn\'t', 'can\'t', 'must', 'needn\'t + مصدر = مش محتاج.'],
        ['Drivers ______ stop when the traffic light is red.', 'must', 'needn\'t', 'don\'t have to', 'mustn\'t', 'must = ضرورة وإلزام.'],
        ['She ______ to wear a uniform at her new job.', 'has', 'must', 'should', 'can', 'مع to وفاعل مفرد: has to.'],
        ['We need ______ more volunteers for the event.', 'to find', 'find', 'found', 'finds', 'need to + مصدر.'],
        ['Yesterday I ______ go to the chemist\'s because my mother was ill.', 'had to', 'must', 'have to', 'has to', 'ماضي must هو had to.'],
        ['He doesn\'t ______ to help, but he does it with love.', 'have', 'has', 'must', 'having', 'بعد doesn\'t المصدر: have to.'],
        ['You ______ lock the door before you leave. It is very important.', 'must', 'mustn\'t', 'needn\'t', 'don\'t have to', 'حاجة مهمة وضرورية: must.'],
        ['"It isn\'t necessary to pay" means you ______ pay.', 'needn\'t', 'mustn\'t', 'must', 'can\'t', 'isn\'t necessary = needn\'t.']
      ]
    },
    {
      id: 'u3', n: 3, title: 'Truth vs. Lies', ar: 'الحقيقة والكذب', grammar: 'قاعدة if بحالاتها الأربع',
      words: [
        ['truth', 'الحقيقة'], ['lie', 'كذبة، يكذب'], ['honest', 'أمين وصادق'], ['trust', 'ثقة، يثق'],
        ['rumour', 'إشاعة'], ['evidence', 'دليل'], ['fake', 'مزيّف'], ['source', 'مصدر'],
        ['reliable', 'موثوق فيه'], ['appearance', 'المظهر'], ['deceive', 'يخدع'], ['admit', 'يعترف'],
        ['opinion', 'رأي'], ['spread', 'ينشر، ينتشر']
      ],
      q: [
        ['Before you share any news, ______ that it is true.', 'check', 'deceive', 'spread', 'forget', 'check يعني تتأكد.'],
        ['A ______ is news that many people repeat, but nobody knows if it is true.', 'rumour', 'fact', 'proof', 'source', 'rumour يعني إشاعة.'],
        ['The police need ______ before they accuse anyone.', 'evidence', 'appearance', 'opinion', 'slogan', 'evidence يعني دليل.'],
        ['An ______ person always tells the truth.', 'honest', 'fake', 'unreliable', 'ignorant', 'honest يعني أمين وصادق.'],
        ['Don\'t judge people by their ______. Look at their actions.', 'appearance', 'evidence', 'source', 'survey', 'appearance يعني المظهر.'],
        ['The photo was ______. It was made by a computer.', 'fake', 'honest', 'reliable', 'true', 'fake يعني مزيف.'],
        ['Once you lose people\'s ______, it is hard to get it back.', 'trust', 'lie', 'rumour', 'waste', 'trust يعني الثقة.'],
        ['An encyclopedia is usually a ______ source of information.', 'reliable', 'false', 'fake', 'dishonest', 'reliable source مصدر موثوق.'],
        ['If you heat ice, it ______.', 'melts', 'would melt', 'melted', 'had melted', 'الحالة الصفرية للحقائق: if + مضارع، مضارع.'],
        ['If it rains tomorrow, we ______ at home.', 'will stay', 'would stay', 'stayed', 'would have stayed', 'الحالة الأولى: if + مضارع، will + مصدر.'],
        ['If I ______ a lot of money, I would build a school.', 'had', 'have', 'will have', 'has', 'الحالة التانية: if + ماضي، would + مصدر.'],
        ['If she had studied hard, she ______ the exam.', 'would have passed', 'will pass', 'passes', 'would pass', 'الحالة التالتة: if + had + p.p، would have + p.p.'],
        ['Unless you ______ now, you will miss the bus.', 'leave', 'don\'t leave', 'left', 'will leave', 'unless = if not، فميجيش بعدها نفي.'],
        ['If I ______ you, I would tell the truth.', 'were', 'am', 'will be', 'being', 'للنصيحة: If I were you.'],
        ['Plants die if they ______ water.', 'don\'t get', 'won\'t get', 'didn\'t get', 'wouldn\'t get', 'حقيقة علمية: مضارع بسيط في الجملتين.'],
        ['If he ______ me yesterday, I would have helped him.', 'had asked', 'asks', 'asked', 'would ask', 'ندم أو حاجة محصلتش في الماضي: had + p.p.'],
        ['What would you do if you ______ a wallet in the street?', 'found', 'find', 'will find', 'finding', 'would في الجواب يعني ماضي بعد if.'],
        ['If people stop lying, the world ______ a better place.', 'will be', 'was', 'had been', 'being', 'if + مضارع، will + مصدر.']
      ]
    },
    {
      id: 'u4', n: 4, title: 'Save and Shine', ar: 'وفّر وتألّق', grammar: 'المصدر و V-ing، وأدوات a, an, the',
      words: [
        ['campaign', 'حملة'], ['sustainable', 'مستدام'], ['reusable', 'يُعاد استخدامه'], ['recycle', 'يعيد التدوير'],
        ['reduce', 'يقلّل'], ['waste', 'نفايات، يُهدر'], ['landfill', 'مدفن نفايات'], ['renewable', 'متجدّد'],
        ['eco-friendly', 'صديق للبيئة'], ['slogan', 'شعار'], ['survey', 'استطلاع رأي'], ['initiative', 'مبادرة'],
        ['leak', 'تسريب، يُسرّب'], ['depletion', 'استنزاف'], ['swap', 'يستبدل']
      ],
      q: [
        ['Solar and wind power are ______ sources of energy.', 'renewable', 'harmful', 'limited', 'dirty', 'renewable يعني متجدد.'],
        ['Rubbish that is not recycled often goes to a ______.', 'landfill', 'library', 'laboratory', 'landmark', 'landfill مكان دفن النفايات.'],
        ['Use a ______ bag instead of a plastic one.', 'reusable', 'harmful', 'wasteful', 'broken', 'reusable يعني يتستخدم أكتر من مرة.'],
        ['We did a ______ to find out students\' opinions about recycling.', 'survey', 'slogan', 'drip', 'leak', 'survey استطلاع رأي.'],
        ['"Save water, save life" is a great ______ for our campaign.', 'slogan', 'survey', 'landfill', 'source', 'slogan يعني شعار.'],
        ['A ______ tap wastes many litres of water every day.', 'leaking', 'sustainable', 'renewable', 'recycling', 'leaking tap حنفية بتسرّب.'],
        ['Eco-friendly products are not ______ to the environment.', 'harmful', 'useful', 'friendly', 'helpful', 'harmful يعني ضار.'],
        ['We should ______ the amount of plastic we use.', 'reduce', 'increase', 'double', 'spread', 'reduce يعني يقلل.'],
        ['Akram refused ______ any extra money.', 'to pay', 'paying', 'pay', 'paid', 'refuse + to + مصدر.'],
        ['They avoided ______ the crowded road.', 'taking', 'to take', 'take', 'took', 'avoid + V-ing.'],
        ['I hope ______ my exams with high marks.', 'to pass', 'passing', 'pass', 'passed', 'hope + to + مصدر.'],
        ['We enjoy ______ trees in the school garden.', 'planting', 'to plant', 'plant', 'planted', 'enjoy + V-ing.'],
        ['She decided ______ a campaign to save water.', 'to start', 'starting', 'start', 'started', 'decide + to + مصدر.'],
        ['Keep ______ the lights when you leave a room.', 'turning off', 'to turn off', 'turn off', 'turned off', 'keep + V-ing.'],
        ['Esraa has ______ amazing idea for recycling.', 'an', 'a', 'the', 'no article', 'amazing بتبدأ بصوت متحرك: an.'],
        ['Let\'s meet at ______ park near my house.', 'the', 'a', 'an', 'no article', 'حديقة محددة (اللي جنب بيتي): the.'],
        ['______ sun is a renewable source of energy.', 'The', 'A', 'An', 'No article', 'الشمس واحدة بس: The.']
      ]
    }
  ],

  glimpses: {
    q: [
      ['There are ______ pillars of Islam.', 'five', 'three', 'six', 'four', 'أركان الإسلام خمسة.'],
      ['The first pillar of Islam is ______.', 'the profession of faith (Shahadah)', 'prayer (Salah)', 'fasting (Sawm)', 'pilgrimage (Hajj)', 'profession of faith يعني الشهادتين.'],
      ['Muslims pray ______ times a day.', 'five', 'three', 'seven', 'two', 'خمس صلوات في اليوم.'],
      ['Fasting is obligatory in the month of ______.', 'Ramadan', 'Shawwal', 'Rajab', 'Muharram', 'obligatory يعني فرض.'],
      ['Muslims perform Hajj in ______.', 'Makkah', 'Cairo', 'Jerusalem', 'Damascus', 'الحج في مكة المكرمة.'],
      ['Zakah means giving a part of one\'s wealth to ______.', 'the needy', 'the rich', 'kings', 'merchants', 'the needy يعني المحتاجين.'],
      ['Monotheism means belief in the ______ of Allah (GBTH).', 'Oneness', 'partners', 'pictures', 'plurality', 'Monotheism = التوحيد، و Oneness = الوحدانية.'],
      ['The second article of faith is belief in ______.', 'the Angels', 'the Last Day', 'the Divine Books', 'the Messengers', 'الترتيب: الله، الملائكة، الكتب، الرسل، اليوم الآخر، القدر.'],
      ['There are ______ articles of faith in Islam.', 'six', 'five', 'four', 'seven', 'أركان الإيمان ستة.'],
      ['The Torah was revealed to Prophet ______ (PBUH).', 'Musa (Moses)', 'Isa (Jesus)', 'Dawud (David)', 'Ibrahim (Abraham)', 'التوراة نزلت على سيدنا موسى.'],
      ['The Psalms (Zabur) were revealed to Prophet ______ (PBUH).', 'Dawud (David)', 'Musa (Moses)', 'Isa (Jesus)', 'Nuh (Noah)', 'الزبور نزل على سيدنا داود.'],
      ['The Gospel (Injil) was revealed to Prophet ______ (PBUH).', 'Isa (Jesus)', 'Musa (Moses)', 'Dawud (David)', 'Yusuf (Joseph)', 'الإنجيل نزل على سيدنا عيسى.'],
      ['The Scrolls (Suhuf) were revealed to Prophet ______ (PBUH).', 'Ibrahim (Abraham)', 'Dawud (David)', 'Isa (Jesus)', 'Ayyub (Job)', 'صحف إبراهيم.'],
      ['Angel ______ brought the revelation to Prophet Muhammad (PBUH).', 'Jibril (Gabriel)', 'Mikail (Michael)', 'Israfil', 'Malik', 'سيدنا جبريل أمين الوحي.'],
      ['Angels record the ______ of humans.', 'deeds', 'dreams', 'houses', 'numbers', 'deeds يعني الأعمال.'],
      ['Allah (GBTH) is the only God worthy of ______.', 'worship', 'friendship', 'trade', 'competition', 'worthy of worship يعني المستحق للعبادة.']
    ],
    tf: [
      ['Fasting begins at dawn and ends at sunset.', true, 'من الفجر للمغرب.'],
      ['Hajj is obligatory once in a lifetime for those who are able to do it.', true, 'مرة في العمر لمن استطاع.'],
      ['A Muslim is not allowed to perform Hajj more than once.', false, 'مسموح أكتر من مرة، والفرض مرة واحدة.'],
      ['Angels were created from light.', true, 'الملائكة خُلقت من نور.'],
      ['Angels sometimes disobey Allah (GBTH).', false, 'الملائكة لا يعصون الله.'],
      ['The Holy Quran was revealed to Prophet Muhammad (PBUH).', true, 'القرآن نزل على سيدنا محمد.'],
      ['Zakah helps poor people and makes society more caring.', true, 'الزكاة تكافل بين الناس.'],
      ['Belief in the Last Day is one of the articles of faith.', true, 'الإيمان باليوم الآخر من أركان الإيمان.'],
      ['Muslims pray only on Fridays.', false, 'الصلاة خمس مرات كل يوم.'],
      ['The five pillars of Islam help to build a Muslim\'s character.', true, 'الأركان بتبني شخصية المسلم.']
    ]
  },

  readings: [
    {
      id: 'r1', title: 'Nour and the old house',
      text: 'Nour\'s grandmother lives in an old house in Rosetta. Its wooden windows are beautiful, but they are more than two hundred years old and some of them are broken. Last summer, a team of young volunteers came to help restore the house. Nour used to think that old things were boring, but while she was watching the workers, she changed her mind. Every window had a story. Now she wants to study architecture so that she can preserve buildings like this one.',
      q: [
        ['Where does Nour\'s grandmother live?', 'In Rosetta', 'In Aswan', 'In Alexandria', 'In Cairo', 'أول جملة في القطعة.'],
        ['Who came to help restore the house?', 'A team of young volunteers', 'A group of tourists', 'Nour\'s teachers', 'The police', 'a team of young volunteers.'],
        ['What did Nour use to think about old things?', 'They were boring', 'They were expensive', 'They were useful', 'They were funny', 'used to think that old things were boring.'],
        ['The word "preserve" means ______.', 'keep safe', 'throw away', 'sell', 'break', 'preserve = يحافظ على.']
      ]
    },
    {
      id: 'r2', title: 'A small box on the stairs',
      text: 'Youssef noticed that his elderly neighbour, Mr. Hassan, could not carry his shopping up the stairs. Youssef didn\'t have to help, but he did. Soon he asked his friends to join him. They put a small box on the stairs where people could leave requests: buying medicine, paying a bill or just having a chat. A month later, ten students were volunteering. Youssef says, "We thought we were helping them, but they teach us patience and wisdom."',
      q: [
        ['What was Mr. Hassan\'s problem?', 'He couldn\'t carry his shopping up the stairs', 'He lost his medicine', 'He didn\'t like students', 'He had no house', 'أول جملة.'],
        ['What did the students put on the stairs?', 'A small box', 'A big chair', 'A list of prices', 'A lamp', 'They put a small box on the stairs.'],
        ['How many students were volunteering a month later?', 'Ten', 'Two', 'Five', 'Twenty', 'ten students.'],
        ['According to Youssef, the elderly teach them ______.', 'patience and wisdom', 'maths and science', 'how to cook', 'how to drive', 'patience الصبر، wisdom الحكمة.']
      ]
    },
    {
      id: 'r3', title: 'Is it true?',
      text: 'Last week, a message spread on Salma\'s class group: "No school on Sunday!" Many students believed it and planned to sleep late. Salma didn\'t share it. First, she checked the school\'s official page and found nothing. Then she asked her teacher, who said the news was completely false. If Salma hadn\'t checked, half of the class might have missed an important test.',
      q: [
        ['What did the message say?', 'There was no school on Sunday', 'The test was easy', 'The school had moved', 'The teacher was ill', '"No school on Sunday!"'],
        ['What did Salma do first?', 'She checked the school\'s official page', 'She shared the message', 'She went to sleep', 'She called the police', 'First, she checked...'],
        ['The news was ______.', 'false', 'true', 'official', 'old', 'completely false.'],
        ['What is the best title for the passage?', 'Check before you share', 'How to sleep well', 'The biggest school', 'Group chats are fun', 'الفكرة الأساسية: اتأكد قبل ما تنشر.']
      ]
    },
    {
      id: 'r4', title: 'The Green Corner',
      text: 'At an Al-Azhar institute, students noticed that the bins were full of plastic bottles. They started a campaign called "The Green Corner". Every class began to use reusable water bottles and collected used paper for recycling. They also fixed a leaking tap that had wasted water for months. By the end of the term, the school\'s waste was reduced by half, and the money from the recycled paper bought new books for the library.',
      q: [
        ['What did the students notice?', 'The bins were full of plastic bottles', 'The bins were empty', 'The windows were broken', 'The books were old', 'أول جملة.'],
        ['What did they fix?', 'A leaking tap', 'A broken chair', 'A school bus', 'A computer', 'They also fixed a leaking tap.'],
        ['The school\'s waste was reduced by ______.', 'half', 'a quarter', 'all of it', 'ten percent', 'reduced by half = قلّت للنص.'],
        ['How was the money from the paper used?', 'To buy library books', 'To buy phones', 'To build a new school', 'To pay teachers', 'bought new books for the library.']
      ]
    }
  ],

  // المحادثات: كل فراغ له اختيارات، وأول واحد هو الصح
  dialogs: [
    {
      id: 'd1', title: 'At the museum',
      lines: [['Visitor', 'Excuse me, (1)______?'], ['Guide', 'It was made more than four thousand years ago.'], ['Visitor', '(2)______?'], ['Guide', 'Yes, you may, but without flash.'], ['Visitor', '(3)______?'], ['Guide', 'It\'s on the second floor, next to the mummies room.'], ['Visitor', '(4)______.'], ['Guide', 'You\'re welcome. Enjoy your visit.']],
      blanks: [
        ['when was this statue made', 'who made you late', 'how much is the ticket', 'where do you live'],
        ['May I take photos here', 'Do you sell food', 'Are you a student', 'Can you drive'],
        ['Where is the golden mask', 'When did you wake up', 'Why are you tired', 'How old are you'],
        ['Thank you for your help', 'I don\'t like museums', 'See you yesterday', 'You\'re welcome']
      ]
    },
    {
      id: 'd2', title: 'Joining a charity',
      lines: [['Manager', 'Why do you want to volunteer with us?'], ['Omar', '(1)______.'], ['Manager', '(2)______?'], ['Omar', 'Yes, I helped in a food bank last Ramadan.'], ['Manager', '(3)______?'], ['Omar', 'I packed boxes and gave them to families.'], ['Manager', '(4)______?'], ['Omar', 'I can start next Saturday.']],
      blanks: [
        ['Because I would like to help my community', 'Because I want a new phone', 'Because I don\'t like people', 'Yes, it is'],
        ['Have you done any voluntary work before', 'Where is the food bank', 'Do you like football', 'What did you eat'],
        ['What did you do there', 'How much did you pay', 'Who is your brother', 'Why are you late'],
        ['When can you start', 'Where do you study', 'How old is your father', 'What is your name']
      ]
    },
    {
      id: 'd3', title: 'Exam rumour',
      lines: [['Hana', '(1)______?'], ['Mariam', 'No, what happened?'], ['Hana', 'Someone posted that our exam is cancelled.'], ['Mariam', '(2)______. Where did you read it?'], ['Hana', '(3)______.'], ['Mariam', 'Then let\'s ask our teacher first.'], ['Hana', '(4)______.']],
      blanks: [
        ['Have you heard the news', 'What is your name', 'Did you have lunch', 'Where is your bag'],
        ['I don\'t believe it', 'Congratulations', 'You\'re welcome', 'Happy birthday'],
        ['On a page I don\'t know', 'It costs ten pounds', 'Because it is blue', 'For two hours'],
        ['Good idea. It\'s better to be sure', 'No, I can\'t swim', 'I\'m fine, thanks', 'See you last week']
      ]
    },
    {
      id: 'd4', title: 'At a restaurant',
      lines: [['Waiter', 'Good evening. (1)______?'], ['Customer', 'Yes, I\'d like grilled chicken with rice.'], ['Waiter', '(2)______?'], ['Customer', 'Orange juice, please.'], ['Waiter', 'Anything else?'], ['Customer', '(3)______.'], ['Waiter', 'Very good.'], ['Customer', '(4)______?'], ['Waiter', 'It\'s 150 pounds.']],
      blanks: [
        ['May I take your order', 'Where do you live', 'How are your exams', 'Do you like recycling'],
        ['What would you like to drink', 'How much is it', 'When did you arrive', 'Who cooked it'],
        ['No, that\'s all. Thank you', 'Yes, I am a waiter', 'It is next to the bank', 'I used to swim'],
        ['How much is it', 'What time is it in London', 'Can you cook', 'How old are you']
      ]
    }
  ],

  // صحح الكلمة اللي بين القوسين {}: [الجملة, الإجابات المقبولة, الشرح]
  fixes: [
    ['Akram refused {paying} for the broken chair.', ['to pay'], 'refuse + to + مصدر.'],
    ['{While} the match, the lights went out.', ['during'], 'during + اسم، و while + جملة.'],
    ['You must {to wear} a seat belt.', ['wear'], 'بعد must المصدر من غير to.'],
    ['She avoided {to eat} too many sweets.', ['eating'], 'avoid + V-ing.'],
    ['If I had time, I {will} visit the museum.', ['would', 'could', 'might'], 'الحالة التانية: would + مصدر.'],
    ['Ali {use} to play football, but now he swims.', ['used'], 'في الإثبات: used to.'],
    ['He enjoys {to help} poor people.', ['helping'], 'enjoy + V-ing.'],
    ['There is {a} old temple near our village.', ['an'], 'old بتبدأ بصوت متحرك.'],
    ['If you {will study} hard, you will succeed.', ['study'], 'بعد if في الحالة الأولى مضارع بسيط.'],
    ['We are proud {from} our heritage.', ['of'], 'proud of = فخور بـ.'],
    ['My father is used to {wake} up early.', ['waking'], 'be used to + V-ing.'],
    ['She {don\'t} have to cook today.', ['doesn\'t', 'does not'], 'مع she نستخدم doesn\'t.']
  ],

  writing: [
    {
      id: 'w1', topic: 'How to preserve our heritage', points: ['Visiting historical places', 'Protecting monuments', 'Teaching children about history'],
      model: 'Our heritage is a great treasure that we must protect. First, we should visit historical places and learn their stories. We must not write on monuments or damage them. Schools can organise trips to museums and temples. Parents should also teach their children about our history. In this way, we can pass our heritage down to future generations.',
      toAr: ['Our ancestors built a great civilization thousands of years ago.', 'بنى أجدادنا حضارة عظيمة منذ آلاف السنين.'],
      toEn: ['العمل التطوعي يجعل المجتمع أقوى.', 'Voluntary work makes society stronger.']
    },
    {
      id: 'w2', topic: 'The importance of helping others', points: ['Voluntary work', 'Feeling happy', 'A strong community'],
      model: 'Helping others is one of the most beautiful things in life. We can join charities and do voluntary work. For example, we can visit orphanages or help the elderly. When we help people, we feel happy and useful. It also makes our community stronger. Therefore, everyone should give some time to help others.',
      toAr: ['Honesty is the key to winning people\'s trust.', 'الأمانة هي مفتاح كسب ثقة الناس.'],
      toEn: ['يجب ألا نهدر الماء.', 'We mustn\'t waste water.']
    },
    {
      id: 'w3', topic: 'Protecting our environment', points: ['Recycling', 'Saving water', 'Clean energy'],
      model: 'Protecting the environment is everyone\'s responsibility. We should recycle paper, glass and plastic. We must also save water and fix leaking taps. Using solar energy can reduce pollution. Schools can start campaigns to spread awareness. If we all work together, our planet will be cleaner.',
      toAr: ['Using reusable bags helps to reduce pollution.', 'استخدام الأكياس القابلة لإعادة الاستخدام يساعد على تقليل التلوث.'],
      toEn: ['تأكد من صحة الخبر قبل أن تنشره.', 'Make sure the news is true before you share it.']
    }
  ],

  // نماذج على شكل امتحان الأزهر (20 درجة). الأرقام هي ترتيب السؤال في قائمته (من صفر).
  exams: [
    { id: 'm1', title: 'النموذج الأول', dialog: 'd1', mcq: ['u1:1', 'u2:2', 'u1:12', 'u3:8'], fix: [0, 1], reading: 'r1', gq: [6, 7], gtf: [0, 2], writing: 'w1' },
    { id: 'm2', title: 'النموذج الثاني', dialog: 'd2', mcq: ['u2:4', 'u4:3', 'u3:10', 'u4:12'], fix: [4, 3], reading: 'r2', gq: [14, 9], gtf: [1, 4], writing: 'w2' },
    { id: 'm3', title: 'النموذج الثالث', dialog: 'd3', mcq: ['u4:4', 'u3:1', 'u1:16', 'u2:9'], fix: [7, 8], reading: 'r3', gq: [15, 1], gtf: [3, 8], writing: 'w3' }
  ],
  examMinutes: 40
};
