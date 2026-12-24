# Mag — przegląd czterech ksiąg i automatyka

**Aktualizacja po odpowiedziach użytkownika 1–9:** bieżące wdrożenie i decyzje opisuje `MAG-DECYZJE-2026-10-21.md`. Zastępuje odpowiednie pytania i starsze ograniczenia poniżej. Ognisty Cios zostaje ręczny; użytkownik oczekuje doprecyzowania darmowego Podpalenia Piromanii i pocisków Płomienia Feniksa. Nie wyłączać komputera — polecenie odwołane.

Źródło: Warcraft RPG **10.1.0**, str. **369–382**, tekst PDF w `BOOK.pages`. Przejrzano opisy wszystkich **71 zdolności**, sprawdzono ich nagłówki na stronach źródłowych i porównano z silnikiem rzucania, efektów, przywołań, czasu oraz talentów. Nie oznacza to pełnej automatyki Maga.

## Wdrożone w tym przebiegu

- `assets/mag.js`, klasyczny skrypt przed `app.js`. Nowe opcjonalne `mageBooks={heat,idle}`, walidacja zapisu/importu. Historyczne ID, klucz zapisów i PDF bez zmian.
- Przyspieszenie Fazowe: **+3 AGY przed obliczaniem parametrów pochodnych**; poprawne zielone źródło premii w Cechach. Darmowy ruch nadal wymaga decyzji gracza — przypomnienie po rzucie, bez automatycznego przemieszczania.
- Tajemne Mistrzostwo: **+2 maksimum Energii, +10 Wyczucia Aury**. Podstawy różdżek i kosturów: **+5 Uniku/Parady przy faktycznym używaniu kostura**. Piromania: **+4 krytyka**. Skupienie Magii: **+1 maks. Przygotowania**, aktywacja płaci Przygotowaniem, daje **+1+INT/10 krytyka przez 10 minut**. Zwiększanie maksimum nie odnawia zasobów.
- Automatyczne tworzenie brakujących liczników **Lodowe Sople (5)** i **Przeładowanie (4)** w istniejącym panelu zasobów, bez duplikowania/rugowania własnych liczników. Nie inicjalizujemy brakujących zasobów w `calculate()`.
- Mistrzostwo Energii: udany Tajemny Wybuch dodaje dokładnie jeden ładunek (maks. 4), porażka usuwa wszystkie. Istniejące mnożenie kosztu i dodatkowe kości korzystają z tego licznika. Tajemne Pociski zużywają Przeładowanie i wypisują właściwe **2dN** — rzeczywisty wynik nadal ręczny. Usunięto stary, dublujący rozliczenie kod.
- Sople: udane rzucenie aktywnej zdolności Mrozu dodaje 1 (maks. 5); wystrzelenie wymaga pięciu i zużywa pięć, bez samogenerowania. Porażka nie generuje, zakończenie stanu nie generuje. Koniec walki sam nie kasuje Sopli; minuta zgłoszonego czasu poza walką je usuwa. Każda kolejna walka/rzut/zgłoszenie ruchu lub ataku zeruje licznik przerwy.
- Wzmocnione spowolnienie zwiększa drugi parametr Spowolnienia o 1 we wszystkich opisach; Zlodowacenie pokazuje konkretną karę Uniku na celu. Istniejące Awanse Piromanii i Lodowych Włóczni zachowane.
- Ognisty Pocisk ma poprawne parametry również w rzeczywistym wariancie rzucania (`1d10 + (floor(poziom/5)−1)d4`, 0 Energii), nie tylko w informacyjnym panelu. Mroźna specjalizacja otrzymuje wydłużenie spowolnienia z pasywnej zdolności.
- Lodowa Tarcza: **+1 Pancerza wyłącznie podczas aktywnego stanu**. Ognista/Lodowa Tarcza bez wymyślania niepodanego kosztu; można aktywować przez istniejące „Rzuć”. Reaktywne efekty na napastniku pozostają ręczne.
- Płomień Feniksa: **+2 Odporności, po następnej turze +1, po kolejnej 0**. Po już istniejącym zgłoszeniu Krytyka pamiętany bieżący/poprzedni numer tury i dopuszczany wyjątek użycia obok innej zdolności. Pociski i odłamki ręczne.
- Rozproszenie: jawny wyjątek użycia obok innego zaklęcia, w obu kolejnościach. Własny limit pojedynczego użycia w turze zachowany; koszt Energii płatny. Takie dodatkowe użycie nie zabiera czasu przeznaczonego na zwykłe zaklęcie.
- Nagrzewanie: istniejące zgłoszenie Krytyka z wybraną, posiadaną aktywną zdolnością daje **+1 Inicjatywy do końca walki i 1 Nagrzania**. Krytyk podstawowy nie generuje Nagrzania. Przycisk wydania 3 ładunków przyznaje **+10 krytyka przez 3 tury** (od aktywacji, zgodnie z konwencją zwykłych efektów czasowych); blokada kumulacji. PDF nie podaje limitu zgromadzonych Nagrzań — nie narzucono limitu 3. Same ładunki nie mają w opisie końca trwania, dlatego nie kasują się z Inicjatywą.
- Ewokacja: udany rzut przywraca **INT Energii, do maksimum**, nie obcina wartości już ponad maksimum. Istniejący godzinny limit jest zachowany również po końcu walki i maleje przy Upływie czasu.
- Timery: Runa Ognia liczy bieżącą oraz 10 kolejnych tur, Pryzmat 5, Lodowa Kula 3. Kilka Run/Pryzmatów ma osobne timery, nie nadpisuje się. Nie egzekwujemy limitu Pryzmatów bez zgłoszenia ich wcześniejszego zniszczenia.
- Mage-specific efekty czasowe, stany i pozostałe odnowienia są przenoszone przez reset numeru tury przy końcu walki, bez odnowienia czasu. Inicjatywa i znacznik ostatniego Krytyka kończą się z walką. Nie przebudowywano całego silnika odnowień innych klas.
- Wyczarowanie Jedzenia pobiera rozpoznany **1 Punkt Przygotowania**. Zebranie Magii pobiera **3 Energii aktywacji**, z wyraźnym przypomnieniem o ręcznym podtrzymaniu. Nie domyślamy się celu ani liczby zjedzonych ciastek.

