# Rasy 10.1.0 — raport przeglądu 40/40 i działania mechanik

**Aktualny status testu zakładek:** [rozszerzony `character-progress`](TEST-ZAKLADEK-2026-10-23.md) przeszedł w całości; obejmuje 6 głównych zakładek bez Podręcznika i wszystkie 11 podzakładek Zdolności. Historyczne informacje niżej o zatrzymaniu na liczbie 5 zamiast 7 nie opisują już bieżącego stanu tego testu. Końcowa wybrana regresja tej aktualizacji: 9/9 PASS.

**Najnowsze odpowiedzi 1–8:** [Loa, Jinyu i Metamorfozy](RASY-LOA-JINYU-USTALENIA-2026-10-23.md): Mueh’Zala, szukanie Jani, Magia Źródeł, Zwinność, Bieg skoczny, żuwaczki WS+MBB. Bwonsamdi/lot celowo ręczne w Biernych. Wybrana regresja 11/11 PASS; historyczny `character-progress` nie został poprawiony ani uznany za zaliczony.

**Aktualizacja:** [refundacje ścieżek Kolcobestii, ograniczone PU, Akunda, warunkowe Metamorfozy i Harmonia Wód](RASY-REFUNDACJE-AKUNDA-WARUNKI-2026-10-23.md). Zastępuje historyczne informacje o brakach tych konkretnych mechanik. Wybrany przebieg 10/11 PASS; znany błąd liczby zakładek w `character-progress` nadal niezaliczony.

**Kolejne wdrożenie:** [Wola Nieumarłego, przerzuty, Centaury i grzyby](RASY-PRZERZUTY-CENTAURY-GRZYBY-2026-10-23.md), według odpowiedzi użytkownika 1–7. Aktualizuje historyczne braki poniżej; Zasadzka i rozliczenie sesji Heroicznej Sagi pozostają ręczne. Regresja 10/10 PASS.

**Nowsza aktualizacja:** [zgłoszenia, Grzmot, Brutalność, Stabilność, Łupienie i reakcje](RASY-ZGLOSZENIA-2026-10-23.md). Zastępuje poniższe historyczne informacje o brakach tych mechanik. Wybrana regresja po aktualizacji: 11/11 PASS.

**Wszystkie 40 ras rozdziału 3.1 zostało przejrzanych i objętych testem katalogu/obliczeń. To nie oznacza pełnej automatyzacji wszystkich ich zdolności.** Poniżej rozdzielono działające mechanizmy, świadomie ręczne efekty i rzeczywiste braki implementacji. Źródło: Warcraft RPG 10.1.0, strony 21–50; dodatkowo Metamorfozy str. 520, błogosławieństwa stad str. 544 i Technomancja przez opis str. 146.

## 1. Co zmieniono w tej kontynuacji

### Uzupełnienie po decyzjach użytkownika

- Nieokreślony czas i typ aktywacji rasowej: domyślnie darmowe / Inne; nie nadpisuje podanych parametrów. Ustalenie obejmuje dalsze wdrożenie Potęgi Króla Grzmotu — sam silnik tej zdolności pozostaje do wykonania.
- Pandaren: małe synchronizowane „Najedzony?” przy Energii i zgłoszeniach. Domyślnie odznaczone. Wielki apetyt działa po naturalnej regeneracji, wyłącznie w walce, przez pierwsze cztery tury z pozostałym deficytem; pełna Energia nie zużywa limitu, blokada regeneracji blokuje bonus. Koniec walki zeruje licznik.
- Shado-Pan: koszt 3 rangi bitewnej 2 PU także na przycisku; istniejące zakupy rozliczane ponownie według aktualnej rasy. Zmiana na Pandarena zwalnia 1 PU za taką rangę, zmiana z powrotem przywraca koszt — bez kumulowanych zwrotów.
- Kolcobestia: przy Przetrwaniu na Pustkowiach wybór refundacji podstawowych grantów klasy/rasy. Wybrany grant znika, a jego koszt zasila wyłącznie PU podstawowe. Odznaczenie przywraca grant i zabiera zwrot. Zakupy zachowane; wybór nie obejmuje grantów ścieżki. Dodatkowe rasowe +2 PU tylko na umiejętności nadal wymagają oddzielnej ograniczonej puli.
- Regresja po zmianach: 4/4 PASS (`races-chapter`, `startup`, `time-passage`, `human-naga`), 1478 sprawdzeń w pierwszym teście. Starsze opisy poniżej przedstawiają stan sprzed tego uzupełnienia, jeżeli są z nim sprzeczne.

