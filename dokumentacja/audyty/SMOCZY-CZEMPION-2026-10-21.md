# Smoczy Czempion — automatyka i pytania

Źródło: Warcraft RPG **10.1.0**, str. **77, 544–545**, tekst w `BOOK.pages`; porównano także statblocki Drzewca i Sadzonek (241–242). Przed zmianami sprawdzono HANDOFF, moduły ścieżek, Paladyna, efektywne opisy, talenty, dostęp do ksiąg i testy. HANDOFF pozostawiono bez zmian.

## Aktualizacja po odpowiedziach użytkownika — bieżące zasady

### Dalsza aktualizacja: Zielony Aspekt i ręczne statblocki

- Po udanym Ciosie Krzyżowca z głównym Zielonym Stadem wyświetlane jest modalne okno z pełnym opisem Aspektu i opcjami: brak krytyka, kryt + 01–40 Drzewiec, 41–60 dwie Sadzonki, 61–100 jedna Sadzonka. Brak krytyka / Escape nie dodaje efektu. Zdolność pozostaje już rzucona i opłacona. Także alternatywny Cios jako Inne otwiera okno. Nie losujemy d100 ani nie naliczamy ponownie ogólnego zgłoszenia krytyka.
- Duchy mają licznik czterech przejść tur: bieżąca bez akcji plus trzy następne tury Paladyna. Sadzonki mają trwały znacznik przebudzenia, przypomnienie i opis bez nieaktualnego Uśpienia.
- Biblioteka statblocków pozwala dodać istoty bez zdolności po osobnym potwierdzeniu zgody MG; bez kosztu lub rezerwacji Energii. Limit 100 aktywnych wpisów; domyślnie bez odnowienia czasowego, zachowywane przy odpoczynku. Nie przyznaje to zdolności bohaterowi.
- Wszystkie aktywne istoty i Zwierzęcy Towarzysz mają edytor docelowych wartości: statystyki, wszystkie Cechy, odczytane szanse umiejętności, obrażenia, czas trwania, nazwa i notatki. Korekty są zachowane przy zapisie i nakładane na wyliczany profil; zmiana maksimum nie odnawia bieżących punktów. Puste pole / reset usuwa korekty. Nadpisania wzorów nie wykonują JS.
- Statblocki renderują prawdziwe listy punktowane; usuwane są separatory działów i końcowy dopisek „Przywoływany przez”. Oryginalny tekst podręcznika pozostaje bez zmian.
- Pewna szansa jest prezentowana bez liczbowych dopisków zarówno w efektywnym opisie, jak i rendererze wzorów.
- Weryfikacja: 6/6 wcześniejszych regresji (companions-tasks-events, grimoire-special-summons, dragon-champion-decisions, dragon-champion, paladin-events, struktura) oraz nowy nature-manual-creatures: PASS, 16 sprawdzeń, w tym modal, zgoda MG, przebudzenie, edycje/zapis, punktory i pewne szanse. Build/publikacja niewykonane.

Ta sekcja zastępuje wcześniejsze pytania i opisaną niżej alternatywę poziomu 1.

### Oba perki i Zionięcie

- **Stado i Uderzenie Aspektu przyznawane razem** na poziomie 1. Tymczasowe odstępstwo sterowane `BOTH_LEVEL_ONE` w `assets/smoczy-czempion.js`; stare wybory i historyczne ID zachowane w zapisie, nie przepisywane. UI nie wymaga już wyboru jednego z tych perków. Nadal trzeba samodzielnie wybrać kolor stada.
- Zielone +10 dotyczy Ciosu Krzyżowca, nie ataku podstawowego. Powiązanie ze zdolnościami leczącej specjalizacji nadal wynika ze Strażników Życia; nie dodano +10 do bazowego ataku.
- **Pomniejsze Zionięcie jest pewne i zadaje obrażenia magiczne**, zgodnie z decyzją użytkownika. Zachowuje koszt 3 Energii, czas 0,5 tury i kości 2d4 / 3d4 od 21.

### Kontrolki poziomu 7

