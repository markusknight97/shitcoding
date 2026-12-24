# Pogromca, Wojownik Żywiołów i Karczemny Awanturnik

Źródło zasad: Warcraft RPG **10.1.0**, strony **61–63** (`BOOK.pages`, zgodne z wersją projektu). Nie zmieniano PDF ani HANDOFF.md. Nie budowano/publikowano wydania.

## Decyzje użytkownika

1. Harpun i Kufel są rzeczywistymi przedmiotami ze skalowanymi premiami tylko podczas używania. Kufel może być talizmanem albo bronią.
2. Od poziomu 13 można utrzymywać dwa **różne** Dary jednocześnie.
3. Karczemna Bójka trwa **minutę**, nie 3 tury: 10 tur zegara gry. Kolejne wyzwolenia odświeżają minutę; maksymalnie 2 ładunki.
4. Pijany Zwycięzca pyta o aktualną karę z Tabeli Mocnej Głowy i dodaje podaną wartość do wszystkich szans akcji. **Nie** śledzi trzech następnych akcji, znoszenia kary ani czasu tej premii. Korekta pozostaje w istniejącym globalnym modyfikatorze akcji, również po zapisie i końcu walki. Dalszą zmianę wykonuje gracz. Standardowy godzinny darmowy użytek i koszt kolejnych użyć w Przygotowaniu pozostają niezależne od tej korekty.

## Implementacja

Rdzeń: `assets/wojownik-morza-zywioly-karczma.js` / `WarcraftWarriorFurther`, klasyczny defer po Berserkerze, przed `app.js`. Integracje z wyposażeniem, źródłami zdolności, rzucaniem, efektami, czasem, talentami, pulami PU i reakcjami. Bez rejestru wrogów i nowych głównych paneli.

### Pogromca

- Jednorazowy Harpun w plecaku, skalowane STR/STA i Parada po wyposażeniu; magiczny przedmiot. Warianty Furia/Oręż rozpoznają także nazwy perków zawierające specjalizację w nawiasach. Oręż: dodatkowe STR/STA/PER/AGY, chwyt dwuręczny i profil 1d12+STR/8. Furia: 1d10+STR/15.
- Księga Harpunnika i darmowe zdolności; nowa oddzielna pula **2+floor(poziom/5) PU**. Wilk Morski zachowuje granty umiejętności i dodatkową reakcję. Niedostępne lekkie/płytowe elementy powodują przypomnienie, nie kasowanie przedmiotów ani korekt MG.
- Upór: +2 OM i +3 Kondycji. Okrzyk: +5 CHA w warstwie Cech, przed obliczaniem statystyk. Bez litości!: grant MBS do rangi 3.
- Cel Gniewu: pytanie na początku kolejnej tury walki o kategorię największej pobliskiej istoty; 0/1/2 Gniewu, bez zapisu celu.
- Zatwardziały Myśliwy: potwierdzenie udanego rzutu podstawowego niezależnie od reakcji; niekumulowane +7 Wytrzymałości do początku następnej tury.
- Harpun Przeznaczenia: darmowa pewna aktywacja, koszt 1 Przeznaczenia, +5 podstawowego ataku Harpunem, +4 Inicjatywy, +3% krytyka lub Bloku według aktywnej tarczy. Maksimum 30 tur; koniec walki kończy efekt. Opis przypomina moment aktywacji przy inicjatywie.
- **Ręcznie:** rozmiary wrogów i premie Pogromcy Krakenów, ostateczny cios/reakcja Furii/Triumf Okrzyku, deduplikacja wroga, podwójne cyfry i dodatkowy strzał Bez litości!. Nie dodano globalnego zgłoszenia śmierci celu.

### Wojownik Żywiołów

- Osobna Energia Żywiołów: 5+floor(poziom/5), +2 na 17 i 22; Barbarzyńca +2 tylko przy czterech skórzanych elementach pancerza. Te premie **nie zwiększają Gniewu**. Zachowane korekty maksimum i uzupełnianie tylko wcześniej pełnej puli.
- Istniejące pule i wybór księgi poziomu 17 zachowane. INT w polach obrażeń czterech ksiąg zastępowana SPT; nie zmieniamy pozostałych testów ani danych źródłowych.
- Cztery aktywne Dary: darmowe/pewne, 10 tur. Wspólny limit jednej, od 13 dwóch aktywacji na godzinę; dwa osobne godzinne odnowienia. Ponowne użycie już aktywnego Daru zablokowane, również gdy drugi slot jest wolny.
- Powietrze zmienia ruch; Ogień daje Gniew na końcu tury; Woda daje Energię i od 13 własne leczenie 2; Ziemia daje stałą własną Osłonę przez istniejący mechanizm `WarcraftClassBooks.ownShield`, bez kumulowania. Zachowano jego wspólną zasadę zastępowania własnej śledzonej Osłony.
- Większe Dary/Ryk: cudze obrażenia, testy, Osłona sojusznika i wybory celów w komunikatach do rozliczenia przy stole. Nie losujemy kości.
- Barbarzyńca: +1 reakcja, +5 szansy zdolności/ataków, +2% krytyka, +2 Energii przy pełnych skórach. Gniew Żywiołów liczy rozpoznane opłacone koszty Gniewu, także po porażce; kolejna opłacona próba zdolności z czterech ksiąg zużywa premię. Odrzucona próba jej nie usuwa. Kredyt przechodzi przez koniec walki.