- Nowy klasyczny moduł `assets/rasy-rozdzial.js`, jawnie przed `app.js` w `index.html`. Bez zależności, builda i publikacji.
- **Pełne listowanie nazwanych zdolności rasowych** w Biernych/Aktywnych, a nie wyłącznie dawniej wybranych aktywnych. Źródłowe opisy nie są dowodem automatyki; konkretne zakresy są w tabeli.
- Naprawiona rozbieżność nazwy **Plemię Mrocznej Włóczni / Trolle Mrocznej Włóczni**, która wcześniej powodowała brak źródłowych zdolności tej rasy.
- Wybory w opisach zdolności, bez nowych paneli głównych: **Loa, Smocze Stado, Metamorfozy, rola Murloka, cecha Nadmurloka, darmowe zwoje Tortollan, zdolności Ognia Kobolda, zdolność II kręgu Daru Ursola**. Nie wybieramy za gracza. Wybory są opcjonalne i walidowane; brak wyboru nie daje premii.
- Automatyczne źródła i obliczenia dla magicznego wyposażenia Mogu/Tol’virów, progów Szaleństwa Aqirów, obciążenia Grummli, ruchu Centaurów/Vulper, Ducha Pandarenów, Życia Eterycznych i szeregu poniższych warunków.
- Wspólne **Dzień/Noc przy Upływie czasu** jest dostępne również Tol’virom, gdy potrzebują Darów Wielkiego Ra. Nie dodano zegara rzeczywistego ani automatycznego zgadywania pory dnia.
- Aktywne efekty pokazują nowe timery i oczekujące premie/liczniki. Pola warunkowe są przy odpowiednich Biernych; rzeczywiste rzuty kośćmi podaje gracz.
- **Jedno zatwierdzenie obrażeń = jedna instancja**, również dla nowych ras. Pochłonięte obrażenia nadal są zgłoszonym trafieniem. Domyślnie źródłem jest wróg; checkboxy „Obrażenia własne” / „Obrażenia nie od wroga” wyłączają wyzwalacze wymagające wroga, nie wyzwalacze wszystkich obrażeń.

## 2. Jak korzystać z nowej automatyki

### Przyjęte obrażenia

- **Orkowie:** Szał bitewny +5% krytyka za instancję, maks. 2 ładunki. Mok’Nathal: maks. 3. Wygasa na najbliższym zakończeniu własnej tury, zgodnie z modelem przycisku Następna tura.
- **Spaczeni Orkowie:** dodatkowo 1 Energii/Gniewu za obrażenia, maks. raz na turę, do maksimum. Własne obrażenia także się liczą. Koszty Życia zdolności przekazywane są do tego samego rasowego wyzwalacza jako własne obrażenia.
- **Ogoun:** niekumulujące +5 szansy i +1 obrażeń następnego podstawowego ataku/strzału; zgłoszenie podstawowego ataku/strzału zużywa premię.
- **Tortollanie:** od wroga 1 Utwardzenie, do 6. W Biernych przy Pancernej Skorupie przycisk zużycia 6 na +1 Pancerza do następnej tury. Niewydane ładunki przetrwają koniec walki; znikają po 10 minutach poza walką, także sumowanych np. 5+5 minut.
- Męczeński Żywot Draenei zachowuje wcześniejszą automatykę i limit 2 aktywacji na turę.

### Własne efekty aktywne

