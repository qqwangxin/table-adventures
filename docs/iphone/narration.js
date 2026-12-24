'use strict';
// The visual prompt stays short. Each spoken turn is built once and given to the
// device as one utterance, including the name, actual foods and optional English.
window.BreakfastNarration=(()=>{
 const W=Words;
 function chinese(scene,p,a,short){
   const name=p.nickname,skill=Words.storyName(Library.view(Library.upcoming(p),p.age),'zh-CN');
   const next=p.careDates.includes(Growth.today())?'今天的新本领已经在故事书里啦。':'今天饭后，跟我击个掌。我们一起学'+skill+'，好不好？';
   switch(scene){
    case 'meet':return '你好呀，'+name+'！我是'+W.guide(p,'zh-CN')+'。我想陪你一起吃饭，一起学本领。';
    case 'rules':return short+(p.days?'下次我想学'+skill+'。':'第一站是雪山。我还不会转弯呢，你愿意陪我去试一试吗？');
    case 'washLine':return short+'把手心、手背、指缝都洗干净，我们就可以坐下来一起吃饭了。';
    case 'together':case 'empty':return name+'，'+short+'吃不同的食物，晚上睡个好觉，身体就会慢慢长大。'+next;
    case 'food':case 'try':case 'picked':return short+'我会慢慢嚼，听听肚子在说什么。';
    case 'refuse':case 'respect':case 'stop':return short+'今天只看看也可以。肚子饱了，就可以停下来。';
    case 'grown':return short+'这次冒险已经放进我们的故事书里啦。下一次，我还想学'+skill+'！';
    case 'dayline':case 'hello':return short+'我给你留了个位子。今天我们一起好好吃饭，慢慢长大。';
    case 'menu':return short+'我想跟你吃一样的饭。你能指给我看吗？';
    default:return short;
   }
 }
 const passages={
  'en-US':[
   "I'm right here to share breakfast with you.",
   "Eating different foods and getting a good night's sleep help you grow taller and stronger, little by little.",
   "We can learn to swim with a grown-up, try skiing in the snow and take turns on the swings with our friends.",
   "I'm here with you. Listen to your tummy. You can stop whenever you feel full.",
   "Did you see that? Let's try it together, nice and slowly. Then we can show a friend!"
  ],
  'es-MX':[
   'Hoy me siento a tu lado para desayunar contigo.',
   'Comer de todo un poco y dormir bien te ayuda a crecer y a tener más fuerza cada día.',
   'Podemos aprender a nadar con un adulto, esquiar en la nieve y turnarnos en los columpios con nuestros amigos.',
   'Aquí estoy contigo. Escucha a tu pancita. Cuando ya no tengas hambre, puedes parar.',
   '¿Viste eso? Vamos a intentarlo juntos, despacito. ¡Luego se lo enseñamos a nuestros amigos!'
  ],
  'fr-FR':[
   'Ce matin, je viens prendre le petit déjeuner avec toi.',
   'Manger un peu de tout et bien dormir, ça aide ton corps à grandir et à prendre des forces.',
   'On pourra apprendre à nager avec un adulte, skier dans la neige et faire de la balançoire à tour de rôle avec les copains.',
   'Je reste près de toi. Écoute ton petit ventre. Tu peux arrêter quand tu n’as plus faim.',
   'Tu as vu ? On essaie ensemble, tout doucement. Après, on pourra le montrer aux copains !'
  ],
  'de-DE':[
   'Heute sitze ich beim Frühstück neben dir.',
   'Wenn du viele verschiedene Sachen isst und gut schläfst, wirst du nach und nach größer und stärker.',
   'Wir können mit einem Erwachsenen schwimmen lernen, im Schnee Ski fahren und uns mit unseren Freunden beim Schaukeln abwechseln.',
   'Ich bleibe bei dir. Hör auf deinen Bauch. Wenn du satt bist, kannst du aufhören.',
   'Hast du das gesehen? Wir probieren es zusammen, ganz langsam. Dann zeigen wir es unseren Freunden!'
  ],
  'pt-BR':[
   'Hoje vou sentar ao seu lado para tomar café da manhã.',
   'Comer alimentos variados e dormir bem ajuda você a crescer e a ganhar força aos pouquinhos.',
   'A gente pode aprender a nadar com um adulto, esquiar na neve e se revezar no balanço com os amigos.',
   'Estou aqui com você. Escute sua barriguinha. Quando a fome passar, pode parar de comer.',
   'Você viu? Vamos tentar juntos, bem devagar. Depois a gente mostra aos amigos!'
  ],
  'ja-JP':[
   '今日はとなりに座って、一緒に朝ごはんを食べようね。',
   'いろんなものを食べて、ぐっすり眠ると、少しずつ背が伸びて、力もつくよ。',
   '大人と一緒に泳ぐ練習をしたり、雪の上でスキーをしたり、お友だちと順番にブランコに乗ったりしようね。',
   'そばにいるよ。おなかの声を聞いてみてね。いっぱいになったら、ごちそうさまでいいよ。',
   '見えたかな？一緒にゆっくりやってみよう。あとでお友だちにも見せようね。'
  ],
  'ko-KR':[
   '오늘은 내가 옆에 앉아서 아침을 같이 먹을게.',
   '여러 가지 음식을 골고루 먹고 푹 자면 키도 조금씩 크고 힘도 생겨.',
   '어른과 함께 수영도 배우고, 눈 위에서 스키도 타고, 친구들과 번갈아 그네도 타자.',
   '내가 옆에 있을게. 배가 뭐라고 하는지 들어 볼까? 배가 부르면 그만 먹어도 돼.',
   '방금 봤어? 우리 함께 천천히 해 보자. 다음엔 친구들에게도 보여 주자!'
  ],
  'hi-IN':[
   'आज हम पास बैठकर साथ में नाश्ता करेंगे।',
   'तरह-तरह का खाना खाने और अच्छी नींद लेने से धीरे-धीरे कद बढ़ता है और ताकत मिलती है।',
   'हम किसी बड़े के साथ तैरना सीखेंगे, बर्फ़ पर स्की करेंगे और दोस्तों के साथ बारी-बारी से झूला झूलेंगे।',
   'मैं तुम्हारे पास हूँ। अपने पेट की बात सुनो। पेट भर जाए तो रुक सकते हो।',
   'देखा तुमने? चलो, मिलकर धीरे-धीरे कोशिश करें। फिर अपने दोस्तों को भी दिखाएँगे!'
  ],
  ar:[
   'اليوم نجلس معًا ونتناول الفطور.',
   'الطعام المتنوّع والنوم الجيّد يساعدان جسمك على النموّ، فيزداد طولك وقوّتك شيئًا فشيئًا.',
   'يمكننا أن نتعلّم السباحة مع شخص كبير، ونتزلّج على الثلج، ونتناوب على الأرجوحة مع أصدقائنا.',
   'أنا هنا معك. ماذا يقول بطنك الصغير؟ عندما تشعر بالشبع يمكنك التوقّف.',
   'هل رأيت ذلك؟ لنجرّب معًا بهدوء، ثم نري أصدقاءنا ما تعلّمناه!'
  ]
 };
 function compose(scene,p,locale,a={},short=''){
   if(!scene)return short;
   if(scene==='story'&&!a.story?.id.startsWith('breakfast.'))return short;
   if(scene==='story')return RewardStories.lines(a.story,locale,p).join(['zh-CN','ja-JP'].includes(locale)?'':' ');
   const adapt=s=>window.MealTime?.adapt(s,locale)??s;
   if(locale==='zh-CN'){
     if(typeof scene!=='string')return short;
     const spoken=chinese(scene,p,a,short);
     // Keep custom text out of template substitution.
     const adaptExcept=(text,[first,...rest])=>first?text.split(first).map(t=>adaptExcept(t,rest)).join(first):adapt(text);
     return adaptExcept(spoken,[p.line,p.decline,p.nickname].filter(Boolean));
   }
   const [near,grow,play,listen,share]=(passages[locale]||passages['en-US']).map(adapt);
   const plan=p.careDates.includes(Growth.today())?'':W.phrase('previewCare',p,locale);
   const join=(...s)=>s.filter(Boolean).join(locale==='ja-JP'?'':' ');
   const name=p.nickname+(locale==='ar'?'،':locale==='ja-JP'?'、':',');
   switch(scene){
    case 'empty':case 'together':return join(name,near,scene==='together'?short:'',grow,play,plan);
    case 'hello':case 'dayline':case 'meet':return join(short,near,grow,play);
    case 'rules':case 'wish':case 'table':case 'garden':return short;
    case 'menu':case 'washLine':return join(short,near,plan);
    case 'food':return join(short,grow,play);
    case 'respect':case 'myPlateEmpty':case 'refuse':case 'stop':return join(short,listen,plan);
    case 'slow':return join(short,near,grow,play);
    case 'picked':case 'try':case 'pick':return join(short,near);
    case 'thirst':case 'grown':case 'hint':case 'rest':case 'already':case 'bookReady':return short;
    case 'shelf':return join(short,share);
    default:return short;
   }
 }
 return {compose};
})();


