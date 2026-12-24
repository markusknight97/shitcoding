# Ścieżki v10.1.0 — zakres wdrożenia

## Najnowsze: Szalony Naukowiec (Łowca, str. 84)

Wdrożono wszystkie cztery perki poziomu 1 (ścieżka nie ma wyboru): „Naukowiec” daje dostęp do Księgi Technologii i osobną pulę 3 PU wyłącznie na projekty (utrata pancerzy lekkich jest ostrzeżeniem w panelu, bez automatycznego usuwania przedmiotów), „Nieoczekiwane modyfikacje” pokazuje próg INT ≥ 30 oraz limity ⌊INT/20⌋ + ⌊poziom/2⌋ dla znanych Przełomowych Ulepszeń i 2 + ⌊poziom/5⌋ dla Towarzysza, „Wiedza o Świecie (1)” jest naliczona automatycznie, a „+4 INT” wchodzi do Cech. Poziom 3 daje „Technologiczne Bronie”: przycisk w panelu pobiera 1 PP i trwale oznacza wyposażoną broń, która odtąd liczy obrażenia z INT zamiast bazowej cechy; czas i części za 10 srebra rozlicza gracz. Poziom 8 to wybór „Miotacza Spreju” albo „Tasaka oscylacyjnego”, poziom 14 — „Eksperymentów biologicznych”, „Innowacyjnych Wzmocnień” albo „Mechaniki doskonałej”, a poziom 21 automatycznie daje „Wynalazcę Doskonałego” (+1 do obu limitów Ulepszeń). „Innowacyjne Wzmocnienia” dodają automatycznie +5 do ataków i strzałów podstawowych. Tabela 20 Przełomowych Ulepszeń (str. 537–539) ma osobną zakładkę „Przełomowe”: opracowanie wymaga INT ≥ 30, kosztuje 4 PP i 1 godzinę (czas ręcznie), można wybrać wiersz lub rozliczyć losowanie 1d20; limit znanych zależy od INT i poziomu. Aplikacja na Zwierzęcego Towarzysza pobiera PP z tabeli (czas i materiały ręcznie), respektuje limit 2 + ⌊poziom/5⌋, +3 z „Podatności Tkanek” i +1 z „Wynalazcy Doskonałego”. Statblock automatycznie zmieniają: Ostrza Zagłady, Dramatyczne Operacje, Pełne Opancerzenie, Odrażające Macki, Przerost, Hybrydyzacja, Zombestia, Podatność Tkanek, Obślizgłe cielsko, doczepiany ogon i warunkowa „Mechanika doskonała”; efekty aktywne, Miotacz Spreju, Tasak oraz dodatkowe ataki/strzały pozostają adnotacjami. „Eksperymenty biologiczne” znają wszystkie Mutageny i dają przycisk zwrotu PU za wcześniej opracowane Mutageny; procedura na humanoidach jest ręczna. Zdejmowalne Ulepszenia można usunąć bez zwrotu PP. Moduł `szalony-naukowiec.js` i `przelomowe-ulepszenia.js`; testy `narzedzia-pages/szalony-naukowiec.test.cjs` oraz `narzedzia-pages/przelomowe-ulepszenia.test.cjs`.

## Jazda Partyzancka (Łowca, str. 83)

Wdrożono automatycznie wszystkie trzy perki poziomu 1 (ścieżka nie ma wyboru): „Bliskozasięgowiec” — utrata Księgi Strzelectwa, dostęp do Księgi Oręża Wojownika I–II oraz darmowe „Triumf” i „Gniew” (Energia pozostaje dostępna; zasoby Gniewu/Triumfu rozliczane są ręcznie), „Dosiadanie Przyjaciela” — „Jeździectwo (2)”, Księga Manewrów Jeździeckich I–II i ruchy wszystkich Towarzyszy +1/+1/+2, oraz +2 STR/+2 CHA. „Kulbaka” dodaje Zwierzęcemu Towarzyszowi +2 Kondycji i +5 do Uniku, Parady i Wytrzymałości. „Adept Broni Dwuręcznych” dopisuje w podsumowaniu warunkową adnotację o +1,5 zasięgu ataku podstawowego i +1/20 STR obrażeń krytycznych, gdy jeździec na wierzchowcu używa broni dwuręcznej. Trafienie Towarzysza −15, zniesienie kary −20 do Uniku jeźdźca, powtarzane ataki, Bolas, Przejmowanie Ciosu, Sidła, Skok Gniewu, Jeździeckie Trafienia, Mistrz Pułapek, Grupowe Łowy i Nawałnica Grozy pozostają w panelu do rozliczenia przy stole. Moduł `jazda-partyzancka.js`; test `narzedzia-pages/jazda-partyzancka.test.cjs`.

