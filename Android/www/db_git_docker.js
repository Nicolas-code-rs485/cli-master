window.EXTERNAL_COMMANDS.push(
  {
    "id": 601,
    "cat": "Git и Docker",
    "cmd": "git status -sb",
    "desc": "Показать компактный статус репозитория: текущую ветку и список изменённых или новых файлов",
    "flags": [
      "-s : краткий формат вывода",
      "-b : показать информацию о ветке и расхождении с сервером"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: git status -sb (Показать компактный статус репозитория: текущую ветку и список изменённых или новых файлов)",
    "flags_en": [
      "-s : short output format",
      "-b : показать информацию о ветке и расхождении с сервером"
    ]
  },
  {
    "id": 602,
    "cat": "Git и Docker",
    "cmd": "git add . && git commit -m \"{message}\"",
    "desc": "Добавить все изменённые и новые файлы в индекс и сразу зафиксировать коммит с описанием",
    "flags": [
      "add . : добавить все изменения в текущей папке",
      "-m : текст сообщения коммита"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: git add . && git commit -m \"{message}\" (Добавить все изменённые и новые файлы в индекс и сразу зафиксировать коммит с описанием)",
    "flags_en": [
      "add . : добавить все изменения в текущей папке",
      "-m : текст сообщения commitа"
    ]
  },
  {
    "id": 603,
    "cat": "Git и Docker",
    "cmd": "git commit --amend -m \"{new_message}\"",
    "desc": "Исправить сообщение последнего коммита или добавить в него забытые файлы (до отправки на сервер)",
    "flags": [
      "--amend : перезаписать самый последний локальный коммит"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: git commit --amend -m \"{new_message}\" (Исправить сообщение последнего коммита или добавить в него забытые файлы (до отправки на сервер))",
    "flags_en": [
      "--amend : перезаписать самый последний локальный commit"
    ]
  },
  {
    "id": 604,
    "cat": "Git и Docker",
    "cmd": "git checkout -b {branch_name}",
    "desc": "Создать новую ветку от текущего состояния и сразу переключиться на неё",
    "flags": [
      "-b : создать ветку перед переключением (современный аналог: git switch -c)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: git checkout -b {branch_name} (Создать новую ветку от текущего состояния и сразу переключиться на неё)",
    "flags_en": [
      "-b : создать branch перед переключением (современный аналог: git switch -c)"
    ]
  },
  {
    "id": 605,
    "cat": "Git и Docker",
    "cmd": "git log --oneline --graph --all -n {count}",
    "desc": "Показать компактную визуальную схему веток и последних коммитов в терминале",
    "flags": [
      "--oneline : каждый коммит в одну строку",
      "--graph : нарисовать дерево ветвлений",
      "--all : все ветки"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: git log --oneline --graph --all -n {count} (Показать компактную визуальную схему веток и последних коммитов в терминале)",
    "flags_en": [
      "--oneline : каждый commit в одну строку",
      "--graph : draw branch graph",
      "--all : all branches"
    ]
  },
  {
    "id": 606,
    "cat": "Git и Docker",
    "cmd": "git stash push -m \"{note}\"",
    "desc": "Временно спрятать незакоммиченные изменения в карман (stash), чтобы переключиться на другую ветку",
    "flags": [
      "push : сохранить текущие правки",
      "-m : текстовая заметка, чтобы не забыть, что внутри"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: git stash push -m \"{note}\" (Временно спрятать незакоммиченные изменения в карман (stash), чтобы переключиться на другую ветку)",
    "flags_en": [
      "push : сохранить текущие правки",
      "-m : текстовая заметка, чтобы не забыть, что внутри"
    ]
  },
  {
    "id": 607,
    "cat": "Git и Docker",
    "cmd": "git stash pop",
    "desc": "Вернуть последние спрятанные изменения из кармана обратно в рабочую папку и удалить их из stash",
    "flags": [
      "pop : применить изменения и очистить верхнюю запись стека"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: git stash pop (Вернуть последние спрятанные изменения из кармана обратно в рабочую папку и удалить их из stash)",
    "flags_en": [
      "pop : применить изменения и очистить верхнюю запись стека"
    ]
  },
  {
    "id": 608,
    "cat": "Git и Docker",
    "cmd": "git reset --soft HEAD~1",
    "desc": "Отменить последний коммит, но оставить все изменённые файлы в папке и в индексе (безопасный откат)",
    "flags": [
      "--soft : сохранить все правки в staged-состоянии",
      "HEAD~1 : шаг на 1 коммит назад"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: git reset --soft HEAD~1 (Отменить последний коммит, но оставить все изменённые файлы в папке и в индексе (безопасный откат))",
    "flags_en": [
      "--soft : сохранить все правки в staged-состоянии",
      "HEAD~1 : шаг на 1 commit назад"
    ]
  },
  {
    "id": 609,
    "cat": "Git и Docker",
    "cmd": "git reset --hard HEAD",
    "desc": "Безвозвратно удалить все локальные незакоммиченные правки и откатить файлы к последнему коммиту",
    "flags": [
      "--hard : жёсткий сброс рабочей директории и индекса"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: git reset --hard HEAD (Безвозвратно удалить все локальные незакоммиченные правки и откатить файлы к последнему коммиту)",
    "flags_en": [
      "--hard : жёсткий сброс рабочей директории и индекса"
    ]
  },
  {
    "id": 610,
    "cat": "Git и Docker",
    "cmd": "git clean -fd",
    "desc": "Удалить все неотслеживаемые (новые) файлы и папки, которых нет в репозитории Git",
    "flags": [
      "-f : принудительное удаление файлов",
      "-d : также удалять пустые и неотслеживаемые папки"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: git clean -fd (Удалить все неотслеживаемые (новые) файлы и папки, которых нет в репозитории Git)",
    "flags_en": [
      "-f : принудительное удаление файлов",
      "-d : также удалять пустые и неотслеживаемые папки"
    ]
  },
  {
    "id": 611,
    "cat": "Git и Docker",
    "cmd": "git fetch --all --prune",
    "desc": "Скачать свежую информацию обо всех ветках с удалённого сервера и удалить ссылки на удалённые там ветки",
    "flags": [
      "--all : опросить все удалённые репозитории",
      "--prune : подчистить устаревшие ветки"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: git fetch --all --prune (Скачать свежую информацию обо всех ветках с удалённого сервера и удалить ссылки на удалённые там ветки)",
    "flags_en": [
      "--all : опросить все удалённые репозитории",
      "--prune : подчистить устаревшие ветки"
    ]
  },
  {
    "id": 612,
    "cat": "Git и Docker",
    "cmd": "git diff {branch_a}..{branch_b} --stat",
    "desc": "Показать сводку изменённых файлов и количество добавленных/удалённых строк между двумя ветками",
    "flags": [
      "--stat : краткая статистика изменений по файлам без полного текста кода"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: git diff {branch_a}..{branch_b} --stat (Показать сводку изменённых файлов и количество добавленных/удалённых строк между двумя ветками)",
    "flags_en": [
      "--stat : краткая статистика изменений по файлам без полного текста кода"
    ]
  },
  {
    "id": 613,
    "cat": "Git и Docker",
    "cmd": "docker ps -a",
    "desc": "Показать список всех контейнеров Docker (как запущенных, так и остановленных) с их ID и портами",
    "flags": [
      "-a : вывести все контейнеры, включая остановленные (Exited)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: docker ps -a (Показать список всех контейнеров Docker (как запущенных, так и остановленных) с их ID и портами)",
    "flags_en": [
      "-a : вывести все контейнеры, включая остановленные (Exited)"
    ]
  },
  {
    "id": 614,
    "cat": "Git и Docker",
    "cmd": "docker exec -it {container} /bin/sh",
    "desc": "Открыть интерактивный терминал внутри работающего контейнера (используй /bin/bash, если установлен)",
    "flags": [
      "-i : интерактивный режим (stdin)",
      "-t : выделить псевдо-терминал (TTY)"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: docker exec -it {container} /bin/sh (Открыть интерактивный терминал внутри работающего контейнера (используй /bin/bash, если установлен))",
    "flags_en": [
      "-i : интерактивный режим (stdin)",
      "-t : выделить псевдо-терминал (TTY)"
    ]
  },
  {
    "id": 615,
    "cat": "Git и Docker",
    "cmd": "docker logs -f --tail {lines} {container}",
    "desc": "Смотреть логи работающего контейнера в реальном времени с ограничением истории",
    "flags": [
      "-f : следить за выводом логов в реальном времени",
      "--tail : показать последние N строк"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: docker logs -f --tail {lines} {container} (Смотреть логи работающего контейнера в реальном времени с ограничением истории)",
    "flags_en": [
      "-f : следить за выводом логов в реальном времени",
      "--tail : показать последние N строк"
    ]
  },
  {
    "id": 616,
    "cat": "Git и Docker",
    "cmd": "docker run -d --name {name} -p {host_port}:{container_port} --restart unless-stopped {image}",
    "desc": "Запустить новый контейнер в фоне с пробросом порта и автоматическим перезапуском при сбое или ребуте",
    "flags": [
      "-d : запуск в фоновом режиме (detached)",
      "-p : проброс порта Хост:Контейнер",
      "--restart unless-stopped : автозапуск"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: docker run -d --name {name} -p {host_port}:{container_port} --restart unless-stopped {image} (Запустить новый контейнер в фоне с пробросом порта и автоматическим перезапуском при сбое или ребуте)",
    "flags_en": [
      "-d : запуск в фоновом режиме (detached)",
      "-p : проброс port Хост:Контейнер",
      "--restart unless-stopped : автозапуск"
    ]
  },
  {
    "id": 617,
    "cat": "Git и Docker",
    "cmd": "docker compose up -d --build",
    "desc": "Пересобрать образы и запустить в фоне все сервисы, описанные в файле docker-compose.yml",
    "flags": [
      "-d : запуск в фоне",
      "--build : принудительно пересобрать образы перед запуском"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: docker compose up -d --build (Пересобрать образы и запустить в фоне все сервисы, описанные в файле docker-compose.yml)",
    "flags_en": [
      "-d : запуск в фоне",
      "--build : принудительно пересобрать образы перед запуском"
    ]
  },
  {
    "id": 618,
    "cat": "Git и Docker",
    "cmd": "docker compose down",
    "desc": "Остановить и удалить контейнеры и сети проекта Docker Compose (тома с данными сохраняются)",
    "flags": [
      "-v : добавить этот флаг, если нужно также удалить подключённые тома (volumes) с базами"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: docker compose down (Остановить и удалить контейнеры и сети проекта Docker Compose (тома с данными сохраняются))",
    "flags_en": [
      "-v : добавить этот флаг, если нужно также удалить подключённые тома (volumes) с базами"
    ]
  },
  {
    "id": 619,
    "cat": "Git и Docker",
    "cmd": "docker compose logs -f {service}",
    "desc": "Смотреть логи конкретного сервиса из стека Docker Compose в реальном времени",
    "flags": [
      "-f : непрерывный поток логов (выход — Ctrl+C)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: docker compose logs -f {service} (Смотреть логи конкретного сервиса из стека Docker Compose в реальном времени)",
    "flags_en": [
      "-f : непрерывный поток логов (выход — Ctrl+C)"
    ]
  },
  {
    "id": 620,
    "cat": "Git и Docker",
    "cmd": "docker stats --no-stream",
    "desc": "Показать моментальный снимок потребления CPU, оперативной памяти и сети всеми контейнерами",
    "flags": [
      "--no-stream : вывести таблицу один раз и выйти (без флагa обновляется постоянно)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: docker stats --no-stream (Показать моментальный снимок потребления CPU, оперативной памяти и сети всеми контейнерами)",
    "flags_en": [
      "--no-stream : вывести таблицу один раз и выйти (без флагa обновляется постоянно)"
    ]
  },
  {
    "id": 621,
    "cat": "Git и Docker",
    "cmd": "docker images",
    "desc": "Показать список всех локально скачанных и собранных образов Docker и их размер на диске",
    "flags": [
      "images : таблица репозиториев, тегов, ID и размеров образов"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: docker images (Показать список всех локально скачанных и собранных образов Docker и их размер на диске)",
    "flags_en": [
      "images : таблица репозиториев, тегов, ID и размеров образов"
    ]
  },
  {
    "id": 622,
    "cat": "Git и Docker",
    "cmd": "docker cp \"{host_path}\" {container}:\"{container_path}\"",
    "desc": "Скопировать файл или папку с компьютера внутрь контейнера (поменяй аргументы местами для копирования наружу)",
    "flags": [
      "docker cp : обмен файлами между хостом и файловой системой контейнера"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: docker cp \"{host_path}\" {container}:\"{container_path}\" (Скопировать файл или папку с компьютера внутрь контейнера (поменяй аргументы местами для копирования наружу))",
    "flags_en": [
      "docker cp : обмен файлами между хостом и файловой системой контейнера"
    ]
  },
  {
    "id": 623,
    "cat": "Git и Docker",
    "cmd": "docker inspect --format='{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' {container}",
    "desc": "Быстро узнать внутренний IP-адрес контейнера в сети Docker без просмотра длинного JSON",
    "flags": [
      "--format : Go-шаблон для извлечения конкретного поля из конфигурации контейнера"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: docker inspect --format='{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' {container} (Быстро узнать внутренний IP-адрес контейнера в сети Docker без просмотра длинного JSON)",
    "flags_en": [
      "--format : Go-шаблон для извлечения конкретного поля из конфигурации контейнера"
    ]
  },
  {
    "id": 624,
    "cat": "Git и Docker",
    "cmd": "docker system df",
    "desc": "Показать, сколько гигабайт на диске занимают образы, контейнеры, тома и кэш сборки Docker",
    "flags": [
      "system df : сводка дискового пространства, занятого Docker"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: docker system df (Показать, сколько гигабайт на диске занимают образы, контейнеры, тома и кэш сборки Docker)",
    "flags_en": [
      "system df : сводка дискового пространства, занятого Docker"
    ]
  },
  {
    "id": 625,
    "cat": "Git и Docker",
    "cmd": "docker system prune -af",
    "desc": "Глобальная очистка: удалить все остановленные контейнеры, неиспользуемые сети, кэш и все образы без запущенных контейнеров",
    "flags": [
      "-a : удалить все неиспользуемые образы (не только висячие dangling)",
      "-f : без подтверждения"
    ],
    "danger": true,
    "fav": false,
    "desc_en": "Execute: docker system prune -af (Глобальная очистка: удалить все остановленные контейнеры, неиспользуемые сети, кэш и все образы без запущенных контейнеров)",
    "flags_en": [
      "-a : удалить все неиспользуемые образы (не только висячие dangling)",
      "-f : без подтверждения"
    ]
  },
  {
    "id": 626,
    "cat": "Git и Docker",
    "cmd": "git stash push -m '{message}'",
    "desc": "Временно спрятать незакоммиченные изменения в карман (stash) с понятной подписью",
    "desc_en": "Temporarily stash uncommitted changes with a descriptive message",
    "flags": [
      "push -m : сохранить текущие правки с комментарием"
    ],
    "flags_en": [
      "push -m : save working changes with message"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 627,
    "cat": "Git и Docker",
    "cmd": "git stash pop",
    "desc": "Вернуть последние спрятанные изменения из stash обратно в рабочую папку и удалить их из кармана",
    "desc_en": "Apply the latest stashed changes back to working tree and drop from stash",
    "flags": [
      "pop : применить и удалить верхнюю запись stash"
    ],
    "flags_en": [
      "pop : apply and remove top stash entry"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 628,
    "cat": "Git и Docker",
    "cmd": "git reset --soft HEAD~1",
    "desc": "Отменить последний коммит, но сохранить все изменённые файлы в индексе (staged)",
    "desc_en": "Undo the last commit while keeping all changes staged",
    "flags": [
      "--soft : не трогать файлы и индекс",
      "HEAD~1 : на один коммит назад"
    ],
    "flags_en": [
      "--soft : keep working tree and index intact",
      "HEAD~1 : one commit back"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 629,
    "cat": "Git и Docker",
    "cmd": "git reset --hard HEAD",
    "desc": "Полностью сбросить все локальные несохранённые изменения до последнего коммита",
    "desc_en": "Discard all uncommitted local changes and reset working tree to HEAD",
    "flags": [
      "--hard : безвозвратно перезаписать рабочие файлы"
    ],
    "flags_en": [
      "--hard : irreversibly discard working directory changes"
    ],
    "danger": true,
    "fav": true
  },
  {
    "id": 630,
    "cat": "Git и Docker",
    "cmd": "git cherry-pick {commit_hash}",
    "desc": "Точечно перенести один конкретный коммит из другой ветки в текущую",
    "desc_en": "Apply changes from a specific commit onto the current branch",
    "flags": [
      "commit_hash : короткий или полный хеш нужного коммита"
    ],
    "flags_en": [
      "commit_hash : short or full SHA hash of target commit"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 631,
    "cat": "Git и Docker",
    "cmd": "git tag -a v{version} -m 'Release v{version}'",
    "desc": "Создать аннотированный релизный тег версии для сборки на GitHub",
    "desc_en": "Create an annotated release version tag for GitHub releases",
    "flags": [
      "-a : аннотированный тег",
      "-m : описание релиза"
    ],
    "flags_en": [
      "-a : annotated tag",
      "-m : tag annotation message"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 632,
    "cat": "Git и Docker",
    "cmd": "git push origin --tags",
    "desc": "Отправить все локальные теги версий на удалённый сервер GitHub",
    "desc_en": "Push all local version tags to the remote GitHub repository",
    "flags": [
      "--tags : отправить все теги"
    ],
    "flags_en": [
      "--tags : push all refs under refs/tags"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 633,
    "cat": "Git и Docker",
    "cmd": "git diff --stat",
    "desc": "Показать сводку изменённых файлов и количество добавленных/удалённых строк",
    "desc_en": "Show summary of changed files with inserted and deleted line counts",
    "flags": [
      "--stat : компактная статистика изменений"
    ],
    "flags_en": [
      "--stat : generate diffstat summary"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 634,
    "cat": "Git и Docker",
    "cmd": "git clean -fd",
    "desc": "Удалить все неотслеживаемые новые файлы и пустые папки из репозитория",
    "desc_en": "Remove all untracked files and directories from the working tree",
    "flags": [
      "-f : принудительно",
      "-d : включая неотслеживаемые папки"
    ],
    "flags_en": [
      "-f : force removal",
      "-d : remove untracked directories too"
    ],
    "danger": true,
    "fav": false
  },
  {
    "id": 635,
    "cat": "Git и Docker",
    "cmd": "git remote -v",
    "desc": "Показать адреса всех привязанных удалённых репозиториев (origin)",
    "desc_en": "Display URLs of all configured remote repositories",
    "flags": [
      "-v : показать URL для fetch и push"
    ],
    "flags_en": [
      "-v : show fetch and push URLs"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 636,
    "cat": "Git и Docker",
    "cmd": "docker ps -a --format 'table {{.Names}}\\t{{.Status}}\\t{{.Ports}}'",
    "desc": "Вывести аккуратную таблицу всех Docker-контейнеров, их статусов и проброшенных портов",
    "desc_en": "Display a clean table of all Docker containers, statuses, and exposed ports",
    "flags": [
      "-a : показать и остановленные контейнеры",
      "--format : пользовательский шаблон таблицы"
    ],
    "flags_en": [
      "-a : include stopped containers",
      "--format : custom table template"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 637,
    "cat": "Git и Docker",
    "cmd": "docker exec -it {container} /bin/sh",
    "desc": "Открыть интерактивный терминал внутри запущенного Docker-контейнера",
    "desc_en": "Open an interactive shell inside a running Docker container",
    "flags": [
      "-i : интерактивный режим",
      "-t : выделить псевдотерминал (TTY)"
    ],
    "flags_en": [
      "-i : keep STDIN open",
      "-t : allocate pseudo-TTY"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 638,
    "cat": "Git и Docker",
    "cmd": "docker logs -f --tail {lines} {container}",
    "desc": "Смотреть живые логи Docker-контейнера в реальном времени",
    "desc_en": "Follow live stdout/stderr logs of a Docker container",
    "flags": [
      "-f : следить за новыми строками",
      "--tail : показать последние N строк"
    ],
    "flags_en": [
      "-f : follow log output",
      "--tail : number of lines from end"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 639,
    "cat": "Git и Docker",
    "cmd": "docker compose up -d --build",
    "desc": "Пересобрать образы и запустить все сервисы из docker-compose.yml в фоновом режиме",
    "desc_en": "Rebuild images and start all Docker Compose services in detached mode",
    "flags": [
      "-d : запуск в фоне (detached)",
      "--build : принудительно пересобрать образы"
    ],
    "flags_en": [
      "-d : detached background mode",
      "--build : rebuild images before starting"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 640,
    "cat": "Git и Docker",
    "cmd": "docker compose down -v",
    "desc": "Остановить и удалить контейнеры, сети и тома (volumes) проекта Docker Compose",
    "desc_en": "Stop and remove containers, networks, and named volumes of a Compose stack",
    "flags": [
      "-v : удалить привязанные тома с данными"
    ],
    "flags_en": [
      "-v : remove named volumes declared in Compose"
    ],
    "danger": true,
    "fav": false
  },
  {
    "id": 641,
    "cat": "Git и Docker",
    "cmd": "docker system prune -af",
    "desc": "Очистить все неиспользуемые образы, остановленные контейнеры и кэш сборки Docker",
    "desc_en": "Remove all unused Docker images, stopped containers, networks, and build cache",
    "flags": [
      "-a : удалить все образы без запущенных контейнеров",
      "-f : без подтверждения"
    ],
    "flags_en": [
      "-a : remove all unused images",
      "-f : do not prompt for confirmation"
    ],
    "danger": true,
    "fav": true
  },
  {
    "id": 642,
    "cat": "Git и Docker",
    "cmd": "docker stats --no-stream",
    "desc": "Показать мгновенное потребление CPU, RAM и сети каждым запущенным контейнером",
    "desc_en": "Display a snapshot of CPU, RAM, and network usage for running containers",
    "flags": [
      "--no-stream : вывести текущий срез и выйти"
    ],
    "flags_en": [
      "--no-stream : disable streaming and print single snapshot"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 643,
    "cat": "Git и Docker",
    "cmd": "docker build -t {image_name}:{tag} .",
    "desc": "Собрать Docker-образ из Dockerfile в текущей папке с заданным именем и тегом",
    "desc_en": "Build a Docker image from Dockerfile in current directory with name and tag",
    "flags": [
      "-t : задать имя и тег образа"
    ],
    "flags_en": [
      "-t : name and optionally tag the image"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 644,
    "cat": "Git и Docker",
    "cmd": "docker cp {container}:'{container_path}' '{local_path}'",
    "desc": "Скопировать файл или папку из Docker-контейнера на хост-машину",
    "desc_en": "Copy files or folders from a Docker container to the host filesystem",
    "flags": [
      "docker cp : двустороннее копирование файлов хост <-> контейнер"
    ],
    "flags_en": [
      "docker cp : copy files between container and host"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 645,
    "cat": "Git и Docker",
    "cmd": "docker inspect --format='{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' {container}",
    "desc": "Узнать внутренний IP-адрес работающего Docker-контейнера",
    "desc_en": "Get the internal IP address of a running Docker container",
    "flags": [
      "--format : извлечь только IP-адрес из JSON-описания"
    ],
    "flags_en": [
      "--format : extract IP address using Go template"
    ],
    "danger": false,
    "fav": false
  }
);
