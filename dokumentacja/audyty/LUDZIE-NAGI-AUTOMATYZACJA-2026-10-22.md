# Ludzie i Nagi — przygotowanie automatyzacji

Stan: wdrożenie opisanego niżej zakresu i weryfikacja etapami. Dalsze sekcje zachowują pierwotny plan; aktualizacje poniżej mają pierwszeństwo.

## Nowsza zmiana UI — Ukrycie i Bierne

- Poprawka źródła Osłony Diademu w Aktywnych efektach (`ui-qol.js`): timer `time:class:shield` z zapisanym źródłem `543` pokazuje **„Osłona — Błyszczący Diadem”**, źródło **„Błyszczący Diadem — Czarodzieło Nagi, str. 543”**. Dawna etykieta Żelaznokorej skóry była błędnym domyślnym źródłem nierozpoznanych timerów; teraz dotyczy wyłącznie rzeczywistego efektu `druid:iron`. Mechanika i czas Osłony bez zmian; poprawka działa też dla istniejących zapisów. `naga-diadem-source human-naga startup`: **3/3 PASS**, w tym kontrola źródła po reloadzie.

- Na prośbę użytkownika przełącznik **„Skradanie: +10”** znajduje się bezpośrednio przy szansie Umiejętności Bitewnej **Ukrycie** (`#nagaSneaking` w tej samej komórce). Nadal dotyczy tylko skradania, zachowuje stan i nalicza dokładnie +10. Nie pojawia się u innych ras ani przed wyborem pochodzenia Nagi.
- Dotychczasowa sekcja Nag pokazuje wyłącznie **Czarodzieło**, jego wybór, oczekującą aktywację, aktywne efekty i zużycie rzutów obrażeń Amuletu. Ludzkiego panelu nie zmieniano.
- **Bierne** zawierają rasowe opisy Postrachu Wód, Wężowego ciała (z pełnym suplementem ze str. 542), Magii w Żyłach i Siły Nazjatar. Zachowano historyczny schemat ID źródeł. Wybory z opisu Czarodzieła/Siły Nazjatar nie ukrywają niezależnych pasywów Nag.
- Ustawienie środowiska wodnego jest w szczegółach Postrachu Wód, potwierdzenie pasa w Wężowym ciele, wybór Myrmidona/Cechy/Mutacji w Sile Nazjatar. Formularze nadal działają; nie usuwano pól zapisu. Wznowienie wieloturowego rzucania znajduje się przy ogólnym Upływie czasu, nie w sekcji Czarodzieła.
- Test `human-naga-layout` sprawdza położenie przełącznika, +10/reload/wyłączenie, bierne opisy bez przycisków rzucania, zachowane kontrolki, czystość sekcji Czarodzieła, brak duplikatów, Myrmidona, zmianę rasy i mobile.
- Po tej zmianie `human-naga-layout human-naga human-naga-details startup struktura`: **5/5 PASS**. Bez zmiany zasad, PDF, klucza zapisu, `HANDOFF.md`, instalacji i publikacji.

## Decyzje użytkownika — wdrożone

1. Determinacja: nie wolno ratować testu ładunkiem uzyskanym z tej samej porażki. W formularzu porażki zdolności można wydać tylko wcześniejszą pulę; dopiero ostateczna porażka daje nowy ładunek.
2. Walka w Sztormach ignoruje efekt tylko w bieżącej turze, bez trwałego oczyszczenia.
3. Czempion: premia kolejnego ataku podstawowego wynosi maksymalnie +1, bez kumulacji krytyków.
4. Pełnia: wylosowany efekt działa natychmiast, niezależnie od pierwotnego numeru tury z tabeli. Od tury 5 pytanie o d4 powtarza się na początku każdej tury.
5. Bez wyboru Czarodzieła przejście do tury 2 jest zablokowane, również w API silnika, bez pobrania kosztów/upływu czasu. UI wymaga wyboru. Przycisk **„Wybrano Czarodzieło 1 i rozliczono ręcznie”** ustawia wybór 1 bez automatycznych efektów i pozwala przejść dalej. W wyznaczonej turze aktywacji pojawia się przypomnienie, z możliwością jawnego rozliczenia ręcznego. Anulowanie przypomnienia pozostawia oczekujący efekt, możliwy do wznowienia po reloadzie; nie pozwala go bezgłośnie przeskoczyć kolejną turą.