- **Lok’tar Ogar!:** własna następna akcja z testem dostaje +10; reakcja i pewna akcja nie zużywają premii. Oddzielny timer wskazuje odporność na kontrolę tłumu do końca kolejnej tury. Rzeczywiste nakładanie/odrzucanie zewnętrznych efektów kontroli przy stole. Podstawowy wariant przycisku to Inne; wariant reakcji nadal wymaga ręcznego rozliczenia typu.
- **Ochrona Przodków:** podaj 1d6+2 (3–8); odzysk do maksimum i +5 Odporności na Magię do początku kolejnej tury. Godzinne odnowienie.
- **Potężne Grzmotnięcie:** +1d4 w profilach kolejnego ataku podstawowego w tej turze. Zgłoszenie ataku zużywa efekt, nawet jeśli atak nie trafi. Odrzut 1d4 j. po trafieniu i rozmiar celu ręczne. Limit co 4 tury.
- **Duch Eche’ro:** 2 Energii, ruch +1/+2/+3 w tej turze; Osłona 3 bez sumowania z większą Osłoną, kończy się automatycznie po następnej turze. Limit co 4 tury.
- **Berserker Gurubashi:** darmowe dodatkowe pół tury, tylko poniżej 1/3 Życia; odnowienie godziny.
- **Legba:** dodatkowe pół tury i własny wpisany wynik 1d4+1 leczenia. Lukou: 0,5 tury, leczenie sojusznika ręczne, co 4 tury. Krag’wa: poniżej 1/3 Energii odzysk 1/3 maksimum w dół, raz na godzinę. Kimbul/Shadra mają standardowe darmowe aktywacje i odnowienia; testy/wyciszenie cudzych celów ręczne.
- **Gruczoły Adrenaliny:** +0,5 tury obecnie, −0,5 w kolejnej; potem kara znika. Limit 4 tury. Oczy Mozaikowe: +5 Spostrzegawczości i +1% krytyka.
- **Murlok Wyrocznia:** 0,5 tury, wpisany 1d4 odnawia własną Energię, co 4 tury. Dwie inne istoty ręcznie.
- **Małpia Ucieczka:** 0,5 tury i 1 Kondycji, nie wywołuje ataków okazji; cudze spowolnienie ręczne. Po użyciu blokada do potwierdzenia zjedzenia porcji prowiantu przy zdolności. Potwierdzenie nie odejmuje samo przedmiotu — wcześniej rozlicz jedzenie w plecaku. Blokada przetrwa koniec walki/import.
- **Atak kopytami / Kolce / Rzut smrodkiem:** jawne wzory szansy, zasięgu i właściwy typ oraz czas podstawowego wariantu. Darmowe kopyta po ruchu, reakcyjne Kolce i alternatywne Inne Smrodka nie mają jeszcze osobnych wariantów automatycznych.
- **Krzyk Banshee, Rozsianie zarodników, Drakoniczna Wiedza, Międzygwiezdni Handlarze:** standardowe parametry czasu/typu i istniejące limity dzienne/odnowienia. Efekty na cudzych celach i wyniki testów poza kartą.

### Regeneracja i wyzwalacze tur

- **Trollowa regeneracja:** przycisk przy Biernej na koniec tury. Wymaga potwierdzenia braku obrażeń w tej i poprzedniej turze i wpisania rzeczywistego 1d4−1 (0–3), a nieprzytomny 1d2−1 (0–1). Maksymalnie jedno rozliczenie na numer własnej tury. Anulowanie niczego nie zmienia; karta nie zakłada, że brak zgłoszenia obrażeń oznacza ich brak.
- **San’layn:** przekroczenie progu poniżej 1/3 Życia uruchamia cztery kolejne odnowienia po 1d4. Nie leczy od razu przy przekroczeniu progu. Na początku kolejnych tur popup rzeczywistego wyniku; można rozliczyć ręcznie lub odłożyć. Odłożenie zachowuje wynik do rozliczenia i blokuje przejście do kolejnej tury walki; przy Biernej jest wznowienie, reload ponawia oczekujący formularz. Upływ czasu poza walką może zebrać do czterech oczekujących odnowień w jeden formularz sumy Nd4. Godzinny zegar jest niezależny od numeracji walki. Koniec walki czyści ten krótki efekt, nie godzinne odnowienie. Brak automatycznego losowania.
- **Taunka / Furbolg / Sethrak:** rozpoznane rzeczywiście zapłacone koszty Energii/Gniewu zdolności są sumowane w turze. Przy ≥3: Taunka +1 Życia na koniec tury; Furbolg +1 Odporności do końca następnej; Sethrak +1 Napięcia, do 3. Aktywacja Dzieci Loa Błyskawic zużywa 3; cudzy test Ogłuszenia ręczny. Sama ręczna edycja Energii nie jest zdarzeniem wydania punktów. **Nie jest to pełne pokrycie wszystkich kosztów podtrzymania/przedmiotów wykonywanych poza silnikiem rzucania.**
- **Drakkari:** przy Życiu ≤1/3 maksimum dodatkowa generacja 1 Energii/Gniewu na początku tury walki; respektuje blokadę regeneracji.

