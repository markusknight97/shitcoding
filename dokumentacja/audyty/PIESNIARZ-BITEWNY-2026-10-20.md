# Pieśniarz Bitewny — Bitewny Rytm i Oniemiające Solo (str. 68)

Na polecenie użytkownika opisy tych perków ścieżki Wojownika przeliczają automatycznie szansę na podstawie podanej umiejętności podstawowej i jej bonusu.

## Zakres

- **Bitewny Rytm** (poziom 1): fragment „…ma szansę równą „Odgrywanie i Występy”+10” pokazuje wyliczoną wartość = szansa umiejętności **Odgrywanie & Występy** + 10.
- **Oniemiające Solo** (poziom 21): parametr `[… Szansa: „Odgrywanie i Występy”]` pokazuje wyliczoną szansę bez +10.
- Źródło liczby: tabela Umiejętności — ranga `Odgrywanie & Występy`, cecha (domyślnie CHA) oraz ręczna „Korekta szansy" (`c.skillChances.performance`). Cytat: str. 68; dzień nie odnawia niczego, to wyłącznie wyświetlanie wartości — rzut rozlicza ręcznie (Rytm: akcja Inne/Skupienie; Solo: rzuty Koncentracji wrogów ręcznie).

## Implementacja

- `assets/wzory-zdolnosci.js`:
  - alias nazw umiejętności z „i" zamiast „&" (podręcznikowa pisownia) w liście zmiennych i w `values`, więc `Odgrywanie i Występy` oblicza się jak `Odgrywanie & Występy`;
  - `render` rozwija cudzysłowy podręcznika tylko gdzie to arytmetyka: `„X”+10` oraz tuż po `Szansa:`; w pozostałych miejscach cudzysłów zostaje przy tekście.
- `assets/app.js` (`renderAllPathBonuses`): opis perka odwołujący się do „Odgrywanie i Występy" renderuje się przez `WarcraftAbilityFormulas.render` (wyróżnione wyniki z dymkiem źródła); pozostałe perki bez zmian.
- Bonusy do szans z Awansów talentów/pasywnych nie są brane osobno — `skillChances.performance` je już zawiera (liczy je karta tak jak w tabeli Umiejętności).

## Granice

- Wrogie rzuty na „Koncentrację", liczba celów Rytmu i stany Ogłuszenia pozostają ręczne (brak modelu przeciwników).
- Zdolności z Ksiąg Wojownika i pozostałe perki ścieżki nie zmienione.

## Testy

- Nowy: `narzedzia-pages/bard-rhythm.test.cjs` — wyliczenie w panelu ścieżki dla Bitewnego Rytmu (+10) i Oniemiającego Solo, dymki ze źródłem, brak pageerror.
- Parsowanie i UI: pomocniczy test `wzor-render` w `.tmp/testy` oraz pełny zestaw stabilny **11/11 PASS** (`daily-time daily-exception resource-exception time-passage time-upkeep naaru-action ui-qol casting-turns certain-actions warrior-talents struktura`) i **3/3 PASS** (`resource-formulas help-current summary-customization`).
- Testy `ability-formulas`, `path-abilities`, `path-bonuses`, `casting`, `casting-outcomes` kończą się porażką na istniejących problemach fixturów/konstrukcjach syntetycznych niezależnych od tej zmiany (dialog wyposażenia startowego, brak `name` w obiektach testowych); do weryfikacji przy osobnym porządkowaniu fixturów.
