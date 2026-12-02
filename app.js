const TG_LINK = "https://t.me/vulpiks_eng";
const YT = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
const GG = q => "https://www.google.com/search?q=" + encodeURIComponent(q);

const DAYS = [
/* 1 */ {t:"Your Christmas playlist", c:"США и Великобритания", sk:"#listening #writing", tm:"20 мин",
 why:"Начинаем декабрь с музыки: рождественские хиты - часть культуры США и Британии, их крутят везде с 1 декабря.",
  res:[["Billboard Holiday 100: главные праздничные песни США", "https://www.billboard.com/charts/hot-holiday-songs/"], ["Official Charts: топ-40 рождественских песен Британии", "https://www.officialcharts.com/chart-news/hits-radio-top-40-most-streamed-christmas-songs-of-all-time-announced/"]],
 vocab:[["upbeat","бодрый, весёлый"],["nostalgic","ностальгический"],["catchy","прилипчивый"],["cosy","уютный"],["chorus","припев"],["to hum","напевать"]],
 e:{steps:[
   "Откройте чарт по ссылке – американский Billboard или британский Official Charts – и послушайте 5 песен из первой десятки.",
   "Выберите 5 песен, которые понравились, и соберите плейлист в своём музыкальном приложении.",
   "К каждой песне напишите одно предложение: <b>This song is happy / calm / funny / beautiful.</b>",
   "Назовите плейлист по-английски, например <b>My Cosy December</b>."],
   out:"Скриншот плейлиста и 5 подписей к песням."},
 h:{steps:[
   "Compare the US Billboard Holiday 100 and the UK top 40 (links below). Which songs are on both lists?",
   "Build a playlist of 8 songs for a specific mood: a December morning, a cosy evening, a party.",
   "For each song, write one line describing its mood using today's words: <i>upbeat, nostalgic, catchy…</i>",
   "Find out one fact about your favourite song: who wrote it, when, why it became popular.",
   "Give your playlist a creative English title and a two-sentence description, like on Spotify."],
   out:"Your playlist title, description and the fun fact."}},

/* 2 */ {t:"Christmas cards the British way", c:"Великобритания", sk:"#writing", tm:"25 мин",
 why:"Британцы до сих пор отправляют десятки бумажных открыток и ставят полученные на каминную полку. Это отличный повод потренировать тёплые фразы.",
  res:[["Hallmark: что писать в рождественской открытке", "https://ideas.hallmark.com/articles/christmas-ideas/christmas-wishes/"]],
 vocab:[["Season's greetings","Поздравления с праздниками"],["Warmest wishes","Самые тёплые пожелания"],["Thinking of you","Думаю о тебе"],["to catch up","пообщаться, наверстать"],["festive season","праздничный сезон"],["Love, …","С любовью, …"]],
 e:{steps:[
   "Выберите 3 человек, которых хотите поздравить.",
   "Напишите каждому открытку из 3 строк: <b>Dear …, / Merry Christmas and Happy New Year! / Love, …</b>",
   "Добавьте одно личное пожелание: <b>I hope you…</b>",
   "Отправьте настоящую открытку или сообщение!"],
   out:"Фото или текст одной из открыток."},
 h:{steps:[
   "Read Hallmark's guide to Christmas card messages: notice how they differ for family, friends and colleagues.",
   "Write three cards: to a family member, a close friend and a colleague. Change the tone each time.",
   "In each card, mention one shared memory from this year and one wish for the next.",
   "Sign off differently each time: <i>Love, Best wishes, Warmest wishes</i>.",
   "Actually send at least one of them."],
   out:"Your three card texts. Which sign-off felt most natural?"}},

/* 3 */ {t:"Read about British Christmas", c:"Великобритания", sk:"#reading #vocabulary", tm:"20 мин",
 why:"Читаем настоящую статью о традициях: crackers, Christmas pudding, обращение короля, Boxing Day.",
  res:[["A0–A2: Christmas (British Council Kids)", "https://learnenglishkids.britishcouncil.org/read-write/magazine/christmas"], ["B1–B2: Christmas in the UK (British Council)", "https://learnenglish.britishcouncil.org/magazine/christmas"]],
 vocab:[["mince pie","пирожок с сухофруктами"],["stocking","рождественский носок"],["cracker","хлопушка с сюрпризом"],["to pull","тянуть"],["Boxing Day","26 декабря"],["tradition","традиция"]],
 e:{steps:[
   "Откройте статью British Council Kids (первая ссылка) – она короткая и с картинками.",
   "Найдите в тексте 6 слов из словаря дня.",
   "Выпишите 3 традиции, которые вам понравились: <b>In the UK, people…</b>",
   "Какая традиция похожа на нашу? Напишите одно предложение."],
   out:"3 традиции и одно сравнение."},
 h:{steps:[
   "Read the British Council article «Christmas» (second link) and do the exercises under it.",
   "Note down 10 new words or phrases with an example sentence for each.",
   "Choose the strangest tradition and explain it in your own words, as if to a friend.",
   "Compare British Christmas with Russian New Year: write 3 similarities and 3 differences."],
   out:"Your explanation of the strangest tradition."}},

/* 4 */ {t:"Christmas Jumper Day", c:"Великобритания", sk:"#vocabulary #speaking", tm:"15 мин",
 why:"В Британии есть Christmas Jumper Day (в 2026 году – 10 декабря): все приходят на работу в самых нелепых свитерах и жертвуют деньги детям. Сегодня ваш день!",
  res:[["Save the Children: Christmas Jumper Day", "https://www.savethechildren.org.uk/christmas-jumper-day"]],
 vocab:[["jumper (BrE) / sweater (AmE)","свитер"],["tacky","безвкусный, кричащий"],["knitted","вязаный"],["pattern","узор"],["sleeve","рукав"],["over-the-top","чересчур"]],
 e:{steps:[
   "Наденьте самый тёплый или самый смешной свитер (или любую праздничную вещь).",
   "Сделайте селфи.",
   "Опишите свой образ в 3 предложениях: <b>I am wearing a red jumper. It has… It is…</b>",
   "Запишите это описание голосом."],
   out:"Селфи и голосовое с описанием образа."},
 h:{steps:[
   "Read the Save the Children page: when did Christmas Jumper Day start and what is the money for? Then find the tackiest jumper you can and save a picture.",
   "Wear your own festive outfit and take a photo.",
   "Describe both outfits in detail: colours, patterns, materials, how they make you feel.",
   "Record a 1-minute 'fashion review' comparing the two, using <i>tacky, over-the-top, knitted</i>."],
   out:"Your fashion review voice message."}},

/* 5 */ {t:"Winter bucket list", c:"США", sk:"#reading #writing", tm:"15 мин",
 why:"Американцы обожают списки: winter bucket list - это то, что обязательно сделать этой зимой.",
  res:[["60 идей для winter bucket list", "https://bucketlistjourney.net/19-ideas-winter-bucket-list-things-to-do/"]],
 vocab:[["bucket list","список желаний"],["to go ice skating","кататься на коньках"],["to build a snowman","лепить снеговика"],["to have a movie marathon","устроить киномарафон"],["to try","попробовать"],["to tick off","отметить галочкой"]],
 e:{steps:[
   "Откройте список по ссылке и выберите 7 идей, которые вам нравятся.",
   "Напишите свой список из 7 пунктов: <b>to go ice skating, to drink hot chocolate…</b>",
   "Отметьте, что уже сделали в этом году.",
   "Повесьте список на холодильник или поставьте на заставку телефона!"],
   out:"Фото вашего списка."},
 h:{steps:[
   "Read the list of winter ideas. Which 5 would you never do, and why?",
   "Write your own list of 12 items: 4 cosy, 4 adventurous, 4 'English' (things that will practise your English).",
   "For three items, add a sentence about why: <i>I've always wanted to… because…</i>",
   "Come back on 31 December and tick off what you've done."],
   out:"Your 12-item bucket list."}},

/* 6 */ {t:"Why is winter dark?", c:"Англоязычный YouTube", sk:"#listening", tm:"20 мин",
 why:"Короткое научно-популярное видео: почему зимой так рано темнеет и что такое солнцестояние.",
  res:[["TED-Ed: Reasons for the seasons (видео)", "https://www.youtube.com/watch?v=DD_8Jm5pTLk"], ["AMNH: why does Earth have seasons", "https://www.amnh.org/research/hayden-planetarium/blog/skylight-why-does-earth-have-seasons"]],
 vocab:[["tilt","наклон"],["axis","ось"],["daylight","дневной свет"],["hemisphere","полушарие"],["solstice","солнцестояние"],["orbit","орбита"]],
 e:{steps:[
   "Посмотрите видео TED-Ed (5 минут) с английскими субтитрами. Можно замедлить до 0.75.",
   "Выпишите 5 слов, которые узнали.",
   "Закончите предложение: <b>In winter the days are short because…</b>",
   "Сколько часов светло сегодня в вашем городе? <b>Today we have … hours of daylight.</b>"],
   out:"Ваши 5 слов и предложение."},
 h:{steps:[
   "Watch the TED-Ed video «Reasons for the seasons». Watch it twice: once for gist, once for details.",
   "Write down 3 facts that surprised you.",
   "Explain to a child, in 4–5 simple sentences, why it gets dark so early in December.",
   "Record your explanation as if you were a science vlogger."],
   out:"Your science vlog voice message."}},

/* 7 */ {t:"Bake gingerbread", c:"США и Великобритания", sk:"#reading #cooking", tm:"60 мин",
 why:"Готовим по настоящему английскому рецепту: пряничные человечки и домики - символ Рождества в Британии и США.",
  res:[["BBC Food: Gingerbread men", "https://www.bbc.co.uk/food/recipes/gingerbread_men_99096"], ["King Arthur: чашки в граммы", "https://www.kingarthurbaking.com/learn/ingredient-weight-chart"]],
 vocab:[["to preheat","разогреть духовку"],["to roll out","раскатать"],["dough","тесто"],["cookie cutter","формочка для печенья"],["icing","глазурь"],["to sift","просеять"]],
 e:{steps:[
   "Откройте рецепт BBC Food по ссылке.",
   "Найдите в рецепте слова из словаря дня.",
   "Испеките печенье (или просто купите и украсьте!).",
   "Подпишите фото: <b>I made gingerbread men. They are…</b>"],
   out:"Фото ваших пряников с подписью."},
 h:{steps:[
   "Read the whole recipe before you start, and look up every unknown verb.",
   "Bake the gingerbread, following only the English instructions.",
   "Use the icing tip at the end of the BBC recipe and decorate at least 3 gingerbread people.",
   "Write the recipe in your own words as a short Instagram caption: ingredients and 5 steps."],
   out:"Your photo and recipe caption."}},

/* 8 */ {t:"Podcast time", c:"Великобритания", sk:"#listening", tm:"25 мин",
 why:"BBC Learning English - британский подкаст для изучающих язык. Выпуски по 6 минут с объяснением лексики.",
  res:[["6 Minute English: Was Christmas better in the past?", "https://www.bbc.co.uk/learningenglish/english/features/6-minute-english_2025/ep-251225"]],
 vocab:[["episode","выпуск"],["host","ведущий"],["transcript","расшифровка"],["to take notes","делать заметки"],["gist","общий смысл"],["to pause","поставить на паузу"]],
 e:{steps:[
   "Включите выпуск 6 Minute English на зимнюю или праздничную тему.",
   "Слушайте с расшифровкой (transcript).",
   "Выпишите 5 новых слов из словаря в конце выпуска.",
   "Ответьте одним предложением: <b>The episode is about…</b>"],
   out:"Название выпуска и ваши 5 слов."},
 h:{steps:[
   "Listen to «Was Christmas better in the past?» without the transcript first.",
   "Write a 3-sentence summary of what you understood.",
   "Listen again with the transcript and check your summary.",
   "Pick 3 expressions from the episode and use each in a sentence about your December."],
   out:"Your summary and 3 sentences."}},

/* 9 */ {t:"Your gift guide", c:"США", sk:"#reading #writing", tm:"20 мин",
 why:"В декабре американские журналы выпускают gift guides: подборки подарков для разных людей. Делаем свою.",
  res:[["NBC Select: Best gift ideas", "https://www.nbcnews.com/select/gift-ideas"]],
 vocab:[["gift guide","подборка подарков"],["stocking stuffer","мелкий подарок в носок"],["under $50","до 50 долларов"],["for the person who has everything","для того, у кого всё есть"],["thoughtful","продуманный, внимательный"],["budget","бюджет"]],
 e:{steps:[
   "Откройте гид по подаркам NBC Select и выберите 3 подарка для близких.",
   "Составьте список подарков для 4 человек.",
   "Напишите для каждого: <b>For my sister - a book, because she likes reading.</b>",
   "Укажите бюджет каждого подарка по-английски: <b>It costs about 1,000 roubles.</b>"],
   out:"Ваш список подарков."},
 h:{steps:[
   "Read the NBC Select gift guide and notice the style: short, catchy, persuasive descriptions.",
   "Create your own guide with 4 categories: <i>for the bookworm, for the foodie, for the person who has everything, stocking stuffers</i>.",
   "Write a 2-sentence pitch for each gift, gift-guide style.",
   "Optional: turn it into a carousel for social media."],
   out:"Your gift guide."}},

/* 10 */ {t:"Panto night", c:"Великобритания", sk:"#listening #speaking", tm:"20 мин",
 why:"Пантомима - британский рождественский спектакль, где зал кричит актёрам. Смешно, громко и очень по-британски.",
  res:[["A complete beginner's guide to pantomime", "https://officiallondontheatre.com/news/beginners-guide-pantomime/"], ["London Museum: how pantomime began", "https://www.londonmuseum.org.uk/collections/london-stories/how-pantomime-began-london/"]],
 vocab:[["He's behind you!","Он позади тебя!"],["Oh no, it isn't!","А вот и нет!"],["Oh yes, it is!","А вот и да!"],["villain","злодей"],["the Dame","комическая «мама», которую играет мужчина"],["to boo","освистывать"]],
 e:{steps:[
   "Прочитайте в гиде по пантомиме (первая ссылка) абзац про то, что кричит зал: <b>He's behind you! Oh no it isn't!</b>",
   "Повторите вслух три главные фразы вместе с залом.",
   "Расскажите семье или друзьям и объясните: <b>This is a British show. People shout…</b>",
   "Запишите себя, когда кричите <b>He's behind you!</b>"],
   out:"Ваше самое громкое голосовое!"},
 h:{steps:[
   "Read the beginner's guide to pantomime and the London Museum story of how panto began.",
   "List all the audience reactions you hear: shouting, booing, singing.",
   "Why do you think this tradition is so popular in Britain? Write 4–5 sentences.",
   "Write a mini-panto scene (6–8 lines) based on a Russian fairy tale, with audience shout-outs."],
   out:"Your mini-panto scene."}},

/* 11 */ {t:"Duvet day", c:"Великобритания", sk:"#listening #wellness", tm:"сколько захочется",
 why:"Duvet day - британское выражение для дня отдыха под одеялом. Сегодня отдыхаем, но по-английски.",
  res:[["15 best Christmas sitcom episodes (TVLine)", "https://tvline.com/2050353/best-christmas-sitcom-episodes/"]],
 vocab:[["duvet","одеяло"],["duvet day","день отдыха дома"],["to binge-watch","смотреть запоем"],["comfort show","сериал для души"],["Christmas special","рождественский выпуск"],["to unwind","расслабиться"]],
 e:{steps:[
   "Устройте себе отдых: плед, чай, вкусности.",
   "Посмотрите одну рождественскую серию любимого сериала на английском с субтитрами.",
   "Запишите 3 фразы, которые поняли.",
   "Ничего больше не делайте. Вы заслужили!"],
   out:"Какую серию смотрели и 3 фразы."},
 h:{steps:[
   "Take a proper duvet day: no to-do lists.",
   "Watch a Christmas special of an English-language sitcom you like, with English subtitles.",
   "Catch 3 jokes or phrases you'd like to steal.",
   "Write a two-sentence review: what made you laugh?"],
   out:"Your mini-review."}},

/* 12 */ {t:"Dear Santa", c:"Канада", sk:"#writing", tm:"20 мин",
 why:"У Санты есть настоящий почтовый индекс в Канаде: H0H 0H0. Canada Post каждый год отвечает на письма детей со всего мира. Индекс H0H 0H0 – это «ho ho ho». Чтобы ответ пришёл к праздникам, просят отправить письмо до 9 декабря, но Санта отвечает на все письма.",
  res:[["Canada Post: Write a letter to Santa", "https://www.canadapost-postescanada.ca/santa"]],
 vocab:[["postcode","почтовый индекс"],["I've been good","я хорошо себя вёл"],["I'd love…","я бы очень хотел…"],["Could you…?","Не мог бы ты…?"],["wish","желание"],["North Pole","Северный полюс"]],
 e:{steps:[
   "Узнайте про адрес Санты: Santa Claus, North Pole, H0H 0H0, Canada.",
   "Напишите письмо из 4 предложений: кто вы, каким был год, что хотите, спасибо.",
   "Используйте <b>Dear Santa, My name is… This year I… I would like… Thank you!</b>",
   "Можно отправить по-настоящему, проверьте сроки на сайте Canada Post."],
   out:"Ваше письмо Санте."},
 h:{steps:[
   "Read about Canada Post's Santa letter programme.",
   "Write a letter to Santa as an adult: 8–10 sentences, honest and funny.",
   "Include: what you've achieved this year, one non-material wish, and one wish for someone else.",
   "Use <i>I've been…, I'd love…, Could you…?</i>"],
   out:"Your letter."}},

/* 13 */ {t:"The street of lights", c:"США", sk:"#listening #writing", tm:"30 мин",
 why:"Район Dyker Heights в Нью-Йорке украшают так, что туда едут туристы со всего мира. Сегодня ищем огни в своём городе.",
  res:[["Time Out: Dyker Heights Christmas Lights", "https://www.timeout.com/newyork/things-to-do/dyker-heights-christmas-lights"], ["Фото самых безумных домов (Brooklyn Magazine)", "https://www.bkmag.com/2025/12/09/best-houses-dyker-heights-christmas-lights-2025-photos/"]],
 vocab:[["display","инсталляция, украшение"],["neighbourhood","район"],["to light up","освещать"],["sparkling","сверкающий"],["breathtaking","захватывающий дух"],["to show off","хвастаться"]],
 e:{steps:[
   "Посмотрите фото самых безумных домов Dyker Heights (вторая ссылка).",
   "Прогуляйтесь вечером по своему району.",
   "Сделайте 3 фото самых красивых украшений.",
   "Подпишите каждое: <b>There is a big tree. The lights are…</b>"],
   out:"3 фото с подписями."},
 h:{steps:[
   "Read the Time Out guide and note 10 adjectives the writer uses to describe the lights.",
   "Go for an evening walk and find the best-decorated spot in your area.",
   "Film a 30-second 'walking tour' video and narrate it in English.",
   "Would you decorate like the people in Dyker Heights? Why or why not?"],
   out:"Your mini walking tour."}},

/* 14 */ {t:"Postcard from Bondi Beach", c:"Австралия", sk:"#reading #writing #slang", tm:"20 мин",
 why:"В Австралии Рождество летом: барбекю на пляже, креветки и Санта в шортах. Плюс австралийский сленг.",
  res:[["Aussie English: 12 Australian Christmas slang words", "https://www.aussieenglish.com.au/1078"], ["Berlitz: Australian slang (arvo, Chrissie pressie…)", "https://www.berlitz.com/blog/australian-slang-words-phrases-expressions-insults"]],
 vocab:[["Chrissie","Рождество (австр.)"],["pressie","подарок"],["arvo","после обеда"],["barbie","барбекю"],["prawns","креветки"],["sunnies","солнечные очки"]],
 e:{steps:[
   "Откройте выпуск Aussie English про 12 рождественских словечек и выпишите 5.",
   "Представьте, что вы там. Напишите открытку из 4 предложений: <b>Hi! I'm in Australia. It's hot! I…</b>",
   "Используйте хотя бы одно австралийское слово.",
   "Найдите картинку пляжа для открытки."],
   out:"Ваша открытка с картинкой."},
 h:{steps:[
   "Listen to the Aussie English episode about Christmas slang and check the Berlitz list.",
   "Write a postcard home from Bondi Beach on Christmas Day, using at least 5 Aussie words.",
   "Then write the same postcard in standard English. Which one sounds more fun?",
   "Bonus: invent an Aussie-style short form for a Russian New Year thing."],
   out:"Both versions of your postcard."}},

/* 15 */ {t:"Twelve Days remix", c:"Англия", sk:"#listening #writing #speaking", tm:"25 мин",
 why:"«The Twelve Days of Christmas» - старинная английская песня-считалка. Всего в песне 364 подарка, а американский банк PNC каждый год считает, сколько бы они стоили. Делаем свой ремикс.",
  res:[["История песни и сколько стоят все 364 подарка", "https://americansongwriter.com/behind-the-meaning-of-the-holiday-classic-twelve-days-of-christmas"]],
 vocab:[["partridge","куропатка"],["pear tree","грушевое дерево"],["gold rings","золотые кольца"],["swans","лебеди"],["true love","любимый человек"],["ordinal numbers","порядковые числительные"]],
 e:{steps:[
   "Послушайте песню в любом музыкальном приложении с текстом на экране.",
   "Потренируйте порядковые числа: first, second, third… twelfth.",
   "Придумайте свои подарки на 5 дней: <b>On the first day of Christmas my true love gave to me…</b>",
   "Пропойте или прочитайте свою версию вслух."],
   out:"Ваш ремикс на 5 дней."},
 h:{steps:[
   "Listen to the song and notice the old-fashioned grammar: <i>swans a-swimming</i>.",
   "Write a modern 12-day remix about someone you know: their job, hobbies, daily life.",
   "Keep the rhythm: try to sing it!",
   "Record at least the last verse."],
   out:"Your remix recording."}},

/* 16 */ {t:"Design a Christmas menu", c:"Великобритания и США", sk:"#reading #writing", tm:"25 мин",
 why:"Британский и американский праздничный стол похожи, но не одинаковы. Вы - шеф-повар и составляете меню своего ресторана.",
  res:[["Christmas dinner в Британии (British Council)", "https://learnenglish.britishcouncil.org/magazine/christmas"], ["Christmas dinner по странам (Wikipedia)", "https://en.wikipedia.org/wiki/Christmas_dinner"]],
 vocab:[["roast","запечённый"],["glazed","глазированный"],["stuffing","начинка"],["gravy","мясной соус"],["side dish","гарнир"],["starter / main / dessert","закуска / основное / десерт"]],
 e:{steps:[
   "Прочитайте абзац про еду в статье British Council и разделы про Британию и США в Wikipedia.",
   "Составьте своё меню: <b>Starter, Main, Dessert, Drink</b>.",
   "К каждому блюду добавьте одно прилагательное: <b>roast chicken, sweet cake…</b>",
   "Оформите меню красиво (можно от руки)."],
   out:"Фото вашего меню."},
 h:{steps:[
   "Compare British and American Christmas dinners: what's the same, what's different?",
   "Design a fusion menu: British + American + Russian dishes.",
   "Write restaurant-style descriptions, like <i>slow-roasted turkey with a honey glaze</i>.",
   "Add prices and a name for your restaurant."],
   out:"Your restaurant menu."}},

/* 17 */ {t:"Secret Santa game", c:"США и Великобритания", sk:"#speaking", tm:"30 мин",
 why:"Secret Santa и White Elephant - популярные игры с подарками в офисах и семьях. Играем по-английски!",
  res:[["Official White Elephant Rules", "https://whiteelephantrules.com/"], ["CBS News: White Elephant rules explained", "https://www.cbsnews.com/news/white-elephant-rules"]],
 vocab:[["to draw names","тянуть имена"],["to swap","меняться"],["to steal","забрать (в игре)"],["to unwrap","распаковать"],["budget","бюджет"],["It's your turn","Твой ход"]],
 e:{steps:[
   "Прочитайте правила White Elephant по ссылке – это американская версия Secret Santa, где подарки можно «украсть».",
   "Предложите игру семье или друзьям.",
   "Во время игры говорите по-английски хотя бы 3 фразы: <b>It's your turn! Open it! Thank you!</b>",
   "Если не с кем играть - напишите, что бы вы подарили 3 знакомым."],
   out:"Фото игры или ваш список."},
 h:{steps:[
   "Read the official White Elephant rules and choose one variation for your party.",
   "Explain the rules in English to your family or friends, then play.",
   "Prepare 5 phrases for the game: <i>Steal or open? I'm keeping this one!</i>",
   "Afterwards, write a short 'match report': who stole what, the funniest gift."],
   out:"Your match report."}},

/* 18 */ {t:"Christmas adverts", c:"Великобритания", sk:"#listening #speaking", tm:"20 мин",
 why:"В Британии выход рождественской рекламы John Lewis - национальное событие. Короткий фильм, после которого все плачут. В 2026 году вышла 20-я реклама: Кристин Скотт Томас и говорящая игрушечная собака Pickles.",
  res:[["Реклама John Lewis 2026 + все ролики с 2007 года", "https://www.hellorayo.co.uk/heat/uk/news/john-lewis-christmas-advert-2026"], ["John Lewis: за кадром рекламы 2026", "https://www.johnlewis.com/content/gifts/behind-the-scenes-christmas-advert"]],
 vocab:[["advert","реклама"],["tear-jerker","до слёз трогательный"],["heartwarming","трогательный"],["plot","сюжет"],["main character","главный герой"],["to make someone cry","довести до слёз"]],
 e:{steps:[
   "Посмотрите рекламу John Lewis 2026 по первой ссылке.",
   "Кто главный герой? <b>The main character is…</b>",
   "Опишите своё чувство: <b>I feel happy / sad / surprised.</b>",
   "В той же статье есть все ролики с 2007 года – посмотрите ещё один и выберите любимый."],
   out:"Ваша любимая реклама и 3 предложения о ней."},
 h:{steps:[
   "Watch the 2026 advert and two older ones (all of them are in the first link).",
   "Retell the plot of your favourite in present simple, in 6–8 sentences.",
   "Analyse it: what's the message? How does it make you feel and why?",
   "Rate all three: tear-jerker, heartwarming or forgettable?"],
   out:"Your retelling and ratings."}},

/* 19 */ {t:"A Christmas Carol", c:"Англия", sk:"#reading #reflection", tm:"30 мин",
 why:"Повесть Диккенса 1843 года о скряге Скрудже и трёх духах. Она сформировала образ английского Рождества.",
  res:[["SparkNotes: краткий пересказ", "https://www.sparknotes.com/lit/christmascarol/summary/"], ["Полный текст бесплатно (Project Gutenberg)", "https://www.gutenberg.org/ebooks/46"]],
 vocab:[["miser","скряга"],["ghost","призрак"],["Bah! Humbug!","Вздор! Чепуха!"],["to change one's ways","исправиться"],["generous","щедрый"],["regret","сожаление"]],
 e:{steps:[
   "Прочитайте короткий пересказ на SparkNotes (можно с переводчиком).",
   "Ответьте: <b>Who is Scrooge? He is…</b>",
   "Призраки прошлого, настоящего и будущего. Напишите по одному предложению о своём прошлом, настоящем и будущем.",
   "Скажите вслух фразу Скруджа: <b>Bah! Humbug!</b>"],
   out:"Ваши три предложения."},
 h:{steps:[
   "Read the SparkNotes summary, then the first pages of Stave One on Project Gutenberg.",
   "Find 3 words Dickens uses to describe Scrooge.",
   "Imagine the three ghosts visit you: what would they show you? Write a paragraph for each.",
   "What's one thing you'd like to 'change your ways' about in 2027?"],
   out:"Your three ghost paragraphs."}},

/* 20 */ {t:"Around the English-speaking world", c:"Ирландия, Ямайка, Новая Зеландия", sk:"#research #writing", tm:"30 мин",
 why:"По-английски говорят не только в Британии и США. Исследуем, как празднуют в других странах.",
  res:[["Ирландия: свеча в окне", "https://www.irishamericanmom.com/a-candle-in-the-window-an-irish-christmas-tradition/"], ["Ямайка: история Grand Market", "https://www.jamaicaobserver.com/2024/12/24/history-grand-market-tradition-festivity-culture-commerce"], ["Новая Зеландия: Kiwi Christmas", "https://nzhistory.govt.nz/culture/kiwi-christmas"]],
 vocab:[["custom","обычай"],["to celebrate","праздновать"],["to originate","происходить"],["unique","уникальный"],["local","местный"],["similar to","похожий на"]],
 e:{steps:[
   "Выберите одну страну: Ирландия, Ямайка или Новая Зеландия.",
   "Прочитайте о её традициях по ссылке.",
   "Напишите 3 факта: <b>In Jamaica, people…</b>",
   "Найдите одну картинку для каждого факта."],
   out:"3 факта с картинками."},
 h:{steps:[
   "Choose one country, read the article and find 4 Christmas customs.",
   "Create a 5-slide mini-presentation or carousel: one custom per slide plus a title slide.",
   "Write 2–3 sentences per slide in your own words.",
   "Last slide: which custom would you adopt and why?"],
   out:"Your carousel."}},

/* 21 */ {t:"Solstice journal", c:"Англия", sk:"#writing #reflection", tm:"20 мин",
 why:"21 декабря - самая длинная ночь. В Англии люди встречают у Стоунхенджа возвращение света – в 2026 году вход бесплатный, 22 декабря. Сегодня тихий вечер со свечой и дневником.",
  res:[["English Heritage: солнцестояние в Стоунхендже", "https://www.english-heritage.org.uk/visit/places/stonehenge/things-to-do/solstice/"]],
 vocab:[["to light a candle","зажечь свечу"],["to let go of","отпустить"],["grateful","благодарный"],["to look forward to","ждать с нетерпением"],["darkness","темнота"],["the return of the light","возвращение света"]],
 e:{steps:[
   "Откройте страницу English Heritage: там рассказ о солнцестоянии и ссылка на трансляцию рассвета.",
   "Зажгите свечу.",
   "Закончите 3 фразы: <b>I am grateful for… I want to let go of… I look forward to…</b>",
   "Посидите 5 минут в тишине."],
   out:"Если захотите - поделитесь одной фразой."},
 h:{steps:[
   "Read the English Heritage page and watch the solstice sunrise on their YouTube channel.",
   "Light a candle and journal for 15 minutes in English.",
   "Prompts: <i>What am I leaving in the dark of 2026? What do I want to bring into the light of 2027? What am I grateful for?</i>",
   "Don't worry about mistakes: just write."],
   out:"Share one line if you like."}},

/* 22 */ {t:"Hot cocoa, American style", c:"США", sk:"#reading #cooking #measurements", tm:"20 мин",
 why:"Американские рецепты - в чашках и унциях. Варим горячий шоколад и разбираемся в американских мерах.",
  res:[["Hershey's Perfectly Chocolate Hot Cocoa", "https://www.hersheyland.com/recipes/hersheys-perfectly-chocolate-hot-cocoa.html"], ["King Arthur: чашки в граммы", "https://www.kingarthurbaking.com/learn/ingredient-weight-chart"]],
 vocab:[["cup","чашка (≈240 мл)"],["tablespoon (tbsp)","столовая ложка"],["teaspoon (tsp)","чайная ложка"],["to whisk","взбивать"],["to simmer","томить на слабом огне"],["whipped cream","взбитые сливки"]],
 e:{steps:[
   "Откройте рецепт Hershey's по ссылке.",
   "Узнайте, сколько миллилитров в одной <b>cup</b>.",
   "Приготовьте какао.",
   "Подпишите фото: <b>I made hot cocoa with milk and…</b>"],
   out:"Фото и подпись."},
 h:{steps:[
   "Open the Hershey's recipe and convert all measurements to metric (use the King Arthur chart).",
   "Make it, following the English instructions.",
   "Write your own 'secret family recipe' version with one twist (spice, topping…).",
   "Record a 1-minute cooking-show explanation: <i>First…, then…, finally…</i>"],
   out:"Your cooking-show recording."}},

/* 23 */ {t:"Movie night", c:"США и Великобритания", sk:"#listening #writing", tm:"2 часа",
 why:"Рождественское кино на английском - лучшая практика аудирования. Сегодня киновечер с субтитрами.",
  res:[["Rotten Tomatoes: 100 Best Christmas Movies", "https://editorial.rottentomatoes.com/guide/best-christmas-movies/"]],
 vocab:[["plot twist","сюжетный поворот"],["to be set in","действие происходит в"],["cast","актёрский состав"],["feel-good movie","фильм для хорошего настроения"],["quote","цитата"],["to recommend","рекомендовать"]],
 e:{steps:[
   "Выберите рождественский фильм (например, Home Alone, Elf, The Holiday).",
   "Смотрите на английском с русскими или английскими субтитрами.",
   "Запишите 5 фраз, которые поняли на слух.",
   "Оцените фильм: <b>I give it 4 stars because it is funny.</b>"],
   out:"Ваши 5 фраз и оценка."},
 h:{steps:[
   "Choose a Christmas classic you haven't seen in English.",
   "Watch it with English subtitles; pause to write down 10 useful phrases.",
   "Write a 6-sentence review: setting, plot (no spoilers!), best scene, best quote, rating.",
   "Who would you recommend it to?"],
   out:"Your film review."}},

/* 24 */ {t:"Christmas Eve", c:"США", sk:"#reading aloud #pronunciation", tm:"20 мин",
 why:"Сочельник: американские дети следят за Сантой на сайте NORAD и читают стихотворение «'Twas the Night Before Christmas» (1823).",
  res:[["NORAD Tracks Santa", "https://www.noradsanta.org/"], ["Стихотворение целиком (Poets.org)", "https://poets.org/poem/visit-st-nicholas"]],
 vocab:[["'twas","it was (устар.)"],["creature","существо"],["stirring","шевелящийся"],["chimney","дымоход"],["sleigh","сани"],["to track","отслеживать"]],
 e:{steps:[
   "Откройте сайт NORAD и найдите, где сейчас Санта: <b>Now Santa is in…</b>",
   "Прочитайте стихотворение по ссылке и найдите 5 пар слов, которые рифмуются.",
   "Прочитайте вслух первые 2 строчки и запишите себя.",
   "Оставьте Санте молоко и печенье (а себе - тоже!)."],
   out:"Ваше голосовое с первыми строчками."},
 h:{steps:[
   "Track Santa on NORAD and note three places he visited.",
   "Read the poem on Poets.org aloud and notice its bouncing rhythm.",
   "Read the first 8 lines aloud; record and compare with the original.",
   "Send me your recording: this is my Christmas challenge!"],
   out:"Your recording of the first 8 lines."}},

/* 25 */ {t:"The King's Christmas message", c:"Великобритания", sk:"#listening #summarising", tm:"20 мин",
 why:"С 1932 года британский монарх 25 декабря в 15:00 обращается к стране. Это 18:00 по Москве.",
  res:[["Текст обращения короля 2025", "https://www.gbnews.com/royal/king-charles-christmas-day-message-read-in-full"], ["The Royal Family: официальный сайт", "https://www.royal.uk/"]],
 vocab:[["broadcast","трансляция"],["message","обращение"],["to reflect on","размышлять о"],["community","сообщество"],["kindness","доброта"],["the Commonwealth","Содружество"]],
 e:{steps:[
   "В 18:00 по Москве посмотрите начало обращения короля (YouTube-канал The Royal Family или BBC). Не получится – прочитайте начало прошлогоднего текста по ссылке.",
   "Выпишите слова, которые узнали.",
   "Ответьте: <b>The King talks about…</b>",
   "Обратите внимание на британский акцент: какие слова звучат необычно?"],
   out:"Ваши слова и одно предложение."},
 h:{steps:[
   "Watch this year's message (3 pm UK time) or read last year's full text and compare the themes.",
   "Note 5 new words and the main themes.",
   "Summarise the message in 3 sentences.",
   "If you gave a New Year message to your family, what would you say? Write 5 sentences."],
   out:"Your summary and your own message."}},

/* 26 */ {t:"Boxing Day walk", c:"Великобритания", sk:"#speaking #writing", tm:"40 мин",
 why:"26 декабря британцы отдыхают, доедают остатки и выходят на долгую прогулку. Присоединяемся!",
  res:[["HISTORY: why is it called Boxing Day?", "https://www.history.com/articles/why-is-the-day-after-christmas-called-boxing-day"]],
 vocab:[["leftovers","остатки еды"],["to go for a walk","пойти на прогулку"],["fresh air","свежий воздух"],["frosty","морозный"],["to stretch one's legs","размять ноги"],["sales","распродажи"]],
 e:{steps:[
   "Прочитайте начало статьи HISTORY: почему этот день называется Boxing Day.",
   "Сходите на прогулку минимум на 30 минут.",
   "Сделайте 5 фото.",
   "Подпишите каждое одним предложением: <b>This is the river. It is frosty.</b>"],
   out:"5 фото с подписями."},
 h:{steps:[
   "Learn why Boxing Day has nothing to do with boxing.",
   "Go for a long walk without headphones and 'narrate' it in your head in English.",
   "Take 5 photos and write an Instagram-style caption for each.",
   "Back home, record a 1-minute voice note about your walk in past simple."],
   out:"Your captions and voice note."}},

/* 27 */ {t:"Thank-you notes", c:"Великобритания", sk:"#writing", tm:"20 мин",
 why:"Британских детей с детства учат писать thank-you notes за подарки сразу после Рождества. Хорошая традиция!",
  res:[["Emily Post: how to write a thank-you note", "https://emilypost.com/advice/how-to-write-a-thank-you-note"]],
 vocab:[["Thank you so much for…","Большое спасибо за…"],["It was so thoughtful of you","Это было так внимательно с твоей стороны"],["I can't wait to…","Не могу дождаться…"],["I really appreciate…","Я очень ценю…"],["It made my day","Это сделало мой день"],["gift","подарок"]],
 e:{steps:[
   "Вспомните 3 подарка или добрых дела, которые вы получили.",
   "Напишите 3 коротких благодарности: <b>Thank you for the… I love it!</b>",
   "Добавьте, как будете это использовать: <b>I use it every day.</b>",
   "Отправьте хотя бы одну!"],
   out:"Ваши благодарности."},
 h:{steps:[
   "Read Emily Post's advice on thank-you notes.",
   "Write three notes: for a gift, for help this year and for something small that made your day.",
   "Be specific: say what exactly you liked and how you'll use it.",
   "Send at least one of them, in English or translated."],
   out:"Your three notes."}},

/* 28 */ {t:"Your 2026 Wrapped", c:"Весь англоязычный мир", sk:"#writing #reflection", tm:"25 мин",
 why:"Как Spotify Wrapped, только про вашу жизнь: подводим итоги года по-английски.",
  res:[["40 вопросов для итогов года (Day One)", "https://dayoneapp.com/blog/end-of-year-journaling-prompts/"]],
 vocab:[["highlight","лучший момент"],["achievement","достижение"],["milestone","важный этап"],["to look back on","оглядываться на"],["unforgettable","незабываемый"],["challenge","трудность, вызов"]],
 e:{steps:[
   "Сделайте свой Wrapped из 5 пунктов:",
   "<b>My top song: … / My top place: … / My best day: … / My new skill: … / My word of the year: …</b>",
   "Найдите фото к каждому пункту.",
   "Оформите в виде сторис."],
   out:"Ваш Wrapped."},
 h:{steps:[
   "Create your personal 2026 Wrapped with 8 categories: top song, top place, top person, biggest achievement, biggest challenge, best decision, word of the year, English milestone.",
   "Write 1–2 sentences for each, using present perfect and past simple.",
   "Add a photo for each category.",
   "Share it as stories or a carousel."],
   out:"Your 2026 Wrapped."}},

/* 29 */ {t:"SMART resolutions", c:"США", sk:"#reading #writing", tm:"25 мин",
 why:"Новогодние обещания - американская традиция, и большинство бросают их к февралю. Учимся ставить цели так, чтобы они работали.",
  res:[["Mind Tools: How to set SMART goals (видео)", "https://www.mindtools.com/as56y8x/how-to-set-smart-goals-video"], ["Mind Tools: SMART goals (статья)", "https://www.mindtools.com/a4wo118/smart-goals"]],
 vocab:[["resolution","новогоднее обещание"],["specific","конкретный"],["measurable","измеримый"],["achievable","достижимый"],["deadline","срок"],["to give up","бросить, сдаться"]],
 e:{steps:[
   "Посмотрите короткое видео Mind Tools про SMART goals.",
   "Напишите 3 цели на 2027 год: <b>I want to…</b>",
   "Сделайте одну цель конкретной: <b>I want to read 5 books in English by June.</b>",
   "Повесьте цели на видное место."],
   out:"Ваши 3 цели."},
 h:{steps:[
   "Learn what SMART stands for.",
   "Write 3 resolutions, then rewrite each one to make it SMART.",
   "For each, add the first tiny step you'll take in January.",
   "Use <i>I'm going to, I'd like to, I'm determined to, I'm going to stop + -ing</i>."],
   out:"Your 3 SMART resolutions."}},

/* 30 */ {t:"Plan a Hogmanay party", c:"Шотландия", sk:"#reading #writing", tm:"25 мин",
 why:"Hogmanay - шотландский Новый год. Первый гость после полуночи приносит удачу и подарки: уголь, шортбред, соль.",
  res:[["VisitScotland: Hogmanay", "https://www.visitscotland.com/things-to-do/events/christmas-winter-festivals/hogmanay"], ["Edinburgh: традиционный Новый год", "https://edinburgh.org/blog/have-a-traditional-new-year-in-edinburgh"]],
 vocab:[["first-footing","первый гость после полуночи"],["threshold","порог"],["shortbread","песочное печенье"],["to bring good luck","приносить удачу"],["invitation","приглашение"],["guest list","список гостей"]],
 e:{steps:[
   "Прочитайте на VisitScotland, какие традиции есть у Hogmanay: first-footing, fireballs, Auld Lang Syne.",
   "Напишите приглашение на свою новогоднюю вечеринку: <b>Come to my party! Date: … Time: … Bring…</b>",
   "Кто будет вашим first-foot? Что он принесёт?",
   "Составьте список гостей и меню по-английски."],
   out:"Ваше приглашение."},
 h:{steps:[
   "Learn about Hogmanay traditions: first-footing, Auld Lang Syne, fire festivals.",
   "Plan a Scottish-style New Year's Eve: guest list, menu, playlist, who will be your first-foot.",
   "Write a fun invitation message in English.",
   "Bonus: learn the first verse of Auld Lang Syne (it's a Burns poem from 1788, free online)."],
   out:"Your party plan and invitation."}},

/* 31 */ {t:"New Year's Eve countdown", c:"США, Шотландия и весь мир", sk:"#speaking #listening", tm:"сколько захочется", big:true,
 why:"Финал! Нью-Йорк встречает Новый год с шаром на Таймс-сквер (с 1907 года), Шотландия поёт Auld Lang Syne. А вы записываете поздравление по-английски.",
  res:[["Times Square: история шара", "https://www.timessquarenyc.org/nye/nye-history-times-square-ball"], ["VisitScotland: Auld Lang Syne", "https://www.visitscotland.com/blog/culture/auld-lang-syne"]],
 vocab:[["countdown","обратный отсчёт"],["Cheers!","Ваше здоровье!"],["to make a toast","произнести тост"],["Here's to…","За…!"],["Happy New Year!","С Новым годом!"],["Auld Lang Syne","«Старые добрые времена»"]],
 e:{steps:[
   "Прочитайте, как в 1907 году впервые спустили шар на Таймс-сквер, а в полночь посмотрите трансляцию.",
   "Посчитайте вслух от 10 до 1 по-английски.",
   "Скажите тост: <b>Here's to a happy New Year! Cheers!</b>",
   "Запишите короткое видео-поздравление на английском и пришлите мне. С Новым годом!"],
   out:"Ваше видео-поздравление."},
 h:{steps:[
   "Read the history of the Times Square Ball, then watch the countdown live at midnight New York time.",
   "Prepare a New Year toast in English: 4–6 sentences, warm and a bit funny.",
   "Say it at your table tonight, or record it.",
   "Look back at your bucket list from 5 December: what did you tick off? Happy New Year!"],
   out:"Your toast."}}
];