- Opiekun leża i Łuskowana Egida są bierne — bez przypadkowych przycisków rzucania całego opisu. Ich kontrolki widoczne tylko po wybraniu właściwego perku i uzyskaniu poziomu 7; wywołanie metody bez perku również odrzucane.
- **Opiekun leża:** udane rzucenie aktywnej Zdolności (nie Inne) zapisuje jedną możliwość dopłaty w bieżącej turze. Przycisk pobiera 2 Kondycji, zużywa tę możliwość i daje 0,5 tury **wyłącznie na Atak**. Osobny przycisk zgłasza wykorzystanie tego czasu. Nie powiększa ogólnej puli Zdolności; oferty i niewykorzystany dodatkowy czas wygasają ze zmianą tury. Brak Kondycji nie pobiera części kosztu. Nie ma ponownego wydania tej samej oferty.
- Cios Krzyżowca ma **alternatywny rzut jako Inne**, tylko przy Opiekunie leża. Zachowuje własny czas (zwykle 0,5 tury; Prawdziwy Krzyżowiec nadal darmowy) i koszt Energii, ale nie zużywa limitu Zdolności i nie generuje kolejnej oferty Opiekuna. Nie interpretujemy samej zmiany typu akcji jako darmowego czasu.
- **Łuskowana Egida:** osobne, jawne zgłoszenia sukcesu Parady / Bloku / Wytrzymałości. Pierwsze zgłoszenie w turze daje +1 Pancerza, kolejne +1 Odporności na Magię. Pula z danej tury utrzymuje się do końca kolejnej; pule z dwóch sąsiednich tur mogą się przez tę kolejną turę nakładać (+1 Pancerza za każdą turę, w której nastąpił pierwszy sukces). To interpretacja dosłownego ograniczenia „w czasie tury”; nie ma wielokrotnego Pancerza w tej samej turze. Timery i wartości przeżywają zapis/reload. Nie podpinano efektu pod ogólne wyzwalacze reakcji innych klas.

### Niebieskie — katalog i pula wiedzy

- Księga Mrozu I pojawia się w zwykłym katalogu. Moc Tajemna I pojawia się po spełnieniu INT ≥35 i Sztuki Magicznej (3).
- Zamiast zakupu za PU przycisk **Poznaj** zużywa jedno miejsce z osobnej puli `max(0, floor(INT/5)−3)` zdolności. Limit bierze efektywną INT, w tym premie Cech, ale nie wywołuje calculate ze state. Pula i liczba wolnych miejsc widoczne przy budżecie zdolności.
- Cofnięcie **oddaje miejsce, nie PU**. Zachowana kolejność nauki: po spadku INT ostatnio poznane zdolności są nieaktywne bez usuwania; wzrost INT je przywraca. Utrata warunku Tajemnej wyłącza jej zdolności bez kasowania wiedzy. Wymagania poszczególnych zdolności nadal obowiązują.
- Zapis: opcjonalna walidowana lista `pathBonuses['Paladyn|Smoczy Czempion'].knowledge`. Historia otrzymania osobno jak dla innych zdolności. Nowa wiedza nie trafia do zwykłych zakupów ani wydatków PU. Zwykły przycisk zakupu za PU nie służy tej wiedzy; również sztucznie wywołany przycisk jest odrzucany.
- Dawne zakupy PU pozostają z oryginalnym finansowaniem i zwrotem; nie konwertujemy ani nie zwracamy ich automatycznie. Przy duplikacie w imporcie finansowanie PU nie jest jednocześnie liczone jako miejsce wiedzy; dane historyczne zachowane. Darmowe wpisy podlegają dotychczasowym regułom bezpłatnych zdolności, bez kosztu miejsca.
- Nie tworzono panelu trzech Glifów ani automatycznego używania Aspektu — użytkownik w tej odpowiedzi zlecił pulę zdolności w katalogu, nie określił dalszego formularza efektów.

### Smocze Ołtarze