## 3. Wybory i parametry

- Smocze Stado: bonusy z tabeli str. 544 na poziomach 1/8/15/23, bez automatycznego wyboru. Drakonidzi: naturalny Blok 15 lub +5 do już istniejącego Bloku; wyzwalacz po skutecznym Bloku ręczny.
- Metamorfozy Mantydów: maks. 1/2/3 na poziomach 8/16/24. Zachowane wybory z przyszłych poziomów nie działają poniżej progu. Nie ma automatycznego lotu, oceny środowiska ani reakcji na upadek.
- Murloki: role od 11, wybór WS/BS Brzegowca; od 18 wybór dodatkowej Cechy +4. Stałe bonusy i Szarża Grabieżcy są automatyczne. Nie tworzymy automatycznie noworodka ani sieci w ekwipunku.
- Loa: Gonk — ruch i Przetrwanie; Rezan — +1 maksimum Przeznaczenia (bieżące punkty ustaw ręcznie); Pa’ku — +5 Uniku/Parady; Kimbul — +20 Odwagi; Shadra — +10 Spostrzegawczości; Torga — Koncentracja i osobna pula 3 PU tylko na aktywne zdolności, bez otwierania obcych ksiąg. Pozostałe zakresy w tabeli niżej.
- Tortollanie wybierają dwa rzeczywiste zwoje I kręgu, nie np. bierne Odczarowanie. Kobold wybiera dwie zdolności Ognia I; rasowe granty wyłączają się, gdy Świecunia nie płonie. Nie wyłączamy niezależnie nabytych dostępów klasy.
- Dar Ursola: zachowana istniejąca pula 2 PU i wybór księgi; od poziomu 10 wybór jednej darmowej aktywnej II kręgu z tej samej księgi, bez otwarcia całego II kręgu.
- Zarodnikowce: darmowy Zgrzybiały Osobnik i Herbalizm, zakaz Grzyba z Wnętrza. Podstawowy efekt działa przed 8; Awanse liczą się nie wcześniej niż od 8 (−1 maksimum Energii bazowo, dodatkowe −1 na progach 3 i 5 Awansów). Wirtualny poziom 8 nie wyświetla fałszywego ostrzeżenia o błędzie na postaci niższego poziomu. Codzienne grzyby nadal ręcznie.
- Eteryczni: Życie −10 + 1/3 SPT przed zaokrągleniem; źródłowe opisy Transmogryfikacji/Przekuwania. Po zdobyciu tych samych perków ze ścieżki Zaklinacza Bojowego na 16: wybierz dwie różne Cechy +3, dodatkowy 1 PU automatycznie.
- Gnolle: checkbox rzeczywistych dwóch innych sojuszników w 4 j. daje +1 Pancerza i +4 Uniku. Osobne zgłoszenie rzeczywiście zadanych obrażeń (nie w czasie) daje niekumulujące +3% krytyka do końca następnej tury.
- Saurok: ręczny licznik Brutalności 0–7 przy Biernej, automatyczne wynikające z niego szanse/krytyk. Domyślnie 3, ale **zmiany po turze/start kolejnej walki rozlicza obecnie gracz**.
- Kobold: ręczne Stabilność/Płonie przy Biernych, automatyczne wynikające ruch/szanse/Odwaga oraz dostęp do wybranych zaklęć. Nowy zapis bez danych rozpoczyna od płonącej świecy o Stabilności 10; starym postaciom należy ustawić rzeczywisty stan.
- Vulpera: ruch +1/+1/+3, maksimum obciążenia +4. Po potwierdzonym ≥10-minutowym odpoczynku przy Biernej przycisk daje maksimum Życia 1+poziom/5+AGY/20, nie kumuluje, timer 3 h przetrwa koniec walki. Ten przycisk **nie przesuwa czasu** — odlicz odpoczynek osobno. Zwiększanie pełnego/niepełnego zasobu zachowuje dotychczasową globalną zasadę karty.

