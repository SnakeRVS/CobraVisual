(()=>{
const modules=[["QuickRespawn","Автоматический респавн после смерти","PLAYER",[["Сообщение после респавна","checkbox",true]]],["TapeMouse","Автоматический клик","PLAYER",[["Кнопка","select","Левая","Правая"],["Задержка (сек)","range",1.5,0.5,6,0.1]]],["LockSlot","Запрещает выбрасывать предметы из выбранных слотов","PLAYER",[["Слот 1","checkbox",false],["Слот 2","checkbox",false],["Слот 3","checkbox",false],["Слот 4","checkbox",false],["Слот 5","checkbox",false],["Слот 6","checkbox",false],["Слот 7","checkbox",false],["Слот 8","checkbox",false],["Слот 9","checkbox",false]]],["ItemScroller","Быстрое перекладывание предметов","PLAYER",[]],["ShiftTap","Автоматический Shift при ударе","PLAYER",[]],["AutoSprint","Автоматический спринт","PLAYER",[]],["MainMenu","Кастомное главное меню","VISUALS",[]],["Hud","Настройки визуального интерфейса","VISUALS",[["Режим","select","Основной"],["Стиль","select","Основной","Жидкое стекло"],["Цвет стекла","color","#68edb3"],["HUD Edge Glow","checkbox",false],["HUD Glow Strength","range",1,0.25,2,0.05],["Хотбар","checkbox",true],["Броня","checkbox",true],["Язык","select","Русский","Английский"],["Акцентный цвет","color","#68edb3"],["Тень","checkbox",true],["Блюр","checkbox",true],["Dynamic Island","checkbox",false],["Уведомления","checkbox",true],["Таргет","checkbox",true],["Хоткеи","checkbox",true],["Зелья","checkbox",true],["Кулдауны","checkbox",true],["Инвентарь","checkbox",true],["Плейлист","checkbox",true],["Быстрые сообщения","checkbox",false],["Медиаплеер","checkbox",false]]],["SmoothMotion","Плавная камера при беге и смене перспективы","VISUALS",[["Плавность","range",55,1,100,1],["Угол обзора","checkbox",true],["Камера F5","checkbox",true]]],["NoRender","Отключает рендер определенных элементов","VISUALS",[["Огонь","checkbox",true],["Тыква","checkbox",true],["Свечение","checkbox",false],["Таблица","checkbox",false],["Ники","checkbox",false],["Тряска","checkbox",true],["Тотем","checkbox",true],["Еда","checkbox",true],["Взрывы","checkbox",true]]],["SeeInvisible","Показывает невидимых игроков полупрозрачными","VISUALS",[]],["NoFluids","Убирает жидкости","VISUALS",[["Лава","checkbox",true],["Вода","checkbox",true]]],["Crosshair","Кастомный прицел","VISUALS",[["Размер","range",2,0.5,2.5,0.25],["Кастомный цвет","checkbox",false],["Цвет","color","#68edb3"]]],["AspectRatio","Изменяет соотношение сторон экрана","VISUALS",[["Mode","select","16:9","4:3","16:10","Custom"],["Ratio","range",1.77,0.1,5,0.01]]],["HitColor","Изменяет цвет сущности при получении урона","VISUALS",[["Свой цвет","checkbox",false],["Цвет удара","color","#68edb3"],["Режим покраски","select","Оттенок","Полная"],["Прозрачность","range",100,0,255,1],["Красить броню","checkbox",true]]],["HitRange","Показывает радиус удара","VISUALS",[["Отображать на других","checkbox",false],["Высота","range",0,0,2,0.05]]],["HitCounter","Счёт попаданий по игрокам","VISUALS",[["Размер","range",0.8,0.35,1.3,0.05],["Высота","range",0.62,0.15,2.2,0.05],["Скрывать мои попадания","checkbox",false],["Рендерить себя от 1 лица","checkbox",false],["Скрывать если нету попаданий","checkbox",false],["Сбросить статистику: ","bind","—"]]],["AutoSwap","Свапает предметы","PLAYER",[["Режим","select","Двойной","Тройной"],["Предмет 1","select","Тотем","Двойной"],["Предмет 2","select","Щит","Двойной"],["Только зачар. тотемы","checkbox",false],["Кнопка свапа","bind","—"]]],["AutoEat","Автоматически ест","PLAYER",[["Голод","range",14,0,19,1]]],["CustomModels","Кастомные модели игроков","VISUALS",[["Модель","select","Патрик"]]],["FrameESP","Свечение вокруг игроков","VISUALS",[["Режим цвета","select","Кастом","Разноцветный","Тема"],["Цвет","color","#68edb3"],["Сила свечения","range",0.5,0.2,1,0.05],["Дистанция","range",64,16,256,8]]],["Glow","Мягкое свечение вокруг уже подсвеченных силуэтов","VISUALS",[]],["CustomHitBox","Кастомный цвет хитбоксов","VISUALS",[["Заливка","checkbox",true],["Режим заливки","select","Обычная"],["Шейдер","select","Волны","Шейдер"],["Скорость шейдера","range",1,0.1,1,0.01],["Прозрачность шейдера","range",120,0,255,1],["Свой цвет","checkbox",false],["Цвет заливки","color","#68edb3"],["Цвет обводки","color","#68edb3"]]],["BlockOverlay","Обводка блоков","VISUALS",[["Режим","select","Обычный","Шейдер"],["Шейдер","select","Волны","Шейдер"],["Скорость шейдера","range",1,0.1,1,0.01],["Прозрачность контура","range",150,0,255,1],["Скорость анимации","range",2,1,3,0.1],["3D","checkbox",true],["Показывать заливку","checkbox",true],["Прозрачность заливки","range",50,0,255,1],["Свой цвет","checkbox",false],["Цвет 1","color","#68edb3"],["Градиент","checkbox",true],["Цвет 2","color","#68edb3"]]],["TNT Timer","Показывает время до взрыва динамита","VISUALS",[]],["Cooldowns","Показывает кулдауны в слотах","VISUALS",[["Хотбар","checkbox",true],["Инвентарь","checkbox",true]]],["Scoreboard","Кастомный скорборд","VISUALS",[["Поз X","range",-1,-1,3000,1],["Поз Y","range",-1,-1,2000,1],["Размер","range",1,0.5,2,0.05]]],["CustomWorld","Настройка визуала мира","VISUALS",[["Кастомное время","checkbox",false],["Время","range",12000,0,24000,100],["Кастомная погода","checkbox",false],["Погода","select","Ясно"],["Облака","checkbox",false],["Туман","checkbox",false],["Цвет тумана","color","#68edb3"],["Начало тумана","range",0.65,0,0.95,0.05],["Небо","checkbox",false],["Цвет неба","color","#68edb3"]]],["Emotions","Удерживай клавишу и выбери жест. Отпусти в центре, чтобы остановить эмоцию.","VISUALS",[["Колесо эмоций","bind","—"]]],["ItemPhysic","Физика предметов","VISUALS",[]],["ItemHelper","Подсветка и увеличение предметов","VISUALS",[["Прозрачность","range",100,0,255,1],["Пульсация","checkbox",false],["Фон","select","Круг","Подсветка слотов"]]],["FT Helper","Помощник для FunTime","MISC",[["Кнопка дезориентации","bind","—"],["Кнопка трапки","bind","—"],["Кнопка явной пыли","bind","—"],["Кнопка божьей ауры","bind","—"],["Кнопка пласта","bind","—"],["Рисовать радиус","checkbox",false],["Прозрачность","range",100,0,255,1]]],["AucSearch","Поиск предмета на аукционе","MISC",[["Кнопка поиска","bind","—"]]],["AutoReconnect","Автоматически переподключается после кика","MISC",[["Задержка перезахода","range",2,0.5,10,0.5]]],["PickUpLogger","Показывает информацию о поднятых предметах","MISC",[["Только донатерские","checkbox",false]]],["AutoEvent","Автоматический /event delay","MISC",[["Авто точка","checkbox",false],["Прописывать по таймеру","checkbox",false],["Таймер","range",60,20,600,1]]],["AutoResell","Автоматически перевыставляет вещи на аукционе","MISC",[["Режим","select","Обычный игрок","Князь"]]],["ClanInvest","Автоматически инвест монет","MISC",[]],["AutoMessage","Автоматические сообщения","MISC",[]],["AutoLogin","Автоматически регистрируется и логинится","MISC",[]],["NoCapsLock","Не позволяет писать капсом","MISC",[]],["Custom Sword","Заменяет визуальную модель меча в руках","MISC",[["Деревянный меч","select","Katana","Деревянный меч"],["Каменный меч","select","Katana","Каменный меч"],["Железный меч","select","Katana","Железный меч"],["Золотой меч","select","Katana","Золотой меч"],["Алмазный меч","select","Katana","Алмазный меч"],["Незеритовый меч","select","Katana","Незеритовый меч"]]],["HW Helper","Помощник для сервера HolyWorld","MISC",[["Рисовать радиус","checkbox",false],["Подсвечивать талисманы","checkbox",true]]],["Joiner","Автоматически заходит на режимы","MISC",[["Режим","select","SpookyTime","ReallyWorld"],["SpookyTime","select","Дуели","SpookyTime"],["ReallyWorld","select","Grief 1.16.5","ReallyWorld"],["Гриф","range",1,1,76,1]]],["Macros","Запускает команды по кнопкам","MISC",[["Количество макросов","range",1,0,10,1]]],["PvPSafe","Защита от выхода и команд в PVP","MISC",[]],["ChangeHand","Визуально меняет руки местами","VISUALS",[["Кнопка смены рук","bind","—"]]],["CustomHand","Кастомные руки","VISUALS",[["Свой цвет","checkbox",false],["Цвет","color","#68edb3"],["Прозрачность текстуры","range",150,0,255,1],["Градиент","checkbox",false],["Цвет градиента","color","#68edb3"],["Блюр","checkbox",true],["Обводка контура","checkbox",false],["Свечение","checkbox",false],["Цвет обводки","color","#68edb3"],["Сила блюра","range",3,1,10,1],["Прозрачность блюра","range",100,5,100,5],["Оттенок блюра","color","#68edb3"],["Режим цвета","select","От предмета"],["Сила","range",0.85,0,2,0.05],["Скорость подъёма","range",0,0,2,0.05],["Колебание","range",0.65,0,2,0.05],["Длина","range",0.95,0.1,2.5,0.05],["Яркость","range",0.9,0,2,0.05]]],["ViewModel","Настройка отображения рук","VISUALS",[["Right Scale","range",1,0.1,2,0.01],["Right X","range",0,-1,1,0.01],["Right Y","range",0,-1,1,0.01],["Right Z","range",0,-1,1,0.1],["Left Scale","range",1,0.1,2,0.01],["Left X","range",0,-1,1,0.01],["Left Y","range",0,-1,1,0.01],["Left Z","range",0,-1,1,0.1]]],["ClickGui","Настройки ClickGUI","VISUALS",[["Бинд ClickGUI","bind","—"],["Размер GUI","select","100%","50%","75%","125%","150%"],["Стиль","select","Основной","Жидкое стекло"],["Цвет стекла","color","#68edb3"],["GUI Edge Glow","checkbox",true],["GUI Glow Strength","range",1,0.25,2,0.05],["Акцентный цвет","color","#68edb3"],["Блюр панелей","checkbox",true],["Аниме-портреты","checkbox",true],["Сила блюра панелей","range",6,1,12,1]]],["Markers","Пользовательские метки","MARKS",[["Фон иконок","color","#68edb3"]]],["SwingAnimation","Анимации удара","VISUALS",[["Тип взмаха","select","Swipe","Down","Smooth","Smooth 2","Power","Feast","Twist","Default","Желейка"],["Сила взмаха","range",1,0.5,2,0.1],["Длительность взмаха","range",0.8,0.5,1.5,0.1],["Только при взмахе","checkbox",false]]],["StreamerMode","Скрывает никнейм игрока","MISC",[]],["opFPS","Выжимает весь фпс для майна с пк..","MISC",[]],["Freelook","Свободная камера при удержании клавиши","MISC",[["Кнопка активации","bind","—"],["Скорость","range",1,0.1,2,0.1]]],["FakePlayer","Спавнит фейкового игрока","MISC",[["В броне","checkbox",true],["С тотемом","checkbox",true]]],["NameTag","Отображает свой никнейм от 3 лица","VISUALS",[]],["HeartHelp","Сердца над игроками и животными","VISUALS",[["Игроки","checkbox",true],["Животные","checkbox",true],["Дальность","range",8,1,8,1]]],["Combo","Серия ударов по живым целям до первого промаха","VISUALS",[]],["Friends","Подсвечивает друзей сайта и блокирует прямые удары по ним","VISUALS",[["Не бить друзей","checkbox",true],["Зелёная броня","checkbox",true]]],["Hands","Живые анимации предмета в руке","VISUALS",[["Анимации","checkbox",true],["Тип анимации","select","Плавный","Шарп"],["Плавность","range",1,0.35,2.5,0.05],["Поменять руки","checkbox",false],["3D предметы (MB совместимость)","checkbox",false],["Лазанье и ползание","checkbox",true],["Плавание","checkbox",true]]],["SpeechBubbles","Сообщения из чата облачком над головой","VISUALS",[["Длительность (с)","range",5,2,15,0.5],["Размер","range",1,0.5,2.5,0.05],["Ширина строки","range",120,60,220,10],["Смещение вверх","range",0.55,0,2,0.05],["Дистанция видимости","range",25,4,48,1],["Своё сообщение","checkbox",true],["Фон","checkbox",true],["Цвет текста","color","#68edb3"]]],["FastLabel","Ставит метку","MISC",[["Прозрачность","range",255,0,255,1],["Цвет","color","#68edb3"],["Кнопка активации","bind","—"]]],["Client Sounds","Кастомные звуки","MISC",[["Громкость","range",1,0.1,3,0.1],["Включение/выключение модулей","checkbox",true],["Крит","checkbox",true],["Выберите режим: ","select","1"],["Режим крита","select","bell"]]],["TotemTracker","Отслеживает потерю тотема игроками","MISC",[]],["Cape","Анимированный плащ CobraVisual, видимый другим пользователям клиента","VISUALS",[]],["Zoom","Приближение камеры","VISUALS",[["Приблизить: ","bind","—"]]],["Gamma","Максимальная яркость","VISUALS",[]],["Animations","Плавные анимации","VISUALS",[]],["Fast Exp","Быстрое использование пузырьков опыта","PLAYER",[["Задержка","range",1,0,4,1]]],["Chat Helper","Улучшение чата","MISC",[["Анти-Спам","checkbox",true],["Сохранять историю","checkbox",true],["Исправление команд","checkbox",true]]],["FriendScreen","Показывает экраны друзей в реальном времени","VISUALS",[["Раздел","select","Друзья","Заявки"],["friend_screen_x","range",-1,-1,10000,1],["friend_screen_y","range",8,0,10000,1],["friend_screen_width","range",190,140,520,5],["friend_screen_compact_scale","range",1,0.5,2,0.05]]],["Armor Notifier","Уведомление о низкой прочности брони","VISUALS",[["Порог (%)","range",50,1,100,1],["Показывать процент","checkbox",true],["Scale","range",1,0.5,2,0.05]]],["AnarchyFinder","Ищет анархию с наименьшем онлайном","MISC",[]],["ShulkerPreview","Предпросмотр шалкеров","VISUALS",[["Кнопка просмотра","bind","—"]]],["HealHelper","Напоминает поесть для хила","PLAYER",[["Сытость ниже","range",17,0,20,1],["HP ниже","range",12,1,20,1],["Только если есть еда","checkbox",true],["Текст на экране","checkbox",true],["Уведомления","checkbox",true]]],["EffectRemind","Отображает под прицелом эффекты, которые скоро закончатся","VISUALS",[["Время до окончания (старт)","range",5,1,60,0.5],["Длительность показа","range",5,1,30,0.5],["Смещение Y","range",20,0,80,1],["Размер иконки","range",13,8,32,1],["Интервал","range",4,0,16,1],["Отображать время","checkbox",true],["Пульсация","checkbox",true],["Только баффы","checkbox",false]]],["GuiCustomized","GIF и картинки на фоне инвентаря и сундуков","VISUALS",[["Фон","select","None"],["Прозрачность","range",1,0.1,1,0.05],["Скорость","range",1,0.25,3,0.25],["Все контейнеры","checkbox",true],["Тёмные слоты","checkbox",true]]],["PotionHighlight","Подсвечивает баффы и дебаффы зелий в инвентаре","VISUALS",[["Режим цвета","select","Бафф / Дебафф","Цвет эффекта"],["Цвет баффов","color","#68edb3"],["Цвет дебаффов","color","#68edb3"],["Прозрачность","range",110,0,255,5],["Форма","select","Квадрат","Круг"],["Обводка","checkbox",true],["Стрелы с эффектами","checkbox",true]]],["Optimization","В режиме Ультра максимум FPS снижает лимит с 7 до 4 чанков и упрощает частицы и выпавшие предметы.","MISC",[["Режим","select","Ультра","Низкий","Средний"],["Максимум FPS","checkbox",true],["Лёгкий HUD","checkbox",true],["Упростить эффекты","checkbox",true],["Куллинг сущностей","checkbox",true],["7 чанков","checkbox",true],["Минимальная графика","checkbox",true],["Ухудшить текстуры","checkbox",true],["Отключить VSync","checkbox",true],["Убрать облака","checkbox",true],["Убрать погоду","checkbox",true]]],["Saturation","Насыщенность и цвет экрана","VISUALS",[["Насыщенность","range",1.3,0,3,0.05],["Сочность","range",0.2,0,1,0.05],["Контраст","range",1.05,0.5,2,0.05],["Яркость","range",1,0.5,1.5,0.05]]],["Fog Blur","Размытие тумана","VISUALS",[["Сила","range",15,5,20,1],["Дистанция","range",250,100,250,1],["Качество","select","Сбалансированно","Качественно"]]]];
const root=document.querySelector('#cv-demo').attachShadow({mode:'open'})
root.innerHTML=`
<style>
:host{display:block;width:100%;margin:0;min-width:0;scroll-margin-top:100px;color:#f5fffb;font:14px/1.45 Inter,system-ui,sans-serif;--a:#76efbe}
*{box-sizing:border-box;scrollbar-width:thin;scrollbar-color:#ffffff30 transparent}
header,nav,footer,.row,label,.tools{display:flex;align-items:center;gap:10px}
header{justify-content:space-between;margin-bottom:20px;flex-wrap:wrap}
h2,h3,p{margin:0}h2{font-size:clamp(24px,3vw,36px);letter-spacing:-.04em}p,small{color:#b4c2c7}small{font-size:12px}
button,input,select{font:inherit;color:inherit;accent-color:var(--a);border:0;border-radius:11px;background:#ffffff09;padding:10px;min-width:0}
button,select,input:not([type=search]){cursor:pointer}button{transition:.18s}button:hover{background:#ffffff16}button:active{transform:scale(.97)}
.scene{background:linear-gradient(110deg,#08121194,#08111961),url(chamber.png) center/cover;padding:5% 6%;border-radius:26px;box-shadow:inset 0 0 0 1px #ffffff18}
.frame{display:grid;grid-template-columns:184px minmax(0,1fr) minmax(0,1fr);gap:10px;border:1px solid #ffffff24;background:#080e13c9;backdrop-filter:blur(23px);border-radius:22px;padding:12px;box-shadow:0 16px 54px #0006}
aside,article,section{min-width:0;height:458px;overflow:auto;padding:8px;overscroll-behavior:contain}
section,article{background:#ffffff07;border-radius:15px}
nav{flex-direction:column;align-items:stretch;gap:4px}nav button,.row{display:flex;align-items:center;gap:10px;text-align:left;background:none}
svg{width:18px;height:18px;flex:none}b{font-weight:650}aside b{display:flex;align-items:center;gap:8px;font-size:17px;margin:6px 0 19px}img{width:30px}
.active{color:var(--a);background:color-mix(in srgb,var(--a) 12%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--a) 20%,transparent)}
.row{padding:3px 10px 3px 0;margin-top:5px;border-radius:11px}
.row button{flex:1;background:none;text-align:left;overflow-wrap:anywhere;padding:11px}
.row:hover{background:#ffffff0e}
input[type=checkbox]{appearance:none;width:32px;height:18px;padding:3px;flex:none;margin:0;background:#ffffff22;transition:.2s}
input[type=checkbox]:before{display:block;content:'';width:12px;height:12px;border-radius:50%;background:#fff;transition:.2s}
input:checked{background:var(--a)}input:checked:before{transform:translateX(14px);background:#10241e}
input[type=search]{width:100%;padding:12px}
article{padding:18px}h3{font-size:19px;overflow-wrap:anywhere}article p{margin:7px 0 14px;font-size:13px}
label{justify-content:space-between;padding:13px 0;border-top:1px solid #ffffff0f;flex-wrap:wrap;overflow-wrap:anywhere}
input[type=range]{width:100%;padding:0}input[type=color]{width:38px;height:30px;padding:3px}select{max-width:100%;background:#233039}
output{color:var(--a)}footer{margin-top:14px;flex-wrap:wrap}footer small{flex:1;min-width:170px}
.preview{display:grid;place-items:center;height:105px;background:linear-gradient(#0003,#0003),url(chamber.png) center/cover;border-radius:12px;margin:12px 0;overflow:hidden}
.preview span{font-size:26px;font-weight:bold;text-shadow:0 1px 5px #000}
@media(max-width:930px){.scene{padding:12px}.frame{grid-template-columns:1fr 1fr}aside{grid-column:1/-1;height:auto;padding:3px}aside b{display:none}nav{flex-direction:row;width:max-content}nav button{white-space:nowrap}}
@media(max-width:600px){.scene{padding:5px}.frame{padding:6px;gap:4px;grid-template-columns:44% 1fr;font-size:12px}article,section{padding:6px;height:385px}.row{gap:0;padding-right:3px}.row button{padding:12px 4px}h3{font-size:15px}header p{font-size:12px}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}

.tools{gap:4px;padding:4px;border-radius:16px;background:linear-gradient(110deg,#ffffff0e,#ffffff05);border:1px solid #ffffff15;box-shadow:0 6px 24px #0002;font-size:13px;font-weight:550}
.tools svg{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;width:16px}
.tools button,.tools .picker{display:flex;align-items:center;gap:9px;padding:0 13px;height:38px;border:0;border-radius:12px;cursor:pointer}
.tools button{background:transparent;color:#bdcaca}
.tools button:hover{background:#ffffff0b;color:white}
.tools button:hover svg{transform:rotate(-40deg)}
.tools svg{transition:transform .22s}
.tools .picker{background:#ffffff0a}
.picker svg{opacity:.65}
.dot{position:relative;width:17px;height:17px;border-radius:50%;background:var(--a);box-shadow:0 0 0 2px #ffffff18,0 0 14px color-mix(in srgb,var(--a) 35%,transparent)}
.tools input[type=color]{position:absolute;inset:0;width:100%;height:100%;opacity:0}
.picker:focus-within{outline:2px solid white}
article input[type=color]{border-radius:10px;padding:4px}
article input[type=color]::-webkit-color-swatch-wrapper{padding:0}
article input[type=color]::-webkit-color-swatch{border:0;border-radius:7px}
article input[type=color]::-moz-color-swatch{border:0;border-radius:7px}
footer small:last-child{flex:0 0 auto;text-align:right}
@media(max-width:680px){header{justify-content:center;text-align:center}.tools button,.tools .picker{padding:0 9px}}
</style>
<header><div><h2>Попробуй ClickGUI</h2><p>Выбери модуль и настрой его прямо здесь.</p></div><div class="tools"><label class="picker"><span class="dot"><input type="color" aria-label="Акцент интерфейса" value="#76efbe"></span>Цвет меню<svg viewBox="0 0 16 16"><path d="M4 6l4 4 4-4"/></svg></label><button title="Вернуть исходные настройки"><svg viewBox="0 0 24 24"><path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/></svg>Сбросить</button></div></header>
<div class="scene"><div class="frame"><aside><b><img alt="" src="logo.png">CobraVisual</b><nav></nav></aside>
<section><input type="search" aria-label="Поиск модулей" placeholder="Поиск по всем разделам"><div id="list"></div></section><article></article></div></div>
<footer><small>Демо · Настройки сбросятся при перезагрузке страницы. Игра и аккаунт не изменятся.</small><small id="count"></small></footer>`
const q=s=>root.querySelector(s),search=q('section input'),list=q('#list'),panel=q('article')
const tabs=['Визуалы','Инструменты','Конфиги','Метки','Косметика','События','Party','Друзья','CobraAI']
const paths=['M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z','M3 6h18M3 12h18M3 18h18M8 4v4m8 2v4m-9 2v4','M3 5h7l2 3h9v12H3Z','M12 22S4 14 4 9a8 8 0 1 1 16 0q0 5-8 13ZM9 9a3 3 0 1 0 6 0 3 3 0 1 0-6 0','M8 3h8m-6 0v7L4 20h16l-6-10V3M8 14h8','M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 6v6l4 2','M3 20v-3q6-7 12 0v3M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M17 4q6 4 0 7m0 3q5 1 4 6','M12 21 3 12C-2 4 8 1 12 7c4-6 14-3 9 5Z','M12 2q1 9 10 10-9 1-10 10-1-9-10-10 9-1 10-10Z']
const add=(i,n,d,o=[])=>modules.push([n,d,i,o])
const color=['Цвет','color','#76efbe'],check=n=>[n,'checkbox',true]
for(const n of ['Для боя','Для скриншотов'])add(2,n,'Пример конфигурации. В игре можно делиться настройками по коду.',[check('В избранном')])
add(3,'База','Пример метки в мире.',[color,['Иконка','select','⌂','⚑','✦'],check('Дистанция')])
for(const n of ['Aura','Плащи','Мечи','Луки','Арбалеты','Тотемы','Кристаллы','Булавы'])add(4,n,'Пример настройки косметики.',[color,check('Показывать на себе')])
for(const n of ['События','Шахты'])add(5,n,'Пример уведомлений сервера.',[check('Уведомления'),check('Звук')])
add(6,'Моя группа','Пример группы из двух игроков.',[['Метка','bind','Mouse 3'],check('Скрывать хитбоксы'),color])
for(const n of ['Cloud','River'])add(7,n,'Демонстрационный профиль друга.',[check('Уведомления'),check('Защита от удара')])
add(8,'CobraAI','Пример ответа на вопрос «Как сделать конфиг?» Открой ClickGUI правым Shift, выбери «Конфиги» и создай конфигурацию.')
const entries=modules.map(([name,desc,c,opts])=>({name,desc,tab:typeof c==='number'?c:c==='VISUALS'?0:c==='MARKS'?3:1,opts,values:[],on:false}))
let tab,current
function el(parent,tag,text){const e=document.createElement(tag);if(text!=null)e.textContent=text;parent.append(e);return e}
function count(){q('#count').textContent='Включено модулей · '+entries.filter(e=>e.on&&e.tab<2).length}
function toggle(parent,e){const t=el(parent,'input');t.type='checkbox';t.checked=e.on;t.setAttribute('aria-label',e.name);t.onchange=()=>{e.on=t.checked;count();if(e===current)preview()}}
function preview(){
 const box=q('.preview');if(!box)return
 const e=current,v=e.values
 box.replaceChildren()
 const s=el(box,'span',e.name==='Crosshair'?'＋':e.name==='База'?v[1]+' База'+(v[2]?' · 32м':''):e.name==='HeartHelp'?'♥ ♥ ♥ ♥ ♡':'✦')
 s.style.color=e.name==='Crosshair'&&!v[1]?'white':v.find(x=>/^#[\da-f]{6}$/i.test(x))||'var(--a)'
 if(e.name==='Crosshair')s.style.transform='scale('+v[0]/1.5+')'
 s.hidden=!e.on
}
function details(e){
 current=e;panel.replaceChildren();panel.scrollTop=0
 el(panel,'h3',e.name);el(panel,'p',e.desc)
 if(['Crosshair','База','HeartHelp','Aura'].includes(e.name))el(panel,'div').className='preview'
 e.opts.forEach(([title,type,def,...args],i)=>{
 const l=el(panel,'label',title),v=e.values[i]
 if(type==='range')el(l,'output',v)
 const f=el(l,type==='select'?'select':type==='bind'?'button':'input')
 if(type==='select')for(const s of [def,...args])el(f,'option',s)
 else if(type==='bind'){f.textContent=v;f.onclick=()=>{f.textContent='Нажми клавишу';f.onkeydown=ev=>{if(ev.key==='Tab')return;ev.preventDefault();ev.stopPropagation();f.textContent=e.values[i]=ev.key==='Escape'?'—':ev.code;f.onkeydown=null};f.onblur=()=>{f.textContent=e.values[i];f.onkeydown=null}};return}
 else f.type=type
 if(type==='range')[f.min,f.max,f.step]=args
 if(type==='checkbox')f.checked=v;else f.value=v
 f.oninput=()=>{e.values[i]=type==='checkbox'?f.checked:f.value;if(type==='range')l.querySelector('output').value=f.value;preview()}
 })
 if(e.tab<2){const l=el(panel,'label','Клавиша');const b=el(l,'button',e.key||'—');b.onclick=()=>{b.textContent='Нажми клавишу';b.onkeydown=ev=>{if(ev.key==='Tab')return;ev.preventDefault();ev.stopPropagation();b.textContent=e.key=ev.key==='Escape'?'—':ev.code;b.onkeydown=null};b.onblur=()=>{b.textContent=e.key||'—';b.onkeydown=null}}}
 preview()
}
function render(){
 const term=search.value.trim().toLowerCase()
 const items=entries.filter(e=>term?(e.name+' '+e.desc).toLowerCase().includes(term):e.tab===tab)
 list.replaceChildren();panel.replaceChildren();q('section').scrollTop=0
 if(!items.length){el(list,'p','Ничего не найдено');return}
 for(const e of items){
 const row=el(list,'div');row.className='row'
 const b=el(row,'button',e.name)
 b.onclick=()=>{q('.row.active')?.classList.remove('active');row.classList.add('active');details(e)}
 if(e.tab!==8)toggle(row,e)
 }
 const idx=!term&&tab===0?items.findIndex(e=>e.name==='Crosshair'):0
 list.children[Math.max(0,idx)].querySelector('button').click()
}
tabs.forEach((name,i)=>{
 const b=el(q('nav'),'button')
 b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[i]+'"/></svg>'+name
 b.onclick=()=>{q('nav .active')?.classList.remove('active');b.classList.add('active');tab=i;search.value='';render();if(i===0)q('nav').parentElement.scrollLeft=0}
})
search.oninput=render
const accent=q('.tools input')
accent.oninput=()=>root.host.style.setProperty('--a',accent.value)
q('.tools button').onclick=()=>{
 entries.forEach(e=>{e.on=['Crosshair','Hud','SmoothMotion','База','Aura','HeartHelp'].includes(e.name);e.values=e.opts.map(o=>o[2]);e.key=''})
 accent.value='#76efbe';accent.oninput();q('nav button').click();count()
}
q('.tools button').click()


})()