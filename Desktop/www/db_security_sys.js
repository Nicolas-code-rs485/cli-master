window.EXTERNAL_COMMANDS.push(
  {
    "id": 801,
    "cat": "Системы и безопасность",
    "cmd": "sudo systemctl status {service} --no-pager",
    "desc": "Проверить текущий статус, PID и последние логи системной службы systemd",
    "desc_en": "Check current status, PID, and recent logs of a systemd service",
    "flags": [
      "--no-pager : вывести текст сразу без постраничного просмотра"
    ],
    "flags_en": [
      "--no-pager : print output directly without pager"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 802,
    "cat": "Системы и безопасность",
    "cmd": "sudo systemctl restart {service}",
    "desc": "Перезапустить системную службу Linux после изменения её конфигурации",
    "desc_en": "Restart a Linux systemd service after configuration changes",
    "flags": [
      "restart : остановить и заново запустить службу"
    ],
    "flags_en": [
      "restart : stop and start the service"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 803,
    "cat": "Системы и безопасность",
    "cmd": "sudo systemctl enable --now {service}",
    "desc": "Включить автозапуск службы при загрузке ОС и сразу запустить её сейчас",
    "desc_en": "Enable service autostart at boot and start it immediately",
    "flags": [
      "--now : запустить службу одновременно с добавлением в автозагрузку"
    ],
    "flags_en": [
      "--now : start unit immediately alongside enabling"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 804,
    "cat": "Системы и безопасность",
    "cmd": "sudo systemctl disable --now {service}",
    "desc": "Остановить службу прямо сейчас и убрать её из автозагрузки Linux",
    "desc_en": "Stop a service immediately and disable its autostart at boot",
    "flags": [
      "--now : остановить сразу при отключении"
    ],
    "flags_en": [
      "--now : stop unit immediately alongside disabling"
    ],
    "danger": true,
    "fav": false
  },
  {
    "id": 805,
    "cat": "Системы и безопасность",
    "cmd": "sudo journalctl -u {service} -n {lines} --no-pager",
    "desc": "Посмотреть последние записи журнала конкретной службы systemd",
    "desc_en": "View recent journal logs for a specific systemd service",
    "flags": [
      "-u : имя службы (unit)",
      "-n : число последних строк"
    ],
    "flags_en": [
      "-u : systemd unit name",
      "-n : number of recent lines"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 806,
    "cat": "Системы и безопасность",
    "cmd": "sudo journalctl -p err -b --no-pager",
    "desc": "Показать все системные ошибки с момента последней загрузки компьютера",
    "desc_en": "Show all system error logs since the current boot",
    "flags": [
      "-p err : приоритет только ошибки и выше",
      "-b : только текущая загрузка (boot)"
    ],
    "flags_en": [
      "-p err : priority error and above",
      "-b : current boot only"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 807,
    "cat": "Системы и безопасность",
    "cmd": "sudo journalctl --vacuum-time=7d",
    "desc": "Очистить старые системные логи journald, оставив записи только за последние 7 дней",
    "desc_en": "Clean up old systemd journal logs keeping only the last 7 days",
    "flags": [
      "--vacuum-time=7d : удалить логи старше 7 суток"
    ],
    "flags_en": [
      "--vacuum-time=7d : delete journal logs older than 7 days"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 808,
    "cat": "Системы и безопасность",
    "cmd": "sudo ufw status numbered",
    "desc": "Показать статус файрвола UFW и список правил с порядковыми номерами",
    "desc_en": "Show UFW firewall status and rules with index numbers",
    "flags": [
      "numbered : нумерация правил для удобного удаления"
    ],
    "flags_en": [
      "numbered : number rules for easy deletion"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 809,
    "cat": "Системы и безопасность",
    "cmd": "sudo ufw allow {port}/tcp",
    "desc": "Разрешить входящие TCP-подключения на указанный порт в файрволе UFW",
    "desc_en": "Allow incoming TCP traffic on a specific port in UFW firewall",
    "flags": [
      "allow : разрешить трафик",
      "/tcp : протокол TCP"
    ],
    "flags_en": [
      "allow : permit traffic",
      "/tcp : TCP protocol"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 810,
    "cat": "Системы и безопасность",
    "cmd": "sudo ufw delete {rule_number}",
    "desc": "Удалить правило файрвола UFW по его порядковому номеру из ufw status numbered",
    "desc_en": "Delete a UFW firewall rule by its number from ufw status numbered",
    "flags": [
      "delete : удалить выбранное правило"
    ],
    "flags_en": [
      "delete : remove specified rule"
    ],
    "danger": true,
    "fav": false
  },
  {
    "id": 811,
    "cat": "Системы и безопасность",
    "cmd": "sha256sum '{file_path}'",
    "desc": "Вычислить контрольную сумму SHA-256 файла для проверки целостности",
    "desc_en": "Compute SHA-256 checksum of a file to verify download integrity",
    "flags": [
      "sha256sum : стандартный генератор хешей SHA-256 в Linux"
    ],
    "flags_en": [
      "sha256sum : standard Linux SHA-256 hash utility"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 812,
    "cat": "Системы и безопасность",
    "cmd": "openssl rand -base64 {bytes}",
    "desc": "Сгенерировать надёжный случайный пароль или ключ в формате Base64",
    "desc_en": "Generate a strong random password or secret key in Base64 format",
    "flags": [
      "rand -base64 : генерация криптостойких случайных байт"
    ],
    "flags_en": [
      "rand -base64 : generate cryptographically strong random bytes"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 813,
    "cat": "Системы и безопасность",
    "cmd": "gpg -c '{file_path}'",
    "desc": "Зашифровать файл симметричным паролем AES-256 с помощью GnuPG (создаст .gpg)",
    "desc_en": "Encrypt a file with a symmetric passphrase using GnuPG (creates .gpg)",
    "flags": [
      "-c : симметричное шифрование по парольной фразе"
    ],
    "flags_en": [
      "-c : symmetric encryption with passphrase"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 814,
    "cat": "Системы и безопасность",
    "cmd": "gpg -d '{file_path}.gpg' > '{output_file}'",
    "desc": "Расшифровать GPG-файл обратно в исходный документ",
    "desc_en": "Decrypt a GPG-encrypted file back to the original file",
    "flags": [
      "-d : расшифровать содержимое"
    ],
    "flags_en": [
      "-d : decrypt file contents"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 815,
    "cat": "Системы и безопасность",
    "cmd": "chmod 600 '{private_key}'",
    "desc": "Закрыть доступ к приватному SSH-ключу для всех, кроме владельца (обязательно для SSH)",
    "desc_en": "Restrict private SSH key permissions to owner read/write only (required by SSH)",
    "flags": [
      "600 : чтение и запись только владельцу (rw-------)"
    ],
    "flags_en": [
      "600 : owner read/write only (rw-------)"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 816,
    "cat": "Системы и безопасность",
    "cmd": "stat -c '%a %U:%G %n' '{path}'",
    "desc": "Показать числовые права доступа (например, 755 или 644), владельца и группу файла",
    "desc_en": "Display octal permissions (e.g. 755 or 644), owner, and group of a file",
    "flags": [
      "%a : права в восьмеричном виде",
      "%U:%G : владелец и группа"
    ],
    "flags_en": [
      "%a : octal access rights",
      "%U:%G : owner and group"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 817,
    "cat": "Системы и безопасность",
    "cmd": "sudo fail2ban-client status sshd",
    "desc": "Проверить количество заблокированных IP-адресов ботов в защите Fail2Ban для SSH",
    "desc_en": "Check banned bot IP addresses in Fail2Ban SSH jail",
    "flags": [
      "status sshd : статистика блокировок по службе SSH"
    ],
    "flags_en": [
      "status sshd : ban statistics for SSH jail"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 818,
    "cat": "Системы и безопасность",
    "cmd": "last -n {count}",
    "desc": "Показать историю последних входов пользователей в систему и перезагрузок",
    "desc_en": "Show history of recent user logins and system reboots",
    "flags": [
      "-n : количество последних записей"
    ],
    "flags_en": [
      "-n : number of recent entries to display"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 819,
    "cat": "Системы и безопасность",
    "cmd": "sudo lsof -i :{port}",
    "desc": "Показать подробную информацию о процессе, открывшем сетевой сокет на порту",
    "desc_en": "List open network files and process details bound to a port",
    "flags": [
      "-i : фильтр по сетевому адресу или порту"
    ],
    "flags_en": [
      "-i : select files matching internet address or port"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 820,
    "cat": "Системы и безопасность",
    "cmd": "crontab -e",
    "desc": "Открыть личный планировщик задач cron для настройки расписания скриптов",
    "desc_en": "Edit current user crontab schedule for automated background jobs",
    "flags": [
      "-e : редактировать таблицу расписания"
    ],
    "flags_en": [
      "-e : edit user crontab file"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 821,
    "cat": "Системы и безопасность",
    "cmd": "systemctl list-timers --all",
    "desc": "Показать все системные таймеры systemd (современная замена cron) и время следующего запуска",
    "desc_en": "List all systemd timers and their next scheduled execution times",
    "flags": [
      "--all : показать активные и неактивные таймеры"
    ],
    "flags_en": [
      "--all : include inactive timers"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 822,
    "cat": "Системы и безопасность",
    "cmd": "sudo smartctl -H /dev/{device}",
    "desc": "Проверить S.M.A.R.T.-статус здоровья SSD или жёсткого диска (например, nvme0n1 или sda)",
    "desc_en": "Check S.M.A.R.T. overall health status of an SSD or HDD (e.g. nvme0n1 or sda)",
    "flags": [
      "-H : общая оценка здоровья накопителя (PASSED / FAILED)"
    ],
    "flags_en": [
      "-H : check overall device health status"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 823,
    "cat": "Системы и безопасность",
    "cmd": "sensors",
    "desc": "Показать текущую температуру процессора, видеокарты, чипсета и NVMe-накопителей",
    "desc_en": "Display real-time temperatures of CPU, GPU, motherboard, and NVMe drives",
    "flags": [
      "sensors : утилита пакета lm-sensors"
    ],
    "flags_en": [
      "sensors : hardware monitoring tool from lm-sensors"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 824,
    "cat": "Системы и безопасность",
    "cmd": "sudo fstrim -av",
    "desc": "Выполнить команду TRIM для оптимизации и продления ресурса всех смонтированных SSD",
    "desc_en": "Run TRIM across all mounted SSD filesystems to maintain write performance",
    "flags": [
      "-a : все поддерживаемые разделы",
      "-v : показать объём очищенных блоков"
    ],
    "flags_en": [
      "-a : all mounted filesystems",
      "-v : verbose trimmed byte count"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 825,
    "cat": "Системы и безопасность",
    "cmd": "shred -u -z -n 3 '{secret_file}'",
    "desc": "Безвозвратно затереть файл случайными данными и нулями перед удалением",
    "desc_en": "Securely overwrite a sensitive file with random data and zeros before deleting",
    "flags": [
      "-u : удалить файл после перезаписи",
      "-z : финальный проход нулями",
      "-n 3 : 3 цикла перезаписи"
    ],
    "flags_en": [
      "-u : remove file after overwriting",
      "-z : final overwrite with zeros",
      "-n 3 : 3 overwrite passes"
    ],
    "danger": true,
    "fav": false
  },
  {
    "id": 826,
    "cat": "Системы и безопасность",
    "cmd": "passwd",
    "desc": "Изменить пароль текущей учётной записи пользователя в Linux",
    "desc_en": "Change password for the current Linux user account",
    "flags": [
      "passwd : интерактивная смена пароля"
    ],
    "flags_en": [
      "passwd : interactive password update utility"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 827,
    "cat": "Системы и безопасность",
    "cmd": "groups $USER",
    "desc": "Показать все системные группы, в которых состоит текущий пользователь (sudo, docker, video и др.)",
    "desc_en": "List all system groups the current user belongs to (sudo, docker, video, etc.)",
    "flags": [
      "$USER : переменная имени текущего пользователя"
    ],
    "flags_en": [
      "$USER : current logged-in username variable"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 828,
    "cat": "Системы и безопасность",
    "cmd": "sudo usermod -aG {group} $USER",
    "desc": "Добавить текущего пользователя в системную группу (например, docker или dialout)",
    "desc_en": "Append current user to a supplementary system group (e.g. docker or dialout)",
    "flags": [
      "-aG : добавить в группу, не удаляя из существующих"
    ],
    "flags_en": [
      "-aG : append to supplementary group without removing others"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 829,
    "cat": "Системы и безопасность",
    "cmd": "env | sort",
    "desc": "Вывести отсортированный список всех переменных окружения текущей сессии",
    "desc_en": "Display a sorted list of all environment variables in the current session",
    "flags": [
      "env : печать переменных окружения"
    ],
    "flags_en": [
      "env : print environment variables"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 830,
    "cat": "Системы и безопасность",
    "cmd": "alias {short_name}='{full_command}'",
    "desc": "Создать короткий псевдоним (алиас) для длинной часто используемой команды",
    "desc_en": "Create a short shell alias for a long frequently used command",
    "flags": [
      "alias : действует в текущей сессии (для постоянства добавьте в ~/.bashrc)"
    ],
    "flags_en": [
      "alias : active for current session (add to ~/.bashrc to persist)"
    ],
    "danger": false,
    "fav": true
  }
);