const ORDER = [7,15,2,21,11,18,26,4,23,9,1,28,13,20,6,24,16,30,3,10,22,27,12,5,19,29,14,25,8,17,31];
const STORE = "advent-english-2026-v3";

function mskNow(){ const d = new Date(Date.now() + 3*3600*1000); return {m:d.getUTCMonth(), d:d.getUTCDate()}; }
const preview = location.hash === "#preview";
function isOpen(n){ if (preview) return true; const t = mskNow(); return (t.m === 11 && t.d >= n) || t.m === 0; }
function isToday(n){ const t = mskNow(); return t.m === 11 && t.d === n; }

let state = {opened:[], stars:[], checks:{}};
try { state = Object.assign(state, JSON.parse(localStorage.getItem(STORE) || "{}")); } catch(e) {}
function save(){ try { localStorage.setItem(STORE, JSON.stringify(state)); } catch(e){} }
function addTo(list, n){ if (!state[list].includes(n)) { state[list].push(n); save(); } }
if (preview) document.getElementById("previewNote").hidden = false;

const g = document.getElementById("garland");
for (let i = 0; i < 26; i++) g.appendChild(Object.assign(document.createElement("span"), {className:"bulb"}));

const grid = document.getElementById("grid");
function renderGrid(){
  grid.innerHTML = "";
  ORDER.forEach(n => {
    const d = DAYS[n-1], b = document.createElement("button");
    const open = isOpen(n), opened = open && state.opened.includes(n);
    b.className = "gift" + (d.big ? " big" : "") + (open ? "" : " locked") + (isToday(n) && !opened ? " today" : "") + (opened ? " opened" : "") + (state.stars.includes(n) ? " star" : "");
    b.id = "gift-" + n;
    b.innerHTML = opened
      ? `<span class="tag"><span class="num">${n}</span><span class="lbl">${d.t}<br><span class="ctry">${d.c}</span></span></span>`
      : `<span class="tag"><span class="num">${n}</span>${d.big ? '<span class="bigl">New Year\'s Eve</span>' : ""}</span>`;
    b.setAttribute("aria-label", open ? `День ${n}: ${d.t}` : `День ${n}, откроется ${n} декабря`);
    b.addEventListener("click", () => openCard(n));
    grid.appendChild(b);
  });
  const c = state.opened.length, s = state.stars.length;
  document.getElementById("progText").textContent = `Открыто ${c} из 31 · выполнено ${s}`;
  document.getElementById("progBar").style.width = (s / 31 * 100) + "%";
}