## Implementacja

- `assets/ludzie-nagi.js` / `WarcraftHumanNaga`, klasyczny `defer` po `czarnoksieznik-decyzje.js`, przed `app.js`. Bez nowych bibliotek.
- Opcjonalne walidowane `h.raceAutomation`: wybory Myrmidona, konteksty wody/skradania/typu celu, Determinacja, osobny zegar i odnowienia, stan walki Czarodzieł, oczekujące wyniki i pozostałe tury wieloturowej Teleportacji.
- Nogi: opcjonalne `armorPieces.legs.nagaBelt` (przenoszone także we wpisie pancerza plecaka). Zwykłe nogawice Nagi pozostają zapisane, ale nie dają premii w obliczeniach; tors dodaje typowy Pancerz nogawic tego samego rodzaju. Pas zachowuje efekty/Cechy bez Pancerza i typu, waży jak akcesorium. Potwierdzona przeróbka jest trwała i nie jest cofana przez zmianę rasy. Brak automatycznego pobierania ceny przeróbki — PDF pozostawia ją MG.
- Ludzie: licznik i formularze Determinacji (w tym porażka zdolności przed finalnym rozliczeniem), kontekst +5 ofensywy, własne +10 następnej akcji/+2 pierwszych obrażeń Za Przymierze! z odnowieniem 600 tur, wykrycie progu Silnych Duchem i trwały formularz 1d6+2, +1 Odporności na Magię do końca walki. Porażka zgłoszona w silniku i inny test zgłoszony ręcznie to odrębne ścieżki — nie należy zgłaszać tego samego testu drugi raz.
- Sztormy: formularz na początku kolejnej tury oraz przycisk rozliczenia bieżącej (także pierwszej) tury; użytkownik wykonuje test 25% i wskazuje ignorowany stan. Panel przechowuje informację wyłącznie na daną turę; nie usuwa oryginalnego efektu. Aplikacja nie ma ogólnego silnika tych czterech stanów, więc ich konsekwencje przy stole pozostają ręczne.
- Syrena: istniejące premie i ranga Sztuki Magicznej zachowane; Blask Azshary skonfigurowany jako pewne Inne za 0,5 tury, odnowienie 10 tur. Opcjonalny formularz faktycznego wyniku własnej Energii; inne cele ręczne. Anulowanie wyniku po akcji nie cofa czasu ani odnowienia.
- Myrmidon: pięć progów STR/STA, dotychczasowy duży rozmiar od poziomu 20, wybór perku od 10. Czempion: +2 krytyka profilu dwuręcznej broni zwarciowej i niekumulująca premia następnego ataku podstawowego, niezużywana strzałem. Zwiadowca: 2 podstawowe PU i BS/PER z rangi Sztuki Przetrwania. Anomalia: wybór Cechy +2 i zapis nazwy Mutacji; **efekty Mutacji pozostają ręczne**, bez utożsamiania jej automatycznie z konkretną tabelą.
- Czarodzieła: wszystkie pięć wyborów, aktywacja w odpowiedniej turze **walki**, Pełnia od tury 5. Osobny Upływ czasu nie zastępuje kolejnych tur walki przy wyborze chwili aktywacji. Medalik nie kumuluje maksimum; kolejne prawidłowe aktywacje mogą leczyć ranną postać z podanego wyniku. Diadem rozlicza rzeczywisty nadmiar leczenia i korzysta z istniejącego timera własnej Osłony (3 od aktywacji: obecna i dwie kolejne tury). Węgorz pokazuje rzeczywistą wartość i wymaga potwierdzenia rozliczenia celu poza kartą.
- Amulet i pierwszy rzut obrażeń Za Przymierze!: premia w profilach/opisach, **jawne zgłoszenie rzeczywistego rzutu obrażeń** zużywa ładunek. Nie utożsamiono deklaracji akcji, jej sukcesu ani trafienia z jedną instancją obrażeń.
- Nagi: kontekst wody +0/+1/+2, nośność −2 przed obciążeniem, kontekst skradania +10 Ukrycia. Skoki −1, odporność na zwykłe spętanie i osłabienie spowolnienia pokazane jako przypomnienia do ręcznego rozliczenia (brak ogólnego silnika stanów/skoków).
- Wieloturowe rzucanie nie omija bramki wyboru. Teleportacja Nagi rozlicza kolejne tury z przypomnieniami Czarodzieł; przerwanie formularza zachowuje pozostałe tury i przycisk wznowienia. Niedokończone tury blokują następne rzucanie i podstawowy atak/strzał; koniec walki porzuca ich stan.
- Odnowienia przeżywają koniec walki/reload/import, upływ czasu odlicza je niezależnie od resetu numeru tury. Premie obliczane od źródeł; ręczne korekty i klucz zapisu bez zmian.

