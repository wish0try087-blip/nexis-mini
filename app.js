const $=s=>document.querySelector(s), view=$('#view'), modal=$('dialog')
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
// Eight equally spaced teeth and a circular hub in the 24 × 24 navigation grid.
function gearPath(){
 const points=[]
 for(let i=0;i<8;i++){
  for(const [offset,r] of [[-14,8],[-8,10.5],[8,10.5],[14,8]]){
   const angle=(45*i+offset)*Math.PI/180
   points.push((12+r*Math.cos(angle)).toFixed(2)+' '+(12+r*Math.sin(angle)).toFixed(2))
  }
 }
 return 'M'+points.join('L')+'ZM15.5 12a3.5 3.5 0 1 1-7 0a3.5 3.5 0 1 1 7 0Z'
}
const paths={
 star:'M12 2.8 15 9l6.8 1-4.9 4.8 1.2 6.7L12 18.3l-6.1 3.2 1.2-6.7L2.2 10 9 9Z',
 morning:'M2 17h20M6 20h12M6 17a6 6 0 0 1 12 0M12 3v4M3 8l3 3m15-3-3 3',
 boost:'M12 21v-7C12 6 19 5 22 5c0 7-5 10-10 10M12 17C12 10 5 9 2 9c0 5 4 8 10 8',
 content:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 14h2m4 0h2m-8 3h2',
 trends:'M3 17l7-7 4 4 7-9m-6 0h6v6',
 habit:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5L21 3m-4 0v4h4',
 remind:'M5 16v-6a7 7 0 0 1 14 0v6l2 2H3zm5 5h4',
 study:'M2 5q5-2 10 1 5-3 10-1v14q-5-2-10 1-5-3-10-1zM12 6v14',
 budget:'M20 6H5a2 2 0 0 1 0-4h13v4M3 4v15q0 2 2 2h15V6m1 5h-5a2 2 0 0 0 0 5h5z',
 plan:'M3 6l2 2 3-4m3 2h10M3 13l2 2 3-4m3 2h10M3 20l2 2 3-4m3 2h10',
 talk:'M12 21C9 18 2 14 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 6-7 10-10 13z',
 code:'M7 6l-5 6 5 6m10-12 5 6-5 6m-3-15-4 18',
 rewrite:'M4 15 17 2l5 5L9 20l-6 1zM14 5l5 5M14 21h7',
 down:'M6 9l6 6 6-6',right:'M9 5l7 7-7 7',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',

home:'M3 10L12 2L21 10V21H15V14H9V21H3Z',
discover:'M12 2A10 10 0 1 1 11.99 2ZM16 8L10 10L8 16L14 14Z',chat:'M5 18V22L10 18H18Q22 18 22 14V7Q22 3 18 3H6Q2 3 2 7V14Q2 18 5 18Z',
studio:'M12 1Q13 11 23 12Q13 13 12 23Q11 13 1 12Q11 11 12 1Z',
gallery:'M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM3 17L9 11L14 16L17 13L21 17M15 8h.1',
settings:gearPath(),
pencil:'M4 16L16 4L20 8L8 20L3 21ZM14 6L18 10',
plus:'M12 3V21M3 12H21',send:'M12 21V3M4 11L12 3L20 11',arrow:'M3 12H21M13 4L21 12L13 20',
gift:'M4 10V22H20V10M2 6H22V10H2ZM12 6V22M12 6C1 7 5 -5 12 6C19 -5 23 7 12 6',
play:'M7 4L20 12L7 20Z',close:'M5 5L19 19M5 19L19 5'}
const icon=k=>`<svg viewBox="0 0 24 24" fill="${k=='play'?'white':'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`
const btn=(a,t,c='',id='')=>`<button class="${c}" data-a="${a}" data-id="${esc(id)}">${t}</button>`
const headers={}
const sample={"p": {"name": "Некси", "lang": "ru", "nickname": "", "color": "#ff842c", "accent": "#ff842c", "shape": "square", "gear": "Наушники", "tone": "Адаптивный", "owned": ["Наушники", "Без аксессуаров", "Очки"], "streak": 0, "day": "", "pos": [0, 0], "tiers": {"minimax-m3": "Free", "glm-5-3-flash": "Free", "gpt-6-luna": "Free", "deepseek-v4-flash": "Free", "deepseek-v4-flash-vision": "Free", "deepseek-v4-1-flash": "Free", "claude-haiku-5-5": "Pro", "gpt-6-astra": "Pro", "claude-sonnet-5-5": "Pro", "qwen-3-8-max": "Pro", "kimi-k3": "Pro", "gpt-6-sol": "Pro", "gpt-6-2-astra": "Pro", "gpt-6-1-sol": "Pro", "glm-5-4": "Pro", "kimi-k3-1-pro": "Pro", "grok-4-20-multi-agent": "Pro", "gpt-6-3-astra": "Pro", "qwen-4-max": "Pro", "gpt-6-1-terra": "Pro", "grok-4-7": "Pro", "gpt-6-2-sol": "Pro", "claude-fable-5-2": "Pro", "qwen-3-7-plus": "Pro", "minimax-m4": "Pro", "claude-opus-5-5": "Pro", "qwen-3-7-max": "Pro"}, "intro": true}, "defaultName": "друг", "pro": false, "trial": {"available": false, "used": false, "until": 0.0, "cost": 300, "hours": 24}, "daily": 20, "proDaily": 100, "weekendDaily": 125, "proLimits": {"chat": 1000, "image": 25, "video": 60}, "balance": 55, "renewal": 1797714000.0, "usage": {"chat": [0, 200], "image": [0, 10], "video": [0, 15]}, "families": {"openai": "GPT", "claude": "Claude", "qwen": "Qwen", "deepseek": "DeepSeek", "glm": "GLM", "kimi": "Kimi", "grok": "Grok", "minimax": "MiniMax"}, "gift": false, "shop": {"Шарф": 10, "Шляпа": 10, "Крылья": 25, "Нимб": 25, "Корона": 50, "Мантия": 50}, "tones": ["Адаптивный", "Дружелюбный", "Краткий", "Подробный"], "shapes": ["square", "circle", "star", "diamond", "triangle", "hexagon", "heart"], "chosen": "deepseek-v4-flash", "adminModel": null, "history": [], "gallery": [], "galleryNext": null, "skills": [{"id": "ask", "icon": "💬", "title": "Задать вопрос"}, {"id": "morning", "icon": "☀️", "title": "План на утро"}, {"id": "boost", "icon": "🌱", "title": "Мотивация дня"}, {"id": "content", "icon": "📝", "title": "Контент-план"}, {"id": "trends", "icon": "📈", "title": "Разбор трендов"}, {"id": "code", "icon": "💻", "title": "Разбор кода"}, {"id": "rewrite", "icon": "✍️", "title": "Редактор текста"}], "topics": [{"id": "habit", "icon": "🎯", "title": "Выработать привычку"}, {"id": "remind", "icon": "⏰", "title": "Напомнить о важном"}, {"id": "study", "icon": "📚", "title": "Разобраться с учёбой"}, {"id": "budget", "icon": "💰", "title": "Спланировать расходы"}, {"id": "media", "icon": "🎨", "title": "Создать или изменить фото"}, {"id": "plan", "icon": "🗓", "title": "Разложить планы по шагам"}, {"id": "talk", "icon": "❤️", "title": "Поговорить о личном"}], "models": [{"id": "gpt-6-luna", "title": "GPT-6 Luna", "locked": false, "family": "openai", "tier": "Free", "desc": "Поболтать, спросить совет или набросать идеи.", "cost": 0, "vision": true}, {"id": "gpt-6-1-terra", "title": "GPT-6.1 Terra", "locked": true, "family": "openai", "tier": "Pro", "desc": "Составить план, письмо или понятную инструкцию.", "cost": 0, "vision": true}, {"id": "gpt-6-2-sol", "title": "GPT-6.2 Sol", "locked": true, "family": "openai", "tier": "Pro", "desc": "Подготовить рабочее решение с примерами и тестами.", "cost": 0, "vision": true}, {"id": "gpt-6-2-astra", "title": "GPT-6.2 Astra", "locked": true, "family": "openai", "tier": "Pro", "desc": "Сравнить варианты архитектуры и оценить компромиссы.", "cost": 0, "vision": true}, {"id": "gpt-6-sol", "title": "GPT-6 Sol", "locked": true, "family": "openai", "tier": "Pro", "desc": "Разобраться в теме, написать текст или функцию.", "cost": 0, "vision": true}, {"id": "gpt-6-3-astra", "title": "GPT-6.3 Astra", "locked": true, "family": "openai", "tier": "Pro", "desc": "Спланировать большой рефакторинг или найти причину сложного сбоя.", "cost": 0, "vision": true}, {"id": "gpt-6-1-sol", "title": "GPT-6.1 Sol", "locked": true, "family": "openai", "tier": "Pro", "desc": "Спроектировать функцию и разобрать ошибки в коде.", "cost": 0, "vision": true}, {"id": "gpt-6-astra", "title": "GPT-6 Astra", "locked": true, "family": "openai", "tier": "Pro", "desc": "Разобрать сложную задачу с несколькими условиями.", "cost": 0, "vision": true}, {"id": "claude-haiku-5-5", "title": "Claude Haiku 5.5", "locked": true, "family": "claude", "tier": "Pro", "desc": "Сократить письмо, выделить главное или задать быстрый вопрос.", "cost": 0, "vision": true}, {"id": "claude-sonnet-5-5", "title": "Claude Sonnet 5.5", "locked": true, "family": "claude", "tier": "Pro", "desc": "Отредактировать статью или доработать программу.", "cost": 0, "vision": true}, {"id": "claude-opus-5-5", "title": "Claude Opus 5.5", "locked": true, "family": "claude", "tier": "Pro", "desc": "Разобрать длинный документ и проверить аргументы.", "cost": 0, "vision": true}, {"id": "claude-fable-5-2", "title": "Claude Fable 5.2", "locked": true, "family": "claude", "tier": "Pro", "desc": "Проработать сюжет, персонажей и живые диалоги.", "cost": 0, "vision": true}, {"id": "qwen-3-7-max", "title": "Qwen 3.7 Max", "locked": true, "family": "qwen", "tier": "Pro", "desc": "Перевести текст и подобрать естественные формулировки.", "cost": 0, "vision": false}, {"id": "qwen-4-max", "title": "Qwen4 Max", "locked": true, "family": "qwen", "tier": "Pro", "desc": "Сопоставить документы, разобрать фото и собрать выводы в таблицу.", "cost": 0, "vision": true}, {"id": "qwen-3-8-max", "title": "Qwen 3.8 Max", "locked": true, "family": "qwen", "tier": "Pro", "desc": "Сравнить длинные тексты и выделить важные различия.", "cost": 0, "vision": false}, {"id": "qwen-3-7-plus", "title": "Qwen 3.7 Plus", "locked": true, "family": "qwen", "tier": "Pro", "desc": "Подготовить черновик письма или короткую сводку.", "cost": 0, "vision": false}, {"id": "deepseek-v4-flash", "title": "DeepSeek V4 Flash", "locked": false, "family": "deepseek", "tier": "Free", "desc": "Разобрать пример, формулу или небольшой фрагмент кода.", "cost": 0, "vision": false}, {"id": "deepseek-v4-1-flash", "title": "DeepSeek V4.1 Flash", "locked": false, "family": "deepseek", "tier": "Free", "desc": "Разобрать текстовую задачу и проверить ход рассуждений.", "cost": 0, "vision": false}, {"id": "deepseek-v4-flash-vision", "title": "DeepSeek V4 Flash Vision", "locked": false, "family": "deepseek", "tier": "Free", "desc": "Разобрать скриншот, схему или фото с вопросом.", "cost": 0, "vision": true}, {"id": "glm-5-3-flash", "title": "GLM 5.3 Flash", "locked": false, "family": "glm", "tier": "Free", "desc": "Получить короткий ответ или объяснение термина.", "cost": 0, "vision": true}, {"id": "glm-5-4", "title": "GLM 5.4", "locked": true, "family": "glm", "tier": "Pro", "desc": "Разложить сложную задачу на шаги и проверить логику.", "cost": 0, "vision": false}, {"id": "kimi-k3", "title": "Kimi K3", "locked": true, "family": "kimi", "tier": "Pro", "desc": "Собрать конспект из разрозненных заметок.", "cost": 0, "vision": true}, {"id": "kimi-k3-1-pro", "title": "Kimi K3.1 Pro", "locked": true, "family": "kimi", "tier": "Pro", "desc": "Свести несколько источников в подробный отчёт.", "cost": 0, "vision": false}, {"id": "grok-4-7", "title": "Grok 4.7", "locked": true, "family": "grok", "tier": "Pro", "desc": "Придумать необычные идеи и альтернативные точки зрения.", "cost": 0, "vision": true}, {"id": "grok-4-20-multi-agent", "title": "Grok 4.20 Multi-Agent", "locked": true, "family": "grok", "tier": "Pro", "desc": "Рассмотреть спорный вопрос с разных сторон.", "cost": 0, "vision": true}, {"id": "minimax-m3", "title": "MiniMax M3", "locked": false, "family": "minimax", "tier": "Free", "desc": "Придумать сюжет, написать пост или продолжить рассказ.", "cost": 0, "vision": true}, {"id": "minimax-m4", "title": "MiniMax M4", "locked": true, "family": "minimax", "tier": "Pro", "desc": "Собрать план проекта, разобрать задачу или подготовить пример кода.", "cost": 0, "vision": false}], "archives": [], "imageRules": {"words": [15, 40], "parts": [3, 6], "editWords": [9, 26], "editParts": [2, 4]}, "lockedImages": [{"title": "GPT Image 2", "rates": [3, 4, 5]}, {"title": "Nano Banana 2", "rates": [4, 5, 6]}, {"title": "Seedream 5.0 Pro", "rates": [4, 5, 6]}, {"title": "Grok Imagine Image 2.0", "rates": [2, 3, 4]}, {"title": "Grok Imagine Quality", "rates": [3, 4, 5]}, {"title": "Craft v1", "rates": [4, 5, 6]}, {"title": "Nano Banana 3", "rates": [3, 4, 5]}], "images": [{"id": "flux-klein", "title": "FLUX.2 Klein 4B", "rates": [1, 1, 2], "desc": "быстрая генерация", "cost": 1}, {"id": "grok-imagine", "title": "Grok Imagine", "rates": [1, 2, 3], "desc": "быстрая генерация изображений", "cost": 1}, {"id": "gpt-image-2-5", "title": "GPT Image 2.5", "rates": [2, 3, 4], "desc": "точное следование описанию", "cost": 2}, {"id": "gpt-image-2-6", "title": "GPT Image 2.6", "rates": [2, 3, 4], "desc": "детальная генерация 1024×1024", "cost": 2}, {"id": "z-image-turbo", "title": "Z-Image Turbo", "rates": [1, 1, 2], "desc": "Быстрый набросок идеи", "cost": 1}, {"id": "muse-image", "title": "Muse Image", "rates": [1, 2, 3], "desc": "Иллюстрации и стилизация", "cost": 1}, {"id": "seedream-4-5", "title": "Seedream 4.5", "rates": [2, 2, 3], "desc": "Портреты и предметные сцены", "cost": 2}, {"id": "seedream-4-7", "title": "Seedream 4.7", "rates": [2, 3, 4], "desc": "Сцены с несколькими объектами", "cost": 2}, {"id": "seedream-5-lite", "title": "Seedream 5 Lite", "rates": [1, 2, 3], "desc": "Эскизы и композиция", "cost": 1}, {"id": "gpt-image-2-5-fast", "title": "GPT Image 2.5 Fast", "rates": [1, 2, 3], "desc": "Черновые варианты по описанию", "cost": 1}], "videos": [], "videoAvailable": false}
async function requestNexis(path,options){
 const a=JSON.parse(options.body||'{}')
 const fail=()=>new Response(JSON.stringify({error:'Демоверсия. Запросы к ИИ и платежи пока отключены.'}),{status:403})
 if(path!='/api')return fail()
 if(a.action==='prefs'){
  for(const k of Object.keys(a))if(Object.hasOwn(sample.p,k)&&k!=='tiers')sample.p[k]=a[k]
 }else if(a.action==='model')sample.chosen=a.id
 else if(a.action==='generator')sample.p.lastImage=a.id
 else if(a.action)return fail()
 return new Response(JSON.stringify(sample))
}
const studioOptions={image:{},video:{}}
const drafts={image:'',video:''}
let s,page='home',mode='image',studioText='',photo='',busy=false,timer,urls=[],notice=''
async function api(data){
 const r=await requestNexis('/api',{headers,method:data?'POST':'GET',body:data?JSON.stringify(data):undefined})
 if(r.status===403){
  const reason=await r.json().catch(()=>({}))
  throw Error(reason.error||t('Открой приложение заново через своего бота','Reopen the app from your bot'))
 }
 const result=await r.json()
 if(!r.ok)throw Error(result.error)
 s=result
}
function toast(msg){
 const t=$('#toast')
 ;(modal.open?modal:document.body).append(t)
 t.textContent=msg
 clearTimeout(timer)
 timer=setTimeout(()=>{t.textContent='';document.body.append(t)},4200)
}
function closeModal(){
 document.body.append($('#toast'))
 modal.close()
 modal.className=''
 modal.removeAttribute('aria-label')
 modal.removeAttribute('style')
 modal.replaceChildren()
}
modal.addEventListener('cancel',e=>{e.preventDefault();if(!busy){if(modal.classList.contains('intro')){if(step){step--;introPage()}else finishIntro()}else closeModal()}})
function dialog(title,content){
 closeModal()
 modal.innerHTML=`<div class="row"><h2>${title}</h2>${btn('close',icon('close'))}</div>${content}`
 modal.setAttribute('aria-label',modal.querySelector('h2').textContent)
 modal.querySelector('[data-a=close]').setAttribute('aria-label',t('Закрыть','Close'))
 modal.showModal()
}
const gears=['Без аксессуаров','Наушники','Очки','Шарф','Шляпа','Крылья','Нимб','Корона','Мантия']
function faceInk(hex){
 const [r,g,b]=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 return .2126*r+.7152*g+.0722*b<.20?'#fff5eb':'#18131b'
}
function pet(preview=false){
 const p=s.p,i=gears.indexOf(p.gear)
 const gear=i===1?'<i class="band"></i>':`<span class="extra g${i}">${['','','🕶️','🧣','🎩','🪽<span>🪽</span>','','👑','🧥'][i]}</span>`
 return `<div class="pet" ${preview?'role="img"':'role="button" tabindex="0"'} aria-label="${preview?'':t('Погладить ','Pet ')}${esc(petName())}" style="--c:${p.color};--face-ink:${faceInk(p.color)}"><div class="face"><i class="body ${p.shape}"></i><i class="eyes"></i><i class="cheeks"></i><i class="smile"></i>${gear}</div><span class="lines">╲ | ╱</span><span class="speech" role="status"></span></div>`
}
let positionSave=Promise.resolve(),observer,dragging=false,petTimer,lastMood=-1
const moods=[
 ['joy','Ура! Ты здесь!','Лови обнимашку!','Ещё разок!'],
 ['shy','Ой, я засмущался…','Это мне? ♡','Я аж покраснел!'],
 ['love','Мур-р-р…','С тобой уютно ♡','Держи сердечко!'],
 ['wink','Я на твоей стороне!','Подмигнул. Ты видел?','Дай пять!'],
 ['wow','Ух ты!','Ого, я аж подпрыгнул!','Ой, щекотно!'],
 ['spark','У меня идея!','Звёздочки в глазах!','Загорайся вместе со мной!'],
 ['sleep','Я только на секундочку…','М-м-м… пять минуточек…','Я не сплю, я мечтаю.'],
 ['peek','Ку-ку!','А я тебя вижу!','Что там у нас?'],
 ['dance','Танцуем?','Танец маленьких пикселей!','Тыц-тыц!']
]
let quiet=localStorage.getItem('nexi-quiet')==='1',typingTimer,lookTimer,hoverTimer
let lastAuto=-Infinity,lastLine='',lastTopic=''
const subjects=[
 [/кот[а-яё]*|кошк|кошеч|кис[ак]|cat\b/iu,'love','Мур! А усы будут?','Место на подоконнике занято!'],
 [/собак|щен|пёс|песик|dog\b/iu,'joy','Я уже виляю воображаемым хвостом!','А кто тут хороший мальчик?'],
 [/космо|галактик|зв[её]зд|планет|space\b/iu,'spark','А можно мне крошечную планету?','Шлем надел. Взлетаем!'],
 [/океан|волн[аыу]|мор[ея]|пляж|ocean/iu,'dance','Слышишь прибой?','Я за надувным кругом!'],
 [/лес[ау]?\s|деревь|горы|горах|forest/iu,'peek','Поищем тропинку?','Тс-с… Я слушаю лес.'],
 [/неон|киберпанк|робот|киборг|cyberpunk/iu,'spark','Можно мне неоновую подсветку?','О, мой любимый свет!'],
 [/дракон|замок|магия|волшеб|dragon/iu,'wow','Погоди, я за волшебной палочкой!','А у нас есть заклинание?'],
 [/снег|зим[ауые]|метель|snow/iu,'shy','Пора надеть шарф!','Ловлю снежинки!'],
 [/закат|рассвет|sunset/iu,'love','Смешаем персиковый с розовым?','Люблю этот час, когда небо светится.'],
 [/ноч[ьи]|лун[аыу]|сон\s|night/iu,'sleep','Только не выключай звёзды…','Шёпотом, ладно?'],
 [/цвет[оы]|роз[ауы]|букет|flower/iu,'shy','Это мне букет?','Мне бы один цветочек за ушко…'],
 [/музык|танц|дискотек|dance/iu,'dance','Слышу ритм!','Раз, два, три, поворот!'],
 [/некси|никси|nexi/iu,'shy','Я в кадре? Тогда улыбаюсь!','Нарисуешь меня?']
]
// A textarea doesn't expose caret coordinates. Lay out the same text at
// the same inner width so a collapsed Range includes automatic line wraps.
function caretPoint(field){
 const box=field.getBoundingClientRect(),css=getComputedStyle(field)
 const mirror=document.createElement('div')
 mirror.style.cssText='position:fixed;left:0;top:0;visibility:hidden;pointer-events:none;box-sizing:border-box;white-space:pre-wrap;overflow-wrap:break-word'
 for(const key of ['font','lineHeight','padding','letterSpacing','wordSpacing','textIndent','textTransform','textAlign','direction','tabSize','wordBreak','fontKerning']){
  mirror.style[key]=css[key]
 }
 mirror.style.width=field.clientWidth+'px'
 const index=field.selectionDirection==='backward'?field.selectionStart:field.selectionEnd
 mirror.textContent=field.value+'\u200b'
 document.body.append(mirror)
 const range=document.createRange()
 range.setStart(mirror.firstChild,index)
 range.collapse(true)
 const point=range.getBoundingClientRect()
 mirror.remove()
 const clamp=(n,max)=>Math.min(max,Math.max(0,n))
 return [box.left+field.clientLeft+clamp(point.left-field.scrollLeft,field.clientWidth),
         box.top+field.clientTop+clamp(point.top+point.height/2-field.scrollTop,field.clientHeight)]
}
function relaxEyes(el){
 if(!el)return
 delete el.dataset.reading
 for(const k of ['--gx','--gy','--tilt'])el.style.removeProperty(k)
}
function lookAt(el,target){
 if(!el||!target)return
 delete el.dataset.idle
 const a=el.getBoundingClientRect(),b=target.getBoundingClientRect()
 const reading=target.matches('#prompt')
 const [tx,ty]=reading?caretPoint(target):[b.left+b.width/2,b.top+b.height/2]
 const x=tx-a.left-a.width/2,y=ty-a.top-a.height/2
 const length=Math.max(1,Math.hypot(x,y))
 const angle=reading?x/length*16:14+x/length*8
 const theta=angle*Math.PI/180
 const reach=(reading ? .144 : .08)/length
 // Rotate back into face coordinates to keep the gaze on the cursor.
 el.style.setProperty('--gx',((x*Math.cos(theta)+y*Math.sin(theta))*reach)+'em')
 el.style.setProperty('--gy',((y*Math.cos(theta)-x*Math.sin(theta))*reach)+'em')
 el.style.setProperty('--tilt',(angle-14)+'deg')
 clearTimeout(lookTimer)
 if(reading&&target===document.activeElement)el.dataset.reading='true'
 else{
  delete el.dataset.reading
  lookTimer=setTimeout(()=>relaxEyes(el),3900)
 }
}
let gazeFrame
function followCaret(){
 if(!document.activeElement?.matches('#prompt')||dragging)return
 cancelAnimationFrame(gazeFrame)
 gazeFrame=requestAnimationFrame(()=>{
  const field=document.activeElement
  if(field?.matches('#prompt')&&!dragging)lookAt($('body>.pet'),field)
 })
}
for(const name of ['focusin','selectionchange','select','keyup','pointerup','scroll','input']){
 document.addEventListener(name,followCaret,true)
}
window.addEventListener('resize',followCaret)
window.visualViewport?.addEventListener('resize',followCaret)
document.addEventListener('focusout',e=>{
 if(e.target.matches('#prompt')){
  clearTimeout(typingTimer)
  relaxEyes($('body>.pet'))
 }
})
function comment(target,lines,priority=false){
 const el=modal.open?modal.querySelector('.pet'):$('body>.pet')
 if(!el||quiet||dragging||!target?.isConnected||document.hidden)return false
 lookAt(el,target)
 if(!priority&&performance.now()-lastAuto<7000)return false
 lastAuto=performance.now()
 react(el,lines)
 return true
}
function onDraft(input){
 clearTimeout(typingTimer)
 if(quiet||modal.open)return
 if(input.value.trim().length<3){lastTopic='';return}
 typingTimer=setTimeout(()=>{
  if(!input.isConnected||busy||modal.open||document.activeElement!==input)return
  const text=input.value.trim()+' '
  const topic=subjects.find(([rule])=>rule.test(text))
  const key=topic?topic[2]:input.id+mode
  if(key===lastTopic)return
  const fallback=mode==='video'?['peek','Куда направим камеру?','А что будет в первом кадре?']:photo?['peek','Что оставим без изменений?','Только штрих или полная перемена?']:['peek','Подглядываю за твоей идеей…','А какой будет свет?','Смешиваю краски!']
  if(comment(input,topic?topic.slice(1):fallback))lastTopic=key
 },850)
}
function burst(el,mood){
 el.querySelector('.confetti')?.remove()
 if(!look.motion||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const layer=document.createElement('span')
 layer.className='confetti'
 layer.setAttribute('aria-hidden','true')
 for(let n=0;n<6;n++){
  const bit=document.createElement('i'),angle=(n+.5)*Math.PI/3
  bit.textContent=['shy','love'].includes(mood)?'♥':n%2?'✦':'✧'
  bit.style.setProperty('--x',Math.cos(angle)*86+'%')
  bit.style.setProperty('--y',Math.sin(angle)*86+'%')
  bit.style.animationDelay=(n%3)*45+'ms'
  layer.append(bit)
 }
 el.append(layer)
 setTimeout(()=>layer.remove(),950)
}
function react(el,lines){
 delete el.dataset.idle
 clearTimeout(el._speechTimer)
 if(!lines)lastAuto=performance.now()
 let next=(lastMood+1+Math.floor(Math.random()*(moods.length-1)))%moods.length
 if(!lines){
  const now=performance.now()
  el._taps=now-(el._lastTap??-Infinity)<850?(el._taps||0)+1:1
  el._lastTap=now
  if(el._taps>1)next=moods.findIndex(m=>m[0]===['love','dance','spark'][(el._taps-2)%3])
  delete el.dataset.mood
  void el.offsetWidth
 }
 if(!lines)lastMood=next
 const [mood,...original]=lines||moods[next]
  const subject=subjects.findIndex(row=>row[2]===original[0])
  const choices=!en()?original:subject>=0?[[ 'Purr! Whiskers too?' ],['Who’s a good pup?'],['Can I have a tiny planet?'],['I can hear the waves!'],['Let’s find a trail!'],['Neon lights for me too?'],['Let me grab my wand!'],['Time for a scarf!'],['Peach and pink?'],['Leave the stars on…'],['Flowers for me?'],['I can feel the beat!'],['Should I smile?']][subject]:({
    joy:['You’re here!','High five!'],shy:['I’m blushing…','For me?'],love:['Sending a heart ♡','Purr…'],wink:['I’ve got your back!','Did you catch that wink?'],wow:['Whoa!','That tickles!'],spark:['I have an idea!','Let’s shine!'],sleep:['Five more minutes…','Just dreaming…'],peek:['What’s this?','Let me see!'],dance:['Shall we dance?','One, two, spin!']
  })[mood]||['Hi!']
 const phrases=choices.length>1?choices.filter(x=>x!==lastLine):choices
 const bubble=el.querySelector('.speech')
 bubble.textContent=lastLine=phrases[Math.floor(Math.random()*phrases.length)]
 el.dataset.mood=mood
 if(!lines)burst(el,mood)
 placeBubble(el)
 petTimer=el._speechTimer=setTimeout(()=>{delete el.dataset.mood;bubble.textContent=''},3400)
}
function placeBubble(el){
 const bubble=el.querySelector('.speech')
 const box=el.getBoundingClientRect()
 const w=bubble.offsetWidth
 bubble.style.left=Math.max(8-box.left,Math.min(innerWidth-box.left-w-8,(box.width-w)/2))+'px'
 const side=box.top<130&&box.left>w+box.width*.22+12
 bubble.classList.toggle('side',side)
 if(side)bubble.style.left=(-w-box.width*.22)+'px'
 bubble.classList.toggle('below',!side&&box.top<bubble.offsetHeight+box.height*.44+10)
}
const idleFaces=['smile','glance','wink','content','wonder','bashful','sleepy','curious']
let idleTimer,previousIdle=-1
function idleCycle(el){
 if(!el.isConnected)return
 const box=el.getBoundingClientRect()
 const visible=box.bottom>0&&box.top<innerHeight
 if(!visible||document.hidden||modal.open||dragging||el.dataset.mood||el.dataset.reading||
    el.style.getPropertyValue('--gx')||!look.motion||matchMedia('(prefers-reduced-motion: reduce)').matches){
  idleTimer=setTimeout(()=>idleCycle(el),1800)
  return
 }
 previousIdle=(previousIdle+1+Math.floor(Math.random()*(idleFaces.length-1)))%idleFaces.length
 const face=idleFaces[previousIdle]
 el.dataset.idle=face
 idleTimer=setTimeout(()=>{
  delete el.dataset.idle
  idleTimer=setTimeout(()=>idleCycle(el),1250+Math.random()*2100)
 },face==='wink'?750:1600+Math.random()*1050)
}
// Suspend decorative loops when the hero has scrolled out of view.
const visibilityObserver=new IntersectionObserver(entries=>{
 for(const item of entries)item.target.classList.toggle('offscreen',!item.isIntersecting)
})
let resizePet
function bindPet(){
 visibilityObserver.disconnect()
 if(resizePet)window.removeEventListener('resize',resizePet)
 resizePet=null
 clearTimeout(idleTimer)
 observer?.disconnect()
 clearTimeout(typingTimer)
 clearTimeout(hoverTimer)
 lastTopic=''
 document.querySelectorAll('body>.pet').forEach(n=>n.remove())
 dragging=false
 if(page!=='home')return
 const hero=view.querySelector('.welcome .hero')
 const el=hero.querySelector('.pet')
 if(s.p.floating)el.classList.add('placed')
 document.body.append(el)
 visibilityObserver.observe(el)
 visibilityObserver.observe(view.querySelector('.panorama'))
 let start,frame,anchor=s.p.floating?s.p.anchor:null,left,top,dx,dy,moved
 const clamp=v=>Math.min(1,Math.max(0,v))
 function paint(){
  if(!el.isConnected)return
  const [x,y]=anchor||dock()
  const welcome=hero?.closest('.welcome')
  if(welcome)welcome.classList.toggle('floating',!!anchor)
  // Saved positions are document coordinates. Only the default dock uses a viewport rect.
  const pageTop=top+dy*y+(anchor?0:window.scrollY)
  el.style.transform=`translate3d(${left+dx*x}px,${pageTop}px,0)`
  hero?.classList.toggle('reverse',x<.5)
 }
 function dock(){
  const r=hero.getBoundingClientRect()
  if(hero.closest('.welcome'))return [clamp((r.left+r.width/2-el.offsetWidth/2-left)/dx),(r.top+r.height*.55-el.offsetHeight/2-top)/dy]
  return [clamp((r.right-el.offsetWidth-r.width*.08-left)/dx),(r.top+r.height*.54-el.offsetHeight/2-top)/dy]
 }
 function layout(){
  left=el.offsetWidth*(s.p.gear==='Крылья'?.42:.19)+4
  top=$('header').getBoundingClientRect().bottom+scrollY+el.offsetHeight*.32
  dx=Math.max(1,document.documentElement.clientWidth-el.offsetWidth-2*left)
  dy=Math.max(1,$('nav').getBoundingClientRect().top-el.offsetHeight*1.22-top-8)
  paint()
  if(el.dataset.mood)placeBubble(el)
  followCaret()
 }
 layout()
 resizePet=layout
 window.addEventListener('resize',layout)
 observer=new ResizeObserver(layout)
 observer.observe(document.documentElement)
 observer.observe(el)
 if(look.motion&&!quiet)idleTimer=setTimeout(()=>idleCycle(el),2000)
 const field=$('#prompt')
 if(field)observer.observe(field)
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();react(el)}}
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||busy)return
  const rect=el.getBoundingClientRect()
  start={last:e.pageX,time:e.timeStamp,sway:0,id:e.pointerId,x:e.pageX,y:e.pageY,origin:[(rect.left+scrollX-left)/dx,(rect.top+scrollY-top)/dy],anchor}
  delete el.dataset.idle
  relaxEyes(el)
  dragging=true
  moved=false
  el.setPointerCapture(e.pointerId)
  motionJobs.get(el.querySelector('.face'))?.cancel()
  el.classList.add('held')
  el.style.setProperty('--press',e.clientX<rect.left+rect.width/2?'-7deg':'7deg')
 }
 function move(e){
  if(!start||start.id!==e.pointerId)return
  const x=e.pageX-start.x,y=e.pageY-start.y
  if(!moved&&Math.hypot(x,y)<4)return
  if(e.pageX!==start.last){
   const speed=(e.pageX-start.last)/Math.max(12,e.timeStamp-start.time)
   start.sway=Math.max(-16,Math.min(16,-speed*12))
   start.time=e.timeStamp
   start.last=e.pageX
   el.style.setProperty('--sway',start.sway+'deg')
  }
  moved=true
  el.classList.add('moving')
  delete el.dataset.mood
  anchor=[clamp(start.origin[0]+x/dx),clamp(start.origin[1]+y/dy)]
  cancelAnimationFrame(frame)
  frame=requestAnimationFrame(paint)
 }
 el.onpointermove=e=>{
  if(start)return move(e)
  if(e.pointerType!=='mouse'||!look.motion||el.dataset.mood||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const r=el.getBoundingClientRect()
  delete el.dataset.idle
  el.style.setProperty('--gx',((e.clientX-r.left)/r.width-.5)*.15+'em')
  el.style.setProperty('--gy',((e.clientY-r.top)/r.height-.5)*.13+'em')
 }
 el.onpointerleave=()=>relaxEyes(el)
 function finish(e,cancel){
  if(!start||start.id!==e.pointerId)return
  if(cancel)anchor=start.anchor
  else move(e)
  const sway=start.sway
  start=null
  dragging=false
  cancelAnimationFrame(frame)
  paint()
  el.classList.remove('held','moving')
  if(cancel)return
  if(!moved)return react(el)
  motion(el.querySelector('.face'),[
   {rotate:sway+'deg',scale:'.95 1.07'},
   {rotate:-sway*.32+'deg',scale:'1.06 .94',offset:.36},
   {rotate:sway*.13+'deg',scale:'.98 1.02',offset:.7},
   {rotate:'0deg',scale:'1'}],390)
  const saved=anchor
  s.p.anchor=saved
  s.p.floating=true
  positionSave=positionSave.then(async()=>{
   const r=await requestNexis('/api',{headers,method:'POST',body:JSON.stringify({action:'prefs',anchor:saved})})
   if(!r.ok)throw Error()
  }).catch(()=>toast(t('Положение не сохранилось','Could not save position')))
 }
 el.onpointerup=e=>finish(e,false)
 el.onpointercancel=el.onlostpointercapture=e=>finish(e,true)
}
const model=()=>s.adminModel||s.models.find(m=>m.id===s.chosen)
const en=()=>s?.p?.lang==='en'
const t=(ru,eng)=>en()?eng:ru
const petName=()=>en()&&s.p.name==='Некси'?'Nexi':s.p.name
const userName=()=>s.p.nickname||s.defaultName||t('друг','friend')
const hints={
 habit:['Начни с одного маленького шага','Start with one small step'],
 remind:['Получить напоминание в Telegram','Get a reminder in Telegram'],
 study:['Разобрать задание по шагам','Work through an exercise'],
 budget:['Составить личный бюджет','Set a savings goal'],
 plan:['Расставить приоритеты на день','Set priorities for the day'],
 talk:['Выговориться или попросить совет','Share what’s on your mind'],
 media:['Нарисовать или изменить фото','Draw or edit an image'],
 ask:['Продолжить разговор в Telegram','Continue in Telegram']
}
const starter=['morning','boost','content','trends']
const roles={study:['Учусь','Student'],code:['Пишу код','Developer'],content:['Веду блог','Creator'],media:['Рисую','Artist'],plan:['Веду проекты','Project lead'],rewrite:['Пишу тексты','Writer']}
const catalog=()=>[...s.topics,...s.skills]
const topic=k=>catalog().find(x=>x.id===k)
let setup,step
function onboarding(){
 step=0
 const {nickname='',roles=[],favorites=[],myRole='',myTopic=''}=s.p
 setup={nickname,roles:[...roles],favorites:[...favorites],myRole,myTopic}
 introPage()
}
function introPage(){
 const nick=esc(setup.nickname||s.defaultName||t('друг','friend'))
 const field=(k,ph)=>`<input data-field="${k}" autocomplete="off" maxlength="${k==='nickname'?24:60}" placeholder="${ph}" value="${esc(setup[k])}">`
 const chips=(key,ids)=>'<div class="picks">'+ids.map(id=>btn('togglePick',topic(id).icon+' '+esc(key==='roles'?t(...roles[id]):topic(id).title),setup[key].includes(id)?'active':'',id)).join('')+'</div>'
 const titles=[t('Я '+petName()+',<br>твой ИИ-помощник','I’m '+petName()+',<br>your AI companion'),t('Давай знакомиться','Let’s get to know you'),t('Чем ты занимаешься?','What do you do?'),t('С чем помочь в первую очередь?','What can I help with first?'),t('Как тебя называть?','What should I call you?'),t('Приятно познакомиться, ','Nice to meet you, ')+nick+'!']
 const content=[
  '<div class="promises"><p>💬 '+t('Обсудим идеи в Telegram','Talk through ideas in Telegram')+'</p><p>🎨 '+t('Создадим или изменим фото','Create and edit images')+'</p><p>⏰ '+t('Вспомним о важном вовремя','Get reminders on time')+'</p></div>',
  '<p>'+t('Пара вопросов, и я соберу главную под твои задачи. Ответы можно поменять в настройках.','I’ll use your answers to arrange your home screen. You can edit them later in Settings.')+'</p>',
  chips('roles',Object.keys(roles))+field('myRole',t('Свой вариант','Something else')),
  chips('favorites',['talk','study','media','remind','plan','budget','habit','code','rewrite','content'])+field('myTopic',t('Свой интерес','Another interest')),
  field('nickname',s.defaultName||t('Имя','Name'))+btn('randomName','✦ '+t('Случайное имя','Random name'),'random'),
  '<p>'+t('С чего начнём?','What would you like to try?')+'</p>'+starter.map(k=>btn('introTopic','<b>'+topic(k).icon+' '+topic(k).title+'</b><span>'+t('Начать','Start')+'</span>','startRow',k)).join('')
 ]
 closeModal()
 modal.className='intro stage'+step
 modal.innerHTML=`<div class="journey"><div class="steps" aria-label="${step+1}/6">${Array.from({length:6},(_,i)=>'<i class="'+(i<=step?'lit':'')+'"></i>').join('')}</div>
 <div class="journeyTop">${step?btn('prev','←','prev'):'<b>Nexis AI</b>'}${btn('skip',t('Пропустить','Skip'),'skip')}</div>
 <section class="scene ${step>=2?'smallPet':''}">${pet()}<h1>${titles[step]}</h1>${content[step]}</section>
 ${btn(step===5?'exploreIntro':'next',step===5?t('Что ещё ты умеешь?','Explore all skills'):step?t('Дальше','Next'):t('Начать','Start'),'forward')}</div>`
 modal.showModal()
 modal.querySelector('.scene').tabIndex=-1
 modal.querySelector('.scene').focus({preventScroll:true})
 modal.scrollTop=0
 const buddy=modal.querySelector('.pet')
 buddy.onclick=()=>react(buddy)
 buddy.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();react(buddy)}}
 modal.querySelectorAll('[data-field]').forEach(el=>{
  el.oninput=()=>setup[el.dataset.field]=el.value
  el.onkeydown=e=>{if(e.key==='Enter')advance()}
 })
}
function advance(){
 setup.nickname=setup.nickname.trim()
 if(step===4&&setup.nickname&&!/^[\p{L}\p{N}_ -]{1,24}$/u.test(setup.nickname))return toast(t('До 24 букв или цифр, можно пробел и дефис','Use up to 24 letters, numbers, spaces or hyphens'))
 step++
 introPage()
}
async function finishIntro(dest='home',key){
 if(busy)return
 busy=true
 try{
  await api({action:'prefs',intro:true,...setup})
  closeModal()
  go(dest)
  if(key)await beginTask(key)
  else openModelLink()
 }catch(err){toast(err.message)}
 finally{busy=false;document.querySelectorAll('header button,nav button,#view button,#view input,#view textarea,#view select').forEach(el=>el.disabled=false)}
}
const extraHints={
 morning:['Выбрать главное из списка дел','Prioritize your to-do list'],
 boost:['Найти первый шаг на пять минут','Find a five-minute first step'],
 content:['Собрать недельный план публикаций','Plan a week of posts'],
 trends:['Сравнить примеры и просмотры по датам','Compare examples and views by date'],
 code:['Проверить фрагмент кода без секретов','Review a snippet without secrets'],
 rewrite:['Улучшить черновик под аудиторию','Edit a draft for your readers']
}
Object.assign(hints,extraHints)
function vignette(key){
 const drawings={
  study:'<g transform="rotate(-12 36 28)"><path fill="#ba623a" d="M4 16h64v35H4z"/><path fill="#ffc16e" d="M6 13Q23 8 36 17v34Q20 42 6 47z"/><path fill="#ffe1a3" d="M66 13Q49 8 36 17v34q16-9 30-4z"/><path stroke="#b87243" stroke-width="2" fill="none" d="M12 22q10-2 17 2m-17 5q10-2 17 2m13-7q8-4 17-2m-17 9q8-4 17-2"/><path fill="#ff684d" d="M49 13v23l5-4 5 4V12z"/></g>',
  ask:'<path fill="#745ada" d="M62 30q9 13-1 20l2 8-11-4Q28 58 26 40z"/><g transform="rotate(-9 30 27)"><rect x="5" y="8" width="54" height="38" rx="18" fill="#c6baff"/><path fill="#c6baff" d="M16 40l-5 13 20-10"/><path stroke="#493480" stroke-linecap="round" stroke-width="5" d="M25 23v6m13-6v6"/></g>',
  media:'<g transform="rotate(12 38 29)"><rect x="14" y="6" width="51" height="44" rx="7" fill="#34797c"/></g><g transform="rotate(-9 32 30)"><rect x="5" y="10" width="54" height="43" rx="7" fill="#aeefdf"/><circle cx="43" cy="22" r="6" fill="#fff5c5"/><path fill="#42998a" d="M10 44 24 24l12 15 7-6 11 11z"/></g>'
 }
 const scene=drawings[key]||`<g transform="rotate(-10 34 29)"><rect x="12" y="7" rx="13" width="46" height="46" fill="currentColor"/><path d="${paths[key]}" transform="translate(18 13) scale(1.38)" fill="none" stroke="#181820" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`
 return `<svg aria-hidden="true" class="miniArt" viewBox="0 0 74 60">${scene}<path fill="#fff4d5" d="m62 1 2.4 7.6L72 11l-7.6 2.4L62 21l-2.4-7.6L52 11l7.6-2.4Z"/></svg>`
}
function shortcut(key,illustrated=false){
 const item=topic(key)
 const short={study:['Учёба','Study'],ask:['Задать вопрос','Ask a question'],media:['Фото и правки','Photo editing'],habit:['Привычки','Habits'],remind:['Напомнить','Reminder'],talk:['Поговорить','Talk'],trends:['Тренды','Trends'],boost:['Мотивация','Motivation'],budget:['Бюджет','Budget'],plan:['План дня','Plan'],rewrite:['Редактор','Edit text'],code:['Код','Code']}
 const label=illustrated===true&&short[key]?t(...short[key]):item.title
 return btn(key==='media'?'studio':'task',`<span class="symbol">${illustrated===true?vignette(key):icon(({ask:'chat',media:'gallery'})[key]||key)}</span><span><b>${esc(label)}</b><small>${t(...hints[key])}</small></span><i>${icon('right')}</i>`,'entry',key)
}
// The menu Mini App opens over the bot chat. Standalone previews have no host to close.
function returnToChat(){
 const host=window.Telegram?.WebApp
 if(headers['X-Telegram']){
  if(host?.close)return host.close()
  if(window.TelegramWebviewProxy?.postEvent)return window.TelegramWebviewProxy.postEvent('web_app_close','{}')
  const event=JSON.stringify({eventType:'web_app_close',eventData:{}})
  if(window.parent!==window)return window.parent.postMessage(event,'https://web.telegram.org')
  if(window.external?.notify)return window.external.notify(event)
 }
 location.assign('https://web.telegram.org/a/#8697135565')
}
async function beginTask(k){
 busy=true
 try{
  await api({action:'begin',id:k})
  returnToChat()
 }catch(err){toast(err.message)}
 finally{busy=false}
}
const wallpapers={
 sunset:['Закат','Sunset','#291d46','#ed7661','#ffdaa0','#943d58','#47243c'],
 polar:['Сияние','Aurora','#0c203f','#1a887b','#a1fff1','#155065','#11293a'],
 orbit:['Орбита','Orbit','#120e32','#683d9b','#ffc8eb','#523565','#251833'],
 city:['Неон','Neon','#151336','#913f89','#66f2ff','#522e6b','#201a40'],
 dunes:['Барханы','Dunes','#54203b','#e8964c','#ffe4ac','#b15039','#652c31'],
 lake:['Озеро','Lake','#102552','#6b9bdb','#fff5dc','#35458a','#172950'],
 sakura:['Сакура','Sakura','#481e48','#d578a7','#ffe3eb','#823b68','#351c3e'],
 classic:['Классика','Classic'],ink:['Графит','Graphite']
}
const defaults={wall:'sunset',light:90,tiles:true,hints:true,motion:true,shortcuts:[]}
function readLook(){
 try{
  const v=JSON.parse(localStorage.getItem('nexis-look-v1'))
  if(v&&Object.hasOwn(wallpapers,v.wall)&&Array.isArray(v.shortcuts))return {...defaults,...v}
 }catch{}
 return {...defaults}
}
let look=readLook(),draftLook
function scenery(id){
 const [, ,sky,horizon,moon,far,near]=wallpapers[id]
 if(!sky)return '<div class="art '+id+'"></div>'
 const dots=Array.from({length:48},(_,i)=>`<circle cx="${(i*137+32)%600}" cy="${(i*i*11+23)%149}" r="${i%7===0?1.7:.8}"/>`).join('')
 const stars='<g class="skyLights" fill="#fff" opacity=".66">'+dots+'</g>'
 const disk=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r+12}" fill="${moon}" opacity=".12"/><circle cx="${x}" cy="${y}" r="${r}" fill="${moon}"/>`
 const hills=`<path fill="${far}" d="M0 166L65 118 130 164 190 139 310 204 411 132 446 160 525 105 600 147V310H0Z"/><path fill="${near}" d="M0 142L76 174 124 157 237 225 348 197 476 164 501 177 600 137V310H0Z"/>`
 const waves=`<path fill="${near}" d="M0 202H600V310H0Z"/><path class="water" stroke="${moon}" opacity=".65" stroke-width="2" d="M431 206h51m-70 5h74m-60 6h48m-55 6h61m-50 8h52m-30 6h20"/>`
 let art=''
 switch(id){
 case 'sunset':{
  const forest=()=>Array.from({length:34},(_,i)=>{
   const x=i*6,h=6+(i*53%27)*(1-i/36),y=157+i*1.6+3*Math.sin(i/6)
   return `<path d="M${x} ${y-h}l${h*.32} ${h}h-${h*.64}Z"/>`
  }).join('')
  const ripples=Array.from({length:36},(_,i)=>{
   const w=4+i*43%45
   return `<path d="M${410+Math.sin(i*42)*i*1.4-w/2} ${184+i*1.65}h${w}" opacity="${.85-i/52}"/>`
  }).join('')
  art=`<g opacity=".44" fill="#ffe9cc">${dots}</g>
  <g fill="#ffc998" opacity=".38"><path d="M0 104Q65 93 123 106L225 114H0ZM335 85Q423 70 516 77L600 69V83Z"/><path d="M84 125Q148 111 211 126Z"/></g>
  ${disk(410,134,30)}
  <path fill="#ae6064" d="M0 120 77 103 138 132 190 118 278 151 363 166 410 173 450 167 525 118 548 130 600 92V193H0Z"/>
  <path fill="#87455a" d="M0 104 94 138 125 132 234 167 294 175 360 176 466 178 510 155 547 150 600 119V191H0Z"/>
  <path fill="#57364e" d="M0 133 110 157 185 178 250 181 330 183 507 177 600 149V229H0Z"/>
  <path fill="#da7f70" d="M0 183H600V280H0Z"/>
  <g class="water" stroke="#ffdaad" stroke-width="1.5" stroke-linecap="round">${ripples}</g>
  <g fill="#39283f"><path d="M0 142Q99 186 230 199L155 209 268 230 351 236 520 210 468 201Q547 190 600 150V310H0Z"/>
  ${forest()}<g transform="translate(600 4) scale(-.73 1)">${forest()}</g></g>
  <path fill="#191828" d="M0 180Q76 206 190 232L302 257 497 232 600 188V310H0Z"/>
  <path class="birds" stroke="#4a2d49" stroke-width="2.3" stroke-linecap="round" fill="none" d="M181 98q9-2 14 5 4-9 13-10m11 24q6-2 10 3 3-6 10-7m-81 4q6-2 10 3 3-6 10-7"/>`
  break
 }
 case 'polar':art=stars+'<path class="aurora" fill="#66ffd2" opacity=".36" d="M0 122Q160 5 304 78T600 7V52Q455 170 312 103T0 163Z"/><path fill="none" stroke="#90ffe4" stroke-width="3" opacity=".55" d="M0 153Q170 25 312 96T600 39"/>'+hills;break
 case 'orbit':art=stars+'<g transform="rotate(-24 440 123)">'+disk(440,123,54)+'<path d="M385 113Q313 128 437 134T495 113" stroke="#fff1d9" stroke-width="5" fill="none"/></g>'+disk(125,93,13)+`<path fill="${near}" d="M0 206Q300 132 600 234V310H0Z"/>`;break
 case 'city':art=stars+disk(438,112,37)+[far,near].map((c,k)=>Array.from({length:21},(_,i)=>{
 const h=78+(i*47+k*29)%92+k*45
 return `<path fill="${c}" d="M${i*30-7*k} ${h}h31V310h-31Z"/><path stroke="${i%2?moon:'#ff96be'}" opacity=".7" stroke-width="3" stroke-dasharray="4 5" d="M${i*30+6} ${h+8}v45m8-45v28"/>`
 }).join('')).join('');break
 case 'dunes':art=disk(147,100,35)+`<path fill="${far}" d="M0 119Q80 114 205 151T600 91V310H0Z"/><path fill="#e08354" d="M0 170Q154 82 336 170T600 150V310H0Z"/><path fill="${near}" d="M0 124Q218 220 372 170T600 157V310H0Z"/>`;break
 case 'lake':art=stars+disk(449,78,23)+hills+waves;break
 case 'sakura':art=disk(434,135,48)+`<path d="M0 70Q100 154 229 79M68 104L144 58M116 111L177 147" fill="none" stroke="${near}" stroke-width="6"/>`+Array.from({length:38},(_,i)=>`<ellipse cx="${(i*41)%207+15}" cy="${(i*i*47)%87+61}" rx="${3+i%7}" ry="${3+i%4}" fill="${i%3?moon:'#f59ab2'}" opacity=".85"/>`).join('')+hills;break
 }
 return `<div class="art" style="--sky:${sky};--end:${horizon}"><svg aria-hidden="true" viewBox="0 0 600 310" preserveAspectRatio="xMidYMid slice">${art}</svg></div>`
}
function quickPicks(config=look){
 return [...new Set([...config.shortcuts,...(s.p.favorites||[]),...(s.p.roles||[]),'ask','media','remind'])].filter(k=>topic(k)).slice(0,3)
}
function appearance(){
 draftLook={...look,shortcuts:[...look.shortcuts]}
 const toggle=(key,ru,eng)=>`<label>${t(ru,eng)}<input type="checkbox" data-look="${key}" ${draftLook[key]?'checked':''}></label>`
 dialog(t('Оформление','Appearance'),`<div class="sample"></div>
 <div class="swatches">${Object.entries(wallpapers).map(([id,[ru,eng]])=>btn('wall',scenery(id)+'<span>'+t(ru,eng)+'</span>','swatch',id)).join('')}</div>
 <label>${t('Яркость фона','Background brightness')}<input type="range" min="25" max="100" step="5" data-look="light" value="${draftLook.light}"></label>
 ${toggle('tiles','Быстрые действия плитками','Quick action tiles')}${toggle('hints','Подсказки под задачами','Task descriptions')}${toggle('motion','Анимации','Animations')}
 <h3>${t('Быстрые действия','Quick actions')}</h3>
 ${[0,1,2].map(i=>`<label>${i+1}<select data-slot="${i}">${options(catalog(),quickPicks()[i])}</select></label>`).join('')}
 ${btn('autoPicks',t('Подбирать по интересам','Use my interests'),'full')}
 <p class="muted">${t('Оформление сохранится в этом браузере.','Appearance is saved in this browser.')}</p>
 <div class="lookBar">${btn('resetLook',t('Сбросить','Reset'))}${btn('saveLook',t('Применить','Apply'),'primary')}</div>`)
 modal.className='lookPanel'
 updateSample()
}
function updateSample(){
 const box=modal.querySelector('.sample')
 box.innerHTML=scenery(draftLook.wall)+'<b>Nexis AI</b>'
 box.style.setProperty('--light',draftLook.light/100)
 modal.querySelectorAll('.swatch').forEach(el=>el.setAttribute('aria-pressed',el.dataset.id===draftLook.wall))
 modal.querySelectorAll('[data-slot]').forEach((el,i)=>el.value=quickPicks(draftLook)[i])
}
function setLook(){
 document.body.classList.toggle('still',!look.motion)
 if(!look.motion)stopMotion()
 document.body.classList.toggle('brief',!look.hints)
 document.body.style.setProperty('--light',look.light/100)
}
function home(){
 const picks=quickPicks()
 const rest=[...new Set([...starter,'ask','media','remind','study','habit','plan','budget','talk','code','rewrite'])].filter(k=>!picks.includes(k))
 return `<section class="welcome"><div class="panorama">${scenery(look.wall)}</div><div class="hero">${pet()}<button class="pencil" data-a="pet" aria-label="${t('Изменить персонажа','Edit companion')}">${icon('pencil')}</button></div>
 <h1>${t('Привет','Hi')}, <button data-a="rename" class="glowName" title="${t('Изменить имя','Edit name')}">${esc(userName())}!${icon('pencil')}</button></h1></section>
 <div class="row heading"><h2>${t('Для тебя','For you')}</h2>${btn('appearance',t('Настроить','Customize'),'tune')}</div>
 <div class="entries ${look.tiles?'tiles':''}">${picks.map(k=>shortcut(k,look.tiles)).join('')}</div>
 <div class="row heading"><h2>${t('На каждый день','Everyday help')}</h2>${btn('discover',t('Все задачи','Explore')+icon('right'),'tune')}</div><div class="entries">${rest.slice(0,4).map(shortcut).join('')}</div>
 ${btn('gift',icon('gift')+'<b>'+t(s.gift?'Подарок дня':'Подарок получен',s.gift?'Daily gift':'Gift claimed')+'</b>'+icon('arrow'),'wide')}`
}
function discover(){
 return `<h2>${t('Открытия','Explore')}</h2><input class="finder" type="search" id="searchTasks" aria-label="${t('Поиск задач','Task search')}" placeholder="${t('Найти задачу','Find a task')}">
 ${[[t('Каждый день','Daily'),starter],[t('Общение и планы','Chat and planning'),['ask','remind','plan','habit','talk','budget']],[t('Работа и творчество','Work and creativity'),['media','study','code','rewrite']]].map(([name,ids])=>'<section class="category"><h3>'+name+'</h3><div class="entries">'+ids.map(shortcut).join('')+'</div></section>').join('')}
 <p id="noTasks" hidden>${t('Попробуй другое слово','Try a different search')}</p>`
}
function schedule(){
 const d=s.p.daily
 dialog(t('Ежедневное напоминание','Daily reminder'),`<label>${t('Тема','Topic')}<select id="dailyKey">${options(catalog().filter(x=>x.id!=='media'),d?.key||'morning')}</select></label>
 <label>${t('Время на ПК','PC time')}<input type="time" id="at" value="${d?.at||'08:00'}"></label>
 <p class="muted">${t('Пока бот запущен, раз в день в Telegram будет приходить кнопка запуска. Без списаний.','While the bot is running you’ll get a daily start button in Telegram. No charge.')}</p>
 ${btn('setDaily',t('Сохранить','Save'),'full primary')}${d?btn('unsetDaily',t('Выключить','Turn off'),'full'):''}`)
}
const options=(items,key)=>items.map(x=>`<option value="${esc(x.id||x)}" ${(x.id||x)===key?'selected':''}>${esc(x.title||x)}</option>`).join('')
const presets=[
 ['Закат','Dusk','Солнце садится между гор. Янтарные блики на воде, лодка у берега и тонкая полоса тумана.','Sunset between mountains, amber reflections on a lake, a boat by the shore, a ribbon of mist.','Камера скользит над гладью озера к лодке.','Glide over the lake toward the boat.'],
 ['Орбита','Orbit','Крошечная обсерватория на краю астероида. Над куполом парит розовая планета с кольцами.','A small observatory on an asteroid, a rose-colored ringed planet above its dome.','Камера медленно огибает купол.','Slowly orbit the dome.'],
 ['Север','Aurora','Изумрудное полярное сияние над тёмным хвойным лесом. В снегу тёплый свет одинокого дома.','Emerald northern lights above pine trees. A cabin window glows in the snow.','Сияние переливается, идёт мелкий снег.','Lights ripple, snow drifts down.']
]
function templateList(){
 return '<div class="templates">'+presets.map((x,i)=>btn('template',scenery(['sunset','orbit','polar'][i])+'<b>'+t(x[0],x[1])+'</b>','landscape v'+i,i)).join('')+'</div>'
}
function imageOptions(){
 const selected=studioOptions.image.id||s.p.lastImage
 const list=options(s.images,selected)
 if(!s.lockedImages?.length)return list
 return list+'<optgroup label="Nexis Pro">'+s.lockedImages.map(m=>'<option disabled>🔒 '+esc(m.title)+' · '+m.rates[0]+'–'+m.rates[2]+' ✦</option>').join('')+'</optgroup>'
}
function studio(){
 const vid=mode==='video'
 if(vid&&!s.videoAvailable)return `<h2>${t('Студия','Studio')}</h2><div class="grid">${btn('image',t('Фото','Photo'))}${btn('video',t('Видео','Video'),'active')}</div>
  <div class="empty videoSoon">${scenery('orbit')}<h3>${t('Скоро будет доступно','Coming soon')}</h3><p>${t('Генерация видео пока закрыта. Черновик фото сохранён в этой вкладке.','Video generation is not available yet. Your image draft stays in this tab.')}</p>${btn('image',t('Вернуться к фото','Back to images'),'primary')}</div>`
 return `<h2>${t('Студия','Studio')}</h2><div class="grid">${btn('image',t('Фото','Photo'),vid?'':'active')}${btn('video',t('Видео','Video'),vid?'active':'')}</div>
 <div class="row"><h3>${t('Шаблоны','Templates')}</h3>${btn('manual',t('Свой запрос','Custom prompt'),'manual')}</div>${templateList()}
 <label>${t('Модель','Model')}<select id="generator">${vid?options(s.videos,studioOptions.video.id):imageOptions()}</select></label>
 <p id="generator-info" class="muted"></p>
 ${vid?'<label>'+t('Качество','Quality')+'<select id="resolution"></select></label><label>'+t('Секунды','Seconds')+'<select id="duration"></select></label>':btn('upload',photo?t('Убрать исходник ×','Remove source ×'):t('+ Добавить фото для правки','+ Add a photo to edit'),'full')}
 <div class="block"><textarea id="prompt" aria-label="${t('Описание','Prompt')}" rows="4"  maxlength="10000" placeholder="${vid?t('Опиши сцену и движение камеры','Describe the scene and camera movement'):photo?t('Что изменить на фото?','What should change in the photo?'):t('Что нарисовать?','What should I draw?')}">${esc(studioText)}</textarea></div>
 <div class="makeBar">${btn('generate',t('Создать','Create'),'primary full')}</div><p class="muted" id="price"></p>
 ${busy?'<p>'+notice+'</p>':''}`
}
function photoPrice(m,text,editing){
 if(!m.rates||!s.imageRules)return m.cost
 const r=s.imageRules
 const words=text.trim().split(/\s+/).filter(Boolean).length
 const parts=text.split(/[,;\n]+/).filter(x=>x.trim()).length
 const w=editing?r.editWords:r.words,p=editing?r.editParts:r.parts
 return m.rates[w.filter((limit,i)=>words>=limit||parts>=p[i]).length]
}
function cost(reset){
 const vid=mode==='video',m=(vid?s.videos:s.images)[$('#generator').selectedIndex]
 if(!m)return
 $('#generator-info').textContent=(m.desc||'')+(vid?' · 16:9':'')
 const saved=studioOptions[mode]
 if(vid&&reset){
  $('#resolution').innerHTML=options(Object.keys(m.prices),saved.resolution)
  $('#duration').innerHTML=options(m.prices[$('#resolution').value].map((_,i)=>i+1),saved.duration||3)
 }
 saved.id=m.id
 if(vid){saved.duration=Number($('#duration').value);saved.resolution=$('#resolution').value}
 const price=vid?m.prices[$('#resolution').value][$('#duration').selectedIndex]:photoPrice(m,studioText,!!photo)
 saved.cost=price
 if(!vid&&m.rates){
  const [low,,high]=m.rates
  $('#generator-info').textContent+=' · '+low+'–'+high+' ✦'
 }
 const [used,max]=s.usage[mode]
 $('#price').textContent=en()?`${Math.max(0,max-used)} ${vid?'seconds left this week':'images left today'} · Balance ${s.balance} ✦`:`Осталось ${Math.max(0,max-used)} ${vid?'с на неделю':'изображений на сегодня'} · Баланс ${s.balance} ✦`
 if(!vid)$('#price').textContent+=t(' · Промпт Некси — 1 сообщение',' · Prompt refinement — 1 message')
 $('[data-a=generate]').textContent=(photo&&!vid?t('Изменить','Edit'):t('Создать','Create'))+t(' за ',' for ')+price+' ✦'
}
function editNickname(){
 dialog(t('Изменить имя','Edit your name'),`<form id="rename"><label for="renameValue">${t('Как тебя называть?','What should I call you?')}</label>
 <input id="renameValue" required maxlength="24" autocomplete="off" value="${esc(userName())}">
 <button class="primary full" type="submit">${t('Сохранить','Save')}</button></form>`)
 $('#renameValue').select()
}
modal.addEventListener('submit',async e=>{
 if(e.target.id!=='rename')return
 e.preventDefault()
 if(busy)return
 const nickname=$('#renameValue').value.trim()
 if(!nickname)return toast(t('Введи имя','Enter a name'))
 busy=true
 try{
  await positionSave
  await api({action:'prefs',nickname})
  closeModal()
  busy=false
  render()
 }catch(err){toast(err.message)}
 finally{busy=false}
})
function showPro(){
 const {cost,used,until,hours}=s.trial
 const remaining=Math.max(0,cost-s.balance)
 const date=new Date(until*1000).toLocaleString(en()?'en-GB':'ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
 const canTry=s.trial.available!==false&&!s.pro&&!used&&!remaining
 const status=s.trial.available===false&&!s.pro?t('Обмен пока закрыт','Exchange unavailable'):s.pro?t('Активен до ','Active until ')+date+' '+t('МСК','MSK'):used?t('Уже получен в этом месяце','Used this month'):remaining?t('Осталось накопить ','Still needed ')+remaining+' ✦':t('Можно активировать','Ready to activate')
 const {chat,image,video}=s.proLimits
 const rows=[
  ['chat',t('Сообщения в день','Daily messages'),String(chat).replace('1000','1 000')],
  ['gallery',t('Фото и правки в день','Images and edits per day'),image],
  ['play',t('Генерация видео','Video generation'),t('Скоро','Soon')],
  ['bolt',t('Будни / выходные','Weekdays / weekends'),s.proDaily+' / '+s.weekendDaily+' ✦'],
  ['star',t('Доступ ко всем моделям','All chat models'),String(s.models.length)]
 ]
 dialog('Nexis Pro',`<div class="plansBody">
  <div class="planTop">
   <svg class="proNexi" aria-hidden="true" viewBox="0 0 202 118" fill="none">
    <defs>
     <linearGradient id="pearl" x2=".4" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#dacaff"/></linearGradient>
     <linearGradient id="visor" x2=".85" y2="1"><stop stop-color="#302079"/><stop offset="1" stop-color="#8444ce"/></linearGradient>
    </defs>
    <g transform="rotate(-10 101 62)">
     <ellipse cx="101" cy="68" rx="91" ry="17" stroke="#efdbff" opacity=".58"/>
     <path d="M56 59a45 45 0 0 1 90 0" stroke="#dfcaff" stroke-width="5"/>
     <rect x="61" y="24" width="80" height="80" rx="24" fill="url(#pearl)" stroke="#fff" stroke-width="2"/>
     <path d="M58 54v22m86-22v22" stroke="#7546c7" stroke-width="17" stroke-linecap="round"/>
     <path d="M55 54v19m92-19v19" stroke="#ffcd84" stroke-width="12" stroke-linecap="round"/>
     <rect x="67" y="49" width="68" height="28" rx="13" fill="url(#visor)"/>
     <path d="M90 59v8m22-8v8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
     <path d="M96 85q5 6 10 0" stroke="#4b2f80" stroke-linecap="round" stroke-width="3"/>
     <path d="M10 68a91 27 0 0 0 182 0" stroke="#fff6d0" stroke-width="1.5"/>
     <path d="m82 8 11 8 10-14 9 14 12-8-5 20H86Z" fill="#ffce72" stroke="#fff3bc" stroke-width="2"/>
    </g>
    <path d="m31 31 3 9 9 3-9 3-3 9-3-9-9-3 9-3zm137 38 3 9 9 3-9 3-3 9-3-9-9-3 9-3z" fill="#fff5bf"/>
    <path d="M153 18v12m-6-6h12M54 97v10m-5-5h10" stroke="white" stroke-width="2" stroke-linecap="round"/>
   </svg>
   <h2>Nexis Pro</h2>
   <p>${t('В пять раз больше сообщений','Five times the messages')}</p>
  </div>
  <div class="trialCard">
   <strong>${s.pro?'Nexis Pro':t('Пробный Pro','Pro trial')}</strong>
   <b>${s.pro?t('Активен','Active'):cost+' ✦'}</b>
   <span>${s.pro?t('Без автопродления','No auto-renewal'):hours+t(' часа · раз в месяц',' hours · monthly')}</span>
   <span>${t('Баланс ','Balance ')+s.balance} ✦</span>
   ${!used&&!s.pro?'<progress max="'+cost+'" value="'+Math.min(s.balance,cost)+'" aria-label="'+t('Накоплено','Saved')+'"></progress>':''}
   <p>${status}</p>
  </div>
  <div class="benefits"><h3>${t('Что входит в Pro','Included in Pro')}</h3>${rows.map(([k,label,value])=>`<div>${icon(k)}<span>${label}</span><b>${value}</b></div>`).join('')}</div>
  </div>
  <div class="planFooter">${canTry?btn('trial',t('Активировать за ','Activate for ')+cost+' ✦','proAction'):btn('models',t('Посмотреть модели','Explore models')+icon('arrow'),'proAction')}
  <small>${t('Личный тест · без автопродления','Private test · no auto-renewal')}</small></div>`)
 modal.className='proScreen'
 modal.querySelector('.proAction').focus({preventScroll:true})
 modal.scrollTop=0
 $('.benefits').querySelectorAll('b').forEach((el,i)=>motion(el,[{opacity:.5,translate:'0 5px'},{opacity:1,translate:'0 0'}],200,i*22))
}
function wallet(){
 const labels={chat:t('Сообщения','Messages'),image:t('Фото и правки','Images and edits'),video:t('Видео','Video')}
 dialog(t('Баланс и лимиты','Balance & limits'),`<div class="balanceSummary"><strong>${s.balance} ✦</strong><p>+${s.daily} ✦ · ${t('каждый день в 00:00 МСК','next at 00:00 MSK')}</p></div>
 ${Object.entries(s.usage).filter(([k])=>k!=="video"||s.videoAvailable).map(([k,[used,max]])=>`<label class="meter">${labels[k]}<b>${Math.max(0,max-used)} ${t('из','of')} ${max}${k==='video'?t(' сек',' sec'):''}</b><progress max="${max}" value="${Math.max(0,max-used)}"></progress></label>`).join('')}
 <p class="muted">${t('Остаток на сегодня. Видео скоро будет доступно.','Remaining today. Video is coming soon.')}</p>
 ${btn('pro','Nexis Pro','full primary')}`)
 modal.className='walletPanel'
}
const baseColor='#ff842c'
function colorSetting(key,label){
 return `<div class="colorSetting"><label for="${key}">${label}</label>
 <div><input id="${key}" type="color" value="${s.p[key]}">
 ${btn('resetColor','↺ '+t('Сбросить','Reset'),'restoreColor',key)}</div></div>`
}
function showChats(){
 const stamp=ts=>new Date(ts*1000).toLocaleString(en()?'en-GB':'ru-RU',{timeZone:'Europe/Moscow',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
 dialog(t('Диалоги','Chats'),'<p>'+t('По московскому времени. При возврате текущий диалог тоже попадёт в архив.','Moscow time. Your current chat will be archived when switching.')+'</p>'+
 ((s.archives||[]).map(x=>btn('restore','#'+x.id+' · '+stamp(x.created)+' · '+x.count+' 💬<br><small>'+t('Доступен до ','Available until ')+stamp(x.expires)+'</small>','full',x.id)).join('')||'<p>'+t('Пока пусто. Чтобы начать новый чат, отправь /new в Telegram.','No chats yet. Send /new in Telegram to start another chat.')+'</p>'))
}
function styleEditor(){
 const choices=[
  ['voice',t('Род речи','Voice'),t(['Мужской','Нейтральный','Женский'],['Masculine','Neutral','Feminine'])],
  ['emotion',t('Эмоции','Emotion'),t(['Сдержанно','По ситуации','Ярко'],['Subtle','Adaptive','Expressive'])],
  ['emoji',t('Эмодзи','Emoji'),t(['Без эмодзи','Иногда','Часто'],['None','Sometimes','Often'])],
  ['length',t('Ответы','Replies'),t(['Короткие','По ситуации','Подробные'],['Brief','Adaptive','Detailed'])]
 ]
 dialog(t('Общение','Conversation'),choices.map(([id,label,items])=>'<label>'+label+'<select data-persona="'+id+'">'+options(items.map((title,i)=>({title,id:String(i)})),s.p[id]||'1')+'</select></label>').join('')+
 [['casual',t('Мат в ответ на мой','Mirror my swearing')],['autoSearch',t('Веб-поиск','Web search')],['showModel',t('Подписывать модель','Show model name')]].map(([id,label])=>'<label>'+label+'<input type="checkbox" data-persona="'+id+'" '+((s.p[id]??(id==='autoSearch'))?'checked':'')+'></label>').join('')+
 '<textarea data-persona="persona" maxlength="500" rows="3" placeholder="'+t('Как со мной общаться','How to talk to me')+'">'+esc(s.p.persona||'')+'</textarea>'+btn('savePersona',t('Сохранить','Save'),'full primary'))
}
function settings(){
 return `<h2>${t('Настройки','Settings')}</h2>
 <section class="prefGroup">
 ${btn('appearance','<span class="lookIcon">'+scenery(look.wall)+'</span><b>'+t('Оформление','Appearance')+'</b>'+icon('right'),'wide')}
 ${btn('pet',icon('settings')+'<b>'+esc(petName())+t(' · Персонаж',' · Companion')+'</b>'+icon('right'),'wide')}
 </section>
 <section class="block">
 <label>${t('Язык','Language')}<select id="lang">${options([{id:'ru',title:'Русский'},{id:'en',title:'English'}],s.p.lang||'ru')}</select></label>
 <div class="nameField"><label for="nickname">${t('Твоё имя','Your name')}</label><div class="nameEdit"><input id="nickname" autocomplete="off" maxlength="24" value="${esc(userName())}"><label for="nickname" title="${t('Изменить имя','Edit name')}">${icon('pencil')}</label></div></div>
 ${colorSetting('accent',t('Цвет кнопок','Button color'))}
 </section>
 <section class="prefGroup">
 ${btn('models',icon('chat')+'<b>'+esc(model().title)+'</b>'+icon('right'),'wide')}
 ${btn('persona',icon('chat')+'<b>'+t('Стиль общения','Conversation style')+'</b>'+icon('right'),'wide')}
 ${btn('archives',icon('chat')+'<b>'+t('Прошлые диалоги','Previous conversations')+'</b>'+icon('right'),'wide')}
 ${btn('daily',icon('remind')+'<b>'+t('Напоминание','Daily reminder')+'</b><small>'+(s.p.daily?s.p.daily.at:t('Выкл','Off'))+'</small>'+icon('right'),'wide')}
 ${btn('intro',icon('study')+'<b>'+t('Пройти знакомство заново','Repeat introduction')+'</b>'+icon('right'),'wide')}
 </section>
 <h3>${t('Лимиты и искры','Usage & sparks')}</h3>
 <div class="block"><div class="row"><strong>${s.pro?'Pro':'Free'}</strong><b class="gold">${s.balance} ✦</b></div>
 <p>${t('Следующее начисление в 00:00 МСК','Next at 00:00 MSK')} · +${s.daily} ✦</p>
 ${Object.entries(s.usage).filter(([k])=>k!=="video"||s.videoAvailable).map(([k,[u,m]])=>`<div class="stats"><small>${({chat:t('Сообщения за день','Messages today'),image:t('Фото и правки за день','Images and edits today'),video:t('Видео за неделю, сек','Video seconds this week')})[k]}</small>${u} / ${m}</div><progress value="${u}" max="${m}"></progress>`).join('')}</div>
 ${btn('gift',icon('gift')+'<b>'+t('Серия подарков','Gift streak')+' · '+s.p.streak+'</b>'+icon('arrow'),'wide')}
 ${btn('pro',t('Возможности Pro','Pro benefits')+icon('arrow'),'wide')}`
}
const englishGear=['None','Headphones','Glasses','Scarf','Hat','Wings','Halo','Crown','Cape']
function customize(){
 const p=s.p
 const translated=(arr,names)=>arr.map((id,i)=>({id,title:t(id,names[i])}))
 return `<div class="hero pet-preview"><h2>${esc(petName())}</h2>${pet(true)}</div>
 ${btn('dock',t('Сбросить позицию на главной','Reset home position'),'wide')}<p class="muted">${t('На главной перетащи персонажа на нужное место. При прокрутке он останется на своём месте на странице.','Drag your companion on the home page to choose a spot. It stays there when you scroll.')}</p>
 <div class="nameField"><label for="name">${t('Имя персонажа','Companion name')}</label><div class="nameEdit"><input id="name" maxlength="20" value="${esc(petName())}"><label for="name">${icon('pencil')}</label></div></div>
 <label>${t('Самостоятельные эмоции на главной','Idle expressions on Home')}<input id="reactions" type="checkbox" ${quiet?'':'checked'}></label>
 <label>${t('Характер','Personality')}<select id="tone">${options(translated(s.tones,['Adaptive','Friendly','Concise','Detailed']),p.tone)}</select></label>
 <label>${t('Форма','Shape')}<select id="shape">${options(s.shapes.map((id,i)=>({id,title:t(['Квадрат','Круг','Звезда','Ромб','Треугольник','Шестиугольник','Сердце'][i],['Square','Circle','Star','Diamond','Triangle','Hexagon','Heart'][i])})),p.shape)}</select></label>
 ${colorSetting('color',t('Цвет персонажа','Companion color'))}
 <h3>${t('Аксессуары','Accessories')}</h3><div class="wrap">${translated(gears,englishGear).map(({id:g,title})=>btn('gear',title+(p.owned.includes(g)?'':' · '+s.shop[g]+' ✦'),p.gear===g?'active':'',g)).join('')}</div>`
}
let mediaObserver,downloads
function observeGallery(){
 const items=document.querySelectorAll('[data-file]:not([data-watched])')
 if(!items.length)return
 if(!downloads)downloads=new AbortController()
 if(!mediaObserver&&window.IntersectionObserver)mediaObserver=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries)if(isIntersecting&&target.isConnected){
     mediaObserver.unobserve(target);media(target)
   }
 },{rootMargin:'180px'})
 for(const el of items){
   el.dataset.watched='1'
   el.closest('figure').querySelector('button').disabled=true
   const box=el.getBoundingClientRect()
   if(mediaObserver&&(box.top>innerHeight+180||box.bottom< -180))mediaObserver.observe(el)
   else media(el)
 }
}
async function media(el){
 const open=el.closest('figure').querySelector('button')
 open.disabled=true
 const r=await requestNexis('/'+el.dataset.file,{headers,signal:downloads.signal}).catch(()=>null)
 if(!el.isConnected)return
 if(!r?.ok){open.textContent=t('Файл недоступен','File unavailable');return}
 const blob=await r.blob().catch(()=>null)
 if(!blob){open.textContent=t('Файл недоступен','File unavailable');return}
 if(!el.isConnected)return
 const url=URL.createObjectURL(blob)
 urls.push(url);el.src=url;open.disabled=false
}
async function moreWorks(button){
 button.disabled=true
 try{
  const r=await requestNexis('/gallery?before='+s.galleryNext,{headers})
  if(!r.ok)throw Error()
  const next=await r.json()
  if(!button.isConnected)return
  const offset=s.gallery.length
  s.gallery.push(...next.gallery);s.galleryNext=next.galleryNext
  if(!s.galleryNext)button.remove()
  $('#view .grid').insertAdjacentHTML('beforeend',works(next.gallery,offset))
  observeGallery()
 }catch{if(button.isConnected)toast(t('Не удалось загрузить работы','Could not load creations'))}
 finally{button.disabled=false}
}
function readable(hex){
 const channels=hex.slice(1).match(/../g).map(x=>parseInt(x,16)/255)
 const luminance=channels.reduce((sum,c,i)=>sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4),0)
 return luminance>.179?'#000':'#fff'
}
function applyAccent(a){
 const root=document.documentElement.style
 root.setProperty('--a',a)
 root.setProperty('--ink',readable(a))
 root.setProperty('--highlight',readable(a)==='#fff'?'color-mix(in srgb, var(--a) 28%, white)':'color-mix(in srgb, var(--a) 62%, white)')
}
function works(list,offset=0){return list.map(([file,text],i)=>`<figure>${file.endsWith('mp4')?'<video controls playsinline':'<img alt="'+esc(text.slice(0,90))+'"'} data-file="${file}">${file.endsWith('mp4')?'</video>':''}<figcaption>${esc(text.slice(0,90))}</figcaption>${btn('open',t('Открыть','Open'),'',offset+i)}</figure>`).join('')}
function gallery(){
 return '<h2>'+t('Галерея','Gallery')+'</h2>'+(s.gallery.length?'<div class="grid">'+works(s.gallery)+'</div>'+(s.galleryNext?btn('more',t('Показать ещё','Load more'),'full'):''):'<div class="empty">'+scenery('orbit')+'<h3>'+t('Здесь будут твои работы','Your creations live here')+'</h3><p>'+t('Создай первое фото или видео в студии.','Make your first image or video in the studio.')+'</p>'+btn('studio',t('В студию','Create'),'primary')+'</div>')
}
// Motion never changes the stored anchor or delays an action.
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const canMove=()=>look.motion&&!reduced.matches&&!document.hidden
const motionJobs=new Map()
function motion(el,frames,duration=210,delay=0){
 if(!el||!el.animate||!canMove())return
 motionJobs.get(el)?.cancel()
 const job=el.animate(frames,{duration,delay,easing:'cubic-bezier(.2,.8,.25,1)',fill:'backwards'})
 motionJobs.set(el,job)
 job.onfinish=job.oncancel=()=>{if(motionJobs.get(el)===job)motionJobs.delete(el)}
}
function stopMotion(){
 for(const job of motionJobs.values())job.cancel()
 motionJobs.clear()
 document.querySelectorAll('.confetti').forEach(el=>el.remove())
}
reduced.addEventListener?.('change',stopMotion)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden)stopMotion()
 document.body.classList.toggle('backgrounded',document.hidden)
})
const tabs=['home','discover','studio','gallery','settings']
function renderTabs(){
 const nav=$('nav')
 const active=page==='pet'?'settings':page
 if(nav.lang!==document.documentElement.lang||!nav.children.length){
  nav.lang=document.documentElement.lang
  nav.setAttribute('aria-label',t('Разделы','Navigation'))
  nav.innerHTML=tabs.map((k,i)=>btn(k,icon(k)+t(['Главная','Открытия','Создать','Галерея','Настройки'][i],['Home','Explore','Create','Gallery','Settings'][i]))).join('')
 }
 const idx=tabs.indexOf(active)
 nav.style.setProperty('--tab',idx)
 for(const el of nav.children){
  const current=el.dataset.a===active
  if(current&&!el.classList.contains('active'))motion(el.querySelector('svg'),[
   {transform:'scale(.86)'},{transform:'scale(1.13) translateY(-2px)',offset:.52},{transform:'none'}],280)
  el.classList.toggle('active',current)
  if(current)el.setAttribute('aria-current','page')
  else el.removeAttribute('aria-current')
 }
}
function enterPage(from){
 motionJobs.get(view)?.cancel()
 if(from===page||!canMove())return
 const order=p=>p==='pet'?4:tabs.indexOf(p)
 const dx=10*Math.sign(order(page)-order(from))
 // The landscape and the draggable companion stay in document space.
 const area=page==='home'?view.querySelectorAll(':scope > :not(.welcome)'):[view]
 area.forEach((el,i)=>motion(el,[{opacity:.42,translate:dx+'px 5px'},{opacity:1,translate:'0px 0px'}],210,Math.min(i*18,70)))
 if(page==='home')motion($('body>.pet .face'),[{scale:'.93 1.03'},{scale:'1.04 .96',offset:.55},{scale:'1'}],320)
}
function updateViewport(){
 const vv=window.visualViewport
 const root=document.documentElement
 const active=document.activeElement
 const editing=active?.matches('textarea,input:not([type=color],[type=checkbox],[type=range],[type=file])')
 const height=Math.round(vv?.height||innerHeight)
 const inset=Math.max(0,innerHeight-height-(vv?.offsetTop||0))
 const keyboard=editing&&(innerHeight-height>95||matchMedia('(pointer:coarse)').matches||height<480)
 root.classList.toggle('typing',!!keyboard)
 root.style.setProperty('--visible-height',height+'px')
 root.style.setProperty('--vv-top',(vv?.offsetTop||0)+'px')
 root.style.setProperty('--keyboard-gap',(keyboard?inset:0)+'px')
 if(modal.open&&modal.classList.contains('catalogue'))fitCatalogue()
 if(keyboard&&active?.isConnected&&vv?.scale===1){
  const rect=active.getBoundingClientRect(),top=vv?.offsetTop||0
  if(rect.bottom>top+height-10||rect.top<top+8)active.scrollIntoView({block:'center',behavior:'instant'})
 }
}
let viewportFrame
function requestViewport(){
 cancelAnimationFrame(viewportFrame)
 viewportFrame=requestAnimationFrame(updateViewport)
}
window.visualViewport?.addEventListener('resize',requestViewport)
window.visualViewport?.addEventListener('scroll',requestViewport)
window.addEventListener('resize',requestViewport)
document.addEventListener('focusin',requestViewport)
document.addEventListener('focusout',requestViewport)
updateViewport()