## Mapa wszystkich zdolności

„Bazowe” = istniejące parametry/opis/koszt/rzut, bez silnika obrażeń i cudzych celów. „Pytanie” odsyła do decyzji niżej.

| Księga / zdolność | Stan |
|---|---|
| Uniwersalna: Kontrola Płomieni | Bazowe; oddziaływanie na otoczenie ręczne. |
| Kontrola Wody | Bazowe; woda i pozycje ręczne. |
| Kontrola Wiatru | Bazowe; odrzucenie/otoczenie ręczne. |
| Telekineza | Opis i obliczane formuły; przemieszczanie przedmiotów ręczne. |
| Naprawa | Fabularna, czas/materiały według MG. |
| Lewitacja | Koszt aktywacji bazowy; cel, regeneracja i kontrolowane efekty: pytanie 4. |
| Rozproszenie | Koszt oraz dodatkowe użycie w turze; wybór rozpraszanego efektu ręczny. |
| Iluzja | Bazowe; czas/odwołanie/regeneracja: pytanie 4. |
| Zaklinanie | Zachowany dostęp do Zaklinania i grant Odczarowania; poza silnikiem ksiąg Maga. |
| Wyczarowanie Jedzenia | Przygotowanie płatne; czas, masa i przedmiot: pytanie 5. |
| Wyczarowanie Napoju | Bazowe; naczynie, masa, ilość, wersja po Awansach: pytanie 5. |
| Plecak bez dna | Wymaga oznaczenia schowanych przedmiotów: pytanie 6. |
| Świetlik | Bazowe; obiekt/pozycja i darmowe przemieszczenie ręczne. |
| Ukazanie Myśli | Bazowe; hologram i koncentracja ręczne. |
| Utworzenie Kryształów Komunikacji | Katalog przedmiotu istnieje; materiały i produkcja: pytanie 5. |
| Utworzenie Kryształu Many | Katalog istnieje; ilość pyłu nieokreślona: pytanie 5. |
| Specjalizacja w Iluzjach | Cztery warianty: pytanie 4. |
| Ogień: Kula Ognia | Bazowe, zachowane Ognisty Pocisk/talenty; cudze obrażenia ręczne. |
| Podpalenie | Bazowe i dotychczasowe Awanse Piromanii; obrażenia okresowe na celu ręczne. |
| Ognisty Cios | Broń/ręka i trafienie: pytanie 2. |
| Płomienne Ostrze | Faktyczny dystans ruchu: pytanie 2. |
| Wypalenie rany | Bazowe; losowe leczenie i cel ręczne, zgodnie z dotychczasowym kontraktem. |
| Spopielenie | Bazowe; cudze obrażenia przebijające ręczne. |
| Ognista Tarcza | Aktywacja stanu; wyzwalacz i trafienie napastnika ręczne. |
| Uderzenie Płomieni | Bazowe; opcjonalny mniejszy obszar: pytanie 3. |
| Runa Ognia | Osobne timery; wejście celu i wybuch ręczne. |
| Pirowybuch | Bazowe; obrażenia na celu ręczne. |
| Nagrzewanie | Zgłoszenie istniejącego Krytyka, Inicjatywa, licznik, wydanie trzech i timer. |
| Deszcz Meteorów | Bazowe koszty; podtrzymanie i testy ochrony: pytanie 3. |
| Ostrze Żywego Ognia | Istniejąca podmiana obrażeń Płomiennego Ostrza; aktywacja: pytanie 2. |
| Piromania | +4 krytyka, dotychczasowe Awanse; darmowe Podpalenie po trafieniu: pytanie 2. |
| Ogniste pociski | Bazowe; odzyskanie Energii zależy od trafień: pytanie 1. Zniżka nauki: pytanie 9. |
| Przyzwanie Feniksa | Istniejący silnik przywołań; działania Feniksa i pasywne efekty jego pocisków nie są pełną automatyką. |
| Płomień Feniksa | Własna Odporność i wyjątek po Krytyku; darmowe pociski/odłamki: pytanie 2. |
| Mróz: Lodowy Pocisk | Bazowe, wzmocnione spowolnienie/Zlodowacenie w opisie; generacja Sopla. |
| Zamarznięcie | Bazowe i generacja Sopla; teren ręczny. |
| Lodowe Sople | Automatyczna generacja/wydanie/wygaśnięcie; skutki trafienia: pytanie 1. |
| Nova Mrozu | Bazowe i Sople; spętanie wrogów ręczne. |
| Rozbicie Zamrożenia | Bazowe limity i Sople; usunięcie spowolnień na wrogach ręczne. |
| Podmuch Zimna | Bazowe, wydłużenie spowolnienia i Sople; cele ręczne. |
| Wzmocnione spowolnienie | +1 czasu Spowolnienia w efektywnych opisach. |
| Zamieć | Bazowe, wzmocnione spowolnienie i Sople; powtórne obrażenia ręczne. |
| Lodowa Lanca | Bazowy pocisk i Sople; wytworzenie broni: pytanie 2. |
| Lodowa Tarcza | +1 Pancerza w stanie, Sople przy aktywacji, spowolnienie napastnika ręczne. |
| Zlodowacenie | Wyliczona kara Uniku w opisach Mrozu; bez edytowania przeciwników. |
| Pierścień Lodu | Bazowe i Sople; wielkość/pozycje celów i mnożnik obrażeń ręczne. |
| Lodowa Kula | Timer, bazowe koszty/odnowienie i Sople; zranione cele: pytanie 1. |
| Lodowy Blok | Bazowe; własna Osłona, wyjście i hipotermia: pytanie 7. |
| Żywiołak Mrozu | Zachowany silnik przywołania/limitu/czasu; zniżka oraz trafienia: pytanie 1. |
| Lodowe Włócznie | Istniejące Awanse obrażeń Sopli; trafienia i premia następnej tury: pytanie 1. |
| Lodowe pociski | Bazowe, spowolnienie i Sople; dodatkowe zwroty: pytanie 1. Zniżka nauki: pytanie 9. |
| Tajemna: Tajemny Wybuch | Pełny własny licznik Przeładowania, koszt, obrażenia w opisie i reset po porażce. |
| Błysk | Bazowe; zachowane wyjątki Magicznego Ostrza (3 Energii) i Astromancji. |
| Tajemne pociski | Zużycie Przeładowania; zwrot z trafień i kości: pytanie 1. |
| Tajemna Eksplozja | Bazowe; cudze obrażenia ręczne. |
| Podstawy korzystania z różdżek i kosturów | +5 Unik/Parada z kosturem; nie zmienia zapisanej broni. |
| Zebranie Magii | 3 Energii aktywacji; podtrzymanie i cel: pytanie 4. |
| Zaklęcie spowalniające | Bazowe i istniejący limit 4 tur; cudzy czas ręczny. |
| Polimorfia | Bazowe; bez rejestru INT/Życia/prób Koncentracji przeciwnika. |
| Teleportacja | Dwa warianty czasu i podwójny test: pytanie 8. |
| Osłona Mocy Tajemnych | Cel inny niż Mag, koszt od obrażeń: pytanie 8. |
| Tajemne Mistrzostwo | +2 maks. Energii, +10 Wyczucia Aury. |
| Ciasteczka Magiczne | Ilość z kości, jedzenie, masa i timer: pytanie 5. |
| Mistrzostwo Energii | Przeładowanie i zużycie automatyczne; wynik 2dN ręczny. |
| Przyspieszenie Fazowe | +3 AGY; darmowy Ruch przypomniany, nie wykonany za gracza. |
| Pryzmat Arkanum | Osobne timery; wytrzymałość, limit po zniszczeniu i przekształcone trafienia ręczne. |
| Większe tajemne pociski | Bazowe i istniejący limit 4 tur; zwrot Energii z trafień: pytanie 1. |
| Ewokacja | Automatyczny własny zwrot INT, godzinne odnowienie zachowane poza walką. |
| Portal | Stopień, przechodzące istoty, materiały, blokada odzyskiwania i zamknięcie: pytanie 8. |
| Wrota Międzywymiarowe | Dostęp do stopnia 4; jak Portal, pytanie 8. |
| Skupienie Magii | Maks. Przygotowania, koszt aktywacji, własny krytyk i 10 minut; wyjątek obrażeń opisany, bez losowania. |

