window.EXTERNAL_COMMANDS.push(
  {
    "id": 701,
    "cat": "Python и Node CLI",
    "cmd": "python -m venv {venv_name}",
    "desc": "Создать изолированное виртуальное окружение Python в указанной папке (обычно .venv или venv)",
    "flags": [
      "-m venv : запуск встроенного модуля создания виртуального окружения"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: python -m venv {venv_name} (Создать изолированное виртуальное окружение Python в указанной папке (обычно .venv или venv))",
    "flags_en": [
      "-m venv : запуск встроенного модуля создания виртуального окружения"
    ]
  },
  {
    "id": 702,
    "cat": "Python и Node CLI",
    "cmd": "{venv_name}\\Scripts\\activate",
    "desc": "Активировать виртуальное окружение Python в командной строке Windows (для Linux/macOS: source venv/bin/activate)",
    "flags": [
      "deactivate : команда для выхода из активированного окружения"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: {venv_name}\\Scripts\\activate (Активировать виртуальное окружение Python в командной строке Windows (для Linux/macOS: source venv/bin/activate))",
    "flags_en": [
      "deactivate : команда для выхода из активированного окружения"
    ]
  },
  {
    "id": 703,
    "cat": "Python и Node CLI",
    "cmd": "python -m pip install --upgrade pip",
    "desc": "Обновить сам менеджер пакетов pip внутри активного окружения до последней версии",
    "flags": [
      "--upgrade : обновить пакет до новейшей доступной версии"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: python -m pip install --upgrade pip (Обновить сам менеджер пакетов pip внутри активного окружения до последней версии)",
    "flags_en": [
      "--upgrade : обновить пакет до новейшей доступной версии"
    ]
  },
  {
    "id": 704,
    "cat": "Python и Node CLI",
    "cmd": "pip install -r requirements.txt",
    "desc": "Установить все зависимости проекта из файла requirements.txt одной командой",
    "flags": [
      "-r : читать список пакетов и их версий из указанного файла"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: pip install -r requirements.txt (Установить все зависимости проекта из файла requirements.txt одной командой)",
    "flags_en": [
      "-r : читать list packages и их версий из указанного файла"
    ]
  },
  {
    "id": 705,
    "cat": "Python и Node CLI",
    "cmd": "pip freeze > requirements.txt",
    "desc": "Сохранить точный список всех установленных в окружении библиотек и их версий в файл",
    "flags": [
      "freeze : вывести установленные пакеты в формате Имя==Версия"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: pip freeze > requirements.txt (Сохранить точный список всех установленных в окружении библиотек и их версий в файл)",
    "flags_en": [
      "freeze : вывести установленные пакеты в формате Имя==Версия"
    ]
  },
  {
    "id": 706,
    "cat": "Python и Node CLI",
    "cmd": "pip list --outdated",
    "desc": "Показать список установленных библиотек Python, для которых вышли новые версии",
    "flags": [
      "--outdated : сравнить текущие версии с актуальными в PyPI"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: pip list --outdated (Показать список установленных библиотек Python, для которых вышли новые версии)",
    "flags_en": [
      "--outdated : сравнить текущие версии с актуальными в PyPI"
    ]
  },
  {
    "id": 707,
    "cat": "Python и Node CLI",
    "cmd": "pip cache purge",
    "desc": "Полностью очистить локальный кэш скачанных установочных архивов pip для освобождения места",
    "flags": [
      "cache purge : удалить все закэшированные wheel- и tar.gz-файлы"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: pip cache purge (Полностью очистить локальный кэш скачанных установочных архивов pip для освобождения места)",
    "flags_en": [
      "cache purge : удалить все закэшированные wheel- и tar.gz-файлы"
    ]
  },
  {
    "id": 708,
    "cat": "Python и Node CLI",
    "cmd": "pyinstaller --onefile --noconsole \"{script}.py\"",
    "desc": "Собрать Python-скрипт в один автономный исполняемый .exe-файл без всплывающего окна консоли",
    "flags": [
      "--onefile : упаковать всё в один EXE",
      "--noconsole : скрыть чёрное окно терминала (для GUI-программ)",
      "--icon=app.ico : задать иконку"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: pyinstaller --onefile --noconsole \"{script}.py\" (Собрать Python-скрипт в один автономный исполняемый .exe-файл без всплывающего окна консоли)",
    "flags_en": [
      "--onefile : упаковать всё в один EXE",
      "--noconsole : скрыть чёрное окно терминала (для GUI-программ)",
      "--icon=app.ico : задать иконку"
    ]
  },
  {
    "id": 709,
    "cat": "Python и Node CLI",
    "cmd": "python -m http.server {port}",
    "desc": "Мгновенно запустить локальный веб-сервер в текущей папке для раздачи файлов по сети",
    "flags": [
      "-m http.server : встроенный HTTP-сервер Python (по умолчанию порт 8000)",
      "--bind 0.0.0.0 : открыть доступ из локальной сети"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: python -m http.server {port} (Мгновенно запустить локальный веб-сервер в текущей папке для раздачи файлов по сети)",
    "flags_en": [
      "-m http.server : встроенный HTTP-сервер Python (by default port 8000)",
      "--bind 0.0.0.0 : открыть доступ из локальной сети"
    ]
  },
  {
    "id": 710,
    "cat": "Python и Node CLI",
    "cmd": "python -m json.tool \"{input}.json\"",
    "desc": "Проверить синтаксис JSON-файла и вывести его в красивом отформатированном виде с отступами",
    "flags": [
      "-m json.tool : встроенный валидатор и форматировщик JSON"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: python -m json.tool \"{input}.json\" (Проверить синтаксис JSON-файла и вывести его в красивом отформатированном виде с отступами)",
    "flags_en": [
      "-m json.tool : встроенный валидатор и форматировщик JSON"
    ]
  },
  {
    "id": 711,
    "cat": "Python и Node CLI",
    "cmd": "npm init -y",
    "desc": "Быстро инициализировать новый Node.js-проект и создать стандартный файл package.json без вопросов",
    "flags": [
      "-y : принять все настройки по умолчанию"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: npm init -y (Быстро инициализировать новый Node.js-проект и создать стандартный файл package.json без вопросов)",
    "flags_en": [
      "-y : принять все настройки by default"
    ]
  },
  {
    "id": 712,
    "cat": "Python и Node CLI",
    "cmd": "npm install {package_name} --save-dev",
    "desc": "Установить пакет как зависимость только для разработки и сборки (попадёт в devDependencies)",
    "flags": [
      "--save-dev (-D) : пакет нужен только при разработке, но не в финальном продакшене"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: npm install {package_name} --save-dev (Установить пакет как зависимость только для разработки и сборки (попадёт в devDependencies))",
    "flags_en": [
      "--save-dev (-D) : пакет нужен только при разработке, но не в финальном продакшене"
    ]
  },
  {
    "id": 713,
    "cat": "Python и Node CLI",
    "cmd": "npm ci",
    "desc": "Выполнить чистую и быструю установку зависимостей строго по файлу package-lock.json (идеально для сборки)",
    "flags": [
      "ci : clean install — удаляет старую node_modules и ставит точные версии из lock-файла"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: npm ci (Выполнить чистую и быструю установку зависимостей строго по файлу package-lock.json (идеально для сборки))",
    "flags_en": [
      "ci : clean install — удаляет старую node_modules и ставит точные версии из lock-файла"
    ]
  },
  {
    "id": 714,
    "cat": "Python и Node CLI",
    "cmd": "npm outdated",
    "desc": "Проверить, какие пакеты в проекте устарели, и показать текущую, рекомендуемую и последнюю версии",
    "flags": [
      "outdated : аудит версий зависимостей из package.json"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: npm outdated (Проверить, какие пакеты в проекте устарели, и показать текущую, рекомендуемую и последнюю версии)",
    "flags_en": [
      "outdated : аудит версий зависимостей из package.json"
    ]
  },
  {
    "id": 715,
    "cat": "Python и Node CLI",
    "cmd": "npm audit fix",
    "desc": "Просканировать зависимости на известные уязвимости безопасности и автоматически обновить проблемные пакеты",
    "flags": [
      "audit fix : автоматическая установка безопасных патчей зависимостей"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: npm audit fix (Просканировать зависимости на известные уязвимости безопасности и автоматически обновить проблемные пакеты)",
    "flags_en": [
      "audit fix : автоматическая установка безопасных патчей зависимостей"
    ]
  },
  {
    "id": 716,
    "cat": "Python и Node CLI",
    "cmd": "npm cache clean --force",
    "desc": "Принудительно очистить кэш npm при ошибках целостности пакетов или нехватке места",
    "flags": [
      "--force : обязательный флаг для подтверждения очистки кэша"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: npm cache clean --force (Принудительно очистить кэш npm при ошибках целостности пакетов или нехватке места)",
    "flags_en": [
      "--force : обязательный флаг для подтверждения очистки кэша"
    ]
  },
  {
    "id": 717,
    "cat": "Python и Node CLI",
    "cmd": "npx {tool_name} {args}",
    "desc": "Запустить CLI-утилиту или генератор проекта без её глобальной установки в систему (например, npx cap sync)",
    "flags": [
      "npx : скачивает инструмент во временный кэш, выполняет и удаляет"
    ],
    "danger": false,
    "fav": true,
    "desc_en": "Execute: npx {tool_name} {args} (Запустить CLI-утилиту или генератор проекта без её глобальной установки в систему (например, npx cap sync))",
    "flags_en": [
      "npx : скачивает инструмент во временный кэш, выполняет и удаляет"
    ]
  },
  {
    "id": 718,
    "cat": "Python и Node CLI",
    "cmd": "npm list -g --depth=0",
    "desc": "Показать список всех глобально установленных CLI-инструментов Node.js без дерева их подзависимостей",
    "flags": [
      "-g : глобальные пакеты",
      "--depth=0 : только верхний уровень без вложенных библиотек"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: npm list -g --depth=0 (Показать список всех глобально установленных CLI-инструментов Node.js без дерева их подзависимостей)",
    "flags_en": [
      "-g : глобальные пакеты",
      "--depth=0 : только верхний уровень без вложенных библиотек"
    ]
  },
  {
    "id": 719,
    "cat": "Python и Node CLI",
    "cmd": "pm2 start \"{app}.js\" --name \"{app_name}\"",
    "desc": "Запустить Node.js-приложение или бота в фоне под управлением менеджера процессов PM2 с автоперезапуском",
    "flags": [
      "--name : задать удобное имя процессу для управления (pm2 logs, pm2 restart)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: pm2 start \"{app}.js\" --name \"{app_name}\" (Запустить Node.js-приложение или бота в фоне под управлением менеджера процессов PM2 с автоперезапуском)",
    "flags_en": [
      "--name : задать удобное имя processу для управления (pm2 logs, pm2 restart)"
    ]
  },
  {
    "id": 720,
    "cat": "Python и Node CLI",
    "cmd": "pm2 monit",
    "desc": "Открыть интерактивную консоль мониторинга нагрузки CPU, памяти и логов всех процессов PM2",
    "flags": [
      "monit : живая панель мониторинга в терминале (выход — Ctrl+C)"
    ],
    "danger": false,
    "fav": false,
    "desc_en": "Execute: pm2 monit (Открыть интерактивную консоль мониторинга нагрузки CPU, памяти и логов всех процессов PM2)",
    "flags_en": [
      "monit : живая панель мониторинга в терминале (выход — Ctrl+C)"
    ]
  },
  {
    "id": 721,
    "cat": "Python и Node CLI",
    "cmd": "npx http-server '{dir}' -p {port} -c-1",
    "desc": "Мгновенно поднять локальный веб-сервер для любой папки без кэширования",
    "desc_en": "Instantly serve any folder over local HTTP with caching disabled",
    "flags": [
      "-p : номер порта",
      "-c-1 : отключить кэш браузера при разработке"
    ],
    "flags_en": [
      "-p : port number",
      "-c-1 : disable browser caching"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 722,
    "cat": "Python и Node CLI",
    "cmd": "npm outdated",
    "desc": "Проверить, для каких пакетов в package.json вышли свежие версии",
    "desc_en": "Check which installed npm packages have newer versions available",
    "flags": [
      "npm outdated : сравнить текущие, желаемые и последние версии"
    ],
    "flags_en": [
      "npm outdated : compare current, wanted, and latest versions"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 723,
    "cat": "Python и Node CLI",
    "cmd": "npm audit fix",
    "desc": "Автоматически обновить уязвимые зависимости в Node.js проекте",
    "desc_en": "Automatically install compatible updates to fix vulnerable npm dependencies",
    "flags": [
      "audit fix : исправить известные уязвимости безопасности"
    ],
    "flags_en": [
      "audit fix : resolve known security vulnerabilities"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 724,
    "cat": "Python и Node CLI",
    "cmd": "npm cache clean --force",
    "desc": "Принудительно очистить локальный кэш npm при ошибках установки пакетов",
    "desc_en": "Force-clean local npm cache to resolve corrupted package downloads",
    "flags": [
      "--force : обязательный флаг очистки кэша в современных версиях npm"
    ],
    "flags_en": [
      "--force : required flag to purge npm cache"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 725,
    "cat": "Python и Node CLI",
    "cmd": "python3 -m http.server {port} --bind 127.0.0.1",
    "desc": "Запустить встроенный локальный HTTP-сервер на Python 3 в текущей папке",
    "desc_en": "Start built-in local HTTP server using Python 3 in current directory",
    "flags": [
      "--bind 127.0.0.1 : слушать только локальный интерфейс ПК"
    ],
    "flags_en": [
      "--bind 127.0.0.1 : bind to localhost only"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 726,
    "cat": "Python и Node CLI",
    "cmd": "python3 -m json.tool '{input.json}'",
    "desc": "Красиво отформатировать сжатый JSON-файл с отступами и проверить его синтаксис",
    "desc_en": "Pretty-print a minified JSON file and validate its syntax",
    "flags": [
      "-m json.tool : встроенный форматер и валидатор JSON в Python"
    ],
    "flags_en": [
      "-m json.tool : built-in Python JSON formatter and validator"
    ],
    "danger": false,
    "fav": true
  },
  {
    "id": 727,
    "cat": "Python и Node CLI",
    "cmd": "pytest -v -k '{test_name}'",
    "desc": "Запустить Python-тесты с подробным выводом, отфильтровав по имени теста",
    "desc_en": "Run Python pytest suite verbosely filtered by test name expression",
    "flags": [
      "-v : подробный вывод по каждому тесту",
      "-k : фильтр по подстроке имени"
    ],
    "flags_en": [
      "-v : verbose output per test",
      "-k : filter tests by name expression"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 728,
    "cat": "Python и Node CLI",
    "cmd": "pip list --outdated",
    "desc": "Показать все устаревшие Python-библиотеки в текущем виртуальном окружении",
    "desc_en": "List all outdated Python packages in the current environment",
    "flags": [
      "--outdated : вывести установленную и последнюю доступную версии"
    ],
    "flags_en": [
      "--outdated : show installed vs latest available versions"
    ],
    "danger": false,
    "fav": false
  },
  {
    "id": 729,
    "cat": "Python и Node CLI",
    "cmd": "npx kill-port {port}",
    "desc": "Быстро освободить занятый порт (например, 3000 или 8080) без поиска PID вручную",
    "desc_en": "Quickly kill any process occupying a port (e.g. 3000 or 8080)",
    "flags": [
      "kill-port : кроссплатформенное завершение процесса на порту"
    ],
    "flags_en": [
      "kill-port : cross-platform process termination by port"
    ],
    "danger": true,
    "fav": true
  },
  {
    "id": 730,
    "cat": "Python и Node CLI",
    "cmd": "node -e 'console.log(require('crypto').randomBytes(32).toString('hex'))'",
    "desc": "Сгенерировать криптостойкий 64-символьный случайный секретный ключ или токен",
    "desc_en": "Generate a cryptographically strong 64-char random hex secret key",
    "flags": [
      "randomBytes(32) : 256 бит энтропии для API-ключей и JWT"
    ],
    "flags_en": [
      "randomBytes(32) : 256 bits of entropy for API keys and secrets"
    ],
    "danger": false,
    "fav": true
  }
);