function render(){
 for(const [el,job] of motionJobs)if(view.contains(el)||el.closest('body>.pet'))job.cancel()
 urls.forEach(u=>URL.revokeObjectURL(u));urls=[]
 mediaObserver?.disconnect();downloads?.abort();downloads=null
 applyAccent(s.p.accent)
 document.documentElement.lang=en()?'en':'ru'
 setLook()
 document.body.dataset.page=page
 $('header').innerHTML=btn('models','<span>'+esc(model().title)+(model().cost?' · '+model().cost+' ✦':'')+'</span>'+icon('down'),'selector')+btn('pro',icon('bolt')+' Pro','pro')+btn('wallet','✦ '+s.balance,'wallet')
 renderTabs()
 view.innerHTML=({home,discover,studio,gallery,settings,pet:customize})[page]()

 bindPet()
 if(page==='studio'){
   if(mode!=='video'||s.videoAvailable)cost(true)
   for(const name of ['image','video'])view.querySelector('[data-a='+name+']').setAttribute('aria-pressed',mode===name)
 }
 if(page==='discover'&&taskQuery){
  $('#searchTasks').value=taskQuery
  filterResults($('#searchTasks'))
 }

 $('.wallet').setAttribute('aria-label',t('Баланс и лимиты','Balance & limits')+' · '+s.balance+' ✦')
 $('nav .active')?.setAttribute('aria-current','page')
 document.querySelectorAll('header button,nav button,#view button,#view input,#view textarea,#view select').forEach(el=>{el.disabled=busy})
 observeGallery()
}
const positions={}
let taskQuery=''
function go(k){
 const previous=page
 positions[page]=window.scrollY
 page=k
 render()
 scrollTo(0,k===previous?0:positions[k]||0)
 enterPage(previous)
}

