# Gladiator — bonusy ścieżki

Źródło: **Warcraft RPG 10.1.0.pdf, str. 59**, odczytana bezpośrednio z PDF. Decyzje użytkownika 1–5 z tej sesji mają pierwszeństwo przed propozycjami implementacji.

## Wdrożenie

`assets/gladiator.js` / `WarcraftGladiator`, klasyczny defer po `rycerz.js`, przed `app.js`. Bez nowego panelu, rejestru przeciwników i nowych pól zapisu. Ulubieniec Tłumu używa istniejącego walidowanego `castingTurns.uses['gladiator:crowd']`; wybory ścieżki i Cech zachowują dotychczasowe ID i mechanizm `WarcraftPaths`.

| Bonus | Obsługa |
|---|---|
| Zawodowiec / Niewolnik / Awanturnik | Dotychczasowe automatyczne Cechy i granty rang 2 zachowane i objęte testami. |
| Specjalizacja: Miecze | Przy aktywnych samych mieczach: `4 + floor(WS/20)` do Parady i Uniku. Działa dla jednego lub dwóch mieczy, także pojedynczego dwuręcznego; aktywna tarcza lub inny przedmiot w dłoni wyłącza warunek. |
| Specjalizacja: Młoty / Topory / Broń Drzewcowa | Przypomnienia przy profilu właściwej broni: penetracja +1; 200% przy trafieniu 01–08; zasięg 2,5 j. bez przeszkód i istot pomiędzy. Nie zmieniają obrażeń ani cudzych parametrów. |
| Specjalizacja: Tarcze | Aktywna tarcza: +1 Pancerza i +5 do istniejącej szansy Bloku. Brak obejścia Podstaw Obrony Wojownika, nieaktywna tarcza nie daje premii. |
| Specjalizacja: Bliźniacze Ostrza | **Wyłącznie Bierne**, bez pytań o ręce/trafienia, dodatkowego przycisku, ataku lub liczników. Decyzja użytkownika 1. |
| Specjalizacja: Wielkie Ostrze | Pojedyncza aktywna broń wręcz trzymana dwuręcznie zmienia obrażenia Heroicznego Ciosu na `1d10 + STR/10`. Para z Uściskiem Giganta nie spełnia warunku. |
| Ulubieniec Tłumu | Dowolny **udany Okrzyk** daje jedną niekumulowaną premię `floor(CHA/10)` do obrażeń następnego trafionego ataku podstawowego lub Szarży. W profilu ataku i Aktywnych efektach. Istniejąca deklaracja ataku / Szarży pyta o trafienie niezniweczone reakcją; chybienie zachowuje premię, potwierdzenie trafienia zużywa ją. Bez nowych zgłoszeń. Premia zachowana przez tury i reload, kończy się wraz z walką lub utratą perku. Strzał podstawowy jej nie zużywa. |
| Poziom 11 — Cechy / Życie | Dotychczasowy wybór dwóch różnych opcji: +2 wybranej Cechy, −1 maksimum Życia/+5 wybranej Cechy i +4 CHA. Bez trwałego dopisywania do ręcznych pól Cech. |
| Poziom 11 — początkowy Gniew | Według decyzji użytkownika 4 **„Koniec walki” ustawia Gniew na 1**, nie dodaje 1 do pozostałego. Z uwzględnieniem maksimum (przy maksimum 0 pozostaje 0). Ponowne kliknięcie nie kumuluje punktów. Sam „Upływ czasu” nie ustawia 1. Brak nowego przycisku początku walki. |
| Mistrz Areny | W Biernych stale widoczny wyliczony promień `max(2,5; 8 − CHA/10)` j. Na koniec tury walki pytanie o jedynego wroga w tym promieniu; zatwierdzenie daje +1 Gniewu, do maksimum. Działa niezależnie od zwykłego +1 Gniewu na początku następnej tury. Brak pytania w upływie czasu poza walką. +6 przeciw właściwemu wrogowi tylko przypomniane, bez automatycznej zmiany szans. |
| Poziom 16 — +2 STR/+2 CHA | Dotychczasowe automatyczne premie zachowane. |
| Ostrze Gniewu | Jedna aktywna broń wręcz (tarcza nie jest drugą bronią): zaakceptowana deklaracja ataku podstawowego przywraca dodatkowy 1 Gniewu do maksimum. −10 do Parady przeciwnika przypomniane przy profilu i zgłoszeniu, bez modyfikacji cudzej karty. Strzał nie generuje tej premii. |
| Rozdzierające Uderzenia | **Wyłącznie Bierne**, bez śledzenia penetracji, trafień, celów, kumulacji i dodatkowych pytań. Decyzja użytkownika 5. |

## Kontrakty i granice

- Koszty czasu, Kondycji, limity akcji i wyjątki MG pozostają w istniejących mechanizmach. Odrzucenie deklaracji przed opłaceniem nie zużywa Ulubieńca Tłumu i nie generuje Gniewu Ostrza Gniewu.
- Odpowiedź „nie” w pytaniu o trafienie nie cofa zaakceptowanej i opłaconej próby ataku. Zachowuje jedynie premię Ulubieńca Tłumu.
- Rzeczywiste kości i obrażenia celu rozliczane przy stole. Nie dodano automatyki Bliźniaczych Ostrzy ani penetracji mimo ich obecności w katalogu.
- `calculate()` pozostaje bez zmian stanu; premie zależą od aktywnej ścieżki, wybranych perków i aktywnego wyposażenia. Ręczne nadpisania obrażeń w Podsumowaniu zachowują pierwszeństwo.
- Nie zmieniano Rycerza, PDF, HANDOFF, klucza localStorage ani rzeczywistego profilu gracza. Brak instalacji zależności, budowania i publikacji Cloudflare.

## Weryfikacja

`gladiator`: **59 sprawdzeń mechanik** i test UI: widoczny promień w Biernych, faktyczne rzucenie Okrzyku, chybienie/trafienie, pytanie na koniec tury, ustawienie Gniewu przez „Koniec walki”, zapis/reload i mobile 390 px.

Końcowy zestaw **10/10 PASS**:

```powershell
node narzedzia-pages/regresja.cjs gladiator knight warrior-inputs warrior-inputs-ui time-passage action-types turn-budget summary-edits startup struktura
```

Testy przez wspólny runner, TEMP/TMP/TMPDIR w `.tmp/testy` na D:. To wybrany zestaw, nie pełna kolekcja testów projektu.
