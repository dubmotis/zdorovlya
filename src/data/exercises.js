export const ZONES = {
  neck: { label: "Шия", intervalMin: 60 },
  thoracic: { label: "Грудний відділ", intervalMin: 90 },
  shoulders: { label: "Плечі", intervalMin: 60 },
  lowerBack: { label: "Поперек", intervalMin: 90 },
  pelvis: { label: "Таз", intervalMin: 90 },
  wrists: { label: "Зап'ястя та передпліччя", intervalMin: 45 },
  eyes: { label: "Зір", intervalMin: 30 },
  knees: { label: "Коліна", intervalMin: 120 },
  legs: { label: "Ноги", intervalMin: 120 },
  fullBody: { label: "Загальні вправи", intervalMin: 180 }
};

export const EXERCISES = {
  neck: [
    {
      title: "🕒 Шия затекла, як бетон!",
      motivation: "Твій C7 хребець під тиском. Дай йому рух.",
      steps: ["Нахили голову вперед-назад 20 сек", "Плавні оберти плечима 20 сек", "Кивки вліво-вправо 20 сек"],
      dopamine: "Твій хребет щойно став на 1 см довшим 😏",
      sourceTitle: "Mayo Clinic: Neck stretches",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "🐢 Досить бути черепахою",
      motivation: "Бокові м'язи шиї часто перенапружені після роботи за ноутбуком.",
      steps: ["Нахили вухо до правого плеча 20 сек", "Нахили вухо до лівого плеча 20 сек", "Повернись у нейтраль і зроби 5 глибоких вдихів"],
      dopamine: "Твій C7 хребець дякує тобі. Ти став на крок ближче до ідеальної постави.",
      sourceTitle: "Mayo Clinic: Neck stretches",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "🛑 C7 хребець просить допомоги!!",
      motivation: "Поза з висунутою вперед головою перевантажує задню лінію шиї.",
      steps: ["Сядь рівно і втягни підборіддя назад 10 разів", "Утримай нейтраль 10 сек", "Зроби легкий поворот голови вліво-вправо"],
      dopamine: "Ти щойно врятував свій C7 від перетворення на камінь!",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "🆙 Підніми підборіддя!",
      motivation: "Ізометричне навантаження м'яко активує стабілізатори шиї.",
      steps: ["Натисни лобом у долоню 10 сек", "Натисни потилицею в долоні 10 сек", "Повтори з правого та лівого боку по 10 сек"],
      dopamine: "Випрямився? Молодець! Мінус 30% до ймовірності головного болю ввечері.",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    },
    {
      title: "💆‍♂️ Шийний детокс",
      motivation: "Комбіновані рухи покращують контроль шийного відділу.",
      steps: ["Погляд у правий верхній кут 10 сек", "Погляд у лівий нижній кут 10 сек", "Повтори в іншій діагоналі 20 сек"],
      dopamine: "Розслаб плечі. Ти щойно скинув вантаж відповідальності за весь світ (принаймні, візуально).",
      sourceTitle: "Mayo Clinic: Neck stretches",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "🦒 Відчуй себе жирафом",
      motivation: "Опущені плечі зменшують зайву участь трапецій.",
      steps: ["Опусти плечі вниз і назад 10 сек", "Поверни голову вправо і вліво по 5 разів", "Заверши 3 спокійними вдихами"],
      dopamine: "Потягнись вгору! Твоя шия має бути лебединою, а не кам'яною.",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "🧱 Цегла в плечах?",
      motivation: "Повільна амплітуда допомагає безпечно зняти ригідність.",
      steps: ["Опусти підборіддя до грудей", "Проведи півколо до правого плеча 10 сек", "Повернись через центр до лівого плеча 10 сек"],
      dopamine: "Ще один підхід, і ти зможеш обернутися назад без допомоги плечей!",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    },
    {
      title: "🛡️ Щит проти остеохондрозу",
      motivation: "Напруга шиї часто пов'язана з поверхневим диханням.",
      steps: ["Вдих носом 4 секунди", "На видиху м'яко опусти підборіддя 6 секунд", "Повтори цикл 5 разів"],
      dopamine: "Ти переміг гравітацію. Твоя шия прослужить ще років 100.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "✨ Магія розслаблення",
      motivation: "Стабільні лопатки створюють кращу опору для шиї.",
      steps: ["Зведи лопатки 15 сек", "Утримуючи лопатки, зроби 5 легких кивків", "Розслаб плечі 10 сек"],
      dopamine: "Відчуваєш, як відпускає? Це твої м'язи кажуть \"дякую\".",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "🧘‍♀️ Дзен для хребта",
      motivation: "Ротація шиї потрібна для комфортної рухливості у побуті.",
      steps: ["Поверни голову і подивись через праве плече 15 сек", "Поверни голову і подивись через ліве плече 15 сек", "Повернись у нейтраль і поморгай 5 разів"],
      dopamine: "Мікро-пауза - макро-результат. Ти крутий, що дбаєш про себе.",
      sourceTitle: "Mayo Clinic: Neck stretches",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "🧠 Потилиця просить паузу",
      motivation: "Потиличні м'язи перевтомлюються під час довгого фокусу.",
      steps: ["Поклади долоні на потилицю", "Легко натисни головою у долоні 10 сек", "Розслабся і повтори 3 рази"],
      dopamine: "Ти щойно зняв затиск з потилиці. Голова вдячна, концентрація повертається.",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    }
  ],
  thoracic: [
    {
      title: "Розкрий грудний відділ",
      motivation: "Тривале сидіння стискає грудну клітку.",
      steps: ["Зведи лопатки 20 сек", "Підніми руки вгору і потягнись 20 сек", "Легкий поворот корпусу вліво/вправо 20 сек"],
      dopamine: "Постава стала вільнішою вже зараз.",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "Відкриття книги",
      motivation: "Ротація грудного відділу знімає скутість після сидіння.",
      steps: ["Сядь рівно, руки перед собою", "Відкрий праву руку назад 20 сек", "Повтори вліво 20 сек"],
      dopamine: "Груди розкрилися, дихати стало легше.",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "Розгинання на спинку",
      motivation: "Розгинання компенсує тривале згинання над столом.",
      steps: ["Сприся лопатками на спинку стільця", "М'яко відхились назад 15 сек", "Повернись у нейтраль і повтори 3 рази"],
      dopamine: "Постава стала більш вертикальною.",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    },
    {
      title: "Кутовий стрейч",
      motivation: "Передня лінія грудей укорочується при роботі за клавіатурою.",
      steps: ["Стань у дверному отворі", "Постав передпліччя на косяки", "Подай корпус вперед 20 сек"],
      dopamine: "Грудна клітка відкрилась, плечі відпустило.",
      sourceTitle: "Mayo Clinic: Office exercises",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "Кішка-корова сидячи",
      motivation: "Хвилеподібний рух покращує мобільність грудного сегмента.",
      steps: ["На вдиху розкрий груди", "На видиху округли спину", "Повтори 8 повільних циклів"],
      dopamine: "Спина рухається більш плавно.",
      sourceTitle: "Harvard Health: Back pain prevention",
      sourceUrl: "https://www.health.harvard.edu/pain/exercises-to-help-prevent-back-pain"
    },
    {
      title: "Лопатки донизу",
      motivation: "Контроль лопаток допомагає розвантажити верхню спину.",
      steps: ["Потягни лопатки вниз 10 сек", "Утримай і зроби 5 вдихів", "Розслаб і повтори 3 підходи"],
      dopamine: "Верх спини відчутно розвантажений.",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "Обійми себе",
      motivation: "Розтяг між лопатками корисний після статичної пози.",
      steps: ["Обійми себе руками", "Потягни лопатки врозтіч 20 сек", "Зміни положення рук і повтори"],
      dopamine: "Напруга між лопатками помітно зменшилась.",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    },
    {
      title: "Бічне витягнення",
      motivation: "Бокові ребра теж потребують руху для повного дихання.",
      steps: ["Підніми праву руку вгору", "Нахилися вліво 20 сек", "Зміни сторону 20 сек"],
      dopamine: "Дихання стало об'ємнішим.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Повороти сидячи",
      motivation: "Контрольовані повороти відновлюють функціональну ротацію.",
      steps: ["Поверни корпус вправо 15 сек", "Поверни корпус вліво 15 сек", "Повернись у центр і вирівняй дихання"],
      dopamine: "Тулуб рухається вільніше.",
      sourceTitle: "Harvard Health: Back pain prevention",
      sourceUrl: "https://www.health.harvard.edu/pain/exercises-to-help-prevent-back-pain"
    },
    {
      title: "Ангел біля стіни",
      motivation: "Вправа активує розгиначі та стабілізатори лопаток.",
      steps: ["Стань спиною до стіни", "Проведи руками вгору-вниз 8 разів", "Зберігай ребра в нейтралі"],
      dopamine: "Постава стабілізувалась без напруги.",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "Розкриття на вдиху",
      motivation: "Синхронізація руху з диханням підсилює ефект мобілізації.",
      steps: ["На вдиху розведи руки в сторони", "На видиху обійми себе", "Повтори 10 циклів"],
      dopamine: "Грудний відділ став рухливішим і спокійнішим.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    }
  ],
  shoulders: [
    {
      title: "Плечі потребують перерви",
      motivation: "М'язи трапеції накопичують напругу під час фокусу.",
      steps: ["Підйом-опускання плечей 20 сек", "Колові рухи вперед 20 сек", "Колові рухи назад 20 сек"],
      dopamine: "Мінус напруга, плюс легкість.",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    },
    {
      title: "Маятник руками",
      motivation: "Легкі махи покращують кровообіг у плечовому поясі.",
      steps: ["Нахились трохи вперед", "Розслаблено похитай руками 20 сек", "Повернись у вертикаль і струсни кистями"],
      dopamine: "Плечі стали м'якшими у русі.",
      sourceTitle: "Mayo Clinic: Office exercises",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "Зовнішня ротація без ваги",
      motivation: "Ротатори плеча важливі для стабільності суглоба.",
      steps: ["Притисни лікті до тулуба", "Розводь передпліччя назовні 10 разів", "Повільно поверни у вихідне"],
      dopamine: "Плечовий суглоб працює контрольовано.",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    },
    {
      title: "Ковзання по стіні",
      motivation: "Вправа активує правильний ритм лопатка-плече.",
      steps: ["Стань спиною до стіни", "Ковзай руками вгору 8 разів", "Тримай шию розслабленою"],
      dopamine: "Плечі рухаються більш злагоджено.",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "Перехресний стрейч",
      motivation: "Задня капсула плеча часто вкорочена від роботи мишею.",
      steps: ["Потягни праву руку через груди 20 сек", "Потягни ліву руку через груди 20 сек", "Зроби 3 спокійні вдихи"],
      dopamine: "Плечовий пояс відчутно відпустив.",
      sourceTitle: "Mayo Clinic: Office exercises",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "Y-підйоми сидячи",
      motivation: "Підсилення нижніх трапецій розвантажує шию.",
      steps: ["Підніми руки по діагоналі у форму Y 10 разів", "Опускай повільно", "Тримай лопатки стабільними"],
      dopamine: "Плечі відчувають опору, а не перевантаження.",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    },
    {
      title: "Кола ліктями",
      motivation: "Кругові рухи покращують синовіальне живлення суглоба.",
      steps: ["Поклади пальці на плечі", "Зроби кола ліктями вперед 20 сек", "Зроби кола назад 20 сек"],
      dopamine: "Плечові суглоби стали рухливішими.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Розтяг біцепса біля стіни",
      motivation: "Передня поверхня плеча часто перевантажена клавіатурою.",
      steps: ["Постав долоню на стіну позаду", "М'яко розверни корпус від руки 20 сек", "Повтори на іншу сторону"],
      dopamine: "Передня лінія плеча розкрилась.",
      sourceTitle: "Mayo Clinic: Office exercises",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "Депресія лопаток",
      motivation: "Звичка піднімати плечі створює хронічний тонус.",
      steps: ["Опусти плечі максимально вниз 10 сек", "Розслаб 5 сек", "Повтори 5 разів"],
      dopamine: "Напруга у верхніх трапеціях зменшилась.",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    },
    {
      title: "Дотягнись за спину",
      motivation: "Внутрішня ротація допомагає повсякденним рухам плеча.",
      steps: ["Заведи руку за спину до лопатки 15 сек", "Повтори іншою рукою 15 сек", "Заверши колами плечей"],
      dopamine: "Плечі стали слухнянішими у побутових рухах.",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    },
    {
      title: "Розкриття грудей з рушником",
      motivation: "Допоміжний інвентар робить розтяг м'якшим і контрольованим.",
      steps: ["Візьми рушник двома руками", "Підніми руки вгору і трохи назад 20 сек", "Повернись у вихідне без ривків"],
      dopamine: "Плечовий пояс став вільнішим.",
      sourceTitle: "NHS: Posture and back exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/exercises-for-better-posture/"
    }
  ],
  lowerBack: [
    {
      title: "Поперек у фокусі",
      motivation: "Статичне сидіння перевантажує поперек.",
      steps: ["Сядь рівно і зроби прогин/округлення 20 сек", "Нахил до колін сидячи 20 сек", "Скручування корпусу сидячи 20 сек"],
      dopamine: "Поперек отримав корисне перезавантаження.",
      sourceTitle: "Harvard Health: Back pain prevention",
      sourceUrl: "https://www.health.harvard.edu/pain/exercises-to-help-prevent-back-pain"
    },
    {
      title: "Нейтральний таз сидячи",
      motivation: "Пошук нейтралі зменшує компресію в попереку.",
      steps: ["Покатай таз вперед-назад 20 сек", "Знайди середнє положення", "Утримай 5 спокійних вдихів"],
      dopamine: "Поперек відчуває стабільну опору.",
      sourceTitle: "Harvard Health: Back pain prevention",
      sourceUrl: "https://www.health.harvard.edu/pain/exercises-to-help-prevent-back-pain"
    },
    {
      title: "Коліна до грудей сидячи",
      motivation: "М'яка флексія знімає втому розгиначів спини.",
      steps: ["Підтяни праве коліно до грудей 15 сек", "Підтяни ліве коліно до грудей 15 сек", "Повтори по 2 рази"],
      dopamine: "Напруга в попереку спала.",
      sourceTitle: "Mayo Clinic: Office exercises",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "Повороти тазу стоячи",
      motivation: "Кола тазом покращують рухливість попереково-тазового переходу.",
      steps: ["Стань на ширині таза", "Зроби кола тазом 20 сек", "Зміни напрямок ще 20 сек"],
      dopamine: "Рух у попереку став плавнішим.",
      sourceTitle: "Spine-health: Hip mobility",
      sourceUrl: "https://www.spine-health.com/wellness/exercise/hip-stretches-and-exercises"
    },
    {
      title: "Бічні нахили",
      motivation: "Латеральна мобільність зменшує однобічне перевантаження.",
      steps: ["Підніми праву руку і нахились вліво 20 сек", "Підніми ліву руку і нахились вправо 20 сек", "Повернись у нейтраль"],
      dopamine: "Боки тулуба стали еластичнішими.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Розвантаження у стійці",
      motivation: "Опора руками знімає частину осьового навантаження.",
      steps: ["Постав руки на стіл", "Відійди назад і витягни спину 20 сек", "Зроби 3 повільних вдихи"],
      dopamine: "Поперек розслабився без дискомфорту.",
      sourceTitle: "Harvard Health: Back pain prevention",
      sourceUrl: "https://www.health.harvard.edu/pain/exercises-to-help-prevent-back-pain"
    },
    {
      title: "Mini good morning",
      motivation: "Керований нахил вчить рухатися в кульшових суглобах.",
      steps: ["Руки на стегнах", "Легко нахилися вперед з прямою спиною 10 разів", "Повернись повільно"],
      dopamine: "Поперек працює без зайвих ривків.",
      sourceTitle: "Spine-health: Hip mobility",
      sourceUrl: "https://www.spine-health.com/wellness/exercise/hip-stretches-and-exercises"
    },
    {
      title: "Скручування лежачи",
      motivation: "Ротаційна декомпресія може зменшити м'язовий спазм.",
      steps: ["Ляж, коліна зігнуті", "Опусти коліна вправо 20 сек", "Опусти коліна вліво 20 сек"],
      dopamine: "Спина відчула м'яке полегшення.",
      sourceTitle: "Mayo Clinic: Office exercises",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "Розтяг сідничних",
      motivation: "Напружені сідниці можуть тягнути поперек у перевтому.",
      steps: ["Поклади щиколотку на протилежне коліно", "Нахились вперед 20 сек", "Повтори на іншу ногу"],
      dopamine: "Поперек і таз рухаються вільніше.",
      sourceTitle: "Spine-health: Hip mobility",
      sourceUrl: "https://www.spine-health.com/wellness/exercise/hip-stretches-and-exercises"
    },
    {
      title: "Дихання в нижні ребра",
      motivation: "Діафрагмальне дихання знижує загальний тонус попереку.",
      steps: ["Поклади долоні на нижні ребра", "Вдих у боки ребер 4 сек", "Видих 6 сек, повтори 6 разів"],
      dopamine: "Спина стала спокійнішою і м'якшою.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Коротка хода",
      motivation: "Коротка активна пауза живить міжхребцеві структури рухом.",
      steps: ["Пройдися кімнатою 40 сек", "Тримай крок м'яким", "Заверши 2 глибокими вдихами"],
      dopamine: "Поперек отримав здоровий руховий імпульс.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    }
  ],
  pelvis: [
    {
      title: "🪑 Ти - не частина крісла!",
      motivation: "Мала рухливість тазу посилює втому спини.",
      steps: ["Нахили тазу сидячи 20 сек", "Стисни-слабь сідниці 20 сек", "Плавні кола тазом стоячи 20 сек"],
      dopamine: "Вставай! Твоє тіло не було створено, щоб приймати форму офісного стільця.",
      sourceTitle: "Spine-health: Hip mobility",
      sourceUrl: "https://www.spine-health.com/wellness/exercise/hip-stretches-and-exercises"
    },
    {
      title: "🏃‍♂️ Таз потребує руху",
      motivation: "Чергове піднімання стегон активує глибокі згиначі.",
      steps: ["Підійми праве коліно 10 разів", "Підійми ліве коліно 10 разів", "Збережи рівну спину"],
      dopamine: "Твої згиначі стегна щойно розпрямилися. Кров потекла в потрібному напрямку!",
      sourceTitle: "Spine-health: Hip mobility",
      sourceUrl: "https://www.spine-health.com/wellness/exercise/hip-stretches-and-exercises"
    },
    {
      title: "🌪️ Скинь напругу",
      motivation: "Зовнішня ротація стегна зменшує скутості таза.",
      steps: ["Сидячи, розведи коліна в сторони 20 сек", "Зведи назад 20 сек", "Повтори 2 цикли"],
      dopamine: "Рухай тазом. Це найкраща профілактика \"офісного тазу\".",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "🔓 Розблокуй сідниці",
      motivation: "Сідничні м'язи підтримують нейтральне положення таза.",
      steps: ["Ляж, стопи на підлозі", "Підніми таз вгору 10 разів", "Опускай повільно"],
      dopamine: "Ти щойно пробудив свої м'язи. Вони готові до життя, а не лише до сидіння.",
      sourceTitle: "Spine-health: Hip mobility",
      sourceUrl: "https://www.spine-health.com/wellness/exercise/hip-stretches-and-exercises"
    },
    {
      title: "🧗‍♂️ Готовність до старту",
      motivation: "Розтяг грушоподібного м'яза знижує навантаження на поперек.",
      steps: ["Поклади щиколотку на коліно", "Нахилися вперед 20 сек", "Повтори на іншу сторону"],
      dopamine: "Навіть коротке розтягнення дає тобі +5 до мобільності.",
      sourceTitle: "Spine-health: Hip mobility",
      sourceUrl: "https://www.spine-health.com/wellness/exercise/hip-stretches-and-exercises"
    },
    {
      title: "⚙️ Змащуємо суглоби",
      motivation: "Середній сідничний покращує контроль таза під час кроку.",
      steps: ["Відведи праву ногу вбік 12 разів", "Відведи ліву ногу вбік 12 разів", "Тримай корпус рівним"],
      dopamine: "Рух - це мастило для твоїх стегон. Ти щойно подовжив їхню \"гарантію\".",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "🌊 Відчуй потік",
      motivation: "Розтяг згиначів стегна зменшує передній нахил таза.",
      steps: ["Крокни однією ногою назад", "Опусти таз вниз 20 сек", "Повтори для іншої ноги"],
      dopamine: "Розправив таз - розправив спину. Ти виглядаєш впевненіше, коли стоїш рівно.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "⚖️ Баланс сили",
      motivation: "Бічні кроки активують стабілізатори таза у фронтальній площині.",
      steps: ["Зроби 10 кроків вправо", "Зроби 10 кроків вліво", "Тримай стопи паралельно"],
      dopamine: "Твої стегна менш напружені. Менше болю в попереку ввечері - гарантовано.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "🏁 Старт для спини",
      motivation: "Кругові рухи стегном живлять кульшовий суглоб.",
      steps: ["Підніми коліно і намалюй коло 10 разів", "Зміни напрямок 10 разів", "Повтори другою ногою"],
      dopamine: "Поперек підтримується тазом. Ти щойно зняв з нього частину роботи.",
      sourceTitle: "Spine-health: Hip mobility",
      sourceUrl: "https://www.spine-health.com/wellness/exercise/hip-stretches-and-exercises"
    },
    {
      title: "🚀 Рівень \"Мобільність\"",
      motivation: "Активація привідних м'язів покращує центрування таза.",
      steps: ["Сядь і затисни подушку між колінами", "Стисни на 8 сек", "Повтори 6 разів"],
      dopamine: "Твоє тіло вдячне за цю паузу. Ти не просто сидиш, ти живеш!",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "🧩 Тазовий апгрейд",
      motivation: "Керований хіп-хіндж зменшує звичку перевантажувати поперек.",
      steps: ["Руки на стегнах", "Нахили таз назад і корпус вперед 10 разів", "Повернись у вертикаль"],
      dopamine: "Ти прокачав контроль руху. Стілець уже не головний у ваших стосунках.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    }
  ],
  wrists: [
    {
      title: "⌨️ Клікер-марафон: пауза!",
      motivation: "Клавіатура і миша дають монотонне навантаження.",
      steps: ["Розтягни згиначі кисті 20 сек", "Розтягни розгиначі кисті 20 сек", "Обертання кистями 20 сек"],
      dopamine: "Твої пальці - не кігті. Розімни їх, щоб не перетворитися на офісну клешню.",
      sourceTitle: "CDC: Ergonomics and wrist stretches",
      sourceUrl: "https://www.cdc.gov/niosh/topics/ergonomics/default.html"
    },
    {
      title: "🛑 Стоп тунельному синдрому",
      motivation: "М'яке ковзання нервових структур знижує втому передпліч.",
      steps: ["Витягни руку вперед долонею вгору", "Розігни кисть і повільно відведи голову вбік", "Повернись і повтори 8 разів"],
      dopamine: "Твої зап'ястя хочуть свободи. Зроби \"хвилю\", відчуй легкість.",
      sourceTitle: "CDC: Ergonomics",
      sourceUrl: "https://www.cdc.gov/niosh/topics/ergonomics/default.html"
    },
    {
      title: "⚡️ Енергія в пальцях",
      motivation: "Чергове стискання покращує циркуляцію кисті.",
      steps: ["Стисни кулак на 2 сек", "Розкрий пальці максимально", "Повтори 15 разів"],
      dopamine: "Струси напругу! Тепер ти знову готовий друкувати зі швидкістю світла.",
      sourceTitle: "Arthritis Foundation: Hand exercises",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "🦾 Залізний хват",
      motivation: "Статичний стрейч розвантажує згиначі зап'ястка.",
      steps: ["Склади долоні перед грудьми", "Опускай кисті вниз 20 сек", "Розслаб і повтори 2 рази"],
      dopamine: "Розслаб руку. Чим більше пауз, тим довше проживеш без болю в суглобах.",
      sourceTitle: "CDC: Ergonomics",
      sourceUrl: "https://www.cdc.gov/niosh/topics/ergonomics/default.html"
    },
    {
      title: "🎼 Пальці-піаністи",
      motivation: "Розтяг розгиначів балансує навантаження кисті.",
      steps: ["З'єднай тильні сторони долонь", "Підніми кисті вгору 20 сек", "Повільно відпусти"],
      dopamine: "Розімни суглоби. Твоя швидкість друку щойно виросла на +10% (умовно).",
      sourceTitle: "CDC: Ergonomics",
      sourceUrl: "https://www.cdc.gov/niosh/topics/ergonomics/default.html"
    },
    {
      title: "🧱 Зніми \"затиск\"",
      motivation: "Колові рухи змащують суглобові поверхні.",
      steps: ["Стисни легкі кулаки", "Зроби кола всередину 20 сек", "Зроби кола назовні 20 сек"],
      dopamine: "Твої м'язи передпліччя розслаблені. Це ознака професіонала, який дбає про інструменти.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "🧶 Розплутай вузли",
      motivation: "Мобільність великого пальця критична для роботи з мишею.",
      steps: ["Відведи великий палець вбік 10 разів", "Проведи коло великим пальцем 10 разів", "Повтори іншою рукою"],
      dopamine: "Ти щойно врятував свій нерв від стискання. Почуваєшся краще?",
      sourceTitle: "Arthritis Foundation: Hand exercises",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "🕹️ Апгрейд рук",
      motivation: "Контрольована опора дає глибший, але безпечний стрейч.",
      steps: ["Поклади долоні на стіл пальцями до себе", "Легко перенеси вагу вперед 15 сек", "Повернись у нейтраль"],
      dopamine: "Гнучкі зап'ястя = більше комфорту в грі та роботі. Ти молодець!",
      sourceTitle: "CDC: Ergonomics",
      sourceUrl: "https://www.cdc.gov/niosh/topics/ergonomics/default.html"
    },
    {
      title: "🕊️ Легкість у кистях",
      motivation: "Сегментарний рух пальців покращує дрібну моторику.",
      steps: ["По черзі згинай пальці в кулак", "По черзі розгинай назад", "Повтори 8 циклів"],
      dopamine: "Зроби коло. Твої руки знову вільні від офісного полону.",
      sourceTitle: "Arthritis Foundation: Hand exercises",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "🏆 Майстер клавіатури",
      motivation: "Обертання передпліччя знімає монотонне статичне навантаження.",
      steps: ["Зігни лікті 90 градусів", "Поверни долоні вгору-вниз 20 сек", "Тримай плечі розслабленими"],
      dopamine: "Ти виконав вправу. Твої руки готові до нових звершень.",
      sourceTitle: "CDC: Ergonomics",
      sourceUrl: "https://www.cdc.gov/niosh/topics/ergonomics/default.html"
    },
    {
      title: "🧤 Фінальний струс рук",
      motivation: "Коротке розслаблення скидає локальний м'язовий тонус.",
      steps: ["Опусти руки вниз", "Легко струси кистями 20 сек", "Заверши кругами зап'ясть"],
      dopamine: "Напруга злетіла, наче пил з клавіатури. Руки знову в грі!",
      sourceTitle: "Cleveland Clinic: Desk stretches",
      sourceUrl: "https://health.clevelandclinic.org/stretches-for-people-who-sit-all-day"
    }
  ],
  eyes: [
    {
      title: "👁️ Очі, кліпайте!",
      motivation: "Екранна втома накопичується непомітно.",
      steps: ["Подивись на 20 футів 20 секунд", "Зроби 10 повільних моргань", "Переведи фокус близько-далеко 20 сек"],
      dopamine: "Ти забув моргати! Зволож очі, поки вони не перетворилися на сухий пісок.",
      sourceTitle: "American Optometric Association: 20-20-20",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "🔭 Матриця виходить з-під контролю",
      motivation: "Швидке перемикання погляду тренує окоруховий контроль.",
      steps: ["Обери дві точки ліворуч і праворуч", "Переводь погляд між ними 20 сек", "Зроби 10 м'яких моргань"],
      dopamine: "Подивись вдалечінь. Справжній світ у 8K, насолоджуйся!",
      sourceTitle: "American Optometric Association: Computer Vision Syndrome",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "🔄 Фокус-покус",
      motivation: "Вертикальні рухи очей розвантажують фіксацію на одному рівні.",
      steps: ["Обери верхню і нижню точки", "Переводь погляд вгору-вниз 20 сек", "Розслабся із заплющеними очима 10 сек"],
      dopamine: "Зміни фокус з монітора на вікно. Твої очні м'язи щойно зробили \"фізкультуру\".",
      sourceTitle: "American Optometric Association: Computer Vision Syndrome",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "🌫️ Розсій туман",
      motivation: "Плавні траєкторії покращують рухливість очних м'язів.",
      steps: ["Уяви горизонтальну вісімку", "Повільно веди погляд по траєкторії 20 сек", "Повтори у зворотному напрямку"],
      dopamine: "Твої очі втомлені пікселями. Дай їм побачити щось далеке та приємне.",
      sourceTitle: "AOA: Eye strain prevention",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "🕶️ Режим \"Відпочинок\"",
      motivation: "Темрява і тепло долонь допомагають релаксації зору.",
      steps: ["Потри долоні до тепла", "Накрий заплющені очі на 20 сек", "Дихай спокійно і глибоко"],
      dopamine: "Закрий очі на 10 секунд. Це короткий сон для твого зору.",
      sourceTitle: "American Optometric Association: Computer Vision Syndrome",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "💧 Зволожуємо 4K",
      motivation: "Тренування акомодації знижує втому від близької дистанції.",
      steps: ["Тримай палець на відстані 25 см", "Подивись на палець 5 сек і вдалину 5 сек", "Повтори 6 разів"],
      dopamine: "Кліпай інтенсивніше! Твої очі - це вікна у світ, дбай про них.",
      sourceTitle: "American Optometric Association: 20-20-20",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "🧩 Розвантаж увагу",
      motivation: "Під час роботи за екраном частота моргання часто падає.",
      steps: ["Зроби 10 повільних моргань", "Заплющ очі на 5 сек", "Повтори цикл 3 рази"],
      dopamine: "Перестань вдивлятися в код/таблиці. Світ набагато більший за екран!",
      sourceTitle: "AOA: Eye strain prevention",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "🔭 Шукай горизонт",
      motivation: "Кругові рухи включають різні групи окорухових м'язів.",
      steps: ["Поглядом намалюй коло за годинниковою 10 сек", "Повтори проти годинникової 10 сек", "Заверши морганням"],
      dopamine: "Очам потрібен простір. Ти щойно зняв спазм фокусування.",
      sourceTitle: "AOA: Eye strain prevention",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "📺 Світ не тільки в пікселях",
      motivation: "Сканування горизонту знімає спазм близького фокусу.",
      steps: ["Подивись у вікно", "Повільно проведи поглядом зліва направо 20 сек", "Потім справа наліво 20 сек"],
      dopamine: "Твої очі знову бачать чітко. Ти врятував свій зір на сьогодні.",
      sourceTitle: "American Optometric Association: 20-20-20",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "💎 Кришталевий погляд",
      motivation: "Різні дистанції навантажують акомодацію більш збалансовано.",
      steps: ["Подивись на палець 5 сек", "Потім на об'єкт в кімнаті 5 сек", "Потім у далечінь 5 сек, повтори 4 рази"],
      dopamine: "Ти зробив вправу. Тепер ти бачиш краще і світ здається яскравішим.",
      sourceTitle: "American Optometric Association: Computer Vision Syndrome",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    },
    {
      title: "😌 Перезбірка погляду",
      motivation: "Коротке м'яке заплющення зменшує сенсорне перевантаження.",
      steps: ["Заплющ очі без напруги на 15 сек", "Зроби глибокий вдих-видих", "Відкрий очі і повільно поморгай"],
      dopamine: "Міні-пауза для очей, максі-бонус для концентрації. Твій зір аплодує стоячи.",
      sourceTitle: "AOA: Eye strain prevention",
      sourceUrl: "https://www.aoa.org/healthy-eyes/eye-and-vision-conditions/computer-vision-syndrome"
    }
  ],
  knees: [
    {
      title: "Колінам потрібен рух",
      motivation: "Тривале сидіння зменшує циркуляцію у ногах.",
      steps: ["Розгинання колін сидячи 20 сек", "Підйоми на носки 20 сек", "Крок на місці 20 сек"],
      dopamine: "Суглоби люблять регулярний рух.",
      sourceTitle: "Arthritis Foundation: Knee-friendly movement",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Квадро-ізометрія",
      motivation: "Активація квадрицепса підтримує стабільність коліна.",
      steps: ["Сядь і випрями ногу", "Напруж передню поверхню стегна 8 сек", "Повтори 6 разів на кожну ногу"],
      dopamine: "Коліна відчули контроль і підтримку.",
      sourceTitle: "Arthritis Foundation: Knee-friendly movement",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "П'ята до сідниці стоячи",
      motivation: "М'яка робота задньої лінії покращує баланс навантаження.",
      steps: ["Підтягуй п'яту до сідниці 10 разів", "Повтори іншою ногою", "Тримай коліна поряд"],
      dopamine: "Рух у колінному суглобі став легшим.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Часткові присідання",
      motivation: "Невелика амплітуда безпечніше для офісної мікропаузи.",
      steps: ["Постав ноги на ширині таза", "Зроби 8 напівприсідань", "Піднімайся через п'яти"],
      dopamine: "Коліна отримали корисне динамічне навантаження.",
      sourceTitle: "Arthritis Foundation: Knee-friendly movement",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Розтяг задньої поверхні",
      motivation: "Жорсткі біцепси стегна можуть тягнути колінний суглоб.",
      steps: ["Постав п'яту на невисоку опору", "Нахились вперед з прямою спиною 20 сек", "Повтори іншою ногою"],
      dopamine: "Задня лінія ніг стала еластичнішою.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Підйом на носки",
      motivation: "Литкові м'язи допомагають амортизувати крок.",
      steps: ["Піднімися на носки 12 разів", "Опускайся повільно", "Тримай коліна м'якими"],
      dopamine: "Ноги і коліна працюють більш узгоджено.",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Підйом на п'яти",
      motivation: "Активація передньої гомілки підтримує стабільність коліна.",
      steps: ["Підніми носки вгору 12 разів", "Опусти повільно", "Тримай рівновагу біля опори"],
      dopamine: "Колінний контроль у стійці покращився.",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Крок на невисоку опору",
      motivation: "Кроки тренують функціональний патерн без надмірного стресу.",
      steps: ["Крокни на сходинку правою ногою 8 разів", "Крокни лівою ногою 8 разів", "Тримай корпус рівним"],
      dopamine: "Коліна стали витривалішими до повсякденного руху.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Відведення ноги назад",
      motivation: "Сідничні м'язи знімають частину навантаження з колін.",
      steps: ["Відведи праву ногу назад 12 разів", "Відведи ліву ногу назад 12 разів", "Не прогинай поперек"],
      dopamine: "Коліна отримують кращу підтримку від стегон.",
      sourceTitle: "Arthritis Foundation: Knee-friendly movement",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Ковзання п'ятою лежачи",
      motivation: "Кероване згинання-розгинання підтримує живлення суглоба.",
      steps: ["Ляж і підтягуй п'яту до сідниці 10 разів", "Випрямляй ногу повільно", "Повтори для другої ноги"],
      dopamine: "Рух у коліні став м'якшим.",
      sourceTitle: "Arthritis Foundation: Knee-friendly movement",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Міні-хода на місці",
      motivation: "Ритмічний крок покращує циркуляцію навколо суглоба.",
      steps: ["Крокуй на місці 40 сек", "Роби перекат з п'яти на носок", "Заверши легким струсом ніг"],
      dopamine: "Коліна відчувають живий і безпечний рух.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    }
  ],
  legs: [
    {
      title: "Розбуди ноги",
      motivation: "Рух ніг підтримує тонус і кровообіг.",
      steps: ["Крокуй на місці 30 сек", "Підйоми колін 20 сек", "Легке розтягнення литок 20 сек"],
      dopamine: "Енергія повернулась у ноги.",
      sourceTitle: "NHS: Simple leg exercises",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Перекати стоп",
      motivation: "Робота стоп покращує венозний відтік з нижніх кінцівок.",
      steps: ["Перекочуйся з п'яти на носок 30 сек", "Потім з носка на п'яту 30 сек", "Тримай коліна м'якими"],
      dopamine: "Ноги стали легшими.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Підйоми колін вище",
      motivation: "Активніша хода запускає кровообіг і тонус стегон.",
      steps: ["Крокуй на місці з високим коліном 20 сек", "Сповільни темп 10 сек", "Повтори 2 рази"],
      dopamine: "З'явилося більше енергії в ногах.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Випад назад чергуючи",
      motivation: "Випади включають стегна і сідниці у функціональній амплітуді.",
      steps: ["Крокни правою ногою назад 8 разів", "Крокни лівою ногою назад 8 разів", "Тримай коліно передньої ноги над стопою"],
      dopamine: "Ноги стали сильнішими і стабільнішими.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Бічні присідання",
      motivation: "Бічний рух тренує м'язи, які мало працюють у сидінні.",
      steps: ["Крок вправо і зроби м'який присід 8 разів", "Крок вліво і повтори 8 разів", "Зберігай спину рівною"],
      dopamine: "Стегна і сідниці прокинулись.",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Розтяг литок у стіни",
      motivation: "Еластичні литки покращують якість кроку.",
      steps: ["Постав праву ногу назад і тисни п'ятою в підлогу 20 сек", "Зміни ногу 20 сек", "Повтори 2 кола"],
      dopamine: "Крок став м'якшим і вільнішим.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Розгинання стегна стоячи",
      motivation: "Задня поверхня стегна підтримує таз і поперек.",
      steps: ["Відведи пряму ногу назад 12 разів", "Повтори іншою ногою 12 разів", "Не прогинайся в попереку"],
      dopamine: "Сила задньої лінії ніг зростає.",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Сидячи п'ята-носок",
      motivation: "Мікрорухи сидячи корисні під час довгих дзвінків.",
      steps: ["Постав п'яти на підлогу, підіймай носки 20 сек", "Постав носки, підіймай п'яти 20 сек", "Повтори цикл двічі"],
      dopamine: "Кровообіг у гомілках активізувався.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Стілець-присід",
      motivation: "Повторні вставання тренують силу ніг у життєвому русі.",
      steps: ["Сядь і встань зі стільця 10 разів", "Контролюй повільне опускання", "Коліна тримай у напрямку стоп"],
      dopamine: "Ноги працюють впевнено і потужно.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Стрибки без відриву",
      motivation: "Пружні мікрорухи тонізують м'язи без ударного навантаження.",
      steps: ["Легко пружинь на носках 20 сек", "Перейди на крок на місці 20 сек", "Повтори ще один цикл"],
      dopamine: "Ноги відчуваються живими та пружними.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Баланс на одній нозі",
      motivation: "Баланс покращує нейром'язовий контроль усієї ноги.",
      steps: ["Стій на правій нозі 20 сек", "Стій на лівій нозі 20 сек", "Для безпеки тримайся біля опори"],
      dopamine: "Стабільність ніг стала кращою.",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    }
  ],
  fullBody: [
    {
      title: "Мікро-пауза для всього тіла",
      motivation: "Короткий комплекс знімає загальну напругу.",
      steps: ["Потягнись вгору 20 сек", "Нахил вперед 20 сек", "Крок на місці 20 сек"],
      dopamine: "Тіло отримало повноцінний міні-ресет.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Дихальна мобілізація",
      motivation: "Синхронізація дихання з рухом швидко перемикає стан тіла.",
      steps: ["На вдиху підніми руки вгору", "На видиху опусти руки і нахились", "Повтори 8 циклів"],
      dopamine: "Тіло і увага синхронізувались.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Коло суглобів",
      motivation: "Послідовна мобілізація активує все тіло без перевтоми.",
      steps: ["Прокрути шию і плечі 20 сек", "Прокрути таз і коліна 20 сек", "Прокрути зап'ястя і гомілковостоп 20 сек"],
      dopamine: "Суглоби прокинулись і стали рухливішими.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Присід і потяг",
      motivation: "Комбінація сили і мобільності дає швидке тонізування.",
      steps: ["Зроби 8 напівприсідань", "Потягнись вгору 20 сек", "Заверши кроком на місці 20 сек"],
      dopamine: "Все тіло включилось у роботу.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Хрест-координація",
      motivation: "Перехресні рухи покращують нейромоторну взаємодію.",
      steps: ["Торкнись правим ліктем лівого коліна 10 разів", "Торкнись лівим ліктем правого коліна 10 разів", "Тримай ритм спокійним"],
      dopamine: "Мозок і тіло працюють узгоджено.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Стілець-flow",
      motivation: "Плавний комплекс зручно виконувати прямо біля робочого місця.",
      steps: ["Встань зі стільця 8 разів", "Підніми руки і зроби боковий нахил", "Сядь і зроби 5 глибоких вдихів"],
      dopamine: "Відчуття застою змінилось на тонус.",
      sourceTitle: "Mayo Clinic: Office exercises",
      sourceUrl: "https://www.mayoclinic.org/healthy-lifestyle/adult-health/in-depth/office-exercises/art-20047442"
    },
    {
      title: "Кардіо-міні",
      motivation: "Короткий пульсовий імпульс піднімає бадьорість.",
      steps: ["Крокуй швидко 30 сек", "Додай легкі удари руками вперед 20 сек", "Віднови дихання 20 сек"],
      dopamine: "Енергія помітно піднялась.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    },
    {
      title: "Мобільність хребта",
      motivation: "Комплексне хвилеподібне згинання-розгинання оживляє спину.",
      steps: ["Кішка-корова стоячи 20 сек", "Боковий нахил вправо-вліво 20 сек", "Повороти корпусу 20 сек"],
      dopamine: "Спина і ребра рухаються вільніше.",
      sourceTitle: "Harvard Health: Back pain prevention",
      sourceUrl: "https://www.health.harvard.edu/pain/exercises-to-help-prevent-back-pain"
    },
    {
      title: "Баланс і крок",
      motivation: "Поєднання балансу і руху тренує все тіло як систему.",
      steps: ["Стій на одній нозі 15 сек", "Зроби 6 кроків вперед-назад", "Повтори на іншу ногу"],
      dopamine: "Відчуття контролю тіла зросло.",
      sourceTitle: "Arthritis Foundation: Physical activity",
      sourceUrl: "https://www.arthritis.org/health-wellness/healthy-living/physical-activity"
    },
    {
      title: "Силовий базис",
      motivation: "Невелике силове включення підтримує витривалість протягом дня.",
      steps: ["Віджимання від столу 10 разів", "Напівприсідання 10 разів", "Планка на столі 20 сек"],
      dopamine: "Тонус м'язів помітно виріс.",
      sourceTitle: "NHS: Strength and flex",
      sourceUrl: "https://www.nhs.uk/live-well/exercise/strength-and-flex-exercise-plan/"
    },
    {
      title: "Заспокійливе завершення",
      motivation: "Після активації важливо завершити цикл відновленням.",
      steps: ["Потягнись вгору 15 сек", "Нахились вперед і розслаб шию 15 сек", "Зроби 4 повільні вдихи-видихи"],
      dopamine: "Тіло перезавантажилось і готове до роботи.",
      sourceTitle: "WHO: Physical activity recommendations",
      sourceUrl: "https://www.who.int/news-room/fact-sheets/detail/physical-activity"
    }
  ]
};

export const ALL_ZONE_IDS = Object.keys(ZONES);