## Władca Bestii (Łowca, str. 82)

Wdrożono wybór 1 z 4 perków poziomu 1 („Treser” — +4 CHA i darmowy „Trik”, „Myśliwy” — +4 PER i „Przeszukiwanie (1)”, „Poszukiwacz Przygód” — +4 AGY i „Wiedza o świecie (1)”, „Pustelnik” — +4 SPT i „Koncentracja (1)”). „Adept jeździectwa” daje „Jeździectwo (2)”, dostęp do Księgi Manewrów Jeździeckich I–II oraz ruchy Towarzyszy +1/+1/+2; brak kary -30, gdy jeździec i wierzchowiec atakują w tej samej turze, pozostaje adnotacją (str. 498). „Zwierzęce Zmysły” dodaje Zwierzęcemu Towarzyszowi +1 reakcję i +5 do Uniku, Parady i Wytrzymałości. „Dobrze wykarmiony” automatycznie dodaje +4 Życia wariantowi defensywnemu; efekty ofensywnego i przebiegłego typu są rozliczane przy akcji. „Dotyk Przyjaciela” przyznaje „Wylizanie Ran”, a leczenie w walce, „Taktyka Walki Zaczepnej”, „Padnij!”, „Nie padaj!”, „Koordynacja” i samo przywołanie z „Wezwania Władcy” pozostają opisane w panelu do ręcznego rozliczenia. „Szybcy i krytyczni” dają +5% krytyka bohaterowi i Zwierzęcemu Towarzyszowi w pierwszych 3 turach walki. „Wezwanie Władcy” ma licznik 2 użyć dziennie w `dailyUses['wladca:wezwanie']`; limit raz na godzinę i przywołanie dwóch towarzyszy są ręczne. Moduł `wladca-bestii.js`; test `narzedzia-pages/wladca-bestii.test.cjs`.

## Łowca Grubego Zwierza (Łowca, str. 81)

Wdrożono wybór 2 z 4 perków poziomu 1 („Treser”, „Myśliwy”, „Poszukiwacz Przygód”, „Pustelnik”) wraz z automatycznymi premiami Cech i rangami umiejętności („Myśliwy” daje +3 PER i „Przeszukiwanie (1)”, „Treser” — darmowy „Trik”). Poziom 4 pozwala wybrać +3 STA lub +3 CHA, a poziom 8 automatycznie dodaje +2 STR, +2 STA i +2 PER. „Pewna Ręka” ma dzienny licznik 3 przerzutów zapisywany w `dailyUses['lowca:pewna-reka']` i odnawiany po nowym dniu; „Pewne Oko” po potwierdzonym krytyku ataku lub strzału podstawowego przywraca 1 użycie. „Zabójcza Precyzja” dodaje +1/20 PER do obrażeń ataków podstawowych; „Prosto w Czachę!” pozostaje adnotacją warunkową. Moduł `lowca-grubego-zwierza.js`; test `narzedzia-pages/lowca-grubego-zwierza.test.cjs`. Warunkowe efekty — „Przewaga liczebna” (+5), „Trofea Myśliwskie” (limit i wartość), dodatkowe +3%/+2% krytyka wobec dużych celów, „Jak na strzelnicy” (odbicie strzału) oraz 200% krytyka z dystansu i +1 wobec celu bardzo dużego z „Prosto w Czachę!” — panel opisuje, ale rozlicza je gracz przy stole.

