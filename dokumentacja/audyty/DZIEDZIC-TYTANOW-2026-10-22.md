# Mag — Dziedzic Tytanów

Stan: wdrożony rdzeń ścieżki; **nie pełna automatyzacja Darów ani Konstelara**. Pytania do użytkownika poniżej pozostają otwarte. Nie aktualizowano `HANDOFF.md`.

## Źródła

- `HANDOFF.md`: premie od źródeł, brak losowania kości i rejestru przeciwników, niezmienione historyczne ID i klucz zapisu, zwiększenie maksimum bez odnawiania zasobu.
- Bezpośredni odczyt tekstu źródłowego **Warcraft RPG 10.1.0.pdf**, strony **165, 519 i 441**, przez już zainstalowany `pdf-parse`; bez instalowania bibliotek i zmian PDF.
- Porównanie z `PATH_DATA['Mag|Dziedzic Tytanów']`, `WarcraftPaths`, `WarcraftBookPools`, `WarcraftSourceAbilities`, silnikiem rzucania, czasem i talentami. Nie znaleziono wcześniejszych tematycznych decyzji użytkownika o Darach Dziedzica.

## Wcześniejsza implementacja

- Istniały opisy i wybory ścieżki, podstawowe +2 INT/STA/STR, wybór +3 SPT lub STA, trzy wybory z poziomu 8, pojedynczy wybór z poziomu 22.
- Istniała ograniczona pula 4 PU na Moce Tajemne i warunkowa, ręcznie potwierdzana pula 5 PU Kosmosu.
- Istniał darmowy grant pasywy Wywyższenia Konstelara po wyborze perku, ale nie zastępował on silnika zasobów/obrażeń/leczenia.
- Brakowało aktywnej formy, licznika jej czasu i bonusów warunkowych, +5 do Mocy Tajemnych, +2 podstawowych PU od 13 i efektów Ręki Panteonu.

## Wdrożony rdzeń

- Nowy klasyczny skrypt `assets/dziedzic-tytanow.js` / `WarcraftTitanHeir`, przed `app.js`. Opcjonalne walidowane `h.titanHeir`: `active`, `spent`, `pending`, `clock`, `voidTarget`, `castRemaining`. Historyczne ID perków i źródeł bez zmian.
- **Dziedzictwo Magii Tajemnej:** istniejące 4 ograniczone PU zachowane, +5 do liczbowej szansy zdolności z `mage-arcane`. „Pewne” pozostaje pewne. Bez podwójnej puli.
- **Forma Wykuta przez Tytanów:** pewne darmowe Inne, bez kosztu Energii, nie zdejmuje wyposażenia i nie korzysta z profili zwierzęcych. +1 Pancerza, +10 szansy Koncentracji/Wytrzymałości. Odporności wyświetlane jawnie; aplikacja nie ma ogólnego silnika tych stanów, więc ich konsekwencje przy stole są ręczne.
- Dziennie **2 + poziom** tur, wspólny budżet wszystkich wejść i Platyny. Wejście nie pobiera przedwcześnie tury; miniona tura liczona na początku następnej. Wtedy formularz pozostania/wyjścia, wyjście darmowe. Koniec budżetu automatycznie wyłącza formę. Odłożenie decyzji zapisuje ją i blokuje kolejne tury/zdolności/ataki/ruch do rozstrzygnięcia. Samo calculate/render nie pobiera czasu.
- Reload/import/koniec walki nie odnawiają dziennego czasu. Jawny nowy dzień resetuje wykorzystanie. Samo 24 h nie. Upływ czasu poza walką zużywa aktywny czas formy do jego wyczerpania, bez przeskakiwania kosztów przy optymalizowanym upływie czasu.
- **Porządkowanie Świata:** przy pasywie checkbox aktualnej ofensywy przeciw Istocie Pustki. +5 szansy i +1 obrażeń podstawowych ataków/strzałów i zdolności z jawnym polem Obrażenia. Nie jest to rejestr przeciwników ani rozliczanie ich Życia.
- **Perki 8:** Elementium +1 Odporności na Magię w formie; Mithril +1/+2/+3 ruchu w formie. Mimiron/Titanium/Thorium/Prawdziwe Srebro informują o aktywnych odpornościach/aurze; cudzych efektów nie zmieniamy. Platyna ma pewny darmowy przycisk pobierający jedną turę dziennego czasu, także gdy forma jest wyłączona (opis nie wymaga przebywania w niej); dwa rzeczywiste d100 wykonuje gracz.
- **Poziom 13:** +2 podstawowe PU, bez zamiany na zwykłą pulę i bez podwajania przy renderowaniu.
- **Ręka Panteonu od 16:** +1 do jawnego pola Obrażenia zdolności i +4 do zasięgów liczbowych. Nie zwiększa obrażeń ataku/strzału podstawowego. Dotyk/siebie/wzrok/słuch i inne nieliczbowe zasięgi pozostają ręczne do decyzji użytkownika.
- **Złamanie Klątwy Ciała:** po jawnym wyborze od 22 forma jest stale aktywna, +2 Pancerza, +15 Koncentracji/Wytrzymałości, działają wybrane perki formy. Brak odliczania czasu i darmowa Platyna, bez popupu pozostania w formie.
- **Wywyższenie Konstelara:** po jawnym wyborze od 22 automatyczny dostęp do Kosmosu, istniejący darmowy grant i 5 ograniczonych PU, bez dodatkowego potwierdzania niezależnej flagi puli. Zachowano ID puli. **Przebudowa Życia/Energii i iluzji organicznej nie jest wdrożona.** Widoczna nota ostrzega przy pasywie.
- Panel formy przy czasie i wpis w Aktywnych efektach z właściwym źródłem str. 165. Pending wybór można wznowić po reloadzie. Wieloturowa Teleportacja Dziedzica rozlicza dalsze tury pojedynczo z decyzjami formy; odłożenie decyzji zachowuje pozostałe tury i przycisk wznowienia. Naga-Dziedzic obsługuje zarówno decyzje formy, jak i Czarodzieła.

