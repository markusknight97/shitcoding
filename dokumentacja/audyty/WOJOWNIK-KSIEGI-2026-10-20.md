# Wojownik — audyt 53 zdolności z trzech ksiąg

## Aktualizacja po decyzjach gracza — wybór broni i rozliczenia

Poniższe decyzje zastępują wcześniejsze pytania i granice ręcznej obsługi w tym audycie:

- Wzmocnienia następnego ataku przy dwóch broniach wymagają wyboru ręki. Wielocios pozwala wybrać obie bronie i sumuje ich koszty. Zużycie premii przez istniejące zgłoszenie ataku pyta o rękę tylko przy dwóch broniach i aktywnej premii; nie usuwa premii drugiej broni. Dotyczy też Mocnego Akordu powiązanego ze wzmacnianą bronią.
- Heroiczny Cios po sukcesie pyta, czy cel zniweczył go reakcją, jeżeli postać posiada Zabójczy Cios. Odpowiedź „nie” przyznaje jednorazową zniżkę 1 Gniewu do następnej próby Zabójczego Ciosu. Nie kumuluje się od kolejnych potwierdzeń. Bez rejestru przeciwników, krytyków i stopni sukcesu.
- Heroiczny rzut wymaga wyboru konkretnej jednoręcznej broni z dłoni lub plecaka. Wybrana broń i jej wzór obrażeń pojawiają się w komunikacie rzutu. Nawałnica Grzmotu pyta o dobrowolną dopłatę, która przechodzi zwykłe sprawdzenie zasobów/wyjątki MG. Dopłata Kulturystyki nadal ręczna.
- Jucha jest dodatkowym zasobem, którego bieżący stan gracz zmienia po rozliczeniu obrażeń przy stole. Przyciski wydania 7 ładunków przywracają 5 Życia i 2 Gniewu lub aktywują cztery akcje Zmiażdżenia zamiast Gniewu. Potwierdzenie trafionych akcji Zmiażdżenia pozostaje przy stole; nie utożsamiamy próby ataku z zadaniem obrażeń.
- Krwawy Szał po wskazaniu sukcesu prosi o pełną wartość Gniewu z wyniku rzutu; liczba jest dodawana do maksimum. Anulowanie popupu nie pobiera kosztu.
- Wir Ostrzy korzysta z tych samych przycisków Rzut (sukces)/(porażka) przy aktywacji i maksymalnie dwóch podtrzymaniach w kolejnych turach. Sukces pyta o liczbę trafionych wrogów, zysk Gniewu maks. 3. Porażka podtrzymania zajmuje 0,5 tury i kończy podtrzymywanie. Odnowienie jest liczone od aktywacji, nie od kolejnych podtrzymań. Podtrzymywanie obniża Paradę i Unik o 10. Uderzenie Grzmotu również pyta o trafione cele dla generacji Gniewu.
- Ulepszony Stan Berserkera przywraca 2 Życia na koniec tury z co najmniej 6 Gniewu, do maksimum. Stałe leczenie Juchy jest automatyczne; warunki wymagające nieobserwowanych danych nadal nie są zgadywane.
- Każda zgłoszona instancja obrażeń generuje Gniew w Stanie Berserkera: także własne koszty Życia i całkowicie pochłonięte obrażenia. Poszczególne dodatnie typy obrażeń z formularza są traktowane jako osobne instancje. Prawdziwy Berserker zastępuje 1 punktem 2, nie sumuje obu premii.
- Uścisk Giganta zachowuje kości broni, ale korzysta z jednoręcznego przelicznika STR, warunków zdolności i opisów cech odpowiadających im broni jednoręcznych.
- Nie dodano obsługi Kontrataku, Płomiennej obrony, Szału Zemsty ani pól „cel ranny”, „poniżej 1/3 Życia”, „samotny przeciwnik”.

Weryfikacja aktualizacji: `warrior-inputs` (30 asercji) i `warrior-inputs-ui` (popupy, atomowe anulowanie, wybór/zużycie ręki, reload, zniżka i Krwawy Szał); zestaw regresji **24/24 PASS**.