const overlay = document.getElementById("overlay"), card = document.getElementById("card");
let lastId = null;

function openCard(n){
  lastId = "gift-" + n;
  if (!isOpen(n)) {
    card.innerHTML = `<button class="close" id="closeBtn" aria-label="Закрыть">×</button>
      <div class="lockmsg"><div class="big">🎁</div><h2 id="cardTitle">Не подглядывать!</h2>
      <p>Эта коробочка откроется ${n} декабря. А пока загляните в уже открытые.</p></div>`;
  } else {
    const d = DAYS[n-1];
    card.innerHTML = `<button class="close" id="closeBtn" aria-label="Закрыть">×</button>
      <div class="day">День ${n} · ${n} декабря · до Нового года ${31 - n === 0 ? "считанные часы!" : (31 - n) + " дн."}</div>
      <h2 id="cardTitle">Day ${n}: ${d.t}</h2>
      <div class="meta"><span class="m country">${d.c}</span><span class="m">⚒️ ${d.sk}</span><span class="m">⏰ ${d.tm}</span></div>
      <p class="why">${d.why}</p>
      <div class="res"><span class="reslbl">Материалы:</span>${d.res.map(r => `<a href="${r[1]}" target="_blank" rel="noopener">${r[0]} ↗</a>`).join("")}</div>
      <div class="tabs" role="tablist">
        <button class="tab" role="tab" aria-selected="true" data-l="e">A0–A2 · Easy</button>
        <button class="tab" role="tab" aria-selected="false" data-l="h">B1–B2 · Challenge</button>
      </div>
      <div id="task"></div>
      <details class="vocab"><summary>Словарь дня (${d.vocab.length} слов)</summary>
        <ul>${d.vocab.map(v => `<li><b>${v[0]}</b><span>${v[1]}</span></li>`).join("")}</ul></details>
      <p class="tg">Пришлите результат на проверку в <a href="${TG_LINK}" target="_blank" rel="noopener">Telegram @vulpiks_eng</a></p>`;
    card.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => renderLevel(n, t.dataset.l)));
    renderLevel(n, "e");
    addTo("opened", n);
  }
  overlay.classList.add("open");
  card.scrollTop = 0;
  document.getElementById("closeBtn").addEventListener("click", closeCard);
  document.getElementById("closeBtn").focus();
}