## Weryfikacja etapami

- Bezpośrednio odczytano tekst **źródłowego PDF** na stronach 21, 41, 542 i 543 przy użyciu już zainstalowanego `pdf-parse`, bez instalacji i bez zmian PDF. Wcześniejszy limit narzędzia odczytu został obejściem technicznym rozwiązany; nie wykonywano audytu wizualnego całego podręcznika.
- Pierwszy przebieg: `startup`, `struktura` PASS; `human-naga` ujawnił zależność od nieaktywnego zegara Maga — usunięto ją, dodając niezależny zegar rasowy.
- Kolejny przebieg: `human-naga` (44 sprawdzenia + UI), `action-types`, `time-passage`, `time-upkeep`, `daily-time`, `mage-decisions`, `feast-blessing`: **7/7 PASS**. `casting-outcomes` niezaliczony: oczekiwanie `daily retry` koliduje z obecnym limitem dziennym Błysku. Diagnostyka odtwarza tę samą blokadę także z wyłączonymi nowymi efektami rasowymi; nie zmieniano zasad limitów dziennych w celu zazielenienia testu.
- W rozszerzonym przebiegu `human-naga-details` ujawnił zbyt wczesne odczytanie DOM w teście UI Sztormów: dodano oczekiwanie na zakończenie asynchronicznego rozliczenia. `weapon-effects` niezaliczony: okno `startingEquipmentDialog` przechwytuje kliknięcie zakładki Ekwipunek. Nie zmieniano tej starszej próby ani mechaniki wyposażenia początkowego.
- Następnie wybrana regresja **15/15 PASS**: `human-naga`, `human-naga-details`, `startup`, `struktura`, `action-types`, `time-passage`, `time-upkeep`, `daily-time`, `mage-decisions`, `feast-blessing`, `inventory-weight`, `summary-edits`, `ability-prerequisites`, `class-books-lifecycle`, `warlock-books`.
- **Po ostatnich poprawkach** (licznik tur walki zamiast czasu poza walką, rozliczenie Sztormów w pierwszej turze): `human-naga human-naga-details startup struktura` **4/4 PASS**. Aktualnie nowe testy obejmują **44 + 23 = 67 sprawdzeń mechaniki**, dodatkowo UI wyboru, blokady, ręcznego rozliczenia, przypomnienia/reload, Determinacji/anulowania, Sztormów w pierwszej i kolejnych turach, mobile oraz przerwania/wznowienia wieloturowego czasu bez ponownego otwierania anulowanego popupu.
- Nie jest to cała kolekcja. `casting-outcomes` i `weapon-effects` nie zostały zaliczone; przyczyny powyżej. Nie budowano ani nie publikowano wydania, nie instalowano zależności, nie zmieniano prawdziwego profilu ani `HANDOFF.md`.

Końcowy szybki przebieg:

```powershell
$env:TEMP="$PWD\.tmp\testy"
$env:TMP=$env:TEMP
$env:TMPDIR=$env:TEMP
node narzedzia-pages/regresja.cjs human-naga human-naga-details startup struktura
```

## Źródła i zakres

- `HANDOFF.md`, zwłaszcza niezmienniki i granice automatyki.
- Warcraft RPG 10.1.0: Ludzie str. 21, Nagi str. 41, suplement istoty pełzającej str. 542, Czarodzieła str. 543. Odczytano istniejącą ekstrakcję w `assets/podrecznik.js`, następnie także tekst tych stron bezpośrednio ze źródłowego PDF przez już zainstalowany `pdf-parse`. Nie wykonano audytu wizualnego całego PDF.
- Ludzie oznaczają rasę „Ludzie” z trzema pochodzeniami. Gilneas jest oddzielną rasą; wspólną obsługę Determinacji warto udostępnić także Ludziom z Gilneas, bez wdrażania przy okazji Worgenów.
- Nie zmieniać `HANDOFF.md`, PDF, historycznych ID ani klucza localStorage. Bez publikacji i budowania wydania.