Źródło: lokalny PDF Warcraft RPG 10.1.0, str. 252–259, słowa kluczowe str. 249–251 i akcje str. 7–10. Talenty str. 260 uwzględniono przy interakcjach, nie zastępują niniejszego audytu. HANDOFF.md bez zmian.

## Zasady implementacji

- Posiadanie to aktywna zdolność według bieżących dostępów i wymagań, nie sam historyczny zakup. Nie dopisujemy zakupów ani nie kasujemy ręcznych korekt.
- Rzut na sukces nie potwierdza obrażeń, tożsamości celu, stopni sukcesu, stanu zdrowia wroga ani wyniku jego reakcji. Nie dodano nowych formularzy wyników walki.
- Nie przywrócono zgłoszeń śmierci/nieprzytomności przeciwników. Leczenie nadal pozostaje ręczne.
- Koszty, czas, wynik sukces/porażka i limity aktywnych zdolności korzystają z istniejącego systemu rzucania oraz wyjątków zatwierdzanych popupem MG. Odnowienie nie odnawia się od samego ponownego renderowania.
- Efekty na własnej karcie wynikające z posiadania, wyposażenia, udanego rzucenia, przejścia do następnej tury i istniejącego formularza obrażeń naliczane są automatycznie.
- Efekty następnego ataku pokazują się w Aktywnych efektach i profilu ataku. Ich zużycie zgłasza istniejący przycisk ataku podstawowego, bez nowego formularza. Zgłoszenie jest próbą ataku: nie potwierdza trafienia. Stan sam wygasa najpóźniej z końcem kolejnej tury, zgodnie ze str. 249.

## Uścisk Giganta — pełna ścieżka wyposażenia

- Druga broń dwuręczna do walki wręcz jest dostępna w selektorze dłoni i przy zakładaniu z plecaka, bez konieczności odświeżenia strony po zakupie.
- Obie bronie i ich bonusy są aktywne. Zachowują kości obrażeń, a przelicznik STR wynosi 1/20 zamiast 1/10. Dla warunków innych zdolności używany jest efektywny chwyt jednoręczny.
- Wielocios w tej parze używa kosztu dla jednej ręki. Para nie spełnia warunku broni dwuręcznej Egzekucji ani premii wymagających rzeczywistego trzymania broni dwuręcznie. Możliwa jest też para broni jedno- i dwuręcznej.
- Pojedyncza broń dwuręczna bez drugiej broni wręcz zachowuje zwykłe parametry. Nie przyznajemy automatycznie prawa do łuku dwuręcznego w drugiej dłoni ani do zestawu broń dwuręczna + tarcza.
- Cofnięcie zakupu/utrata dostępu wyłącza drugą broń, ale jej zapis i przedmioty nie są kasowane. Zakładanie z plecaka zachowuje wymieniane przedmioty i ich bonusy.
- Rozdzielono fizyczną liczbę rąk broni od efektywnego chwytu w regułach. Rozwiązanie uprawnienia nie wywołuje rekurencyjnie calculate; przetestowano też Krasnoluda liczącego magiczne przedmioty.
- Opisy szczególnych cech fizycznego typu broni (np. miecz dwuręczny: premia po Paradzie) nie są odrębnym silnikiem proców. Ich interpretację przy Uścisku należy ustalić z MG, jeśli również mają przechodzić na tabelę jednoręczną.

## Zakres każdej zdolności

Płatność/odnowienie wymienione jako automatyczne oznaczają istniejący system plus poprawki tego zadania. „Do decyzji” oznacza brak wystarczających danych w aktualnym interfejsie, nie zgodę na pomijanie warunku.