## 4. Pokrycie wszystkich 40 ras

Stałe Cechy i rangi z dotychczasowego `RULE_DATA` pozostają. „Ręcznie” poniżej nie udaje zaimplementowanego wyzwalacza.

| Str. | Rasa | Działająca obsługa | Ręczne / jeszcze niewdrożone |
|---|---|---|---|
|21|Ludzie|Determinacja, Za Przymierze!, Silni Duchem; istniejące zasady źródeł/popupów|Sztormy i premie przeciw rasom wyłącznie Bierne; cudze efekty|
|22|Krasnoludy|Pragnienie odkryć, Forma z kamienia, Tatuaże Burzy, Ognista Krew|Wybór/usuwanie negatywnego efektu i testy alkoholu|
|23|Gnomy|Ucieczka, Inżynieria, bazowe PU/PD i próg 20|Analiza Bitewna — brak rejestru skanowanych celów|
|24|Gilneas|Determinacja ludzi, istniejąca Forma Wilka i jej parametry|Widmo, ofensywa przeciw Nieumarłym, odporność na wskrzeszenie jako opis|
|25|Draenei|Męczeński, Dar/Gniew Naaru, Ścieżka przez Cienie, limity i Ukrycie|Cudze leczenie/obrażenia, ocena ujawnienia|
|26|Nocne Elfy|Przyrost Ducha, Kaldorei dzień/noc, istniejące Sztuczki i rangi|Demony ręcznie|
|27|Wysokie Elfy|Przyrost PER, rangi magii, Tajemna Czystość, Pakt/Studnia|Rzeczywiste obrażenia celu trzeba wpisać|
|28|Orkowie|Szał, Buzująca Krew, własne Lok’tar/Ochrona Przodków|Wariant reakcji Lok’tar i zewnętrzna kontrola tłumu|
|29|Taureni|Przyrost STA, Eche’ro, leczenie Rozgrzania z rozpoznanych kosztów|Krzepa i szczególne bonusy Szarży nie są pełnym silnikiem obrażeń; Rozgrzanie: OM do początku następnej tury nie pozostaje po przycisku rozpoczynającym tę turę|
|30|Ogry|MBB/magia, STR co 5, Szał Mok’Nathal, Grzmotnięcie|Odrzut i rozmiar trafionego celu|
|31|Plemiona Trolli|Formularz regeneracji, Berserker, Upór Północy, wybór Farraki i części Loa|Pomścić Zul’Jina! — ruch/reakcja sojuszników i własny specjalny ruch nadal ręcznie; Mueh’Zala bez śledzenia śmierci|
|32|Mroczna Włócznia|Naprawione listowanie, regeneracja, wybór Loa; Legba/Lukou/Ogoun|Bwonsamdi — specjalna tura przed nieprzytomnością ręcznie|
|32|Gobliny|Szybkość, CHA, Majster i pula technologii|Czas to pieniądz: dodatkowe pół tury/+1 obrażeń, zaskoczenie i godzinny start nie są jeszcze zautomatyzowane|
|33|Nieumarli|Próg Obłędu, Determinacja Lordaeronu, Krzyk Banshee, San’layn|Wola Nieumarłego po użyciu Przeznaczenia i przerzut Koncentracji ręczne|
|34|Pandareni|Duch z maksimum obciążenia (typowe bazowe źródła), dostęp do Kuchni|Zniżka Shado-Pan i Wielki apetyt nie są jeszcze rozliczane; nietypowe późne zmiany nośności z form wymagają dalszego sprawdzenia|
|34|Tuskarrowie|STA co 5, rangi i pełne Bierne|Łowy w Śnieżycy i pierwszy atak w duży cel ręcznie — nie wybieramy przeciwnika|
|35|Tortollanie|Utwardzenie, zużycie i czas, Pancerz, dwa wybrane zwoje, Pływanie|Oddychanie/warunki pod wodą przy stole|
|35|Sethrakowie|Liczenie rozpoznanych kosztów, Napięcie, zużycie 3|Zatrucie i Ogłuszenie cudzych istot ręcznie|
|36|Zandalari|Regeneracja, wybór Loa, Gonk/Rezan/Pa’ku/Torga/Krag’wa|Akunda: rozdzielone PU na grupy umiejętności, Jani i Bwonsamdi nadal bez pełnej automatyki|
|37|Arakkoa|PU na 2/4/6/8, rangi, pełne Bierne|Lot i jego ograniczenia, Poliglota oraz dodatkowa reakcja po wyjściu z Ukrycia ręczne|
|38|Aqir|OM/próg Obłędu, +4 Szybkości przy 33, wybór Metamorfoz; Oczy/Adrenalina|Pozostałe metamorfozy, środowisko/lot i Pajęczyna Śmierci z cudzymi stanami nie mają pełnego wykonania|
|39|Mogu|SPT za używane magiczne przedmioty, +1 OM przy całym używanym ekwipunku magicznym|Potęga Króla Grzmotu — ładunki/aktywacja/energia/następne trafienie nadal ręcznie|
|39|Tol’vir|SPT/AGY za magiczne przedmioty, Dzień/Noc i Dary Ra|Pełny suplement czteronożnych, skoki/upadki i ofensywa przeciw Pustce ręcznie|
|40|Murloki|Istniejące progi rozmiaru/cech, role, cecha Nadmurloka, Wyrocznia, checkbox wody|Śluz, sieć, Jajko/Noworodek i dziedziczenie postaci nie są silnikiem towarzysza|
|41|Nagi|Dotychczasowe Czarodzieła, paski/tułów, perki Myrmidona, Blask i woda|Cudze cele, mutacja i warunki fabularne ręcznie; nie ponawiano pełnego audytu wcześniejszej automatyki|
|42|Jinyu|Rangi, ruch w wodzie, dodatkowa reakcja Ankoana przy niskim Życiu|Harmonia Wód, Magia Źródeł, rytuał i Zwinność/Taniec ostrzy nie mają pełnej automatyki|
|43|Hozeni|Unik +3, Małpia Ucieczka, blokada/prowiant|Akrobatyka 2 rzuty, wspinaczka i cudze spowolnienie ręczne|
|43|Saurokowie|Ręczny licznik i automatyczne progi Brutalności|Start/zmiany Brutalności po turze oraz Zasadzka ręczne|
|44|Grummle|Maksymalne obciążenie 3+poziom/5 i rangi|Farciki, waga/przedmioty, dzienne użycia skrócenia i przerzuty ręczne|
|44|Furbolgi|Pula/wybór księgi, wybrany grant II kręgu od 10, OM Daru Ursoca z rozpoznanych kosztów|Materiały/zaklęcia grantu oraz cudzy okrzyk Pancerza, leśne przerzuty ręczne|
|45|Smoczy Służebnicy|Wybór i progi stad, Koncentracja, naturalny Blok, limit Drakonicznej Wiedzy|Pierwsze Szaleństwo dnia, efekt po Bloku, lot i pełny suplement czteronożnych ręczne|
|46|Vrykule|Cechy, rangi/próg Obłędu, checkbox +25% PD Heroicznej Sagi|Początek sesji/odzysk zniszczonego Przeznaczenia; Łupienie/Atak Łupieżcy i pierwszy cios Thorima nadal ręcznie|
|47|Centaury|Ruch +1/+1/+3, jawny Heroiczny rzut bez otwarcia całej księgi, podstawowe kopyta|Pierwszy darmowy koszt Przygotowania rzutu w godzinie, darmowe kopyta po Biegu/Szarży, podróż/przerzuty ręcznie|
|47|Kolcobestie|OM, ofensywa +5 przy niskim Życiu, podstawowy wariant Kolców|Zwroty rang/+2 PU tylko na umiejętności i wariant reakcji Kolców nie są jeszcze pełne|
|48|Gnolle|Warunek sojuszników, Pancerz/Unik, zgłoszenie Drapieżności i timer|Ciało/prowiant, łupienie i specjalne przerzuty ręczne|
|48|Koboldy|Dwie wybrane zdolności, zależność od płomienia, premie według ręcznej Stabilności|Automatyczne zmiany Stabilności, utrata przytomności, ponowne rozpalanie i Strach jeszcze ręczne|
|49|Eteryczni|Wzór Życia; oba pełne opisy Technomancji; duplikat ścieżki: dwie Cechy/+1 PU; identyfikacja/limit|Wytwarzanie, pył/czas transmogryfikacji i przekuwania oraz warunkowy brak Energii ręczne|
|49|Vulpera|Ruch/nośność, wybór atrybutów Przetrwania, potwierdzany bonus odpoczynku/timer|Udźwig wierzchowca oraz potwierdzenie, że rzeczywiście odpoczywano|
|50|Zarodnikowce|Dostęp/granty/zakaz, próg Awansów i maksimum Energii, Rozsianie/limity|Codzienne losowanie i zbieranie grzybów, fallback Energii przy jej braku oraz cudze Uśpienie ręczne|
|50|Niffeni|Rangi, pełne opisy i podstawowy Rzut smrodkiem|Wyłącznie wzrokowe testy, tunele, przedmiot, alternatywny typ Inne i zewnętrzny ślad zapachu ręczne|