## Wybraniec Dzikich Ostępów (Łowca, str. 80)

Wdrożono dostęp do Ksiąg Równowagi i Odnowienia (I krąg obu od poziomu 1, II krąg wybranej księgi, III krąg przez „Hołd Natury”), dwie darmowe zdolności I kręgu do wyboru w panelu ścieżki, „Gwiazdę Przewodnią” (+1 SPT za każdy próg 6/11/16/21, PD +6+1/10 SPT i +1 PU za próg), „Hołd Natury” (+4 PU i III krąg wybranej księgi), „Znaki na Niebie” (+4 maks. Energii i +10 do szansy zdolności), „Błogosławieństwo Bogini” (+1 STA i +1 SPT za element tkaniny; pełny pancerz tkaninowy daje +1/15 SPT do ataków i strzałów podstawowych oraz +1 Energii na turę), „Obrońcę Natury” (+4+1/15 SPT maks. Życia i +1/+2 Odporności towarzysza) i „Potęgę Konstelacji” (+3% szansy na krytyk, ładunki 1+⌊SPT/20⌋). Ładunki Konstelacji są liczone w panelu i automatycznie po potwierdzonym skutecznym ataku lub strzale podstawowym; „Księżycowe Ostrze” daje darmowe rzucenie Księżycowego Ognia po trzech skutecznych akcjach typu atak, a „Księżycowe Strzały” po krytyku strzału. Darmowe rzucenie ma osobną kartę z przyciskiem i nie zużywa Energii ani puli tur. „Duch-Zwiadowca” to akcja przywołania (1 minuta, raz na godzinę), z czasem działania 10+1/2 SPT minut i jednym statblockiem „Duchowy Zwiadowca” w Towarzystwie. „Walący się Nieboskłon” przyznaje Spadające Gwiazdy z efektem powtórnym (2) i +1/20 PER obrażeń, a „Skąpane w świetle gwiazd ostępy” wydłuża Dar Dzikich Ostępów do 3 tur. Moduł `wybraniec.js`; test `narzedzia-pages/wybraniec.test.cjs`. Krytyki zdolności, obszar Spadających Gwiazd, cele i efekty sojusznicze nadal rozlicza gracz przyciskiem lub w panelu; test odniesienia pul odświeżono o zmianę SPT tej ścieżki na poziomie 25.

## Tarczownik (Paladyn, str. 79, 469–473)

Wdrożono dostęp do Księgi Tarczownika w kręgach I–II i usunięcie Księgi Pomsty, darmowe „Podstawy obrony”, wybór jednego z dwóch „Niegodziwych narzędzi” („Wielka Tarcza Opieki” albo „Dwie tarcze sprawiedliwości”), „Dotyk światła” (zasięg „dotyk” i koszt Energii −1 dla Księgi Światła), „+1 PU, +10 Odwagi” oraz „Ciało i duch” (STA +1/5 końcowego SPT). Talenty Tarczownika z poziomów 5/10/15/20/25 pojawiają się w drzewku Paladyna po wykupieniu „Ścieżki Tarczy”; talent „Tarcza to życie” otwiera III krąg Księgi Tarczownika. Automatycznie naliczane są progi Wigor Tarczownika (40 STA — +3 Obciążenia, 55 STA — +2 maks. Życia) oraz bliźniacze tarcze (Blok ze średniej obu tarcz +5%, Ruch/Szarża/Bieg +1/+1/+2 z „Ciężarem Tarcz, Lekkością Serca”). Moduł `tarczownik.js`; test `narzedzia-pages/tarczownik.test.cjs`. Ograniczenia broni i obrażenia tarczy jako broni, parada z średniej WS/SPT, atak drugą tarczą, blok po Sprincie oraz efekty sojuszników i zdarzeń przy stole pozostają do rozliczenia ręcznego.

## Kleryk Kuźni

