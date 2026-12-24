'use strict';
window.Words=(()=>{
 const languages=['简体中文','English','Español','Français','Deutsch','Português','日本語','한국어','हिन्दी','العربية'];
 const text=new Map(`where|把进度存在哪里？|Where should we save?|¿Dónde guardamos?|Où enregistrer ?|Wo speichern?|Onde salvar?|どこに保存する？|저장 위치|कहाँ सहेजें?|أين نحفظ التقدم؟
saveHint|设置和进度自动保存在这台设备上。删除应用或清除数据前，请到家长空间导出新的备份。|Settings and progress save here automatically. Export a fresh backup from For parents before deleting the app or clearing data.|Se guarda en este dispositivo. Exporta una copia antes de borrar datos.|Enregistrement automatique ici. Exporte une copie avant de supprimer les données.|Automatisch hier gespeichert. Vor dem Löschen eine Kopie exportieren.|Salvo aqui automaticamente. Exporte antes de apagar os dados.|この端末に自動保存。削除前にバックアップしてください。|이 기기에 자동 저장돼요. 삭제 전에 내보내세요.|इस डिवाइस पर स्वतः सहेजा जाएगा। हटाने से पहले बैकअप लें।|يُحفظ تلقائيًا هنا. صدّر نسخة قبل حذف البيانات.
saveCopy|另存一份设置文件|Also export a setup file|Exportar una copia|Exporter une copie|Kopie exportieren|Exportar uma cópia|設定ファイルも保存|설정 파일도 내보내기|फ़ाइल भी सहेजें|تصدير نسخة أيضًا
fileHint|用系统文件选择器选择文件夹，或在下载目录找到 JSON 文件。此副本不会自动更新。|Pick a folder in Files or find the JSON in Downloads. This copy won’t update automatically.|Elige carpeta o busca en Descargas. Copia estática.|Choisis un dossier ou ouvre Téléchargements. Copie fixe.|Ordner wählen oder Downloads öffnen. Einmalige Kopie.|Escolha uma pasta ou veja Downloads. Cópia única.|保存先かダウンロードを確認。自動更新なし。|폴더 또는 다운로드를 확인하세요. 자동 갱신되지 않아요.|फ़ोल्डर चुनें या डाउनलोड देखें। यह प्रति अपने आप नहीं बदलेगी।|اختر مجلدًا أو افتح التنزيلات. النسخة لا تتحدث تلقائيًا.
who|怎么称呼小朋友？|Who’s joining us?|¿Quién viene?|Qui vient jouer ?|Wer ist dabei?|Quem vem brincar?|だれと遊ぶ？|누구와 함께할까요?|कौन खेल रहा है?|من سيلعب معنا؟
optional|只填昵称就好，也可以留空。|A nickname is enough. You can leave it blank.|Puedes dejarlo en blanco.|Le surnom est facultatif.|Spitzname ist optional.|Apelido opcional.|ニックネームはなくても大丈夫。|별명은 선택 사항이에요.|उपनाम वैकल्पिक है।|الاسم المستعار اختياري.
hello|早上好，{name}！|Good morning, {name}!|¡Buenos días, {name}!|Bonjour, {name} !|Guten Morgen, {name}!|Bom dia, {name}!|{name}、おはよう！|{name}, 좋은 아침이야!|सुप्रभात, {name}!|صباح الخير يا {name}!
back|返回|Back|Volver|Retour|Zurück|Voltar|戻る|뒤로|वापस|رجوع
later|下次吧|Later|Luego|Plus tard|Später|Depois|また今度|다음에|बाद में|لاحقًا
home|回家|Home|Inicio|Accueil|Zuhause|Início|おうち|집으로|घर|البيت
yes|好呀|Yes|Sí|Oui|Ja|Sim|うん|좋아|हाँ|نعم
save|保存|Save|Guardar|Enregistrer|Speichern|Salvar|保存|저장|सहेजें|حفظ
close|收起来|Close|Cerrar|Fermer|Schließen|Fechar|閉じる|닫기|बंद करें|إغلاق
skip|跳过|Skip|Saltar|Passer|Überspringen|Pular|スキップ|건너뛰기|छोड़ें|تخطّ
next|继续|Next|Seguir|Suite|Weiter|Avançar|次へ|다음|आगे|متابعة
start|准备早餐|Breakfast|Desayuno|Petit déj|Frühstück|Café da manhã|朝ごはん|아침 준비|नाश्ता|الفطور
see|我的本领|My skills|Mis logros|Mes talents|Mein Können|Minhas habilidades|できたこと|내 재주|मेरे हुनर|مهاراتي
table|放到桌上|Table AR|En la mesa|Sur la table|Auf den Tisch|Na mesa|テーブルに|식탁에 놓기|मेज़ पर|على الطاولة
meet|我是{guide}。今天我们一起吃早餐，好吗？|I'm {guide}. Shall we have breakfast together?|Soy {guide}. ¿Desayunamos juntos?|Moi, c’est {guide}. On prend le petit déjeuner ensemble ?|Ich bin {guide}. Frühstücken wir zusammen?|Sou {guide}. Vamos tomar café juntos?|{guide}だよ。一緒に朝ごはんを食べよう。|나는 {guide}. 아침 같이 먹을까?|मैं {guide} हूँ। साथ में नाश्ता करें?|أنا {guide}. هل نتناول الفطور معًا؟
friend|选{guide}|Choose {guide}|Elegir a {guide}|Choisir {guide}|{guide} wählen|Escolher {guide}|{guide}と遊ぶ|{guide} 선택|{guide} चुनें|اختر {guide}
rules|我们一起吃饭，每天饭后击掌一次，我就学一个新本领！|Let’s eat together. Each day, a high five after a meal helps me learn something new!|Comamos juntos. ¡Choca esos cinco después de comer y aprenderé algo cada día!|À table ensemble ! Tape dans ma main après le repas et j’apprendrai une chose par jour !|Jeden Tag nach dem Essen abklatschen und ich lerne etwas Neues!|Depois da refeição, bata aqui! Aprendo algo novo por dia.|毎日ごはんのあとにハイタッチ！ひとつずつ覚えるよ。|매일 식사 후 하이파이브! 하나씩 배워요.|हर दिन खाने के बाद ताली देकर मुझे कुछ नया सिखाओ!|كل يوم بعد الأكل صفّق بيدك معي لأتعلّم شيئًا جديدًا!
wish|我想学滑雪，你陪我试试吧！|I’d love to learn to ski. Will you come with me?|Quiero aprender a esquiar. ¿Vienes?|Je veux apprendre à skier. Tu viens ?|Ich will Ski fahren lernen. Kommst du mit?|Quero aprender a esquiar. Vem comigo?|スキーを覚えたいな。一緒に行こう！|스키를 배우고 싶어. 같이 갈까?|मुझे स्की करना सीखना है। साथ चलोगे?|أريد أن أتعلم التزلج. هل تأتي معي؟
dream|看看我的愿望|My wish|Mi deseo|Mon souhait|Mein Wunsch|Meu desejo|ぼくの願い|내 소원|मेरी इच्छा|أمنيتي
wash|去洗手|Wash hands|A lavarse|Se laver|Hände waschen|Lavar as mãos|手を洗う|손 씻기|हाथ धोएँ|غسل اليدين
washed|洗好啦|All clean|¡Listo!|C’est fait|Fertig|Pronto|洗ったよ|다 씻었어|धो लिए|غسلناها
washLine|{name}，小车停好啦。我们去洗洗手心和手背吧。|{name}, let's park our toys and wash both sides of our hands.|{name}, guardemos los juguetes y lavemos bien las manos.|{name}, on gare les jouets et on se lave bien les mains.|{name}, wir parken die Spielsachen und waschen unsere Hände.|{name}, vamos guardar os brinquedos e lavar as mãos.|{name}、おもちゃを休ませて、手を洗おう。|{name}, 장난감을 세워 두고 손을 씻자.|{name}, खिलौने रख दें और हाथ अच्छी तरह धो लें।|يا {name}، لنضع الألعاب جانبًا ونغسل أيدينا.
same|和上次一样|Same as last time|Lo de siempre|Comme hier|Wie zuletzt|Como antes|前と同じ|지난번처럼|पिछली बार जैसा|كالمرة الماضية
change|换一换|Change|Cambiar|Changer|Ändern|Mudar|変える|바꾸기|बदलें|تغيير
photo|拍餐盘|Photo|Foto|Photo|Foto|Foto|写真|사진|फ़ोटो|صورة
menu|今天也有{food}吗？|Do we have {food} today?|¿Hoy hay {food}?|Y a-t-il {food} aujourd’hui ?|Gibt es heute {food}?|Hoje tem {food}?|今日は{food}もある？|오늘도 {food} 있어?|आज भी {food} है?|هل لدينا {food} اليوم؟
more|更多食物|More foods|Más comida|Autres plats|Mehr Speisen|Mais opções|ほかの料理|음식 더 보기|और भोजन|المزيد
plate|回到餐盘|My plate|Mi plato|Mon assiette|Mein Teller|Meu prato|おさら|내 접시|मेरी थाली|طبقي
pick|点点今天的早餐|Tap today's food|Toca tu desayuno|Touche ton repas|Tippe dein Essen an|Toque no seu café|朝ごはんを選ぼう|아침을 골라요|नाश्ता चुनें|اختر فطورك
ready|一起开饭|Let's eat|A comer|À table|Essen wir|Vamos comer|いただきます|같이 먹자|साथ खाएँ|لنأكل
empty|我们一起吃早餐吧。慢慢来。|Let's have breakfast. Take your time.|Desayunemos con calma.|On mange tranquillement.|Wir essen in Ruhe.|Vamos comer sem pressa.|ゆっくり食べよう。|천천히 같이 먹자.|आराम से साथ में नाश्ता करें।|لنتناول الفطور بهدوء.
together|咦，我们都有{food}！|Look, we both have {food}!|¡Tenemos {food} los dos!|Oh, on a tous les deux {food} !|Wir haben beide {food}!|Olha, temos {food} também!|わあ、どっちも{food}だね！|우리 둘 다 {food} 있네!|हम दोनों के पास {food} है!|لدينا نفس الطعام، {food}!
bite|一起尝尝|Try together|Probar|On goûte|Probieren|Provar|食べてみる|맛보기|चखें|نتذوق
try|我来尝一小口{food}。|I'll try a little {food}.|Voy a probar un poco de {food}.|Je goûte un peu de {food}.|Ich probiere etwas {food}.|Vou provar um pouco de {food}.|{food}をひと口食べてみるね。|내가 {food} 한 입 먹어 볼게.|मैं थोड़ा {food} चखूँगा।|سأتذوق القليل من {food}.
myPlateEmpty|我的盘子空啦。我陪你慢慢吃。|My plate is empty. Take your time, I'm here.|Mi plato está vacío. Te acompaño, sin prisa.|Mon assiette est vide. Je reste avec toi.|Mein Teller ist leer. Ich bleibe bei dir.|Meu prato está vazio. Fico aqui com você.|おさらが からっぽだよ。いっしょに いようね。|내 접시는 다 비었어. 같이 있을게.|मेरी प्लेट खाली है। मैं यहीं हूँ, आराम से खाओ।|طبقي فارغ. سأبقى معك، خذ وقتك.
slow|我慢慢嚼。你也照自己的节奏来。|I'll chew slowly. Take your time.|Voy despacio. Tú a tu ritmo.|Je prends mon temps. Toi aussi.|Ich kaue langsam. Lass dir Zeit.|Vou devagar. Sem pressa.|よくかんで、ゆっくりね。|천천히 꼭꼭 씹자.|आराम से चबाओ। कोई जल्दी नहीं।|نأكل على مهل، لا عجلة.
done|吃好了|All done|Terminé|J’ai fini|Fertig|Terminei|ごちそうさま|다 먹었어|हो गया|انتهيت
moremeal|还想吃|Keep eating|Seguir|Continuer|Weiteressen|Continuar|まだ食べる|더 먹을래|और खाना है|أريد المزيد
decline|先不吃|Not now|Ahora no|Pas maintenant|Jetzt nicht|Agora não|今はいい|지금은 싫어|अभी नहीं|ليس الآن
help|不想吃？|Not keen?|¿No quiere?|Pas envie ?|Keine Lust?|Sem vontade?|いらない？|싫어하나요?|मन नहीं है?|لا يرغب؟
refuse|今天不想吃{food}呀。想看看我尝一点吗？|No {food} today? Would you like to watch me try some?|¿Hoy no quieres {food}? ¿Me ves probarlo?|Pas envie de {food} ? Tu veux me regarder goûter ?|Heute keine Lust auf {food}? Magst du zuschauen?|Hoje sem {food}? Quer me ver provar?|今日は{food}はいらない？食べるところを見る？|오늘은 {food} 싫어? 내가 맛보는 걸 볼래?|आज {food} नहीं चाहिए? मुझे चखते हुए देखोगे?|لا تريد {food} اليوم؟ هل تحب أن تراني أتذوقه؟
respect|好呀，你说了算。|Okay, it's up to you.|Está bien, tú decides.|D’accord, tu choisis.|Gut, du entscheidest.|Tudo bem, você decide.|いいよ。自分で決めてね。|그래, 네가 정해.|ठीक है, तुम तय करो।|حسنًا، القرار لك.
stop|听听小肚子，今天吃好了吗？|How does your tummy feel? All done?|¿Qué dice tu pancita? ¿Terminaste?|Ton ventre en dit quoi ? Tu as fini ?|Was sagt dein Bauch? Bist du fertig?|Como está a barriguinha? Terminou?|おなかはどう？もうおしまい？|배는 어때? 이제 다 먹었어?|पेट कैसा लग रहा है? खाना हो गया?|ماذا يقول بطنك؟ هل انتهيت؟
finish|收餐|Finish|Terminar|Finir|Abschließen|Encerrar|おしまい|마치기|समाप्त|إنهاء
water|击个掌|High five|Choca esos cinco|Tape là|Abklatschen|Bate aqui|ハイタッチ|하이파이브|ताली दो|كفّك
thirst|谢谢你陪我吃饭！击个掌，看看我学会了什么。|Thanks for eating with me! High five to see what I learned.|¡Choca esos cinco y mira lo que aprendí!|Tape là pour voir ce que j’ai appris !|Klatsch ab und schau, was ich gelernt habe!|Bate aqui e veja o que aprendi!|ハイタッチ！何を覚えたかな？|하이파이브! 뭘 배웠을까?|ताली दो और देखो मैंने क्या सीखा!|كفّك لنرى ماذا تعلمت!
grew|我学会啦！快看，{skill}！|Look what I learned! {skill}!|¡Aprendí algo! ¡{skill}!|J’ai appris ! {skill} !|Das kann ich jetzt! {skill}!|Aprendi! {skill}!|できたよ！{skill}！|배웠어! {skill}!|मैंने सीखा! {skill}!|تعلمت شيئًا جديدًا! {skill}!
rest|谢谢你来陪我。我们下次再见。|Thanks for being here. See you next time.|Gracias por venir. Hasta pronto.|Merci d’être là. À bientôt.|Schön, dass du da bist. Bis bald.|Que bom ter você aqui. Até logo.|一緒にいてくれてありがとう。またね。|같이 있어 줘서 고마워. 또 만나.|साथ रहने का शुक्रिया। फिर मिलेंगे।|شكرًا لرفقتك. إلى اللقاء.
already|今天的本领收进故事书啦！|Today’s adventure is in our book!|¡Está en nuestro libro!|C’est dans notre livre !|Es steht im Buch!|Está no livro!|絵本に入ったよ！|책에 담았어!|कहानी किताब में है!|قصتنا في الكتاب!
play|看本领|Show me|Ver|Voir|Zeig mal|Ver|見せて|보여 줘|दिखाओ|أرني
again|再来一次|Again|Otra vez|Encore|Noch mal|De novo|もう一回|다시|फिर से|مرة أخرى
story|听故事|Story|Historia|Histoire|Geschichte|História|お話|이야기|कहानी|قصة
book|故事书|Storybook|Cuento|Livre|Buch|Livro|絵本|그림책|किताब|كتاب
hint|下一个愿望|Next wish|Próximo deseo|Prochain souhait|Nächster Wunsch|Próximo desejo|次の願い|다음 소원|अगली इच्छा|الأمنية التالية
ski|滑雪|Skiing|Esquiar|Ski|Skifahren|Esquiar|スキー|스키|स्कीइंग|التزلج
read|读故事|Reading|Leer|Lecture|Lesen|Leitura|読み聞かせ|책 읽기|पढ़ना|القراءة
slide|滑滑梯|Slide|Resbaladilla|Toboggan|Rutsche|Escorregador|すべり台|미끄럼틀|फिसलपट्टी|الزحليقة
swing|荡秋千|Swing|Columpio|Balançoire|Schaukel|Balanço|ブランコ|그네|झूला|الأرجوحة
swim|游泳|Swimming|Natación|Natation|Schwimmen|Natação|水泳|수영|तैरना|السباحة
drive|小汽车|Cars|Autos|Voitures|Autos|Carros|くるま|자동차|गाड़ियाँ|السيارات
outdoors|去公园|The park|Parque|Parc|Park|Parque|公園|공원|पार्क|الحديقة
animals|小动物|Animals|Animales|Animaux|Tiere|Animais|どうぶつ|동물|जानवर|الحيوانات
first1|小鸭朋友|Duckling|Patito|Caneton|Entchen|Patinho|あひる|아기 오리|बत्तख|البطة
first2|鸭鸭小围巾|Duck’s scarf|Bufanda|Écharpe|Schal|Cachecol|マフラー|목도리|मफ़लर|الوشاح
first3|雪绒帽|Snow hat|Gorro|Bonnet|Mütze|Gorro|雪の帽子|눈 모자|टोपी|قبعة
first4|捏小雪坡|Snow hill|Nevada|Pente|Schneehügel|Neve|雪の丘|눈 언덕|बर्फ़|تلة ثلج
first6|雪地脚印|Footprints|Huellas|Traces|Spuren|Pegadas|足あと|발자국|पैरों के निशान|آثار أقدام
first7|星星书|Star book|Libro de estrellas|Livre étoilé|Sternenbuch|Livro das estrelas|星の本|별 책|तारों की किताब|كتاب النجوم
first9|翻页|Turn the page|Pasar página|Tourner la page|Umblättern|Virar a página|ページをめくる|쪽 넘기기|पन्ना पलटो|قلب الصفحة
first10|小鸭配音|Duck’s voice|Voz del pato|Voix du canard|Entenstimme|Voz do pato|あひるの声|오리 소리|बत्तख की आवाज़|صوت البطة
first12|轮流玩|Taking turns|Turnos|À tour de rôle|Abwechseln|Revezar|順番に|번갈아 놀기|बारी-बारी से|بالتناوب
first13|软垫台阶|Soft steps|Escalones|Marches|Stufen|Degraus|階段|계단|सीढ़ियाँ|الدرج
show|来看看我今天的新本领。|Come see what I learned today!|¡Mira lo que aprendí hoy!|Regarde ce que j’ai appris !|Schau, was ich gelernt habe!|Veja o que aprendi hoje!|今日はこんなことができたよ！|오늘 내가 배운 걸 봐!|आज मैंने जो सीखा वह देखो!|انظر ماذا تعلمت اليوم!
s1|小鸭来陪我啦！|I made a little friend. Hello, Duck!|¡Hola, patito! Vamos a jugar.|Bonjour, petit canard ! On joue ?|Hallo, kleine Ente! Spiel mit mir.|Oi, patinho! Vamos brincar?|あひるさん、いっしょに遊ぼう！|안녕, 오리야! 같이 놀자.|नन्ही बत्तख, मेरे साथ खेलोगी?|مرحبًا يا بطة، لنلعب معًا.
s5|我会转弯啦！|I can turn on my skis! Here I come, Duck!|¡Ya sé girar con los esquís!|Je sais tourner à ski !|Ich kann mit Skiern Kurven fahren!|Aprendi a virar com os esquis!|スキーで曲がれたよ！|스키로 방향을 바꿨어!|मैं स्की पर मोड़ ले सकता हूँ!|تعلمت الانعطاف على الثلج!
s8|我读故事给小鸭听。|Once upon a time, a duck looked for tracks in the snow.|Un patito buscaba huellas en la nieve.|Un petit canard cherchait des traces dans la neige.|Ein Entchen suchte Spuren im Schnee.|Um patinho procurava pegadas na neve.|ある日、あひるが雪の中で足あとを探しました。|옛날에 아기 오리가 눈밭에서 발자국을 찾았어.|एक बत्तख बर्फ़ में पैरों के निशान ढूँढ रही थी।|كانت بطة صغيرة تبحث عن آثار أقدام في الثلج.
s11|轮到你啦！|Down I go! Your turn, Duck!|¡Me deslicé! ¡Te toca, patito!|Je glisse ! À toi, canard !|Ich rutsche! Jetzt bist du dran, Ente!|Lá vou eu! Sua vez, patinho!|すべったよ。あひるさんの番だよ！|쭉 내려왔어. 오리 차례야!|मैं नीचे आ गया। अब तुम्हारी बारी!|ها أنا أنزلق. دورك يا بطة!
s14|轻轻推一下。|One gentle push, please. Look, I'm swinging!|Un empujoncito. ¡Ya me balanceo!|Pousse tout doucement. Je me balance !|Sanft anschubsen, bitte. Ich schaukle!|Um empurrãozinho, por favor!|そっと押してね。ゆらゆら！|살짝만 밀어 줘. 흔들흔들!|धीरे से धक्का दो। मैं झूल रहा हूँ!|ادفعني برفق. أنا أتأرجح!
today|今天的新故事|Today's story|Historia de hoy|Histoire du jour|Heutige Geschichte|História de hoje|今日のお話|오늘 이야기|आज की कहानी|قصة اليوم
days|相伴 {n} 天|Days together · {n}|Días juntos · {n}|Jours ensemble · {n}|Gemeinsame Tage · {n}|Dias juntos · {n}|一緒に {n} 日|함께한 날 {n}일|साथ में {n} दिन|أيام معًا {n}
parents|家长空间|For parents|Familia|Parents|Eltern|Família|保護者|보호자|अभिभावक|للأهل
language|语言与声音|Languages & voice|Idioma y voz|Langues et voix|Sprache und Stimme|Idiomas e voz|言語と音声|언어와 음성|भाषा और आवाज़|اللغة والصوت
menuLanguage|界面语言|Interface|Interfaz|Interface|Menü|Interface|表示言語|화면 언어|इंटरफ़ेस|الواجهة
voice|角色说话|Voice|Voz|Voix|Stimme|Voz|音声|목소리|आवाज़|الصوت
captions|字幕|Subtitles|Subtítulos|Sous-titres|Untertitel|Legendas|字幕|자막|उपशीर्षक|الترجمة
sample|试听|Listen|Escuchar|Écouter|Anhören|Ouvir|試聴|미리 듣기|सुनें|استماع
muted|安静模式|Quiet mode|Modo silencio|Silence|Ruhemodus|Modo silencioso|静かに|조용히|शांत मोड|الوضع الهادئ
noVoice|没有适用语音，先看字幕。|Voice unavailable. Subtitles are on.|Voz no disponible. Hay subtítulos.|Voix indisponible. Sous-titres actifs.|Keine Stimme. Untertitel aktiv.|Voz indisponível. Legendas ativas.|音声がないので字幕で表示します。|음성이 없어 자막으로 표시해요.|आवाज़ उपलब्ध नहीं। उपशीर्षक चालू हैं।|الصوت غير متاح، الترجمة مفعلة.
name|昵称|Nickname|Apodo|Prénom|Spitzname|Apelido|ニックネーム|별명|नाम|الاسم
age|年龄|Age|Edad|Âge|Alter|Idade|年齢|나이|उम्र|العمر
interest|最近喜欢|Interests|Intereses|Centres d’intérêt|Interessen|Interesses|好きなこと|관심사|पसंद|الاهتمامات
profile|认识小朋友|Child profile|Perfil|Profil enfant|Kinderprofil|Perfil|プロフィール|아이 정보|परिचय|ملف الطفل
local|先在本机试玩|Play on this device|Jugar sin cuenta|Essayer ici|Lokal spielen|Jogar neste celular|この端末で遊ぶ|이 기기에서 시작|इस डिवाइस पर खेलें|العب على هذا الجهاز
timbre|本机音色|Device voice|Voz local|Voix locale|Gerätestimme|Voz local|端末の声|기기 음성|डिवाइस की आवाज़|صوت الجهاز
preferFemale|自动 · 女声优先|Auto · Prefer female|Auto · Preferir voz femenina|Auto · Voix féminine en priorité|Auto · Weiblich bevorzugt|Auto · Preferir voz feminina|自動・女性の声を優先|자동 · 여성 음성 우선|ऑटो · महिला की आवाज़ पहले|تلقائي · تفضيل صوت أنثوي
driveFile|Drive 文件备份|Drive file backup|Copia en Drive|Fichier Drive|Drive-Datei|Arquivo no Drive|Drive に保存|Drive 백업|Drive बैकअप|ملف Drive
login|使用 Google 登录|Sign in with Google|Iniciar sesión con Google|Se connecter avec Google|Mit Google anmelden|Entrar com Google|Google でログイン|Google 로그인|Google से साइन इन|تسجيل الدخول باستخدام Google
backup|成长备份|Backups|Copias|Sauvegardes|Sicherung|Backup|バックアップ|백업|बैकअप|النسخ الاحتياطي
export|导出备份|Export backup|Exportar|Exporter|Exportieren|Exportar|書き出す|내보내기|निर्यात|تصدير
restore|恢复备份|Restore|Restaurar|Restaurer|Wiederherstellen|Restaurar|復元|복원|बहाल करें|استعادة
select|选择|Choose|Elegir|Choisir|Auswählen|Escolher|選択|선택|चुनें|اختر
prizePeek|预览奖励|See reward|Ver premio|Aperçu|Vorschau|Ver prêmio|ごほうびを見る|보상 미리 보기|इनाम देखें|شاهد المكافأة
previewOnly|奖励预览|Preview|Avance|Aperçu|Vorschau|Prévia|おためし|미리 보기|झलक|معاينة
previewCare|饭后击掌，把新本领收进故事书。|High five after a meal to save this adventure.|Choca esos cinco después de comer para guardar la aventura.|Tape là après le repas pour garder cette histoire.|Nach dem Essen abklatschen und speichern.|Bata aqui depois de comer para salvar.|食後にハイタッチで保存しよう。|식사 후 하이파이브로 저장해요.|खाने के बाद ताली देकर कहानी सहेजें।|صفّق معي بعد الأكل لحفظ القصة.
previewPast|今天已收藏，再看一次吧。|Already in your book today.|Ya está en tu libro.|Déjà dans ton livre.|Schon in deinem Buch.|Já está no livro.|今日はもう絵本に入ったよ。|이미 책에 담겼어요.|यह कहानी किताब में है।|القصة في كتابك بالفعل.
returnMeal|回到餐桌|Back to meal|Volver a comer|À table|Zurück zum Tisch|Voltar à mesa|食卓へ|식탁으로|मेज़ पर वापस|عودة للمائدة
restartMeal|重新开始早餐|Restart breakfast|Reiniciar desayuno|Recommencer le petit déjeuner|Frühstück neu starten|Reiniciar café da manhã|朝ごはんをやり直す|아침 식사 다시 시작|नाश्ता फिर शुरू करें|أعد بدء الفطور
restartInfo|餐盘会重置，故事和本领都会保留。每天只解锁一次。|Reset the plate and keep all skills. One unlock per day.|Se reinicia el plato. Se guardan los logros. Uno por día.|Assiette remise à zéro. Talents conservés. Un par jour.|Teller zurücksetzen. Erlerntes bleibt. Einmal am Tag.|Reinicia o prato. Mantém conquistas. Uma por dia.|お皿だけリセット。覚えたことは残るよ。１日１つ。|접시만 초기화해요. 배운 건 남아요. 하루 하나.|प्लेट फिर भरें। हुनर रहेंगे। रोज़ एक नया हुनर।|يُعاد ضبط الطبق وتبقى المهارات. مهارة واحدة يوميًا.
repick|重新选餐|Pick again|Elegir de nuevo|Choisir à nouveau|Neu wählen|Escolher de novo|選び直す|다시 고르기|फिर चुनें|اختر مجددًا
waterAgain|再击一次掌，重温今天的冒险！|High five to replay today’s adventure!|¡Choca esos cinco para repetir!|Tape là pour rejouer !|Abklatschen und wiederholen!|Bate aqui para repetir!|ハイタッチでもう一度！|다시 하이파이브!|दोबारा ताली दो!|كفّك لنعيد المغامرة!
place|放在这里|Place here|Colocar aquí|Poser ici|Hier platzieren|Colocar aqui|ここに置く|여기 놓기|यहाँ रखें|ضع هنا
find|找一块空桌面|Find space beside your plate|Busca un lugar libre|Trouve une place sur la table|Platz am Tisch suchen|Ache espaço na mesa|机の上を探そう|빈자리를 찾아요|मेज़ पर खाली जगह देखें|ابحث عن مكان فارغ على الطاولة
cameraOff|相机不可用，去房间看吧。|No camera. Let's watch inside.|Sin cámara. Vamos adentro.|Caméra indisponible. Rentrons.|Keine Kamera. Drinnen ansehen.|Sem câmera. Veja em casa.|カメラがありません。お部屋で見よう。|카메라가 없어 방에서 봐요.|कैमरा नहीं है। कमरे में देखो।|الكاميرا غير متاحة، لنشاهد في الغرفة.
confirm|确认|Confirm|Confirmar|Confirmer|Bestätigen|Confirmar|確認|확인|पुष्टि|تأكيد
edit|修改|Edit|Editar|Modifier|Ändern|Editar|編集|수정|बदलें|تعديل
hear|听一句|Listen|Escuchar|Écouter|Anhören|Ouvir|聞く|듣기|सुनें|استماع
look|看看就好|Just look|Solo mirar|Regarder|Nur schauen|Só olhar|見るだけ|보기만 해|केवल देखें|مشاهدة فقط
quiet|休息啦|Rest|Descansar|Repos|Ausruhen|Descansar|休む|쉬기|आराम|استراحة
pickphoto|选出照片里的食物|Choose what's in the photo|Elige lo que ves|Choisir sur la photo|Auf dem Foto wählen|Escolha os alimentos|写真の食べ物を選ぶ|사진 속 음식 선택|फ़ोटो वाला खाना चुनें|اختر الطعام في الصورة
first|第一次见面|First visit|Primera visita|Première visite|Erster Besuch|Primeira visita|はじめまして|처음 만나요|पहली मुलाकात|أول لقاء
helped|要不要先看看{food}？|Shall we look at {food} together?|¿Miramos {food}?|On regarde {food} ?|Schauen wir uns {food} an?|Vamos ver {food}?|{food}を見てみようか？|{food} 볼까?|क्या हम {food} देखें?|هل ننظر إلى {food}؟
helpMeal|认识食物|Explore foods|Explorar|Découvrir|Essen entdecken|Explorar|食べ物を見る|음식 보기|भोजन जानें|استكشف الطعام
review|这些食物对吗？|Is this right?|¿Es correcto?|C’est bien ça ?|Stimmt das?|Tudo certo?|合ってる？|맞나요?|यह सही है?|هل هذا صحيح؟
camera|定格摆放|Still photo|Foto fija|Photo fixe|Standbild|Foto fixa|静止画|사진 배치|स्थिर फ़ोटो|صورة ثابتة
trackNote|识别桌面后点一下，移动手机也留在原处。|Tap a detected surface. Move the phone to look around.|Toca la mesa detectada. Puedes mover el móvil.|Touchez la table détectée puis déplacez le téléphone.|Erkannten Tisch antippen und Handy bewegen.|Toque na mesa detectada e mova o celular.|机を認識したらタップ。スマホを動かして見よう。|인식된 탁자를 눌러 놓고 휴대폰을 움직여 보세요.|पहचानी गई मेज़ पर टैप करें, फिर फ़ोन घुमाएँ।|اضغط على الطاولة بعد اكتشافها ثم حرّك الهاتف.
stillNote|点桌面定格画面，人物可以拖动。照片只在本次使用。|Tap to freeze the view, then drag. Photo discarded on exit.|Toca para congelar y arrastra. La foto se descarta al salir.|Touchez pour figer puis faites glisser. Photo effacée en quittant.|Tippen, dann ziehen. Bild wird beim Verlassen gelöscht.|Toque para congelar e arraste. A foto é descartada ao sair.|タップして静止画に置き、ドラッグで移動。終了時に写真を削除します。|눌러 화면을 고정하고 끌어서 옮기세요. 종료 시 사진이 사라져요.|टैप कर तस्वीर रोकें, फिर खींचें। बाहर जाने पर तस्वीर हटेगी।|اضغط لتثبيت الصورة ثم اسحب. تُحذف الصورة عند الخروج.
retake|重新取景|Retake|Repetir|Reprendre|Neu aufnehmen|Refazer|撮り直す|다시 찍기|फिर लें|إعادة التصوير
arUnavailable|这次无法开启空间定位|Tracking unavailable|Seguimiento no disponible|Suivi indisponible|Ortung nicht verfügbar|Rastreamento indisponível|空間認識が使えません|공간 추적 불가|ट्रैकिंग उपलब्ध नहीं है|التتبع غير متاح
scanTable|慢慢左右移动手机，扫描桌面|Pan slowly across the table|Mueve el móvil despacio sobre la mesa|Balayez lentement la table|Handy langsam über den Tisch bewegen|Mova devagar sobre a mesa|机をゆっくり左右に映してね|탁자 위를 천천히 비춰요|मेज़ पर धीरे से फ़ोन घुमाएँ|حرّك الهاتف ببطء فوق الطاولة
surfaceReady|桌面已找到，点一下放置|Table found. Tap to place.|Mesa detectada. Toca para colocar.|Table trouvée. Touchez pour poser.|Tisch erkannt. Zum Platzieren tippen.|Mesa detectada. Toque para colocar.|机を見つけたよ。タップしてね|탁자를 찾았어요. 눌러서 놓아요|मेज़ मिल गई। रखकर देखें।|تم العثور على الطاولة. اضغط للوضع
checking|正在确认落点…|Checking this spot…|Buscando…|Vérification…|Prüfe Position…|Verificando…|確認中…|확인 중…|जाँच जारी…|جارٍ التحقق…
missed|这里还没识别到，试试有花纹的桌垫|No surface here. Try a patterned placemat.|Prueba con un mantel estampado.|Essayez un set de table à motifs.|Versuch ein gemustertes Tischset.|Tente um jogo de mesa estampado.|模様のあるマットで試してね|무늬 있는 매트 위에서 해 보세요|नक़्शे वाली चटाई पर कोशिश करें|جرّب مفرشًا منقوشًا
placed|放好啦，移动手机看看吧|Placed! Move around to look.|¡Listo! Mueve el móvil.|Voilà ! Déplacez le téléphone.|Platziert! Schau dich um.|Pronto! Mova o celular.|置けたよ！動かしてみよう|놓았어요! 움직여 봐요|रख दिया! फ़ोन घुमाएँ|تم الوضع! حرّك الهاتف
tracking|空间定位|Surface tracking|Detectar mesa|Suivi du plan|Fläche erkennen|Mapear mesa|平面認識|평면 인식|सतह पहचान|تتبع السطح
logout|断开账号|Disconnect|Desconectar|Déconnexion|Abmelden|Sair|ログアウト|연결 해제|साइन आउट|تسجيل الخروج
open|打开|Open|Abrir|Ouvrir|Öffnen|Abrir|開く|열기|खोलें|افتح
food|常吃的食物|Food library|Alimentos|Aliments|Lebensmittel|Alimentos|食材|음식 목록|भोजन|الأطعمة
settings|设置|Settings|Ajustes|Réglages|Einstellungen|Ajustes|設定|설정|सेटिंग्स|الإعدادات
music|背景音乐|Background music|Música de fondo|Musique de fond|Hintergrundmusik|Música de fundo|背景音楽|배경 음악|पृष्ठभूमि संगीत|الموسيقى الخلفية
sound|互动音效|Sound effects|Efectos|Effets sonores|Soundeffekte|Efeitos|効果音|효과음|ध्वनि|المؤثرات
progress|成长故事|Growth stories|Historias|Histoires|Geschichten|Histórias|成長物語|성장 이야기|कहानियाँ|قصص النمو
daily|家庭句库|Family phrases|Frases|Phrases|Eigene Sätze|Frases|家族の言葉|가족 문구|परिवार के शब्द|عبارات العائلة
pin|放在第一桌|Pin to first tray|Primera mesa|Premier plateau|Aufs erste Tablett|Primeira mesa|最初のトレーへ|첫 식탁에 고정|पहली ट्रे|أول صينية
history|历史版本|History|Historial|Historique|Verlauf|Histórico|履歴|기록|इतिहास|السجل
audio|系统语音|Device voices|Voz del sistema|Voix système|Systemstimme|Voz do sistema|端末の音声|시스템 음성|सिस्टम की आवाज़|صوت النظام
quietEnd|明天见|See you tomorrow|Hasta mañana|À demain|Bis morgen|Até amanhã|また明日|내일 보자|कल मिलेंगे|إلى الغد
visit|一起长高高|Grow together|Crecer juntos|Grandir ensemble|Zusammen wachsen|Crescer juntos|いっしょに育とう|함께 자라요|साथ बढ़ें|نكبر معًا
chooseGuide|今天谁陪你吃早餐？|Who's joining us today?|¿Quién viene hoy?|Qui vient aujourd’hui ?|Wer ist heute dabei?|Quem vai comer com você?|今日は誰と食べる？|오늘은 누구와 먹을까?|आज कौन साथ आएगा?|من يرافقنا اليوم؟
homeIntro|早上好，一起去吃早餐吧！|Good morning! Breakfast time!|¡Buenos días! ¡A desayunar!|Bonjour ! À table !|Guten Morgen! Frühstückszeit!|Bom dia! Vamos tomar café!|おはよう！朝ごはんだよ！|좋은 아침! 아침 먹자!|सुप्रभात! नाश्ते का समय है!|صباح الخير! حان وقت الفطور!
warn|卸载前请把备份保存到设备之外。|Save a copy outside the device before uninstalling.|Guarda una copia externa antes de desinstalar.|Sauvegardez ailleurs avant de désinstaller.|Vor dem Löschen extern sichern.|Salve uma cópia externa antes de desinstalar.|削除前に外部へバックアップしてください。|삭제 전 외부에 저장하세요.|हटाने से पहले बाहर बैकअप रखें।|احفظ نسخة خارج الجهاز قبل إزالة التطبيق.
file|本机存档|On this device|En este equipo|Sur cet appareil|Auf dem Gerät|Neste aparelho|この端末|기기 저장|इस डिवाइस पर|على الجهاز
failed|没有保存，请先导出备份。|Not saved. Export a copy first.|Sin guardar. Exporta una copia.|Échec. Exportez une copie.|Nicht gespeichert. Bitte exportieren.|Falha. Exporte uma cópia.|保存できません。書き出してください。|저장 실패. 백업하세요.|सहेजा नहीं। बैकअप करें।|تعذّر الحفظ. صدّر نسخة.
error|无法使用这份文件。原进度已保留。|Can't use this file. Your progress is safe.|Archivo no válido. Progreso conservado.|Fichier non valide. Progression conservée.|Datei ungültig. Spielstand behalten.|Arquivo inválido. Progresso mantido.|ファイルを使えません。記録は残ります。|잘못된 파일입니다. 기록을 보존했어요.|फ़ाइल अमान्य है। प्रगति सुरक्षित है।|الملف غير صالح. تقدّمك محفوظ.
merge|合并冒险记录|Merge adventures|Unir aventuras|Fusionner les aventures|Abenteuer vereinen|Unir aventuras|記録をまとめる|모험 합치기|कहानियाँ मिलाएँ|دمج المغامرات
configured|Google 登录待配置|Google sign-in needs setup|Google sin configurar|Google à configurer|Google nicht eingerichtet|Configurar Google|Google 未設定|Google 설정 필요|Google सेटअप बाकी|يلزم إعداد Google
hintMeal|点一下示范，长按表示不想吃|Tap to try · Hold to decline|Toca o mantén para decir no|Toucher ou maintenir pour refuser|Tippen oder zum Ablehnen halten|Toque ou segure para recusar|タップでお手本、長押しでお休み|누르면 시범, 길게 눌러 거절|छूकर देखें, मना करने के लिए दबाएँ|انقر للتجربة أو اضغط مطولًا للرفض
bookReady|我在这里，跟我打声招呼吧！|Here I am! Tap me to say hello.|¡Tócame para saludar!|Touche-moi pour dire bonjour !|Tipp mich an!|Toque para dizer oi!|タッチしてね！|눌러서 인사해!|छूकर नमस्ते कहो!|المسني لإلقاء التحية!
steps|跟我做|Play together|Jugar|Jouer|Mitmachen|Brincar|やってみよう|같이 해요|साथ खेलें|نلعب معًا
packs|扩展故事|Story packs|Historias extra|Extensions|Pakete|Pacotes|追加のお話|확장 이야기|अतिरिक्त कहानियाँ|قصص إضافية
languageTip|故事可以用十种语言讲。朗读需要设备上有对应的声音。|Stories support ten languages. Install the matching voice to listen.|Historias en diez idiomas. Instala la voz para escucharlas.|Histoires en dix langues. Installez la voix correspondante.|Geschichten in zehn Sprachen. Die passende Stimme muss installiert sein.|Histórias em dez idiomas. Instale a voz correspondente.|お話は10言語。読み上げには対応する音声が必要です。|이야기는 10개 언어로 제공됩니다. 해당 음성을 설치하세요.|दस भाषाओं में कहानियाँ। सुनने के लिए उस भाषा की आवाज़ इंस्टॉल करें।|قصص بعشر لغات. ثبّت الصوت المناسب للاستماع.
pause|先歇一会儿|Take a break|Pausa|Pause|Pause|Pausa|ひと休み|잠깐 쉬기|विराम|استراحة
guest|先看看|Explore|Probar|Essayer|Ansehen|Explorar|おためし|둘러보기|देखें|استكشف
dayline|早上好，{name}！还记得「{skill}」吗？|Hi, {name}! Remember our last story?|¡Hola, {name}! ¿Recuerdas nuestra historia?|Bonjour {name} ! Tu te souviens de notre histoire ?|Hallo {name}! Weißt du noch, was wir gespielt haben?|Oi, {name}! Lembra da nossa história?|{name}、前のお話を覚えてる？|{name}, 지난 이야기를 기억해?|{name}, पिछली कहानी याद है?|مرحبًا يا {name}، أتذكر قصتنا؟
gentle|让我看看，今天盘子里有什么呀？|Let's see what's for breakfast.|¿Qué hay en el plato?|Que vois-tu dans l’assiette ?|Was gibt es heute?|O que tem no prato?|おさらには何があるかな？|오늘 접시에 뭐가 있지?|आज क्या है?|ماذا في الطبق؟
againPlace|换个位置|Move|Mover|Déplacer|Versetzen|Mover|置き直す|다시 놓기|जगह बदलें|نقل
surfaceLost|慢慢移动手机，找回桌面|Move slowly to find the table|Mueve despacio el teléfono|Bouge doucement le téléphone|Handy langsam bewegen|Mova o celular devagar|ゆっくり動かしてね|천천히 움직여 주세요|फ़ोन धीरे हिलाएँ|حرّك الهاتف ببطء
tapTable|点一下空桌面，把我们放在这里。|Tap an empty spot on the table.|Toca un lugar libre en la mesa.|Touche un coin libre de la table.|Tippe eine freie Stelle an.|Toque num lugar livre na mesa.|机の空いた場所をタップしてね。|빈 곳을 눌러 주세요.|मेज़ की खाली जगह छुओ।|المس مكانًا فارغًا على الطاولة.
wash_swim|{name}，小手像两条小鱼。一起洗洗小手吧！|{name}, two little fish! Let’s wash our hands.|{name}, ¡dos pececitos! Vamos a lavarnos las manos.|{name}, deux petits poissons ! Lavons-nous les mains.|{name}, zwei kleine Fische! Waschen wir die Hände.|{name}, dois peixinhos! Vamos lavar as mãos.|{name}、両手がお魚みたい。おててを洗おう！|{name}, 두 손이 물고기 같아. 손 씻자!|{name}, दो नन्ही मछलियाँ! चलो हाथ धोएँ।|{name}، يدانا مثل سمكتين. لنغسل أيدينا!
wash_animals|{name}，小兔把玩具放好了。一起洗洗小爪子吧！|{name}, Bunny put the toys away. Let’s wash our paws!|{name}, Conejo ya guardó los juguetes. ¡A lavarnos las patitas!|{name}, Lapin a rangé ses jouets. Lavons nos pattes !|{name}, Hase hat aufgeräumt. Jetzt waschen wir die Pfoten!|{name}, o coelho guardou os brinquedos. Vamos lavar as patinhas!|{name}、うさぎさんがお片付けしたよ。手を洗おう！|{name}, 토끼가 장난감을 치웠어. 우리도 손 씻자!|{name}, खरगोश ने खिलौने रख दिए। अब हाथ धोएँ!|{name}، رتّب الأرنب ألعابه. لنغسل أيدينا!
wash_outdoors|{name}，小树也要喝水。我们去洗洗手吧！|{name}, trees need water too. Let’s wash our hands!|{name}, el árbol también necesita agua. ¡A lavarnos las manos!|{name}, l’arbre aussi a soif. Lavons-nous les mains !|{name}, der Baum hat auch Durst. Waschen wir die Hände!|{name}, a árvore também tem sede. Vamos lavar as mãos!|{name}、木ものどがかわいたね。手を洗いに行こう！|{name}, 나무도 물이 필요해. 손 씻으러 가자!|{name}, पेड़ को भी पानी चाहिए। चलो हाथ धोएँ!|{name}، الشجرة تحتاج إلى الماء أيضاً. لنغسل أيدينا!
wash_home|{name}，玩具先休息。我们洗洗手，再去看{guide}。|{name}, toys can rest. Let’s wash up and visit {guide}.|{name}, los juguetes descansan. Lavémonos las manos y vamos a ver a {guide}.|{name}, les jouets se reposent. Lavons-nous les mains avant de voir {guide}.|{name}, die Spielsachen ruhen sich aus. Hände waschen, dann zu {guide}!|{name}, os brinquedos vão descansar. Vamos lavar as mãos e ver {guide}.|{name}、おもちゃは休憩。手を洗って{guide}に会おう。|{name}, 장난감은 잠시 쉬자. 손 씻고 {guide}를 만나러 가자.|{name}, खिलौने आराम करें। हाथ धोकर {guide} से मिलें।|{name}، لترتح الألعاب. نغسل أيدينا ثم نزور {guide}.
wash_flowers|{name}，手指张开像小花。我们把指缝也洗一洗！|{name}, open your fingers like a flower. Wash between them too!|{name}, abre los dedos como una flor. ¡Lava entre ellos!|{name}, ouvre les doigts comme une fleur. Lave bien entre eux !|{name}, Finger auf wie eine Blume. Auch dazwischen waschen!|{name}, abra os dedos como uma flor. Lave entre eles também!|{name}、お花みたいに手を開こう。指の間も洗おうね！|{name}, 꽃처럼 손을 펴 봐. 손가락 사이도 씻자!|{name}, फूल की तरह उँगलियाँ खोलो। बीच में भी धोएँ!|{name}، افتح أصابعك مثل زهرة. لنغسل بينها أيضاً!
wash_bubbles|{name}，把小玩具放好。和我一起搓出泡泡吧！|{name}, put your toys away. Let’s make soapy bubbles!|{name}, guarda los juguetes. ¡Hagamos espuma con jabón!|{name}, range les jouets. Faisons mousser le savon !|{name}, räumen wir auf! Dann machen wir Seifenschaum.|{name}, guarde os brinquedos. Vamos fazer espuma com sabão!|{name}、おもちゃを片付けて、せっけんで泡を作ろう！|{name}, 장난감을 정리하고 비누 거품을 내 보자!|{name}, खिलौने रख दो। आओ साबुन से झाग बनाएँ!|{name}، نرتّب الألعاب ثم نصنع رغوة بالصابون!
pickWish|想先玩哪一个？|What shall we try?|¿Qué probamos?|On joue à quoi ?|Was spielen wir?|Vamos brincar de quê?|どれにする？|뭐 하고 놀까?|क्या खेलें?|ماذا نلعب؟`.split('\n').map(r=>{const [k,...v]=r.split('|');return [k,v]}));
 function tr(k,lang='zh-CN',params={}){
   const n=Math.max(0,Library.langCodes.indexOf(lang));
   const template=text.get(k)?.[n]||k;
   const val=window.MealTime?.adapt(template,lang)??template;
   return val.replace(/\{(\w+)\}/g,(_,id)=>String(params[id]??''));
 }
 function guide(p,lang){
   const c=Library.person(p.guide,'host');
   if(!c.id.startsWith('breakfast.'))return c.name;
   return lang==='zh-CN'?({elara:'艾岚',annabelle:'安贝儿',bree:'布梨',pip:'皮皮',posy:'桃桃',lili:'栗栗'}[c.rig]||c.name):c.rig[0].toUpperCase()+c.rig.slice(1);
 }
 function personalize(text,p,lang){
   return text.replaceAll('{guide}',guide(p,lang));
 }
 function phrase(k,p,lang,args={}){
   if(typeof k==='function')return k(lang);
   if(k==='washLine'){
     const personalized=['animals','swim','outdoors'].includes(p.interest)?'wash_'+p.interest:'washLine';
     k=[personalized,'wash_home','wash_flowers','wash_bubbles'][p.days%4]||personalized;
   }
   const food=(args.foods||[]).map(id=>Food.name(id,lang)).filter(Boolean).join(lang==='zh-CN'||lang==='ja-JP'?'、':lang==='ar'?'، ':', ');
   return tr(k,lang,{name:p.nickname,guide:guide(p,lang),n:p.days,food,...args});
 }
 function storyName(s,locale){
   if(!s)return tr('visit',locale);
   if(s.motion==='swim')return tr('swim',locale);
   const n=Library.route.indexOf(s.id)+1;
   if(s.locale===locale)return s.title;
   if(n){
     if([5,8,11,14].includes(n))return tr(s.motion,locale);
     return tr('first'+n,locale);
   }
   if(s.translations?.[locale])return s.translations[locale].split(/(?<=[。？！।.!?؟])\s*/u)[0]||s.translations[locale];
   return tr('story',locale);
 }
 function storyWords(s,locale,p={}){
   const words=storyLine(s,locale,p);
   return s?.id.startsWith('breakfast.')?personalize(words,p,locale):words;
 }
 function storyLine(s,locale,p){
   if(!s)return phrase('bookReady',p,locale);
   if(s.locale===locale)return s.line;
   if(s.translations?.[locale])return s.translations[locale];
   if(s.motion==='swim')return tr('swim',locale);
   const n=Library.route.indexOf(s.id)+1;
   if([1,5,8,11,14].includes(n))return tr('s'+n,locale);
   return tr('show',locale)+' '+storyName(s,locale)+'.';
 }
 return {tr,phrase,languages,guide,personalize,storyName,storyWords};
})();
