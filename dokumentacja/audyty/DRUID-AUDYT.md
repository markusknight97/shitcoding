# Druid — audyt ksiąg i talentów poziomu 5

Aktualizacja 2026-10-21: dalsze wdrożenia i pytania w `DRUID-KSIEGI-2026-10-21.md`. **Dzika Regeneracja leczy już automatycznie na początku trzech kolejnych tur**; stare stwierdzenia o ręcznym leczeniu poniżej są historyczne. Pozostałe granice automatyki nadal obowiązują, o ile nowy audyt nie wskazuje inaczej.

Źródło: `BOOK.pages.find(p=>p.number===N)`, str. **318–329**, zasady Skupienia str. **10**. Przejrzano **57 zdolności: 16 Równowagi, 19 Dzikości, 22 Odnowienia**, w tym **13 pasywnych**. Talenty sprawdzono ze str. 329, ze szczególnym uwzględnieniem wszystkich czterech wyborów poziomu 5.

**To nie jest deklaracja pełnego silnika wszystkich efektów aktywnych i walki z wieloma celami.** Poniżej oddzielono realne obliczenia/stan od skutków pozostających na kartach innych istot lub wymagających zgłoszenia rzutu.

## Talenty 5 → Orzeźwienie

| Wybór | Zmienione działanie i opis |
| --- | --- |
| Większe Orzeźwienie | **1d4+2 Energii dla celu**, odnowienie **3 tury**, koszt nadal 1 Energii. |
| Symbioza | **Koszt 0 Energii**, odnowienie **5 tur**, opis wskazuje sojusznika i Druida; usunięto sprzeczne „Nie można użyć na sobie” i wskazano sojusznika jako cel z dodatkowym efektem na rzucającym. Po sukcesie można wpisać rzeczywisty wynik **1d4** i zastosować go do bieżącej Energii Druida, do maksimum, raz na każdy sukces. Oczekujące wyniki zachowują zapis i nie giną przy kolejnych użyciach. Stan sojusznika pozostaje na jego karcie. |
| Naturalna korelacja | Orzeźwienie dozwolone w formie zwierzęcej. Po sukcesie zapisuje **+10 szansy i +floor(SPT/20) obrażeń do następnego ataku podstawowego**, bez kumulowania. Wynik i źródła w statystykach ataku. Przycisk zgłoszenia wykonanego ataku zużywa premię; nie udajemy, że sama deklaracja rzucenia innej zdolności jest takim atakiem. |
| Oczyszczające Wody | Opis dodaje **Leczenie: 1d4** i **Oczyszczenie celu**. Koszt 1 Energii i odnowienie 4 tury bez zmian. Nie leczy/oczyszcza automatycznie Druida zamiast wskazanego sojusznika. |

Zmiany parametrów są zielone, mają źródło i cofają się przy zmianie talentu/klasy lub poziomie poniżej 5. Strefa Orzeźwienia rozszerza listę celów i zachowuje dodatkowy efekt Symbiozy na Druidzie. Porażka nie generuje zwrotu Symbiozy ani premii Naturalnej korelacji.

## Wszystkie pasywy z ksiąg