## Co już istnieje

- `assets/dane-zasad.js` i `assets/umiejetnosci.js`: podstawowe Cechy obu ras i pochodzeń, startowe umiejętności, Pływanie (4), przyrost Sztuki Magicznej Syreny ponad rangę klasy.
- `assets/umiejetnosci.js`: przyrost STR/STA Myrmidona co pięć poziomów. Przy wdrożeniu ograniczyć go do pięciu progów wymienionych w PDF: 5/10/15/20/25, zamiast nieograniczonego `floor(level/5)`.
- `assets/app.js:raceSize`: duży Myrmidon od poziomu 20.
- `assets/zdolnosci-pochodzenia.js`: ogólny generator opisów i źródeł aktywnych, m.in. Za Przymierze! i Blask Azshary. Obecność opisu nie oznacza działającego efektu.

## Zakres implementacji — Ludzie

1. **Determinacja:** trwały licznik 0–7, zgłoszenie nieudanego testu poza rzucaniem zdolności, integracja z porażkami istniejącego silnika rzucania bez podwójnego naliczania. Wydanie wszystkich ładunków jako darmowa akcja: korekta wyniku o 2 za ładunek; bez kreowania krytyka. Nie losować za gracza. Rozstrzygnięcia wymaga kolejność otrzymania ładunku i ratowania właśnie wykonywanego testu.
2. **Wzajemna nienawiść / Zemsta:** +5 ofensywy przeciw właściwemu typowi celu. Nie tworzyć rejestru przeciwników. Jawny kontekst celu, nie stale dodana premia do wszystkich testów.
3. **Za Przymierze!:** darmowe Inne, odnowienie rzeczywistej godziny niezależne od końca walki. Własna następna akcja +10, pierwsze obrażenia +2; cudze efekty ręczne. Użycie premii do akcji nie jest równoznaczne z trafieniem ani zadaniem obrażeń.
4. **Walka w Sztormach:** na początku tury przypomnienie testu 25% przy odpowiednich efektach; jawny wynik i wybór jednego efektu. Bez automatycznego losowania. „Zignorowanie” nie musi oznaczać trwałego usunięcia stanu — wymaga decyzji o czasie.
5. **Silni Duchem:** przejście poniżej 1/3 maksimum Życia, raz na godzinę; formularz rzeczywistego wyniku 1d6+2 Energii/Gniewu; +1 Odporności na Magię do końca walki. Nie odnawiać odnowienia przez reload/koniec walki. Nie powielać formularza przy renderowaniu. Nie zgadywać kości.

## Zakres implementacji — Nagi

1. **Postrach Wód:** zachować Pływanie (4); w wodzie ruch +0/+1/+2, nie na lądzie. Oddychanie jako informacja.
2. **Wężowe ciało:** brak typowych nogawic; tors dodaje wartość nogawic tego samego rodzaju. Przerobiony pas zachowuje efekty, ale nie Pancerz ani typ pancerza. Nie usuwać istniejącego wyposażenia. Nośność −2, skoki −1, spowolnienie słabsze o 1, odporność na zwykłe spętanie z jawnym wyjątkiem MG. +10 Ukrycia tylko przy skradaniu, nie do każdego zastosowania Ukrycia. Nie przenosić na Nagi premii istoty czworonożnej.
3. **Blask Azshary:** +1+1/10 INT do CHA przed pochodnymi, wyliczane od źródeł i z zachowaniem sposobu zaokrąglania aplikacji. Aktywacja 0,5 tury Inne, pewna, raz na minutę; zasięg 5+1/10 INT. Przywrócenie celu 1d4+1/20 CHA — cudzy zasób ręczny, własny tylko po jawnym wskazaniu siebie i wyniku.
4. **Siła Nazjatar:** progi STR/STA jak wyżej; wybór perku od poziomu 10 bez wybierania za gracza i bez kasowania wyboru po chwilowej utracie dostępu.
   - Czempion: +2 krytyka wyłącznie z dwuręczną bronią zwarciową; po zgłoszonym krytyku +1 obrażeń kolejnego ataku podstawowego. Trzeba rozstrzygnąć kumulację kilku krytyków.
   - Zwiadowca: 2 podstawowe PU oraz +1 BS i PER za rangę Sztuki Przetrwania. Nie dublować już istniejących pul ani dopisywać trwałych korekt.
   - Naga Anomalia: jawny wybór mutacji i +2 wybranej Cechy; efekty mutacji wymagają osobnego sprawdzenia właściwej tabeli, nie utożsamiać automatycznie z Tabelą Ewolucji.