## Pytania i propozycje do następnego etapu

1. **Trafienia pocisków i wynik kości.** Czy po sukcesie odpowiednich zdolności pytać opcjonalnie o liczbę pocisków, dla których wykonano rzut na obrażenia? Propozycja: 0–3/0–5 (z +1 instancją Skupienia po zgłoszonym krytyku), automatyczne zwroty Energii/Sopli, Lodowe Włócznie i zniżka Żywiołaka. Osobno rzeczywisty wynik **2dN** z Przeładowania; pominięcie wyniku pozostawia ręczne rozliczenie. Dla Lodowej Kuli i ataków Żywiołaka potrzebne zgłoszenie liczby zranionych celów. Nie zakładać trafienia na podstawie samego sukcesu.
2. **Broń i darmowe efekty Ognia.** Proponuję wybór ręki przy Ognistym Ciosie (gdy potrzebny), zużycie premii po potwierdzonym trafieniu. Czy Płomienne Ostrze ma mieć wpis faktycznie przebytego dystansu, czy przycisk „Przemieszczono co najmniej 5 j.”? Czy dodać Lodową Lancę jako osobny profil broni do plecaka/dłoni po wyborze zamiast automatycznego zakładania? Piromania wymaga zgłoszenia krytycznego trafienia zdolnością Ognia, a Płomień Feniksa — osobnych darmowych pocisków w dwóch kolejnych turach. Propozycja: przyciski odblokowane na odpowiedni czas, bez wyboru celów na karcie.
3. **Warianty Ognia.** Czy przed Uderzeniem Płomieni wybierać zmniejszenie obszaru 0–3 (obszar 7→4, szansa −5 za stopień)? Czy Deszcz Meteorów ma mieć osobną aktywację/podtrzymanie (6 Energii + Przygotowanie / 3 Energii), bez pytań o chronione cele, których testy zostają przy stole?
4. **Cele, odwołanie i regeneracja.** Proponuję wybór „na siebie / na sojusznika” tylko tam, gdzie zmienia to własne premie (Zebranie Magii, iluzoryczne przebranie/kamuflaż), z osobnym zakończeniem efektu. Lewitacja i Iluzja potrzebują rejestru własnych aktywnych efektów blokujących regenerację i przycisku odwołania; przy Levitation do INT/10 równocześnie. Czy warianty Iluzji mają być wybierane przed rzutem? Lustrzane Odbicia: koszt +2 Energii, podanie wyniku d4, timer 2+INT/20 tur. Przebranie/kamuflaż: premię do INT/3 powinien zatwierdzić MG, nie należy zawsze przyznawać maksimum.
5. **Tworzone przedmioty Maga.** Czy po sukcesie tworzyć prowiant, napój, kryształy i ciastka w plecaku, z formularzem niepodanej przez PDF masy? Ciastka wymagają wyniku d4+1; zjedzenie daje 30 minut premii maksimum zależnej od INT twórcy (bez regeneracji), reszta ciastek znika po godzinie. Kryształ Many wymaga ustalenia ilości zużywanego Pyłu — opis nie podaje jej wprost. Czy materiały mają być pobierane z plecaka z takim samym potwierdzeniem braków jak w Kuchni? Czy długie rytuały mają automatycznie przesuwać czas, bez bazowej regeneracji rzucającego?
6. **Plecak bez dna.** Propozycja: checkbox przy wybranych przedmiotach, ich faktyczna masa wyłączana z obciążenia, **−3 maksimum Energii za 1 j. schowanej masy**, bez przywracania Energii po wyjęciu. Czy dopuszczać ułamkową utratę maksimum przy masie np. 0,05 j., a końcowe maksimum zaokrąglać zgodnie z kartą? Nie zakładamy, że cały plecak został schowany.
7. **Lodowy Blok.** Proponuję wybór użycia jako reakcji lub 0,5 tury; własna Osłona 15+INT; wyjście za 0,5 tury typu Inne i czasowe wyłączenie działania „stanów”, bez ich usunięcia. Czy hipotermię rozliczać automatycznie według czasu, z podaniem wyniku 3d6+6 przy przedwczesnym ponowieniu? Czy przy utracie Osłony kończyć zamrożenie automatycznie? Długie wyjście po 6 h/dniu wymaga ręcznego testu/MG.
8. **Teleportacja, Portal i cudza Osłona.** Propozycja: Teleportacja wybór 2 tur z dwoma testami lub 5 tur pewnych. Portal wybór stopnia, licznik przechodzących i przycisk zamknięcia; po zamknięciu wynik d12, ewentualnie d4 odnowienia. Czy „ostatni dzień” liczyć jako ruchome 24 godziny, czy reset nowego dnia? Jak rozliczać brakujące materiały i Energię w trakcie przejść? Osłona Mocy Tajemnych: wybór reakcja/0,5 tury i wpis rzeczywistych obrażeń przed pancerzem — czy 1 Energii za każde rozpoczęte, czy pełne 3 punkty? Bez tego nie zgadujemy zmiennego kosztu.
9. **Koszt nauki Ognistych/Lodowych pocisków.** Opis daje −1 PU przy wykupionych Tajemnych Pociskach. Czy zniżka ma zależeć od kolejności nauki i zostać zapisana historycznie, czy działać wstecznie (w tym zwracać PU i znikać po refundacji Tajemnych Pocisków)? Dotyczy też zakupów z ograniczonych pul; nie zmieniono historii PU bez decyzji.

