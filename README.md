# Qivo

Ежедневник для Android: один шаг на две минуты, задачи, расписание, расходы. Работает без интернета.

- `www/` — само приложение
- `android/` — проект Android (идентификатор `kz.qivo.app`, Android 7 и новее)
- `docs/` — версия по ссылке для GitHub Pages: установка на главный экран, работа без интернета
- `.github/workflows/build.yml` — сборка. Готовый APK лежит во вкладке Actions, раздел Artifacts, `qivo-test-apk`

Файл для Google Play собирается, когда в секретах репозитория заданы `KEYSTORE_BASE64`, `KEYSTORE_PASSWORD` и `KEY_ALIAS`.