- Checkbox potwierdzenia zadania dostępny od poziomu 19 i wybór nagrody. Bez potwierdzenia nic nie jest przyznawane. Po potwierdzeniu +3 maksimum Energii i Kondycji, bez odnawiania bieżących zasobów.
- **Czempion Porozumienia:** po jednym Błogosławieństwie Postaci każdego Stada (łącznie +3 STA, +1 CHA, +3 SPT, +1 INT, +4 p.p. doświadczenia, +2 p.p. krytyka), obok dotychczasowych premii. Dodatkowe Aspekty opisane przy Ciosie i właściwych leczeniach; osobne jawne kontrolki zużycia dla stad innych niż główne, raz dziennie każde. Zgłoszenie zużywa limit, ale nie rozlicza niepotwierdzonego formularza efektu. Limit przeżywa koniec walki, upływ 24 h i zapis; reset tylko nowym dniem.
- **Zasłużony Sługa:** dodatkowy pakiet obok dotychczasowej rasy/podrasy, bez ich nadpisywania. Gracz wybiera Smocze Pomioty / Drakonidów / Dracthyr i osobno Stado Mocy Aspektów pakietu rasowego. Liczone bazowe +2 STA, Atletyka (1), +5 Koncentracji, Cechy wybranego wariantu i błogosławieństwa rasowe na progach 1/8/15/23. Pomioty otrzymują także +3 Obciążenia i +2 Kondycji z suplementu czworonożnego (542). Drakonidzi dostają 15% bazowego Bloku albo +5% do istniejącego Bloku. Szczególne zdolności i ograniczenia widoczne w opisie nagrody / odziedziczonych zdolnościach; kości redukcji Szaleństwa, premie po Bloku i czynności innych istot nadal ręczne. Rozmiar i wyposażenie nie są automatycznie zmieniane.
- Jeśli postać **już była Smoczym Służebnikiem** przy potwierdzeniu zadania, zamiast ponownego pakietu dostaje +3 zwykłe PU oraz +3 do dwóch wybranych różnych Cech. Fakt wcześniejszej rasy zapamiętany przy potwierdzeniu, nie przeliczany jako nowa nagroda przy każdym renderze. PU są pochodnym bonusem puli, nie dopisywanym do ręcznego extraPU. Duplikat Cechy walidowany; odznaczenie zadania wyłącza nagrody bez kasowania wyborów i leczenia postaci.

### Formularz efektów — wyjaśnienie, jeszcze bez wdrożenia

Chodzi o zgłoszenie rzeczywistego wyzwalacza, nie sam sukces rzucenia Ciosu. Czerwone: opcjonalnie pobrać 1 Energii, leczenie najbliższego rannego sojusznika nadal na jego karcie. Zielone: potwierdzić krytyk i wpisać rzeczywisty d100, aby dodać odpowiedniego Drzewca / przebudzone Sadzonki z timerem. Czarne: zapytać, czy Paladyn jest jednym z dwóch wybranych celów, by tylko wtedy dodać jego +1 Pancerza na 2 tury. Brązowe: po otrzymaniu obrażeń osobna aktywacja własnego leczenia / Osłony z odnowieniem 12 h i skracaniem oczekiwania za kolejne wyzwalacze Aspektu. Nie dodano tego okna ani nie losowano wyników — użytkownik poprosił o doprecyzowanie, nie potwierdził jeszcze tego interfejsu.

Nowy test `dragon-champion-decisions` obejmuje mechanikę i UI osobnej puli, cofanie, spadek INT/rang, zapis, przyznanie obu perków, pewne magiczne Zionięcie, ofertę i ograniczony czas Opiekuna / Inne, Egidę i timery, zadanie, wszystkie warianty dodatkowej rasy i nagrody, odwracalność oraz widok mobilny. Starszy `dragon-champion` zaktualizowano do przyznawania obu perków bez niszczenia historycznych wyborów.

Końcowy zestaw tej aktualizacji: **19/19 PASS** — dragon-champion-decisions (**65 asercji + UI**), dragon-champion (553 + UI), paladin-talent-decisions, paladin-talents, paladin-events, paladin-books, all-paths, all-specializations, ability-prerequisites, book-access-refunds, turn-budget, resource-exception, daily-exception, time-passage, time-upkeep, warrior-inputs, dwarf-paladin-passives, class-talent-bonuses, struktura. Nadal znane ostrzeżenie all-paths o Nieczystym dotyku Druida. Nie uruchamiano całej kolekcji ani builda/publikacji; HANDOFF bez zmian.

## Wdrożone

Nowy klasyczny moduł `assets/smoczy-czempion.js`, jawnie przed `app.js` w `index.html`. Wybór koloru zapisany jako opcjonalne, walidowane `pathBonuses['Paladyn|Smoczy Czempion'].flight`; stare ID perków i format pozostałych wyborów zachowane. Wybór dostępny od poziomu 1, bez wybierania koloru/perku za gracza.

### Błogosławieństwa Postaci

Jeśli wybrano perk **Stado**, jedno błogosławieństwo na poziomach **1, 7, 14, 21**. Tabela str. 544:

| Stado | Każde błogosławieństwo | Łącznie od poziomu 21 |
| --- | --- | --- |
| Czerwone | +1 STA, +1 CHA | +4 STA, +4 CHA |
| Zielone | +2 SPT | +8 SPT |
| Brązowe | +1 SPT, +4 punkty procentowe współczynnika doświadczenia | +4 SPT, +16 p.p. |
| Niebieskie | +1 INT, +2 p.p. krytyka | +4 INT, +8 p.p. krytyka |
| Czarne | +2 STA | +8 STA |