| Pasywna zdolność | Stan automatyki / świadoma granica |
| --- | --- |
| Równowaga to życie (318) | +10 Koncentracji w rzeczywistym wyniku i widocznym źródle. Zachowano wcześniejszą poprawkę. |
| Perfekcjonizm (319) | Przycisk Skupienia (czas 1 tura wg str. 10) włącza +10 do następnej umiejętności podstawowej, bez kumulacji; zgłoszenie użycia umiejętności usuwa premię. Nie ma ogólnego licznika połówek tur, więc czas akcji gracz rozlicza ręcznie. |
| Równowaga świata (319) | Udany Księżycowy Ogień zapisuje +1 turę następnego Słonecznego Blasku; udany Słoneczny Blask zapisuje ignorowanie 2 Pancerza następnego Księżycowego Ognia. Aktualny efekt i źródło w szczegółach, zużycie/zastąpienie zgodnie z kolejnymi rzutami. Nie obniża własnego Pancerza. Cel i jego czas działania rozliczane na karcie celu. |
| Niebieski Gniew (319) | +1d6 Księżycowego Ognia i Spadających Gwiazd, +1d4 Słonecznego Blasku. Rzeczywisty wyjątek od wspólnego limitu: po jednym Księżycowym Ogniu i Słonecznym Blasku w turze, w obu kolejnościach. Nie dopuszcza trzeciej niedarmowej zdolności ani powtarzania tego samego promienia. |
| Znak Księżyca (319) | Wybór sojusznika, redukcja kosztów na jego karcie. Cel wyraźnie nie jest Druidą. Nie ma bezwarunkowego −1 do własnych kosztów. Potęga Znaków pokazuje 2 cele. |
| Wejście w cienie (321) | +10 Ukrycia tylko w Kocie; poprawiono rozpoznanie także aktywnych zakupów ograniczonymi PU. Zgłoszenie wyjścia z Ukrycia w Kocie włącza +2 do następnego ataku; zgłoszenie ataku usuwa premię. |
| Żelaznokora skóra (323) | „Przyjmij obrażenia” po rzeczywistej utracie Życia w Kocie/Niedźwiedziu daje +1 pancerza, maks. +2, do początku kolejnej tury. Brak stałego pancerza poza odpowiednią formą. Ręczna zmiana Życia nie jest zdarzeniem obrażeń. |
| Jedność z naturą (323) | **+1 Odporności na Magię** również poza formą. Ulepszone Życie, pancerz i obrażenia Niedźwiedzia/Kota; poprawiona weryfikacja aktywnego dostępu zamiast samej obecności dawnego zakupu. Po **3 Awansach od otrzymania** oddzielne „Rzuć alternatywnie” Zamaszystego ciosu: darmowy czas, **2 Energii i 1 Kondycji**. Zwykły wariant pozostaje. |
| Znak Kłów i Pazurów (324) | Wzór aktualnego AGY, bonus na karcie wybranego sojusznika, nie do własnych obrażeń. Potęga Znaków pokazuje 2 cele. |
| Nasycenie (326) | Rzeczywisty zwrot `floor(zużyta Energia/4)` na koniec tury („Następna tura”), do maksimum. Zlicza rozpoznane koszty rzutów, również faktycznie pobrane po porażce, i odliczone podtrzymanie transformacji. Nie regeneruje przy renderze i nie przenosi reszty z poprzedniej tury. Pozostałe wydatki poza tym mechanizmem nadal ręczne. Pod zasobem widoczne oczekujące odzyskanie Energii. |
| Strefa Orzeźwienia (327) | Lista celów Orzeźwienia rozszerzona o sprzymierzeńców sąsiadujących z celem, łącznie z wybranym talentem 5. Zasoby i oczyszczenia innych postaci pozostają na ich kartach. |
| Znak natury (327) | Aktualny wzór SPT w opisie, leczenie na karcie wybranego sojusznika, nie na sobie. Potęga Znaków pokazuje 2 cele. |
| Rytuał Przejrzystości (328) | Omen Przejrzystości pokazuje odblokowaną alternatywę: 30 minut, dodatkowy Pył, 3 przeciwstawne rzuty UM i wymagane 2 sukcesy. Zwykły przycisk nadal rzuca zwykły Omen, nie zużywa potajemnie Pyłu ani nie wybiera celu rytuału. Sam rytuał rozliczany ręcznie. |

Każda z 13 pasywek ma w szczegółach osobną informację „Obsługa na karcie”, bez zastępowania oryginalnego opisu interpretacją zasad.

## Przegląd wszystkich aktywnych zdolności

Podstawą wszystkich wpisów pozostają koszty, wzory i wymagania katalogu, sukces/porażka, historia Awansów i dostępy. Efekty na cudzych celach nie oznaczają automatycznej zmiany własnych zasobów.

### Równowaga — 11 aktywnych

