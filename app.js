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

/* 3 */ {t:"Read about American Christmas", c:"США", sk:"#reading #listening", tm:"20 мин",
 why:"Как празднуют Рождество в США: ёлка, чулки над камином, огни на домах и Санта, который приходит через трубу. Читаем и слушаем статью VOA Learning English – там медленная речь для тех, кто учит язык.",
  res:[["VOA Learning English: Christmas in the USA (текст + аудио)", "https://learningenglish.voanews.com/a/christmas-usa/2571170.html"], ["23 Christmas traditions in English (FluentU)", "https://www.fluentu.com/english/blog/english-christmas-traditions/"]],
 vocab:[["stocking", "рождественский носок"], ["ornament", "ёлочная игрушка"], ["wreath", "венок"], ["mistletoe", "омела"], ["eggnog", "эгног, яичный пунш"], ["to decorate", "украшать"]],
 e:{steps:[
   "Откройте статью VOA (первая ссылка) и включите аудио: там читают медленно.",
   "Найдите в тексте 4 слова из словаря дня.",
   "Выпишите 3 традиции, которые понравились: <b>In the USA, people…</b>",
   "Какая традиция похожа на наш Новый год? Напишите одно предложение."],
   out:"3 традиции и одно сравнение."},
 h:{steps:[
   "Listen to the VOA story first without reading, then read along.",
   "Read the list of 23 traditions (second link) and pick 3 you didn't know.",
   "Explain the strangest one in your own words, as if to a friend.",
   "Compare American Christmas with Russian New Year: 3 similarities and 3 differences."],
   out:"Your explanation of the strangest tradition."}},

/* 4 */ {t:"Christmas cookie swap", c:"США", sk:"#vocabulary #speaking", tm:"20 мин",
 why:"Cookie exchange, или cookie swap, – американская вечеринка: каждый приносит много печенья одного вида и уходит домой с ассорти. К тарелке часто прикладывают карточку с рецептом.",
  res:[["Hallmark: Christmas cookie exchange ideas", "https://ideas.hallmark.com/articles/christmas-ideas/christmas-cookie-exchange/"], ["Betty Crocker: how to host a cookie exchange", "https://www.bettycrocker.com/menus-holidays-parties/mhplibrary/holidays/christmas-cookie-exchange"]],
 vocab:[["cookie swap", "обмен печеньем"], ["a dozen", "дюжина"], ["recipe card", "карточка с рецептом"], ["homemade", "домашний"], ["to bake", "печь"], ["Help yourself!", "Угощайтесь!"]],
 e:{steps:[
   "Прочитайте советы Hallmark по ссылке.",
   "Выберите печенье, которое умеете печь (или купите любимое).",
   "Напишите карточку рецепта по-английски: название и 3–5 ингредиентов: <b>You need: flour, butter, sugar…</b>",
   "Угостите кого-нибудь и скажите: <b>I made these for you. Help yourself!</b>"],
   out:"Фото печенья и карточки с рецептом."},
 h:{steps:[
   "Read the Betty Crocker guide and list the 'rules' of a cookie exchange.",
   "Write an invitation to your own cookie swap: date, time, what to bring.",
   "Write a recipe card for one cookie: ingredients and 4 steps with imperatives – mix, roll, bake, cool.",
   "Record a 30-second 'host speech' welcoming your guests."],
   out:"Your invitation and recipe card."}},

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