Wdrożono dropdown Broni Duszy (4 bronie, str. 525), wyposażanie i zachowanie dotychczasowych przedmiotów, właściwe wzory obrażeń/strzału i dynamiczne premie Cech; Węglowy Smok podnosi MBS. Dary Kuźni: katalog 20 wpisów, darmowy Kowal, jawna nauka innych przepisów w limicie poziomu i osobna zakładka Wzmocnienia. Inżynier daje Technologię, Majstra i automatyczną pulę 4 PU wyłącznie na projekty. Walka oburącz daje +3 WS i drugi wiersz obrażeń również dla identycznych broni. Szczegółowy zakres i braki: `KLERYK-KUZNI-STATUS.md`. Moduł `kleryk-kuzni.js`; test `narzedzia-pages/forge-cleric.test.cjs`. Poznanie przepisu nie oznacza automatycznego nałożenia jego efektu na sprzęt.

## Wynik bieżącego etapu

Katalog obejmuje **114 ścieżek, 657 bloków poziomów** (w tym osobne bloki podścieżek Służebnika Legionu). To wdrożenie wspólnej obsługi ścieżek, **nie kompletna automatyzacja wszystkich ich mechanik**.

### Działa automatycznie

- Panel progów poziomów z pełnymi opisami z lokalnego podręcznika, również z kontynuacji stron.
- Zwykłe wybory 1/2/3 perków, bez wybierania za gracza i bez powtarzania tej samej opcji.
- Zachowywanie wyborów osobno dla każdej pary klasa/ścieżka; zapis, import i ponowny wybór ścieżki.
- Katalog zdolności jest zawsze ograniczony do dostępnych ksiąg i kręgów (także widoki Zakupione/Posiadane); sam dawny zakup nie przyznaje uprawnień. Dostępy automatyczne i ręczne wskazania księga/krąg nadal się sumują.
- Zmiana klasy lub ścieżki po zakupach wymaga potwierdzenia. Plan liczony jest na kopii; anulowanie nie zmienia postaci. Po zatwierdzeniu nieaktywne/niedostępne zakupy są usuwane z uwzględnieniem utraty kolejnych wymagań. PU wracają przez cofnięcie zakupów do puli zwykłej, podstawowej lub tej samej ograniczonej (ta ostatnia może być nieaktywna po zmianie ścieżki). Nadal dostępne zakupy i ręczne dostępy pozostają. Usuwana jest historia otrzymania zwróconej zdolności, chyba że postać nadal posiada ją z darmowego źródła; ponowny zakup ustala nowy poziom nabycia. Nieznane archiwalne zakupy bez rozpoznanego kosztu pozostają zachowane.
- Wyłączenie premii i grantów po obniżeniu poziomu / zmianie ścieżki, bez kasowania wyborów.
- Stałe, jednoznaczne bonusy zapisane jako osobne liczbowe punkty, np. `+2 STR, +2 STA`, oraz jawne reguły nazwanych perków z `mechanika-sciezek.js`.
- Wybory Cech w prostych liczbowych punktach, w tym alternatywy `lub` i wybór kilku różnych Cech.
- Zdefiniowane rangi startowe bez zapisywania fikcyjnych zakupów PU.
- Stałe i wybrane perki w zakładce Zdolności, z podziałem bierne/aktywne, opisem, poziomem i źródłem.
- Jawnie wymienione darmowe zdolności z `granty-sciezek.js`; nie zużywają PU. Grant pojedynczej zdolności nie otwiera całej księgi.
- Powiązanie rozpoznanych wariantów z talentem specjalizacji albo wcześniejszym wyborem (np. Nekrolita, Inżynieria Plagi).
- Osobny wybór podścieżki Służebnika Legionu i rozdzielone premie poziomów 16/21.
- Wybory Żołnierza Upadłych z poziomów 19/22 sterują istniejącym silnikiem Progu Obłędu. Stare ręczne potwierdzenia pozostają obsługiwane, dopóki gracz nie zapisze wyboru danego poziomu w nowym panelu.
- Przedsiębiorca: Filia jako stały perk oraz jeden inny wybór poziomu 9.
- Dodatkowe jawne uprawnienia do ksiąg wybranych perków Kowala Wojennego, Rycerza Śmierci i Nekrolity. Pozostałe wcześniejsze dostępy i pule ksiąg nadal obsługują `zdolnosci.js` / `pule-ksiag.js`.
- Zachowana wcześniejsza dedykowana implementacja Kapłana Uczty, w tym przepisy i migracja specjalizacji do talentów.
- Magiczne Ostrze: odnośniki do Glifów (str. 529), Pancerze Lekkie −4 maksymalnej Energii. Tajemna Mobilność jest biernym źródłem modyfikującym Błysk: akcja darmowa, raz na turę, koszt **łącznie 2 Energii według polecenia użytkownika** (odstępstwo od podręcznikowego „+2”, czyli 3 łącznie). Parametry i ograniczenie są zielone; rzucanie odlicza zmieniony koszt. Zmiana ścieżki, poziomu lub wybranego perka wyłącza modyfikację. Alternatywne, niezidentyfikowane źródła darmowego Błysku i zwolnienie z kosztu z ich tytułu nadal rozlicza się ręcznie.
- Pole Dostępne Reakcje: bazowo 1, rozpoznane premie Jednoręczności (tylko przy wolnej drugiej dłoni, dodatkowa reakcja −15 do szansy), Reakcji tajemnej (dodatkowa reakcja −25) i Wilka Morskiego. Notatki pokazują darmową pierwszą Paradę/Unik na randze 3, darmowy Blok oraz czasową reakcję Spostrzegawczości (3). To stały limit, nie licznik wydawania reakcji; nie obejmuje jeszcze wszystkich bonusów innych ścieżek i zdolności.

