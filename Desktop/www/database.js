window.EXTERNAL_COMMANDS = [
  // === WINDOWS CMD (101–130) ===
  {
    id: 101,
    cat: "Windows CMD",
    cmd: "ipconfig /all",
    desc: "Показать полную конфигурацию всех сетевых адаптеров (IP, MAC, DNS, DHCP)",
    flags: ["/all : вывести подробные сведения по каждому интерфейсу"],
    danger: false,
    fav: true
  },
  {
    id: 102,
    cat: "Windows CMD",
    cmd: "ipconfig /flushdns",
    desc: "Очистить локальный кэш DNS (помогает, если сайты не открываются после смены IP)",
    flags: ["/flushdns : сброс кэша сопоставления имён DNS"],
    danger: false,
    fav: true
  },
  {
    id: 103,
    cat: "Windows CMD",
    cmd: "ipconfig /release && ipconfig /renew",
    desc: "Сбросить текущий IP-адрес и запросить новый у роутера (DHCP)",
    flags: ["/release : освободить текущий адрес", "/renew : обновить аренду IPv4-адреса"],
    danger: false,
    fav: false
  },
  {
    id: 104,
    cat: "Windows CMD",
    cmd: "ping {host} -n {count}",
    desc: "Проверить доступность узла и задержку пакетов заданное число раз",
    flags: ["-n : количество запросов (по умолчанию 4)", "-t : пинговать бесконечно до Ctrl+C"],
    danger: false,
    fav: true
  },
  {
    id: 105,
    cat: "Windows CMD",
    cmd: "tracert -d {host}",
    desc: "Отследить маршрут пакетов до узла без долгого определения имён роутеров",
    flags: ["-d : не преобразовывать IP-адреса в имена хостов (ускоряет проверку)"],
    danger: false,
    fav: false
  },
  {
    id: 106,
    cat: "Windows CMD",
    cmd: "pathping {host}",
    desc: "Гибрид ping и tracert: показывает процент потерь пакетов на каждом узле маршрута",
    flags: ["-n : не разрешать адреса в имена хостов"],
    danger: false,
    fav: false
  },
  {
    id: 107,
    cat: "Windows CMD",
    cmd: "netstat -ano | findstr :{port}",
    desc: "Найти PID процесса, который занял указанный сетевой порт",
    flags: ["-a : все подключения и порты", "-n : адреса в числовом виде", "-o : показать ID процесса (PID)"],
    danger: false,
    fav: true
  },
  {
    id: 108,
    cat: "Windows CMD",
    cmd: "arp -a",
    desc: "Показать таблицу соответствия IP-адресов и физических MAC-адресов в локальной сети",
    flags: ["-a : вывести текущие записи ARP-кэша"],
    danger: false,
    fav: false
  },
  {
    id: 109,
    cat: "Windows CMD",
    cmd: "netsh wlan show profile name=\"{wifi_name}\" key=clear",
    desc: "Посмотреть сохранённый пароль от Wi-Fi сети в открытом виде",
    flags: ["key=clear : отобразить ключ безопасности (пароль) открытым текстом"],
    danger: false,
    fav: true
  },
  {
    id: 110,
    cat: "Windows CMD",
    cmd: "netsh winsock reset",
    desc: "Сбросить сетевые сокеты Winsock при сбоях интернета после вирусов или VPN (нужна перезагрузка)",
    flags: ["reset : восстановить стандартную конфигурацию Winsock"],
    danger: false,
    fav: false
  },
  {
    id: 111,
    cat: "Windows CMD",
    cmd: "netsh int ip reset",
    desc: "Полный сброс настроек стека протоколов TCP/IP к заводским значениям Windows",
    flags: ["int ip reset : переписать ключи реестра, отвечающие за TCP/IP"],
    danger: false,
    fav: false
  },
  {
    id: 112,
    cat: "Windows CMD",
    cmd: "nslookup {domain} {dns_server}",
    desc: "Запросить DNS-записи домена напрямую у указанного DNS-сервера (например, 8.8.8.8)",
    flags: ["domain : имя сайта", "dns_server : IP-адрес DNS-сервера для проверки"],
    danger: false,
    fav: false
  },
  {
    id: 113,
    cat: "Windows CMD",
    cmd: "sfc /scannow",
    desc: "Проверить целостность системных файлов Windows и восстановить повреждённые (от имени админа)",
    flags: ["/scannow : немедленная проверка всех защищённых системных файлов"],
    danger: false,
    fav: true
  },
  {
    id: 114,
    cat: "Windows CMD",
    cmd: "DISM /Online /Cleanup-Image /RestoreHealth",
    desc: "Восстановить хранилище компонентов Windows через Центр обновления, если sfc не справился",
    flags: ["/Online : работа с текущей ОС", "/RestoreHealth : поиск и исправление повреждений образа"],
    danger: false,
    fav: true
  },
  {
    id: 115,
    cat: "Windows CMD",
    cmd: "chkdsk {drive}: /f /r",
    desc: "Проверить диск на ошибки файловой системы и восстановить данные с битых секторов",
    flags: ["/f : исправить ошибки на диске", "/r : найти повреждённые сектора и восстановить информацию"],
    danger: false,
    fav: false
  },
  {
    id: 116,
    cat: "Windows CMD",
    cmd: "tasklist /fi \"imagename eq {process_name}\"",
    desc: "Найти запущенный процесс по имени и узнать его PID и объём занимаемой памяти",
    flags: ["/fi : применить фильтр поиска по имени образа"],
    danger: false,
    fav: false
  },
  {
    id: 117,
    cat: "Windows CMD",
    cmd: "taskkill /f /im {process_name}",
    desc: "Принудительно завершить зависшую программу по её имени (например, chrome.exe)",
    flags: ["/f : принудительное завершение без сохранения", "/im : имя образа процесса"],
    danger: true,
    fav: true
  },
  {
    id: 118,
    cat: "Windows CMD",
    cmd: "taskkill /f /pid {pid}",
    desc: "Принудительно убить процесс по его числовому идентификатору PID",
    flags: ["/f : принудительное завершение", "/pid : идентификатор процесса"],
    danger: true,
    fav: false
  },
  {
    id: 119,
    cat: "Windows CMD",
    cmd: "shutdown /s /f /t {seconds}",
    desc: "Запланировать выключение ПК через заданное число секунд с закрытием программ",
    flags: ["/s : выключение компьютера", "/f : закрыть приложения без предупреждения", "/t : таймер в секундах"],
    danger: true,
    fav: false
  },
  {
    id: 120,
    cat: "Windows CMD",
    cmd: "shutdown /r /fw /t 0",
    desc: "Мгновенно перезагрузить компьютер сразу в меню настроек BIOS / UEFI",
    flags: ["/r : перезагрузка", "/fw : переход в интерфейс прошивки (UEFI)", "/t 0 : без задержки"],
    danger: false,
    fav: true
  },
  {
    id: 121,
    cat: "Windows CMD",
    cmd: "shutdown /a",
    desc: "Отменить запланированное выключение или перезагрузку компьютера",
    flags: ["/a : прервать завершение работы системы"],
    danger: false,
    fav: false
  },
  {
    id: 122,
    cat: "Windows CMD",
    cmd: "robocopy \"{source_dir}\" \"{dest_dir}\" /E /Z /R:3 /W:5",
    desc: "Надёжное копирование папок с подкаталогами, докачкой при обрыве и повторами при ошибках",
    flags: ["/E : копировать все подпапки, включая пустые", "/Z : режим перезапуска при сбое", "/R:3 : 3 попытки повтора", "/W:5 : ждать 5 сек"],
    danger: false,
    fav: false
  },
  {
    id: 123,
    cat: "Windows CMD",
    cmd: "rmdir /s /q \"{folder_path}\"",
    desc: "Удалить папку вместе со всеми вложенными файлами без запроса подтверждения",
    flags: ["/s : удалить дерево каталогов", "/q : тихий режим без вопросов (Да/Нет)"],
    danger: true,
    fav: false
  },
  {
    id: 124,
    cat: "Windows CMD",
    cmd: "attrib -h -s -r \"{path}\" /s /d",
    desc: "Снять атрибуты «Скрытый», «Системный» и «Только чтение» (полезно после вирусов на флешках)",
    flags: ["-h : снять скрытый", "-s : снять системный", "-r : снять только чтение", "/s /d : применить к файлам и папкам"],
    danger: false,
    fav: false
  },
  {
    id: 125,
    cat: "Windows CMD",
    cmd: "mklink /D \"{link_path}\" \"{target_dir}\"",
    desc: "Создать символическую ссылку на папку (позволяет перенести тяжёлую папку на другой диск без поломки программ)",
    flags: ["/D : создать символическую ссылку на каталог"],
    danger: false,
    fav: false
  },
  {
    id: 126,
    cat: "Windows CMD",
    cmd: "winget upgrade --all",
    desc: "Автоматически обновить все установленные программы через встроенный менеджер пакетов Windows",
    flags: ["upgrade : обновление пакетов", "--all : обновить всё, для чего найдены новые версии"],
    danger: false,
    fav: true
  },
  {
    id: 127,
    cat: "Windows CMD",
    cmd: "winget install --id {package_id} -e",
    desc: "Установить программу по её точному идентификатору из репозитория winget",
    flags: ["--id : фильтр по точному ID пакета", "-e : точное совпадение регистра и строки"],
    danger: false,
    fav: false
  },
  {
    id: 128,
    cat: "Windows CMD",
    cmd: "powercfg /batteryreport /output \"C:\\battery.html\"",
    desc: "Создать подробный HTML-отчёт об износе аккумулятора ноутбука и истории зарядок",
    flags: ["/batteryreport : создать отчёт о батарее", "/output : путь сохранения файла"],
    danger: false,
    fav: false
  },
  {
    id: 129,
    cat: "Windows CMD",
    cmd: "powercfg -h off",
    desc: "Отключить режим гибернации и удалить файл hiberfil.sys (освобождает несколько гигабайт на диске C)",
    flags: ["-h off : выключить гибернацию"],
    danger: false,
    fav: false
  },
  {
    id: 130,
    cat: "Windows CMD",
    cmd: "systeminfo | findstr /B /C:\"OS\" /C:\"System Boot Time\"",
    desc: "Узнать точную версию Windows и время последней загрузки компьютера",
    flags: ["/B : искать совпадение в начале строки", "/C : точная строка поиска"],
    danger: false,
    fav: false
  }
];