## Integracje

`index.html`, `app.js` (walidacja, obliczenia, odświeżenie, źródła, inicjalizacja i formularze tur), `zdolnosci-pochodzenia.js`, `efekty-zdolnosci.js`, `rzucanie-zdolnosci.js`, `umiejetnosci.js`, `pule-ksiag.js`, `uplyw-czasu.js`, `limity-dzienne.js`, `mag-decyzje.js`, `ludzie-nagi.js` (współdziałanie wieloturowego rzucania), `zdarzenia-walki.js`, `ui-qol.js`.

## Otwarte propozycje i pytania

1. **Dar Panteonu i dodatkowe talenty:** obecny selektor wybiera jeden talent danej klasy/poziomu. Propozycja: oddzielny wybór Tytana przy „Błogosławionym przez Panteon” oraz lista dodatkowych talentów Daru, bez zastępowania normalnych wyborów. Wymaga rozszerzenia aktualnego modelu efektywnych talentów, dostępu i pul (Eonar, Aman’Thul, Khaz’goroth, Golganneth, Aggramar, Norgannon, Sargeras), nie tylko zmiany opisu.
2. **Norgannon:** wszystkie trzy specjalizacje 10 dają trzy dostępy i po 8 PU na III kręgi. Ognisty Pocisk dotychczas korzysta z jednej wybranej specjalizacji. Czy Dar ma aktywować równocześnie wszystkie trzy jego efekty (krytyk Ognia, spowolnienie Mrozu i Energię Tajemnej), czy gracz ma wybierać jeden efekt przy rzucie?
3. **Sargeras — zwroty/pule:** propozycja transakcyjnego popupu ze zwrotem rzeczywiście zapłaconych kosztów do źródłowych pul, bez kasowania zakupów bez potwierdzenia i bez zamieniania ograniczonych PU w zwykłe. Czy po utracie Mocy Tajemnych początkowe 4 PU tej księgi stają się niedostępne, czy użytkownik chce jawnego odstępstwa/przeniesienia na księgi Czarnoksiężnika? Na 22 brak obu standardowych perków — zgodnie z Darami str. 519.
4. **Sargeras — pierwsze obrażenia celu w dniu:** aplikacja nie śledzi przeciwników. Propozycja przycisku zgłoszenia faktycznej pierwszej instancji w dany cel, przypomnienia +2d4 i potwierdzenia gracza zamiast identyfikowania wrogów lub losowania kości. Czy taki zakres automatyki jest akceptowany?
5. **Konstelar:** propozycja zmiany widoku zasobów: brak Życia, nowy wzór Energii ze str. 441, obrażenia z Energii, leczenie 50% do Energii (minimum 1), przełącznik iluzji organicznej za 0,5 tury z karą −10, zablokowane jedzenie/picie/spanie. Przy przemianie zachować obecną Energię, bez bezpłatnego uzupełnienia, i zachować poprzedni stan Życia do odwracalnej zmiany ścieżki. Wymaga objęcia istniejących źródeł leczenia/kosztów własnych, nie tylko zmiany etykiety. Czy użytkownik akceptuje tę rozbudowę UI i sposób zachowania bieżących zasobów?
6. **Ręka Panteonu:** co z nieliczbowymi zasięgami „dotyk”/„siebie”? Propozycja pozostawienia ich bez zmian i automatycznego +4 wyłącznie do zasięgów liczbowych, dopóki użytkownik nie rozstrzygnie tej interpretacji.

