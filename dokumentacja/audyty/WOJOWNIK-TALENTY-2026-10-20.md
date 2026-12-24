# Wojownik — talenty, automatyzacja bez nowych kontrolek

## Późniejsze uzupełnienie — automatyczny Triumf

Na osobne polecenie użytkownika Wojownik otrzymuje teraz automatycznie własny zasób **Triumf** ze wzorem `CHA/5 - 2 + poziom/10` (zdolność Triumf, str. 255). Obowiązuje zwykłe zaokrąglenie silnika wzorów w dół i minimum 0. Początkowa bieżąca wartość to 0; zmiana poziomu/Cech nie odnawia punktów. Istniejącego zasobu o tej nazwie nie duplikujemy ani nie zmieniamy jego wzoru, nazwy, ID lub bieżącej wartości. Krzykacz dolicza +1 jak dotąd. Zmiana klasy nie usuwa zapisanych zasobów. Zachowany limit 30 własnych zasobów; przy zapełnieniu trzeba zwolnić miejsce. To zastępuje poniższą starszą informację o ręcznym dodawaniu licznika.

Źródło: lokalny PDF Warcraft RPG 10.1.0, str. 260 (porównany bezpośredni odczyt PDF i `BOOK.pages.find(p=>p.number===260)`). Użytkownik wybrał **tylko obecne kontrolki**, bez rozszerzenia panelu zdarzeń ani formularzy o nowe potwierdzenia. To ogranicza zakres automatyzacji; nie jest to pełny silnik wszystkich 19 talentów.

## Działające mechanizmy

- **Straszliwy okrzyk:** karta aktywna, darmowy czas, 2 Triumfu, wyliczony zasięg i Strach (0)/(10) według rzeczywistej rangi Zastraszania & Przesłuchiwania. Limit wspólny okrzyków: jeden na turę. Limit 4 tur **na cel pozostaje ręczny**; nie zastępujemy go błędnie globalnym odnowieniem.
- **Tratująca Szarża:** wyliczenie 1d4–4d4, bez wzrostu powyżej poziomu 20; przypomnienie przy zgłoszeniu Szarży. Prosta linia, jednostki i ich reakcje ręczne.
- **Krzykacz:** cztery okrzyki jako granty, refundacja kosztu zwykłych zakupów i zwolnienie miejsca w ograniczonych pulach przez istniejący mechanizm `granted`. Zakupy nie są kasowane; po usunięciu talentu znów kosztują PU. +1 maksimum istniejącego własnego zasobu o nazwie „Triumf”, stałego albo ze wzorem; nie odnawia bieżących punktów. Dla zasobu stałego opcjonalny `warriorBonus` zapobiega kumulowaniu przy odświeżeniu/importowaniu. Nie tworzymy automatycznie nowego licznika; jeśli go brakuje, używa się obecnego „Dodaj zasób”.
- **Bohaterski Wizerunek** i trzy **Specjalizacje:** zachowana dotychczasowa automatyzacja.
- **Utrzymanie Pozycji:** na przejściu do kolejnej tury, jeśli w poprzedniej nie zgłoszono Ruchu ani Szarży, +7 Ochrony do końca obecnej tury; efekt widoczny w istniejącym panelu. Wymaga rzetelnego zgłaszania ruchów. Poruszenie się w turze, w której Ochrona już trwa, nie odbiera jej przed końcem tej tury.
- **Śmiała Szarża:** +3 zasięgu do pierwszej Szarży, konsumowane obecnym zgłoszeniem Szarży; −15 do zniweczenia niedarmową reakcją przypominane przy zgłoszeniu. Koniec walki odnawia pierwszą Szarżę.
- **Smoczy ryk:** wyliczany wzór i przypomnienie Rozbłysku po udanym użyciu okrzyku. Obrażenia i cele ręczne.
- **Empatyczny Gniew:** zachowane +3 po zgłoszeniu nazwanego sojusznika i limit na godzinę na sojusznika.
- **Rozbicie Czaszki:** karta z metadanymi obrażeń, szansy, czasu, braku kosztu i odnowieniem 4 tur. Nie przyznajemy 6 Gniewu za sam sukces rzutu.
- **Triumfalny Okrzyk:** darmowa aktywacja, oczekiwanie na następny okrzyk, zużycie oczekującego efektu przy jego użyciu i godzinne odnowienie. Liczbę celów i odzyskany Triumf wpisuje gracz.
- **Śmiertelnie Spokojny:** darmowa aktywacja, koszty Gniewu 0 do końca tury (także przy porażce), najwyżej jeden Heroiczny Cios w całej tej turze, z uwzględnieniem użycia sprzed aktywacji. Godzinne odnowienie. Efekt widoczny w obecnym panelu.
- **Prawdziwy Berserker:** aktywny Stan Berserkera dodaje `floor(STR/20)` do obrażeń podstawowych wręcz, również bez broni; formularz przyjęcia obrażeń przy rzeczywistej utracie Życia dodaje 2 Gniewu do maksimum. Nie dodaje Gniewu za samą edycję Życia ani za obrażenia całkowicie pochłonięte.
- **Szarże za szarżami:** darmowa aktywacja, oczekująca darmowa Szarża, zużycie przy obecnym zgłoszeniu Szarży, godzinne odnowienie i twardy odstęp 2 tur między aktywacjami (również przy ręcznym wyjątku odnowienia).