| Str. | Zdolność | Automatyka / pozostała obsługa |
|---|---|---|
|252|Gniew|+1 Gniewu po „Następna tura”, do maksimum. Koniec walki lub zgłoszony czas poza walką zeruje Gniew. +1 po rzeczywistych obrażeniach ataku podstawowego wymaga zgłoszenia wyniku ataku.|
|252|Walka oburącz|Profile obu aktywnych broni i informacja o dodatkowym ataku; potwierdzenie ataku wyzwalającego i wykorzystanie dodatkowego ataku do decyzji.|
|252|Kulturystyka|Automatyczny darmowy grant za Atletykę (3), +4 Obciążenia od 40 STR, przed obliczeniem przeciążenia. Dwa rzuty i opcjonalne 2 Kondycji wymagają decyzji/rzutów.|
|252|Rozpłatanie|Opis uwzględnia Masywne Cięcie. Wyzwolenie, 4 stopnie sukcesu, sąsiedztwo celu i zapłata dodatkowego ataku do decyzji.|
|252|Demoralizujący Okrzyk|Koszt/czas/limit okrzyków; kara na kolejną akcję przeciwników pozostaje na ich kartach.|
|252|Podwójna satysfakcja|Wymaga dwóch rzutów obrażeń przeciw temu samemu wrogowi w turze — brak identyfikacji celu w obecnym interfejsie.|
|253|Stan Berserkera|Wyłączny aktywny stan. Formularz rzeczywistych obrażeń generuje 1 Gniewu; Prawdziwy Berserker daje 2 zamiast 1, nie łącznie 3. Całkowita absorpcja nie aktywuje tego naliczenia.|
|253|Wielocios|Koszt głównej broni rozpoznany automatycznie: 5 Gniewu dwuręcznie / 3 jednoręcznie, także 3 w parze z Uściskiem. Uwzględnia Śmiertelnie Spokojnego i Mocny Akord. Po sukcesie zapis następnego ataku (maks. 4 cele). Objęcie obu broni, wybór ręki i liczba trafionych celów do decyzji.|
|253|Krwawy Szał|4 Życia także przy porażce, czas darmowy, limit raz na turę i szansa 75%. Przyrost Gniewu 1d4+1/20 STR wymaga wyniku kości.|
|253|Pragnienie Juchy|Wybór wroga, jego obrażenia i 7 ładunków wymagają zgłoszeń. Nie stworzono licznika zgadującego cel.|
|253|Pragnienie Zmiażdżenia|Wymagania automatyczne; wybór alternatywy Juchy i cztery kolejne akcje, które faktycznie zadadzą obrażenia, wymagają zgłoszeń.|
|253|Ulepszony Stan Berserkera|Stałe +1/+1/+2 ruchów i +3 Szybkości. W Stanie Berserkera przy co najmniej 6 Gniewu +1 obrażeń podstawowych. Na koniec spełniającej warunek tury przypomnienie o 2 Życia, bez automatycznego leczenia.|
|253|Grad Ciosów|Koszt, czas, odnowienie; wymaganie broni trzymanej jednorącz, także z Uściskiem. Efekt w obecnej turze, informacja o trzech atakach i ich wyliczonych szansach −30. Liczba wykonanych dodatkowych ataków wymaga rozróżnienia rodzajów ataku.|
|253|Uścisk Giganta|Wyposażenie, bonusy obu broni, STR/20, efektywny chwyt, koszty oraz ograniczenia innych zdolności; szczegóły wyżej.|
|254|Gniewne Uderzenia|Koszt/czas/odnowienie i szansa, w tym Stan bitewny. +4 Gniewu wymaga potwierdzenia trafienia, nie samego sukcesu rzucenia.|
|254|Szał Zemsty|Potrzebne potwierdzenie otrzymania obrażeń w zwarciu, sprawca i wykorzystanie odwetu w najbliższej turze.|
|255|Heroiczny cios|Koszt, także pełny koszt przy porażce, powtarzanie, Stan bitewny i wyjątek Śmiertelnie Spokojnego. Przy ulepszonym stanie pokazany wyliczony zakres krytyka/200%; sam wynik d100 pozostaje przy stole.|
|255|Triumf|Wzór maksimum i premie Krzykacza/Pieśniarza bez odnawiania punktów. +1 za każde 30 zgłoszonych minut poza walką, do maksimum; częściowe okresy zachowane pomiędzy zgłoszeniami, końcem walki i reloadem.|
|255|Okrzyk bitewny|Koszt/czas/limit. +10 do pierwszej własnej akcji wymaga rejestru wszystkich akcji (także poza zdolnościami), więc nie dodano go do każdej akcji bez ograniczenia. Cudze premie ręczne.|
|255|Heroiczny Skok|Koszt/czas oraz obliczalna szansa Atletyka+10; zachowano premię specjalizacji. Wrogie cele i obrażenia ręczne.|
|255|Prawdziwa Szarża|+1 do opisu/zgłoszenia obrażeń Szarży; dodatkowy Gniew po udanym ataku z Szarży wymaga potwierdzenia wyniku.|
|255|Heroiczny rzut|Koszt, zasięg, szansa i limit 1 rzutu na turę. Potrzebny wybór broni z ekwipunku do obliczenia jej obrażeń i sprawdzenia jednoręczności.|
|255|Łamacz Mieczy|Opis Rozbrojenia pokazuje WS+MBB+10 i 0,5 tury, zgodnie z akcją ze str. 10. Przeciwstawny test i ruch broni wymagają wyniku przeciwnika.|
|255|Zwycięski Zryw|Pokonanie wroga, następny atak i 1d4 leczenia pozostają ręczne; nie przywrócono usuniętego przycisku nieprzytomności celu.|
|255|Kontratak|Potrzebny sukces Parady, sprawca i decyzja o zapłacie 1 Kondycji. Nie nakładamy −15 na zwykłe ataki ani nie dopuszczamy krytyka tego dodatkowego ataku.|
|256|Stan bitewny|+5 do podstawowych ataków wręcz, Parady, Uniku, dostępnego Bloku oraz szans uderzeń/reakcji. Stany zastępują się, nie kumulują.|
|256|Pokonanie|Automatyczny timer dwóch tur od kolejnej tury; zadawanie 50% obrażeń po zniweczeniu wymaga rozstrzygnięcia ataku na celu.|
|256|Wykorzystanie Słabości|Potrzebna informacja, czy konkretny cel jest ranny. Nie dodano premii do wszystkich obrażeń bez tego warunku.|
|256|Egzekucja|Koszt, czas, limit i wymóg rzeczywistego chwytu dwuręcznego. Wymóg broni może zostać pominięty wyłącznie jawnym wyjątkiem MG. Stan Życia celu i 200% do decyzji.|
|256|Nagła Śmierć|Krytyk ataku podstawowego, tożsamość celu i wykorzystanie darmowej Egzekucji wymagają zgłoszenia.|
|256|Ulepszony Stan Bitewny|+1d4−1 do podstawowych obrażeń bronią faktycznie trzymaną dwuręcznie, bez kumulacji w renderze. W stanie opis krytyków i 200%; do wyboru mnożnika potrzebny rzut.|
|256|Zabójczy Cios|Koszt/czas 0,5 tury; po sukcesie następny atak ma znacznik obrażeń prawdziwych i ×2 przeciw Osłonie. Timery i zużycie przez istniejące zgłoszenie ataku. Rabat po faktycznych obrażeniach Heroicznego Ciosu wymaga zgłoszenia obrażeń.|
|256|Mistrz pojedynków|+4 zakresu krytyka w profilu ataku bronią dwuręczną, nie do wszystkich umiejętności. +10 przeciw samotnemu przeciwnikowi wymaga informacji o wrogach do 5 j.|
|257|Wir Ostrzy|Płatność aktywacji i odnowienie. Wybór broni, rzuty dwóch podtrzymań, czas/płatność kolejnych tur, porażka podtrzymania i liczba trafionych wrogów do decyzji.|
|257|Masywne Cięcie|Automatyczny darmowy grant za poziom 15 i Rozpłatanie; rzeczywista zmiana jego opisu (3 Gniewu dwuręcznie, bez przepoławiania trafienia/krytyka). Wyzwolenie nadal wymaga wyniku ataku.|
|258|Podstawy obrony|Wojownik otrzymuje bazowy Blok tarczą dopiero z tym pasywem. Nie kasujemy tarczy ani pozostałych premii przedmiotu przy braku uprawnienia.|
|258|Płomienna obrona|+1 Gniewu wymaga potwierdzenia zniweczenia akcji Blokiem/Paradą. Samo trzymanie tarczy nie generuje Gniewu.|
|258|Grzmotnięcie tarczą|Tarcza wymagana, czas/koszt/szansa i odnowienie dwóch tur. Potęga Pancerza i Ciężki Metal działają automatycznie.|
|258|Okrzyk obronny|Koszt/czas/limit i timer 2 tur od kolejnej. Zużycie bonusu +15 przez następną reakcję wymaga zgłoszeń reakcji, dlatego nie dodano +15 na stałe do wszystkich reakcji.|
|258|Prowokujący Okrzyk|Koszt/czas/limit; Prowokacja (2) i jej cele na kartach przeciwników.|
|258|Walnięcie|Koszt/odnowienie, zapis i wygaśnięcie wzmocnienia następnego ataku, zużycie istniejącym przyciskiem ataku. Przerwanie i Wyciszenie na trafionym celu ręczne.|
|258|Wiara w mięśnie|Automatycznie korzystniejsza z wartości STA/SPT w Odwadze i dodatkowe +5 do testu, przed zaokrągleniem końcowym. Bez nadpisania korekt.|
|258|Uderzenie Grzmotu|Koszt/czas/szansa/obrażenia, w tym Nawałnica. Przyrost Gniewu wymaga liczby faktycznie trafionych celów.|
|259|Ostatni Bastion|Timer do końca kolejnej tury; komunikat przy 0/ujemnym Życiu uwzględnia przytomność, nie zmienia progu śmierci i nie leczy.|
|259|Stan Obronny|+1 dostępna reakcja w aktywnym stanie.|
|259|Blok tarczą|Wymagana tarcza, +10 do Bloku do początku następnej tury; z Ciężkim Metalem o turę dłużej. Premia przestaje działać po utracie tarczy/uprawnienia.|
|259|Potęga Pancerza|Dopisanie aktualnego Pancerza do obrażeń Grzmotnięcia tarczą przez istniejącą warstwę wpływu pasywów; uwzględnia nowy bonus Stanu Obronnego.|
|259|Ciężki Metal|Dodatkowa tura Bloku tarczą przy aktywacji; udane Grzmotnięcie tarczą przedłuża trwający efekt o jedną turę.|
|259|Pancerna Szarża|+1/20 STA do informacji o obrażeniach Szarży i zgłoszenia Szarży; bez dodawania tego bonusu do wszystkich ataków.|
|259|Ignorowanie Bólu|Płatność/limit, timer do początku kolejnej tury. Formularz obrażeń odejmuje Osłonę, Pancerz/Odporność, następnie połowi utratę Życia i zaokrągla w dół dla wpisanego typu obrażeń. Podgląd pokazuje osobną redukcję; działa też na prawdziwe obrażenia, które ignorują Pancerz/Odporność, nie ten efekt.|
|259|Dewastacja|Pełny koszt 1 Kondycji także przy porażce. Po sukcesie +1d4 do następnego ataku, łączy się z innymi znanymi premiami (np. +1d4−1 ulepszonego stanu i Mocnym Akordem). Zużycie istniejącym zgłoszeniem ataku. Klątwa −10 na celu ręczna.|
|259|Ulepszony Stan Obronny|Stałe +10 maksymalnego Życia bez leczenia. W Stanie Obronnym +1 obrażeń podstawowych i +1 Pancerza.|
|259|Nawałnica Grzmotu|Istniejąca automatyczna premia +1/5 poziomu do Uderzenia Grzmotu. Dobrowolna dopłata 1 Gniewu i 1 Kondycji po sukcesie wymaga wyboru wariantu.|

