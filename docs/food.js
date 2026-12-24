'use strict';
window.Food=(()=>{
const rows=`egg|鸡蛋|egg|huevo|œuf|Ei|ovo|卵|달걀|अंडा|بيض
berry|黑莓|blackberries|moras|mûres|Brombeeren|amoras|ブラックベリー|블랙베리|ब्लैकबेरी|توت أسود
bread|面包|toast|pan tostado|pain grillé|Toast|torrada|トースト|토스트|टोस्ट|خبز محمص
jam|果酱|jam|mermelada|confiture|Marmelade|geleia|ジャム|잼|जैम|مربى
sausage|香肠|sausage|salchicha|saucisse|Würstchen|salsicha|ソーセージ|소시지|सॉसेज|نقانق
greens|西兰花|broccoli|brócoli|brocoli|Brokkoli|brócolis|ブロッコリー|브로콜리|ब्रोकोली|بروكلي
tofu|豆腐|tofu|tofu|tofu|Tofu|tofu|豆腐|두부|टोफू|توفو
milk|牛奶|milk|leche|lait|Milch|leite|牛乳|우유|दूध|حليب
congee|白粥|rice porridge|gachas de arroz|bouillie de riz|Reisbrei|mingau de arroz|おかゆ|흰죽|चावल का दलिया|عصيدة الأرز
bao|包子|steamed buns|pan al vapor|brioche vapeur|Dampfbrötchen|pão recheado|中華まん|찐빵|भरवाँ बन|خبز محشو
banana|香蕉|banana|plátano|banane|Banane|banana|バナナ|바나나|केला|موز
yogurt|酸奶|yogurt|yogur|yaourt|Joghurt|iogurte|ヨーグルト|요거트|दही|زبادي
fish|鱼肉|fish|pescado|poisson|Fisch|peixe|魚|생선|मछली|سمك
tomato|番茄|tomato|tomate|tomate|Tomate|tomate|トマト|토마토|टमाटर|طماطم
noodles|面条|noodles|fideos|nouilles|Nudeln|macarrão|めん|국수|नूडल्स|معكرونة
strawberry|草莓|strawberries|fresas|fraises|Erdbeeren|morangos|いちご|딸기|स्ट्रॉबेरी|فراولة
soy|豆浆|soy milk|leche de soya|lait de soja|Sojamilch|leite de soja|豆乳|두유|सोया दूध|حليب الصويا
cheese|奶酪|cheese|queso|fromage|Käse|queijo|チーズ|치즈|पनीर|جبن
pudding|豆花|tofu pudding|flan de soya|tofu soyeux|Tofupudding|pudim de soja|豆花|순두부|सोया पुडिंग|بودينغ الصويا
redbean|红豆泥|red bean purée|puré de frijol rojo|purée de haricots rouges|Bohnenmus|purê de feijão|あんこ|팥앙금|राजमा प्यूरी|هريس الفاصوليا
rice|米饭|rice|arroz|riz|Reis|arroz|ごはん|밥|चावल|أرز
mantou|馒头|plain steamed bread|pan al vapor|pain vapeur|Mantou|pão no vapor|蒸しパン|만터우|सादा बन|خبز بالبخار
oats|燕麦|oatmeal|avena|flocons d’avoine|Haferflocken|aveia|オートミール|오트밀|ओट्स|شوفان
dumpling|饺子|dumplings|empanadillas|raviolis|Teigtaschen|guioza|ぎょうざ|만두|मोमो|فطائر محشوة
carrot|胡萝卜|carrot|zanahoria|carotte|Karotte|cenoura|にんじん|당근|गाजर|جزر
pumpkin|南瓜|pumpkin|calabaza|citrouille|Kürbis|abóbora|かぼちゃ|호박|कद्दू|يقطين
potato|土豆|potato|papa|pomme de terre|Kartoffel|batata|じゃがいも|감자|आलू|بطاطس
bokchoy|青菜|leafy greens|verduras|légumes verts|Blattgemüse|verduras|青菜|잎채소|हरी सब्ज़ी|خضراوات ورقية
cucumber|黄瓜|cucumber|pepino|concombre|Gurke|pepino|きゅうり|오이|खीरा|خيار
corn|玉米泥|mashed corn|puré de maíz|purée de maïs|Maisbrei|purê de milho|コーンペースト|옥수수 퓌레|मकई प्यूरी|هريس الذرة
pear|梨|pear|pera|poire|Birne|pera|なし|배|नाशपाती|كمثرى
apple|苹果|apple|manzana|pomme|Apfel|maçã|りんご|사과|सेब|تفاح
blueberry|蓝莓|blueberries|arándanos|myrtilles|Heidelbeeren|mirtilos|ブルーベリー|블루베리|ब्लूबेरी|توت أزرق
mango|芒果|mango|mango|mangue|Mango|manga|マンゴー|망고|आम|مانجو
kiwi|猕猴桃|kiwi|kiwi|kiwi|Kiwi|kiwi|キウイ|키위|कीवी|كيوي
chicken|鸡肉|chicken|pollo|poulet|Hähnchen|frango|鶏肉|닭고기|चिकन|دجاج
shrimp|虾|shrimp|camarón|crevette|Garnele|camarão|えび|새우|झींगा|جمبري
beef|牛肉|beef|carne de res|bœuf|Rindfleisch|carne bovina|牛肉|소고기|गोमांस|لحم بقر
mince|肉末|minced meat|carne molida|viande hachée|Hackfleisch|carne moída|ひき肉|다진 고기|कीमा|لحم مفروم
meatballs|肉丸|meatballs|albóndigas|boulettes|Fleischbällchen|almôndegas|肉団子|미트볼|कोफ्ते|كرات اللحم
floss|肉松|meat floss|carne seca desmenuzada|viande séchée|Fleischwolle|carne desfiada|肉でんぶ|육송|मांस का चूरा|لحم مجفف
avocado|牛油果泥|mashed avocado|aguacate|purée d’avocat|Avocadomus|purê de abacate|アボカド|아보카도|एवोकाडो|أفوكادو مهروس
custard|蒸蛋|steamed egg|huevo al vapor|œuf vapeur|Eierstich|ovo no vapor|茶碗蒸し|달걀찜|भाप में पका अंडा|بيض بالبخار
savory|肉粥|meat porridge|arroz con carne|bouillie à la viande|Fleischbrei|mingau com carne|肉がゆ|고기죽|मांस का दलिया|عصيدة باللحم
soup|蔬菜汤|vegetable soup|sopa de verduras|soupe de légumes|Gemüsesuppe|sopa de legumes|野菜スープ|채소 수프|सब्ज़ी का सूप|حساء الخضار
omelet|蛋饼|omelet|omelet|omelette|Omelett|omelete|卵焼き|달걀말이|ऑमलेट|عجة
wonton|馄饨|wontons|wantán|wontons|Wan Tan|wonton|ワンタン|완탕|वॉन्टन|وونتون
pancake|松饼|pancakes|panqueques|pancakes|Pfannkuchen|panquecas|パンケーキ|팬케이크|पैनकेक|فطائر
friedrice|蛋炒饭|egg fried rice|arroz frito con huevo|riz sauté à l’œuf|Eierreis|arroz frito com ovo|卵チャーハン|달걀볶음밥|अंडे वाला फ्राइड राइस|أرز مقلي بالبيض
tomatoegg|番茄炒蛋|tomato and eggs|huevos con tomate|œufs à la tomate|Rührei mit Tomaten|ovos com tomate|トマト卵炒め|토마토 달걀볶음|टमाटर और अंडा|بيض بالطماطم
beefnoodles|牛肉面|beef noodle soup|fideos con res|nouilles au bœuf|Rindernudelsuppe|macarrão com carne|牛肉麺|우육면|बीफ़ नूडल सूप|حساء نودلز باللحم
chowmein|炒面|chow mein|fideos salteados|nouilles sautées|Bratnudeln|macarrão frito|焼きそば|볶음면|चाउमीन|نودلز مقلية
steamedfish|清蒸鱼|steamed fish|pescado al vapor|poisson vapeur|gedämpfter Fisch|peixe no vapor|蒸し魚|생선찜|भाप में पकी मछली|سمك على البخار
ribs|排骨|pork ribs|costillas|travers de porc|Rippchen|costelinha|スペアリブ|돼지갈비|पोर्क रिब्स|أضلاع لحم
braisedpork|红烧肉|braised pork|cerdo estofado|porc braisé|Schweineschmorbraten|porco ensopado|豚の角煮|홍샤오러우|ब्रेज़्ड पोर्क|لحم خنزير مطهو ببطء
stirfry|清炒时蔬|stir-fried vegetables|verduras salteadas|légumes sautés|Pfannengemüse|legumes salteados|野菜炒め|채소볶음|तली सब्ज़ियाँ|خضار مقلّبة
mushroom|蘑菇|mushrooms|champiñones|champignons|Pilze|cogumelos|きのこ|버섯|मशरूम|فطر
sweetpotato|红薯|sweet potato|camote|patate douce|Süßkartoffel|batata-doce|さつまいも|고구마|शकरकंद|بطاطا حلوة
cauliflower|花菜|cauliflower|coliflor|chou-fleur|Blumenkohl|couve-flor|カリフラワー|콜리플라워|फूलगोभी|قرنبيط
spareribsoup|排骨汤|pork rib soup|sopa de costilla|soupe de travers de porc|Rippchensuppe|sopa de costela|スペアリブスープ|갈비탕|रिब सूप|شوربة أضلاع
eggdrop|蛋花汤|egg drop soup|sopa de huevo|soupe aux œufs|Eierblumensuppe|sopa de ovo|かき玉汁|달걀국|अंडे का सूप|حساء البيض
scallion|葱油饼|scallion pancake|tortita de cebollín|galette à la ciboule|Frühlingszwiebelpfannkuchen|panqueca de cebolinha|ねぎ餅|파전|हरे प्याज़ का पैनकेक|فطيرة بصل أخضر
ricevermicelli|米粉|rice noodles|fideos de arroz|vermicelles de riz|Reisnudeln|macarrão de arroz|ビーフン|쌀국수|चावल के नूडल्स|شعيرية الأرز
shumai|烧卖|shumai|siu mai|siu mai|Siu Mai|siu mai|シュウマイ|슈마이|शुमाई|شوماي
spaghetti|番茄意面|spaghetti with tomato sauce|espagueti con tomate|spaghettis à la tomate|Spaghetti mit Tomatensoße|espaguete ao tomate|トマトパスタ|토마토 스파게티|टमाटर स्पेगेटी|سباغيتي بالطماطم
pizza|披萨|pizza|pizza|pizza|Pizza|pizza|ピザ|피자|पिज़्ज़ा|بيتزا
burger|汉堡|burger|hamburguesa|burger|Burger|hambúrguer|ハンバーガー|햄버거|बर्गर|برغر
sandwich|三明治|sandwich|sándwich|sandwich|Sandwich|sanduíche|サンドイッチ|샌드위치|सैंडविच|شطيرة
roastchicken|烤鸡|roast chicken|pollo asado|poulet rôti|Brathähnchen|frango assado|ローストチキン|구운 닭|भुना चिकन|دجاج مشوي
mashedpotato|土豆泥|mashed potatoes|puré de papa|purée de pommes de terre|Kartoffelpüree|purê de batata|マッシュポテト|으깬 감자|मसले आलू|بطاطا مهروسة
salad|蔬菜沙拉|salad|ensalada|salade|Salat|salada|サラダ|샐러드|सलाद|سلطة
salmon|三文鱼|salmon|salmón|saumon|Lachs|salmão|サーモン|연어|सैल्मन|سلمون
steak|牛排|steak|bistec|steak|Steak|bife|ステーキ|스테이크|स्टेक|شريحة لحم
tomatosoup|番茄汤|tomato soup|sopa de tomate|soupe de tomate|Tomatensuppe|sopa de tomate|トマトスープ|토마토 수프|टमाटर सूप|شوربة طماطم
macaroni|芝士通心粉|mac and cheese|macarrones con queso|macaronis au fromage|Käsemakkaroni|macarrão com queijo|チーズマカロニ|맥앤치즈|चीज़ मैकरोनी|معكرونة بالجبن
taco|墨西哥卷饼|taco|taco|taco|Taco|taco|タコス|타코|टाको|تاكو
waffle|华夫饼|waffle|waffle|gaufre|Waffel|waffle|ワッフル|와플|वॉफल|وافل
croissant|牛角包|croissant|cruasán|croissant|Croissant|croissant|クロワッサン|크루아상|क्रोइसाँ|كرواسون
cereal|麦片|cereal|cereal|céréales|Müsli|cereal|シリアル|시리얼|सीरियल|حبوب الإفطار
orange|橙子|orange|naranja|orange|Orange|laranja|オレンジ|오렌지|संतरा|برتقال`.split('\n').map(s=>s.split('|'));
const byId=new Map(rows.map(([key,...names])=>[key,names]));
const ids=Array.from(byId.keys());
// Number of visible pieces or servings on the companion's plate. Never child intake.
const counts=new Map(Object.entries({
  bread:2,sausage:3,berry:3,blueberry:10,strawberry:2,tofu:5,cheese:5,mango:5,
  kiwi:3,cucumber:3,shrimp:3,dumpling:3,pancake:3,omelet:3,beef:4,chicken:4,
  meatballs:4,bokchoy:5,congee:3,redbean:3,yogurt:3,rice:3,pudding:3,oats:3,
  noodles:3,corn:3,mince:3,floss:3,avocado:3,custard:3,savory:3,soup:3,wonton:3,
  milk:3,soy:3,jam:3,
  friedrice:3,tomatoegg:3,beefnoodles:3,chowmein:3,steamedfish:3,ribs:3,braisedpork:4,stirfry:3,
  mushroom:3,sweetpotato:3,cauliflower:3,spareribsoup:3,eggdrop:3,scallion:3,ricevermicelli:3,shumai:3,
  spaghetti:3,pizza:3,burger:1,sandwich:2,roastchicken:2,mashedpotato:3,salad:3,salmon:3,
  steak:3,tomatosoup:3,macaroni:3,taco:2,waffle:2,croissant:2,cereal:3,orange:4
}));
const servings=id=>counts.get(id)??(byId.has(id)?1:0);
const remaining=(id,taken=0)=>servings(id)-Math.min(servings(id),Number.isSafeInteger(taken)&&taken>0?taken:0);
const name=(id,locale='zh-CN')=>byId.get(id)?.[Math.max(0,Library.langCodes.indexOf(locale))]||'';
const quick={
  breakfast:'egg berry bread jam sausage congee bao milk pancake waffle cereal yogurt soy scallion shumai croissant',
  lunch:'rice tomatoegg noodles chicken friedrice sandwich dumpling greens beefnoodles tofu chowmein salad pizza burger carrot apple',
  dinner:'rice steamedfish stirfry soup salmon mashedpotato roastchicken greens ribs braisedpork bokchoy eggdrop steak spaghetti shrimp pumpkin'
};
function tables(p,slot='breakfast'){
  const pinned=slot==='lunch'?p.pinnedLunch:slot==='dinner'?p.pinnedDinner:p.pinned;
  return Array.from(new Set([...(pinned||[]),...quick[slot].split(' ')])).slice(0,16);
}
const aliases={tomatoegg:'番茄炒鸡蛋 西红柿炒鸡蛋 西红柿炒蛋',tomato:'西红柿',egg:'煎蛋 水煮蛋 荷包蛋',stirfry:'炒青菜 炒蔬菜 炒菜',greens:'西蓝花 broccoli',chowmein:'炒面条 fried noodles',beefnoodles:'牛肉汤面',congee:'稀饭',sweetpotato:'地瓜 番薯',shumai:'烧麦',spaghetti:'意大利面 意大利粉 pasta',bread:'吐司 toast bread',salmon:'鲑鱼',scallion:'葱花饼',macaroni:'芝士通心面',soy:'豆奶',croissant:'可颂',mushroom:'香菇',cauliflower:'菜花',potato:'马铃薯',salad:'色拉',ricevermicelli:'米线',pizza:'比萨',rice:'白饭 白米饭'};
const matches=(id,query)=>[...byId.get(id),aliases[id]||''].some(s=>s.toLowerCase().includes(query.toLowerCase()));
const groups=['egg milk soy cheese tofu yogurt pudding redbean','bread congee rice noodles bao mantou oats dumpling mashedpotato sweetpotato scallion ricevermicelli waffle croissant cereal','greens tomato carrot pumpkin potato bokchoy cucumber corn mushroom cauliflower stirfry salad','berry banana strawberry pear apple blueberry mango kiwi orange','sausage chicken fish shrimp beef mince meatballs floss ribs steamedfish braisedpork salmon steak roastchicken','jam avocado custard savory soup omelet wonton pancake friedrice tomatoegg beefnoodles chowmein spareribsoup eggdrop shumai spaghetti pizza burger sandwich tomatosoup macaroni taco'].map(s=>s.split(' '));
const intros={
egg:'蛋黄像个小太阳。鸡蛋里的蛋白质，帮我们的身体慢慢长大。',berry:'黑莓身上有一颗颗小圆点，像一群朋友抱在一起。',bread:'面包里有好多小气孔。面包能给我们玩耍的力气。',jam:'果酱是水果做的，薄薄抹一点就能尝到它的甜味。',sausage:'这几条细细的香肠，像小火车的铁轨。',greens:'西兰花像一棵小树。仔细看，树顶上还有好多小花苞。',milk:'牛奶里的钙能帮助我们的骨头和牙齿生长。',banana:'香蕉弯弯的，像小鸭坐的一条船。',tofu:'豆腐是用大豆做的，里面也有蛋白质。',fish:'鱼肉能给我们蛋白质。先让大人仔细看看有没有小刺。',pancake:'松饼一层一层，像小小的楼梯。',blueberry:'蓝莓的小帽子，像不像一朵小小的星星？',carrot:'胡萝卜里的胡萝卜素可以变成维生素 A，帮眼睛好好工作。'};
Object.assign(intros,{
 congee:'白粥是米粒和水一起煮出来的。看，米粒吸了水，变得胖乎乎的。',bao:'包子头顶有一圈小褶子。掰开来，里面藏着什么馅儿呀？',
 yogurt:'酸奶是牛奶发酵做的。它有蛋白质和钙，也会给小勺子穿上一件白外套。',tomato:'番茄里面有很多汁，切开就能看见一格一格的小房间。',noodles:'面条长长弯弯的。里面的淀粉，是身体活动时能用的能量。',
 strawberry:'草莓外面有许多小点点。它还含有维生素 C，帮助身体利用食物里的铁。',soy:'大豆磨一磨，煮熟了就有豆浆。植物里也有蛋白质哦。',cheese:'奶酪是用奶做的，有的能切成三角形。里面的钙也能帮骨头慢慢长大。',
 pudding:'大豆还能变成嫩嫩的豆花。小勺子轻轻一碰，豆花就晃悠悠。',redbean:'红豆煮软再压一压，就能变成红豆泥。豆子里还有膳食纤维。',rice:'一粒米，许多粒米。米饭能给我们走路和玩耍的力气。',
 mantou:'馒头里的小气泡，给面团撑开一个个小房间。',oats:'燕麦煮过会变得软软的。它里面的膳食纤维能帮小肚子工作。',dumpling:'饺子边上的小褶子，是两片面皮捏在一起的小手印。',
 pumpkin:'南瓜的橙色里藏着胡萝卜素，身体能把它变成维生素 A。',potato:'土豆是长在泥土里的。土豆里的淀粉可以给我们活动的能量。',bokchoy:'青菜的叶子薄，菜梗厚。你觉得哪一边的绿色更深？',
 cucumber:'黄瓜里有好多水，切面上有一颗颗浅色的籽。',corn:'金黄色的玉米压成泥，还是金黄色的。它能给我们玩耍的能量。',pear:'梨里面有小小的颗粒，像藏了一点点细沙。闻起来是什么味道？',apple:'苹果切开以后，果肉遇到空气，颜色会一点点变深。',
 mango:'芒果黄黄的，闻起来有香味。和小鸭的肚子像不像？',kiwi:'猕猴桃的小黑点排了一圈，像小朋友们围着操场。',chicken:'鸡肉撕开能看见一条条细丝。鸡肉里的蛋白质能帮身体修补和生长。',
 shrimp:'虾煮熟后会弯起来，像一弯月亮。里面也有蛋白质。',beef:'牛肉里有铁，身体用它帮助血液把氧气送到各个地方。',mince:'大块的肉切小再切小，就变成了肉末。你能看见它藏在哪里吗？',meatballs:'肉丸切开以后可以看看里面。先让大人分成安全的小块。',floss:'肉松是肉做的，蓬蓬松松的，像一朵浅棕色的小云。',avocado:'牛油果压成了绿色的泥。里面的脂肪能给身体提供能量。',custard:'鸡蛋和水一起蒸，变成了滑滑的蒸蛋，里面还有蛋白质。',savory:'米粒和肉末在一碗粥里见面了。米饭给我们能量，肉里有蛋白质。',soup:'不同颜色的蔬菜在汤里碰面了。先请大人看看烫不烫。',omelet:'蛋饼平平的，卷起来像一条小毯子。鸡蛋里有帮助身体长大的蛋白质。',wonton:'馄饨外面那层薄薄的皮，把馅儿包在中间，像一个小口袋。'
});
Object.assign(intros,{
 friedrice:'米粒和鸡蛋在锅里翻跟头。找找看，哪一粒穿上了金色外套？',tomatoegg:'红番茄和黄鸡蛋挤在一起，蛋里有帮助身体长大的蛋白质。',
 beefnoodles:'面条弯弯的，像条小河。牛肉里的铁能帮助血液运送氧气。',chowmein:'面条和蔬菜一起在锅里跳舞。你找到绿色了吗？',
 steamedfish:'水变成热热的蒸汽，把鱼蒸熟了。请大人先帮忙仔细挑刺。',ribs:'排骨上有肉也有骨头。让大人把肉拆下来，切成小块。',
 braisedpork:'肉块慢慢炖，颜色一点点变深，香味也飘出来了。',stirfry:'菜叶一热就变小了。蔬菜里有帮肚子忙的膳食纤维。',
 mushroom:'蘑菇戴着小圆帽。它和花草不一样，是真菌家族的一员。',sweetpotato:'红薯躲在土里长大。切开看，里面是什么颜色呢？',
 cauliflower:'白白的花菜像一朵云，小小的花球挤在一起。',spareribsoup:'排骨汤里冒着小泡泡。先请大人去掉骨头，等汤凉一点。',
 eggdrop:'鸡蛋在汤里散开，变成了许多轻轻飘着的小花。',scallion:'葱油饼里藏着小绿点，你闻到葱的香味了吗？',
 ricevermicelli:'米粒磨成粉，可以做成细细长长的米粉。',shumai:'烧卖的面皮捏出了小裙边，顶上露出一点点馅。',
 spaghetti:'番茄酱把意面染成了红色。面里的淀粉给我们活动的能量。',pizza:'一张圆圆的披萨，分开后变成了一个个小三角。',
 burger:'两块面包中间藏着好多层，你看见几种颜色？',sandwich:'两片面包像一本书，夹着一页一页不同颜色的馅。',
 roastchicken:'鸡肉里有蛋白质。请大人去掉骨头，把肉撕成小条。',mashedpotato:'土豆煮软再压一压，就变成了软绵绵的小山。',
 salad:'这一盘像小花园，看看有几种颜色的叶子。',salmon:'三文鱼的肉是橙粉色的，里面有蛋白质。让大人先挑好鱼刺。',
 steak:'牛肉里有铁。请大人帮忙把肉切成好嚼的小块。',tomatosoup:'番茄煮成汤，碗里就有了一片红色的小湖。',
 macaroni:'通心粉中间有小洞，像一条条小隧道。',taco:'薄饼折起来像一条小船，里面坐着哪些小乘客？',
 waffle:'华夫饼上有一格一格的小窗户，你找到一格了吗？',croissant:'牛角包像月亮。掰开看，里面藏着薄薄的好多层。',
 cereal:'麦片泡进牛奶里，慢慢变软了。你听过它刚倒进去的声音吗？',orange:'橙子里面住着一瓣一瓣的小月亮，还有维生素 C。'
});
const notes=[
 'Protein helps our bodies grow.|Las proteínas ayudan al cuerpo a crecer.|Les protéines aident le corps à grandir.|Eiweiß hilft dem Körper beim Wachsen.|A proteína ajuda o corpo a crescer.|たんぱくしつは からだが そだつ おてつだいを するよ。|단백질은 몸이 자라도록 도와줘.|प्रोटीन शरीर को बढ़ने में मदद करता है।|يساعد البروتين أجسامنا على النموّ.',
 'This gives us energy to play.|Nos da energía para jugar.|Ça donne de l’énergie pour jouer.|Das gibt uns Energie zum Spielen.|Isso dá energia pra brincar.|あそぶ ちからに なるよ。|놀 때 쓸 힘을 줘.|इससे खेलने की ताकत मिलती है।|يمنحنا طاقة للّعب.',
 'Vegetables have fiber that helps our tummies.|La fibra de las verduras ayuda a la pancita.|Les fibres des légumes aident notre ventre.|Die Ballaststoffe im Gemüse helfen unserem Bauch.|As fibras dos legumes ajudam a barriga.|やさいの せんいが おなかを たすけるよ。|채소의 식이 섬유는 배를 도와줘.|सब्ज़ियों का रेशा पेट की मदद करता है।|تساعد ألياف الخضار بطوننا.',
 'What color do you see in this fruit?|¿Qué color ves en esta fruta?|De quelle couleur est ce fruit ?|Welche Farbe hat das Obst?|Que cor você vê nesta fruta?|くだものは なにいろかな？|과일에서 무슨 색이 보여?|इस फल का रंग कैसा है?|ما لون هذه الفاكهة؟',
 'What does it smell like today?|¿A qué huele hoy?|Quelle odeur sens-tu ?|Wie duftet das heute?|Que cheirinho tem hoje?|どんな においが するかな？|어떤 냄새가 나니?|आज कैसी खुशबू है?|ما رائحتها اليوم؟',
 'The yolk looks like the sun. Eggs have protein to help us grow.|La yema es un sol. El huevo tiene proteínas que nos ayudan a crecer.|Le jaune ressemble au soleil. Les protéines de l’œuf nous aident à grandir.|Das Eigelb sieht aus wie die Sonne. Protein hilft beim Wachsen.|A gema parece o sol. A proteína do ovo ajuda a crescer.|きみは おひさまみたい。たまごの たんぱくしつは からだを そだてるよ。|노른자는 해 같아. 달걀 단백질은 몸이 자라도록 도와줘.|पीला भाग सूरज जैसा है। अंडे का प्रोटीन शरीर को बढ़ने में मदद करता है।|صفار البيض يشبه الشمس. بروتين البيض يساعدنا على النموّ.',
 'Calcium helps our teeth and bones.|El calcio ayuda a los dientes y huesos.|Le calcium aide nos dents et nos os.|Kalzium hilft Zähnen und Knochen.|O cálcio ajuda os dentes e os ossos.|カルシウムは はと ほねを たすけるよ。|칼슘은 이와 뼈를 도와줘.|कैल्शियम दाँतों और हड्डियों की मदद करता है।|يساعد الكالسيوم أسناننا وعظامنا.',
 'Can you see all the tiny bumps?|¿Ves las bolitas juntas?|Tu vois toutes les petites boules ?|Siehst du die vielen kleinen Kugeln?|Consegue ver as bolinhas?|ちいさな つぶつぶが みえる？|작은 알갱이들이 보여?|छोटे छोटे दाने दिखते हैं?|هل ترى الحبّات الصغيرة؟'
].map(v=>v.split('|'));
function fact(id,locale='zh-CN'){
  if(!byId.has(id))return '';
  if(locale==='zh-CN')return intros[id];
  const group=groups.findIndex(g=>g.includes(id));
  const n=({egg:5,milk:6,yogurt:6,cheese:6,berry:7,sausage:4,floss:4,custard:0,omelet:0,savory:1,potato:1,pancake:1})[id]??[0,1,2,3,0,4][group];
  const title=name(id,locale);
  return title[0].toLocaleUpperCase(locale)+title.slice(1)+(locale==='ja-JP'?'。':locale==='hi-IN'?'। ':'. ')+notes[n][Math.max(0,Library.langCodes.indexOf(locale)-1)];
}
return {byId,ids,name,tables,matches,groups,fact,servings,remaining};
})();

