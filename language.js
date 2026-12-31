(function(){
const translations={
" A little midnight fairytale · for my favourite people":"Маленькая полуночная сказка · для моих любимых людей",
"A little midnight fairytale · for my favourite people":"Маленькая полуночная сказка · для моих любимых людей",
"Once upon":"Однажды",
"a new year":"в новом году",
"Somewhere between the last page of one story and the first page of another, the sky gets dressed in glitter. Thank you for making my 2026 sweeter. Here's to a new chapter full of tiny miracles, big dreams and memories that sparkle. ♡":"Где-то между последней страницей одной истории и первой страницей другой небо надевает блёстки. Спасибо, что сделали мой 2026 год слаще. За новую главу, полную маленьких чудес, больших мечтаний и сияющих воспоминаний. ♡",
"Days":"Дни","Hours":"Часы","Minutes":"Минуты","Seconds":"Секунды",
"✦ until our next chapter begins ✦":"✦ до начала нашей следующей главы ✦",
"Open your little letter 💌":"Открой своё письмо 💌","Make the sky sparkle 🎆":"Зажги звёзды 🎆","wander a little":"немного побродим",
"A toast beneath the stars":"Тост под звёздами","May the year be sweet 🍓":"Пусть год будет сладким 🍓",
"May the hard days grow gentler, may the brave wishes find their wings, and may we collect so many lovely little moments that our pockets are always full of stardust.":"Пусть трудные дни станут мягче, смелые желания обретут крылья, а наши карманы всегда будут полны звёздной пыли и прекрасных мгновений.",
"Sweet little adventures":"Маленькие сладкие приключения","Unexpected plans, new places, silly stories and laughter that follows us all the way home.":"Неожиданные планы, новые места, смешные истории и смех, который провожает нас до самого дома.",
"A little more magic":"Ещё немного волшебства","Dreams that feel too big, courage to chase them, and lovely surprises tucked into ordinary days.":"Большие мечты, смелость идти за ними и чудесные сюрпризы среди обычных дней.",
"Room to bloom":"Пространство для роста","More kindness to ourselves, more love between us, and permission to grow at our own pace.":"Больше доброты к себе, больше любви между нами и право расти в собственном темпе.",
"Six little worlds · one big thank you":"Шесть маленьких миров · одно большое спасибо","Your own little corner 💗":"Твой собственный уголок 💗",
"I made a tiny corner of this fairytale for each of you. Find your name and open a letter made with love and a pinch of midnight magic.":"Для каждого из вас я создала маленький уголок этой сказки. Найди своё имя и открой письмо, написанное с любовью и щепоткой полуночного волшебства.",
"For Seva":"Для Севы","For Nafeesha":"Для Нафиши","For Diya":"Для Дии","For Aditi":"Для Адити","For Varnavi":"Для Варнави","For Nishika":"Для Нишики",
"A little garden of good things, just for you. ↗":"Маленький сад приятных вещей — только для тебя. ↗","A moonlit note for your next chapter. ↗":"Лунное послание для твоей следующей главы. ↗","A reminder to keep glowing. ↗":"Напоминание продолжать сиять. ↗","Room to bloom into everything ahead. ↗":"Пространство, чтобы расцвести навстречу будущему. ↗","A pocketful of sunshine for 2027. ↗":"Карманчик солнечного света для 2027 года. ↗","A little magic for your next adventure. ↗":"Немного волшебства для твоего следующего приключения. ↗",
"A tiny letter before midnight":"Маленькое письмо перед полуночью","If I could wish you one thing…":"Если бы я могла пожелать тебе только одного…","“I hope this year is gentle with your heart, generous with its surprises, and full of moments that make you feel lucky to be exactly where you are.”":"«Пусть этот год будет бережен к твоему сердцу, щедр на сюрпризы и наполнен моментами, когда ты чувствуешь, как тебе повезло быть именно там, где ты есть».",
"With love, always ♡":"С любовью, всегда ♡","Tuck a wish into the night":"Отправь желание в ночь","What are we wishing for? ✨":"О чём будем мечтать? ✨","Write a little wish for the year ahead. Let it float into the universe like a sugarplum spark in the midnight sky.":"Напиши маленькое желание на новый год. Пусть оно улетит во Вселенную, словно искра в полуночном небе.",
"In 2027, I hope to…":"В 2027 году я хочу…","Send my wish into the stars ✨":"Отправить желание к звёздам ✨","Made with ♥, sugarplum dreams & a little stardust · Welcome, 2027":"Сделано с ♥, мечтами и звёздной пылью · Добро пожаловать, 2027",
"A little surprise is waiting":"Тебя ждёт маленький сюрприз","First, find":"Сначала найди","your name":"своё имя","Every person deserves a little letter of their own. Pick your name and let me take you to your tiny corner of this new year.":"Каждому полагается своё маленькое письмо. Выбери своё имя, и я провожу тебя в твой уголок нового года.",
"Your letter awaits ↗":"Твоё письмо ждёт ↗","← Back to the New Year celebration":"← Назад к празднованию Нового года",
"A little magic for the road ahead":"Немного волшебства на пути вперёд","A note written under the moon":"Послание, написанное под луной","A pocketful of sunshine":"Карманчик солнечного света","A little magic for the road ahead":"Немного волшебства на пути вперёд",
"Make room for wonder.":"Оставь место чудесам.","Your next chapter awaits.":"Твоя следующая глава уже ждёт.","Let the good days find you.":"Пусть хорошие дни найдут тебя.","Make room for wonder.":"Оставь место чудесам.",
"Make a little wish 🌙":"Загадай желание 🌙","Make a little wish 🪄":"Загадай желание 🪄","Make a little wish 🦋":"Загадай желание 🦋","A tiny surprise ✨":"Маленький сюрприз ✨",
"Made with love, just for you · Hello, 2027 ♡":"Сделано с любовью специально для тебя · Привет, 2027 ♡",
"Wait a little, bitch. 😭💗":"Подожди немного, вредина. 😭💗","Your letter unlocks at midnight. No peeking before the magic hour!":"Твоё письмо откроется в полночь. Никаких подсматриваний до волшебного часа!",
"Owner password":"Пароль хозяйки","Let me in 🐾":"Впусти меня 🐾","A little patience, menace.":"Немного терпения, вредина.",
"HAHAHAHA, WAIT!":"АХАХАХА, ПОДОЖДИ!","Hold on, little troublemaker":"Погоди, маленькая проказница","Sorryyy, did you really think I'd let you in that easily? Where is the fun in that? 🤭":"Ну уж нет, ты правда думала, что я так просто тебя впущу? Где же веселье? 🤭",
"I've written you a whole New Year letter and you're already acting entitled? EXCUSE ME. 😭 First, prove you're actually one of my favourite little nuisances.":"Я написала тебе целое новогоднее письмо, а ты уже ведёшь себя так, будто всё тебе должны? ПРОСТИ ЧТО? 😭 Для начала докажи, что ты действительно одна из моих любимых заноз.",
"Tell me: what do I have you saved as on my phone… or what do I usually call you? And no, asking me for hints is cheating. 😌":"Скажи: как ты записана у меня в телефоне… или как я обычно тебя называю? И нет, просить подсказку — это жульничество. 😌",
"Come on, you know this… 👀":"Ну же, ты это знаешь… 👀","Unlock my letter, you menace 💌":"Открой моё письмо, вредина 💌","I don't need your silly letter anyway 🙄":"Мне и не нужно твоё глупое письмо 🙄",
"Your reminder: you are allowed to have a beautiful year. 💫":"Напоминание: ты заслуживаешь прекрасного года. 💫",
"A wish has been sent into the universe. May it find you at the perfect time. ✨":"Желание отправлено во Вселенную. Пусть оно найдёт тебя в самый подходящий момент. ✨"
};
const attrMap={"aria-label":"aria-label","placeholder":"placeholder","title":"title"};
function apply(lang){
 document.documentElement.lang=lang;
 if(lang!=="ru")return;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 for(const n of nodes){const key=n.nodeValue.trim();if(translations[key])n.nodeValue=n.nodeValue.replace(key,translations[key]);}
 document.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el=>{for(const a of Object.keys(attrMap)){const v=el.getAttribute(a);if(v&&translations[v])el.setAttribute(a,translations[v]);}});
 document.querySelectorAll("input,textarea").forEach(el=>{if(el.placeholder==="In 2027, I hope to…")el.placeholder="В 2027 году я хочу…";});
 if(location.pathname.endsWith("index.html")||location.pathname.endsWith("/newyear2027/")){document.title="Полуночная сказка · 2027 ✨";}
}

const pageRu={
'“I hope 2027 feels like a deep breath after a long day: peaceful, full of possibility, and completely yours.”':'«Пусть 2027 год станет глубоким вдохом после долгого дня: спокойным, полным возможностей и полностью твоим».',
'May you trust your timing, find beauty in unexpected places, and never feel you have to make yourself smaller to belong.':'Пусть ты доверяешь своему времени, находишь красоту в неожиданных местах и никогда не чувствуешь, что должна становиться меньше, чтобы тебя приняли.',
'quiet confidence · new places · moonlit memories':'тихая уверенность · новые места · лунные воспоминания',
'“I hope you keep finding reasons to laugh loudly, dream wildly, and let the brightest parts of you take up space.”':'«Пусть у тебя всегда будут причины громко смеяться, смело мечтать и позволять самым ярким сторонам себя занимать своё место».',
'May this year bring you golden opportunities, people who celebrate you, and moments that make your whole face light up.':'Пусть этот год принесёт тебе золотые возможности, людей, которые радуются твоим успехам, и моменты, от которых твоё лицо сияет.',
'golden moments · loud laughter · big sparkle':'золотые мгновения · громкий смех · яркое сияние',
'A little scrapbook of us… 💌':'Маленький альбом наших воспоминаний… 💌',
'Helloooo babuuu… 🥹💗 My fav girl from the whole college, haan! 🦋 Thodi ladai karta hoon aapke saath, but pyaar bhi sabse zyada aap hi ko karta hoon. 😭💕':'Привееет, бабууу… 🥹💗 Моя самая любимая девочка во всём колледже! 🦋 Мы иногда ссоримся, но именно тебя я люблю больше всех. 😭💕',
'Bahut lade hum iss saal, but shayad woh bhi important tha to realise how much you mean to me. I think sometimes life puts friendships to the test, and we survived this year of fucking never-ending exams and one whole semester. Hehe. 🤡📚':'В этом году мы много ссорились, но, наверное, это тоже помогло понять, как много ты для меня значишь. Иногда жизнь проверяет дружбу на прочность, и мы пережили этот год бесконечных экзаменов и целый семестр. Хехе. 🤡📚',
'Ummm… I really love our endless night-walking talks, and I love you, obviously. 🥹 I even love gossiping with you about my never-ending hell of roommates. 😂':'Ммм… Я очень люблю наши бесконечные ночные прогулки и разговоры, и, конечно, люблю тебя. 🥹 Даже наши сплетни о моём бесконечном кошмаре с соседками по комнате. 😂',
'So, Happy New Year, sweetheart! I hope our long-night sessions, us taking care of each other, and you being my canvas for makeup practice never end. 💄😭💗':'С Новым годом, милая! Пусть наши долгие ночные посиделки, забота друг о друге и твоя роль моей модели для макияжа никогда не заканчиваются. 💄😭💗',
'Thank you for being my favourite person in this new place. You made this unfamiliar place feel a little more like home, and I hope you know how much that means to me. 🫂':'Спасибо, что стала моим любимым человеком в этом новом месте. Благодаря тебе незнакомое место стало немного больше похоже на дом. Надеюсь, ты знаешь, как много это для меня значит. 🫂',
'I hope this year brings you all the happiness, health, and wealth in the world. May you laugh a little louder, worry a little less, and get everything your heart is wishing for.':'Желаю, чтобы этот год принёс тебе всё счастье, здоровье и богатство мира. Смейся громче, переживай меньше и получи всё, о чём мечтает твоё сердце.',
'Happy New Year, my love.':'С Новым годом, моя любимая.',
'I love youuu! 💗✨':'Я тебяяя люблю! 💗✨',
'“I hope you say yes to the adventures that make your heart race and no to anything that asks you to forget your worth.”':'«Говори „да“ приключениям, от которых сердце бьётся быстрее, и „нет“ всему, что заставляет забыть о собственной ценности».',
'May this year surprise you in the loveliest ways, open doors you never expected, and give you stories you\'ll tell for years.':'Пусть этот год удивляет тебя самым прекрасным образом, открывает неожиданные двери и дарит истории, которые ты будешь рассказывать ещё много лет.',
'wild ideas · unexpected doors · wonder everywhere':'смелые идеи · неожиданные двери · чудеса повсюду',
'A little constellation of memories ✨':'Маленькое созвездие воспоминаний ✨',
'Twelve little moments, floating just for you. Tap one to see it closer.':'Двенадцать маленьких мгновений — только для тебя. Нажми на любое, чтобы рассмотреть поближе.',
'✧ memory no. 01 ✧':'✧ воспоминание № 01 ✧','✧ memory no. 02 ✧':'✧ воспоминание № 02 ✧','✧ memory no. 03 ✧':'✧ воспоминание № 03 ✧','✧ memory no. 04 ✧':'✧ воспоминание № 04 ✧','✧ memory no. 05 ✧':'✧ воспоминание № 05 ✧','✧ memory no. 06 ✧':'✧ воспоминание № 06 ✧','✧ memory no. 07 ✧':'✧ воспоминание № 07 ✧','✧ memory no. 08 ✧':'✧ воспоминание № 08 ✧','✧ memory no. 09 ✧':'✧ воспоминание № 09 ✧','✧ memory no. 10 ✧':'✧ воспоминание № 10 ✧','✧ memory no. 11 ✧':'✧ воспоминание № 11 ✧','✧ memory no. 12 ✧':'✧ воспоминание № 12 ✧',
'Make room for wonder.':'Оставь место чудесам.',
'Your next chapter awaits.':'Твоя следующая глава уже ждёт.',
'Never dim your light.':'Никогда не гаси свой свет.'
};
function applyPageRu(){
 if(location.pathname.endsWith('/friends/seva.html')&&typeof window.setLanguage==='function'){window.setLanguage('ru');window.sevaLanguage='ru';return;}
 const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const ns=[];while(walk.nextNode())ns.push(walk.currentNode);
 for(const n of ns){const k=n.nodeValue.trim();if(pageRu[k])n.nodeValue=n.nodeValue.replace(k,pageRu[k]);}
 document.querySelectorAll('.photo span,.memory span').forEach(el=>{if(pageRu[el.textContent.trim()])el.textContent=pageRu[el.textContent.trim()];});
 if(location.pathname.endsWith('/friends/aditi.html'))document.title='Адити, твоё письмо на 2027 год 💗';
 if(location.pathname.endsWith('/friends/nishika.html'))document.title='Нишика, твоё письмо на 2027 год 🪄';
}

const lang=localStorage.getItem("newyear2027-language")||"en";apply(lang);if(lang==='ru')applyPageRu();
window.addEventListener("DOMContentLoaded",()=>{const selected=localStorage.getItem("newyear2027-language")||"en";apply(selected);if(selected==="ru")applyPageRu();});
})();