## Weryfikacja

- `mage-books`: **53 sprawdzenia mechaniki + reload i panel UI**.
- `mage-talents`: naprawiono dwie nieaktualne fixture'y, nie zasady: zasób Energii zerowany przed oddzielnym testem zwrotu Tajemnego Ognistego Pocisku (wcześniej pozostawała regeneracja poprzednich tur); przed asercją Glifów/Wzmocnień otwierana zakładka Zdolności (render jest obecnie odroczony).
- Wcześniejszy szerszy przebieg: **22/23 PASS**. `warrior-books` przeszedł część mechaniki, lecz część UI zatrzymała się na `#abilitySearch` wewnątrz zamkniętego `#abilityCatalog` (test nie otwiera zwijanego katalogu). Nie zmieniano tego testu ani mechaniki Wojownika. To nie jest zielony wynik całej kolekcji.
- **Po ostatniej zmianie parametrów Ognistego Pocisku: 13/13 PASS**: mage-books, mage-talents, cooking, cooking-ui, cooking-crafting, action-types, time-passage, time-upkeep, startup, ability-prerequisites, class-books-lifecycle, summary-edits, struktura.
- Brak publikacji, builda i instalowania zależności; nie używano profilu gracza. HANDOFF bez zmian.

## Równoległa korekta Tortu — nowsze polecenie użytkownika

Zastępuje wcześniejsze przenoszenie ładunków między walkami. Koniec walki zeruje `cakeCharges`, ale pozostawia posiłek. Nowa walka przyznaje pełne 3 przed ewentualnym rzeczywistym odzyskaniem Energii. Wejście w Zdolności samo nie przywraca punktu Energii ani nie zużywa ładunku. Ponowne wejście nie odnawia puli. Sam efekt posiłku trwa do odpoczynku / zastąpienia innym posiłkiem. `cooking`: **93 sprawdzenia PASS**, `cooking-ui` PASS.