Nie wybierano Tytana za gracza, nie przyznawano arbitralnie dodatkowych talentów i nie wykonywano zwrotów PU. Noty w Biernych jawnie wskazują brak automatyki Darów i zasobów Konstelara. Nie traktować tego etapu jako zakończenia całej ścieżki.

## Testy

- `titan-heir`: **34 sprawdzenia rdzenia + UI** wyboru pozostania/wyjścia, odłożenia/reload, źródła efektu i 390 px. Pokrywa koszt i wyczerpanie czasu, jawny dzień, brak resetu po 24 h/końcu walki, czystość obliczeń, Elementium/Mithril/Platynę, stałą formę, progi 13/16/22, pule/grant Kosmosu i utratę ścieżki. Dodatkowo porównanie zoptymalizowanego upływu czasu z pojedynczymi turami i UI przerwania/wznowienia wieloturowego rzucania, ze świadomym pozostaniem/wyjściem. Nie obejmuje niewdrożonych Darów/zasobów Konstelara.
- Pierwsza weryfikacja `titan-heir startup struktura`: **3/3 PASS**.
- Rozszerzony przebieg: **11 testów PASS** przed przerwaniem całego polecenia limitem 120 s przy `all-paths`: `titan-heir`, `mage-decisions`, `mage-books`, `human-naga`, `human-naga-details`, `human-naga-layout`, `naga-diadem-source`, `time-passage`, `time-upkeep`, `daily-time`, `book-access-refunds`. To nie jest zaliczenie przerwanego `all-paths` ani całej kolekcji.
- Po rozszerzeniu nowego testu: `titan-heir startup struktura` **3/3 PASS**, z 34 sprawdzeniami rdzenia. `all-paths` ponowiono oddzielnie z większym limitem: **PASS** (114 ścieżek, 1311 progów, 871 opcji; zachowany znany nierozwiązany grant Dotyku Natury Kaznodziei Xaviusa). Po końcowym uszczelnieniu walidacji pending i porzucania rzucania przy utracie ścieżki: `titan-heir` ponownie **PASS**. Nie jest to jeden pełny przebieg całej kolekcji.
- TEMP/TMP/TMPDIR w `.tmp/testy` na D:, uruchomienie przez `node narzedzia-pages/regresja.cjs ...`. Bez publikacji, builda, nowych zależności i zmian prawdziwego profilu.

### Aktualizacja 2 (2026-10-22) — UI Darów i Konstelara

- Blask Azshary usunięty z listy zdolności mieszanych (`assets/zdolnosci-pochodzenia.js`) — wyświetla się wyłącznie w Aktywnych.
- Dary Panteonu (`assets/panteon-konstelar.js`): dodatkowe talenty Daru rozwinięte na stałe (bez elementu `details`, pełny opis). Wybór Daru dostępny także w „Bonusach ścieżki”, w sekcji Poziom 13 (`#pathTitanGift`), zsynchronizowany z panelem talentów; notka „Automatycznie” wymienia bonusy Cech i pule. Cechy, darmowe zdolności, pule PU i dostępy do ksiąg naliczane automatycznie przez `WarcraftTitanPantheon` (Sargeras: zrefundowane 4 PU ogólne od poziomu 13, +8 PU ogólnych od poziomu 18; bez przycisku pierwszego ciosu. Konstelar: Energia wg str. 441, leczenie 50% Energii, iluzja organiczna −10).
- Sargeras: refundacja 4 PU ogólne od poziomu 13, dodatkowe 4 PU ogólne na poziomie 18 (łącznie +8) — str. 519.
- Wybór talentów Daru także bezpośrednio z „Bonusów ścieżki” (`data-titan-choice`, wymagany poziom ≥ 18): Eonar — talent Druida 5, Khaz’goroth i Golganneth — Mistrzostwa Szamana 10, Sargeras — talent Czarnoksiężnika 10. Wybór zapisuje się w `titanPantheon.choices`, synchronizuje z panelem talentów odblokowuje III krąg właściwej księgi.
- Test `titan-heir` rozszerzony: UI Daru Norgannona (synchronizacja, +5 INT, 3 pule po 8 PU, rozwinięte talenty), refundacja PU Sargerasa ([4,18]→[4,8]), wybór talentu Eonar z „Bonusów ścieżki” (`Druid:5:3` widoczny także w panelu talentów, + III krąg Odnowienia). Obejmuje powyższe scenariusze — **PASS**. Ponownie sprawdzone `startup` i `human-naga` — **PASS**.