function renderLevel(n, l){
  card.querySelectorAll(".tab").forEach(t => t.setAttribute("aria-selected", t.dataset.l === l));
  const L = DAYS[n-1][l], box = document.getElementById("task");
  const key = n + l;
  const checks = state.checks[key] || [];
  box.innerHTML = `<h3 class="follow">${l === "e" ? "Шаги" : "Follow the steps"}</h3>
    <ol class="steps">${L.steps.map((s, i) => `<li><label><input type="checkbox" id="ck-${key}-${i}" ${checks[i] ? "checked" : ""}><span>${s}</span></label></li>`).join("")}</ol>
    <div class="out"><b>${l === "e" ? "Итог дня" : "Your result"}:</b> ${L.out}</div>
    <p class="score" id="score" hidden></p>`;
  const boxes = [...box.querySelectorAll("input[type=checkbox]")];
  const update = (celebrate) => {
    const all = boxes.every(b => b.checked);
    const sc = document.getElementById("score");
    sc.hidden = !all;
    if (all) { sc.className = "score win"; sc.textContent = "День выполнен! Великолепно 🎉"; if (celebrate && !state.stars.includes(n)) { addTo("stars", n); confetti(); } }
  };
  boxes.forEach((b, i) => b.addEventListener("change", () => {
    state.checks[key] = boxes.map(x => x.checked); save(); update(true);
  }));
  update(false);
}

