window.EXTERNAL_COMMANDS.push(
  {
    "id": 201,
    "cat": "PowerShell",
    "cmd": "Test-NetConnection -ComputerName {host} -Port {port}",
    "desc": "Проверить доступность узла и открытость конкретного TCP-порта (замена telnet)",
    "flags": [
      "-ComputerName : IP-адрес или домен",
      "-Port : номер TCP-порта для проверки"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Test-NetConnection -ComputerName {host} -Port {port} (Проверить доступность узла и открытость конкретного TCP-порта (замена telnet))",
    "flags_en": [
      "-ComputerName : IP-адрес или домен",
      "-Port : номер TCP-port для проверки"
    ]
  },
  {
    "id": 202,
    "cat": "PowerShell",
    "cmd": "Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress",
    "desc": "Вывести компактный список всех локальных IPv4-адресов и имён сетевых адаптеров",
    "flags": [
      "-AddressFamily IPv4 : показать только IPv4",
      "Select-Object : оставить только нужные колонки"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress (Вывести компактный список всех локальных IPv4-адресов и имён сетевых адаптеров)",
    "flags_en": [
      "-AddressFamily IPv4 : показать только IPv4",
      "Select-Object : оставить только нужные колонки"
    ]
  },
  {
    "id": 203,
    "cat": "PowerShell",
    "cmd": "Get-NetTCPConnection -LocalPort {port} | Select-Object LocalAddress, State, OwningProcess",
    "desc": "Узнать состояние локального порта и PID процесса, который его слушает",
    "flags": [
      "-LocalPort : фильтр по номеру порта",
      "OwningProcess : ID процесса-владельца"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Get-NetTCPConnection -LocalPort {port} | Select-Object LocalAddress, State, OwningProcess (Узнать состояние локального порта и PID процесса, который его слушает)",
    "flags_en": [
      "-LocalPort : фильтр по номеру port",
      "OwningProcess : ID process-владельца"
    ]
  },
  {
    "id": 204,
    "cat": "PowerShell",
    "cmd": "Resolve-DnsName -Name {domain} -Type {record_type}",
    "desc": "Выполнить DNS-запрос для домена (A, AAAA, MX, TXT, CNAME) — современный аналог nslookup",
    "flags": [
      "-Name : доменное имя",
      "-Type : тип DNS-записи (A, MX, TXT, NS)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Resolve-DnsName -Name {domain} -Type {record_type} (Выполнить DNS-запрос для домена (A, AAAA, MX, TXT, CNAME) — современный аналог nslookup)",
    "flags_en": [
      "-Name : доменное имя",
      "-Type : тип DNS-записи (A, MX, TXT, NS)"
    ]
  },
  {
    "id": 205,
    "cat": "PowerShell",
    "cmd": "Invoke-WebRequest -Uri \"{url}\" -OutFile \"{output_path}\"",
    "desc": "Скачать файл по прямой ссылке через консоль без браузера",
    "flags": [
      "-Uri : прямая ссылка на файл",
      "-OutFile : путь и имя сохраняемого файла"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Invoke-WebRequest -Uri \"{url}\" -OutFile \"{output_path}\" (Скачать файл по прямой ссылке через консоль без браузера)",
    "flags_en": [
      "-Uri : прямая ссылка на файл",
      "-OutFile : путь и имя сохраняемого файла"
    ]
  },
  {
    "id": 206,
    "cat": "PowerShell",
    "cmd": "(Invoke-WebRequest -Uri \"https://ipify.org\").Content",
    "desc": "Быстро узнать свой внешний белый IP-адрес прямо в терминале",
    "flags": [
      "api.ipify.org : сервис возврата внешнего IP чистым текстом"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: (Invoke-WebRequest -Uri \"https://ipify.org\").Content (Быстро узнать свой внешний белый IP-адрес прямо в терминале)",
    "flags_en": [
      "api.ipify.org : сервис возврата внешнего IP чистым текстом"
    ]
  },
  {
    "id": 207,
    "cat": "PowerShell",
    "cmd": "Get-ChildItem -Path \"{dir}\" -Recurse -Filter \"*{pattern}*\"",
    "desc": "Рекурсивный поиск файлов по маске имени во всех вложенных папках",
    "flags": [
      "-Recurse : искать во всех подкаталогах",
      "-Filter : шаблон имени файла"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Get-ChildItem -Path \"{dir}\" -Recurse -Filter \"*{pattern}*\" (Рекурсивный поиск файлов по маске имени во всех вложенных папках)",
    "flags_en": [
      "-Recurse : искать во всех подкаталогах",
      "-Filter : шаблон имени файла"
    ]
  },
  {
    "id": 208,
    "cat": "PowerShell",
    "cmd": "Get-ChildItem -Path \"{dir}\" -Recurse -File | Sort-Object Length -Descending | Select-Object -First 15 FullName, @{N='MB';E={[math]::Round($_.Length/1MB,2)}}",
    "desc": "Найти 15 самых тяжёлых файлов в указанной папке и вывести их размер в мегабайтах",
    "flags": [
      "-File : учитывать только файлы",
      "-Descending : сортировка от большего к меньшему"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Get-ChildItem -Path \"{dir}\" -Recurse -File | Sort-Object Length -Descending | Select-Object -First 15 FullName, @{N='MB';E={[math]::Round($_.Length/1MB,2)}} (Найти 15 самых тяжёлых файлов в указанной папке и вывести их размер в мегабайтах)",
    "flags_en": [
      "-File : учитывать только файлы",
      "-Descending : сортировка от большего к меньшему"
    ]
  },
  {
    "id": 209,
    "cat": "PowerShell",
    "cmd": "Get-FileHash -Path \"{file_path}\" -Algorithm {algo}",
    "desc": "Вычислить контрольную сумму файла (SHA256, SHA1, MD5) для проверки целостности",
    "flags": [
      "-Algorithm : алгоритм хеширования (SHA256, SHA1, MD5)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Get-FileHash -Path \"{file_path}\" -Algorithm {algo} (Вычислить контрольную сумму файла (SHA256, SHA1, MD5) для проверки целостности)",
    "flags_en": [
      "-Algorithm : алгоритм хеширования (SHA256, SHA1, MD5)"
    ]
  },
  {
    "id": 210,
    "cat": "PowerShell",
    "cmd": "Select-String -Path \"{dir}\\*.{ext}\" -Pattern \"{search_text}\"",
    "desc": "Найти заданный текст внутри всех файлов с нужным расширением (аналог grep)",
    "flags": [
      "-Path : путь и маска файлов",
      "-Pattern : искомая строка или регулярное выражение"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Select-String -Path \"{dir}\\*.{ext}\" -Pattern \"{search_text}\" (Найти заданный текст внутри всех файлов с нужным расширением (аналог grep))",
    "flags_en": [
      "-Path : путь и маска файлов",
      "-Pattern : искомая строка или регулярное выражение"
    ]
  },
  {
    "id": 211,
    "cat": "PowerShell",
    "cmd": "Get-Content -Path \"{log_file}\" -Tail {lines} -Wait",
    "desc": "Следить за обновлением лог-файла в реальном времени (аналог tail -f в Linux)",
    "flags": [
      "-Tail : показать последние N строк",
      "-Wait : не закрывать файл и выводить новые строки по мере появления"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Get-Content -Path \"{log_file}\" -Tail {lines} -Wait (Следить за обновлением лог-файла в реальном времени (аналог tail -f в Linux))",
    "flags_en": [
      "-Tail : показать последние N строк",
      "-Wait : не закрывать файл и выводить новые строки по мере появления"
    ]
  },
  {
    "id": 212,
    "cat": "PowerShell",
    "cmd": "Compress-Archive -Path \"{source_path}\" -DestinationPath \"{archive}.zip\" -Force",
    "desc": "Упаковать файл или папку в ZIP-архив встроенными средствами PowerShell",
    "flags": [
      "-Path : исходный файл или папка",
      "-DestinationPath : путь к архиву",
      "-Force : перезаписать при совпадении"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Compress-Archive -Path \"{source_path}\" -DestinationPath \"{archive}.zip\" -Force (Упаковать файл или папку в ZIP-архив встроенными средствами PowerShell)",
    "flags_en": [
      "-Path : исходный файл или папка",
      "-DestinationPath : путь к архиву",
      "-Force : перезаписать при совпадении"
    ]
  },
  {
    "id": 213,
    "cat": "PowerShell",
    "cmd": "Expand-Archive -Path \"{archive}.zip\" -DestinationPath \"{dest_dir}\" -Force",
    "desc": "Распаковать ZIP-архив в указанную директорию",
    "flags": [
      "-Path : путь к ZIP-архиву",
      "-DestinationPath : папка назначения",
      "-Force : перезаписать существующие файлы"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Expand-Archive -Path \"{archive}.zip\" -DestinationPath \"{dest_dir}\" -Force (Распаковать ZIP-архив в указанную директорию)",
    "flags_en": [
      "-Path : путь к ZIP-архиву",
      "-DestinationPath : папка назначения",
      "-Force : перезаписать существующие файлы"
    ]
  },
  {
    "id": 214,
    "cat": "PowerShell",
    "cmd": "Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 15 Name, Id, @{N='RAM_MB';E={[math]::Round($_.WorkingSet/1MB,1)}}",
    "desc": "Показать топ-15 процессов, потребляющих больше всего оперативной памяти",
    "flags": [
      "WorkingSet : объём используемой ОЗУ",
      "Select-Object -First 15 : вывести первые 15 строк"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 15 Name, Id, @{N='RAM_MB';E={[math]::Round($_.WorkingSet/1MB,1)}} (Показать топ-15 процессов, потребляющих больше всего оперативной памяти)",
    "flags_en": [
      "WorkingSet : объём используемой ОЗУ",
      "Select-Object -First 15 : вывести первые 15 строк"
    ]
  },
  {
    "id": 215,
    "cat": "PowerShell",
    "cmd": "Stop-Process -Name \"{process_name}\" -Force",
    "desc": "Принудительно завершить все процессы с указанным именем (без расширения .exe)",
    "flags": [
      "-Name : имя процесса без .exe",
      "-Force : завершить без подтверждения"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: Stop-Process -Name \"{process_name}\" -Force (Принудительно завершить все процессы с указанным именем (без расширения .exe))",
    "flags_en": [
      "-Name : имя process без .exe",
      "-Force : завершить без подтверждения"
    ]
  },
  {
    "id": 216,
    "cat": "PowerShell",
    "cmd": "Get-Service | Where-Object {$_.Status -eq 'Running'}",
    "desc": "Вывести список всех запущенных в данный момент системных служб Windows",
    "flags": [
      "Where-Object : фильтрация по статусу Running"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Get-Service | Where-Object {$_.Status -eq 'Running'} (Вывести список всех запущенных в данный момент системных служб Windows)",
    "flags_en": [
      "Where-Object : фильтрация по статусу Running"
    ]
  },
  {
    "id": 217,
    "cat": "PowerShell",
    "cmd": "Restart-Service -Name \"{service_name}\" -Force",
    "desc": "Перезапустить системную службу Windows (например, Spooler для сброса очереди печати)",
    "flags": [
      "-Name : системное имя службы",
      "-Force : перезапустить вместе с зависимыми службами"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Restart-Service -Name \"{service_name}\" -Force (Перезапустить системную службу Windows (например, Spooler для сброса очереди печати))",
    "flags_en": [
      "-Name : системное имя службы",
      "-Force : перезапустить вместе с зависимыми службами"
    ]
  },
  {
    "id": 218,
    "cat": "PowerShell",
    "cmd": "Set-Service -Name \"{service_name}\" -StartupType Disabled",
    "desc": "Отключить автозапуск ненужной службы Windows (нужны права администратора)",
    "flags": [
      "-StartupType Disabled : полностью запретить запуск службы"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: Set-Service -Name \"{service_name}\" -StartupType Disabled (Отключить автозапуск ненужной службы Windows (нужны права администратора))",
    "flags_en": [
      "-StartupType Disabled : полностью запретить запуск службы"
    ]
  },
  {
    "id": 219,
    "cat": "PowerShell",
    "cmd": "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser",
    "desc": "Разрешить запуск локальных скриптов PowerShell (.ps1) для текущего пользователя без прав админа",
    "flags": [
      "RemoteSigned : разрешить локальные скрипты, требовать подпись только для скачанных",
      "-Scope CurrentUser : применить только к текущему профилю"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser (Разрешить запуск локальных скриптов PowerShell (.ps1) для текущего пользователя без прав админа)",
    "flags_en": [
      "RemoteSigned : разрешить локальные скрипты, требовать подпись только для скачанных",
      "-Scope CurrentUser : применить только к текущему профилю"
    ]
  },
  {
    "id": 220,
    "cat": "PowerShell",
    "cmd": "Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, Size",
    "desc": "Проверить тип накопителей (SSD/HDD) и их техническое состояние здоровья (SMART)",
    "flags": [
      "MediaType : тип диска",
      "HealthStatus : состояние (Healthy / Warning / Unhealthy)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, Size (Проверить тип накопителей (SSD/HDD) и их техническое состояние здоровья (SMART))",
    "flags_en": [
      "MediaType : тип диска",
      "HealthStatus : состояние (Healthy / Warning / Unhealthy)"
    ]
  },
  {
    "id": 221,
    "cat": "PowerShell",
    "cmd": "Get-Volume | Select-Object DriveLetter, FileSystemLabel, FileSystem, @{N='FreeGB';E={[math]::Round($_.SizeRemaining/1GB,1)}}",
    "desc": "Показать все разделы дисков, файловую систему и свободное место в гигабайтах",
    "flags": [
      "SizeRemaining : оставшееся свободное место на томе"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Get-Volume | Select-Object DriveLetter, FileSystemLabel, FileSystem, @{N='FreeGB';E={[math]::Round($_.SizeRemaining/1GB,1)}} (Показать все разделы дисков, файловую систему и свободное место в гигабайтах)",
    "flags_en": [
      "SizeRemaining : оставшееся свободное место на томе"
    ]
  },
  {
    "id": 222,
    "cat": "PowerShell",
    "cmd": "Get-WinEvent -LogName System -MaxEvents 20 | Where-Object {$_.LevelDisplayName -eq 'Error'}",
    "desc": "Вывести последние критические ошибки из системного журнала событий Windows",
    "flags": [
      "-LogName System : системный журнал",
      "-MaxEvents : глубина просмотра событий"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Get-WinEvent -LogName System -MaxEvents 20 | Where-Object {$_.LevelDisplayName -eq 'Error'} (Вывести последние критические ошибки из системного журнала событий Windows)",
    "flags_en": [
      "-LogName System : системный журнал",
      "-MaxEvents : глубина просмотра событий"
    ]
  },
  {
    "id": 223,
    "cat": "PowerShell",
    "cmd": "Get-AppxPackage *{app_name}* | Remove-AppxPackage",
    "desc": "Удалить встроенное UWP-приложение Windows по части его названия",
    "flags": [
      "Get-AppxPackage : поиск установленного пакета",
      "Remove-AppxPackage : удаление для текущего пользователя"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: Get-AppxPackage *{app_name}* | Remove-AppxPackage (Удалить встроенное UWP-приложение Windows по части его названия)",
    "flags_en": [
      "Get-AppxPackage : поиск установленного пакета",
      "Remove-AppxPackage : удаление для текущего пользователя"
    ]
  },
  {
    "id": 224,
    "cat": "PowerShell",
    "cmd": "Get-Clipboard | Out-File -FilePath \"{file_path}\" -Encoding utf8",
    "desc": "Сохранить содержимое буфера обмена напрямую в текстовый файл в кодировке UTF-8",
    "flags": [
      "Get-Clipboard : чтение текста из буфера",
      "-Encoding utf8 : сохранение в UTF-8"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: Get-Clipboard | Out-File -FilePath \"{file_path}\" -Encoding utf8 (Сохранить содержимое буфера обмена напрямую в текстовый файл в кодировке UTF-8)",
    "flags_en": [
      "Get-Clipboard : чтение текста из буфера",
      "-Encoding utf8 : сохранение в UTF-8"
    ]
  },
  {
    "id": 225,
    "cat": "PowerShell",
    "cmd": "Measure-Command { {command} }",
    "desc": "Замерить точное время выполнения любой команды или скрипта до миллисекунд",
    "flags": [
      "Measure-Command : профилировщик времени выполнения блока кода"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: Measure-Command { {command} } (Замерить точное время выполнения любой команды или скрипта до миллисекунд)",
    "flags_en": [
      "Measure-Command : профилировщик времени выполнения блока кода"
    ]
  },
  {
    "id": 226,
    "cat": "PowerShell",
    "cmd": "Get-Process | Sort-Object CPU -Descending | Select-Object -First {count} Name, Id, CPU",
    "desc": "Показать топ процессов по нагрузке на процессор",
    "desc_en": "Show top processes consuming the most CPU time",
    "flags": [
      "Sort-Object CPU -Descending : сортировка по убыванию нагрузки CPU",
      "-First : количество верхних строк"
    ],
    "flags_en": [
      "Sort-Object CPU -Descending : sort by CPU usage descending",
      "-First : number of top rows"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 227,
    "cat": "PowerShell",
    "cmd": "Get-ChildItem -Path '{path}' -Recurse -File | Sort-Object Length -Descending | Select-Object -First 15 FullName, Length",
    "desc": "Найти 15 самых больших файлов в папке и подпапках по убыванию размера",
    "desc_en": "Find top 15 largest files recursively sorted by size descending",
    "flags": [
      "-Recurse : рекурсивный поиск по подпапкам",
      "-File : искать только файлы"
    ],
    "flags_en": [
      "-Recurse : search subdirectories recursively",
      "-File : include files only"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 228,
    "cat": "PowerShell",
    "cmd": "Get-FileHash -Path '{file_path}' -Algorithm SHA256",
    "desc": "Вычислить контрольную сумму SHA256 файла для проверки подлинности после скачивания",
    "desc_en": "Calculate SHA256 checksum of a file to verify integrity",
    "flags": [
      "-Algorithm SHA256 : криптографический алгоритм хеширования"
    ],
    "flags_en": [
      "-Algorithm SHA256 : cryptographic hash algorithm"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 229,
    "cat": "PowerShell",
    "cmd": "Compress-Archive -Path '{source}' -DestinationPath '{archive}.zip' -Force",
    "desc": "Упаковать файл или папку в ZIP-архив средствами PowerShell",
    "desc_en": "Compress a file or folder into a ZIP archive using PowerShell",
    "flags": [
      "-Force : перезаписать архив, если он уже существует"
    ],
    "flags_en": [
      "-Force : overwrite archive if it already exists"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 230,
    "cat": "PowerShell",
    "cmd": "Expand-Archive -Path '{archive}.zip' -DestinationPath '{dest}' -Force",
    "desc": "Распаковать ZIP-архив в указанную директорию",
    "desc_en": "Extract a ZIP archive into the specified destination folder",
    "flags": [
      "-DestinationPath : папка назначения",
      "-Force : перезаписать существующие файлы"
    ],
    "flags_en": [
      "-DestinationPath : target extraction directory",
      "-Force : overwrite existing files"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 231,
    "cat": "PowerShell",
    "cmd": "Get-NetFirewallRule -Direction Inbound -Enabled True | Select-Object DisplayName, Action",
    "desc": "Вывести все активные входящие правила брандмауэра Windows",
    "desc_en": "List all enabled inbound Windows Firewall rules",
    "flags": [
      "-Direction Inbound : только входящий трафик",
      "-Enabled True : только включённые правила"
    ],
    "flags_en": [
      "-Direction Inbound : inbound traffic only",
      "-Enabled True : enabled rules only"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 232,
    "cat": "PowerShell",
    "cmd": "New-NetFirewallRule -DisplayName '{name}' -Direction Inbound -LocalPort {port} -Protocol TCP -Action Allow",
    "desc": "Открыть входящий TCP-порт в брандмауэре Windows (нужны права администратора)",
    "desc_en": "Allow an inbound TCP port in Windows Firewall (requires Admin)",
    "flags": [
      "-LocalPort : номер открываемого порта",
      "-Action Allow : разрешить соединение"
    ],
    "flags_en": [
      "-LocalPort : port number to open",
      "-Action Allow : permit connection"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 233,
    "cat": "PowerShell",
    "cmd": "Get-CimInstance Win32_OperatingSystem | Select-Object CSName, LastBootUpTime, OSArchitecture",
    "desc": "Узнать точное время последней загрузки Windows и архитектуру системы",
    "desc_en": "Get exact last boot timestamp and OS architecture",
    "flags": [
      "LastBootUpTime : дата и время последнего запуска ОС"
    ],
    "flags_en": [
      "LastBootUpTime : timestamp of last system boot"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 234,
    "cat": "PowerShell",
    "cmd": "Test-Path '{path}'",
    "desc": "Проверить существование файла или папки (возвращает True или False)",
    "desc_en": "Check whether a file or directory exists (returns True or False)",
    "flags": [
      "Test-Path : быстрая проверка наличия пути в скриптах"
    ],
    "flags_en": [
      "Test-Path : quick path existence check"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 235,
    "cat": "PowerShell",
    "cmd": "Select-String -Path '{path}\\*.log' -Pattern '{keyword}'",
    "desc": "Найти заданное слово или ошибку во всех лог-файлах внутри папки",
    "desc_en": "Search for a keyword or error pattern across all log files in a folder",
    "flags": [
      "-Pattern : искомый текст или регулярное выражение"
    ],
    "flags_en": [
      "-Pattern : search string or regex pattern"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 236,
    "cat": "PowerShell",
    "cmd": "Get-Service | Where-Object {$_.Status -eq 'Running'} | Sort-Object DisplayName",
    "desc": "Показать список всех работающих в данный момент служб Windows",
    "desc_en": "List all currently running Windows services",
    "flags": [
      "Where-Object : фильтрация по статусу Running"
    ],
    "flags_en": [
      "Where-Object : filter by Running status"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 237,
    "cat": "PowerShell",
    "cmd": "Restart-Service -Name '{service_name}' -Force",
    "desc": "Перезапустить системную службу Windows по её имени",
    "desc_en": "Restart a Windows system service by name",
    "flags": [
      "-Force : принудительно перезапустить вместе с зависимыми службами"
    ],
    "flags_en": [
      "-Force : force restart including dependent services"
    ],
    "danger": true,
    "fav": false
  },
  {
    "id": 238,
    "cat": "PowerShell",
    "cmd": "[System.Guid]::NewGuid().ToString()",
    "desc": "Сгенерировать новый уникальный идентификатор UUID / GUID",
    "desc_en": "Generate a new globally unique identifier (UUID / GUID)",
    "flags": [
      "NewGuid() : создание случайного 128-битного UUID v4"
    ],
    "flags_en": [
      "NewGuid() : create random 128-bit UUID v4"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 239,
    "cat": "PowerShell",
    "cmd": "Get-WinEvent -FilterHashtable @{LogName='System'; Level=2} -MaxEvents {count}",
    "desc": "Получить последние критические ошибки (Level 2) из системного журнала Windows",
    "desc_en": "Fetch latest critical/error events (Level 2) from Windows System log",
    "flags": [
      "Level=2 : только события уровня Ошибка",
      "-MaxEvents : лимит записей"
    ],
    "flags_en": [
      "Level=2 : Error level events only",
      "-MaxEvents : maximum entries to return"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 240,
    "cat": "PowerShell",
    "cmd": "Get-Command {keyword} | Select-Object Name, Source",
    "desc": "Найти все доступные командлеты PowerShell по части названия",
    "desc_en": "Discover available PowerShell cmdlets matching a keyword",
    "flags": [
      "keyword : поиск по маске среди всех модулей"
    ],
    "flags_en": [
      "keyword : wildcard search across installed modules"
    ],
    "danger": false,
    "fav": false
  }
);