### Karczemny Awanturnik

- Pijak: darmowy Antałek/Gasimy Światło, dostęp Gorzelnika zamiast Protekcji, UM zastępowana własną Wytrzymałością (bez ponownego doliczania globalnego modyfikatora). Specjalizacja Zawodowy alkoholik daje III krąg i standardowe +5 szansy księgi.
- Osobna Energia Awanturnika: 4+floor(STA/5), +2 od 13, ewentualne Bycze Życie, ręczna korekta maksimum; +1 naturalnej regeneracji na turę także przy upływie czasu poza walką. Koszty Energii i Gniewu są rozdzielone.
- Kufel jednorazowo w plecaku. Przycisk w istniejących Bonusach ścieżki przełącza przedmiot **w plecaku** pomiędzy bronią i talizmanem; wyposażonego trzeba najpierw zdjąć. Premie naliczane raz, bez utrwalania ich w ręcznych polach Cech.
- Gniewne Popijanie: rozpoznane koszty Gniewu w obecnej turze; od 5 Antałek krótszy o 0,5, a już darmowy generuje dodatkowe 0,5 tury. Do bitki: od 3 koszt Oddechu 1 Energii i +1 obrażeń; Spowolnienie trafionego celu ręczne.
- Rozwalmy tę budę!: normalne obrażenia improwizowanych broni, bez ich ujemnego modyfikatora obrażeń (kara do trafienia pozostaje). Heroiczny rzut zachowuje rzeczywisty wybór przedmiotu z dłoni/plecaka. Przy potwierdzeniu kufla/butelki/beczki +1 obrażeń i formularz rzeczywistego 1d4 Gniewu; anulowanie wyniku oznacza ręczne rozliczenie, nie cofnięcie rzutu.
- Szał od gorzały: +4% krytyka do końca następnej tury po użyciu Antałka/Łyku. Rozsierdzony: opcjonalna dopłata 1 Gniewu i pokazane dodatkowe 1d4/2d4 Osłony (2d4 ściśle poniżej 1/3 Życia). Rzeczywistą pełną Osłonę wpisuje się w istniejącym formularzu Antałka.
- Karczemna Bójka: potwierdzone obrażenia podstawowe/wybranego improwizowanego Heroicznego rzutu → +1 Energii i ładunek do 2, odświeżenie minuty, premie Heroicznego Ciosu/Rzutu. Niewygasła minuta przechodzi przez koniec walki bez odnowienia.
- Zamykamy Bar: +1d4 w opisie efektywnych obrażeń Gasimy Światło; szczególny skutek Ogłuszenia na odpornej istocie ręczny. Nie deklarujemy ogólnego silnika wszystkich wzmocnień ataku Mnicha i cudzych efektów.

## Zapis i ograniczenia

- Nowe opcjonalne `pathBonuses[...].furtherItem` walidowane; przedmioty `slayerHarpoon`, `brawlerMug`, talizman `pathItem: 'brawler-mug'`. Dawnych nazw/przedmiotów własnych nie nadpisujemy ani nie migrujemy według samej nazwy.
- Zasoby `elemental-energy` / `brawler-energy`; stany `warrior-further:*`, timery `time:warrior-further:*`; odnowienia `combatEvents.cooldowns['warrior-gift-0/1']` i `brawler-winner`.
- Nie wszystkie ręczne wydatki i zewnętrzne zmiany zasobów są rozpoznanymi kosztami zdolności. Ręczna korekta Gniewu nie jest automatycznie wydatkiem ścieżki.
- Brak nowego formatu pliku, zmiany klucza localStorage i zmian prawdziwego profilu. Nie instalowano zależności na C:. Przy końcowym przebiegu 25.10 brakowało dotychczasowego Playwright z TEMP C:; odtworzono Playwright/Chromium oraz cache npm wyłącznie w `.tmp/testy/` na D:.

## Testy

Dedykowany `warrior-further`: **78 sprawdzeń rdzenia**, rzeczywisty popup Pijanego Zwycięzcy, reload i mobile. Obejmuje przedmioty, specjalizacje, dwie pule płatności, Dary, odnowienia, własną Osłonę, kredyt Gniewu, progi, Karczemną Bójkę przez pełną minutę i koniec walki oraz import. To wybrane scenariusze, nie dowód pełnego silnika każdej zdolności tych ksiąg.

