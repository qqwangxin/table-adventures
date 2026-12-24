'use strict';
// Bind a visit to the device's local civil time, never a UTC or server clock.
window.MealTime=(()=>{
 const slot=(date=new Date())=>{
   const h=date.getHours();
   return h>=4&&h<11?'breakfast':h>=11&&h<17?'lunch':'dinner';
 };
 let active=slot();
 const property=key=>key+(active==='lunch'?'Lunch':active==='dinner'?'Dinner':'');
 // Only built-in templates are adapted. Names, family scripts and stories stay verbatim.
 const forms={
  'zh-CN':[['早上好','中午好','晚上好'],['今天早上','今天中午','今天傍晚'],['早饭','午饭','晚饭'],['早餐','午餐','晚餐']],
  'en-US':[['Good morning','Good afternoon','Good evening'],['Breakfast','Lunch','Dinner'],['breakfast','lunch','dinner']],
  'es-MX':[['Buenos días','Buenas tardes','Buenas noches'],['Desayunamos','Almorzamos','Cenamos'],['Desayunemos','Almorcemos','Cenemos'],['desayunar','almorzar','cenar'],['el desayuno','el almuerzo','la cena'],['Desayuno','Almuerzo','Cena'],['desayuno','almuerzo','cena']],
  'fr-FR':[['Bonjour','Bonjour','Bonsoir'],['Le matin','À midi','Le soir'],['Ce matin','À midi','Ce soir'],['Petit déj','Déjeuner','Dîner'],['petit déjeuner','déjeuner','dîner']],
  'de-DE':[['Guten Morgen','Guten Tag','Guten Abend'],['Frühstücken wir','Essen wir zu Mittag','Essen wir zu Abend'],['Frühstück','Mittagessen','Abendessen']],
  'pt-BR':[['Bom dia','Boa tarde','Boa noite'],['tomar café da manhã','almoçar','jantar'],['tomar café','almoçar','jantar'],['Café da manhã','Almoço','Jantar'],['café da manhã','almoço','jantar'],['café','almoço','jantar']],
  'ja-JP':[['おはよう','こんにちは','こんばんは'],['朝ごはん','お昼ごはん','晩ごはん']],
  'ko-KR':[['좋은 아침이야','안녕','좋은 저녁이야'],['좋은 아침','안녕','좋은 저녁'],['아침','점심','저녁']],
  'hi-IN':[['सुप्रभात','नमस्ते','शुभ संध्या'],['नाश्ता','दोपहर का खाना','रात का खाना'],['नाश्ते','दोपहर के खाने','रात के खाने']],
  ar:[['صباح الخير','مرحبًا','مساء الخير'],['الفطور','الغداء','العشاء'],['فطورك','غداءك','عشاءك']]
 };
 function adapt(text,lang){
   if(active==='breakfast')return text;
   for(const form of forms[lang]||[])text=text.replaceAll(form[0],form[active==='lunch'?1:2]);
   return text;
 }
 const greetings=[
   '嗨，{name}！我是{guide}。看看我，我也在向你挥手呢！','Hey, {name}! It’s {guide}. I’m waving right back at you!',
   '¡Hola, {name}! Soy {guide}. ¡Te saludo con la mano!','Coucou {name} ! C’est {guide}. Je te fais un signe de la main !',
   'Hallo {name}! Hier ist {guide}. Ich winke dir zurück!','Oi, {name}! Aqui é {guide}. Estou dando tchauzinho pra você!',
   '{name}、やっほー！{guide}だよ。手を振り返すね！','{name}, 안녕! 나는 {guide}야. 나도 손을 흔들게!',
   'हैलो {name}! मैं {guide} हूँ। देखो, मैं भी हाथ हिला रही हूँ!','أهلًا يا {name}! أنا {guide}. ألوّح لك أيضًا!'
 ];
 const hello=(p,lang)=>greetings[Math.max(0,Library.langCodes.indexOf(lang))].replace(/\{(name|guide)\}/g,(_,k)=>k==='name'?p.nickname:Words.guide(p,lang));
 return {slot,property,adapt,hello,get active(){return active},refresh(){active=slot()}};
})();
