# Organizacja projektu

- `../HANDOFF.md` — nadrzędne ustalenia i ograniczenia; nie zmieniony podczas porządków.
- `audyty/` — wszystkie wcześniejsze pliki `*-AUDYT.md` i `*-STATUS.md` z katalogu głównego. Odwołania w historycznym handoffie należy czytać z tym prefiksem. Treść audytów zachowana.
- `../index.html` — niezmieniony adres uruchamiania aplikacji offline; `../assets/` — wszystkie skrypty, dane, style i grafiki. Znacznik base w HTML wskazuje ten folder. Podręcznik PDF pozostaje w katalogu głównym.
- `../narzedzia-pages/` — podgląd, testy oraz narzędzia pakowania (pakowanie tylko na osobną prośbę).
- `../narzedzia-aktualizacji/` — aktualizacja danych podręcznika.
- `../Cloudflare-Pages/` — istniejące wydania; nie są źródłem bieżących zmian.
- `../.tmp/testy/` — lokalne pliki tymczasowe nowego uruchamiacza testów.

## Testy bez plików tymczasowych na C:

Z katalogu aplikacji:

```powershell
node narzedzia-pages/regresja.cjs stardust-action time-passage time-upkeep druid-audit
```

Uruchamiacz ustawia TEMP/TMP/TMPDIR procesów testów na `.tmp/testy` w tym projekcie (obecnie D:). Nie pobiera zależności ani przeglądarek. Testy nadal czytają istniejący Playwright na C:. To nie przekierowuje logów/cache samego OpenCode ani danych normalnie używanej przeglądarki.

## Zasady i dane

Źródłem jest Warcraft RPG 10.1.0, lokalny PDF i `BOOK.pages` w `podrecznik.js`. Porządki nie zmieniają interpretacji reguł, identyfikatorów ani formatu zapisu. Karty zapisują się w localStorage przeglądarki, więc fizyczny dysk zależy od położenia jej profilu (zwykle C:).

## Zakres optymalizacji

Filtry katalogu zdolności odczytywane są raz na renderowanie, a dostępne księgi wynikają z jednego zbioru dostępnych zdolności. Nie ma trwałego cache zależnego od postaci. Nie jest to pełny audyt wydajności ani pełne wdrożenie mechanik podręcznika.