function closeCard(){ overlay.classList.remove("open"); renderGrid(); const el = lastId && document.getElementById(lastId); if (el) el.focus(); }
overlay.addEventListener("click", e => { if (e.target === overlay) closeCard(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && overlay.classList.contains("open")) closeCard(); });
window.addEventListener("hashchange", () => location.reload());

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const sc = document.getElementById("snow"), sx = sc.getContext("2d");
const cc = document.getElementById("confetti"), cx = cc.getContext("2d");
let flakes = [], bits = [];
function size(){ [sc, cc].forEach(c => { c.width = innerWidth; c.height = innerHeight; }); }
size(); addEventListener("resize", size);
for (let i = 0; i < 90; i++) flakes.push({x:Math.random()*innerWidth, y:Math.random()*innerHeight, r:Math.random()*2.4+.6, s:Math.random()*.7+.25, w:Math.random()*Math.PI*2});
function confetti(){
  if (reduce) return;
  const cols = ["#d23447","#f2c14e","#7fd1ae","#8fb7ff","#fff7ea"];
  for (let i = 0; i < 140; i++) bits.push({x:innerWidth/2, y:innerHeight*0.45, vx:(Math.random()-.5)*14, vy:Math.random()*-13-3, c:cols[i%5], r:Math.random()*Math.PI, life:110});
}
function frame(){
  sx.clearRect(0, 0, sc.width, sc.height); sx.fillStyle = "rgba(255,255,255,.75)";
  flakes.forEach(f => { f.y += f.s; f.w += .01; f.x += Math.sin(f.w)*.4; if (f.y > sc.height) { f.y = -5; f.x = Math.random()*sc.width; } sx.beginPath(); sx.arc(f.x, f.y, f.r, 0, 7); sx.fill(); });
  cx.clearRect(0, 0, cc.width, cc.height);
  bits = bits.filter(b => b.life-- > 0);
  bits.forEach(b => { b.vy += .35; b.x += b.vx; b.y += b.vy; b.r += .2; cx.save(); cx.translate(b.x, b.y); cx.rotate(b.r); cx.fillStyle = b.c; cx.fillRect(-4, -2, 8, 4); cx.restore(); });
  requestAnimationFrame(frame);
}
if (!reduce) frame(); else { sx.fillStyle = "rgba(255,255,255,.6)"; flakes.forEach(f => { sx.beginPath(); sx.arc(f.x, f.y, f.r, 0, 7); sx.fill(); }); }
renderGrid();
