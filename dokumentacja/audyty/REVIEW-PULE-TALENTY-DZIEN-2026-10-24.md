# Review — pule PU, talenty i limity dzienne

Kolejna partia po `REVIEW-EKWIPUNEK-KATALOG-2026-10-24.md`. Bez zmiany zasad, identyfikatorów, zapisu, HANDOFF ani PDF. Bez instalacji, budowania i publikowania wydania.

## Uproszczenia

### `assets/pule-ksiag.js`

- Pełne przeliczenie umiejętności dla zakupionych rang Mistycyzmu odbywa się tylko dla `Zaklinacza Bojowego`. Żadna inna pula nie korzystała z tego wyniku. Nie dodano trwałego cache postaci.
- Przydzielanie zakupów używa lokalnego indeksu aktywnych pul i Set zwykłych zakupów zamiast powtarzanych liniowych wyszukiwań wewnątrz pętli.
- Indeks definicji reguł zbudowany po ich inicjalizacji zastępuje powtarzane wyszukiwanie nazwy nieaktywnej puli.
- Indeksy zachowują **pierwsze** dopasowanie, jak poprzednie `find`; nie zmieniono kolejności zakupów, walidacji, wyjątków grantów, kosztów ani zaokrąglania salda.
- Włączono obsługę Odczarowania Kuźni bezpośrednio do `freeGrants`; usunięto zbędny alias `originalFreeGrants` i zewnętrzną funkcję opakowującą. Zachowano miejsce usuwania duplikatów przed dopisaniem grantu Kuźni.

### `assets/talenty.js`

- `selected` nie tworzy już filtrowanej tablicy wszystkich opcji przed znalezieniem wybranego talentu. Nadal uwzględnia poziom, klasę, ścieżkę i pierwsze dopasowanie. Zachowano zwracanie `null` poniżej poziomu i `undefined` dla braku dopasowania na odblokowanym poziomie.
- `bonuses` odczytuje talenty lokalnie raz, wykorzystując te same wyniki do premii, dodatkowych umiejętności i listy źródeł. Bez utrzymywania cache między wywołaniami.

### `assets/limity-dzienne.js`

- Parser przechowuje ostatni prawidłowy limit zamiast budować tablicę i odczytywać wyłącznie jej ostatni element. Wykluczenia limitów per cel oraz pomijanie niejednoznacznych wzorów pozostają bez zmian.
- Połączono reset dnia i jego funkcję opakowującą. Usunięto alias `resetDay`. Kolejność: Uczta → decyzje Maga → Dziedzic → Panteon → odczyt i czyszczenie użyć → księgi klasowe → posiłki → ładunki Kuźni.
- Nie zastąpiono jawnego nowego dnia upływem 24 godzin. Pozostały te same komunikaty i zakres czyszczonych kluczy.

Przejrzano także Grymuar i reakcje. Nie zmieniano algorytmu wymiany całych zdolności Grymuaru: pętla wyznaczająca osiągalne sumy jest potrzebna do zachowania limitu wymiany i nie powinna być zastępowana zachłannym sumowaniem.

## Weryfikacja

Nowe `pools-review`: **228 porównań** wyników z kodem sprzed refaktoru, dla wszystkich 114 ścieżek w dwóch wariantach. Obejmuje dostępność pul, potwierdzenia warunkowe, wybór księgi, kolejność zakupów, salda, granty, nazwy nieaktywnych pul i premie talentów. Dodatkowo sprawdza brak zbędnego przeliczenia umiejętności oraz natychmiastową reakcję na zmianę poziomu/ścieżki, bez nieaktualnego cache.

Nowe `daily-review`: ostatni właściwy limit, limit zero, wykluczenia per cel, dokładna kolejność siedmiu wywołań resetu, usuwanie również liczników dopisanych przez wcześniejszy hook, zachowanie pozostałych efektów i numeru tury oraz identyczny raport. Test przeszedł również na kopii modułu sprzed zmian.

Nadal zgodne wcześniejsze porównania: 33 stanów zdolności, 192 mechanik Wojownika i 156 wyników wyposażenia/katalogu. W tym samym zestawie warrior-paths-review liczba zewnętrznych wywołań `WarcraftPaths.perks` spadła z **140 298 do 34 691**. To pomiar konkretnego zestawu, nie deklaracja przyspieszenia całej aplikacji w stałej proporcji.

Zaliczone **20 różnych zestawów w kilku przebiegach**: pools-review, daily-review, ability-state-review, warrior-paths-review, class-talent-bonuses, book-access-refunds, class-books-lifecycle, titan-heir, grimoire-special-summons, daily-time, daily-exception, time-passage, time-upkeep, cooking, startup, struktura, all-paths, equipment-review, ability-prerequisites, forge-equipment.

Nie zaliczono:

- `shaman-mastery-growth`: dialog wyposażenia startowego przechwytuje kliknięcie zakładki;
- `forge-cleric`: po wpisaniu wyszukiwania locator przycisku nauki pasuje do 19 elementów.

Obie porażki odtworzono również z trzema modułami sprzed tej partii, przez izolowany preload w `.tmp/review-pule-przed/`; nie zaliczono ich jako poprawnych ani nie zmieniano testów, aby ukryć rozbieżności. `all-paths` nadal zgłasza wcześniejszy nierozwiązany grant Druida „Nieczysty dotyk / Dotyk Natury”.

Nie jest to pełny audyt całej aplikacji ani pełny przebieg wszystkich testów projektu.