Przy każdym perku panel pokazuje **„Automatycznie” tylko dla faktycznie naliczanych wartości/grantów**. Opis sam w sobie nie jest implementacją mechaniki.

### Obrażenia używanej broni

Obrażenia w „Twojej karcie” i Ekwipunku mają jawne dane kości/przelicznika. Aktywny **Szybki Atak** (także darmowo ze ścieżki Magiczne Ostrze) przełącza ataki wręcz bronią jednoręczną na AGY/20; przy pustej drugiej dłoni na **1d8 + AGY/15**. Działa w dowolnej dłoni. Tarcza, przedmiot lub druga broń blokują wzmocnienie za pustą dłoń. Efekt nie modyfikuje broni dwuręcznej ani rzutu/strzału.

Zmienione składniki i wynik są zielone z podpowiedzią wartości bazowej. Każde przeliczenie zaczyna od parametrów ekwipunku. Drugi odmienny wariant obrażeń używanej broni jest pokazywany osobno, bez tworzenia fikcyjnej drugiej broni i bez przyznawania dodatkowych ataków. To jawna implementacja Szybkiego Ataku, **nie wszystkich efektów wpływających na obrażenia**; perk Jednoręczność nadal dotyczy reakcji.

## Nadal wymagają wdrożenia lub rozliczania ręcznego

- Zagnieżdżone wybory: Loa, smocze stada, błogosławieństwa, dodatkowe talenty, wybrane księgi/kręgi i darmowe zdolności do wyboru poza dotychczasowymi modułami.
- Opcje dodatkowo płatne, np. drugi perk Nekrolity za 3 PU.
- Wymagania wejścia, wymagania wcześniejszych perków, potwierdzanie zadań i naliczanie ich nagród; sam poziom nie potwierdza zadania.
- Część nazwanych premii, wzory zależne od innych Cech, wyposażenia, zasobów i liczby istot. Wdrożony jest tylko jawny zakres oznaczony w panelu.
- Pełna integracja wszystkich specjalnych rang, zwrotów za ich nakładanie, podwyższeń rang i wyjątków od wymagań.
- Zmiany wzorów Życia/Energii, nowe zasoby oraz wyposażenie i pieniądze otrzymywane na start.
- Pozostałe dostępy/utraty ksiąg, zwroty PU i pule ograniczone wynikające z wyborów.
- Zmiany kosztów, czasów, obrażeń i efektów innych zdolności oraz przyznawanie wszystkich ich awansów.
- Czasowe i warunkowe efekty walki, liczniki użyć (poza jawnymi licznikami ścieżek, np. „Pewna Ręka”), wyzwalacze, aury i bonusy sojuszników. Nie doliczamy ich bezwarunkowo do postaci.
- „Dotyk Natury” z Nieczystego dotyku Kaznodziei Xaviusa nie ma jednoznacznego wpisu w katalogu zdolności. UI ostrzega i nie podmienia go arbitralnie na „Uzdrawiający Dotyk”.

