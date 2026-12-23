window.EXTERNAL_COMMANDS.push(
  {
    id: 501,
    cat: "Android ADB",
    cmd: "adb devices -l",
    desc: "Показать список подключённых по USB или Wi-Fi устройств с моделью и статусом",
    flags: ["-l : вывести подробную информацию об устройстве (модель, продукт)"],
    danger: false,
    fav: true
  },
  {
    id: 502,
    cat: "Android ADB",
    cmd: "adb tcpip {port}",
    desc: "Перевести ADB на подключённом по кабелю смартфоне в сетевой режим (обычно порт 5555)",
    flags: ["5555 : стандартный порт для беспроводной отладки ADB"],
    danger: false,
    fav: true
  },
  {
    id: 503,
    cat: "Android ADB",
    cmd: "adb connect {phone_ip}:{port}",
    desc: "Подключиться к смартфону по Wi-Fi для отладки без USB-кабеля",
    flags: ["phone_ip : локальный IP телефона в Wi-Fi сети", "port : порт (обычно 5555)"],
    danger: false,
    fav: true
  },
  {
    id: 504,
    cat: "Android ADB",
    cmd: "adb disconnect",
    desc: "Отключить все активные беспроводные сессии ADB по Wi-Fi",
    flags: ["disconnect : разорвать сетевые подключения ADB"],
    danger: false,
    fav: false
  },
  {
    id: 505,
    cat: "Android ADB",
    cmd: "adb install -r \"{apk_path}\"",
    desc: "Установить APK-файл на смартфон или обновить уже установленное приложение с сохранением данных",
    flags: ["-r : переустановить поверх существующей версии без удаления данных", "-d : разрешить понижение версии (downgrade)"],
    danger: false,
    fav: true
  },
  {
    id: 506,
    cat: "Android ADB",
    cmd: "adb install-multiple \"{base_apk}\" \"{split_apk}\"",
    desc: "Установить составное приложение из нескольких Split-APK файлов (APKS / XAPK)",
    flags: ["install-multiple : пакетная установка базового APK и конфигурационных сплитов"],
    danger: false,
    fav: false
  },
  {
    id: 507,
    cat: "Android ADB",
    cmd: "adb uninstall {package_name}",
    desc: "Полностью удалить пользовательское приложение по имени его пакета (например, com.example.app)",
    flags: ["-k : сохранить данные и кэш приложения после удаления"],
    danger: true,
    fav: false
  },
  {
    id: 508,
    cat: "Android ADB",
    cmd: "adb shell pm list packages | findstr \"{keyword}\"",
    desc: "Найти точное имя пакета установленного приложения по ключевому слову (для Windows)",
    flags: ["pm list packages : список всех пакетов", "-3 : показать только сторонние (не системные) приложения"],
    danger: false,
    fav: true
  },
  {
    id: 509,
    cat: "Android ADB",
    cmd: "adb shell pm uninstall -k --user 0 {package_name}",
    desc: "Удалить системное или предустановленное приложение (bloatware) для текущего пользователя без Root-прав",
    flags: ["-k : сохранить кэш", "--user 0 : удалить для основного профиля (возвращается при сбросе до заводских)"],
    danger: true,
    fav: true
  },
  {
    id: 510,
    cat: "Android ADB",
    cmd: "adb shell cmd package install-existing {package_name}",
    desc: "Восстановить ранее удалённое через --user 0 системное приложение без сброса телефона",
    flags: ["install-existing : заново активировать системный пакет из раздела /system"],
    danger: false,
    fav: true
  },
  {
    id: 511,
    cat: "Android ADB",
    cmd: "adb shell pm disable-user --user 0 {package_name}",
    desc: "Заморозить (отключить) системное приложение без удаления — оно исчезнет из меню и перестанет работать в фоне",
    flags: ["disable-user : безопасная заморозка пакета (включается обратно через pm enable)"],
    danger: false,
    fav: false
  },
  {
    id: 512,
    cat: "Android ADB",
    cmd: "adb shell pm clear {package_name}",
    desc: "Полностью очистить кэш и все пользовательские данные приложения (сброс до состояния после установки)",
    flags: ["pm clear : удалить файлы настроек и базы данных указанного пакета"],
    danger: true,
    fav: false
  },
  {
    id: 513,
    cat: "Android ADB",
    cmd: "adb shell pm grant {package_name} android.permission.{permission}",
    desc: "Выдать приложению расширенное системное разрешение без Root (например, WRITE_SECURE_SETTINGS)",
    flags: ["pm grant : принудительное предоставление разрешения через ADB"],
    danger: false,
    fav: false
  },
  {
    id: 514,
    cat: "Android ADB",
    cmd: "adb push \"{local_file}\" \"/sdcard/{remote_path}\"",
    desc: "Скопировать файл или папку с компьютера во внутреннюю память смартфона",
    flags: ["push : отправка файлов на устройство"],
    danger: false,
    fav: true
  },
  {
    id: 515,
    cat: "Android ADB",
    cmd: "adb pull \"/sdcard/{remote_path}\" \"{local_dir}\"",
    desc: "Скачать файл или папку из памяти смартфона на компьютер",
    flags: ["pull : копирование файлов с устройства на ПК"],
    danger: false,
    fav: true
  },
  {
    id: 516,
    cat: "Android ADB",
    cmd: "adb exec-out screencap -p > \"{filename}.png\"",
    desc: "Сделать скриншот экрана смартфона и сохранить его сразу в файл на компьютере",
    flags: ["screencap -p : захват экрана в формате PNG без сохранения во временную память телефона"],
    danger: false,
    fav: false
  },
  {
    id: 517,
    cat: "Android ADB",
    cmd: "adb shell screenrecord --time-limit {seconds} \"/sdcard/{video}.mp4\"",
    desc: "Записать видео с экрана смартфона в файл MP4 (максимум 180 секунд за один ролик)",
    flags: ["--time-limit : длительность записи в секундах", "--bit-rate 8000000 : качество записи (8 Мбит/с)"],
    danger: false,
    fav: false
  },
  {
    id: 518,
    cat: "Android ADB",
    cmd: "adb logcat -d *:E > errors.txt",
    desc: "Выгрузить только критические ошибки (Error) из системного журнала Android в текстовый файл на ПК",
    flags: ["-d : выгрузить текущий буфер и выйти", "*:E : фильтр по уровню ошибок (Error)"],
    danger: false,
    fav: false
  },
  {
    id: 519,
    cat: "Android ADB",
    cmd: "adb shell dumpsys battery",
    desc: "Показать подробную телеметрию батареи: температуру, напряжение, уровень заряда и состояние",
    flags: ["dumpsys battery : дамп системного сервиса питания"],
    danger: false,
    fav: false
  },
  {
    id: 520,
    cat: "Android ADB",
    cmd: "adb shell wm density {dpi}",
    desc: "Изменить масштаб интерфейса (DPI экрана) без Root-прав (сброс: adb shell wm density reset)",
    flags: ["wm density : плотность пикселей (меньше число — мельче элементы и больше места на экране)"],
    danger: false,
    fav: false
  },
  {
    id: 521,
    cat: "Android ADB",
    cmd: "adb shell settings put global window_animation_scale {scale}",
    desc: "Изменить скорость системных анимаций окон (0.5 — ускорить в 2 раза, 0 — отключить, 1 — стандарт)",
    flags: ["window_animation_scale : коэффициент длительности анимации окон"],
    danger: false,
    fav: false
  },
  {
    id: 522,
    cat: "Android ADB",
    cmd: "adb reboot recovery",
    desc: "Перезагрузить смартфон сразу в режим восстановления (Recovery Mode)",
    flags: ["recovery : загрузка в раздел восстановления"],
    danger: false,
    fav: true
  },
  {
    id: 523,
    cat: "Android ADB",
    cmd: "adb reboot bootloader",
    desc: "Перезагрузить смартфон в режим загрузчика (Fastboot / Bootloader)",
    flags: ["bootloader : загрузка в интерфейс низкоуровневой прошивки"],
    danger: false,
    fav: false
  },
  {
    id: 524,
    cat: "Android ADB",
    cmd: "adb kill-server && adb start-server",
    desc: "Перезапустить фоновый демон ADB на компьютере, если телефон перестал определяться",
    flags: ["kill-server : остановить зависший сервер ADB", "start-server : запустить заново"],
    danger: false,
    fav: true
  },
  {
    id: 525,
    cat: "Android ADB",
    cmd: "adb shell pm path {package_name}",
    desc: "Узнать полный путь к установленному APK-файлу в системе, чтобы затем вытащить его через adb pull",
    flags: ["pm path : вывести путь к базовому и сплит-APK пакета"],
    danger: false,
    fav: false
  }
);


