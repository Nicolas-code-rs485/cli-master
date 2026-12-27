window.EXTERNAL_COMMANDS = [
  {
    "id": 101,
    "cat": "Windows CMD",
    "cmd": "ipconfig /all",
    "desc": "Показать полную конфигурацию всех сетевых адаптеров (IP, MAC, DNS, DHCP)",
    "flags": [
      "/all : вывести подробные сведения по каждому интерфейсу"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Display full configuration of all network adapters (IP, MAC, DNS, DHCP)",
    "flags_en": [
      "/all : вывести подробные сведения по каждому интерфейсу"
    ]
  },
  {
    "id": 102,
    "cat": "Windows CMD",
    "cmd": "ipconfig /flushdns",
    "desc": "Очистить локальный кэш DNS (помогает, если сайты не открываются после смены IP)",
    "flags": [
      "/flushdns : сброс кэша сопоставления имён DNS"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Flush local DNS resolver cache (fixes sites failing to load after IP changes)",
    "flags_en": [
      "/flushdns : сброс кэша сопоставления имён DNS"
    ]
  },
  {
    "id": 103,
    "cat": "Windows CMD",
    "cmd": "ipconfig /release && ipconfig /renew",
    "desc": "Сбросить текущий IP-адрес и запросить новый у роутера (DHCP)",
    "flags": [
      "/release : освободить текущий адрес",
      "/renew : обновить аренду IPv4-адреса"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Release current IP address and renew lease from DHCP router",
    "flags_en": [
      "/release : освободить текущий адрес",
      "/renew : обновить аренду IPv4-адреса"
    ]
  },
  {
    "id": 104,
    "cat": "Windows CMD",
    "cmd": "ping {host} -n {count}",
    "desc": "Проверить доступность узла и задержку пакетов заданное число раз",
    "flags": [
      "-n : количество запросов (по умолчанию 4)",
      "-t : пинговать бесконечно до Ctrl+C"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Test host reachability and packet latency a specified number of times",
    "flags_en": [
      "-n : количество запросов (by default 4)",
      "-t : пинговать бесконечно до Ctrl+C"
    ]
  },
  {
    "id": 105,
    "cat": "Windows CMD",
    "cmd": "tracert -d {host}",
    "desc": "Отследить маршрут пакетов до узла без долгого определения имён роутеров",
    "flags": [
      "-d : не преобразовывать IP-адреса в имена хостов (ускоряет проверку)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Trace packet route to host without slow reverse DNS lookups",
    "flags_en": [
      "-d : не преобразовывать IP-адреса в имена хостов (ускоряет проверку)"
    ]
  },
  {
    "id": 106,
    "cat": "Windows CMD",
    "cmd": "pathping {host}",
    "desc": "Гибрид ping и tracert: показывает процент потерь пакетов на каждом узле маршрута",
    "flags": [
      "-n : не разрешать адреса в имена хостов"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: pathping {host} (Гибрид ping и tracert: показывает процент потерь пакетов на каждом узле маршрута)",
    "flags_en": [
      "-n : не разрешать адреса в имена хостов"
    ]
  },
  {
    "id": 107,
    "cat": "Windows CMD",
    "cmd": "netstat -ano | findstr :{port}",
    "desc": "Найти PID процесса, который занял указанный сетевой порт",
    "flags": [
      "-a : все подключения и порты",
      "-n : адреса в числовом виде",
      "-o : показать ID процесса (PID)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: netstat -ano | findstr :{port} (Найти PID процесса, который занял указанный сетевой порт)",
    "flags_en": [
      "-a : все подключения и portы",
      "-n : адреса в числовом виде",
      "-o : показать ID process (PID)"
    ]
  },
  {
    "id": 108,
    "cat": "Windows CMD",
    "cmd": "arp -a",
    "desc": "Показать таблицу соответствия IP-адресов и физических MAC-адресов в локальной сети",
    "flags": [
      "-a : вывести текущие записи ARP-кэша"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: arp -a (Показать таблицу соответствия IP-адресов и физических MAC-адресов в локальной сети)",
    "flags_en": [
      "-a : вывести текущие записи ARP-кэша"
    ]
  },
  {
    "id": 109,
    "cat": "Windows CMD",
    "cmd": "netsh wlan show profile name=\"{wifi_name}\" key=clear",
    "desc": "Посмотреть сохранённый пароль от Wi-Fi сети в открытом виде",
    "flags": [
      "key=clear : отобразить ключ безопасности (пароль) открытым текстом"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: netsh wlan show profile name=\"{wifi_name}\" key=clear (Посмотреть сохранённый пароль от Wi-Fi сети в открытом виде)",
    "flags_en": [
      "key=clear : отобразить ключ безопасности (пароль) открытым текстом"
    ]
  },
  {
    "id": 110,
    "cat": "Windows CMD",
    "cmd": "netsh winsock reset",
    "desc": "Сбросить сетевые сокеты Winsock при сбоях интернета после вирусов или VPN (нужна перезагрузка)",
    "flags": [
      "reset : восстановить стандартную конфигурацию Winsock"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: netsh winsock reset (Сбросить сетевые сокеты Winsock при сбоях интернета после вирусов или VPN (нужна перезагрузка))",
    "flags_en": [
      "reset : восстановить стандартную конфигурацию Winsock"
    ]
  },
  {
    "id": 111,
    "cat": "Windows CMD",
    "cmd": "netsh int ip reset",
    "desc": "Полный сброс настроек стека протоколов TCP/IP к заводским значениям Windows",
    "flags": [
      "int ip reset : переписать ключи реестра, отвечающие за TCP/IP"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: netsh int ip reset (Полный сброс настроек стека протоколов TCP/IP к заводским значениям Windows)",
    "flags_en": [
      "int ip reset : переписать ключи реестра, отвечающие за TCP/IP"
    ]
  },
  {
    "id": 112,
    "cat": "Windows CMD",
    "cmd": "nslookup {domain} {dns_server}",
    "desc": "Запросить DNS-записи домена напрямую у указанного DNS-сервера (например, 8.8.8.8)",
    "flags": [
      "domain : имя сайта",
      "dns_server : IP-адрес DNS-сервера для проверки"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: nslookup {domain} {dns_server} (Запросить DNS-записи домена напрямую у указанного DNS-сервера (например, 8.8.8.8))",
    "flags_en": [
      "domain : имя сайта",
      "dns_server : IP-адрес DNS-сервера для проверки"
    ]
  },
  {
    "id": 113,
    "cat": "Windows CMD",
    "cmd": "sfc /scannow",
    "desc": "Проверить целостность системных файлов Windows и восстановить повреждённые (от имени админа)",
    "flags": [
      "/scannow : немедленная проверка всех защищённых системных файлов"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: sfc /scannow (Проверить целостность системных файлов Windows и восстановить повреждённые (от имени админа))",
    "flags_en": [
      "/scannow : немедленная проверка всех защищённых системных файлов"
    ]
  },
  {
    "id": 114,
    "cat": "Windows CMD",
    "cmd": "DISM /Online /Cleanup-Image /RestoreHealth",
    "desc": "Восстановить хранилище компонентов Windows через Центр обновления, если sfc не справился",
    "flags": [
      "/Online : работа с текущей ОС",
      "/RestoreHealth : поиск и исправление повреждений образа"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: DISM /Online /Cleanup-Image /RestoreHealth (Восстановить хранилище компонентов Windows через Центр обновления, если sfc не справился)",
    "flags_en": [
      "/Online : работа с текущей ОС",
      "/RestoreHealth : поиск и исправление повреждений образа"
    ]
  },
  {
    "id": 115,
    "cat": "Windows CMD",
    "cmd": "chkdsk {drive}: /f /r",
    "desc": "Проверить диск на ошибки файловой системы и восстановить данные с битых секторов",
    "flags": [
      "/f : исправить ошибки на диске",
      "/r : найти повреждённые сектора и восстановить информацию"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: chkdsk {drive}: /f /r (Проверить диск на ошибки файловой системы и восстановить данные с битых секторов)",
    "flags_en": [
      "/f : исправить ошибки на диске",
      "/r : найти повреждённые сектора и восстановить информацию"
    ]
  },
  {
    "id": 116,
    "cat": "Windows CMD",
    "cmd": "tasklist /fi \"imagename eq {process_name}\"",
    "desc": "Найти запущенный процесс по имени и узнать его PID и объём занимаемой памяти",
    "flags": [
      "/fi : применить фильтр поиска по имени образа"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: tasklist /fi \"imagename eq {process_name}\" (Найти запущенный процесс по имени и узнать его PID и объём занимаемой памяти)",
    "flags_en": [
      "/fi : применить фильтр поиска по имени образа"
    ]
  },
  {
    "id": 117,
    "cat": "Windows CMD",
    "cmd": "taskkill /f /im {process_name}",
    "desc": "Принудительно завершить зависшую программу по её имени (например, chrome.exe)",
    "flags": [
      "/f : принудительное завершение без сохранения",
      "/im : имя образа процесса"
    ],
    "danger": true,
    "fav": true,
    "desc_en": "Execute: taskkill /f /im {process_name} (Принудительно завершить зависшую программу по её имени (например, chrome.exe))",
    "flags_en": [
      "/f : принудительное завершение без сохранения",
      "/im : имя образа process"
    ]
  },
  {
    "id": 118,
    "cat": "Windows CMD",
    "cmd": "taskkill /f /pid {pid}",
    "desc": "Принудительно убить процесс по его числовому идентификатору PID",
    "flags": [
      "/f : принудительное завершение",
      "/pid : идентификатор процесса"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: taskkill /f /pid {pid} (Принудительно убить процесс по его числовому идентификатору PID)",
    "flags_en": [
      "/f : принудительное завершение",
      "/pid : идентификатор process"
    ]
  },
  {
    "id": 119,
    "cat": "Windows CMD",
    "cmd": "shutdown /s /f /t {seconds}",
    "desc": "Запланировать выключение ПК через заданное число секунд с закрытием программ",
    "flags": [
      "/s : выключение компьютера",
      "/f : закрыть приложения без предупреждения",
      "/t : таймер в секундах"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: shutdown /s /f /t {seconds} (Запланировать выключение ПК через заданное число секунд с закрытием программ)",
    "flags_en": [
      "/s : выключение компьютера",
      "/f : закрыть приложения без предупреждения",
      "/t : таймер в секундах"
    ]
  },
  {
    "id": 120,
    "cat": "Windows CMD",
    "cmd": "shutdown /r /fw /t 0",
    "desc": "Мгновенно перезагрузить компьютер сразу в меню настроек BIOS / UEFI",
    "flags": [
      "/r : перезагрузка",
      "/fw : переход в интерфейс прошивки (UEFI)",
      "/t 0 : без задержки"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: shutdown /r /fw /t 0 (Мгновенно перезагрузить компьютер сразу в меню настроек BIOS / UEFI)",
    "flags_en": [
      "/r : перезагрузка",
      "/fw : переход в интерфейс прошивки (UEFI)",
      "/t 0 : без задержки"
    ]
  },
  {
    "id": 121,
    "cat": "Windows CMD",
    "cmd": "shutdown /a",
    "desc": "Отменить запланированное выключение или перезагрузку компьютера",
    "flags": [
      "/a : прервать завершение работы системы"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: shutdown /a (Отменить запланированное выключение или перезагрузку компьютера)",
    "flags_en": [
      "/a : прервать завершение работы системы"
    ]
  },
  {
    "id": 122,
    "cat": "Windows CMD",
    "cmd": "robocopy \"{source_dir}\" \"{dest_dir}\" /E /Z /R:3 /W:5",
    "desc": "Надёжное копирование папок с подкаталогами, докачкой при обрыве и повторами при ошибках",
    "flags": [
      "/E : копировать все подпапки, включая пустые",
      "/Z : режим перезапуска при сбое",
      "/R:3 : 3 попытки повтора",
      "/W:5 : ждать 5 сек"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: robocopy \"{source_dir}\" \"{dest_dir}\" /E /Z /R:3 /W:5 (Надёжное копирование папок с подкаталогами, докачкой при обрыве и повторами при ошибках)",
    "flags_en": [
      "/E : копировать все подпапки, включая пустые",
      "/Z : режим перезапуска при сбое",
      "/R: 3 : 3 попытки повтора",
      "/W: 5 : ждать 5 сек"
    ]
  },
  {
    "id": 123,
    "cat": "Windows CMD",
    "cmd": "rmdir /s /q \"{folder_path}\"",
    "desc": "Удалить папку вместе со всеми вложенными файлами без запроса подтверждения",
    "flags": [
      "/s : удалить дерево каталогов",
      "/q : тихий режим без вопросов (Да/Нет)"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: rmdir /s /q \"{folder_path}\" (Удалить папку вместе со всеми вложенными файлами без запроса подтверждения)",
    "flags_en": [
      "/s : удалить дерево каталогов",
      "/q : тихий режим без вопросов (Да/Нет)"
    ]
  },
  {
    "id": 124,
    "cat": "Windows CMD",
    "cmd": "attrib -h -s -r \"{path}\" /s /d",
    "desc": "Снять атрибуты «Скрытый», «Системный» и «Только чтение» (полезно после вирусов на флешках)",
    "flags": [
      "-h : снять скрытый",
      "-s : снять системный",
      "-r : снять только чтение",
      "/s /d : применить к файлам и папкам"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: attrib -h -s -r \"{path}\" /s /d (Снять атрибуты «Скрытый», «Системный» и «Только чтение» (полезно после вирусов на флешках))",
    "flags_en": [
      "-h : снять скрытый",
      "-s : снять системный",
      "-r : снять только чтение",
      "/s /d : применить к файлам и папкам"
    ]
  },
  {
    "id": 125,
    "cat": "Windows CMD",
    "cmd": "mklink /D \"{link_path}\" \"{target_dir}\"",
    "desc": "Создать символическую ссылку на папку (позволяет перенести тяжёлую папку на другой диск без поломки программ)",
    "flags": [
      "/D : создать символическую ссылку на каталог"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: mklink /D \"{link_path}\" \"{target_dir}\" (Создать символическую ссылку на папку (позволяет перенести тяжёлую папку на другой диск без поломки программ))",
    "flags_en": [
      "/D : создать символическую ссылку на каталог"
    ]
  },
  {
    "id": 126,
    "cat": "Windows CMD",
    "cmd": "winget upgrade --all",
    "desc": "Автоматически обновить все установленные программы через встроенный менеджер пакетов Windows",
    "flags": [
      "upgrade : обновление пакетов",
      "--all : обновить всё, для чего найдены новые версии"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: winget upgrade --all (Автоматически обновить все установленные программы через встроенный менеджер пакетов Windows)",
    "flags_en": [
      "upgrade : обновление packages",
      "--all : обновить всё, для чего найдены новые версии"
    ]
  },
  {
    "id": 127,
    "cat": "Windows CMD",
    "cmd": "winget install --id {package_id} -e",
    "desc": "Установить программу по её точному идентификатору из репозитория winget",
    "flags": [
      "--id : фильтр по точному ID пакета",
      "-e : точное совпадение регистра и строки"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: winget install --id {package_id} -e (Установить программу по её точному идентификатору из репозитория winget)",
    "flags_en": [
      "--id : фильтр по точному ID пакета",
      "-e : точное совпадение регистра и строки"
    ]
  },
  {
    "id": 128,
    "cat": "Windows CMD",
    "cmd": "powercfg /batteryreport /output \"C:\\battery.html\"",
    "desc": "Создать подробный HTML-отчёт об износе аккумулятора ноутбука и истории зарядок",
    "flags": [
      "/batteryreport : создать отчёт о батарее",
      "/output : путь сохранения файла"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: powercfg /batteryreport /output \"C:\\battery.html\" (Создать подробный HTML-отчёт об износе аккумулятора ноутбука и истории зарядок)",
    "flags_en": [
      "/batteryreport : создать отчёт о батарее",
      "/output : путь сохранения файла"
    ]
  },
  {
    "id": 129,
    "cat": "Windows CMD",
    "cmd": "powercfg -h off",
    "desc": "Отключить режим гибернации и удалить файл hiberfil.sys (освобождает несколько гигабайт на диске C)",
    "flags": [
      "-h off : выключить гибернацию"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: powercfg -h off (Отключить режим гибернации и удалить файл hiberfil.sys (освобождает несколько гигабайт на диске C))",
    "flags_en": [
      "-h off : выключить гибернацию"
    ]
  },
  {
    "id": 130,
    "cat": "Windows CMD",
    "cmd": "systeminfo | findstr /B /C:\"OS\" /C:\"System Boot Time\"",
    "desc": "Узнать точную версию Windows и время последней загрузки компьютера",
    "flags": [
      "/B : искать совпадение в начале строки",
      "/C : точная строка поиска"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: systeminfo | findstr /B /C:\"OS\" /C:\"System Boot Time\" (Узнать точную версию Windows и время последней загрузки компьютера)",
    "flags_en": [
      "/B : искать совпадение в начале строки",
      "/C : точная строка поиска"
    ]
  },
  {
    "id": 131,
    "cat": "Windows CMD",
    "cmd": "sfc /scannow",
    "desc": "Проверить целостность системных файлов Windows и восстановить повреждённые",
    "desc_en": "Scan integrity of all protected Windows system files and repair corrupted ones",
    "flags": [
      "/scannow : запустить немедленное сканирование всех системных файлов"
    ],
    "flags_en": [
      "/scannow : scan all protected system files immediately"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 132,
    "cat": "Windows CMD",
    "cmd": "DISM /Online /Cleanup-Image /RestoreHealth",
    "desc": "Восстановить хранилище компонентов образа Windows через Центр обновления",
    "desc_en": "Repair Windows component store image using Windows Update",
    "flags": [
      "/Online : проверка работающей ОС",
      "/RestoreHealth : автоматическое исправление повреждений"
    ],
    "flags_en": [
      "/Online : target running OS",
      "/RestoreHealth : automatically repair detected corruption"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 133,
    "cat": "Windows CMD",
    "cmd": "chkdsk {drive}: /f /r",
    "desc": "Проверить диск на ошибки файловой системы и восстановить читаемые данные с битых секторов",
    "desc_en": "Check disk for file system errors and recover readable info from bad sectors",
    "flags": [
      "/f : исправить ошибки на диске",
      "/r : найти повреждённые сектора и восстановить данные"
    ],
    "flags_en": [
      "/f : fix errors on the disk",
      "/r : locate bad sectors and recover readable information"
    ],
    "danger": true,
    "fav": false
  },
  {
    "id": 134,
    "cat": "Windows CMD",
    "cmd": "netstat -ano | findstr :{port}",
    "desc": "Найти PID процесса, который занимает указанный сетевой порт в Windows",
    "desc_en": "Find the PID of the process listening on a specific network port",
    "flags": [
      "-a : все подключения и порты",
      "-n : числовой формат адресов",
      "-o : показать ID процесса (PID)"
    ],
    "flags_en": [
      "-a : display all connections and ports",
      "-n : numerical address format",
      "-o : display owning process ID (PID)"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 135,
    "cat": "Windows CMD",
    "cmd": "taskkill /F /PID {pid}",
    "desc": "Принудительно завершить зависший процесс по его идентификатору PID",
    "desc_en": "Forcefully terminate a hung process by its PID",
    "flags": [
      "/F : принудительное завершение",
      "/PID : идентификатор процесса"
    ],
    "flags_en": [
      "/F : forcefully terminate process",
      "/PID : specify process ID"
    ],
    "danger": true,
    "fav": true
  },
  {
    "id": 136,
    "cat": "Windows CMD",
    "cmd": "powercfg /batteryreport /output '{path}\\battery.html'",
    "desc": "Сгенерировать подробный HTML-отчёт об износе и циклах зарядки батареи ноутбука",
    "desc_en": "Generate a detailed HTML report of laptop battery health and charge cycles",
    "flags": [
      "/batteryreport : создать отчёт о состоянии АКБ",
      "/output : путь сохранения HTML-файла"
    ],
    "flags_en": [
      "/batteryreport : generate battery usage report",
      "/output : output file path"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 137,
    "cat": "Windows CMD",
    "cmd": "winget upgrade --all --include-unknown",
    "desc": "Обновить все установленные в Windows программы через встроенный менеджер пакетов",
    "desc_en": "Upgrade all installed Windows apps via built-in package manager",
    "flags": [
      "--all : обновить все доступные пакеты",
      "--include-unknown : включить пакеты с неизвестной версией"
    ],
    "flags_en": [
      "--all : upgrade all available packages",
      "--include-unknown : include packages with unknown versions"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 138,
    "cat": "Windows CMD",
    "cmd": "robocopy '{src}' '{dst}' /E /Z /MT:8",
    "desc": "Надёжное многопоточное копирование папок с докачкой при обрыве связи",
    "desc_en": "Reliable multi-threaded directory copy with restartable mode",
    "flags": [
      "/E : копировать все подпапки, включая пустые",
      "/Z : режим докачки при сбое",
      "/MT:8 : копировать в 8 потоков"
    ],
    "flags_en": [
      "/E : copy subdirectories including empty ones",
      "/Z : restartable mode",
      "/MT:8 : multi-threaded copy with 8 threads"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 139,
    "cat": "Windows CMD",
    "cmd": "shutdown /r /fw /t 0",
    "desc": "Мгновенно перезагрузить ПК и войти напрямую в меню BIOS / UEFI без нажатия клавиш",
    "desc_en": "Reboot PC immediately directly into BIOS / UEFI firmware settings",
    "flags": [
      "/r : перезагрузка",
      "/fw : вход в настройки прошивки UEFI",
      "/t 0 : без задержки"
    ],
    "flags_en": [
      "/r : restart computer",
      "/fw : boot into firmware UI",
      "/t 0 : zero timeout"
    ],
    "danger": true,
    "fav": true
  },
  {
    "id": 140,
    "cat": "Windows CMD",
    "cmd": "assoc .{ext}",
    "desc": "Показать или изменить программу, привязанную к расширению файла",
    "desc_en": "Display or modify file extension associations",
    "flags": [
      ".ext : расширение файла (например, .txt)"
    ],
    "flags_en": [
      ".ext : target file extension"
    ],
    "danger": false,
    "fav": false
  }
];