## Pliki i testy

- `dane-sciezek.js`: wygenerowany katalog opisów; aktualizacja: `node narzedzia-aktualizacji/build-paths.cjs`.
- `efekty-broni.js`: efekty obrażeń nakładane na wynik obliczeń, bez zmieniania zapisanych broni; `narzedzia-pages/weapon-effects.test.cjs`: obie dłonie, jedna/dwie bronie, tarcza, przedmiot, dwuręczność, broń miotana, zielone wartości, usuwanie efektów, zapis i widok mobilny.
- `mechanika-sciezek.js`: walidacja, wybory, aktywność, jawne premie i uprawnienia.
- `tarczownik.js`: dostęp do księgi, dar „Niegodziwych narzędzi”, „Dotyk światła”, „Ciało i duch”, Wigor i bliźniacze tarcze; `narzedzia-pages/tarczownik.test.cjs`.
- `wybraniec.js`: księgi Druida i darmowe zdolności, Gwiazda Przewodnia, Hołd Natury, Znaki na Niebie, Błogosławieństwo Bogini, Obrońca Natury, Duch-Zwiadowca, Potęga Konstelacji, Księżycowe Ostrze/Strzały i darmowe rzucenie Księżycowego Ognia; `narzedzia-pages/wybraniec.test.cjs`.
- `lowca-grubego-zwierza.js`: premie poziomów 1/4/8, dzienny licznik „Pewnej Ręki”, odnowienie przez „Pewne Oko” i obrażenia „Zabójczej Precyzji”; `narzedzia-pages/lowca-grubego-zwierza.test.cjs`.
- `jazda-partyzancka.js`: premie poziomu 1, rangi Jeździectwa, ruchy Towarzyszy, Kulbaka i warunkowa adnotacja Adepta Broni Dwuręcznych; `narzedzia-pages/jazda-partyzancka.test.cjs`.
- `szalony-naukowiec.js`: premie poziomu 1, pula 3 PU na projekty, limity Przełomowych Ulepszeń, modyfikacja broni na INT, +5 z Innowacyjnych Wzmocnień i adnotacje warunkowe; `narzedzia-pages/szalony-naukowiec.test.cjs`.
- `przelomowe-ulepszenia.js`: tabela 20 Ulepszeń, pula znanych, losowanie 1d20, limity znanych i u Towarzysza, aplikacja/zdjęcie, koszt PP, Mutageny z Eksperymentów, zmiany statblocku i zakładka „Przełomowe”; `narzedzia-pages/przelomowe-ulepszenia.test.cjs`.
- `granty-sciezek.js`: jawne granty nazwanych perków, z księgą przy niejednoznacznej nazwie.
- `narzedzia-pages/all-paths.test.cjs`: wszystkie ścieżki, 1311 przypadków poziomów, 871 opcji; obliczenia, import, granty, usuwanie efektów, podścieżki, UI, zapis, offline i 390 px.
- `narzedzia-pages/book-access-refunds.test.cjs`: filtr uprawnień, dostęp ręczny/rasowy/ścieżki, potwierdzenie/anulowanie zmiany i zwroty do właściwych pul bez usuwania nadal dostępnych zakupów.
- `reakcje.js`: stały limit reakcji oraz notatki o darmowych/czasowych reakcjach. `narzedzia-pages/magic-blade.test.cjs`: energia, reakcje i ich ograniczenia, modyfikacja/opis/koszt Błysku, Glify, zapis i cofanie efektów.

Test katalogu sprawdza pokrycie i niezmienniki. **Nie dowodzi zgodności wszystkich mechanik z podręcznikiem.** Dalsze prace wymagają osobnych, jawnych reguł i testów skutków każdej złożonej ścieżki.
