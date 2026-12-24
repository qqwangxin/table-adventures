'use strict';
// Device preferences only. A trip or a parent's intentions never enter the storybook or a Drive export.
window.Together=(()=>{
 const countries=['CA','US','JP','home'];
 const zones={
   CA:'St_Johns Halifax Glace_Bay Moncton Goose_Bay Blanc-Sablon Toronto Iqaluit Atikokan Winnipeg Resolute Rankin_Inlet Regina Swift_Current Edmonton Cambridge_Bay Inuvik Vancouver Creston Dawson_Creek Fort_Nelson Whitehorse Dawson Montreal Thunder_Bay Pangnirtung Rainy_River Nipigon Yellowknife Coral_Harbour',
   US:'New_York Detroit Kentucky/Louisville Kentucky/Monticello Indiana/Indianapolis Indiana/Vincennes Indiana/Winamac Indiana/Marengo Indiana/Petersburg Indiana/Vevay Chicago Indiana/Tell_City Indiana/Knox Menominee North_Dakota/Center North_Dakota/New_Salem North_Dakota/Beulah Denver Boise Phoenix Los_Angeles Anchorage Juneau Sitka Metlakatla Yakutat Nome Adak Indianapolis Louisville Knox_IN Shiprock Atka'
 };
 const zoneMap=new Map([['Asia/Tokyo','JP'],['Japan','JP'],['Pacific/Honolulu','US']]);
 for(const [id,names] of Object.entries(zones))for(const zone of names.split(' '))zoneMap.set('America/'+zone,id);
 function region(zone){
   try{if(zone===undefined)zone=Intl.DateTimeFormat().resolvedOptions().timeZone}catch{}
   return zoneMap.get(zone)||(/^Canada\//.test(zone)?'CA':/^US\//.test(zone)?'US':'home');
 }
 const key='table.trip.v1';
 let pref='auto';
 try{const x=localStorage.getItem(key);if(countries.includes(x))pref=x}catch{}
 const active=()=>pref==='auto'?region():pref;
 function choose(id){
   if(id!=='auto'&&!countries.includes(id))return false;
   pref=id;
   try{localStorage.setItem(key,id);return true}catch{return false}
 }
 // Columns match Library.langCodes. Use the chosen UI, voice and subtitle locales independently.
 const labels={
   CA:'加拿大|Canada|Canadá|Canada|Kanada|Canadá|カナダ|캐나다|कनाडा|كندا',
   US:'美国|USA|EE. UU.|États-Unis|USA|EUA|アメリカ|미국|अमेरिका|أمريكا',
   JP:'日本|Japan|Japón|Japon|Japan|Japão|日本|일본|जापान|اليابان',
   home:'家乡|Home|Casa|Maison|Zuhause|Casa|おうち|우리 집|घर|البيت',
   trip:'窗外旅行|Window trips|Viajes|Voyages|Reisen|Viagens|窓の旅|창밖 여행|यात्रा|رحلات',
   auto:'跟随时区|Use time zone|Según zona horaria|Fuseau horaire|Zeitzone nutzen|Usar fuso horário|時間帯に合わせる|시간대에 맞추기|समय क्षेत्र से|حسب التوقيت',
   here:'选这里|Stay here|Elegir|Choisir|Auswählen|Escolher|ここにする|여기로|यहाँ|هنا',
   viewCA:'洛基山的湖上，有一只红色的小船。|A little red canoe glides across a lake in the Rockies.|Una canoa roja cruza un lago en las Rocosas.|Un canoë rouge glisse sur un lac des Rocheuses.|Ein rotes Kanu gleitet über einen See in den Rockies.|Uma canoa vermelha desliza no lago das Rochosas.|ロッキー山脈の湖に赤いカヌーが浮かんでるね。|로키산맥 호수에 빨간 카누가 떠 있어.|रॉकी पहाड़ों की झील में लाल नाव तैर रही है।|قارب أحمر صغير يطفو في بحيرة بين جبال روكي.',
   viewUS:'小帆船，慢慢开。我们从金门大桥下面过！|A little sailboat sails under the Golden Gate Bridge!|¡Un velero pasa bajo el puente Golden Gate!|Un voilier passe sous le pont du Golden Gate !|Ein Segelboot fährt unter der Golden Gate Bridge hindurch!|Um veleiro passa sob a ponte Golden Gate!|小さなヨットがゴールデンゲートブリッジをくぐるよ。|작은 돛단배가 금문교 아래를 지나가네!|छोटी नाव गोल्डन गेट पुल के नीचे से जा रही है।|مركب شراعي يمر تحت جسر البوابة الذهبية!',
   viewJP:'富士山戴着白帽子。瞧，樱花飘下来啦！|Mount Fuji has a white hat. Look at the cherry petals floating down!|El monte Fuji lleva gorro blanco. ¡Caen pétalos de cerezo!|Le mont Fuji a un bonnet blanc. Les pétales tombent !|Der Fuji trägt eine weiße Mütze. Kirschblüten segeln herab!|O monte Fuji usa um gorro branco. Olhe as pétalas!|富士山が白い帽子をかぶってるね。桜がひらひら！|후지산이 하얀 모자를 썼네. 벚꽃이 날려!|फ़ूजी पर्वत ने सफ़ेद टोपी पहनी है। देखो, फूल झर रहे हैं!|جبل فوجي يرتدي قبعة بيضاء. بتلات الكرز تتساقط!',
   viewhome:'我们一起看看家里的窗外吧。|Let’s look out our window at home.|Miremos por la ventana de casa.|Regardons par la fenêtre.|Schauen wir aus unserem Fenster.|Vamos olhar pela janela de casa.|おうちの窓から見てみよう。|우리 집 창밖을 보자.|चलो घर की खिड़की से देखें।|لننظر من نافذة بيتنا.',
   heart:'比心|Heart|Corazón|Cœur|Herz|Coração|ハート|하트|दिल|قلب',
   five:'击掌|High five|Choca esos cinco|Tape là|High five|Toca aqui|ハイタッチ|하이파이브|हाई फाइव|كفّك',
   fist:'碰拳|Fist bump|Choca el puño|Check|Faustgruß|Soquinho|グータッチ|주먹 인사|मुक्का मिलाओ|تحية القبضة',
   askheart:'我来比个心，轻轻点一下吧。|A heart for you. Give it a little tap!|Un corazón para ti. Tócalo suavemente.|Un cœur pour toi. Touche-le doucement.|Ein Herz für dich. Tipp es sanft an.|Um coração para você. Toque de leve.|ハートだよ。そっとタッチしてね。|하트야. 살짝 눌러 봐.|तुम्हारे लिए दिल। हल्के से छुओ।|هذا قلب لك. المسه بلطف.',
   askfive:'小手举起来，轻轻点我的手心。|High five! Tap my palm gently.|¡Choca esos cinco! Toca mi palma suavemente.|Tape là ! Touche doucement ma main.|High five! Tipp sanft auf meine Hand.|Toca aqui, bem de leve!|手のひらにそっとタッチ！|손바닥을 살짝 눌러 봐!|मेरी हथेली हल्के से छुओ।|المس كفي برفق!',
   askfist:'小拳头来啦，用手指轻轻点一下。|Fist bump! Tap my fist with one finger.|¡Choca el puño con un dedito!|Touche mon poing avec un doigt !|Tipp mit einem Finger auf meine Faust.|Toque no meu punho com um dedinho.|指でそっとグータッチしてね。|손가락으로 주먹을 살짝 눌러 봐.|मेरी मुट्ठी को एक उँगली से छुओ।|المس قبضتي بإصبع واحد.',
   gotheart:'送你一颗暖暖的心！|A warm heart for you!|¡Un corazón para ti!|Un cœur tout chaud pour toi !|Ein warmes Herz für dich!|Um coração quentinho para você!|ぽかぽかハートをどうぞ！|따뜻한 하트를 줄게!|तुम्हारे लिए प्यारा सा दिल!|قلب دافئ لك!',
   gotfive:'啪！我们的小手碰到啦！|Clap! Our hands met!|¡Chocamos las manos!|Et hop, nos mains se touchent !|Klatsch! Unsere Hände treffen sich!|Nossas mãos se tocaram!|パチン！手が合ったね！|짝! 손이 만났네!|ताली! हमारे हाथ मिल गए!|ها قد تلامست أيدينا!',
   gotfist:'咚！我们是一队的！|Boop! We’re a team!|¡Somos un equipo!|On fait équipe !|Wir sind ein Team!|Somos uma equipe!|ぽん！仲間だね！|톡! 우린 한 팀이야!|हम एक टीम हैं!|نحن فريق واحد!',
   kind:'给孩子的鼓励|Words of encouragement|Ánimo|Encouragements|Ermutigung|Incentivo|応援の言葉|응원의 말|हौसला|كلمات تشجيع',
   tip:'可多选，打招呼和比心时轮流说一句。全不选即可关闭。只保存在这台设备。说完停一停，听听孩子的回应。|Pick any. Greetings and hearts take turns sharing one line. Clear all to turn off. This device only. Pause to listen afterwards.|Elige varias. Se alternan al saludar y dar corazones. Ninguna para desactivar. Solo en este dispositivo. Escucha después.|Au choix, une phrase à tour de rôle au salut ou au cœur. Aucune pour désactiver. Sur cet appareil. Écoutez ensuite.|Eine Zeile pro Gruß oder Herz, im Wechsel. Keine Auswahl schaltet es aus. Nur hier gespeichert. Danach zuhören.|Escolha quantas quiser. Uma frase por saudação ou coração. Nenhuma para desligar. Só neste aparelho. Depois escute.|挨拶とハートで一つずつ順番に。選択なしでオフ。この端末だけに保存します。お子さんの返事を待ちましょう。|인사와 하트 때 한 문장씩 돌아가며 말해요. 모두 해제하면 꺼져요. 이 기기에만 저장돼요. 답을 기다려 주세요.|अभिवादन और दिल पर बारी से एक वाक्य। बंद करने के लिए सब हटाएँ। केवल इस डिवाइस पर। जवाब सुनें।|اختر ما تشاء. جملة بالتناوب مع التحية والقلب. ألغِ الكل للإيقاف. على هذا الجهاز فقط. انتظر الرد.',
   clear:'全不选|Clear all|Quitar todo|Tout effacer|Alle abwählen|Limpar|すべて解除|모두 해제|सब हटाएँ|إلغاء الكل'
 };
 // These are invitations from the character. The child never has to repeat a line.
 const prompts={
   courage:'害怕也没关系。我们可以先试一小步。|It’s okay to feel scared. We can try one small step.|Está bien sentir miedo. Podemos dar un pasito.|Tu peux avoir peur. On peut essayer un petit pas.|Angst ist okay. Wir können einen kleinen Schritt wagen.|Tudo bem ter medo. Podemos tentar um passinho.|こわくても大丈夫。小さな一歩からでいいよ。|무서워도 괜찮아. 한 걸음만 해 봐도 돼.|डरना ठीक है। हम एक छोटा कदम उठा सकते हैं।|لا بأس أن تخاف. يمكننا تجربة خطوة صغيرة.',
   voice:'你想说的事很重要。慢慢说，指一指也可以。|What you want to say matters. Take your time. You can point, too.|Lo que quieres decir importa. Sin prisa. También puedes señalar.|Ce que tu veux dire compte. Tu peux aussi montrer du doigt.|Was du sagen willst, ist wichtig. Du kannst auch darauf zeigen.|O que você quer dizer importa. Você também pode apontar.|伝えたいことは大切だよ。指でさしてもいいよ。|네 이야기는 소중해. 손으로 가리켜도 돼.|तुम्हारी बात ज़रूरी है। इशारा भी कर सकते हो।|كلامك مهم. خذ وقتك، ويمكنك أن تشير بيدك.',
   share:'有开心的事，或是烦心的事，都可以告诉信任的大人。|Happy news or worries, you can tell a grown-up you trust.|Si algo te alegra o te preocupa, puedes contárselo a alguien mayor de confianza.|Tu peux raconter tes joies et tes soucis à un adulte de confiance.|Du kannst einem Erwachsenen, dem du vertraust, von Freude und Sorgen erzählen.|Pode contar alegrias e preocupações a um adulto de confiança.|うれしいことも心配なことも、安心できる大人に話していいよ。|기쁜 일도 걱정도 믿는 어른에게 말해도 돼.|खुशी हो या चिंता, किसी भरोसेमंद बड़े को बता सकते हो।|يمكنك أن تحكي أفراحك وهمومك لشخص كبير تثق به.',
   help:'遇到难题，可以说：“帮帮我，好吗？”|When it’s hard, you can say, “Can you help me?”|Si es difícil, puedes decir «¿Me ayudas?».|Quand c’est difficile, tu peux dire « Tu m’aides ? »|Wenn es schwer ist, kannst du sagen: „Hilfst du mir?“|Se for difícil, pode dizer “Me ajuda?”|むずかしいときは「手伝って」って言っていいよ。|어려울 땐 “도와주세요” 해도 돼.|मुश्किल हो तो कह सकते हो, “मेरी मदद करोगे?”|عندما يصعب الأمر يمكنك أن تقول «هل تساعدني؟»',
   boundaries:'不喜欢的时候，你可以说：“停一下。”也可以摇摇头。|If you don’t like it, you can say “Stop” or shake your head.|Si no te gusta, puedes decir «Para» o negar con la cabeza.|Tu peux dire « stop » ou faire non de la tête.|Du darfst „Stopp“ sagen oder den Kopf schütteln.|Você pode dizer “Pare” ou balançar a cabeça.|いやなときは「やめて」って言っても、首を振ってもいいよ。|싫을 땐 “그만” 하거나 고개를 저어도 돼.|पसंद न हो तो “रुको” कह सकते हो या सिर हिला सकते हो।|إذا لم يعجبك شيء يمكنك أن تقول «توقف» أو تهز رأسك.',
   feelings:'难过的时候可以哭，也可以说：“我有点难过。”|When you’re sad, it’s okay to cry or say, “I feel sad.”|Puedes llorar o decir «Estoy triste».|Tu peux pleurer ou dire « Je suis triste ».|Du darfst weinen oder sagen: „Ich bin traurig.“|Pode chorar ou dizer “Estou triste”.|悲しいときは泣いても「悲しい」って言ってもいいよ。|슬프면 울어도 되고 “슬퍼”라고 말해도 돼.|दुख हो तो रो सकते हो या कह सकते हो, “मैं उदास हूँ।”|يمكنك أن تبكي أو تقول «أنا حزين».',
   retry:'没做好也没关系。想再试的时候，我们再来。|It’s okay if it didn’t work. We can try again when you’re ready.|Si no salió, no pasa nada. Cuando quieras, probamos otra vez.|Ce n’est pas grave. On peut réessayer quand tu veux.|Das macht nichts. Wenn du magst, versuchen wir es noch mal.|Tudo bem se não deu certo. Podemos tentar de novo quando quiser.|うまくいかなくても大丈夫。またやりたくなったらやろうね。|잘 안 돼도 괜찮아. 원할 때 다시 해 보자.|न हुआ तो भी ठीक है। मन हो तो फिर कोशिश करेंगे।|لا بأس إن لم تنجح. يمكننا المحاولة عندما تريد.',
   pause:'生气的时候，可以先停一停，慢慢呼一口气。|When you feel mad, you can pause and breathe out slowly.|Si te enfadas, puedes parar y soltar el aire despacito.|Quand tu es en colère, tu peux faire une pause et souffler doucement.|Wenn du wütend bist, kannst du kurz innehalten und langsam ausatmen.|Quando sentir raiva, pode parar e soltar o ar devagar.|怒ったときは、ひと休みして、ゆっくり息をはいてみよう。|화나면 잠깐 쉬고 천천히 숨을 내쉬어도 돼.|गुस्सा आए तो रुककर धीरे से साँस छोड़ सकते हो।|عندما تغضب يمكنك التوقف والزفير ببطء.',
   friendship:'想一起玩，可以挥挥手，问：“我能一起玩吗？”|Want to play? You can wave and ask, “Can I join in?”|Puedes saludar y preguntar «¿Puedo jugar?».|Tu peux faire coucou et demander « Je peux jouer ? »|Du kannst winken und fragen: „Darf ich mitspielen?“|Pode acenar e perguntar “Posso brincar também?”|手を振って「一緒に遊んでもいい？」って聞いてみよう。|손을 흔들며 “같이 놀아도 돼?” 하고 물어봐도 돼.|हाथ हिलाकर पूछ सकते हो, “क्या मैं भी खेलूँ?”|يمكنك أن تلوّح وتسأل «هل ألعب معكم؟»',
   connection:'开心也好，难过也好，我都喜欢和你在一起。|Happy or sad, I’m glad to be with you.|Con alegría o tristeza, me gusta estar contigo.|Dans les joies ou les chagrins, j’aime être avec toi.|Ob fröhlich oder traurig, ich bin gerne bei dir.|Na alegria ou na tristeza, gosto de estar com você.|うれしいときも悲しいときも、一緒にいられてうれしいよ。|기쁠 때도 슬플 때도 너와 함께여서 좋아.|खुशी हो या दुख, मुझे तुम्हारे साथ रहना अच्छा लगता है।|في الفرح والحزن، يسعدني أن أكون معك.'
 };
 const ids=Object.keys(prompts);
 function text(k,locale){
   const entries=(labels[k]||prompts[k]).split('|');
   return entries[Library.langCodes.indexOf(locale)]||entries[1];
 }
 const profileKey=p=>'table.encourage.v1.'+p.profileId;
 const sanitize=a=>Array.isArray(a)?ids.filter(id=>a.includes(id)):[];
 function read(p){
   try{return sanitize(JSON.parse(localStorage.getItem(profileKey(p))||'[]'))}catch{return []}
 }
 function save(p,list){
   try{localStorage.setItem(profileKey(p),JSON.stringify(sanitize(list)));localStorage.removeItem(profileKey(p)+'.last');return true}catch{return false}
 }
 function next(p){
   const list=read(p);
   if(!list.length)return '';
   const cursor=profileKey(p)+'.last';
   try{
     const id=list[(list.indexOf(localStorage.getItem(cursor))+1)%list.length];
     localStorage.setItem(cursor,id);return id;
   }catch{return list[0]}
 }
 return {region,active,choose,countries,get pref(){return pref},ids,text,read,save,next};
})();