/* 7 */ {t:"Bake gingerbread", c:"США", sk:"#reading #cooking", tm:"60 мин",
 why:"Готовим по рецепту на английском: пряничные человечки и пряничные домики – символ Рождества в США. В американских рецептах всё в чашках, поэтому вторая ссылка – таблица перевода в граммы.",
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

/* 8 */ {t:"Podcast time", c:"США", sk:"#listening", tm:"25 мин",
 why:"Подкаст Speak English Now: американский учитель рассказывает о необычных рождественских традициях в разных штатах. У выпуска есть полная расшифровка.",
  res:[["Speak English Now #366: Christmas Traditions in the USA", "https://speakenglishpodcast.com/366-christmas-traditions-in-the-usa-2025/"], ["VOA: Christmas – the most wonderful day of the year?", "https://learningenglish.voanews.com/a/christmas-traditions-and-music/1814060.html"]],
 vocab:[["tradition", "традиция"], ["to celebrate", "праздновать"], ["unusual", "необычный"], ["state", "штат"], ["parade", "парад"], ["all over the country", "по всей стране"]],
 e:{steps:[
   "Откройте выпуск по ссылке и послушайте первые 5 минут.",
   "Запишите 5 слов, которые узнали на слух.",
   "Откройте расшифровку и проверьте себя.",
   "Какая традиция удивила больше всего? <b>The most surprising tradition is…</b>"],
   out:"5 слов и самая удивительная традиция."},
 h:{steps:[
   "Listen to episode #366 without the transcript and note 3 traditions.",
   "Listen again with the transcript and check.",
   "Choose one state from the episode and describe its tradition in 5 sentences.",
   "Bonus: listen to the VOA programme about Christmas music."],
   out:"Your 5-sentence description."}},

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

/* 10 */ {t:"Nutcracker night", c:"США", sk:"#reading #listening", tm:"20 мин",
 why:"«Щелкунчик» в США – главная рождественская традиция в театре. New York City Ballet показывает версию Баланчина каждый декабрь с 1954 года, и многие семьи ходят на неё каждый год.",
  res:[["New York City Ballet: George Balanchine's The Nutcracker", "https://www.nycballet.com/discover/ballet-repertory/george-balanchines-the-nutcracker"], ["National Geographic: how The Nutcracker saved American ballet", "https://www.nationalgeographic.com/history/article/the-nutcracker-ballet-christmas-story"]],
 vocab:[["ballet", "балет"], ["stage", "сцена"], ["costume", "костюм"], ["performance", "спектакль"], ["the Sugar Plum Fairy", "Фея Драже"], ["audience", "зрители"]],
 e:{steps:[
   "Откройте страницу New York City Ballet и найдите 2 факта о спектакле.",
   "Включите «Танец Феи Драже» Чайковского в любом музыкальном приложении.",
   "Опишите балет 3 предложениями: <b>The Nutcracker is a ballet. It is about…</b>",
   "Расскажите кому-нибудь: <b>In America, many families go to The Nutcracker every December.</b>"],
   out:"3 предложения о балете."},
 h:{steps:[
   "Read the National Geographic article: why was The Nutcracker not a hit at first?",
   "Find out how it became an American tradition.",
   "Write a short review of any Nutcracker you've seen (or imagine one): costumes, music, your favourite scene.",
   "Record it as a 1-minute voice message."],
   out:"Your review."}},

/* 11 */ {t:"A cozy night in", c:"США", sk:"#listening #wellness", tm:"сколько захочется",
 why:"Cozy night in – так американцы называют вечер дома: плед, какао и рождественская серия любимого ситкома. Такая серия есть почти у каждого сериала – от «Друзей» до «Офиса».",
  res:[["15 best Christmas sitcom episodes (TVLine)", "https://tvline.com/2050353/best-christmas-sitcom-episodes/"]],
 vocab:[["blanket","плед"],["a cozy night in","уютный вечер дома"],["to binge-watch","смотреть запоем"],["comfort show","сериал для души"],["Christmas special","рождественский выпуск"],["to unwind","расслабиться"]],
 e:{steps:[
   "Устройте себе отдых: плед, чай, вкусности.",
   "Посмотрите одну рождественскую серию любимого сериала на английском с субтитрами.",
   "Запишите 3 фразы, которые поняли.",
   "Ничего больше не делайте. Вы заслужили!"],
   out:"Какую серию смотрели и 3 фразы."},
 h:{steps:[
   "Take a proper cozy night in: no to-do lists.",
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

/* 15 */ {t:"Twelve Days remix", c:"Англия и США", sk:"#listening #writing #speaking", tm:"25 мин",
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

/* 16 */ {t:"Design a Christmas menu", c:"США", sk:"#reading #writing", tm:"25 мин",
 why:"Американский праздничный стол: индейка или запечённая ветчина, пюре, клюквенный соус и пироги. Вы – шеф-повар и составляете меню своего ресторана.",
  res:[["Christmas dinner по странам (Wikipedia)", "https://en.wikipedia.org/wiki/Christmas_dinner"]],
 vocab:[["roast","запечённый"],["glazed","глазированный"],["stuffing","начинка"],["gravy","мясной соус"],["side dish","гарнир"],["starter / main / dessert","закуска / основное / десерт"]],
 e:{steps:[
   "Прочитайте в Wikipedia, что едят на Рождество в США.",
   "Составьте своё меню: <b>Starter, Main, Dessert, Drink</b>.",
   "К каждому блюду добавьте одно прилагательное: <b>roast chicken, sweet cake…</b>",
   "Оформите меню красиво (можно от руки)."],
   out:"Фото вашего меню."},
 h:{steps:[
   "Compare an American Christmas dinner with your family's New Year table: what's the same, what's different?",
   "Design a fusion menu: American + Russian dishes.",
   "Write restaurant-style descriptions, like <i>slow-roasted turkey with a honey glaze</i>.",
   "Add prices and a name for your restaurant."],
   out:"Your restaurant menu."}},

/* 17 */ {t:"Secret Santa game", c:"США", sk:"#speaking", tm:"30 мин",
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

/* 18 */ {t:"Ugly Sweater Day", c:"США", sk:"#vocabulary #speaking", tm:"15 мин",
 why:"Сегодня в США National Ugly Christmas Sweater Day – его отмечают в третью пятницу декабря. Задача дня: надеть самый нелепый праздничный свитер, какой найдётся.",
  res:[["National Day Calendar: Ugly Christmas Sweater Day", "https://www.nationaldaycalendar.com/national-day/national-ugly-christmas-sweater-day-third-friday-in-december"], ["Dictionary.com: откуда взялась традиция", "https://www.dictionary.com/e/pop-culture/national-ugly-christmas-sweater-day/"]],
 vocab:[["sweater", "свитер"], ["tacky", "безвкусный, кричащий"], ["knitted", "вязаный"], ["reindeer", "олень"], ["pom-pom", "помпон"], ["over-the-top", "чересчур"]],
 e:{steps:[
   "Наденьте самый смешной свитер или любую праздничную вещь.",
   "Сделайте селфи.",
   "Опишите образ в 3 предложениях: <b>I am wearing a red sweater. It has a reindeer on it. It is…</b>",
   "Запишите это описание голосом."],
   out:"Селфи и голосовое с описанием образа."},
 h:{steps:[
   "Read the Dictionary.com article: where did the tradition come from?",
   "Wear your most festive outfit and take a photo.",
   "Write an 'ugly sweater contest' announcement with 3 categories (tackiest, most creative, most 'you').",
   "Record a 1-minute 'fashion review' of your outfit using tacky, over-the-top, knitted."],
   out:"Your contest announcement and review."}},

/* 19 */ {t:"The Gift of the Magi", c:"США", sk:"#reading #reflection", tm:"30 мин",
 why:"Рассказ О. Генри 1905 года: молодая пара из Нью-Йорка, доллар восемьдесят семь центов и два подарка. Чем всё закончится – лучше прочитать самим. Один из самых известных американских рождественских рассказов.",
  res:[["Текст рассказа бесплатно (Project Gutenberg)", "https://www.gutenberg.org/ebooks/7256"], ["Аудиокнига (Project Gutenberg)", "https://www.gutenberg.org/ebooks/22440"]],
 vocab:[["to save money", "копить деньги"], ["gift", "подарок"], ["watch chain", "цепочка для часов"], ["combs", "гребни"], ["to sacrifice", "жертвовать"], ["the Magi", "волхвы"]],
 e:{steps:[
   "Прочитайте первый абзац рассказа по ссылке (можно с переводчиком).",
   "Найдите, сколько денег было у Деллы: <b>She had one dollar and…</b>",
   "Послушайте начало аудиокниги (вторая ссылка).",
   "Как вы думаете, что она купит Джиму? Напишите одно предложение."],
   out:"Ваша догадка: что она купит?"},
 h:{steps:[
   "Read the whole story – it takes about 15 minutes.",
   "Retell the plot in 5 sentences without spoiling the ending.",
   "Explain the irony of the ending in your own words.",
   "What would you give up something for? Write 4–5 sentences."],
   out:"Your explanation of the ending."}},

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

/* 21 */ {t:"Rockefeller Center tree", c:"США", sk:"#reading #speaking", tm:"20 мин",
 why:"Ёлка у Рокфеллер-центра – символ Рождества в Нью-Йорке. Первую поставили строители в 1931 году, а каток рядом открылся в Рождество 1936-го. Сегодня самая длинная ночь в году – самое время для огней.",
  res:[["Rockefeller Center: история ёлки", "https://www.rockefellercenter.com/holidays/rockefeller-center-christmas-tree/"], ["The Rink at Rockefeller Center", "https://www.rockefellercenter.com/tickets/the-rink-at-rockefeller-center/"]],
 vocab:[["tree lighting", "зажжение ёлки"], ["ice rink", "каток"], ["to skate", "кататься на коньках"], ["a star on top", "звезда на макушке"], ["crowd", "толпа"], ["spectacular", "потрясающий"]],
 e:{steps:[
   "Откройте страницу Rockefeller Center и посмотрите фото ёлки разных лет.",
   "Найдите, в каком году поставили первую ёлку: <b>The first tree was in…</b>",
   "Опишите любую ёлку в вашем городе 3 предложениями: <b>It is tall. It has…</b>",
   "Если рядом есть каток – сходите! Если нет, включите гирлянду дома."],
   out:"3 предложения о ёлке в вашем городе."},
 h:{steps:[
   "Read the history of the tree: who put up the first one and why?",
   "Read about The Rink: when did it open?",
   "Write a short guide to a winter place in your city: where, when, why go.",
   "Record it as a 1-minute tour."],
   out:"Your mini-guide."}},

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

/* 23 */ {t:"Movie night", c:"США", sk:"#listening #writing", tm:"2 часа",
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

/* 25 */ {t:"Christmas morning", c:"США", sk:"#speaking #writing", tm:"20 мин",
 why:"Утро 25 декабря в Америке: подарки под ёлкой, чулки с мелочами и семья в одинаковых пижамах. Такие пижамы продавали в каталогах ещё в 1950-х, а настоящим хитом их сделали соцсети.",
  res:[["История рождественских пижам (NBC)", "https://www.nbcchicago.com/holidays/christmas-pajamas-history-beloved-family-tradition/3853454/"]],
 vocab:[["stocking stuffer", "маленький подарок в носок"], ["to unwrap", "разворачивать"], ["matching pajamas", "одинаковые пижамы"], ["under the tree", "под ёлкой"], ["to open presents", "открывать подарки"], ["Merry Christmas!", "Счастливого Рождества!"]],
 e:{steps:[
   "Прочитайте начало статьи про рождественские пижамы.",
   "Опишите своё праздничное утро 3 предложениями: <b>In the morning, we…</b>",
   "Скажите сегодня всем, кого видите: <b>Merry Christmas!</b>",
   "Сфотографируйте праздничный завтрак или ёлку."],
   out:"3 предложения про ваше утро."},
 h:{steps:[
   "Read the article: when did matching pajamas start and what made them go viral?",
   "Write about your ideal holiday morning in 6–8 sentences.",
   "List 5 good stocking stuffers under $10 and say why.",
   "Record a voice message wishing your friends a Merry Christmas."],
   out:"Your ideal holiday morning."}},

/* 26 */ {t:"Return and exchange", c:"США", sk:"#speaking #roleplay", tm:"20 мин",
 why:"26 декабря в Америке начинается сезон возвратов: люди несут в магазины неподошедшие подарки. Учимся вежливо вернуть или обменять вещь по-английски.",
  res:[["CBS: returning a Christmas gift", "https://www.cbsnews.com/boston/news/returning-christmas-holiday-gift-fees-deadlines"], ["Tom's Guide: how to return unwanted gifts", "https://www.tomsguide.com/how-to/how-to-return-unwanted-gifts"]],
 vocab:[["receipt", "чек"], ["gift receipt", "подарочный чек"], ["to return", "вернуть"], ["to exchange", "обменять"], ["refund", "возврат денег"], ["store credit", "баланс в магазине"]],
 e:{steps:[
   "Выучите 3 фразы: <b>I'd like to return this. / Can I exchange it? / Here's the receipt.</b>",
   "Представьте, что подарок не подошёл по размеру. Напишите диалог с продавцом из 4 реплик.",
   "Прочитайте диалог вслух.",
   "Пришлите голосовое в комментарии."],
   out:"Голосовое с диалогом."},
 h:{steps:[
   "Read the Tom's Guide article and list 4 tips for returning gifts.",
   "Write a dialogue at a customer service desk: you have no receipt.",
   "Role-play it with a friend or record both parts yourself.",
   "Bonus: how do you politely say no when they offer store credit?"],
   out:"Your dialogue."}},

/* 27 */ {t:"Thank-you notes", c:"США", sk:"#writing", tm:"20 мин",
 why:"Американских детей с детства учат писать thank-you notes за подарки сразу после праздников. Хорошая традиция!",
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

/* 30 */ {t:"Lucky New Year food", c:"США", sk:"#reading #cooking", tm:"25 мин",
 why:"На юге США 1 января едят hoppin' John – рис с чёрноглазым горошком – и листовую капусту. Считается, что горошек – это монетки, зелень – купюры, а кукурузный хлеб – золото.",
  res:[["Food Network: why we eat black-eyed peas on New Year's Day", "https://www.foodnetwork.com/fn-dish/holidays/why-do-you-eat-black-eyed-peas-collard-greens-new-years"], ["HISTORY: Hoppin' John", "https://www.history.com/articles/hoppin-john-a-new-years-tradition"]],
 vocab:[["black-eyed peas", "чёрноглазый горошек"], ["collard greens", "листовая капуста"], ["cornbread", "кукурузный хлеб"], ["good luck", "удача"], ["coins", "монетки"], ["dish", "блюдо"]],
 e:{steps:[
   "Прочитайте начало статьи Food Network: что означает каждое блюдо?",
   "Напишите 3 предложения: <b>Black-eyed peas mean…</b>",
   "Какое блюдо «на удачу» есть у вас на Новый год? Одно предложение.",
   "Бонус: приготовьте что-нибудь «на удачу» и сфотографируйте."],
   out:"3 предложения и ваше блюдо на удачу."},
 h:{steps:[
   "Read the HISTORY article: where does hoppin' John come from?",
   "Compare Southern US lucky foods with your family's New Year table.",
   "Write a 'menu for luck' for 2027: 4 dishes and what each one means.",
   "Record a 1-minute explanation."],
   out:"Your menu for luck."}},

/* 31 */ {t:"New Year's Eve countdown", c:"США", sk:"#speaking #listening", tm:"сколько захочется", big:true,
 why:"Финал! Нью-Йорк встречает Новый год с шаром на Таймс-сквер (с 1907 года), а в полночь по всей Америке поют Auld Lang Syne. А вы записываете поздравление по-английски.",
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