Premie liczone od źródeł przed pochodnymi, bez trwałej edycji ręcznych Cech i bez odnawiania Życia/Energii/Kondycji. Zmiana koloru zastępuje premie; utrata poziomu/ścieżki/perku wyłącza je bez usuwania wyboru.

### Uderzenie Aspektu

- Cios Krzyżowca otrzymuje bierny wpływ wybranego koloru, z **pełnym tekstem właściwego wiersza ze str. 545**, warunkiem rzeczywistego zadania obrażeń i odnośnikiem źródła. Samo rzucenie wzmocnienia nie uruchamia skutków trafienia.
- Dodatkowe wartości są obliczalne w opisie: czerwone leczenie 1d4−1+CHA/20, od poziomu 13 **2d4−1+CHA/20**, zasięg 4+CHA/20, dopłata 1 Energii; brązowe maksymalne leczenie 5+poziom+CHA/5; czarny zasięg 2+STA/20; niebieski limit znanych zaklęć max(0, floor(INT/5)−3) oraz +INT/10% krytyka wyłącznie wzmocnionej akcji (nie całej postaci).
- Zielone **+10 szansy** doliczone do rzutu zdolności aktywującej: Cios Krzyżowca oraz trzy leczenia specjalizacji Światła. Prawdziwy Krzyżowiec pozostawia Cios pewnym, bez dopisywania „pewne +10”. Nie przyznano dodatkowego +10 do samego ataku podstawowego — do doprecyzowania wyzwalacz/rzut.
- Strażnicy Życia (specjalizacja Światła): efekty Aspektu podpięte również do Świętego Światła, Obdarowania Wiarą i Oczyszczenia; opis wyklucza własny cel i wskazuje krytyczny sukces leczenia.
- Obrońcy Azeroth (specjalizacja Ochrony): podpięcie do Modlitwy Obrońcy z wyraźnym wyzwalaczem **uzdrowienia Wiernego Obrońcy**, nie rzucenia Modlitwy; próg co najmniej 2/3 wyniku kości dla efektów krytycznych opisany, nie zgadywany.
- Efekty zależne od celu, rzeczywistego trafienia, kości lub dopłaty pozostają opisane, nie uruchamiają się po samym sukcesie rzucenia.

### Pozostałe jednoznaczne automatyzacje

- **Dziedzictwo Porządku** od 4: +5 UM, +5 Odwagi, +5 do szansy Koncentracji (nie +5 rang). UM policzone przed atakami/bronią i formułami, z zielonym oznaczeniem. Istniejące +2 maksymalnej Energii zachowane.
- **Miecz Smoczych Rodów** od 10 z talentem Pomsty: zgłoszone trafienia Ciosem dodają **2%** krytyka do limitu **8%**, zamiast 1%/4%. Zasób Mocy Pomsty nadal +1 za trafienie, +3 łącznie za krytyczne trafienie; nie zmieniono ceny zdolności. Koniec walki resetuje krytyk, nie Moc Pomsty. Komunikat formularza krytyka podaje właściwe +2%.
- **Świadectwa zeszłych wojen**: istniejący wybór typu celu rozszerzony o Smoka i Żywiołaka. Przeciw tym typom oraz Demonom +5 szansy ataku podstawowego i +3% krytyka wyłącznie takiego ataku. Nie zwiększa krytyka zaklęć ani strzałów i nie nadaje immunitetu na karę Nauk Miłosierdzia Smokom/Żywiołakom. Bez nowego rejestru przeciwników.
- **Pomniejsze Zionięcie**: istniejące rzucanie 0,5 tury / 3 Energii, jawny wzór 2d4+SPT/15, od poziomu 21 **3d4+SPT/15**. Typ pocisk/stożek. Tekst nie podaje szansy ani rodzaju obrażeń — nie zgadywano ich; wynik rzutu gracz nadal potwierdza sam.

## Nierozstrzygnięte — pytania / propozycje

