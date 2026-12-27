window.EXTERNAL_COMMANDS.push(
  {
    "id": 301,
    "cat": "Linux",
    "cmd": "ls -la --color=auto",
    "desc": "Показать все файлы и скрытые папки (начинающиеся с точки) с правами, владельцем и размером",
    "flags": [
      "-l : подробный формат списком",
      "-a : показать скрытые файлы (.*)",
      "--color=auto : подсветка типов файлов"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: ls -la --color=auto (Показать все файлы и скрытые папки (начинающиеся с точки) с правами, владельцем и размером)",
    "flags_en": [
      "-l : detailed list format",
      "-a : show hidden files (.*)",
      "--color=auto : colorize file types"
    ]
  },
  {
    "id": 302,
    "cat": "Linux",
    "cmd": "ls -lhS",
    "desc": "Отсортировать файлы в текущей директории по убыванию размера в читаемом виде (КБ, МБ, ГБ)",
    "flags": [
      "-h : человекочитаемые размеры",
      "-S : сортировка по размеру файла"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: ls -lhS (Отсортировать файлы в текущей директории по убыванию размера в читаемом виде (КБ, МБ, ГБ))",
    "flags_en": [
      "-h : human-readable sizes",
      "-S : sort by file size"
    ]
  },
  {
    "id": 303,
    "cat": "Linux",
    "cmd": "cp -rv \"{source}\" \"{dest}\"",
    "desc": "Рекурсивно скопировать папку со всем содержимым с отображением процесса",
    "flags": [
      "-r : рекурсивное копирование каталогов",
      "-v : выводить имя каждого копируемого файла"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: cp -rv \"{source}\" \"{dest}\" (Рекурсивно скопировать папку со всем содержимым с отображением процесса)",
    "flags_en": [
      "-r : recursive directory copy",
      "-v : выводить имя каждого копируемого файла"
    ]
  },
  {
    "id": 304,
    "cat": "Linux",
    "cmd": "mv -v \"{old_path}\" \"{new_path}\"",
    "desc": "Переместить или переименовать файл или директорию",
    "flags": [
      "-v : показать результат перемещения",
      "-n : не перезаписывать существующий файл"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Move or rename file or directory",
    "flags_en": [
      "-v : показать результат перемещения",
      "-n : не перезаписывать существующий файл"
    ]
  },
  {
    "id": 305,
    "cat": "Linux",
    "cmd": "rm -rf \"{target_path}\"",
    "desc": "Принудительно удалить папку со всеми вложенными файлами без запроса подтверждения",
    "flags": [
      "-r : рекурсивное удаление папок",
      "-f : принудительно без вопросов"
    ],
    "danger": true,
    "fav": true,
    "desc_en": "Execute: rm -rf \"{target_path}\" (Принудительно удалить папку со всеми вложенными файлами без запроса подтверждения)",
    "flags_en": [
      "-r : recursive directory removal",
      "-f : force without confirmation"
    ]
  },
  {
    "id": 306,
    "cat": "Linux",
    "cmd": "mkdir -p \"{dir_path}\"",
    "desc": "Создать дерево вложенных папок за один раз, не выдавая ошибку, если они уже существуют",
    "flags": [
      "-p : автоматически создавать все недостающие родительские каталоги"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: mkdir -p \"{dir_path}\" (Создать дерево вложенных папок за один раз, не выдавая ошибку, если они уже существуют)",
    "flags_en": [
      "-p : автоматически создавать все недостающие родительские каталоги"
    ]
  },
  {
    "id": 307,
    "cat": "Linux",
    "cmd": "ln -s \"{target_path}\" \"{link_name}\"",
    "desc": "Создать символическую ссылку (ярлык) на файл или директорию",
    "flags": [
      "-s : создать символическую (мягкую) ссылку вместо жёсткой"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: ln -s \"{target_path}\" \"{link_name}\" (Создать символическую ссылку (ярлык) на файл или директорию)",
    "flags_en": [
      "-s : создать символическую (мягкую) ссылку вместо жёсткой"
    ]
  },
  {
    "id": 308,
    "cat": "Linux",
    "cmd": "find \"{dir}\" -type f -name \"*{pattern}*\"",
    "desc": "Найти все файлы по шаблону имени внутри указанной папки и её подкаталогов",
    "flags": [
      "-type f : искать только файлы (d — только папки)",
      "-name : шаблон имени с учётом регистра"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: find \"{dir}\" -type f -name \"*{pattern}*\" (Найти все файлы по шаблону имени внутри указанной папки и её подкаталогов)",
    "flags_en": [
      "-type f : искать только файлы (d — только папки)",
      "-name : шаблон имени с учётом регистра"
    ]
  },
  {
    "id": 309,
    "cat": "Linux",
    "cmd": "find \"{dir}\" -type f -size +{size_mb}M",
    "desc": "Найти все файлы тяжелее указанного размера в мегабайтах",
    "flags": [
      "-size +100M : размер больше 100 мегабайт (G — гигабайты)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: find \"{dir}\" -type f -size +{size_mb}M (Найти все файлы тяжелее указанного размера в мегабайтах)",
    "flags_en": [
      "-size +100M : размер больше 100 мегабайт (G — гигабайты)"
    ]
  },
  {
    "id": 310,
    "cat": "Linux",
    "cmd": "grep -rnw \"{dir}\" -e \"{search_text}\"",
    "desc": "Найти точное слово или фразу внутри всех текстовых файлов в директории",
    "flags": [
      "-r : рекурсивный поиск по папкам",
      "-n : показать номер строки",
      "-w : искать совпадение целого слова"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: grep -rnw \"{dir}\" -e \"{search_text}\" (Найти точное слово или фразу внутри всех текстовых файлов в директории)",
    "flags_en": [
      "-r : рекурсивный поиск по папкам",
      "-n : показать номер строки",
      "-w : искать совпадение целого слова"
    ]
  },
  {
    "id": 311,
    "cat": "Linux",
    "cmd": "tail -n {lines} -f \"{log_file}\"",
    "desc": "Вывести последние строки лога и следить за новыми записями в реальном времени",
    "flags": [
      "-n : количество последних строк",
      "-f : следить за дописыванием файла (выход — Ctrl+C)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: tail -n {lines} -f \"{log_file}\" (Вывести последние строки лога и следить за новыми записями в реальном времени)",
    "flags_en": [
      "-n : количество последних строк",
      "-f : следить за дописыванием файла (выход — Ctrl+C)"
    ]
  },
  {
    "id": 312,
    "cat": "Linux",
    "cmd": "chmod {mode} \"{file_path}\"",
    "desc": "Изменить права доступа к файлу или папке в числовом формате (755 для скриптов, 644 для файлов)",
    "flags": [
      "755 : владелец — всё, остальные — чтение и запуск",
      "600 : чтение и запись только для владельца"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: chmod {mode} \"{file_path}\" (Изменить права доступа к файлу или папке в числовом формате (755 для скриптов, 644 для файлов))",
    "flags_en": [
      "755 : владелец — всё, остальные — чтение и запуск",
      "600 : чтение и запись только для владельца"
    ]
  },
  {
    "id": 313,
    "cat": "Linux",
    "cmd": "chmod +x \"{script_file}\"",
    "desc": "Сделать файл исполняемым, чтобы его можно было запускать как программу (./script.sh)",
    "flags": [
      "+x : добавить флаг выполнения для всех пользователей"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: chmod +x \"{script_file}\" (Сделать файл исполняемым, чтобы его можно было запускать как программу (./script.sh))",
    "flags_en": [
      "+x : добавить флаг выполнения для всех пользователей"
    ]
  },
  {
    "id": 314,
    "cat": "Linux",
    "cmd": "chown -R {user}:{group} \"{dir_path}\"",
    "desc": "Рекурсивно сменить владельца и группу для папки и всех вложенных файлов",
    "flags": [
      "-R : применить ко всем вложенным файлам и подпапкам"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: chown -R {user}:{group} \"{dir_path}\" (Рекурсивно сменить владельца и группу для папки и всех вложенных файлов)",
    "flags_en": [
      "-R : применить ко всем вложенным файлам и подпапкам"
    ]
  },
  {
    "id": 315,
    "cat": "Linux",
    "cmd": "tar -czvf \"{archive}.tar.gz\" \"{folder}\"",
    "desc": "Упаковать папку в сжатый архив .tar.gz",
    "flags": [
      "-c : создать новый архив",
      "-z : сжать алгоритмом gzip",
      "-v : показывать файлы",
      "-f : имя файла архива"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: tar -czvf \"{archive}.tar.gz\" \"{folder}\" (Упаковать папку в сжатый архив .tar.gz)",
    "flags_en": [
      "-c : создать новый архив",
      "-z : сжать алгоритмом gzip",
      "-v : показывать файлы",
      "-f : имя файла архива"
    ]
  },
  {
    "id": 316,
    "cat": "Linux",
    "cmd": "tar -xzvf \"{archive}.tar.gz\" -C \"{dest_dir}\"",
    "desc": "Распаковать архив .tar.gz в указанную целевую папку",
    "flags": [
      "-x : извлечь файлы",
      "-z : распаковать gzip",
      "-C : перейти в указанную директорию перед распаковкой"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: tar -xzvf \"{archive}.tar.gz\" -C \"{dest_dir}\" (Распаковать архив .tar.gz в указанную целевую папку)",
    "flags_en": [
      "-x : извлечь файлы",
      "-z : распаковать gzip",
      "-C : перейти в указанную директорию перед распаковкой"
    ]
  },
  {
    "id": 317,
    "cat": "Linux",
    "cmd": "df -hT",
    "desc": "Показать свободное место на всех смонтированных дисках и тип их файловой системы",
    "flags": [
      "-h : удобные единицы (ГБ, МБ)",
      "-T : показать тип файловой системы (ext4, xfs, tmpfs)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: df -hT (Показать свободное место на всех смонтированных дисках и тип их файловой системы)",
    "flags_en": [
      "-h : удобные единицы (ГБ, МБ)",
      "-T : показать тип файловой системы (ext4, xfs, tmpfs)"
    ]
  },
  {
    "id": 318,
    "cat": "Linux",
    "cmd": "du -sh \"{dir_path}\"/*",
    "desc": "Узнать, сколько места занимает каждая вложенная папка и файл в указанной директории",
    "flags": [
      "-s : вывести только итоговый размер для каждого объекта",
      "-h : человекочитаемый формат"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: du -sh \"{dir_path}\"/* (Узнать, сколько места занимает каждая вложенная папка и файл в указанной директории)",
    "flags_en": [
      "-s : вывести только итоговый размер для каждого объекта",
      "-h : человекочитаемый формат"
    ]
  },
  {
    "id": 319,
    "cat": "Linux",
    "cmd": "free -h",
    "desc": "Показать статистику использования оперативной памяти (RAM) и файла подкачки (Swap)",
    "flags": [
      "-h : вывод в гигабайтах и мегабайтах"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: free -h (Показать статистику использования оперативной памяти (RAM) и файла подкачки (Swap))",
    "flags_en": [
      "-h : вывод в гигабайтах и мегабайтах"
    ]
  },
  {
    "id": 320,
    "cat": "Linux",
    "cmd": "kill -9 {pid}",
    "desc": "Немедленно и принудительно завершить зависший процесс по его PID (сигнал SIGKILL)",
    "flags": [
      "-9 : безусловное завершение процесса ядром без очистки ресурсов"
    ],
    "danger": true,
    "fav": true,
    "desc_en": "Execute: kill -9 {pid} (Немедленно и принудительно завершить зависший процесс по его PID (сигнал SIGKILL))",
    "flags_en": [
      "-9 : безусловное завершение process ядром без очистки ресурсов"
    ]
  },
  {
    "id": 321,
    "cat": "Linux",
    "cmd": "sudo systemctl status {service_name}",
    "desc": "Проверить текущее состояние системной службы, её PID и последние строки лога",
    "flags": [
      "status : показать статус работы (active/inactive/failed)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: sudo systemctl status {service_name} (Проверить текущее состояние системной службы, её PID и последние строки лога)",
    "flags_en": [
      "status : показать статус работы (active/inactive/failed)"
    ]
  },
  {
    "id": 322,
    "cat": "Linux",
    "cmd": "sudo systemctl restart {service_name}",
    "desc": "Перезапустить службу после изменения её конфигурационного файла",
    "flags": [
      "restart : остановить и заново запустить службу"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: sudo systemctl restart {service_name} (Перезапустить службу после изменения её конфигурационного файла)",
    "flags_en": [
      "restart : остановить и заново запустить службу"
    ]
  },
  {
    "id": 323,
    "cat": "Linux",
    "cmd": "sudo journalctl -u {service_name} -n {lines} -f",
    "desc": "Смотреть логи конкретной службы systemd в реальном времени",
    "flags": [
      "-u : имя юнита (службы)",
      "-n : количество последних строк",
      "-f : следить за новыми записями"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: sudo journalctl -u {service_name} -n {lines} -f (Смотреть логи конкретной службы systemd в реальном времени)",
    "flags_en": [
      "-u : имя юнита (службы)",
      "-n : количество последних строк",
      "-f : следить за новыми записями"
    ]
  },
  {
    "id": 324,
    "cat": "Linux",
    "cmd": "sudo apt update && sudo apt upgrade -y",
    "desc": "Обновить список доступных пакетов и установить все обновления в Ubuntu / Debian",
    "flags": [
      "update : обновить индексы репозиториев",
      "upgrade : обновить пакеты",
      "-y : автоматически соглашаться"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: sudo apt update && sudo apt upgrade -y (Обновить список доступных пакетов и установить все обновления в Ubuntu / Debian)",
    "flags_en": [
      "update : обновить индексы репозиториев",
      "upgrade : обновить пакеты",
      "-y : автоматически соглашаться"
    ]
  },
  {
    "id": 325,
    "cat": "Linux",
    "cmd": "tmux new -s {session_name}",
    "desc": "Создать именованную фоновую терминальную сессию (не закрывается при обрыве связи)",
    "flags": [
      "new : создать сессию",
      "-s : задать понятное имя сессии (отключиться: Ctrl+B, затем D)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: tmux new -s {session_name} (Создать именованную фоновую терминальную сессию (не закрывается при обрыве связи))",
    "flags_en": [
      "new : создать сессию",
      "-s : задать понятное имя сессии (отключиться: Ctrl+B, затем D)"
    ]
  },
  {
    "id": 326,
    "cat": "Linux",
    "cmd": "sudo apt update && sudo apt upgrade -y && sudo apt autoremove -y",
    "desc": "Обновить списки пакетов, установить обновления и удалить ненужные зависимости в Ubuntu/Debian",
    "desc_en": "Update package lists, upgrade installed packages, and remove unused dependencies",
    "flags": [
      "-y : автоматическое подтверждение",
      "autoremove : очистка осиротевших пакетов"
    ],
    "flags_en": [
      "-y : automatic yes to prompts",
      "autoremove : remove unused dependency packages"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 327,
    "cat": "Linux",
    "cmd": "df -hT --exclude-type=tmpfs --exclude-type=devtmpfs",
    "desc": "Показать занятое и свободное место на реальных дисках с типом файловой системы",
    "desc_en": "Show disk space usage and filesystem types excluding virtual filesystems",
    "flags": [
      "-h : размеры в ГБ/МБ",
      "-T : показать тип ФС (ext4, ntfs, btrfs)"
    ],
    "flags_en": [
      "-h : human-readable sizes",
      "-T : print filesystem type"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 328,
    "cat": "Linux",
    "cmd": "du -sh * | sort -hr | head -n {count}",
    "desc": "Показать самые тяжёлые папки и файлы в текущей директории по убыванию размера",
    "desc_en": "Show largest folders and files in current directory sorted descending",
    "flags": [
      "-s : суммарный размер объекта",
      "-h : читаемый формат",
      "sort -hr : обратная сортировка по размеру"
    ],
    "flags_en": [
      "-s : summarize total size",
      "-h : human-readable format",
      "sort -hr : reverse human-numeric sort"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 329,
    "cat": "Linux",
    "cmd": "free -h && uptime",
    "desc": "Показать использование оперативной памяти (RAM/Swap) и время непрерывной работы системы",
    "desc_en": "Display RAM/Swap memory usage and system uptime with load average",
    "flags": [
      "-h : вывод в гигабайтах/мегабайтах",
      "uptime : время работы и средняя нагрузка CPU"
    ],
    "flags_en": [
      "-h : human-readable output",
      "uptime : running time and load averages"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 330,
    "cat": "Linux",
    "cmd": "ps aux --sort=-%mem | head -n {count}",
    "desc": "Вывести топ процессов, потребляющих больше всего оперативной памяти",
    "desc_en": "List top processes consuming the highest amount of RAM",
    "flags": [
      "aux : все процессы всех пользователей",
      "--sort=-%mem : сортировка по убыванию RAM"
    ],
    "flags_en": [
      "aux : all processes for all users",
      "--sort=-%mem : sort by memory usage descending"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 331,
    "cat": "Linux",
    "cmd": "kill -9 {pid}",
    "desc": "Мгновенно и принудительно завершить зависший процесс (сигнал SIGKILL)",
    "desc_en": "Immediately force-kill a hung process by PID (SIGKILL)",
    "flags": [
      "-9 : безусловное завершение процесса ядром"
    ],
    "flags_en": [
      "-9 : unconditional kernel kill signal"
    ],
    "danger": true,
    "fav": true
  },
  {
    "id": 332,
    "cat": "Linux",
    "cmd": "find '{path}' -type f -iname '*{pattern}*' 2>/dev/null",
    "desc": "Найти все файлы по маске имени без учёта регистра, скрывая ошибки доступа",
    "desc_en": "Find files matching a case-insensitive name pattern suppressing permission errors",
    "flags": [
      "-type f : искать только файлы",
      "-iname : без учёта регистра",
      "2>/dev/null : скрыть ошибки доступа"
    ],
    "flags_en": [
      "-type f : files only",
      "-iname : case-insensitive match",
      "2>/dev/null : suppress permission errors"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 333,
    "cat": "Linux",
    "cmd": "grep -rnw '{path}' -e '{text}'",
    "desc": "Найти точное слово внутри всех текстовых файлов и исходников в папке",
    "desc_en": "Recursively search for an exact whole word across files in a directory",
    "flags": [
      "-r : рекурсивно",
      "-n : показать номера строк",
      "-w : совпадение слова целиком"
    ],
    "flags_en": [
      "-r : recursive",
      "-n : print line numbers",
      "-w : match whole words"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 334,
    "cat": "Linux",
    "cmd": "tar -czvf '{archive}.tar.gz' '{target}'",
    "desc": "Упаковать папку или файл в сжатый архив .tar.gz",
    "desc_en": "Compress a directory or file into a .tar.gz archive",
    "flags": [
      "-c : создать архив",
      "-z : сжать через gzip",
      "-v : показывать файлы",
      "-f : имя файла"
    ],
    "flags_en": [
      "-c : create archive",
      "-z : gzip compression",
      "-v : verbose output",
      "-f : archive filename"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 335,
    "cat": "Linux",
    "cmd": "tar -xzvf '{archive}.tar.gz' -C '{dest}'",
    "desc": "Распаковать архив .tar.gz в указанную папку",
    "desc_en": "Extract a .tar.gz archive into a target directory",
    "flags": [
      "-x : извлечь файлы",
      "-C : перейти в целевую папку перед распаковкой"
    ],
    "flags_en": [
      "-x : extract files",
      "-C : change to target directory"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 336,
    "cat": "Linux",
    "cmd": "chmod +x '{script}.sh'",
    "desc": "Сделать скрипт или файл AppImage исполняемым для запуска в Linux",
    "desc_en": "Make a shell script or AppImage file executable",
    "flags": [
      "+x : добавить право на выполнение (execute)"
    ],
    "flags_en": [
      "+x : add execute permission"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 337,
    "cat": "Linux",
    "cmd": "sudo chown -R $USER:$USER '{path}'",
    "desc": "Передать права владельца на папку и все вложенные файлы текущему пользователю",
    "desc_en": "Recursively change ownership of a folder and its contents to current user",
    "flags": [
      "-R : рекурсивно для всех файлов внутри",
      "$USER : имя текущего пользователя"
    ],
    "flags_en": [
      "-R : recursive for all nested files",
      "$USER : current username"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 338,
    "cat": "Linux",
    "cmd": "ln -s '{target_path}' '{link_name}'",
    "desc": "Создать символическую ссылку (ярлык) на файл или директорию",
    "desc_en": "Create a symbolic link (symlink) pointing to a file or directory",
    "flags": [
      "-s : символическая (мягкая) ссылка"
    ],
    "flags_en": [
      "-s : symbolic (soft) link"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 339,
    "cat": "Linux",
    "cmd": "tail -f -n {lines} '{log_file}'",
    "desc": "Следить за новыми строками лог-файла в реальном времени",
    "desc_en": "Follow new lines appended to a log file in real time",
    "flags": [
      "-f : следить за обновлением файла",
      "-n : показать последние N строк при старте"
    ],
    "flags_en": [
      "-f : follow file growth",
      "-n : show last N lines initially"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 340,
    "cat": "Linux",
    "cmd": "lsblk -f",
    "desc": "Показать дерево всех физических дисков, разделов, файловых систем и точек монтирования",
    "desc_en": "List all block devices, partitions, filesystems, UUIDs, and mountpoints",
    "flags": [
      "-f : вывести тип ФС, метки и UUID"
    ],
    "flags_en": [
      "-f : display filesystem type, labels, and UUIDs"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 341,
    "cat": "Linux",
    "cmd": "watch -n {sec} '{command}'",
    "desc": "Повторять выполнение любой команды каждые N секунд с обновлением экрана",
    "desc_en": "Execute a command repeatedly every N seconds and highlight output changes",
    "flags": [
      "-n : интервал обновления в секундах"
    ],
    "flags_en": [
      "-n : update interval in seconds"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 342,
    "cat": "Linux",
    "cmd": "history | grep '{keyword}'",
    "desc": "Найти ранее введённую команду в истории терминала по ключевому слову",
    "desc_en": "Search previously executed commands in shell history by keyword",
    "flags": [
      "history : список выполненных команд текущей оболочки"
    ],
    "flags_en": [
      "history : list previously run shell commands"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 343,
    "cat": "Linux",
    "cmd": "sudo dmesg -T --level=err,warn | tail -n 30",
    "desc": "Показать последние 30 ошибок и предупреждений ядра Linux с читаемым временем",
    "desc_en": "Show last 30 Linux kernel errors and warnings with human-readable timestamps",
    "flags": [
      "-T : понятные дата и время",
      "--level=err,warn : только ошибки и предупреждения"
    ],
    "flags_en": [
      "-T : human-readable timestamps",
      "--level=err,warn : filter errors and warnings"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 344,
    "cat": "Linux",
    "cmd": "uname -a && lsb_release -a",
    "desc": "Вывести версию ядра Linux, архитектуру процессора и точный релиз дистрибутива",
    "desc_en": "Print Linux kernel version, CPU architecture, and distribution release info",
    "flags": [
      "-a : вывести полную информацию"
    ],
    "flags_en": [
      "-a : print all available system information"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 345,
    "cat": "Linux",
    "cmd": "rsync -avh --progress '{src}/' '{dst}/'",
    "desc": "Умная синхронизация папок с прогресс-баром (копирует только изменённые файлы)",
    "desc_en": "Smart folder synchronization with progress bar (transfers only changed files)",
    "flags": [
      "-a : режим архива (сохраняет права и даты)",
      "-v : подробный вывод",
      "-h : читаемые размеры"
    ],
    "flags_en": [
      "-a : archive mode preserving permissions",
      "-v : verbose",
      "-h : human-readable sizes"
    ],
    "danger": false,
    "fav": true
  }
);
