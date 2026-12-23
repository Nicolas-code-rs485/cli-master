window.EXTERNAL_COMMANDS.push(
  {
    id: 601,
    cat: "Git и Docker",
    cmd: "git status -sb",
    desc: "Показать компактный статус репозитория: текущую ветку и список изменённых или новых файлов",
    flags: ["-s : краткий формат вывода", "-b : показать информацию о ветке и расхождении с сервером"],
    danger: false,
    fav: true
  },
  {
    id: 602,
    cat: "Git и Docker",
    cmd: "git add . && git commit -m \"{message}\"",
    desc: "Добавить все изменённые и новые файлы в индекс и сразу зафиксировать коммит с описанием",
    flags: ["add . : добавить все изменения в текущей папке", "-m : текст сообщения коммита"],
    danger: false,
    fav: true
  },
  {
    id: 603,
    cat: "Git и Docker",
    cmd: "git commit --amend -m \"{new_message}\"",
    desc: "Исправить сообщение последнего коммита или добавить в него забытые файлы (до отправки на сервер)",
    flags: ["--amend : перезаписать самый последний локальный коммит"],
    danger: false,
    fav: false
  },
  {
    id: 604,
    cat: "Git и Docker",
    cmd: "git checkout -b {branch_name}",
    desc: "Создать новую ветку от текущего состояния и сразу переключиться на неё",
    flags: ["-b : создать ветку перед переключением (современный аналог: git switch -c)"],
    danger: false,
    fav: true
  },
  {
    id: 605,
    cat: "Git и Docker",
    cmd: "git log --oneline --graph --all -n {count}",
    desc: "Показать компактную визуальную схему веток и последних коммитов в терминале",
    flags: ["--oneline : каждый коммит в одну строку", "--graph : нарисовать дерево ветвлений", "--all : все ветки"],
    danger: false,
    fav: true
  },
  {
    id: 606,
    cat: "Git и Docker",
    cmd: "git stash push -m \"{note}\"",
    desc: "Временно спрятать незакоммиченные изменения в карман (stash), чтобы переключиться на другую ветку",
    flags: ["push : сохранить текущие правки", "-m : текстовая заметка, чтобы не забыть, что внутри"],
    danger: false,
    fav: true
  },
  {
    id: 607,
    cat: "Git и Docker",
    cmd: "git stash pop",
    desc: "Вернуть последние спрятанные изменения из кармана обратно в рабочую папку и удалить их из stash",
    flags: ["pop : применить изменения и очистить верхнюю запись стека"],
    danger: false,
    fav: false
  },
  {
    id: 608,
    cat: "Git и Docker",
    cmd: "git reset --soft HEAD~1",
    desc: "Отменить последний коммит, но оставить все изменённые файлы в папке и в индексе (безопасный откат)",
    flags: ["--soft : сохранить все правки в staged-состоянии", "HEAD~1 : шаг на 1 коммит назад"],
    danger: false,
    fav: true
  },
  {
    id: 609,
    cat: "Git и Docker",
    cmd: "git reset --hard HEAD",
    desc: "Безвозвратно удалить все локальные незакоммиченные правки и откатить файлы к последнему коммиту",
    flags: ["--hard : жёсткий сброс рабочей директории и индекса"],
    danger: true,
    fav: false
  },
  {
    id: 610,
    cat: "Git и Docker",
    cmd: "git clean -fd",
    desc: "Удалить все неотслеживаемые (новые) файлы и папки, которых нет в репозитории Git",
    flags: ["-f : принудительное удаление файлов", "-d : также удалять пустые и неотслеживаемые папки"],
    danger: true,
    fav: false
  },
  {
    id: 611,
    cat: "Git и Docker",
    cmd: "git fetch --all --prune",
    desc: "Скачать свежую информацию обо всех ветках с удалённого сервера и удалить ссылки на удалённые там ветки",
    flags: ["--all : опросить все удалённые репозитории", "--prune : подчистить устаревшие ветки"],
    danger: false,
    fav: false
  },
  {
    id: 612,
    cat: "Git и Docker",
    cmd: "git diff {branch_a}..{branch_b} --stat",
    desc: "Показать сводку изменённых файлов и количество добавленных/удалённых строк между двумя ветками",
    flags: ["--stat : краткая статистика изменений по файлам без полного текста кода"],
    danger: false,
    fav: false
  },
  {
    id: 613,
    cat: "Git и Docker",
    cmd: "docker ps -a",
    desc: "Показать список всех контейнеров Docker (как запущенных, так и остановленных) с их ID и портами",
    flags: ["-a : вывести все контейнеры, включая остановленные (Exited)"],
    danger: false,
    fav: true
  },
  {
    id: 614,
    cat: "Git и Docker",
    cmd: "docker exec -it {container} /bin/sh",
    desc: "Открыть интерактивный терминал внутри работающего контейнера (используй /bin/bash, если установлен)",
    flags: ["-i : интерактивный режим (stdin)", "-t : выделить псевдо-терминал (TTY)"],
    danger: false,
    fav: true
  },
  {
    id: 615,
    cat: "Git и Docker",
    cmd: "docker logs -f --tail {lines} {container}",
    desc: "Смотреть логи работающего контейнера в реальном времени с ограничением истории",
    flags: ["-f : следить за выводом логов в реальном времени", "--tail : показать последние N строк"],
    danger: false,
    fav: true
  },
  {
    id: 616,
    cat: "Git и Docker",
    cmd: "docker run -d --name {name} -p {host_port}:{container_port} --restart unless-stopped {image}",
    desc: "Запустить новый контейнер в фоне с пробросом порта и автоматическим перезапуском при сбое или ребуте",
    flags: ["-d : запуск в фоновом режиме (detached)", "-p : проброс порта Хост:Контейнер", "--restart unless-stopped : автозапуск"],
    danger: false,
    fav: true
  },
  {
    id: 617,
    cat: "Git и Docker",
    cmd: "docker compose up -d --build",
    desc: "Пересобрать образы и запустить в фоне все сервисы, описанные в файле docker-compose.yml",
    flags: ["-d : запуск в фоне", "--build : принудительно пересобрать образы перед запуском"],
    danger: false,
    fav: true
  },
  {
    id: 618,
    cat: "Git и Docker",
    cmd: "docker compose down",
    desc: "Остановить и удалить контейнеры и сети проекта Docker Compose (тома с данными сохраняются)",
    flags: ["-v : добавить этот флаг, если нужно также удалить подключённые тома (volumes) с базами"],
    danger: false,
    fav: true
  },
  {
    id: 619,
    cat: "Git и Docker",
    cmd: "docker compose logs -f {service}",
    desc: "Смотреть логи конкретного сервиса из стека Docker Compose в реальном времени",
    flags: ["-f : непрерывный поток логов (выход — Ctrl+C)"],
    danger: false,
    fav: false
  },
  {
    id: 620,
    cat: "Git и Docker",
    cmd: "docker stats --no-stream",
    desc: "Показать моментальный снимок потребления CPU, оперативной памяти и сети всеми контейнерами",
    flags: ["--no-stream : вывести таблицу один раз и выйти (без флагa обновляется постоянно)"],
    danger: false,
    fav: false
  },
  {
    id: 621,
    cat: "Git и Docker",
    cmd: "docker images",
    desc: "Показать список всех локально скачанных и собранных образов Docker и их размер на диске",
    flags: ["images : таблица репозиториев, тегов, ID и размеров образов"],
    danger: false,
    fav: false
  },
  {
    id: 622,
    cat: "Git и Docker",
    cmd: "docker cp \"{host_path}\" {container}:\"{container_path}\"",
    desc: "Скопировать файл или папку с компьютера внутрь контейнера (поменяй аргументы местами для копирования наружу)",
    flags: ["docker cp : обмен файлами между хостом и файловой системой контейнера"],
    danger: false,
    fav: false
  },
  {
    id: 623,
    cat: "Git и Docker",
    cmd: "docker inspect --format='{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' {container}",
    desc: "Быстро узнать внутренний IP-адрес контейнера в сети Docker без просмотра длинного JSON",
    flags: ["--format : Go-шаблон для извлечения конкретного поля из конфигурации контейнера"],
    danger: false,
    fav: false
  },
  {
    id: 624,
    cat: "Git и Docker",
    cmd: "docker system df",
    desc: "Показать, сколько гигабайт на диске занимают образы, контейнеры, тома и кэш сборки Docker",
    flags: ["system df : сводка дискового пространства, занятого Docker"],
    danger: false,
    fav: false
  },
  {
    id: 625,
    cat: "Git и Docker",
    cmd: "docker system prune -af",
    desc: "Глобальная очистка: удалить все остановленные контейнеры, неиспользуемые сети, кэш и все образы без запущенных контейнеров",
    flags: ["-a : удалить все неиспользуемые образы (не только висячие dangling)", "-f : без подтверждения"],
    danger: true,
    fav: false
  }
);


