# Mnich, Kapłan, Druid — ustalenia i wdrożenie

Źródło: Warcraft RPG **10.1.0**, tekst PDF w `BOOK.pages`, str. 292–329. Warunki środowiska Szamana: opisy Pocisku Błyskawic, Pocisku Wody, Rozerwania Magmy i Leczącego Deszczu. Bieżące odpowiedzi użytkownika mają pierwszeństwo przed starszymi pytaniami w audytach klas.

## Ustalone granice

- Kapłan: leczenie ręczne, bez wyboru celu. Druid: leczenie i Osłony możliwe do zastosowania na innym sojuszniku pozostają ręczne. Nasionka ręczne. Mnich: opcjonalne wpisanie własnego leczenia/Osłony; pominięcie oznacza ręczne rozliczenie, nie anulowanie już wykonanego rzutu.
- Nie prowadzimy Życia przeciwników, instancji Gradu ani cudzych efektów. Grad pyta o trafione ciosy w celu odzyskania Energii; Latający Smok pyta o trafione cele przy posiadaniu Przeminęło z trafieniem krytycznym. Wynik 0 pozwala nie naliczyć zwrotu, jeśli Kopnięcie nie było krytyczne.
- Przerzut Koncentracji: jawny koszt 1 Przygotowania, bez losowania. Przycisk przy Nie odpływamy! i kompaktowy przy szansie Koncentracji.
- Bieg po ścianie ręczny. Efekty innych postaci, katalizatory i przeciwstawne testy rytuałów ręczne.
- Premie Druida: Naturalna korelacja, Równowaga świata, Pazur, Dziki ryk i Zamaszysty cios zużywane/rozliczane po potwierdzonym trafieniu. Istniejące ustalenia Wojownika/Pieśniarza o zużyciu przy deklaracji pozostają bez zmian.

## Nowy moduł

`assets/ksiegi-decyzje.js`, klasyczny skrypt po `kaplan-mnich-ksiegi.js`. Integracje w rzucaniu, obliczaniu, opisach, czasie, zdarzeniach, przywołaniach i UI. Nowe opcjonalne, walidowane `classBooks` przechowuje zapas gorzałki w ml (UI w litrach), esencję i powiązania broni, warunki otoczenia, historię picia i konsekwencje Prawdziwego Wskrzeszenia. `soulId` broni jest opcjonalny, zachowywany w plecaku, dłoniach i walidacji. Klucz localStorage i dotychczasowe ID bez zmian.

### Mnich

- Gorzałka: ekwipunek i pasek zasobów przy Antałku, koszty 0,1/0,15/0,2/0,25/0,4 l; brak zapasu wymaga istniejącego wyjątku MG. Porażka pobiera połowę. Niekończący się Antałek nie finansuje przelewania alkoholu na inne istoty. Trzep liczy litry zużyte w walce; picie przypomina o Mocnej Głowie, Mityczna głowa przesuwa próg na czwarte użycie.
- Osłony mają znane źródło/czas, nowa własna Osłona zastępuje poprzednią; pominięta wartość pozostaje ręczna. Równowaga Gorzelnika ma zgłoszenie zdanej Koncentracji przy zdolności.
- Nauki klasztorne: pytanie o krytyk po udanym Detoksie/Mgle, następne Kopnięcie darmowe i bez Energii. Ognista Pięść: pytanie o blok/reakcję, przywrócenie limitu bez zwrotu poniesionego czasu i zasobów.
- Połączenie Duszy: wybór esencji przy zakupie i dropdown w szczegółach; późniejsza zmiana wymaga potwierdzenia MG. Wielokrotny wybór broni przy zakupie lub później. Ponad 3 bronie tylko po potwierdzeniu MG. Medytację łączenia broni (co najmniej 30 min) rozlicza się jawnie w Upływie czasu. Efekty na cudzych celach są przypomnieniami; własne premie są w profilach ataków. Krytyk Wody korzysta z istniejącego zgłoszenia Krytyka, Celowanie Wiatru ma przyciski.
- Medytacja 15 min/godzina przesuwa czas raz; redukcja Szaleństwa wymaga rzeczywistego d4. Chmurka: aktywność, odwołanie, koszt kolejnych tur. Pieśń Chi-Ji: przesunięcie chmury oraz checkbox przebywania w niej; własna Pieśń Nadziei i pytanie o leczenie d4, inni ręcznie.
- Statuetki: wspólny limit, zastąpienie lub dodatkowa za zgodą MG. Rzeźbiarz Mirażu daje wyjątek od limitu i własne parametry przywołania; ich akcje/aury na cudzych postaciach ręczne.