## 5. Jawne luki, których nie należy nazywać zakończonymi

Nie wdrożono w tej sesji pełnego wykonania własnych mechanik: **Analizy Bitewnej, Czas to pieniądz, Shado-Pan/Wielkiego apetytu, Potęgi Króla Grzmotu, Zwinności Ankoana, Farcików, Łupienia Vrykula, zwrotów PU Kolcobestii, automatycznej Stabilności Kobolda**. Sam opis nie daje tych bonusów. Nie wszystkie wymienione są niejasnością zasad — część to dalsza praca, szczególnie historia cen/rang i odpowiednie zgłoszenia zdarzeń.

Do rzeczywistego uzgodnienia przed dalszą automatyką:

1. Czas/typ aktywacji Potęgi Króla Grzmotu. Osobno, dla Analizy Bitewnej: jak raportować przerwanie widoczności i zmianę wybranego celu bez rejestru wrogów? Sam początek Analizy jest w podręczniku darmowy — to nie jest otwarte pytanie.
2. Wielki apetyt: cztery pierwsze tury walki czy cztery pierwsze tury z faktycznym deficytem Energii? Wymagane jawne potwierdzenie braku głodu.
3. Historyczne PU Shado-Pan i Kolcobestii: potrzebne zachowanie faktycznych cen/źródeł, bez refundowania wstecz nieudokumentowanych zakupów i bez zamiany ograniczonych PU na ogólne do zdolności.
4. Dla własnych zdolności z ręcznym celem/warunkiem stosujemy dotychczasowe granice projektu: bez rejestru przeciwników, automatycznego losowania kości i nowych wyzwalaczy po cudzej śmierci/nieprzytomności.