`pools-review` początkowo wykazał różnicę starego hasha. Zidentyfikowano ją: nowa zamierzona pula Harpunnika w dwóch wariantach Pogromcy. Test **nie podmienia historycznego hasha**: w osobnej przeglądarce wyłącza tylko nową deklarację puli, potwierdza oryginalny hash, a bieżące wyniki pozostałych ścieżek porównuje 1:1. Dodatkowo sprawdza wzrost o jedną pulę i 7 PU na poziomie 25.

### Końcowy przebieg — 25.10.2026

**21/21 PASS w jednym przebiegu:**

```powershell
node narzedzia-pages/regresja.cjs warrior-further knight gladiator berserker warrior-books warrior-talents warrior-triumph warrior-inputs warrior-inputs-ui warrior-defense-ui warrior-paths-review equipment-review ability-state-review pools-review daily-review companions-review all-paths time-passage action-types startup struktura
```

- `warrior-books` wcześniej zatrzymał się na ukrytej wyszukiwarce. Test teraz klika istniejące rozwinięcie katalogu przed wyszukiwaniem; nie zmieniono w tym celu aplikacji ani asercji mechanik. Pełny zestaw 70 sprawdzeń i jego UI przeszedł.
- `all-paths`: 114 ścieżek, 1311 kombinacji poziomu i 871 opcji; zachowane wcześniejsze ostrzeżenie o niejednoznacznym grancie Druida „Nieczysty dotyk / Dotyk Natury”.
- Runner nadal ustawia TEMP/TMP/TMPDIR na D:. Jeśli dawna biblioteka na C: nie istnieje, a odtworzona na D: jest dostępna, korzysta z `narzedzia-pages/playwright-preload.cjs`. Nie pobiera ani nie instaluje nic automatycznie, nie wymaga edycji historycznych importów we wszystkich testach.
- `startup` i `struktura` obejmują HTTP/file://, kolejność skryptów i niezmieniony PDF. Nie uruchamiano pełnej kolekcji wszystkich testów projektu ani wydania Cloudflare.

### Kontrola Cech Harpuna i Kufla — 25.10.2026

Na prośbę użytkownika osobno zweryfikowano **dokładne różnice wszystkich dziewięciu Cech**, nie tylko opisy przedmiotów. `warrior-items-attributes` wykonał **841 porównań wektorów** dla poziomów 1–25: obie dłonie, zablokowana druga dłoń, wszystkie specjalizacje Pogromcy, dwuręczny Oręż, Kufel jako talizman, sam plecak, zdjęcie przedmiotu, duplikaty i import/reload.

- Harpun: STR/STA po `1+floor(poziom/5)`; Oręż od poziomu 10 dodaje jeszcze po 1 STR/STA oraz po `2+floor(poziom/5)` PER/AGY.
- Kufel: STR +2; STA/CHA po `1+floor(poziom/5)`, identycznie jako aktywna broń i talizman.
- Sam plecak i nieaktywna druga dłoń nie dają Cech; usunięcie z wyposażenia odbiera premie. Dwie kopie Kufla nie podwajają premii ścieżki.
- Wynik: **2/2 PASS** w jednym przebiegu: `warrior-items-attributes warrior-further`. Nie stwierdzono błędu naliczania Cech; kod aplikacji nie wymagał zmiany w tej kontroli.

### Przełącznik Kufla w Ekwipunku — 25.10.2026

Na kolejną prośbę dodano w rozwiniętej karcie Kufla w plecaku przycisk **Zmień na talizman / Zmień na broń**. Wybiera konkretny wpis po ID, nie pierwszy znaleziony Kufel. Pozostawiono także wcześniejszy przycisk w Bonusach ścieżki. Harpun nie ma tego przełącznika.

Przełączanie zachowuje ID, nazwę, opis, wagę, rzadkość i wspólne ręczne premie (Cechy, Pancerz, OM). Broń zachowuje własny rekord, dzięki czemu powrót po zapisaniu karty nie gubi np. dodatkowych obrażeń. Rozwinięcie karty pozostaje otwarte po zmianie. Przełączenie nadal dotyczy przedmiotu w plecaku — wyposażony trzeba najpierw zdjąć.

Końcowy przebieg **5/5 PASS**: `mug-switch empty-hand-equip warrior-further startup struktura`. Nowy test obejmuje rzeczywiste kliknięcia, obie strony konwersji, zachowanie dodatkowych premii/opisu/masy, reload, założenie talizmanu i mobile. Nie zmieniano HANDOFF ani PDF, nie publikowano wydania.