5. **Czarodzieła:** wybór na początku walki, zachowany po reloadzie, rozliczenie na początku odpowiedniej tury; zakończenie walki usuwa efekty walki, nie przesuwa czasu.
   - Amulet, tura 1: pierwsze trzy rzuty obrażeń +1 Natura; potrzebne jawne zgłoszenia rzeczywistych instancji, nie trzy dowolne akcje.
   - Medalik, tura 2: maksimum Życia +2+1/5 poziomu do końca walki, bez kumulacji i bez automatycznego uzupełnienia. Jeśli postać ranna przy aktywacji: wpis wyniku 1d4+1 leczenia.
   - Węgorz, tura 3: informacja o 7+1/5 poziomu prawdziwych obrażeniach Błyskawicy do celu w 10 j.; bez rozliczania Życia przeciwnika.
   - Diadem, tura 4: 10+1/5 poziomu własnego leczenia; Osłona = dwukrotność rzeczywistego nadmiaru, na dwie kolejne tury z właściwym wygaśnięciem. Nie sumować automatycznie Osłon wbrew zasadom projektu.
   - Pełnia, od tury 5: pytanie o rzeczywisty wynik d4 na początku każdej tury. Przed implementacją rozstrzygnąć, czy wylosowany efekt działa od razu bez względu na numer tury z tabeli.

## Trwałość i integracje

- Opcjonalne walidowane pole stanu rasowego; brak pola w starym zapisie nie przyznaje historycznych ładunków ani nie symuluje minionych rzutów.
- Odnowienia w zegarze upływu czasu, nie w numerze walki. Oczekujące wyniki trwałe, możliwe do wznowienia, bez wielokrotnego leczenia po reloadzie.
- Integracje: obliczenia Cech przed pochodnymi, efektywne zdolności, sukces/porażka i koszty rzucania, zdarzenia walki, początek/koniec tury, koniec walki, upływ czasu, walidacja/import, ekwipunek i panel rasowy.
- Zmiana rasy/pochodzenia/poziomu wyłącza nieuprawniony efekt bez niszczenia zapisanych wyborów i przedmiotów.
- Anulowanie formularza przed akcją bez kosztu; odłożenie wyniku po wykonanej akcji nie cofa czasu ani odnowienia.

## Plan testów

- Osobny test `human-naga`: wszystkie pochodzenia, puste pochodzenie, granice poziomów, ponowne przeliczanie bez kumulacji, ręczne korekty, brak leczenia przy wzroście maksimum, walidacja i reload/import.
- Determinacja: 0/7, limit, wydanie całej puli, testy spoza zdolności, brak duplikacji porażki, brak sztucznego krytyka.
- Odnowienia 10/600 tur, koniec walki, upływ czasu, brak samoczynnego odnowienia przy reloadzie.
- Czarodzieła: tury 1–5+, wygaśnięcia, oczekujące kości, Medalik bez kumulacji, Diadem przy pełnym/częściowym Życiu, Osłona i nadmiar leczenia.
- Wężowe ciało: tors/nogi/pas, zachowanie przedmiotów, ruch ląd/woda, nośność, skradanie i wyjątek MG od spętania.
- Regresja: `startup`, `struktura`, `casting-outcomes`, `action-types`, `time-passage`, `time-upkeep`, `daily-time`, `weapon-effects`, `inventory-weight`, `summary-edits`, `ability-prerequisites`.
- Uruchamiać przez `node narzedzia-pages/regresja.cjs ...` z TEMP/TMP/TMPDIR w `.tmp/testy` na D:. Wyniki faktycznych uruchomień są w sekcji „Weryfikacja etapami”; powyższa lista jest planem, nie deklaracją pełnej regresji.