## 6. Lista prób dla użytkownika

1. Ork/Mok’Nathal: w jednym formularzu wpisać kilka typów obrażeń — powinien dojść **jeden** ładunek Szału. Kolejne zatwierdzenia dochodzą do 2/3, następna tura kończy premię.
2. Ork Hordy: użyć Lok’tar, zgłosić reakcję (premia zostaje), potem atak/inną akcję z testem (znika +10, zostaje odporność na kontrolę do końca swojego czasu).
3. Mag’har: wpisać rzeczywisty wynik Przodków; sprawdzić odzysk i wygaśnięcie +5 OM.
4. Wysokogórski Tauren: użyć Eche’ro; ruch znika po jednej zmianie tury, Osłona po drugiej; kolejna próba przed 4 turami blokowana.
5. Troll: rozwinąć Bierną regenerację, anulować (brak zmian), potwierdzić brak obrażeń i wpisać wynik. Drugi raz w tej samej turze nie powinno się dać leczyć.
6. San’layn: obniżyć Życie poniżej 1/3, cztery razy przejść do kolejnej tury i podawać wyniki; odłożony wynik ma wrócić po reloadzie bez podwójnego leczenia.
7. Tortollanin: 6 instancji od wroga, zużyć ładunki; ponownie zebrać, zakończyć walkę, przesunąć czas 5+5 minut.
8. Wybrać każde interesujące Loa i zmienić wybór — poprzednie bonusy nie powinny się kumulować. Rezan zwiększa maksimum, nie automatycznie bieżące Przeznaczenie.
9. Mantyd: na 8/16/24 wybrać Metamorfozy; Adrenalina daje +0,5 teraz i −0,5 potem. Obniżyć poziom — przyszłe wybory nie działają, ale pozostają zapisane.
10. Murlok 11/18: wybrać rolę, WS/BS lub Cechę; zmieniać rolę i sprawdzić brak kumulacji. Wyrocznia ma osobny aktywny przycisk.
11. Mogu/Tol’vir: zakładać/zdejmować magiczne przedmioty; plecak nie powinien dawać bonusów. Dla Mogu dodać używany zwyczajny przedmiot — bonus pełnego magicznego wyposażenia znika.
12. Furbolg/Tortollanin/Kobold: wybrać dokładnie dozwolone darmowe zdolności; sprawdzić, że nie otwierają innych ksiąg. Zgasić Świecunię i sprawdzić rasowe granty.
13. Gnoll: zmienić rzeczywisty warunek sojuszników i zgłosić Drapieżność; nie zgłaszać tego samego trafienia drugi raz.
14. Vulpera: przy pełnym i rannym zasobie potwierdzić odpoczynek, sprawdzić brak kumulowania i zachowanie długiego timera po końcu walki.
15. Wszystkie zapisane wybory sprawdzić po eksporcie/importowaniu kopii postaci. Testy nie używały prawdziwego profilu gracza.