### Kapłan

- Pocieszenie i Krzyż Płomieni pytają po sukcesie o rzeczywiście odzyskaną Energię. Samodyscyplina wyłącznie przypomina o d4 pod Odwagą.
- Nagana wybiera posiadaną Pokutę/Porażenie i odpowiedni koszt; przy jednej posiadanej nie pyta o wariant. Premia pozostaje po porażce wzmacnianego zaklęcia, znika po sukcesie.
- Pontyfikat pyta o krytyczne leczenie; +2 leczenia ręcznie, skrócenie Porażenia automatycznie. Hymn narasta tylko po sukcesie, maks. 4, wygasa po minucie poza walką, nie od samego końca walki.
- Kontrola jest ręcznym zasobem do 5, bez przycisku wydawania. Święta Nova pyta o co najmniej 3 istoty, aby pierwszą próbę wykonać darmowo.
- Wejrzenie, Kontrola Cieni, Sieć Myśli zaznaczają istniejące zatrzymanie regeneracji. Objęcia Wampiryzmu pytają o obrażenia dopiero przy następnej odpowiedniej zdolności z obrażeniami. Śmierć i Widmo wymagają rzeczywistych wyników, nie utożsamiają sukcesu z obrażeniami. Pustka wymaga potwierdzenia nałożenia efektu kontroli.
- Uderzenie Wizji zwiększa kość Uderzenia Umysłu do d8 bez nowych wyborów celu/efektu. Prawdziwe Wskrzeszenie zapisuje zmniejszenie maksymalnej Energii na następny dzień i trwałe wydanie Przeznaczenia przy jawnym przerzucie.

### Druid i wspólne UI

- Kompaktowe checkboxy warunków otoczenia pojawiają się tylko przy posiadanych zdolnościach mających z nimi synergię. Dzień/noc nie pochodzą z zegara komputera. Te same kontrolki obsługują wymienione warunki Szamana.
- Zaćmienie: aktywacja, płatne podtrzymanie do limitu, ręczny przycisk krytycznego przedłużenia. Darmowe zastępuje płatne; zgłoszenie go po zapłacie oddaje ten koszt zamiast podwajać przedłużenie.
- Atak i Strzał podstawowy: pytanie o trafienie tylko przy właściwym efekcie. Premie obrażeń i przypomnienia są widoczne w Podsumowaniu / Twojej Karcie.
- Orzeźwiająca Moc Natury: wyłącznie koszty, bez dalszego wyboru efektu/celu. Mówca zwierząt włącza istniejącą blokadę regeneracji.
- Po Następnej turze: checklista uśpionych Sadzonek. Brak zaznaczenia = brak przebudzenia. Przebudzone zachowane; nowo przebudzone mają 3 tury działania.
- Astrologia pyta o rzeczywisty łączny czas i dodatkowe pełne godziny; PDF nie podaje bazowego czasu, więc go nie zgadujemy. Zielone usta przesuwa czas o minutę. Limit nocy odnawia wyłącznie Odpoczynek — nowy dzień. Checkbox odpoczynku w jednym wierszu.

## Weryfikacja

Nowe testy: `class-books-decisions` (52 sprawdzenia), `class-books-decisions-ui`, `class-books-lifecycle` (26 sprawdzeń), `class-books-choices-ui`. Starsze `druid-audit` i `druid-audit-ui` dostosowano do jawnie zmienionej reguły potwierdzonego trafienia: dodano potwierdzenia, nie usunięto asercji synergii. Wyjątek Mirażu ma osobną walidowaną flagę przywołania, nie wynika z edytowalnych notatek. Ostateczne wyniki w odpowiedzi z sesji. `HANDOFF.md`, PDF, build i publikacja bez zmian.

Wynik zestawu tematycznego: **27/27 PASS** (cztery nowe testy oraz księgi klas, transformacje, astromancja, odnowienia, upływ czasu/podtrzymanie, Łotr, Paladyn, wymagania, zwroty ksiąg, przywołania/Grymuar, Wojownik, korekty, dzienne limity/wyjątki, wyjątki zasobów i struktura). Po ostatnim uszczelnieniu flagi Mirażu, czasu działania statuetek i wyjątków limitów ponownie **6/6 PASS**: lifecycle, oba nowe UI, companions-tasks-events, grimoire-special-summons, struktura. Nie jest to cała kolekcja testów; znanych starszych problemów casting-turns / casting-outcomes z HANDOFF nie uznano za naprawione.
