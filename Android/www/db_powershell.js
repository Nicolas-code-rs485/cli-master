window.EXTERNAL_COMMANDS.push(
  {
    id: 201,
    cat: "PowerShell",
    cmd: "Test-NetConnection -ComputerName {host} -Port {port}",
    desc: "Проверить доступность узла и открытость конкретного TCP-порта (замена telnet)",
    flags: ["-ComputerName : IP-адрес или домен", "-Port : номер TCP-порта для проверки"],
    danger: false,
    fav: true
  },
  {
    id: 202,
    cat: "PowerShell",
    cmd: "Get-NetIPAddress -AddressFamily IPv4 | Select-Object InterfaceAlias, IPAddress",
    desc: "Вывести компактный список всех локальных IPv4-адресов и имён сетевых адаптеров",
    flags: ["-AddressFamily IPv4 : показать только IPv4", "Select-Object : оставить только нужные колонки"],
    danger: false,
    fav: false
  },
  {
    id: 203,
    cat: "PowerShell",
    cmd: "Get-NetTCPConnection -LocalPort {port} | Select-Object LocalAddress, State, OwningProcess",
    desc: "Узнать состояние локального порта и PID процесса, который его слушает",
    flags: ["-LocalPort : фильтр по номеру порта", "OwningProcess : ID процесса-владельца"],
    danger: false,
    fav: true
  },
  {
    id: 204,
    cat: "PowerShell",
    cmd: "Resolve-DnsName -Name {domain} -Type {record_type}",
    desc: "Выполнить DNS-запрос для домена (A, AAAA, MX, TXT, CNAME) — современный аналог nslookup",
    flags: ["-Name : доменное имя", "-Type : тип DNS-записи (A, MX, TXT, NS)"],
    danger: false,
    fav: false
  },
  {
    id: 205,
    cat: "PowerShell",
    cmd: "Invoke-WebRequest -Uri \"{url}\" -OutFile \"{output_path}\"",
    desc: "Скачать файл по прямой ссылке через консоль без браузера",
    flags: ["-Uri : прямая ссылка на файл", "-OutFile : путь и имя сохраняемого файла"],
    danger: false,
    fav: true
  },
  {
    id: 206,
    cat: "PowerShell",
    cmd: "(Invoke-WebRequest -Uri \"https://ipify.org\").Content",
    desc: "Быстро узнать свой внешний белый IP-адрес прямо в терминале",
    flags: ["api.ipify.org : сервис возврата внешнего IP чистым текстом"],
    danger: false,
    fav: true
  },
  {
    id: 207,
    cat: "PowerShell",
    cmd: "Get-ChildItem -Path \"{dir}\" -Recurse -Filter \"*{pattern}*\"",
    desc: "Рекурсивный поиск файлов по маске имени во всех вложенных папках",
    flags: ["-Recurse : искать во всех подкаталогах", "-Filter : шаблон имени файла"],
    danger: false,
    fav: true
  },
  {
    id: 208,
    cat: "PowerShell",
    cmd: "Get-ChildItem -Path \"{dir}\" -Recurse -File | Sort-Object Length -Descending | Select-Object -First 15 FullName, @{N='MB';E={[math]::Round($_.Length/1MB,2)}}",
    desc: "Найти 15 самых тяжёлых файлов в указанной папке и вывести их размер в мегабайтах",
    flags: ["-File : учитывать только файлы", "-Descending : сортировка от большего к меньшему"],
    danger: false,
    fav: true
  },
  {
    id: 209,
    cat: "PowerShell",
    cmd: "Get-FileHash -Path \"{file_path}\" -Algorithm {algo}",
    desc: "Вычислить контрольную сумму файла (SHA256, SHA1, MD5) для проверки целостности",
    flags: ["-Algorithm : алгоритм хеширования (SHA256, SHA1, MD5)"],
    danger: false,
    fav: true
  },
  {
    id: 210,
    cat: "PowerShell",
    cmd: "Select-String -Path \"{dir}\\*.{ext}\" -Pattern \"{search_text}\"",
    desc: "Найти заданный текст внутри всех файлов с нужным расширением (аналог grep)",
    flags: ["-Path : путь и маска файлов", "-Pattern : искомая строка или регулярное выражение"],
    danger: false,
    fav: false
  },
  {
    id: 211,
    cat: "PowerShell",
    cmd: "Get-Content -Path \"{log_file}\" -Tail {lines} -Wait",
    desc: "Следить за обновлением лог-файла в реальном времени (аналог tail -f в Linux)",
    flags: ["-Tail : показать последние N строк", "-Wait : не закрывать файл и выводить новые строки по мере появления"],
    danger: false,
    fav: true
  },
  {
    id: 212,
    cat: "PowerShell",
    cmd: "Compress-Archive -Path \"{source_path}\" -DestinationPath \"{archive}.zip\" -Force",
    desc: "Упаковать файл или папку в ZIP-архив встроенными средствами PowerShell",
    flags: ["-Path : исходный файл или папка", "-DestinationPath : путь к архиву", "-Force : перезаписать при совпадении"],
    danger: false,
    fav: false
  },
  {
    id: 213,
    cat: "PowerShell",
    cmd: "Expand-Archive -Path \"{archive}.zip\" -DestinationPath \"{dest_dir}\" -Force",
    desc: "Распаковать ZIP-архив в указанную директорию",
    flags: ["-Path : путь к ZIP-архиву", "-DestinationPath : папка назначения", "-Force : перезаписать существующие файлы"],
    danger: false,
    fav: false
  },
  {
    id: 214,
    cat: "PowerShell",
    cmd: "Get-Process | Sort-Object WorkingSet -Descending | Select-Object -First 15 Name, Id, @{N='RAM_MB';E={[math]::Round($_.WorkingSet/1MB,1)}}",
    desc: "Показать топ-15 процессов, потребляющих больше всего оперативной памяти",
    flags: ["WorkingSet : объём используемой ОЗУ", "Select-Object -First 15 : вывести первые 15 строк"],
    danger: false,
    fav: false
  },
  {
    id: 215,
    cat: "PowerShell",
    cmd: "Stop-Process -Name \"{process_name}\" -Force",
    desc: "Принудительно завершить все процессы с указанным именем (без расширения .exe)",
    flags: ["-Name : имя процесса без .exe", "-Force : завершить без подтверждения"],
    danger: true,
    fav: false
  },
  {
    id: 216,
    cat: "PowerShell",
    cmd: "Get-Service | Where-Object {$_.Status -eq 'Running'}",
    desc: "Вывести список всех запущенных в данный момент системных служб Windows",
    flags: ["Where-Object : фильтрация по статусу Running"],
    danger: false,
    fav: false
  },
  {
    id: 217,
    cat: "PowerShell",
    cmd: "Restart-Service -Name \"{service_name}\" -Force",
    desc: "Перезапустить системную службу Windows (например, Spooler для сброса очереди печати)",
    flags: ["-Name : системное имя службы", "-Force : перезапустить вместе с зависимыми службами"],
    danger: false,
    fav: false
  },
  {
    id: 218,
    cat: "PowerShell",
    cmd: "Set-Service -Name \"{service_name}\" -StartupType Disabled",
    desc: "Отключить автозапуск ненужной службы Windows (нужны права администратора)",
    flags: ["-StartupType Disabled : полностью запретить запуск службы"],
    danger: true,
    fav: false
  },
  {
    id: 219,
    cat: "PowerShell",
    cmd: "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser",
    desc: "Разрешить запуск локальных скриптов PowerShell (.ps1) для текущего пользователя без прав админа",
    flags: ["RemoteSigned : разрешить локальные скрипты, требовать подпись только для скачанных", "-Scope CurrentUser : применить только к текущему профилю"],
    danger: false,
    fav: true
  },
  {
    id: 220,
    cat: "PowerShell",
    cmd: "Get-PhysicalDisk | Select-Object FriendlyName, MediaType, HealthStatus, Size",
    desc: "Проверить тип накопителей (SSD/HDD) и их техническое состояние здоровья (SMART)",
    flags: ["MediaType : тип диска", "HealthStatus : состояние (Healthy / Warning / Unhealthy)"],
    danger: false,
    fav: false
  },
  {
    id: 221,
    cat: "PowerShell",
    cmd: "Get-Volume | Select-Object DriveLetter, FileSystemLabel, FileSystem, @{N='FreeGB';E={[math]::Round($_.SizeRemaining/1GB,1)}}",
    desc: "Показать все разделы дисков, файловую систему и свободное место в гигабайтах",
    flags: ["SizeRemaining : оставшееся свободное место на томе"],
    danger: false,
    fav: false
  },
  {
    id: 222,
    cat: "PowerShell",
    cmd: "Get-WinEvent -LogName System -MaxEvents 20 | Where-Object {$_.LevelDisplayName -eq 'Error'}",
    desc: "Вывести последние критические ошибки из системного журнала событий Windows",
    flags: ["-LogName System : системный журнал", "-MaxEvents : глубина просмотра событий"],
    danger: false,
    fav: false
  },
  {
    id: 223,
    cat: "PowerShell",
    cmd: "Get-AppxPackage *{app_name}* | Remove-AppxPackage",
    desc: "Удалить встроенное UWP-приложение Windows по части его названия",
    flags: ["Get-AppxPackage : поиск установленного пакета", "Remove-AppxPackage : удаление для текущего пользователя"],
    danger: true,
    fav: false
  },
  {
    id: 224,
    cat: "PowerShell",
    cmd: "Get-Clipboard | Out-File -FilePath \"{file_path}\" -Encoding utf8",
    desc: "Сохранить содержимое буфера обмена напрямую в текстовый файл в кодировке UTF-8",
    flags: ["Get-Clipboard : чтение текста из буфера", "-Encoding utf8 : сохранение в UTF-8"],
    danger: false,
    fav: true
  },
  {
    id: 225,
    cat: "PowerShell",
    cmd: "Measure-Command { {command} }",
    desc: "Замерить точное время выполнения любой команды или скрипта до миллисекунд",
    flags: ["Measure-Command : профилировщик времени выполнения блока кода"],
    danger: false,
    fav: false
  }
);