## 7. Stan techniczny i weryfikacja

- Nowe opcjonalne pole `racialChapter`, walidowane przy imporcie; istniejące klucze localStorage i identyfikatory historycznych zdolności bez zmian. Timery i liczniki tur w istniejącym `castingTurns.uses`. Nie zmieniono treści PDF ani HANDOFF.
- Test `races-chapter`: wszystkie 40 ras i ich podrasy na poziomach 1/8/18/25, skończone obliczenia i opisy, wybrane konkretne mechaniki, wybory i regeneracja w UI. Liczba sprawdzeń zawiera również testy katalogu/arytmetyki — **nie jest liczbą kompletnie zaimplementowanych zdolności**.
- Nowy `sanlayn-ui`: próg, cztery popupy, odłożenie/blokada/reload, prawdziwy wynik i ręczne rozliczenie bez duplikacji.
- **Końcowa wybrana regresja: 26/26 PASS.** `races-chapter` ma **1472 sprawdzenia + UI**; obejmuje 40 ras, ich podrasy na poziomach 1/8/18/25, teksty/arytmetykę oraz wybrane mechaniki. `sanlayn-ui` potwierdza cztery kolejne rozliczenia, odłożenie, blokadę, reload i brak duplikacji. Nie jest to pełna kolekcja wszystkich testów projektu ani dowód pełnej automatyki wszystkich ras/ścieżek.
- Zestaw: `races-chapter`, `sanlayn-ui`, `draenei-racial`, `elf-racial`, `human-naga`, `human-naga-details`, `human-naga-layout`, `human-spirit-ui`, `dwarf-paladin-passives`, `summary-edits`, `resource-formulas`, `warrior-inputs`, `warrior-inputs-ui`, `action-types`, `time-passage`, `time-upkeep`, `daily-time`, `class-books-decisions-ui`, `class-books-lifecycle`, `book-access-refunds`, `profession-tabs`, `cooking-crafting`, `mage-decisions`, `warlock-books`, `startup`, `struktura`.
- Testy uruchamiane przez `node narzedzia-pages/regresja.cjs` z TEMP/TMP na D: w `.tmp/testy`; brak instalacji, budowania i publikacji Cloudflare.