## Interakcje z istniejącymi talentami i ścieżką

- Śmiertelnie Spokojny zachowuje koszt Gniewu 0 także po rozwiązaniu wariantu Wielociosu. Mocny Akord odejmuje 3 od właściwego kosztu, nie dwa razy.
- W Stanie Berserkera Prawdziwy Berserker daje 2, nie 3 Gniewu po obrażeniach. Podstawowa generacja 1 nie jest dublowana.
- „Szarże za szarżami” zużywa istniejący znacznik darmowej Szarży i nie pobiera tury; standardowy koszt Kondycji nadal obowiązuje (darmowa akcja nie oznacza braku kosztu zasobów).
- Premie Wojownika nie nadpisują ręcznych korekt, talentów, Pieśniarza, danych broni ani historii nabycia.

## Propozycje i pytania wymagające decyzji użytkownika

1. **Wyniki ataków.** Czy rozbudować istniejące zgłoszenie ataku o rękę/źródło, stopnie sukcesu lub wynik d100, trafienie, faktyczne zadanie obrażeń i opcjonalny identyfikator celu? Pozwoliłoby to rozliczać Gniew, dodatkowe ataki, Rozpłatanie, Podwójną satysfakcję, Gniewne Uderzenia, Nagłą Śmierć i rabat Zabójczego Ciosu. Alternatywa: pozostawić wyniki przy stole i dać tylko przyciski potwierdzenia konkretnych efektów. Zgłoszenie krytyka obecnie nie odróżnia pewnie ataku wręcz od strzału ani nie wskazuje tego samego wroga.
2. **Reakcje i odwet.** Czy dodać zgłoszenie skutecznej Parady/Bloku oraz „otrzymałem obrażenia w zwarciu od tego wroga”? Obsłuży Płomienną obronę, Kontratak, Szał Zemsty i zużycie bonusu Okrzyku obronnego. Sam przycisk obrażeń nie zna atakującego ani sposobu ataku.
3. **Stan celu.** Propozycja: jawne opcje „cel ranny”, „cel poniżej 1/3 Życia” i „samotny przeciwnik, brak innych do 5 j.” albo pełniejszy rejestr przeciwników. Który wariant wybrać dla Wykorzystania Słabości, Egzekucji i Mistrza pojedynków?
4. **Warianty i dobrowolne koszty.** Czy wprowadzić wybór: Wielocios jedną/obiema broniami (oraz którą ręką), Heroiczny rzut — konkretna broń z dłoni/plecaka, opcjonalna dopłata Nawałnicy i opcjonalne 2 Kondycji Kulturystyki? Nie pobieramy tych dopłat bez decyzji gracza.
5. **Jucha i wyniki kości.** Czy dodać ręczny licznik Juchy powiązany z wybranym wrogiem, z przyciskiem wydania 7 ładunków i wyborem zwykłego efektu/Zmiażdżenia? Dla Krwawego Szału potrzebne jest pole rzeczywistego wyniku 1d4; karta nie powinna losować ani zakładać wyniku sama.
6. **Wir Ostrzy i dodatkowe ataki.** Czy kolejne podtrzymania mają mieć oddzielne przyciski sukces/porażka, z automatycznym kosztem i czasem, oraz pole liczby trafionych wrogów? Dla Gradu Ciosów i ataku drugą bronią należy odróżnić zwykły atak od wykorzystania dodatkowej akcji, żeby nie zużyć niewłaściwego limitu/wzmocnienia.
7. **Leczenie i pokonanie wroga.** Nadal obowiązuje wcześniejsze ręczne leczenie i brak zgłoszeń nieprzytomności celu. Czy to zachować, czy zezwolić na automatyczne własne leczenie 2 Życia z ulepszonego Berserkera oraz jawne ręczne aktywowanie Zwycięskiego Zrywu? Losowe leczenie i cudze cele nadal wymagają rzeczywistych danych.
8. **Granice interpretacji.** Czy całkowicie pochłonięte obrażenia albo samookaleczenie Krwawym Szałem mają generować Gniew Stanu Berserkera? Obecnie automat reaguje na dodatnią utratę Życia z formularza obrażeń. Czy szczególne cechy broni dwuręcznych używanych z Uściskiem mają przechodzić na odpowiedniki z tabeli jednoręcznej? Nie zgadujemy tych dodatkowych reguł/proców.

## Weryfikacja

- `warrior-books`: 70 asercji mechaniki + zakup/ekwipowanie z plecaka, refundacja bez utraty przedmiotów, reload, Krasnolud i mobile.
- `warrior-defense-ui`: rzeczywisty formularz obrażeń, kolejność Osłona/Pancerz/50%, przytomność Bastionu, reload i wygaśnięcia.
- Regresje: talenty/Triumf, Pieśniarz, dostęp i wymagania, czas i zasoby, broń/kostur/obciążenie, korekty Podsumowania, UI/offline i struktura.
- Końcowy zestaw regresji: **30/30 PASS** (w tym wszystkie 114 ścieżek, 1311 wariantów poziomów, 34 specjalizacje oraz interakcje Druida/Grymuaru).
- Fixture testu edycji Bloku otrzymał Podstawy obrony, ponieważ samo wyposażenie Wojownika w tarczę nie spełnia już wymagania pasywnego.
