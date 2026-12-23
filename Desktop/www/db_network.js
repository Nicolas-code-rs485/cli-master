window.EXTERNAL_COMMANDS.push(
  {
    id: 401,
    cat: "Сети и SSH",
    cmd: "ssh {user}@{host} -p {port}",
    desc: "Подключиться к удалённому серверу по протоколу SSH на нестандартный порт",
    flags: ["-p : порт SSH-сервера (по умолчанию 22)"],
    danger: false,
    fav: true
  },
  {
    id: 402,
    cat: "Сети и SSH",
    cmd: "ssh -i \"{key_path}\" {user}@{host}",
    desc: "Подключиться по SSH с использованием приватного файла ключа (без ввода пароля)",
    flags: ["-i : путь к приватному ключу (например, ~/.ssh/id_ed25519)"],
    danger: false,
    fav: true
  },
  {
    id: 403,
    cat: "Сети и SSH",
    cmd: "ssh-keygen -t ed25519 -C \"{comment}\"",
    desc: "Сгенерировать современную, быструю и криптостойкую пару SSH-ключей (Ed25519)",
    flags: ["-t ed25519 : тип алгоритма шифрования", "-C : метка или email для опознания ключа"],
    danger: false,
    fav: true
  },
  {
    id: 404,
    cat: "Сети и SSH",
    cmd: "ssh-copy-id -i \"{pub_key}.pub\" {user}@{host}",
    desc: "Скопировать свой публичный SSH-ключ на удалённый сервер для входа без пароля",
    flags: ["-i : путь к публичному ключу (.pub)"],
    danger: false,
    fav: true
  },
  {
    id: 405,
    cat: "Сети и SSH",
    cmd: "ssh -L {local_port}:127.0.0.1:{remote_port} {user}@{host} -N",
    desc: "Пробросить локальный порт на закрытый порт удалённого сервера через зашифрованный SSH-туннель",
    flags: ["-L : локальный проброс порта", "-N : не запускать удалённую консоль (только туннель)"],
    danger: false,
    fav: true
  },
  {
    id: 406,
    cat: "Сети и SSH",
    cmd: "ssh -D {socks_port} -q -C -N {user}@{host}",
    desc: "Поднять локальный SOCKS5-прокси через SSH-сервер для шифрования трафика браузера",
    flags: ["-D : порт локального SOCKS5-прокси", "-C : сжатие трафика", "-N : без открытия оболочки"],
    danger: false,
    fav: false
  },
  {
    id: 407,
    cat: "Сети и SSH",
    cmd: "scp -P {port} \"{local_file}\" {user}@{host}:\"{remote_dir}\"",
    desc: "Скопировать файл с компьютера на удалённый сервер по SSH",
    flags: ["-P : порт SSH (заглавная P!)", "-r : добавить для копирования целой папки"],
    danger: false,
    fav: true
  },
  {
    id: 408,
    cat: "Сети и SSH",
    cmd: "scp -P {port} {user}@{host}:\"{remote_file}\" \"{local_dir}\"",
    desc: "Скачать файл с удалённого сервера на свой компьютер по SSH",
    flags: ["-P : порт SSH", "-r : добавить для скачивания папки целиком"],
    danger: false,
    fav: false
  },
  {
    id: 409,
    cat: "Сети и SSH",
    cmd: "rsync -avz --progress -e \"ssh -p {port}\" \"{source_dir}/\" {user}@{host}:\"{dest_dir}\"",
    desc: "Синхронизировать папки по SSH: передаёт только изменённые фрагменты файлов с докачкой",
    flags: ["-a : режим архива (сохраняет права и даты)", "-v : подробный вывод", "-z : сжатие при передаче", "--progress : прогресс-бар"],
    danger: false,
    fav: true
  },
  {
    id: 410,
    cat: "Сети и SSH",
    cmd: "curl -I \"{url}\"",
    desc: "Получить только HTTP-заголовки ответа сервера (код 200/301/404, тип сервера, кэш)",
    flags: ["-I : отправить HEAD-запрос без скачивания тела страницы"],
    danger: false,
    fav: true
  },
  {
    id: 411,
    cat: "Сети и SSH",
    cmd: "curl -L -o \"{filename}\" \"{url}\"",
    desc: "Скачать файл по ссылке с автоматическим переходом по редиректам (301/302)",
    flags: ["-L : следовать за перенаправлениями", "-o : сохранить под указанным именем файла"],
    danger: false,
    fav: false
  },
  {
    id: 412,
    cat: "Сети и SSH",
    cmd: "curl -X POST \"{url}\" -H \"Content-Type: application/json\" -d '{json_data}'",
    desc: "Отправить POST-запрос с JSON-данными для тестирования API или вебхуков",
    flags: ["-X POST : HTTP-метод запроса", "-H : заголовок запроса", "-d : тело запроса (данные)"],
    danger: false,
    fav: false
  },
  {
    id: 413,
    cat: "Сети и SSH",
    cmd: "curl -s ifconfig.me",
    desc: "Узнать свой внешний публичный IP-адрес в одну строку без лишнего вывода",
    flags: ["-s : тихий режим без полосы прогресса"],
    danger: false,
    fav: true
  },
  {
    id: 414,
    cat: "Сети и SSH",
    cmd: "wget -c \"{url}\"",
    desc: "Скачать файл по прямой ссылке с возможностью докачки при обрыве соединения",
    flags: ["-c : продолжить прерванную загрузку файла"],
    danger: false,
    fav: false
  },
  {
    id: 415,
    cat: "Сети и SSH",
    cmd: "nmap -sn {subnet}/24",
    desc: "Быстро просканировать локальную подсеть и найти все активные устройства (IP и MAC)",
    flags: ["-sn : только пинг-сканирование без проверки портов (быстро находит все хосты)"],
    danger: false,
    fav: true
  },
  {
    id: 416,
    cat: "Сети и SSH",
    cmd: "nmap -sV -p {ports} {host}",
    desc: "Проверить открытые порты на узле и определить версии запущенных на них служб",
    flags: ["-sV : определить версии сервисов", "-p : список или диапазон портов (например, 22,80,443 или 1-1000)"],
    danger: false,
    fav: false
  },
  {
    id: 417,
    cat: "Сети и SSH",
    cmd: "ss -tulnp",
    desc: "Показать все открытые сетевые порты и процессы, которые их слушают в Linux (современная замена netstat)",
    flags: ["-t : TCP-порты", "-u : UDP-порты", "-l : только слушающие (LISTEN)", "-n : числовые порты", "-p : показать имя и PID процесса"],
    danger: false,
    fav: true
  },
  {
    id: 418,
    cat: "Сети и SSH",
    cmd: "mtr -rw {host}",
    desc: "Запустить объединённую диагностику ping + traceroute и вывести отчёт о потерях на каждом узле",
    flags: ["-r : режим отчёта (10 пакетов)", "-w : широкий вывод с полными именами узлов"],
    danger: false,
    fav: false
  },
  {
    id: 419,
    cat: "Сети и SSH",
    cmd: "dig +short {domain} {record_type}",
    desc: "Быстро получить чистый ответ от DNS-сервера (A, MX, TXT, NS) без служебной информации",
    flags: ["+short : вывести только итоговое значение DNS-записи"],
    danger: false,
    fav: false
  },
  {
    id: 420,
    cat: "Сети и SSH",
    cmd: "whois {domain}",
    desc: "Проверить регистратора домена, дату создания, срок окончания регистрации и NS-серверы",
    flags: ["domain : доменное имя или IP-адрес"],
    danger: false,
    fav: false
  },
  {
    id: 421,
    cat: "Сети и SSH",
    cmd: "sudo tcpdump -i {interface} port {port} -n",
    desc: "Перехватить и показать сетевые пакеты на указанном интерфейсе и порту в реальном времени",
    flags: ["-i : сетевой интерфейс (например, eth0 или any)", "-n : не преобразовывать IP в имена"],
    danger: false,
    fav: false
  },
  {
    id: 422,
    cat: "Сети и SSH",
    cmd: "sudo ufw allow {port}/tcp",
    desc: "Открыть входящий TCP-порт во встроенном фаерволе UFW (Ubuntu / Debian)",
    flags: ["allow : разрешить трафик", "/tcp : протокол (или /udp)"],
    danger: false,
    fav: false
  },
  {
    id: 423,
    cat: "Сети и SSH",
    cmd: "sudo ufw status numbered",
    desc: "Показать статус фаервола UFW и пронумерованный список всех активных правил",
    flags: ["numbered : вывести номера правил для удобного удаления (ufw delete номер)"],
    danger: false,
    fav: false
  },
  {
    id: 424,
    cat: "Сети и SSH",
    cmd: "openssl s_client -connect {host}:443 -servername {host} </dev/null 2>/dev/null | openssl x509 -noout -dates",
    desc: "Проверить дату начала и окончания действия SSL/TLS-сертификата сайта прямо из консоли",
    flags: ["-dates : вывести даты выдачи и истечения сертификата"],
    danger: false,
    fav: false
  },
  {
    id: 425,
    cat: "Сети и SSH",
    cmd: "ip -br -c a",
    desc: "Компактно и с цветовой подсветкой показать все сетевые интерфейсы Linux и их IP-адреса",
    flags: ["-br : краткий табличный формат (brief)", "-c : цветной вывод"],
    danger: false,
    fav: true
  }
);