## Świadomie ręczne przy obecnym UI

- **Zapas Gniewu:** ustawienie 3 Gniewu na początku walki; nie ma zdarzenia początku walki, nie traktujemy odświeżenia strony jako początku.
- **Heroiczna Szarża:** potwierdzenie sukcesu Szarży i jeden Heroiczny Cios bez Gniewu. Zwykłe zgłoszenie Szarży nie jest sukcesem.
- **Empatyczny Gniew:** wydanie 1 Gniewu na darmowe, pewne Zabezpieczenie Rany i sprawdzenie nieprzytomności celu.
- **Rozbicie Czaszki:** +6 Gniewu po faktycznym zadaniu obrażeń.
- **Drugi oddech:** warunek braku obrażeń, przytomność, rzeczywiste leczenie i wynikające z niego +2 zasięgu okrzyków. Karta przelicza wzór; kolejna tura przypomina zasadę. Samo zwiększenie Życia nie potwierdza tego talentu.
- **Prawdziwy Berserker:** −20 do wszystkich akcji w następnej turze po **próbie** reakcji; obecne kontrolki nie zgłaszają takiej próby bohatera.
- **Szarże za szarżami:** odnowienie za śmierć/utratę przytomności konkretnego celu ostatniej Szarży. Obecne zgłoszenie Szarży nie zbiera nazwy celu, więc nie uznajemy śmierci dowolnego celu za odnowienie. Po spełnieniu warunku można potwierdzić obecny wyjątek odnowienia z MG, przy zachowaniu odstępu 2 tur.
- Straszliwy okrzyk: ograniczenie per cel; Triumfalny Okrzyk: rzeczywista liczba objętych celów; wszystkie obrażenia na cudzych celach, rzuty i leczenie.

## Zapis i czas

Nowe stany używają istniejących `castingTurns.uses` oraz `combatEvents.cooldowns`. Godzinne odnowienia trzech aktywacji Wojownika korzystają z zegara zdarzeń i przetrwają reset licznika tur w `endCombat`; podany czas poza walką je zmniejsza. Nie naprawiano globalnego resetu długich odnowień innych zdolności. Stany walki resetowane jak dotąd. Bez zmiany klucza localStorage, historycznych ID i wersji eksportu. Opcjonalny `extraResources[].warriorBonus` jest zachowywany przez bieżący importer; starsza aplikacja może go nie zachować.

Nowy moduł: `assets/wojownik.js`, klasyczny skrypt defer przed `app.js`. Bez nowych przycisków, dialogów i zakładek. Nie zmieniano PDF ani HANDOFF; bez budowania i publikacji.

## Weryfikacja

`warrior-talents`: 47 asercji modeli oraz rzeczywiste UI Śmiertelnie Spokojnego/Heroicznego Ciosu (także reload), formularza obrażeń i brak nowych przycisków panelu. Obejmuje granty/refundacje, brak odnowienia i kumulacji Triumfu, zmianę talentu, odnowienia przez koniec walki, porażkę przy zerowym koszcie, Ochronę, pierwszą Szarżę, wzory, limity i granice ręcznego rozliczania.

Końcowy przebieg **11/11 PASS**: `warrior-talents class-talent-bonuses companions-tasks-events casting-turns time-passage time-upkeep resource-formulas summary-edits all-specializations ui-qol struktura`. Nie jest to pełna regresja wszystkich testów projektu.

Testy przez `narzedzia-pages/regresja.cjs`, pliki tymczasowe na D: w `.tmp/testy`; bez instalacji zależności i bez rzeczywistych zapisów użytkownika.
