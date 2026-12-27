window.EXTERNAL_COMMANDS.push(
  {
    "id": 501,
    "cat": "Android ADB",
    "cmd": "adb devices -l",
    "desc": "Показать список подключённых по USB или Wi-Fi устройств с моделью и статусом",
    "flags": [
      "-l : вывести подробную информацию об устройстве (модель, продукт)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb devices -l (Показать список подключённых по USB или Wi-Fi устройств с моделью и статусом)",
    "flags_en": [
      "-l : вывести подробную информацию об devicesе (модель, продукт)"
    ]
  },
  {
    "id": 502,
    "cat": "Android ADB",
    "cmd": "adb tcpip {port}",
    "desc": "Перевести ADB на подключённом по кабелю смартфоне в сетевой режим (обычно порт 5555)",
    "flags": [
      "5555 : стандартный порт для беспроводной отладки ADB"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb tcpip {port} (Перевести ADB на подключённом по кабелю смартфоне в сетевой режим (обычно порт 5555))",
    "flags_en": [
      "5555 : стандартный port для беспроводной отладки ADB"
    ]
  },
  {
    "id": 503,
    "cat": "Android ADB",
    "cmd": "adb connect {phone_ip}:{port}",
    "desc": "Подключиться к смартфону по Wi-Fi для отладки без USB-кабеля",
    "flags": [
      "phone_ip : локальный IP телефона в Wi-Fi сети",
      "port : порт (обычно 5555)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb connect {phone_ip}:{port} (Подключиться к смартфону по Wi-Fi для отладки без USB-кабеля)",
    "flags_en": [
      "phone_ip : локальный IP телефона в Wi-Fi сети",
      "port : port (обычно 5555)"
    ]
  },
  {
    "id": 504,
    "cat": "Android ADB",
    "cmd": "adb disconnect",
    "desc": "Отключить все активные беспроводные сессии ADB по Wi-Fi",
    "flags": [
      "disconnect : разорвать сетевые подключения ADB"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb disconnect (Отключить все активные беспроводные сессии ADB по Wi-Fi)",
    "flags_en": [
      "disconnect : разорвать сетевые подключения ADB"
    ]
  },
  {
    "id": 505,
    "cat": "Android ADB",
    "cmd": "adb install -r \"{apk_path}\"",
    "desc": "Установить APK-файл на смартфон или обновить уже установленное приложение с сохранением данных",
    "flags": [
      "-r : переустановить поверх существующей версии без удаления данных",
      "-d : разрешить понижение версии (downgrade)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb install -r \"{apk_path}\" (Установить APK-файл на смартфон или обновить уже установленное приложение с сохранением данных)",
    "flags_en": [
      "-r : reinstall keeping existing app data без удаления данных",
      "-d : разрешить понижение версии (downgrade)"
    ]
  },
  {
    "id": 506,
    "cat": "Android ADB",
    "cmd": "adb install-multiple \"{base_apk}\" \"{split_apk}\"",
    "desc": "Установить составное приложение из нескольких Split-APK файлов (APKS / XAPK)",
    "flags": [
      "install-multiple : пакетная установка базового APK и конфигурационных сплитов"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb install-multiple \"{base_apk}\" \"{split_apk}\" (Установить составное приложение из нескольких Split-APK файлов (APKS / XAPK))",
    "flags_en": [
      "install-multiple : пакетная установка базового APK и конфигурационных сплитов"
    ]
  },
  {
    "id": 507,
    "cat": "Android ADB",
    "cmd": "adb uninstall {package_name}",
    "desc": "Полностью удалить пользовательское приложение по имени его пакета (например, com.example.app)",
    "flags": [
      "-k : сохранить данные и кэш приложения после удаления"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: adb uninstall {package_name} (Полностью удалить пользовательское приложение по имени его пакета (например, com.example.app))",
    "flags_en": [
      "-k : сохранить данные и кэш приложения после удаления"
    ]
  },
  {
    "id": 508,
    "cat": "Android ADB",
    "cmd": "adb shell pm list packages | findstr \"{keyword}\"",
    "desc": "Найти точное имя пакета установленного приложения по ключевому слову (для Windows)",
    "flags": [
      "pm list packages : список всех пакетов",
      "-3 : показать только сторонние (не системные) приложения"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb shell pm list packages | findstr \"{keyword}\" (Найти точное имя пакета установленного приложения по ключевому слову (для Windows))",
    "flags_en": [
      "pm list packages : list of all packages",
      "-3 : показать только сторонние (не системные) приложения"
    ]
  },
  {
    "id": 509,
    "cat": "Android ADB",
    "cmd": "adb shell pm uninstall -k --user 0 {package_name}",
    "desc": "Удалить системное или предустановленное приложение (bloatware) для текущего пользователя без Root-прав",
    "flags": [
      "-k : сохранить кэш",
      "--user 0 : удалить для основного профиля (возвращается при сбросе до заводских)"
    ],
    "danger": true,
    "fav": true,
    "desc_en": "Execute: adb shell pm uninstall -k --user 0 {package_name} (Удалить системное или предустановленное приложение (bloatware) для текущего пользователя без Root-прав)",
    "flags_en": [
      "-k : сохранить кэш",
      "--user 0 : удалить для основного профиля (возвращается при сбросе до заводских)"
    ]
  },
  {
    "id": 510,
    "cat": "Android ADB",
    "cmd": "adb shell cmd package install-existing {package_name}",
    "desc": "Восстановить ранее удалённое через --user 0 системное приложение без сброса телефона",
    "flags": [
      "install-existing : заново активировать системный пакет из раздела /system"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb shell cmd package install-existing {package_name} (Восстановить ранее удалённое через --user 0 системное приложение без сброса телефона)",
    "flags_en": [
      "install-existing : заново активировать системный пакет из раздела /system"
    ]
  },
  {
    "id": 511,
    "cat": "Android ADB",
    "cmd": "adb shell pm disable-user --user 0 {package_name}",
    "desc": "Заморозить (отключить) системное приложение без удаления — оно исчезнет из меню и перестанет работать в фоне",
    "flags": [
      "disable-user : безопасная заморозка пакета (включается обратно через pm enable)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb shell pm disable-user --user 0 {package_name} (Заморозить (отключить) системное приложение без удаления — оно исчезнет из меню и перестанет работать в фоне)",
    "flags_en": [
      "disable-user : безопасная заморозка пакета (включается обратно через pm enable)"
    ]
  },
  {
    "id": 512,
    "cat": "Android ADB",
    "cmd": "adb shell pm clear {package_name}",
    "desc": "Полностью очистить кэш и все пользовательские данные приложения (сброс до состояния после установки)",
    "flags": [
      "pm clear : удалить файлы настроек и базы данных указанного пакета"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: adb shell pm clear {package_name} (Полностью очистить кэш и все пользовательские данные приложения (сброс до состояния после установки))",
    "flags_en": [
      "pm clear : удалить файлы настроек и базы данных указанного пакета"
    ]
  },
  {
    "id": 513,
    "cat": "Android ADB",
    "cmd": "adb shell pm grant {package_name} android.permission.{permission}",
    "desc": "Выдать приложению расширенное системное разрешение без Root (например, WRITE_SECURE_SETTINGS)",
    "flags": [
      "pm grant : принудительное предоставление разрешения через ADB"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb shell pm grant {package_name} android.permission.{permission} (Выдать приложению расширенное системное разрешение без Root (например, WRITE_SECURE_SETTINGS))",
    "flags_en": [
      "pm grant : принудительное предоставление разрешения через ADB"
    ]
  },
  {
    "id": 514,
    "cat": "Android ADB",
    "cmd": "adb push \"{local_file}\" \"/sdcard/{remote_path}\"",
    "desc": "Скопировать файл или папку с компьютера во внутреннюю память смартфона",
    "flags": [
      "push : отправка файлов на устройство"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb push \"{local_file}\" \"/sdcard/{remote_path}\" (Скопировать файл или папку с компьютера во внутреннюю память смартфона)",
    "flags_en": [
      "push : отправка файлов на devicesо"
    ]
  },
  {
    "id": 515,
    "cat": "Android ADB",
    "cmd": "adb pull \"/sdcard/{remote_path}\" \"{local_dir}\"",
    "desc": "Скачать файл или папку из памяти смартфона на компьютер",
    "flags": [
      "pull : копирование файлов с устройства на ПК"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb pull \"/sdcard/{remote_path}\" \"{local_dir}\" (Скачать файл или папку из памяти смартфона на компьютер)",
    "flags_en": [
      "pull : копирование файлов с devicesа на ПК"
    ]
  },
  {
    "id": 516,
    "cat": "Android ADB",
    "cmd": "adb exec-out screencap -p > \"{filename}.png\"",
    "desc": "Сделать скриншот экрана смартфона и сохранить его сразу в файл на компьютере",
    "flags": [
      "screencap -p : захват экрана в формате PNG без сохранения во временную память телефона"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb exec-out screencap -p > \"{filename}.png\" (Сделать скриншот экрана смартфона и сохранить его сразу в файл на компьютере)",
    "flags_en": [
      "screencap -p : захват экрана в формате PNG без сохранения во временную память телефона"
    ]
  },
  {
    "id": 517,
    "cat": "Android ADB",
    "cmd": "adb shell screenrecord --time-limit {seconds} \"/sdcard/{video}.mp4\"",
    "desc": "Записать видео с экрана смартфона в файл MP4 (максимум 180 секунд за один ролик)",
    "flags": [
      "--time-limit : длительность записи в секундах",
      "--bit-rate 8000000 : качество записи (8 Мбит/с)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb shell screenrecord --time-limit {seconds} \"/sdcard/{video}.mp4\" (Записать видео с экрана смартфона в файл MP4 (максимум 180 секунд за один ролик))",
    "flags_en": [
      "--time-limit : длительность записи в секундах",
      "--bit-rate 8000000 : качество записи (8 Мбит/с)"
    ]
  },
  {
    "id": 518,
    "cat": "Android ADB",
    "cmd": "adb logcat -d *:E > errors.txt",
    "desc": "Выгрузить только критические ошибки (Error) из системного журнала Android в текстовый файл на ПК",
    "flags": [
      "-d : выгрузить текущий буфер и выйти",
      "*:E : фильтр по уровню ошибок (Error)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb logcat -d *:E > errors.txt (Выгрузить только критические ошибки (Error) из системного журнала Android в текстовый файл на ПК)",
    "flags_en": [
      "-d : выгрузить текущий буфер и выйти",
      "*: E : фильтр по уровню ошибок (Error)"
    ]
  },
  {
    "id": 519,
    "cat": "Android ADB",
    "cmd": "adb shell dumpsys battery",
    "desc": "Показать подробную телеметрию батареи: температуру, напряжение, уровень заряда и состояние",
    "flags": [
      "dumpsys battery : дамп системного сервиса питания"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb shell dumpsys battery (Показать подробную телеметрию батареи: температуру, напряжение, уровень заряда и состояние)",
    "flags_en": [
      "dumpsys battery : дамп системного сервиса питания"
    ]
  },
  {
    "id": 520,
    "cat": "Android ADB",
    "cmd": "adb shell wm density {dpi}",
    "desc": "Изменить масштаб интерфейса (DPI экрана) без Root-прав (сброс: adb shell wm density reset)",
    "flags": [
      "wm density : плотность пикселей (меньше число — мельче элементы и больше места на экране)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb shell wm density {dpi} (Изменить масштаб интерфейса (DPI экрана) без Root-прав (сброс: adb shell wm density reset))",
    "flags_en": [
      "wm density : плотность пикселей (меньше число — мельче элементы и больше места на экране)"
    ]
  },
  {
    "id": 521,
    "cat": "Android ADB",
    "cmd": "adb shell settings put global window_animation_scale {scale}",
    "desc": "Изменить скорость системных анимаций окон (0.5 — ускорить в 2 раза, 0 — отключить, 1 — стандарт)",
    "flags": [
      "window_animation_scale : коэффициент длительности анимации окон"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb shell settings put global window_animation_scale {scale} (Изменить скорость системных анимаций окон (0.5 — ускорить в 2 раза, 0 — отключить, 1 — стандарт))",
    "flags_en": [
      "window_animation_scale : коэффициент длительности анимации окон"
    ]
  },
  {
    "id": 522,
    "cat": "Android ADB",
    "cmd": "adb reboot recovery",
    "desc": "Перезагрузить смартфон сразу в режим восстановления (Recovery Mode)",
    "flags": [
      "recovery : загрузка в раздел восстановления"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb reboot recovery (Перезагрузить смартфон сразу в режим восстановления (Recovery Mode))",
    "flags_en": [
      "recovery : загрузка в раздел восстановления"
    ]
  },
  {
    "id": 523,
    "cat": "Android ADB",
    "cmd": "adb reboot bootloader",
    "desc": "Перезагрузить смартфон в режим загрузчика (Fastboot / Bootloader)",
    "flags": [
      "bootloader : загрузка в интерфейс низкоуровневой прошивки"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb reboot bootloader (Перезагрузить смартфон в режим загрузчика (Fastboot / Bootloader))",
    "flags_en": [
      "bootloader : загрузка в интерфейс низкоуровневой прошивки"
    ]
  },
  {
    "id": 524,
    "cat": "Android ADB",
    "cmd": "adb kill-server && adb start-server",
    "desc": "Перезапустить фоновый демон ADB на компьютере, если телефон перестал определяться",
    "flags": [
      "kill-server : остановить зависший сервер ADB",
      "start-server : запустить заново"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: adb kill-server && adb start-server (Перезапустить фоновый демон ADB на компьютере, если телефон перестал определяться)",
    "flags_en": [
      "kill-server : остановить зависший сервер ADB",
      "start-server : запустить заново"
    ]
  },
  {
    "id": 525,
    "cat": "Android ADB",
    "cmd": "adb shell pm path {package_name}",
    "desc": "Узнать полный путь к установленному APK-файлу в системе, чтобы затем вытащить его через adb pull",
    "flags": [
      "pm path : вывести путь к базовому и сплит-APK пакета"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: adb shell pm path {package_name} (Узнать полный путь к установленному APK-файлу в системе, чтобы затем вытащить его через adb pull)",
    "flags_en": [
      "pm path : вывести путь к базовому и сплит-APK пакета"
    ]
  },
  {
    "id": 526,
    "cat": "Android ADB",
    "cmd": "adb shell pm list packages -3 | sort",
    "desc": "Вывести отсортированный список всех установленных пользователем приложений (без системных)",
    "desc_en": "List all third-party user-installed Android packages sorted alphabetically",
    "flags": [
      "-3 : только сторонние приложения (third-party)"
    ],
    "flags_en": [
      "-3 : filter third-party apps only"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 527,
    "cat": "Android ADB",
    "cmd": "adb shell pm clear {package_name}",
    "desc": "Полностью очистить данные и кэш приложения на смартфоне (сброс до первого запуска)",
    "desc_en": "Clear all app data and cache on the device (reset to fresh state)",
    "flags": [
      "pm clear : очистка данных пакета"
    ],
    "flags_en": [
      "pm clear : wipe package data and cache"
    ],
    "danger": true,
    "fav": false
  },
  {
    "id": 528,
    "cat": "Android ADB",
    "cmd": "adb exec-out screencap -p > '{file_name}.png'",
    "desc": "Сделать скриншот экрана Android-смартфона и сразу сохранить его на компьютер",
    "desc_en": "Capture a screenshot from the Android device directly to your PC",
    "flags": [
      "exec-out : передача бинарного потока без искажения переносов строк",
      "-p : формат PNG"
    ],
    "flags_en": [
      "exec-out : raw binary stream without newline mangling",
      "-p : PNG format"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 529,
    "cat": "Android ADB",
    "cmd": "adb shell screenrecord --time-limit {seconds} /sdcard/demo.mp4",
    "desc": "Записать видео с экрана Android-устройства заданной длительности (до 180 сек)",
    "desc_en": "Record Android screen video for a specified duration (up to 180s)",
    "flags": [
      "--time-limit : максимальное время записи в секундах"
    ],
    "flags_en": [
      "--time-limit : maximum recording duration in seconds"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 530,
    "cat": "Android ADB",
    "cmd": "adb logcat -s {tag}:V",
    "desc": "Смотреть живые логи Android только по конкретному тегу приложения",
    "desc_en": "Stream live Android logcat filtered by a specific tag",
    "flags": [
      "-s : фильтрация по тегу (уровень Verbose)"
    ],
    "flags_en": [
      "-s : filter by tag at Verbose level"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 531,
    "cat": "Android ADB",
    "cmd": "adb shell dumpsys battery",
    "desc": "Показать подробную телеметрию батареи смартфона (уровень, температура, напряжение, статус)",
    "desc_en": "Display detailed Android battery telemetry (level, temperature, voltage, health)",
    "flags": [
      "dumpsys battery : дамп системной службы питания"
    ],
    "flags_en": [
      "dumpsys battery : dump battery service state"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 532,
    "cat": "Android ADB",
    "cmd": "adb shell wm size {width}x{height}",
    "desc": "Временно изменить разрешение экрана смартфона для тестирования вёрстки (сброс: wm size reset)",
    "desc_en": "Temporarily override Android screen resolution for UI testing (reset: wm size reset)",
    "flags": [
      "wm size : управление параметрами WindowManager"
    ],
    "flags_en": [
      "wm size : WindowManager display size override"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 533,
    "cat": "Android ADB",
    "cmd": "adb reverse tcp:{device_port} tcp:{pc_port}",
    "desc": "Пробросить порт с компьютера на смартфон (чтобы телефон видел локальный сервер ПК)",
    "desc_en": "Reverse-forward a PC port to the Android device to access localhost servers",
    "flags": [
      "reverse : обратный проброс порта с ПК на Android"
    ],
    "flags_en": [
      "reverse : reverse port forwarding from PC to device"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 534,
    "cat": "Android ADB",
    "cmd": "adb shell input text '{text}'",
    "desc": "Ввести текст с клавиатуры ПК прямо в активное поле ввода на экране смартфона",
    "desc_en": "Send text input from PC directly into the focused field on Android",
    "flags": [
      "input text : эмуляция ввода текста (пробелы заменяются на %s)"
    ],
    "flags_en": [
      "input text : emulate text typing (use %s for spaces)"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 535,
    "cat": "Android ADB",
    "cmd": "adb reboot bootloader",
    "desc": "Перезагрузить Android-устройство в режим загрузчика (Fastboot / Bootloader)",
    "desc_en": "Reboot Android device into bootloader / fastboot mode",
    "flags": [
      "bootloader : вход в режим прошивки загрузчика"
    ],
    "flags_en": [
      "bootloader : boot into fastboot/bootloader interface"
    ],
    "danger": true,
    "fav": false
  }
);
