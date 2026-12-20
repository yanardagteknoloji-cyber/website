(function () {
  'use strict';

  var LANGS = {
    tr: 'Türkçe', en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español',
    ru: 'Русский', zh: '中文', ja: '日本語', ko: '한국어'
  };
  var CODES = ['en', 'de', 'fr', 'es', 'ru', 'zh', 'ja', 'ko'];

  var T = {
    "Geliştirme aşamasındaki işletim sistemimiz": [
      "Our operating system, currently in development",
      "Unser Betriebssystem in Entwicklung",
      "Notre système d'exploitation en développement",
      "Nuestro sistema operativo en desarrollo",
      "Наша операционная система в разработке",
      "我们正在开发的操作系统",
      "開発中の私たちのオペレーティングシステム",
      "개발 중인 우리의 운영 체제"
    ],
    "Sayfaya git": [
      "Go to page",
      "Zur Seite",
      "Voir la page",
      "Ir a la página",
      "Перейти на страницу",
      "前往页面",
      "ページへ",
      "페이지로 이동"
    ],
    "404 - Yanlış yerdesin...": [
      "404 - You're in the wrong place...",
      "404 - Du bist hier falsch...",
      "404 - Tu es au mauvais endroit...",
      "404 - Estás en el lugar equivocado...",
      "404 - Ты не там, где нужно...",
      "404 - 你走错地方了...",
      "404 - 場所を間違えています...",
      "404 - 잘못 찾아오셨어요..."
    ],
    "Yanlış yerdesin...": [
      "You're in the wrong place...",
      "Du bist hier falsch...",
      "Tu es au mauvais endroit...",
      "Estás en el lugar equivocado...",
      "Ты не там, где нужно...",
      "你走错地方了...",
      "場所を間違えています...",
      "잘못 찾아오셨어요..."
    ],
    "Geri Dön": [
      "Go Back",
      "Zurück",
      "Retour",
      "Volver",
      "Назад",
      "返回",
      "戻る",
      "돌아가기"
    ],
    "Ana Sayfa": [
      "Home",
      "Startseite",
      "Accueil",
      "Inicio",
      "Главная",
      "首页",
      "ホーム",
      "홈"
    ],
    "Ürünlerimiz": [
      "Our Products",
      "Unsere Produkte",
      "Nos produits",
      "Nuestros productos",
      "Наши продукты",
      "我们的产品",
      "製品",
      "제품"
    ],
    "Kurucularımız": [
      "Our Founders",
      "Unsere Gründer",
      "Nos fondateurs",
      "Nuestros fundadores",
      "Наши основатели",
      "我们的创始人",
      "創設者",
      "창립자"
    ],
    "YANARDAĞ ŞİRKETİ": [
      "YANARDAĞ COMPANY",
      "UNTERNEHMEN YANARDAĞ",
      "SOCIÉTÉ YANARDAĞ",
      "EMPRESA YANARDAĞ",
      "КОМПАНИЯ YANARDAĞ",
      "YANARDAĞ 公司",
      "YANARDAĞ 社",
      "YANARDAĞ 회사"
    ],
    "HOŞ GELDİNİZ": [
      "WELCOME",
      "WILLKOMMEN",
      "BIENVENUE",
      "BIENVENIDO",
      "ДОБРО ПОЖАЛОВАТЬ",
      "欢迎",
      "ようこそ",
      "환영합니다"
    ],
    "Yanardağ şirketi 7 Haziran 2023'te kurulmuştur. Şu an resmi değil fakat yakında olacağız. Bu şirket oyun, website, kodlama ve daha fazlasını yapmaktadır.": [
      "Yanardağ was founded on June 7, 2023. It is not official yet, but it will be soon. The company makes games, websites, software and more.",
      "Yanardağ wurde am 7. Juni 2023 gegründet. Es ist noch nicht offiziell, aber bald werden wir es sein. Das Unternehmen entwickelt Spiele, Websites, Software und mehr.",
      "Yanardağ a été fondée le 7 juin 2023. Elle n'est pas encore officielle, mais le sera bientôt. L'entreprise crée des jeux, des sites web, des logiciels et bien plus.",
      "Yanardağ se fundó el 7 de junio de 2023. Aún no es oficial, pero lo será pronto. La empresa crea juegos, sitios web, software y más.",
      "Yanardağ основана 7 июня 2023 года. Пока она не оформлена официально, но скоро будет. Компания создаёт игры, сайты, программы и многое другое.",
      "Yanardağ 成立于 2023 年 6 月 7 日。目前尚未正式注册,但很快就会。公司开发游戏、网站、软件等。",
      "Yanardağ は 2023 年 6 月 7 日に設立されました。まだ正式なものではありませんが、まもなく正式になります。ゲーム、ウェブサイト、ソフトウェアなどを開発しています。",
      "Yanardağ는 2023년 6월 7일에 설립되었습니다. 아직 공식적인 것은 아니지만 곧 공식화될 예정입니다. 이 회사는 게임, 웹사이트, 소프트웨어 등을 만듭니다."
    ],
    "Bizi takip etmeyi unutmayın": [
      "Don't forget to follow us",
      "Vergesst nicht, uns zu folgen",
      "N'oubliez pas de nous suivre",
      "No olvides seguirnos",
      "Не забудьте подписаться на нас",
      "别忘了关注我们",
      "フォローをお忘れなく",
      "팔로우하는 것을 잊지 마세요"
    ],
    "Geri dönüşleriniz için": [
      "For your feedback",
      "Für Ihr Feedback",
      "Pour vos retours",
      "Para tus comentarios",
      "Для обратной связи",
      "如有反馈",
      "ご意見・ご連絡は",
      "문의 및 피드백은"
    ],
    "Gmail ile konuşabilirsiniz": [
      "You can contact us via Gmail",
      "Sie können uns über Gmail kontaktieren",
      "Vous pouvez nous écrire via Gmail",
      "Puedes escribirnos por Gmail",
      "Пишите нам на Gmail",
      "可通过 Gmail 联系我们",
      "Gmail でご連絡ください",
      "Gmail로 연락해 주세요"
    ],
    "Oyun, araç ve açık kaynak yazılımlarımız": [
      "Our games, tools and open-source software",
      "Unsere Spiele, Tools und Open-Source-Software",
      "Nos jeux, outils et logiciels open source",
      "Nuestros juegos, herramientas y software de código abierto",
      "Наши игры, инструменты и ПО с открытым исходным кодом",
      "我们的游戏、工具和开源软件",
      "ゲーム、ツール、オープンソースソフトウェア",
      "게임, 도구, 오픈소스 소프트웨어"
    ],
    "Oyun projelerimiz ve demolar": [
      "Our game projects and demos",
      "Unsere Spieleprojekte und Demos",
      "Nos projets de jeux et démos",
      "Nuestros proyectos de juegos y demos",
      "Наши игровые проекты и демо",
      "我们的游戏项目和演示",
      "ゲームプロジェクトとデモ",
      "게임 프로젝트와 데모"
    ],
    "Oyun": [
      "Game",
      "Spiel",
      "Jeu",
      "Juego",
      "Игра",
      "游戏",
      "ゲーム",
      "게임"
    ],
    "İncele": [
      "View",
      "Ansehen",
      "Voir",
      "Ver",
      "Смотреть",
      "查看",
      "見る",
      "보기"
    ],
    "Video / Ses İndirici": [
      "Video / Audio Downloader",
      "Video-/Audio-Downloader",
      "Téléchargeur vidéo / audio",
      "Descargador de video / audio",
      "Загрузчик видео / аудио",
      "视频 / 音频下载器",
      "動画 / 音声ダウンローダー",
      "동영상 / 오디오 다운로더"
    ],
    "PC için video veya ses indirme aracı": [
      "A video or audio download tool for PC",
      "Ein Tool zum Herunterladen von Videos oder Audio für den PC",
      "Un outil de téléchargement de vidéos ou d'audio pour PC",
      "Una herramienta para descargar video o audio en PC",
      "Программа для скачивания видео или аудио на ПК",
      "适用于电脑的视频或音频下载工具",
      "PC 用の動画・音声ダウンロードツール",
      "PC용 동영상 및 오디오 다운로드 도구"
    ],
    "Açık Kaynak": [
      "Open Source",
      "Open Source",
      "Open source",
      "Código abierto",
      "Открытый код",
      "开源",
      "オープンソース",
      "오픈소스"
    ],
    "Açık Kaynak · APK": [
      "Open Source · APK",
      "Open Source · APK",
      "Open source · APK",
      "Código abierto · APK",
      "Открытый код · APK",
      "开源 · APK",
      "オープンソース · APK",
      "오픈소스 · APK"
    ],
    "Yanardağ duvar kağıdı motoru": [
      "Yanardağ wallpaper engine",
      "Yanardağ Wallpaper-Engine",
      "Moteur de fonds d'écran Yanardağ",
      "Motor de fondos de pantalla Yanardağ",
      "Движок обоев Yanardağ",
      "Yanardağ 壁纸引擎",
      "Yanardağ 壁紙エンジン",
      "Yanardağ 배경화면 엔진"
    ],
    "QR kod oluşturucu ve okuyucu": [
      "QR code generator and scanner",
      "QR-Code-Generator und -Scanner",
      "Générateur et lecteur de codes QR",
      "Generador y lector de códigos QR",
      "Генератор и сканер QR-кодов",
      "二维码生成器和扫描器",
      "QR コードの作成・読み取りアプリ",
      "QR 코드 생성기 및 스캐너"
    ],
    "İndir": [
      "Download",
      "Herunterladen",
      "Télécharger",
      "Descargar",
      "Скачать",
      "下载",
      "ダウンロード",
      "다운로드"
    ],
    "Detaylar": [
      "Details",
      "Details",
      "Détails",
      "Detalles",
      "Подробнее",
      "详情",
      "詳細",
      "자세히"
    ],
    "Hata için:": [
      "For bugs:",
      "Bei Fehlern:",
      "En cas de bug :",
      "Para errores:",
      "При ошибках:",
      "如遇错误:",
      "不具合の報告先:",
      "버그 신고:"
    ],
    "İşletim sistemimizden birkaç görüntü :)": [
      "A few screenshots from our operating system :)",
      "Ein paar Eindrücke von unserem Betriebssystem :)",
      "Quelques images de notre système d'exploitation :)",
      "Algunas imágenes de nuestro sistema operativo :)",
      "Несколько снимков нашей операционной системы :)",
      "我们操作系统的一些截图 :)",
      "私たちのOSのスクリーンショット :)",
      "우리 운영체제의 스크린샷 몇 장 :)"
    ],
    "NetherOS V1 Beta — Hoş Geldiniz": [
      "NetherOS V1 Beta — Welcome",
      "NetherOS V1 Beta — Willkommen",
      "NetherOS V1 Bêta — Bienvenue",
      "NetherOS V1 Beta — Bienvenido",
      "NetherOS V1 Beta — Добро пожаловать",
      "NetherOS V1 Beta — 欢迎",
      "NetherOS V1 Beta — ようこそ",
      "NetherOS V1 Beta — 환영합니다"
    ],
    "NetherOS masaüstü görünümü": [
      "NetherOS desktop view",
      "NetherOS-Desktop-Ansicht",
      "Vue du bureau NetherOS",
      "Vista del escritorio de NetherOS",
      "Рабочий стол NetherOS",
      "NetherOS 桌面视图",
      "NetherOS デスクトップ画面",
      "NetherOS 데스크톱 화면"
    ],
    "NetherOS dinamik ada": [
      "NetherOS Dynamic Island",
      "NetherOS Dynamic Island",
      "NetherOS Dynamic Island",
      "NetherOS Dynamic Island",
      "Dynamic Island в NetherOS",
      "NetherOS 灵动岛",
      "NetherOS ダイナミックアイランド",
      "NetherOS 다이내믹 아일랜드"
    ],
    "NetherOS dock": [
      "NetherOS dock",
      "NetherOS-Dock",
      "Dock NetherOS",
      "Dock de NetherOS",
      "Док NetherOS",
      "NetherOS 程序坞",
      "NetherOS ドック",
      "NetherOS 독"
    ],
    "Yakında bomba gibi ürünlerle karşınızda olacağız": [
      "We'll be back soon with explosive new products",
      "Bald sind wir mit bahnbrechenden Produkten zurück",
      "Nous revenons bientôt avec des produits explosifs",
      "Pronto volveremos con productos espectaculares",
      "Скоро мы вернёмся со взрывными новинками",
      "我们很快将带来重磅新产品",
      "まもなく、すごい新製品をお届けします",
      "곧 놀라운 신제품으로 다시 찾아뵙겠습니다"
    ],
    "Ana sayfaya git": [
      "Go to home page",
      "Zur Startseite",
      "Aller à l'accueil",
      "Ir al inicio",
      "На главную",
      "返回首页",
      "ホームへ",
      "홈으로 가기"
    ],
    "Bu modlar MCreator ile yapılmıştır. Siz de böyle modları kaliteli bir şekilde yapabilirsiniz:": [
      "These mods were made with MCreator. You can make quality mods like these too:",
      "Diese Mods wurden mit MCreator erstellt. Auch du kannst solche Mods in guter Qualität machen:",
      "Ces mods ont été créés avec MCreator. Vous aussi, vous pouvez créer des mods de qualité comme ceux-ci :",
      "Estos mods se hicieron con MCreator. Tú también puedes crear mods de calidad como estos:",
      "Эти моды сделаны в MCreator. Вы тоже можете создавать качественные моды:",
      "这些模组是用 MCreator 制作的。你也可以做出高质量的模组:",
      "これらの MOD は MCreator で作られました。あなたも高品質な MOD を作れます:",
      "이 모드들은 MCreator로 만들었습니다. 여러분도 이렇게 훌륭한 모드를 만들 수 있습니다:"
    ],
    "NOT:": [
      "NOTE:",
      "HINWEIS:",
      "REMARQUE :",
      "NOTA:",
      "ПРИМЕЧАНИЕ:",
      "注意:",
      "注:",
      "참고:"
    ],
    "sadece şaka amaçlıdır, ciddiye almayın": [
      "it's only a joke, don't take it seriously",
      "dies ist nur ein Scherz, nehmt es nicht ernst",
      "c'est juste une blague, ne le prenez pas au sérieux",
      "es solo una broma, no lo tomes en serio",
      "это просто шутка, не воспринимайте всерьёз",
      "这只是个玩笑,请不要当真",
      "ただの冗談です。真に受けないでください",
      "농담일 뿐이니 진지하게 받아들이지 마세요"
    ],
    "Yanardağ'ın kurucusudur. Bütün ekibi toplayan kişidir.": [
      "Founder of Yanardağ. The person who brought the whole team together.",
      "Gründer von Yanardağ. Er hat das gesamte Team zusammengebracht.",
      "Fondateur de Yanardağ. C'est lui qui a réuni toute l'équipe.",
      "Fundador de Yanardağ. La persona que reunió a todo el equipo.",
      "Основатель Yanardağ. Он собрал всю команду.",
      "Yanardağ 的创始人,是他把整个团队聚在一起。",
      "Yanardağ の創設者。チーム全員を集めた人物です。",
      "Yanardağ의 창립자입니다. 팀 전체를 모은 사람입니다."
    ],
    "Konumu:": [
      "Position:",
      "Position:",
      "Poste :",
      "Cargo:",
      "Должность:",
      "职位:",
      "役職:",
      "직책:"
    ],
    "Lider": [
      "Leader",
      "Leiter",
      "Chef",
      "Líder",
      "Лидер",
      "负责人",
      "リーダー",
      "리더"
    ],
    "Yanardağ'ın ilk kurucularındandır, pentester": [
      "One of Yanardağ's first founders, pentester",
      "Einer der ersten Gründer von Yanardağ, Pentester",
      "L'un des premiers fondateurs de Yanardağ, pentester",
      "Uno de los primeros fundadores de Yanardağ, pentester",
      "Один из первых основателей Yanardağ, пентестер",
      "Yanardağ 的早期创始人之一,渗透测试员",
      "Yanardağ の初期創設メンバーの一人、ペンテスター",
      "Yanardağ의 초기 창립 멤버 중 한 명, 침투 테스터"
    ],
    "Yanardağ'ın ilk kurucularındandır, software tester": [
      "One of Yanardağ's first founders, software tester",
      "Einer der ersten Gründer von Yanardağ, Softwaretester",
      "L'un des premiers fondateurs de Yanardağ, testeur logiciel",
      "Uno de los primeros fundadores de Yanardağ, tester de software",
      "Один из первых основателей Yanardağ, тестировщик ПО",
      "Yanardağ 的早期创始人之一,软件测试员",
      "Yanardağ の初期創設メンバーの一人、ソフトウェアテスター",
      "Yanardağ의 초기 창립 멤버 중 한 명, 소프트웨어 테스터"
    ],
    "ve konumu lider yardımcısıdır": [
      "and holds the position of deputy leader",
      "und ist stellvertretender Leiter",
      "et occupe le poste de chef adjoint",
      "y ocupa el cargo de líder adjunto",
      "и занимает должность заместителя лидера",
      "职位为副负责人",
      "役職は副リーダーです",
      "직책은 부리더입니다"
    ],
    "PEKİ BİZ KİMİZ VE NE YAPIYORUZ?": [
      "SO WHO ARE WE AND WHAT DO WE DO?",
      "WER SIND WIR UND WAS TUN WIR?",
      "ALORS, QUI SOMMES-NOUS ET QUE FAISONS-NOUS ?",
      "¿QUIÉNES SOMOS Y QUÉ HACEMOS?",
      "КТО МЫ И ЧЕМ ЗАНИМАЕМСЯ?",
      "我们是谁,我们做什么?",
      "私たちは何者で、何をしているのか?",
      "우리는 누구이며 무엇을 할까요?"
    ],
    "Biz yazılım yapıp paylaşan bir grubuz ve yaptığımız içeriklerden kazanç elde etmek için değil, insanların ulaşması zor şeyleri daha kolay elde etmeleri için çabalayan bir grubuz!": [
      "We are a group that builds and shares software. We don't do it to profit from our work, but to help people get hold of things that are hard to reach more easily!",
      "Wir sind eine Gruppe, die Software entwickelt und teilt – nicht um mit unseren Inhalten Geld zu verdienen, sondern damit Menschen schwer zugängliche Dinge leichter bekommen können!",
      "Nous sommes un groupe qui crée et partage des logiciels, non pas pour gagner de l'argent, mais pour aider les gens à accéder plus facilement à ce qui est difficile d'accès !",
      "Somos un grupo que crea y comparte software, no para obtener beneficios, sino para que las personas accedan más fácilmente a cosas difíciles de conseguir.",
      "Мы — группа, которая создаёт и распространяет программы. Мы делаем это не ради заработка, а чтобы людям было проще получать труднодоступные вещи!",
      "我们是一个开发并分享软件的团体,我们的目标不是赚钱,而是让人们更容易获得难以获取的东西!",
      "私たちはソフトウェアを作って共有するグループです。利益のためではなく、手に入れにくいものを誰もがもっと簡単に入手できるようにするために活動しています!",
      "우리는 소프트웨어를 만들고 공유하는 그룹입니다. 수익을 위해서가 아니라, 사람들이 구하기 어려운 것을 더 쉽게 얻을 수 있도록 노력합니다!"
    ],
    "Şu anda bilgisayarlar ve telefonlar için ürünler çıkarmaktayız: uygulamalar, websiteler, belki de bilgisayar için bir OS? Hepsini sizler için yapıyoruz. Eğer ki ürünlerimizi kullanıyorsanız ekibimize teşekkür ederiz. Merak etmeyin, yepyeni ürünlerle karşınızda olacağız!": [
      "We are currently releasing products for computers and phones: apps, websites, and maybe even an OS for computers? We make it all for you. If you use our products, thank you from our team. Don't worry, we'll be back with brand-new products!",
      "Derzeit veröffentlichen wir Produkte für Computer und Telefone: Apps, Websites und vielleicht sogar ein Betriebssystem für den PC? Wir machen das alles für euch. Wenn ihr unsere Produkte nutzt, bedankt sich unser Team bei euch. Keine Sorge, wir kommen mit ganz neuen Produkten zurück!",
      "Nous publions actuellement des produits pour ordinateurs et téléphones : applications, sites web, et peut-être même un système d'exploitation pour PC ? Nous faisons tout cela pour vous. Si vous utilisez nos produits, notre équipe vous remercie. Ne vous inquiétez pas, de tout nouveaux produits arrivent !",
      "Actualmente lanzamos productos para ordenadores y teléfonos: aplicaciones, sitios web y quizá incluso un sistema operativo para PC. Lo hacemos todo para ti. Si usas nuestros productos, el equipo te da las gracias. No te preocupes, volveremos con productos totalmente nuevos.",
      "Сейчас мы выпускаем продукты для компьютеров и телефонов: приложения, сайты, а может быть, и операционную систему для ПК. Всё это мы делаем для вас. Если вы пользуетесь нашими продуктами, наша команда благодарит вас. Не волнуйтесь, нас ждут совершенно новые продукты!",
      "我们目前正在为电脑和手机开发产品:应用、网站,也许还有一个电脑操作系统。这一切都是为你们而做。如果你正在使用我们的产品,团队向你表示感谢。别担心,全新的产品即将到来!",
      "現在、パソコンとスマートフォン向けにアプリやウェブサイト、そしておそらくパソコン用OSなどを開発しています。すべてみなさんのために作っています。製品をお使いいただきありがとうございます。まったく新しい製品もお届けしますのでご期待ください!",
      "현재 컴퓨터와 휴대폰용 제품을 만들고 있습니다. 앱, 웹사이트, 그리고 어쩌면 컴퓨터용 OS까지? 모두 여러분을 위해 만듭니다. 우리 제품을 사용해 주신다면 팀을 대표해 감사드립니다. 걱정 마세요, 완전히 새로운 제품으로 돌아오겠습니다!"
    ],
    "Android 5 ve üstü destekliyor! Hemen indir": [
      "Supports Android 5 and above! Download now",
      "Unterstützt Android 5 und höher! Jetzt herunterladen",
      "Compatible avec Android 5 et versions ultérieures ! Téléchargez-la maintenant",
      "¡Compatible con Android 5 y versiones posteriores! Descárgala ya",
      "Поддерживает Android 5 и выше! Скачайте сейчас",
      "支持 Android 5 及以上版本!立即下载",
      "Android 5 以降に対応!今すぐダウンロード",
      "Android 5 이상을 지원합니다! 지금 다운로드하세요"
    ],
    "yapılış.png'ye bakın totemin yapılışıyla ilgili png var.": [
      "see yapılış.png, an image about how the totem is made.",
      "siehe yapılış.png, ein Bild dazu, wie der Totem gemacht wird.",
      "voir yapılış.png, une image sur la fabrication du totem.",
      "consulta yapılış.png, una imagen sobre cómo se hace el tótem.",
      "смотрите yapılış.png — изображение о том, как сделан тотем.",
      "请查看 yapılış.png,这是一张关于图腾制作方法的图片。",
      "yapılış.png をご覧ください。トーテムの作り方を説明した画像です。",
      "yapılış.png를 참고하세요. 토템 제작 방법에 대한 이미지입니다."
    ],
    "yapılış.png dosyalarına bakınız ev modu hakkında yapım aşamalarını anlatan bir png.": [
      "see yapılış.png, an image explaining the build steps of the house mod.",
      "siehe yapılış.png, ein Bild mit den Bauschritten des Haus-Mods.",
      "voir yapılış.png, une image expliquant les étapes de création du mod de maison.",
      "consulta yapılış.png, una imagen que explica los pasos para crear el mod de la casa.",
      "смотрите yapılış.png — изображение с этапами создания мода с домом.",
      "请查看 yapılış.png,这是一张讲解房屋模组制作步骤的图片。",
      "yapılış.png をご覧ください。ハウス MOD の作り方の手順を説明した画像です。",
      "yapılış.png를 참고하세요. 집 모드의 제작 단계를 설명하는 이미지입니다."
    ],
    "\"oku beni\" dosyasına bakınız orada bütün bilgiler mevcuttur": [
      "see the \"read me\" file, it has all the information",
      "siehe die Datei \"Read me\", dort stehen alle Informationen",
      "voir le fichier \"Read me\", toutes les informations s'y trouvent",
      "consulta el archivo \"Read me\", allí encontrarás toda la información",
      "смотрите файл \"Read me\", там есть вся информация",
      "请查看 \"Read me\" 文件,所有信息都在里面",
      "\"Read me\" ファイルをご覧ください。すべての情報がそこにあります",
      "\"Read me\" 파일을 참고하세요. 모든 정보가 그 안에 있습니다"
    ],
    "NetherOS nedir?": [
      "What is NetherOS?",
      "Was ist NetherOS?",
      "Qu'est-ce que NetherOS ?",
      "¿Qué es NetherOS?",
      "Что такое NetherOS?",
      "什么是 NetherOS?",
      "NetherOS とは?",
      "NetherOS란?"
    ],
    "Adala istediğinizi yapın :) modun bir yapılışı yok çünkü zaten yaratıcı modda çalışıyor": [
      "Do whatever you want to Adal :) there is no build guide for this mod, because it already works in creative mode",
      "Macht mit Adal, was ihr wollt :) Für diesen Mod gibt es keine Bauanleitung, da er ohnehin im Kreativmodus funktioniert",
      "Faites ce que vous voulez avec Adal :) il n'y a pas de guide de création pour ce mod, car il fonctionne déjà en mode créatif",
      "Haz lo que quieras con Adal :) este mod no tiene guía de creación porque ya funciona en modo creativo",
      "Делайте с Адалом что хотите :) у этого мода нет руководства по созданию, потому что он и так работает в творческом режиме",
      "想对 Adal 做什么都可以 :) 这个模组没有制作教程,因为它本来就在创造模式下运行",
      "Adal には好きなことをしてください :) このMODには作り方の説明はありません。もともとクリエイティブモードで動作するためです",
      "Adal에게 원하는 대로 해 보세요 :) 이 모드는 이미 크리에이티브 모드에서 작동하므로 제작 방법 안내가 없습니다"
    ],
    "Linux dünyasında şöyle bir söz vardır: Eski bir bilgisayarın varsa Linux kur. Bu doğru, Linux eski bilgisayarlarda çok iyi çalışır. Peki neden Linux, kapalı kaynak işletim sistemlerini geçmesin? Kapalı kaynak sistemlerden biri bir dönem büyük bir çöküş yaşadı; hava durumu uygulaması bile gereğinden fazla RAM tüketiyordu. Ancak sistemin sahipleri yeni güncellemeyle RAM tüketimini epey azalttı. NetherOS'un amacı az kaynak tüketmek değil, en iyi performansı vermek. Yeni bir bilgisayarda açık kaynaklı bir işletim sistemi donanımı sonuna kadar kullansa neden olmasın? Yakında…": [
      "There is a saying in the Linux world: if you have an old computer, install Linux. That's true, Linux runs very well on old computers. So why shouldn't Linux beat closed-source operating systems? One closed-source system went through a major slump at one point; even its weather app used more RAM than it should. But its owners have since cut RAM usage considerably with a new update. NetherOS isn't about using few resources, it's about delivering the best performance. Why shouldn't an open-source operating system on a new computer use the hardware to the fullest? Coming soon…",
      "In der Linux-Welt gibt es einen Spruch: Wenn du einen alten Computer hast, installiere Linux. Das stimmt, Linux läuft auf alten Computern sehr gut. Aber warum sollte Linux nicht auch Betriebssysteme mit geschlossenem Quellcode überholen? Eines dieser Systeme erlebte zeitweise eine große Krise; sogar die Wetter-App verbrauchte mehr RAM als nötig. Die Hersteller haben den RAM-Verbrauch mit einem neuen Update aber deutlich gesenkt. Bei NetherOS geht es nicht darum, wenig Ressourcen zu verbrauchen, sondern die beste Leistung zu liefern. Warum sollte ein Open-Source-Betriebssystem auf einem neuen Computer die Hardware nicht bis zum Äußersten ausnutzen? Bald mehr…",
      "Dans le monde de Linux, on dit : si vous avez un vieil ordinateur, installez Linux. C'est vrai, Linux fonctionne très bien sur les vieux ordinateurs. Alors pourquoi Linux ne dépasserait-il pas les systèmes d'exploitation propriétaires ? L'un d'eux a connu une grave crise à une époque ; même son application météo consommait plus de RAM que nécessaire. Mais ses propriétaires ont nettement réduit la consommation de RAM avec une nouvelle mise à jour. Avec NetherOS, le but n'est pas de consommer peu de ressources, mais d'offrir les meilleures performances. Pourquoi un système libre ne pourrait-il pas exploiter le matériel d'un ordinateur récent à fond ? Bientôt…",
      "En el mundo de Linux hay un dicho: si tienes un ordenador viejo, instala Linux. Es cierto, Linux funciona muy bien en ordenadores antiguos. Entonces, ¿por qué Linux no iba a superar a los sistemas operativos de código cerrado? Uno de ellos sufrió una gran caída en cierta época; incluso su aplicación del tiempo consumía más RAM de la necesaria. Pero sus propietarios han reducido bastante el consumo de RAM con una nueva actualización. El objetivo de NetherOS no es consumir pocos recursos, sino ofrecer el mejor rendimiento. ¿Por qué un sistema operativo de código abierto no podría aprovechar al máximo el hardware de un ordenador nuevo? Próximamente…",
      "В мире Linux есть поговорка: если у вас старый компьютер, установите Linux. Это правда, на старых компьютерах Linux работает очень хорошо. Так почему бы Linux не обойти операционные системы с закрытым кодом? Одна из таких систем в какой-то период переживала серьёзный упадок: даже приложение погоды потребляло больше ОЗУ, чем нужно. Но её владельцы с новым обновлением заметно снизили потребление ОЗУ. Цель NetherOS — не потреблять мало ресурсов, а обеспечивать наилучшую производительность. Почему бы операционной системе с открытым кодом на новом компьютере не использовать железо на полную мощность? Скоро…",
      "Linux 圈里有句话:如果你有一台旧电脑,就装 Linux。这没错,Linux 在旧电脑上运行得非常好。那么,为什么 Linux 不能超越闭源操作系统呢?其中一个闭源系统曾一度陷入严重低谷,连天气应用占用的内存都超出了必要的程度。不过,它的所有者通过新的更新大幅降低了内存占用。NetherOS 的目标不是少占用资源,而是提供最佳性能。为什么在新电脑上,开源操作系统不能把硬件性能发挥到极致呢?敬请期待……",
      "Linux の世界には「古いパソコンがあるなら Linux を入れろ」という言葉があります。確かに、古いパソコンでは Linux はとてもよく動きます。それなら、なぜ Linux がクローズドソースの OS を超えてはいけないのでしょうか? あるクローズドソースのシステムは、一時期大きな不調に陥り、天気アプリでさえ必要以上にメモリを消費していました。しかし提供元は、新しいアップデートでメモリ使用量をかなり減らしました。NetherOS の目的は少ないリソースで動くことではなく、最高のパフォーマンスを出すことです。新しいパソコンで、オープンソースの OS がハードウェアの性能を限界まで使ってもいいのではないでしょうか? 近日公開……",
      "리눅스 세계에는 오래된 컴퓨터가 있으면 리눅스를 설치하라는 말이 있습니다. 맞는 말입니다. 리눅스는 오래된 컴퓨터에서 아주 잘 돌아갑니다. 그렇다면 왜 리눅스가 폐쇄형 운영체제를 앞지르면 안 될까요? 폐쇄형 시스템 중 하나는 한때 크게 부진했고, 날씨 앱조차 필요 이상으로 RAM을 사용했습니다. 하지만 개발사는 새 업데이트로 RAM 사용량을 상당히 줄였습니다. NetherOS의 목표는 적은 자원을 쓰는 것이 아니라 최고의 성능을 내는 것입니다. 새 컴퓨터에서 오픈소스 운영체제가 하드웨어를 한계까지 활용하면 안 될 이유가 있을까요? 곧 공개됩니다…"
    ]
  };

  [['Geri dönüşleriniz için', 'Gmail ile konuşabilirsiniz', ': '], ['Konumu:', 'Lider', ' ']].forEach(function (c) {
    T[c[0] + ' ' + c[1]] = T[c[0]].map(function (a, i) {
      return a + (CODES[i] === 'ko' ? ' ' : c[2]) + T[c[1]][i];
    });
  });

  function norm(s) {
    return s.replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').trim().toLocaleLowerCase('tr');
  }
  var DICT = {};
  Object.keys(T).forEach(function (k) { DICT[norm(k)] = T[k]; });

  var origin = new WeakMap();
  var origTitle = document.title;
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, PRE: 1 };

  function translateText(orig, lang) {
    var core = orig.trim();
    if (!core) return orig;
    var row = DICT[norm(core)];
    var idx = CODES.indexOf(lang);
    if (!row || idx < 0 || !row[idx]) return orig;
    var out = row[idx];
    var hasLetter = core.toLocaleLowerCase('tr') !== core.toLocaleUpperCase('tr');
    if (hasLetter && core === core.toLocaleUpperCase('tr')) out = out.toLocaleUpperCase(lang);
    var lead = orig.match(/^\s*/)[0], trail = orig.match(/\s*$/)[0];
    return lead + out + trail;
  }

  function apply(lang) {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || SKIP[p.nodeName]) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n;
    while ((n = w.nextNode())) {
      if (!origin.has(n)) origin.set(n, n.nodeValue);
      var o = origin.get(n);
      n.nodeValue = lang === 'tr' ? o : translateText(o, lang);
    }
    document.title = lang === 'tr' ? origTitle : translateText(origTitle, lang);
    document.documentElement.lang = lang;
  }

  function pickInitial() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q && LANGS[q]) return q;
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var c = String(list[i]).slice(0, 2).toLowerCase();
      if (LANGS[c]) return c;
    }
    return 'en';
  }

  function init() { apply(pickInitial()); }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