| Zdolności | Wynik kontroli |
| --- | --- |
| Księżycowy Ogień, Słoneczny Blask, Spadające Gwiazdy | Naprawione modyfikacje Niebieskiego Gniewu i synergie Równowagi świata. Naprawiono też metadane typu Księżycowego Ognia: PDF ma `Typ; pocisk`, co pomijał parser. Dotychczasowe Duch nieba / Gwiazda północna / specjalizacja zachowane. Dzień/noc/zadaszenie nie są bezwarunkowymi premiami do głównych pól. |
| Astrologia | Dostęp/wyjątek Astromancji zachowany; testy, pora nocy i odpowiedź MG pozostają fabularne, bez udawania rzutu bez kosztu na podstawie braku ceny PU. |
| Gwiezdne Wpływy | Dodano rzeczywisty stan następnej zdolności: +5 zasięgu i +10 szansy w istniejących polach, potem zużycie po próbie rzucenia. Nie zmienia pewnej szansy i nie przyznaje zasięgu zdolności bez pola zasięgu. |
| Filar słoneczny | Koszt Światła poranka zachowany; leczenie, wyciszenie i premia sojuszników rozliczane na celach. |
| Gniew | Obrażenia/wzór; Osłona wybranego najbliższego sojusznika zależy od faktycznie zadanych obrażeń i nie jest bezwarunkową Osłoną Druida. |
| Furia Nocy | Wzór, koszt i dostęp. Obszar, 5 tur strefy i dzienna kara −20 nadal zależne od sytuacji, nie od domyślnie wybranej pory. |
| Przejście Fazowe | Koszt i opis reakcji/translokacji; faza, ukrycie przed innymi i przestrzeń nie są pełnym silnikiem mapy. |
| Tajemna Szczelina | Koszt i opis portalu, 5 tur i ograniczenie 1 szczeliny rozliczane w sytuacji gry. |
| Zaćmienie | Koszt aktywacji i odnowienie; wybrana pora/rodzaj obrażeń, podtrzymanie, wydłużanie krytykami i Awanse pozostają warunkowe. Nie dopisano stale +4 krytyka ani +1d4 obrażeń. |

### Dzikość — 15 aktywnych

| Zdolności | Wynik kontroli |
| --- | --- |
| Forma Kota, Forma Niedźwiedzia, Forma Wrony, Forma Jelenia, Forma Morsa | Istniejące pojedyncze aktywne transformacje, wyłączenie wyposażenia i powrót zachowane. Kontrola aktywnej Jedności z naturą i Ukrycia poprawiona. Podróże, lot poza walką, Kondycja lotu, jeździec i juki nadal według szczegółów w `TRANSFORMACJE-GP-STATUS.md`. |
| Mówca zwierząt | Wymagania dwóch form i wykluczenia; rozmowa i wstrzymanie bazowej regeneracji zależą od ręcznie zadeklarowanego trwania, nie od darmowego PU. |
| Dzikość, Mocarne Uderzenie, Dzika Furia | W szczegółach rzeczywisty wzór obrażeń aktualnej formy, zamiast samego „atak podstawowy”. Dodano blokadę braku wymaganej formy. Mocarne Uderzenie zachowuje +STA/15; krytyk, ogłuszenie, wiele celów i skoki pozostają sytuacyjne. Dzikość Krokoliszka uwzględnia jawny wyjątek formy ze str. 446; jej dodatkowe kary do rzutu pozostają według opisu. |
| Pazur, Dziki ryk, Tarcza Żywej Kory | Dodano wymóg aktywnej formy zwierzęcej. Czasowe osłony, modyfikator następnego ataku i sojusznicy nie są bezwarunkowymi stałymi statystykami. Odnowienie Ryku działa. Tarcza ma w opisie wyjątek współużycia; nie rozszerzano tu ogólnego silnika akcji dla wszystkich takich zdolności. |
| Zamaszysty cios | Wymóg formy, zwykły wariant zachowany; odblokowana i faktycznie rozliczana alternatywa Jedności po 3 Awansach. Liczba dodatkowych celów zależy od zgłoszonego testu. |
| Prowokujący Ryk | Koszt, zasięg CHA i wzór szansy; prowokacja pozostaje na celach. |
| Dzika Regeneracja | Wzór i koszt; samoczynne leczenie 10% przez kolejne tury nie zostało rozszerzone w tym etapie. Nie deklarujemy gotowego automatu Dzikiego Odnowienia 25. |

