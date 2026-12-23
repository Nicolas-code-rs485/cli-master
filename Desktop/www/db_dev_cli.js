window.EXTERNAL_COMMANDS.push(
  {
    id: 701,
    cat: "Python и Node CLI",
    cmd: "python -m venv {venv_name}",
    desc: "Создать изолированное виртуальное окружение Python в указанной папке (обычно .venv или venv)",
    flags: ["-m venv : запуск встроенного модуля создания виртуального окружения"],
    danger: false,
    fav: true
  },
  {
    id: 702,
    cat: "Python и Node CLI",
    cmd: "{venv_name}\\Scripts\\activate",
    desc: "Активировать виртуальное окружение Python в командной строке Windows (для Linux/macOS: source venv/bin/activate)",
    flags: ["deactivate : команда для выхода из активированного окружения"],
    danger: false,
    fav: true
  },
  {
    id: 703,
    cat: "Python и Node CLI",
    cmd: "python -m pip install --upgrade pip",
    desc: "Обновить сам менеджер пакетов pip внутри активного окружения до последней версии",
    flags: ["--upgrade : обновить пакет до новейшей доступной версии"],
    danger: false,
    fav: false
  },
  {
    id: 704,
    cat: "Python и Node CLI",
    cmd: "pip install -r requirements.txt",
    desc: "Установить все зависимости проекта из файла requirements.txt одной командой",
    flags: ["-r : читать список пакетов и их версий из указанного файла"],
    danger: false,
    fav: true
  },
  {
    id: 705,
    cat: "Python и Node CLI",
    cmd: "pip freeze > requirements.txt",
    desc: "Сохранить точный список всех установленных в окружении библиотек и их версий в файл",
    flags: ["freeze : вывести установленные пакеты в формате Имя==Версия"],
    danger: false,
    fav: true
  },
  {
    id: 706,
    cat: "Python и Node CLI",
    cmd: "pip list --outdated",
    desc: "Показать список установленных библиотек Python, для которых вышли новые версии",
    flags: ["--outdated : сравнить текущие версии с актуальными в PyPI"],
    danger: false,
    fav: false
  },
  {
    id: 707,
    cat: "Python и Node CLI",
    cmd: "pip cache purge",
    desc: "Полностью очистить локальный кэш скачанных установочных архивов pip для освобождения места",
    flags: ["cache purge : удалить все закэшированные wheel- и tar.gz-файлы"],
    danger: false,
    fav: false
  },
  {
    id: 708,
    cat: "Python и Node CLI",
    cmd: "pyinstaller --onefile --noconsole \"{script}.py\"",
    desc: "Собрать Python-скрипт в один автономный исполняемый .exe-файл без всплывающего окна консоли",
    flags: ["--onefile : упаковать всё в один EXE", "--noconsole : скрыть чёрное окно терминала (для GUI-программ)", "--icon=app.ico : задать иконку"],
    danger: false,
    fav: true
  },
  {
    id: 709,
    cat: "Python и Node CLI",
    cmd: "python -m http.server {port}",
    desc: "Мгновенно запустить локальный веб-сервер в текущей папке для раздачи файлов по сети",
    flags: ["-m http.server : встроенный HTTP-сервер Python (по умолчанию порт 8000)", "--bind 0.0.0.0 : открыть доступ из локальной сети"],
    danger: false,
    fav: true
  },
  {
    id: 710,
    cat: "Python и Node CLI",
    cmd: "python -m json.tool \"{input}.json\"",
    desc: "Проверить синтаксис JSON-файла и вывести его в красивом отформатированном виде с отступами",
    flags: ["-m json.tool : встроенный валидатор и форматировщик JSON"],
    danger: false,
    fav: false
  },
  {
    id: 711,
    cat: "Python и Node CLI",
    cmd: "npm init -y",
    desc: "Быстро инициализировать новый Node.js-проект и создать стандартный файл package.json без вопросов",
    flags: ["-y : принять все настройки по умолчанию"],
    danger: false,
    fav: false
  },
  {
    id: 712,
    cat: "Python и Node CLI",
    cmd: "npm install {package_name} --save-dev",
    desc: "Установить пакет как зависимость только для разработки и сборки (попадёт в devDependencies)",
    flags: ["--save-dev (-D) : пакет нужен только при разработке, но не в финальном продакшене"],
    danger: false,
    fav: false
  },
  {
    id: 713,
    cat: "Python и Node CLI",
    cmd: "npm ci",
    desc: "Выполнить чистую и быструю установку зависимостей строго по файлу package-lock.json (идеально для сборки)",
    flags: ["ci : clean install — удаляет старую node_modules и ставит точные версии из lock-файла"],
    danger: false,
    fav: true
  },
  {
    id: 714,
    cat: "Python и Node CLI",
    cmd: "npm outdated",
    desc: "Проверить, какие пакеты в проекте устарели, и показать текущую, рекомендуемую и последнюю версии",
    flags: ["outdated : аудит версий зависимостей из package.json"],
    danger: false,
    fav: false
  },
  {
    id: 715,
    cat: "Python и Node CLI",
    cmd: "npm audit fix",
    desc: "Просканировать зависимости на известные уязвимости безопасности и автоматически обновить проблемные пакеты",
    flags: ["audit fix : автоматическая установка безопасных патчей зависимостей"],
    danger: false,
    fav: false
  },
  {
    id: 716,
    cat: "Python и Node CLI",
    cmd: "npm cache clean --force",
    desc: "Принудительно очистить кэш npm при ошибках целостности пакетов или нехватке места",
    flags: ["--force : обязательный флаг для подтверждения очистки кэша"],
    danger: false,
    fav: false
  },
  {
    id: 717,
    cat: "Python и Node CLI",
    cmd: "npx {tool_name} {args}",
    desc: "Запустить CLI-утилиту или генератор проекта без её глобальной установки в систему (например, npx cap sync)",
    flags: ["npx : скачивает инструмент во временный кэш, выполняет и удаляет"],
    danger: false,
    fav: true
  },
  {
    id: 718,
    cat: "Python и Node CLI",
    cmd: "npm list -g --depth=0",
    desc: "Показать список всех глобально установленных CLI-инструментов Node.js без дерева их подзависимостей",
    flags: ["-g : глобальные пакеты", "--depth=0 : только верхний уровень без вложенных библиотек"],
    danger: false,
    fav: false
  },
  {
    id: 719,
    cat: "Python и Node CLI",
    cmd: "pm2 start \"{app}.js\" --name \"{app_name}\"",
    desc: "Запустить Node.js-приложение или бота в фоне под управлением менеджера процессов PM2 с автоперезапуском",
    flags: ["--name : задать удобное имя процессу для управления (pm2 logs, pm2 restart)"],
    danger: false,
    fav: false
  },
  {
    id: 720,
    cat: "Python и Node CLI",
    cmd: "pm2 monit",
    desc: "Открыть интерактивную консоль мониторинга нагрузки CPU, памяти и логов всех процессов PM2",
    flags: ["monit : живая панель мониторинга в терминале (выход — Ctrl+C)"],
    danger: false,
    fav: false
  }
);


