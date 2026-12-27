window.EXTERNAL_COMMANDS.push(
  {
    "id": 401,
    "cat": "Сети и SSH",
    "cmd": "ssh {user}@{host} -p {port}",
    "desc": "Подключиться к удалённому серверу по протоколу SSH на нестандартный порт",
    "flags": [
      "-p : порт SSH-сервера (по умолчанию 22)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: ssh {user}@{host} -p {port} (Подключиться к удалённому серверу по протоколу SSH на нестандартный порт)",
    "flags_en": [
      "-p : port SSH-сервера (by default 22)"
    ]
  },
  {
    "id": 402,
    "cat": "Сети и SSH",
    "cmd": "ssh -i \"{key_path}\" {user}@{host}",
    "desc": "Подключиться по SSH с использованием приватного файла ключа (без ввода пароля)",
    "flags": [
      "-i : путь к приватному ключу (например, ~/.ssh/id_ed25519)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: ssh -i \"{key_path}\" {user}@{host} (Подключиться по SSH с использованием приватного файла ключа (без ввода пароля))",
    "flags_en": [
      "-i : path to private key (например, ~/.ssh/id_ed25519)"
    ]
  },
  {
    "id": 403,
    "cat": "Сети и SSH",
    "cmd": "ssh-keygen -t ed25519 -C \"{comment}\"",
    "desc": "Сгенерировать современную, быструю и криптостойкую пару SSH-ключей (Ed25519)",
    "flags": [
      "-t ed25519 : тип алгоритма шифрования",
      "-C : метка или email для опознания ключа"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: ssh-keygen -t ed25519 -C \"{comment}\" (Сгенерировать современную, быструю и криптостойкую пару SSH-ключей (Ed25519))",
    "flags_en": [
      "-t ed25519 : тип алгоритма шифрования",
      "-C : метка или email для опознания ключа"
    ]
  },
  {
    "id": 404,
    "cat": "Сети и SSH",
    "cmd": "ssh-copy-id -i \"{pub_key}.pub\" {user}@{host}",
    "desc": "Скопировать свой публичный SSH-ключ на удалённый сервер для входа без пароля",
    "flags": [
      "-i : путь к публичному ключу (.pub)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: ssh-copy-id -i \"{pub_key}.pub\" {user}@{host} (Скопировать свой публичный SSH-ключ на удалённый сервер для входа без пароля)",
    "flags_en": [
      "-i : path to public key (.pub)"
    ]
  },
  {
    "id": 405,
    "cat": "Сети и SSH",
    "cmd": "ssh -L {local_port}:127.0.0.1:{remote_port} {user}@{host} -N",
    "desc": "Пробросить локальный порт на закрытый порт удалённого сервера через зашифрованный SSH-туннель",
    "flags": [
      "-L : локальный проброс порта",
      "-N : не запускать удалённую консоль (только туннель)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: ssh -L {local_port}:127.0.0.1:{remote_port} {user}@{host} -N (Пробросить локальный порт на закрытый порт удалённого сервера через зашифрованный SSH-туннель)",
    "flags_en": [
      "-L : локальный проброс port",
      "-N : не запускать удалённую консоль (только туннель)"
    ]
  },
  {
    "id": 406,
    "cat": "Сети и SSH",
    "cmd": "ssh -D {socks_port} -q -C -N {user}@{host}",
    "desc": "Поднять локальный SOCKS5-прокси через SSH-сервер для шифрования трафика браузера",
    "flags": [
      "-D : порт локального SOCKS5-прокси",
      "-C : сжатие трафика",
      "-N : без открытия оболочки"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: ssh -D {socks_port} -q -C -N {user}@{host} (Поднять локальный SOCKS5-прокси через SSH-сервер для шифрования трафика браузера)",
    "flags_en": [
      "-D : port локального SOCKS5-прокси",
      "-C : сжатие трафика",
      "-N : без открытия оболочки"
    ]
  },
  {
    "id": 407,
    "cat": "Сети и SSH",
    "cmd": "scp -P {port} \"{local_file}\" {user}@{host}:\"{remote_dir}\"",
    "desc": "Скопировать файл с компьютера на удалённый сервер по SSH",
    "flags": [
      "-P : порт SSH (заглавная P!)",
      "-r : добавить для копирования целой папки"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: scp -P {port} \"{local_file}\" {user}@{host}:\"{remote_dir}\" (Скопировать файл с компьютера на удалённый сервер по SSH)",
    "flags_en": [
      "-P : port SSH (заглавная P!)",
      "-r : добавить для копирования целой папки"
    ]
  },
  {
    "id": 408,
    "cat": "Сети и SSH",
    "cmd": "scp -P {port} {user}@{host}:\"{remote_file}\" \"{local_dir}\"",
    "desc": "Скачать файл с удалённого сервера на свой компьютер по SSH",
    "flags": [
      "-P : порт SSH",
      "-r : добавить для скачивания папки целиком"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: scp -P {port} {user}@{host}:\"{remote_file}\" \"{local_dir}\" (Скачать файл с удалённого сервера на свой компьютер по SSH)",
    "flags_en": [
      "-P : port SSH",
      "-r : добавить для скачивания папки целиком"
    ]
  },
  {
    "id": 409,
    "cat": "Сети и SSH",
    "cmd": "rsync -avz --progress -e \"ssh -p {port}\" \"{source_dir}/\" {user}@{host}:\"{dest_dir}\"",
    "desc": "Синхронизировать папки по SSH: передаёт только изменённые фрагменты файлов с докачкой",
    "flags": [
      "-a : режим архива (сохраняет права и даты)",
      "-v : подробный вывод",
      "-z : сжатие при передаче",
      "--progress : прогресс-бар"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: rsync -avz --progress -e \"ssh -p {port}\" \"{source_dir}/\" {user}@{host}:\"{dest_dir}\" (Синхронизировать папки по SSH: передаёт только изменённые фрагменты файлов с докачкой)",
    "flags_en": [
      "-a : режим архива (сохраняет права и даты)",
      "-v : подробный вывод",
      "-z : сжатие при передаче",
      "--progress : прогресс-бар"
    ]
  },
  {
    "id": 410,
    "cat": "Сети и SSH",
    "cmd": "curl -I \"{url}\"",
    "desc": "Получить только HTTP-заголовки ответа сервера (код 200/301/404, тип сервера, кэш)",
    "flags": [
      "-I : отправить HEAD-запрос без скачивания тела страницы"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: curl -I \"{url}\" (Получить только HTTP-заголовки ответа сервера (код 200/301/404, тип сервера, кэш))",
    "flags_en": [
      "-I : отправить HEAD-запрос без скачивания тела страницы"
    ]
  },
  {
    "id": 411,
    "cat": "Сети и SSH",
    "cmd": "curl -L -o \"{filename}\" \"{url}\"",
    "desc": "Скачать файл по ссылке с автоматическим переходом по редиректам (301/302)",
    "flags": [
      "-L : следовать за перенаправлениями",
      "-o : сохранить под указанным именем файла"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: curl -L -o \"{filename}\" \"{url}\" (Скачать файл по ссылке с автоматическим переходом по редиректам (301/302))",
    "flags_en": [
      "-L : следовать за перенаправлениями",
      "-o : сохранить под указанным именем файла"
    ]
  },
  {
    "id": 412,
    "cat": "Сети и SSH",
    "cmd": "curl -X POST \"{url}\" -H \"Content-Type: application/json\" -d '{json_data}'",
    "desc": "Отправить POST-запрос с JSON-данными для тестирования API или вебхуков",
    "flags": [
      "-X POST : HTTP-метод запроса",
      "-H : заголовок запроса",
      "-d : тело запроса (данные)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: curl -X POST \"{url}\" -H \"Content-Type: application/json\" -d '{json_data}' (Отправить POST-запрос с JSON-данными для тестирования API или вебхуков)",
    "flags_en": [
      "-X POST : HTTP-метод запроса",
      "-H : заголовок запроса",
      "-d : тело запроса (данные)"
    ]
  },
  {
    "id": 413,
    "cat": "Сети и SSH",
    "cmd": "curl -s ifconfig.me",
    "desc": "Узнать свой внешний публичный IP-адрес в одну строку без лишнего вывода",
    "flags": [
      "-s : тихий режим без полосы прогресса"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: curl -s ifconfig.me (Узнать свой внешний публичный IP-адрес в одну строку без лишнего вывода)",
    "flags_en": [
      "-s : тихий режим без полосы прогресса"
    ]
  },
  {
    "id": 414,
    "cat": "Сети и SSH",
    "cmd": "wget -c \"{url}\"",
    "desc": "Скачать файл по прямой ссылке с возможностью докачки при обрыве соединения",
    "flags": [
      "-c : продолжить прерванную загрузку файла"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: wget -c \"{url}\" (Скачать файл по прямой ссылке с возможностью докачки при обрыве соединения)",
    "flags_en": [
      "-c : продолжить прерванную загрузку файла"
    ]
  },
  {
    "id": 415,
    "cat": "Сети и SSH",
    "cmd": "nmap -sn {subnet}/24",
    "desc": "Быстро просканировать локальную подсеть и найти все активные устройства (IP и MAC)",
    "flags": [
      "-sn : только пинг-сканирование без проверки портов (быстро находит все хосты)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: nmap -sn {subnet}/24 (Быстро просканировать локальную подсеть и найти все активные устройства (IP и MAC))",
    "flags_en": [
      "-sn : только пинг-сканирование без проверки portов (быстро находит все хосты)"
    ]
  },
  {
    "id": 416,
    "cat": "Сети и SSH",
    "cmd": "nmap -sV -p {ports} {host}",
    "desc": "Проверить открытые порты на узле и определить версии запущенных на них служб",
    "flags": [
      "-sV : определить версии сервисов",
      "-p : список или диапазон портов (например, 22,80,443 или 1-1000)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: nmap -sV -p {ports} {host} (Проверить открытые порты на узле и определить версии запущенных на них служб)",
    "flags_en": [
      "-sV : определить версии сервисов",
      "-p : list или диапазон portов (например, 22,80,443 или 1-1000)"
    ]
  },
  {
    "id": 417,
    "cat": "Сети и SSH",
    "cmd": "ss -tulnp",
    "desc": "Показать все открытые сетевые порты и процессы, которые их слушают в Linux (современная замена netstat)",
    "flags": [
      "-t : TCP-порты",
      "-u : UDP-порты",
      "-l : только слушающие (LISTEN)",
      "-n : числовые порты",
      "-p : показать имя и PID процесса"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: ss -tulnp (Показать все открытые сетевые порты и процессы, которые их слушают в Linux (современная замена netstat))",
    "flags_en": [
      "-t : TCP-portы",
      "-u : UDP-portы",
      "-l : только слушающие (LISTEN)",
      "-n : числовые portы",
      "-p : показать имя и PID process"
    ]
  },
  {
    "id": 418,
    "cat": "Сети и SSH",
    "cmd": "mtr -rw {host}",
    "desc": "Запустить объединённую диагностику ping + traceroute и вывести отчёт о потерях на каждом узле",
    "flags": [
      "-r : режим отчёта (10 пакетов)",
      "-w : широкий вывод с полными именами узлов"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: mtr -rw {host} (Запустить объединённую диагностику ping + traceroute и вывести отчёт о потерях на каждом узле)",
    "flags_en": [
      "-r : режим отчёта (10 packages)",
      "-w : широкий вывод с полными именами узлов"
    ]
  },
  {
    "id": 419,
    "cat": "Сети и SSH",
    "cmd": "dig +short {domain} {record_type}",
    "desc": "Быстро получить чистый ответ от DNS-сервера (A, MX, TXT, NS) без служебной информации",
    "flags": [
      "+short : вывести только итоговое значение DNS-записи"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: dig +short {domain} {record_type} (Быстро получить чистый ответ от DNS-сервера (A, MX, TXT, NS) без служебной информации)",
    "flags_en": [
      "+short : вывести только итоговое значение DNS-записи"
    ]
  },
  {
    "id": 420,
    "cat": "Сети и SSH",
    "cmd": "whois {domain}",
    "desc": "Проверить регистратора домена, дату создания, срок окончания регистрации и NS-серверы",
    "flags": [
      "domain : доменное имя или IP-адрес"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: whois {domain} (Проверить регистратора домена, дату создания, срок окончания регистрации и NS-серверы)",
    "flags_en": [
      "domain : доменное имя или IP-адрес"
    ]
  },
  {
    "id": 421,
    "cat": "Сети и SSH",
    "cmd": "sudo tcpdump -i {interface} port {port} -n",
    "desc": "Перехватить и показать сетевые пакеты на указанном интерфейсе и порту в реальном времени",
    "flags": [
      "-i : сетевой интерфейс (например, eth0 или any)",
      "-n : не преобразовывать IP в имена"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: sudo tcpdump -i {interface} port {port} -n (Перехватить и показать сетевые пакеты на указанном интерфейсе и порту в реальном времени)",
    "flags_en": [
      "-i : сетевой интерфейс (например, eth0 или any)",
      "-n : не преобразовывать IP в имена"
    ]
  },
  {
    "id": 422,
    "cat": "Сети и SSH",
    "cmd": "sudo ufw allow {port}/tcp",
    "desc": "Открыть входящий TCP-порт во встроенном фаерволе UFW (Ubuntu / Debian)",
    "flags": [
      "allow : разрешить трафик",
      "/tcp : протокол (или /udp)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: sudo ufw allow {port}/tcp (Открыть входящий TCP-порт во встроенном фаерволе UFW (Ubuntu / Debian))",
    "flags_en": [
      "allow : разрешить трафик",
      "/tcp : протокол (или /udp)"
    ]
  },
  {
    "id": 423,
    "cat": "Сети и SSH",
    "cmd": "sudo ufw status numbered",
    "desc": "Показать статус фаервола UFW и пронумерованный список всех активных правил",
    "flags": [
      "numbered : вывести номера правил для удобного удаления (ufw delete номер)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: sudo ufw status numbered (Показать статус фаервола UFW и пронумерованный список всех активных правил)",
    "flags_en": [
      "numbered : вывести номера правил для удобного удаления (ufw delete номер)"
    ]
  },
  {
    "id": 424,
    "cat": "Сети и SSH",
    "cmd": "openssl s_client -connect {host}:443 -servername {host} </dev/null 2>/dev/null | openssl x509 -noout -dates",
    "desc": "Проверить дату начала и окончания действия SSL/TLS-сертификата сайта прямо из консоли",
    "flags": [
      "-dates : вывести даты выдачи и истечения сертификата"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: openssl s_client -connect {host}:443 -servername {host} </dev/null 2>/dev/null | openssl x509 -noout -dates (Проверить дату начала и окончания действия SSL/TLS-сертификата сайта прямо из консоли)",
    "flags_en": [
      "-dates : вывести даты выдачи и истечения сертификата"
    ]
  },
  {
    "id": 425,
    "cat": "Сети и SSH",
    "cmd": "ip -br -c a",
    "desc": "Компактно и с цветовой подсветкой показать все сетевые интерфейсы Linux и их IP-адреса",
    "flags": [
      "-br : краткий табличный формат (brief)",
      "-c : цветной вывод"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: ip -br -c a (Компактно и с цветовой подсветкой показать все сетевые интерфейсы Linux и их IP-адреса)",
    "flags_en": [
      "-br : краткий табличный формат (brief)",
      "-c : цветной вывод"
    ]
  },
  {
    "id": 426,
    "cat": "Сети и SSH",
    "cmd": "ss -tulnp",
    "desc": "Показать все открытые TCP/UDP порты и процессы, которые их слушают в Linux",
    "desc_en": "List all listening TCP/UDP sockets and owning processes on Linux",
    "flags": [
      "-t : TCP",
      "-u : UDP",
      "-l : только слушающие порты",
      "-n : числа без DNS",
      "-p : показать процесс"
    ],
    "flags_en": [
      "-t : TCP",
      "-u : UDP",
      "-l : listening sockets",
      "-n : numeric ports",
      "-p : show process"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 427,
    "cat": "Сети и SSH",
    "cmd": "curl -I -s '{url}' | head -n 15",
    "desc": "Получить только HTTP-заголовки ответа сервера (код 200/301/404, сервер, кэш)",
    "desc_en": "Fetch only HTTP response headers from a URL (status code, server, cache)",
    "flags": [
      "-I : запрос только заголовков (HEAD)",
      "-s : тихий режим без прогресса"
    ],
    "flags_en": [
      "-I : fetch headers only (HEAD)",
      "-s : silent mode"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 428,
    "cat": "Сети и SSH",
    "cmd": "curl -s ifconfig.me",
    "desc": "Узнать свой внешний белый IP-адрес прямо из терминала",
    "desc_en": "Check your public external IPv4/IPv6 address from the terminal",
    "flags": [
      "-s : скрыть индикатор загрузки"
    ],
    "flags_en": [
      "-s : hide progress meter"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 429,
    "cat": "Сети и SSH",
    "cmd": "dig +short {domain} {record_type}",
    "desc": "Быстрый DNS-запрос нужной записи домена (A, AAAA, MX, TXT, NS) без лишнего текста",
    "desc_en": "Query concise DNS records (A, AAAA, MX, TXT, NS) for a domain",
    "flags": [
      "+short : вывести только результирующее значение"
    ],
    "flags_en": [
      "+short : print concise answer only"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 430,
    "cat": "Сети и SSH",
    "cmd": "mtr -rwc {count} {host}",
    "desc": "Объединённый тест ping + traceroute с подсчётом потерь пакетов на каждом узле маршрута",
    "desc_en": "Combined ping and traceroute report showing packet loss at every hop",
    "flags": [
      "-r : режим отчёта",
      "-w : широкие имена хостов",
      "-c : число пакетов"
    ],
    "flags_en": [
      "-r : report mode",
      "-w : wide hostnames",
      "-c : packet count"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 431,
    "cat": "Сети и SSH",
    "cmd": "scp -P {port} '{local_file}' {user}@{host}:'{remote_dir}'",
    "desc": "Безопасно скопировать файл на удалённый сервер по SSH",
    "desc_en": "Securely copy a local file to a remote server over SSH",
    "flags": [
      "-P : нестандартный порт SSH (заглавная P)"
    ],
    "flags_en": [
      "-P : custom SSH port (uppercase P)"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 432,
    "cat": "Сети и SSH",
    "cmd": "rsync -avz -e 'ssh -p {port}' '{local_dir}/' {user}@{host}:'{remote_dir}/'",
    "desc": "Синхронизировать папку с удалённым сервером по SSH со сжатием трафика",
    "desc_en": "Sync a directory with a remote server over SSH with compression",
    "flags": [
      "-z : сжимать данные при передаче",
      "-e : указать команду SSH с портом"
    ],
    "flags_en": [
      "-z : compress data during transfer",
      "-e : specify SSH command with port"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 433,
    "cat": "Сети и SSH",
    "cmd": "nmap -sV -p {ports} {host}",
    "desc": "Просканировать указанные порты хоста и определить версии работающих на них служб",
    "desc_en": "Scan specific ports on a target host and detect service versions",
    "flags": [
      "-sV : определение версий служб",
      "-p : список или диапазон портов (например, 22,80,443)"
    ],
    "flags_en": [
      "-sV : probe open ports for service versions",
      "-p : port list or range (e.g. 22,80,443)"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 434,
    "cat": "Сети и SSH",
    "cmd": "ip -br -c addr",
    "desc": "Компактно и с подсветкой показать все сетевые интерфейсы Linux и их IP-адреса",
    "desc_en": "Display Linux network interfaces and IP addresses in a compact colored table",
    "flags": [
      "-br : краткий табличный вид (brief)",
      "-c : цветной вывод"
    ],
    "flags_en": [
      "-br : brief tabular output",
      "-c : colorized output"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 435,
    "cat": "Сети и SSH",
    "cmd": "ip route show",
    "desc": "Показать таблицу маршрутизации и IP-адрес шлюза по умолчанию (роутера)",
    "desc_en": "Display kernel IP routing table and default gateway address",
    "flags": [
      "default via : строка со шлюзом выхода в интернет"
    ],
    "flags_en": [
      "default via : line showing default internet gateway"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 436,
    "cat": "Сети и SSH",
    "cmd": "tcpdump -i {iface} port {port} -n",
    "desc": "Перехватить сетевые пакеты на заданном интерфейсе и порту для отладки трафика",
    "desc_en": "Capture live network packets on a specific interface and port",
    "flags": [
      "-i : имя интерфейса (например, eth0 или any)",
      "-n : не резолвить имена хостов"
    ],
    "flags_en": [
      "-i : network interface (e.g. eth0 or any)",
      "-n : do not resolve hostnames"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 437,
    "cat": "Сети и SSH",
    "cmd": "wget -c '{url}'",
    "desc": "Скачать большой файл по ссылке с возможностью докачки при разрыве соединения",
    "desc_en": "Download a large file with automatic resume support on connection drop",
    "flags": [
      "-c : продолжить недокачанный файл (continue)"
    ],
    "flags_en": [
      "-c : resume partially downloaded file"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 438,
    "cat": "Сети и SSH",
    "cmd": "nmcli device wifi list",
    "desc": "Просканировать доступные Wi-Fi сети, каналы и уровень сигнала из терминала Linux",
    "desc_en": "Scan nearby Wi-Fi networks, channels, and signal strength from Linux CLI",
    "flags": [
      "nmcli : консольный клиент NetworkManager"
    ],
    "flags_en": [
      "nmcli : NetworkManager command-line tool"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 439,
    "cat": "Сети и SSH",
    "cmd": "openssl s_client -connect {domain}:443 -servername {domain} </dev/null 2>/dev/null | openssl x509 -noout -dates",
    "desc": "Проверить срок действия SSL/TLS-сертификата любого HTTPS-сайта",
    "desc_en": "Check SSL/TLS certificate expiration dates for any HTTPS domain",
    "flags": [
      "-dates : вывести даты начала и окончания действия сертификата"
    ],
    "flags_en": [
      "-dates : print certificate validity start and expiry dates"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 440,
    "cat": "Сети и SSH",
    "cmd": "ssh -D {socks_port} -C -N {user}@{host}",
    "desc": "Поднять локальный зашифрованный SOCKS5-прокси через удалённый SSH-сервер",
    "desc_en": "Create a local encrypted SOCKS5 proxy tunnel via a remote SSH server",
    "flags": [
      "-D : динамический SOCKS-порт",
      "-C : сжатие трафика",
      "-N : без запуска удалённой оболочки"
    ],
    "flags_en": [
      "-D : dynamic SOCKS port",
      "-C : compress traffic",
      "-N : do not execute remote command"
    ],
    "danger": false,
    "fav": true
  }
);