1. **Poziom 1:** PDF i istniejący katalog literalnie każą wybrać **jedno: Stado albo Uderzenie Aspektu**. Zachowano tę zasadę. Kolor można wskazać dla obu wariantów; błogosławieństwa liczy wyłącznie wybrany perk Stado, aktywny efekt Aspektu wyłącznie perk Uderzenie Aspektu. Przy Stado tabela Aspektu jest widoczna przy Ciosie, ale zablokowana z właściwym wyjaśnieniem (bez fałszywej prośby o datę otrzymania). **Czy użytkownik chce zachować alternatywę, czy przyznawać oba perki razem?**
2. **Zgłaszanie Aspektu:** proponowane wspólne okno po faktycznym trafieniu Ciosem / leczeniu właściwego celu: czerwone — opcjonalna dopłata 1 Energii, leczenie obcej karty ręczne; zielone — zgłoszony krytyk i rzeczywisty d100, potem Drzewiec/1 lub 2 przebudzone Sadzonki na trzy kolejne tury; czarne — jawny wybór własnej postaci jako jednego z dwóch celów dla własnego +1 Pancerza na dwie tury; brązowe — osobna aktywacja leczenia/Osłony po otrzymaniu obrażeń, limit 12 h i redukcja odnowienia po kolejnych wyzwalaczach. **Czy wdrożyć ten formularz? Zielone +10 ma dotyczyć rzutu Ciosu, samego ataku wzmocnionego Ciosem czy obu?** Nie dodawać tych premii globalnie bez decyzji.
3. **Poziom 7:** Opiekun leża potrzebuje ograniczonego zapasu 0,5 tury **wyłącznie na Atak** za opcjonalne 2 Kondycji; nie można bezpiecznie dodać ogólnego czasu pozwalającego rzucić kolejną zdolność. Cios jako opcjonalna akcja Inne wymaga ustalenia, czy zmienia typ czy także rozliczanie czasu (wspólny silnik traktuje Inne szczególnie). Łuskowana Egida wymaga zgłoszenia sukcesu reakcji; obecne ustalenia zabraniają dodawania wyzwalaczy Parady/Bloku bez nowej decyzji. **Czy dodać osobne kontrolki tych perków?**
4. **Niebieskie:** potrzebny dedykowany wybór wiedzy Mrozu I / Mocy Tajemnej I bez kosztu PU, kolejność nauki i czasowe wyłączanie ostatnio poznanych przy utracie INT. Nie otwarto zwykłych zakupów PU. Wymóg Tajemnej: INT ≥35 i Sztuka Magiczna (3). Ponadto wybór trzech Glifów, wymiana jednego na poziom i użycie po krytyku wymagają osobnego rejestru/wyborów. **Czy wdrażać te dwa panele na wzór istniejących wyborów wiedzy i Glifów?** Nie przyznawać całych ksiąg ani Glifów Magicznego Ostrza automatycznie.
5. **Smocze Ołtarze (19):** nie zaliczać zadania automatycznie z poziomu. Potrzebne potwierdzenie MG oraz wybór Zasłużonego Sługi / Czempiona Porozumienia. Zasłużony Sługa: jaki wariant Smoczych Służebników i czy to zastąpienie rasy, czy dodatkowy pakiet obok dotychczasowej? Dla już będącego służebnikiem: wybór dwóch Cech +3 oraz 3 PU. Czempion Porozumienia: po jednym błogosławieństwie wszystkich stad i wybierane dodatkowe Aspekty, każde dodatkowe stado raz dziennie. **Jaki sposób potwierdzenia i wyboru nagrody przyjąć?** Brak automatycznych +3 maks. Energii/Kondycji przed wykonaniem zadania.

Żadnych nowych zgłoszeń upadku sojusznika, ogólnych reakcji ani automatycznego leczenia obcych kart. Wcześniejsze ustalenia Pieta/Fala/Latarnia i mechanika Wierzchowca zachowane.

## Weryfikacja

`dragon-champion`: **553 asercje** oraz UI — wszystkie kolory/progi, brak kumulacji i odnowienia, czystość calculate, walidacja nieprawidłowych wartości (w tym kluczy prototypu), wybór perku, powiązania Aspektu, specjalizacje, Dziedzictwo, Miecz 2%/8%, Zionięcie, cele podstawowe, zapis/import/reload i 390 px.

Końcowy zestaw **16/16 PASS**: dragon-champion, paladin-talent-decisions, paladin-talents, paladin-events, paladin-books, dwarf-paladin-passives, class-talent-bonuses, all-paths, all-specializations, ability-prerequisites, book-access-refunds, time-passage, time-upkeep, forge-casting-history, warrior-inputs, struktura. `all-paths`: znane ostrzeżenie o Druidzie / Kaznodziei Xaviusa / Nieczystym dotyku, niezwiązane z tą ścieżką. Nie jest to cała kolekcja.

Źródła działają przez HTTP i file://; nowy skrypt pobierany z jawnej listy `index.html` (build czyta tę listę, nie wymaga osobnej listy modułów). Nie wykonano builda ani publikacji.