async function act(data,next=page,msg=''){
 if(busy)return
 busy=true
 const previous=page
 const creating=['image','video'].includes(data.action)
 notice=data.action==='video'?t('Создаю видео…','Creating a video…'):t('Рисую…','Drawing…')
 if(creating)render()
 let done=false
 if(creating)comment($('#prompt'),data.action==='video'?['dance','Мотор!','Камера, поехали!']:['spark','Кисточки наготове!','Колдую над пикселями…'],true)
 try{
  await positionSave
  await api(data)
  done=true
  if(creating){photo='';studioText=drafts[mode]='';positions.gallery=0;scrollTo(0,0)}
  page=next
  if(msg)toast(msg)
 }catch(e){
  if(creating && e instanceof TypeError){
   toast(t('Связь прервалась. Проверь галерею перед новой попыткой.','Connection lost. Check Gallery before trying again.'))
  }else toast(e.message)
 }
 finally{
  busy=false;render();enterPage(previous)
  if(creating&&done)comment($('[data-file]'),['joy','Получилось! Откроем?','Ура! Новая работа в галерее!'],true)
 }
}
function rankedModels(list){
 const tier={Pro:2,Free:1}
 // Pro has no per-message spark charge. Feature the flagship variants first.
 const featured=['gpt-6-3-astra','claude-opus-5-5','claude-fable-5-2','gpt-6-2-astra','gpt-6-astra','grok-4-20-multi-agent','gpt-6-2-sol']
 const rank=m=>m.tier==='Pro'&&featured.includes(m.id)?featured.indexOf(m.id):featured.length
 return [...list].sort((a,b)=>(tier[b.tier]||0)-(tier[a.tier]||0)||rank(a)-rank(b)||b.cost-a.cost)
}
let favorites=new Set()
try{favorites=new Set(JSON.parse(localStorage.getItem('nexis-stars')||'[]'))}catch{}
const normalizeSearch=str=>str.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/g,'')
function filterResults(field){
 const isModel=field.id==='searchModels'
 const q=normalizeSearch(field.value)
 if(!isModel)taskQuery=field.value
 const starred=isModel&&modal.querySelector('.starFilter').getAttribute('aria-pressed')==='true'
 let total=0
 for(const group of (isModel?modal:view).querySelectorAll('.category')){
  let count=0
  for(const el of group.querySelectorAll(isModel?'.choice':'.entry')){
   const text=(group.querySelector('h3')?.textContent||'')+el.textContent
   el.hidden=(starred&&!favorites.has(el.dataset.id))||!normalizeSearch(text).includes(q)
   if(isModel)el.parentElement.hidden=el.hidden
   if(!el.hidden)count++
  }
  group.hidden=!count
  total+=count
 }
 const empty=$(isModel?'#noModels':'#noTasks')
 empty.hidden=!!total
 if(isModel)empty.textContent=starred&&!favorites.size?t('Нажми звезду рядом с моделью, чтобы сохранить её здесь.','Star a model to save it here.'):t('Модель не найдена','No matches')
}
function fitCatalogue(){
 const anchor=$('header .selector')
 const height=window.visualViewport?.height||innerHeight
 const b=anchor.getBoundingClientRect()
 const compact=modal.dataset.dropdown==='true'&&height>=490&&b.top>=0&&b.bottom<height-240&&!document.documentElement.classList.contains('typing')
 modal.classList.toggle('compact',compact)
 if(!compact){modal.removeAttribute('style');return}
 modal.style.left=Math.max(8,Math.min(innerWidth-modal.offsetWidth-8,b.left))+'px'
 modal.style.top=Math.max(8,b.bottom+6)+'px'
 modal.style.maxHeight='min(440px, '+(height-b.bottom-16)+'px)'
}
function models(anchor){
 const choices=rankedModels(s.models).map(m=>'<div class="modelRow">'+btn('model',`<span><b>${esc(m.title)}</b> ${m.vision?'<span class="vision" title="'+t('Понимает фото','Understands images')+'" aria-label="'+t('Понимает фото','Understands images')+'" role="img">'+icon('gallery')+'</span> ':''}${m.tier?'<em class="badge '+m.tier+'">'+m.tier+(m.locked?' 🔒':'')+'</em>':'<em class="badge test">'+t('Тест','Test')+'</em>'}${m.cost?'<em class="sparks">'+m.cost+' ✦</em>':''}<small>${esc(m.desc)}</small></span><i>${m.id===s.chosen?'✓':''}</i>`,'choice',m.id)+`<button data-a="favorite" class="star" data-id="${esc(m.id)}" aria-label="${t('Избранное','Favorite')} · ${esc(m.title)}" aria-pressed="${favorites.has(m.id)}">${icon('star')}</button></div>`).join('')
 dialog(t('Модели','Models'),`<div class="modelSearch"><input type="search" id="searchModels" aria-label="${t('Поиск моделей','Model search')}" class="finder" placeholder="${t('Найти модель','Search models')}"><button data-a="starFilter" class="starFilter" aria-label="${t('Только избранные','Favorites only')}" title="${t('Только избранные','Favorites only')}" aria-pressed="false">${icon('star')}</button></div><section class="category">${choices}</section><p id="noModels" hidden>${t('Модель не найдена','No matches')}</p>`)
 modal.className='catalogue'
 modal.dataset.dropdown=String(!!anchor?.classList.contains('selector'))
 fitCatalogue()
 modal.scrollTop=0
}
modal.addEventListener('click',e=>{
 if(e.target!==modal||busy||modal.classList.contains('intro'))return
 const r=modal.getBoundingClientRect()
 if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()
})
document.addEventListener('click',async e=>{
 const b=e.target.closest('button[data-a]')
 if(!b||busy)return
 const {a,id}=b.dataset
 if(a==='pro')return showPro()
 if(a==='wallet')return wallet()
 if(a==='trial'){
  const cost=s.trial.cost
  return dialog(t('Подтвердить обмен','Confirm exchange'),'<p>'+t('Списать ','Spend ')+cost+t(' ✦ за 24 часа Pro? Останется ',' ✦ for 24 hours of Pro? Remaining balance ')+(s.balance-cost)+' ✦</p>'+btn('activateTrial',t('Подтвердить','Confirm'),'full primary')+btn('pro',t('Отмена','Cancel'),'full'))
 }
 if(a==='activateTrial'){
  closeModal()
  await act({action:'trial',confirm:true,expectedCost:s.trial.cost},page,t('Pro активирован на сутки','Pro activated for 24 hours'))
  if(s.pro)showPro()
  return
 }
 if(a==='favorite'){
  const updated=new Set(favorites)
  if(updated.has(id))updated.delete(id);else updated.add(id)
  try{localStorage.setItem('nexis-stars',JSON.stringify([...updated]))}
  catch{return toast(t('Не удалось сохранить избранное','Could not save favorites'))}
  favorites=updated
  b.setAttribute('aria-pressed',favorites.has(id))
  motion(b.querySelector('svg'),[{scale:'.76',rotate:'-16deg'},{scale:'1.22',rotate:'8deg',offset:.47},{scale:'1',rotate:'0deg'}],300)
  filterResults($('#searchModels'))
  return
 }
 if(a==='starFilter'){
  b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')
  filterResults($('#searchModels'))
  modal.scrollTop=0
  return
 }
 if(a==='deleteMedia'){
  const file=s.gallery[Number(id)]?.[0]
  if(file && confirm(t('Удалить работу и её описание навсегда?','Delete this work and its prompt permanently?'))){
   closeModal()
   await act({action:'deleteMedia',id:file,confirm:true},'gallery')
  }
  return
 }
 if(a==='reuse'){
  const [file,text]=s.gallery[Number(id)]
  const target=file.endsWith('.mp4')&&s.videoAvailable?'video':'image'
  drafts[mode]=studioText
  if(target==='image'&&photo){
   if(!confirm(t('Заменить черновик и убрать прикреплённое фото?','Replace the draft and detach the photo?')))return
   photo=''
  }else if(drafts[target]&&drafts[target]!==text&&!confirm(t('Заменить текущий черновик?','Replace your current draft?')))return
  closeModal()
  mode=target
  drafts[target]=studioText=text
  positions.studio=0
  go('studio')
  $('#prompt').focus()
  return
 }
 if(a==='rename')return editNickname()
 if(a==='models')return models(b)
 if(a==='appearance')return appearance()
 if(a==='wall'){draftLook.wall=id;return updateSample()}
 if(a==='autoPicks'){draftLook.shortcuts=[];return updateSample()}
 if(a==='resetLook'){
  draftLook={...defaults}
  modal.querySelectorAll('[data-look]').forEach(el=>{
    if(el.type==='range')el.value=draftLook.light
    else el.checked=draftLook[el.dataset.look]
  })
  return updateSample()
 }
 if(a==='saveLook'){
  try{localStorage.setItem('nexis-look-v1',JSON.stringify(draftLook))}
  catch{return toast(t('Браузер не сохранил настройки','Settings could not be saved'))}
  look=draftLook
  closeModal()
  render()
  if(page==='home')scrollTo(0,0)
  return
 }
 if(a==='intro')return onboarding()
 if(a==='next')return advance()
 if(a==='prev'){step--;return introPage()}
 if(a==='skip'){if([2,3].includes(step)){
  const [key,custom]=step===2?['roles','myRole']:['favorites','myTopic']
  setup[key]=[...(s.p[key]||[])];setup[custom]=s.p[custom]||''
  return advance()
 }if(step===4)setup.nickname=s.p.nickname||'';return finishIntro()}
 if(a==='togglePick'){
  const list=step===2?setup.roles:setup.favorites
  if(list.includes(id))list.splice(list.indexOf(id),1)
  else list.push(id)
  b.classList.toggle('active',list.includes(id))
  b.setAttribute('aria-pressed',String(list.includes(id)))
  return
 }
 if(a==='randomName'){
  const names=(en()?['Nova','Sky','Sunny','Pixel']:['Искра','Космос','Солнышко','Пиксель']).filter(x=>x!==setup.nickname)
  modal.querySelector('input').value=setup.nickname=names[Math.floor(Math.random()*names.length)]
  return
 }
 if(a==='introTopic')return finishIntro('home',id)
 if(a==='exploreIntro')return finishIntro('discover')
 if(a==='task')return beginTask(id)
 if(a==='archives')return showChats()
 if(a==='persona')return styleEditor()
 if(a==='savePersona'){
  const d={action:'prefs'}
  for(const field of modal.querySelectorAll('[data-persona]'))d[field.dataset.persona]=field.type==='checkbox'?field.checked:field.value
  closeModal()
  return act(d,page,t('Стиль сохранён','Style saved'))
 }
 if(a==='restore'){
  if(!confirm(t('Вернуться к этому диалогу в Telegram?','Restore this Telegram conversation?')))return
  busy=true
  try{await api({action:'restore',id});closeModal();render();returnToChat()}
  catch(err){toast(err.message)}
  finally{busy=false;render()}
  return
 }
 if(a==='daily')return schedule()
 if(a==='setDaily'||a==='unsetDaily'){
   const daily=a==='setDaily'?{key:$('#dailyKey').value,at:$('#at').value}:null
   if(daily&&!daily.at)return toast(t('Выбери время','Select a time'))
   closeModal()
   return act({action:'prefs',daily},page,t('Сохранено','Saved'))
 }
 if(a==='close')return closeModal()
 if(a==='more')return moreWorks(b)
 if(a==='open'){
  const [file,text]=s.gallery[id],url=document.querySelectorAll('[data-file]')[id].src
  if(!url)return toast(t('Файл загружается','Loading file'))
  const isVideo=file.endsWith('mp4')
  dialog(t('Галерея','Gallery'),`${isVideo?'<video controls src="'+url+'"></video>':'<img alt="Nexis" src="'+url+'">'}<p>${esc(text)}</p><a download="${file}" href="${url}">${t('Скачать','Download')}</a>${btn('reuse',t('Взять описание в студию','Use prompt in studio'),'full reuse',id)}${btn('deleteMedia',t('Удалить работу','Delete work'),'full',id)}`)
  return
 }
 if(a==='upload'){
  if(photo){photo='';b.textContent=page==='studio'?t('+ Добавить фото для правки','+ Add a photo to edit'):'+';if(page==='studio'){$('#prompt').placeholder=t('Что нарисовать?','What should I draw?');cost(false)}return}
  return $('#upload').click()
 }

 if(a==='gear'&&!s.p.owned.includes(id))return dialog(esc(t(id,englishGear[gears.indexOf(id)])),btn('buy',t('Купить за ','Buy for ')+s.shop[id]+' ✦','primary',id))
 closeModal()
 if(a==='resetColor'){
  if(s.p[id]===baseColor)return toast(t('Уже выбран базовый цвет','Already using the default color'))
  return act({action:'prefs',[id]:baseColor},page,t('Базовый цвет восстановлен','Default color restored'))
 }
 if(a==='dock')return act({action:'prefs',dock:true})

 if(a==='gear')return act({action:'prefs',gear:id})
 if(a==='model'&&s.models.find(m=>m.id===id)?.locked)return showPro()
 if(a==='model'&&id===s.chosen)return
 if(a==='model')return act({action:a,id},page,t('Выбрана модель · ','Selected · ')+s.models.find(m=>m.id===id).title)
 if(a==='buy')return act({action:a,id})
 if(a==='gift')return s.gift?act({action:a},page,t('Подарок получен ✦','Gift claimed ✦')):toast(t('Следующий подарок завтра','Next gift tomorrow'))

 if(a==='template'||a==='manual'){
   const input=$('#prompt')
   if(a==='template'){
    const x=presets[+id]
    const line=t(x[2],x[3])+(mode==='video'?' '+t(x[4],x[5]):'')
    if(!input.value.includes(line)){
     if(input.value.length+line.length+1>input.maxLength)return toast(t('Слишком длинное описание','Prompt too long'))
     input.value=(input.value.trim()+' '+line).trim()
    }
    input.dispatchEvent(new Event('input',{bubbles:true}))
   }
   input.focus()
   input.scrollIntoView({block:'center'})
   return
 }
 if(a==='generate'){
  if(!s.images.some(m=>m.id===$('#generator').value))return showPro()
  if(!studioText.trim())return toast(t('Добавь описание','Add a description'))
  cost(false)
  const d={action:mode,expectedCost:studioOptions[mode].cost,prompt:studioText,id:$('#generator').value}
  if(mode==='image'){
   d.photo=photo
   d.requestId=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,'0')).join('')
  }
  else {d.duration=$('#duration').value;d.resolution=$('#resolution').value}
  if(confirm($('[data-a=generate]').textContent+t('? Некси улучшит промпт. Расход — 1 сообщение и 1 фото. Используется баланс AnyModel.','? Nexi will refine your prompt. Uses 1 message, 1 image and AnyModel credit.')))act(d,'gallery')
  return
 }
 if(a==='image'||a==='video'){if(a===mode)return;drafts[mode]=studioText;mode=a;studioText=drafts[mode];go('studio');motion($('#prompt'),[{opacity:.5,translate:'0 4px'},{opacity:1,translate:'0 0'}]);return}
 go(a)
})
document.addEventListener('input',e=>{
 if(e.target.id==='accent')return applyAccent(e.target.value)
 if(e.target.id==='color'){
  // Keep the native picker open. The change handler persists the final value.
  const preview=view.querySelector('.pet-preview .pet')
  preview?.style.setProperty('--c',e.target.value)
  preview?.style.setProperty('--face-ink',faceInk(e.target.value))
  return
 }
 if(e.target.dataset.look){
   draftLook[e.target.dataset.look]=e.target.type==='range'?Number(e.target.value):e.target.checked
   return updateSample()
 }


 if(['searchTasks','searchModels'].includes(e.target.id)){
  filterResults(e.target)
  if(e.target.id==='searchModels')modal.scrollTop=0
 }
 if(e.target.id==='prompt'){studioText=e.target.value;cost(false)}
 if(e.target.matches('#prompt')&&!e.isComposing)onDraft(e.target)
})
document.addEventListener('pointerover',e=>{
 const card=e.target.closest('figure')
 if(!card||card.contains(e.relatedTarget)||quiet||modal.open)return
 const target=card.querySelector('[data-file]')
 if(!target)return
 lookAt($('body>.pet'),target)
 clearTimeout(hoverTimer)
 hoverTimer=setTimeout(()=>{if(card.matches(':hover')&&!modal.open)comment(target,['peek','Давай поближе?','Откроем вот эту?'])},680)
})
document.addEventListener('change',e=>{
 const {id,value,files}=e.target
 if(e.target.hasAttribute('data-slot')){
  const picks=quickPicks(draftLook),i=Number(e.target.dataset.slot),old=picks.indexOf(value)
  if(old>=0)picks[old]=picks[i]
  picks[i]=value
  draftLook.shortcuts=picks
  return updateSample()
 }
 if(id==='reactions'){
  quiet=!e.target.checked
  localStorage.setItem('nexi-quiet',quiet?'1':'0')
  return
 }
 if(['lang','nickname','name','shape','tone','accent','color'].includes(id))act({action:'prefs',[id]:value})
 if(['generator','duration','resolution'].includes(id))cost(id==='generator')
 if(id==='upload'&&files[0]){
  const f=files[0];e.target.value=''
  if(f.size>8*1024*1024)return toast(t('Фото до 8 МБ','Photo size limit is 8 MB'))
  const reader=new FileReader()
  const attach=$('.attach,[data-a=upload]')
  reader.onload=()=>{
   if(!attach?.isConnected)return
   photo=reader.result;attach.textContent=t('✕ фото','✕ photo')
   if(page==='studio'){$('#prompt').placeholder=t('Что изменить на фото?','What should change in the photo?');cost(false)}
   comment(attach,['peek','Фото на месте! Что изменим?','О, у нас снимок!'],true)
  }
  reader.readAsDataURL(f)
 }
})
function openModelLink(){
 const section=new URLSearchParams(location.search).get('open')
 if(!s||busy)return
 if(['#models','#tiers'].includes(location.hash)||section==='models')models()
 else if(section==='studio')go('studio')
 else if(section==='pro')showPro()
 else if(section!=='home')return false
 const current=new URL(location.href)
 current.searchParams.delete('open')
 history.replaceState(null,'',current.pathname+current.search+(headers['X-Telegram']?location.hash:''))
 return true
}
window.addEventListener('hashchange',openModelLink)
api().then(()=>{render();if(!openModelLink()&&!s.p.intro)onboarding()}).catch(e=>{
 const msg=document.querySelector('#launch p')
 if(msg)msg.textContent=e.message==='Failed to fetch'?'Сервер временно недоступен. Попробуй обновить через минуту.':e.message
 else view.textContent=e.message
})
window.addEventListener('focus',async()=>{
 if(!s||busy||dragging||modal.open||page==='studio'||page==='pet'||page==='gallery')return
 try{
  const before=JSON.stringify(s)
  const response=await requestNexis('/api',{headers})
  if(!response.ok)return
  const latest=await response.json()
  if(!busy&&!dragging&&!modal.open&&page!=='studio'&&page!=='pet'&&page!=='gallery'&&JSON.stringify(s)===before&&JSON.stringify(latest)!==before){
   s=latest
   render()
  }
 }catch{}
})