### Odnowienie — 18 aktywnych

| Zdolności | Wynik kontroli |
| --- | --- |
| Zielone usta | Wymagania innych zdolności i wykluczenia; rytuał i komunikacja fabularne. |
| Gwałtowny wzrost, Uzdrawiający Dotyk, Ukojenie, Krąg Życia | Wzory leczenia; cel, typ istoty i teren pozostają do rozliczenia na jego karcie. Nie wykonano bezwarunkowego leczenia rzucającego. |
| Orzeźwienie | Cztery talenty 5, Strefa, odnowienia i Energia astralna zweryfikowane i rozszerzone jak wyżej. |
| Dar Natury, Omen Przejrzystości | Oczyszczenie odpowiednich celów, koszty i zasięgi; Omen ma wskazaną alternatywę Rytuału, bez pozornego wykonania rytuału zwykłym przyciskiem. |
| Sadzonki | Koszt i wzór zasięgu; liczba, budzenie i polecenia pozostają na planszy/kartach przywołań. Wyjątek drugiego rzutu Sadzonek w turze nadal nie jest pełnym silnikiem powtarzania akcji. |
| Żywe korzenie, Oplątujące korzenie, Strefa Korzeni | Wzory i wymaganie Oplątujących korzeni dla Strefy; spowolnienie/spętanie na celach. |
| Dar Dzikich Ostępów, Opieka Lasu | Wzory osłony/pancerza/obrażeń i zasięgi. Nie zmieniają stale własnego pancerza ani własnych obrażeń za efekt na sojuszniku. |
| Cierniste Pociski, Nasionka | Wymaganie Nasionek i wzory; rozdział ładunków oraz wybór jednego z pięciu efektów na cudzych celach ręczny. |
| Orzeźwiająca Moc Natury | Oryginalny opis trzech wariantów, koszt i wzory. Wybór wariantu oraz czasowe efekty na celu nadal ręczne, nie przyznawane wszystkie naraz. |
| Odnowienie Życia | Rozdział zastosowań, składniki i wielokrotne rzuty są sytuacyjne. Nie usuwamy automatycznie losowego przedmiotu ani nie uznajemy pojedynczego sukcesu za wszystkie trzy testy. |

## Talenty wyższych poziomów — granica audytu

Poziom 10: dostęp do odpowiedniego III kręgu oraz +5 szansy w księdze zachowane. Dodano opis 2 celów Potęgi Znaków i warunkowy bonus obrażeń Konstelacji tylko ponad 2/3 maksimum Energii (nie do samych form).

Nie ukończono mechanik wszystkich talentów 15/20/25: Kompost, Oczy Ziemi, Niebieskie Dziecko, Zwierzęca Dusza, Osłona Dziczy, Odnowienie, Bardzo Gwałtowny Wzrost i Dzikie Odnowienie wciąż wymagają odrębnych sytuacyjnych testów/wyzwalaczy/wariantów. Ich obecność w katalogu nie jest dowodem pełnej automatyki.

## Architektura i testy

`druid.js` po `transformacje.js`, przed `app.js`: jawne reguły opisów, stany następnych akcji, faktyczne bonusy, rozliczenie wydatków i zdarzenia. Stan w istniejącym walidowanym/zapisywanym `castingTurns.uses['druid:…']`. `endTurn` wywołuje przekazaną funkcję calculate wyłącznie na zdarzeniu zmiany tury, nigdy z `state`/obliczania efektów. Reguły modelu i `apply` nie wywołują calculate. Nie zmieniano wygenerowanych opisów danych ani ręcznych bonusów.

Nowe testy: **`druid-audit.test.cjs`** (57 wpisów, cztery talenty, koszty/opisy, użycia, cofanie, Awans 3, stany i zapis) oraz **`druid-audit-ui.test.cjs`** (rzeczywisty UI, zwrot Symbiozy, kontrolki, zmiana talentu i 390 px). Przeszły również `astromancy`, `cooldowns`, `transformations`, `casting-turns`, `casting-outcomes` przy wprowadzaniu zmian. Nie zbudowano ani nie publikowano paczki Cloudflare.
