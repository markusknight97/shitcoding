# Czarnoksiężnik — księgi 10.1.0, 2026-10-21

Zakres: Zniszczenie (354–357), Udręka (358–361), Demonologia (362–365).
Przejrzano **56 zdolności: 17 + 21 + 18**. Źródło: tekst stron `BOOK` odpowiadający PDF 10.1.0; szczególnie sprawdzono strony 354, 357, 361, 365 i statblock Żałosnego Impa (208).
Nie jest to pełny silnik walki, automatyzacja talentów ani ścieżek. Obrażenia i efekty na cudzych celach pozostają przy stole. Nie dodano zdarzeń śmierci/nieprzytomności celu ani rejestru przeciwników.

## Wdrożone

- `assets/czarnoksieznik.js` / `WarcraftWarlock`, klasyczny defer przed `app.js`.
- Naprawiony katalog: osobne płatne **Imp-onujące Impy** (2 PU) oraz **Ekspertyza Przywołania Pomniejszego Demona** (3 PU). Wyodrębnione z błędnie sklejonego opisu Przywołania Większego Demona. Wykluczają się wzajemnie; nie wykluczają Przywołania Większego Demona — jego opis na str. 364 nie zawiera takiego zakazu. Nie przyznano żadnej z nich za darmo istniejącym postaciom. Historia/ID Większego Demona zachowane.
- Mroczny Portal: rozpoznane wymagania Niestabilnej Teleportacji i INT ≥55.
- **Niestabilne Wyładowania:** +3 krytyka; warunkowe mnożniki i wyłączenie obrażeń w czasie pozostają przy stole.
- **Podstawy korzystania z różdżek i kosturów:** +5 Uniku/Parady przy rzeczywiście trzymanym kosturze; zdjęcie wyłącza bonus.
- **Zaklinanie:** dostęp do I–II Księgi Zaklinania i darmowe Odczarowanie przy aktywnym pasywie. Bez III kręgu i bez dublowania zakupu Odczarowania; utrata dostępu usuwa efekt, nie zapis zakupu.
- **Zepsuta Dusza:** sukces rzucenia przygotowuje +5 szansy pierwszej próby zdolności w następnej turze; **Dusza Spaczona Magią Otchłani** zwiększa to do +10 i +1 obrażeń. Porażka pierwszej próby zużywa premię; kilka sukcesów nie kumuluje jej. Niewykorzystana premia wygasa po właściwej turze; koniec walki jej nie przenosi.
- **Gra Chaosu:** następna próba zdolności z czasem ≥1 tury w tej samej turze krótsza o 0,5 tury, −15 szansy. Zdolność za 0,5 tury nie zużywa efektu. Efekt wygasa przy następnej turze; sukces i porażka właściwej próby zużywają go. Odnowienie zachowane przez koniec walki i odliczane poza walką.
- **Fala Fel:** istniejące zgłoszenie Krytyka ze wskazanym Stożkiem aktywuje następny Stożek jako Inne/przebijające. Nie dodano nowego pytania. Nadal płatne 0,5 tury i Energia; dopuszczony drugi Stożek w tej samej turze. Wygasa po minucie poza walką, nie przy samym końcu walki. Nazwa „Stożek Płomieni Spaczenia” w pasywie odniesiona do jedynego Stożka Promieni Spaczenia w tej księdze. Efekt zużywany przy podjęciu kolejnej próby.
- **Inkantacja do Chaosu:** do dwóch prób na turę, także obok innej zdolności; nie zajmuje zwykłego limitu typu zdolności, nadal płaci 0,5 tury i Energię. Nie losuje ani nie wybiera efektu za gracza.
- **Demoniczny Pocisk:** +1d4 za każde pełne dwa kontrolowane Demony obecne w Towarzyszach. Zliczane statblocki demonów ze str. 208–224, pochodzące z przywołań, nie ręcznie dodane statblocki MG ani niekontrolowane Demony portalu. Rany/przekładanie/odwołanie zmieniają liczbę aktualnych towarzyszy, nie dopisują stałej premii.
- **Demoniczna Siła:** +10 ataku/strzału i liczbowych szans reakcji/umiejętności kontrolowanych Demonów do końca bieżącej tury. Tekst przypomina o +10 do pozostałych akcji Demonów, których nie obsługuje karta. Pewne akcje nie zmieniają się w „pewne +10”.
- **Imp-onujące Impy:** Żałosne Impy +2 maks. Życia (6→8), +5 strzału (15→20), strzał 1d8+3. Istniejący Imp nie jest automatycznie leczony po zakupie pasywu; nowy powstaje z wyliczonym maksimum. Ręczne nadpisanie obrażeń nadal ma pierwszeństwo.
- **Ekspertyza:** limit dwóch różnych Pomniejszych Demonów, osobna rezerwacja po 3 Energii. Przy śnie/utracie przytomności pozostają, jeśli pasyw jest aktualnie posiadany; utrata pasywu nie kasuje ich z zapisu. Dotychczasowe bonusy **Mistrzostwa** sześciu Demonów i poszerzenie puli do dziesięciu zachowane, teraz z rozpoznawalnym wymaganiem Ekspertyzy.
- **Oko Kilrogga:** koszt aktywacji 2 Energii oddzielony od podtrzymania; kolejne początki tur automatycznie pobierają 1 Energii, brak zasobu odwołuje Oko. Uwzględniony również Upływ czasu, bez przeskakiwania kosztów. **Nierozstrzygnięta sprzeczność czasu 10 minut/60 tur** — istniejącego wyliczenia 10 minut nie zmieniano.
- **Mroczny Portal:** koszt otwarcia 10 Energii oddzielony od opłaty przejścia; po sukcesie blokada bazowej regeneracji Energii, trwała przez zapis/import/koniec walki. Przycisk jawnego zamknięcia; nie usuwa innych niezależnych blokad. Trzy testy, trzy tury i opłata 2 Energii za przejście nadal ręczne.
- **Rytuał Komunikacji:** rozpoznany koszt 2 Przygotowania i 15 Energii; po sukcesie niezależna blokada regeneracji do przycisku zakończenia rozmowy. 30 minut przygotowania i czas rozmowy nadal rozliczane przez gracza w Upływie czasu — brak podwójnego naliczania.
- **Demoniczne Przejście:** widoczny otwarty portal do końca walki, bez blokowania regeneracji (opis nie przewiduje jej dla tego portalu). Mapa, przejścia i testy pozostają ręczne.

Stan zapisany w istniejących walidowanych `castingTurns.uses`; brak nowego klucza localStorage czy formatu głównego zapisu. Otwarte portale/komunikacja mają jawne zakończenie. Nie odnawiają się zasoby przy podniesieniu maksimum ani odwołaniu Demonów. HANDOFF nie zmieniony.

## Przegląd wszystkich zdolności

„Parametry” oznaczają istniejące formuły, rzucanie, koszty i limity wspólnego silnika; nie oznaczają rozliczania obrażeń na celu. Warianty wymagające danych nie są automatycznie wybierane.

### Zniszczenie — 17

| Zdolność | Stan |
|---|---|
| Adept Magii Upadku | Darmowy grant po INT ≥30, parametry; otoczenie ręczne. |
| Inkantacja do Chaosu | Nowy wyjątek akcji/limit dwóch; wynik i skutki czekają na odpowiedź 1. |
| Pocisk Chaosu | Parametry; losowe obrażenia własne wymagają wyniku, pytanie 2. |
| Stożek Promieni Spaczenia | Parametry + Fala Fel. |
| Fala Fel | Automatyka z istniejącego zgłoszenia Krytyka, opisana wyżej. |
| Zaczerpnięcie Życia | Limit 2/turę; losowe odzyskanie Energii nadal ręczne. |
| Zaklinanie | Dostęp i Odczarowanie automatyczne. |
| Niestabilność Dusz | Warunki po upadku/śmierci celu ręczne; bez przywracania usuniętych zgłoszeń. |
| Ogień Piekielny | Parametry; cudze cele ręczne. |
| Niestabilna teleportacja | Parametry; wynik 1d6 i własny efekt wymagają inputu, pytanie 1. |
| Dotyk Spaczenia | Parametry; dwa testy i trafienie nadal przy stole. |
| Ognisty Deszcz | Parametry i liczba celów z INT, obrażenia na celu ręczne. |
| Wybuch duszy | Warunek śmierci/nieprzytomności celu ręczny. |
| Chaotyczny Śmiech Demonów | Rzeczywiste zadanie obrażeń nie jest obserwowane; interpretacja kumulacji do ustalenia (pytanie 8). |
| Ośmioramienna Gwiazda Chaosu | Parametry; 1d8, dwa testy, obrażenia własne i trwała nagroda Bicz wymagają danych. |
| Niestabilne Wyładowania | +3 krytyka automatycznie; mnożniki i Awanse według historii/stołu. |
| Mroczny Portal | Wymagania, koszt otwarcia, limit dzienny, blokada regeneracji, zamykanie; procedura wieloturowa/przejścia do ustalenia. |

### Udręka — 21

| Zdolność | Stan |
|---|---|
| Wyssanie Życia | Parametry; leczenie zależy od rzeczywiście skradzionego Życia, pytanie 2. |
| Podstawy korzystania z różdżek i kosturów | +5 Uniku/Parady przy kosturze. |
| Agonia | Parametry; obrażenia w turach celu ręczne. |
| Pryzmat Spaczenia | Parametry; rozliczenie cudzych obrażeń/przeniesienia i rozbłysku ręczne. |
| Nawiedzenie | Parametry; test Odwagi celu ręczny. |
| Kamień Życia | W katalogu wyrobów istnieje przedmiot 0,05 j.; rytuał i SPT ofiary/użycie do ustalenia, pytanie 3. |
| Niestabilne cierpienie | Wymaganie Agonii; krytyk Wyssania nakłada Agonię na cudzy cel — ręcznie. |
| Zepsuta Dusza | Automatycznie pierwsza próba w następnej turze. |
| Piętno zepsucia | Parametry; instancje obrażeń/cudze kary ręczne. |
| Chmura Cierpienia | Parametry i wymaganie Agonii; testy Koncentracji celów/Agonia ręczne. |
| Studnia Dusz | Fabularna próba z modyfikatorem MG; limit per dusza nie jest globalnym limitem bohatera. |
| Gra Chaosu | Czas, szansa, zużycie i cooldown automatycznie. |
| Zepsuta Ścieżka | Parametry; pozycje trzech punktów, wejście celu i detonacje ręczne. |
| Dusze zamknięte w kamieniu | Darmowy grant z wymaganiami; wyliczenie użycia Kamienia czeka na ustalenie SPT (pytanie 3). |
| Mistrz Tortur | Grant z wymaganiami; czas do wybrania, cudze rzuty/rany/limity per istota ręczne. |
| Oczy Inkwizytora | Parametry; osobny strzał z każdego Oka i darmowe powtórzenie wymagają decyzji/inputu (pytanie 7). |
| Dusza Spaczona Magią Otchłani | Wzmacnia Zepsutą Duszę do +10 i +1 obrażeń. |
| Wyssanie Duszy | Warunki Agonii i śmierci/nieprzytomności celu nie są obserwowane; efekty ręczne. |
| Ziarno Zepsucia | Faktyczne trafienie i wybór przeklęcia celu ręczne. |
| Aura Zepsucia | Pozycje przeciwników/odświeżanie klątwy ręczne; wartość z INT w opisie. |
| Upiorna Osobliwość | Parametry; własne leczenie wymaga zgłoszenia ≥10 obrażeń konkretnemu celowi, pytanie 9. |

### Demonologia — 18

| Zdolność | Stan |
|---|---|
| Demoniczny Pocisk | Parametry + rzeczywista liczba kontrolowanych Demonów. |
| Przywołanie Impów | Istniejący wybór ilości; opcjonalna dopłata 2 Energii/0,5 tury wymaga wyboru, pytanie 5. |
| Oko Kilrogga | Przywołanie, limit 1, koszt i podtrzymanie; sprzeczność długości i płatne odwołanie do ustalenia. |
| Ponury Pakt | Parametry; wybór Demona i potwierdzenie niewykonania akcji wymagane, pytanie 4. |
| Demoniczne Przejście | Stan portalu do końca walki; przejścia i testy ręczne. |
| Demoniczna Siła | Automatyczne premie statblocków w bieżącej turze. |
| Imp-lozja | Istniejący wybór ilości nie zna rzeczywistych obrażeń/trafienia, dalsza procedura wymaga inputu, pytanie 5. |
| Przywołanie Pomniejszego Demona | Przywołania/rezerwacje; z Ekspertyzą dwa różne; wariant minuta i rzut losowania do ustalenia. |
| Ponury Rumak | Przywołanie/rezerwacja, wariant Powozu; czas rytuału i odwołania nadal ręczny. |
| Rytuał Komunikacji z Wirującą Otchłanią | Koszty, blokada regeneracji, przycisk zakończenia. |
| Wybuchowa Imp-reza | Koszt/limit; wybór Impa/niewykonanie akcji/usunięcie przy sukcesie wymagają inputu, pytanie 4. |
| Przyzwanie Potężnego Infernala | Parametry/limit jednego; losowa długość i dalsza kontrola wymagają ustalenia, pytanie 5. |
| Przywołanie Impa Kawalerzysty | Przywołanie, czas od kolejnej tury i cooldown; zniżka za rzeczywiste trafienia Impów wymaga zgłoszeń. |
| Powóz Otchłani | Grant z wymaganiami, dwa Rumaki/wspólna rezerwacja 8 i wspólne odwołanie; geometria, prowadzenie i własne Życie powozu ręczne. |
| Przywołanie Większego Demona | Katalog i limit naprawione; kamień jako składnik i wybór Demona wymagają inputu. |
| Mistrzostwo Przywołania Pomniejszego Demona | Dotychczasowe deterministyczne bonusy sześciu statblocków i dodatkowa pula zachowane. Zmienione szczególne akcje/warunki Demonów nadal przy stole. |
| Imp-onujące Impy | Osobny zakup i premie Żałosnych Impów automatyczne. |
| Ekspertyza Przywołania Pomniejszego Demona | Osobny zakup, dwa różne Demony i pozostawanie po śnie automatyczne. |

## Pytania i propozycje — nie wdrażać przez zgadywanie

1. **Losowe efekty:** czy po sukcesie Inkantacji / Niestabilnej Teleportacji / Gwiazdy Chaosu pokazywać formularz rzeczywistego wyniku odpowiednio 1d6/1d6/1d8? Propozycja: własne jednoznaczne efekty automatyczne po wyborze, cudze cele i niekontrolowane Demony tylko opis; pominięcie po rzucie nie cofa kosztu. **Co oznacza `2d4/+1d4` Osłony w szóstym efekcie Inkantacji?** Bez tego nie da się prawidłowo zapytać o wartość Osłony.
2. **Losowe zasoby własne:** czy dodać opcjonalne formularze wyniku 1d4+1 obrażeń własnych Pocisku Chaosu, 1d4+1 odzyskanej Energii Zaczerpnięcia i faktycznie skradzionego Życia Wyssania? Propozycja: nie losować, leczenie/energia do maksimum; Wyssanie leczy połowę rzeczywiście skradzionego Życia, nie deklarowanych obrażeń. **Czy Pocisk Chaosu rani rzucającego także przy porażce rzutu?** Opis nie rozdziela wyniku próby.
3. **Kamienie Życia:** czy tworzenie ma pytać o potwierdzoną bezbronną rozumną ofiarę z duszą i jej SPT, zapisywać moc osobno na każdym Kamieniu, kontrolować limit 1+poziom/10, a użycie pobierać sztukę i 0,5 tury oraz pytać o rzut leczenia? **Po Duszach zamkniętych w kamieniu `SPT` oznacza nadal SPT ofiary, czy SPT użytkownika?** Propozycja: zachować SPT ofiary. Awanse (5) według historii otrzymania pasywu.
4. **Poświęcanie Demonów:** czy Ponury Pakt i Wybuchowa Imp-reza mają przed rzutem wybierać własnego Demona/Impa z Towarzyszy i wymagać potwierdzenia, że nie wykonał akcji w turze? Propozycja: żadnego pełnego śledzenia tur Demonów; anulowanie przed rzutem bez kosztów, usunięcie dopiero po sukcesie; Osłona Paktu = bieżące Życie wybranego Demona, bez kumulacji, 5 tur od kolejnej.
5. **Przywołania z dodatkowymi danymi:** czy dodać formularze: dopłata za +2 Impy po rzucie Przywołania; Imp-lozja — trafienie, faktyczne obrażenia lub wynik osobnego przywołania przy uniknięciu; Infernal — wynik długości `1d4+INT/20`; Większy Demon — wybór Kamienia do zużycia; Kawalerzysta — ręczne zgłoszenie trafień Impów dla zniżki następnego przywołania? **Co ma się dziać z Infernalem po upływie czasu kontroli?** Opis mówi jednocześnie o czasie przywołania i późniejszym towarzyszeniu do powrotu do Pustki. **Oko Kilrogga trwa 10 minut (=100 tur), czy 60 tur?**
6. **Rytuały i portale:** czy dodać wybór Pomniejszego Demona (szybka losowa próba / minuta z wyborem) oraz sekwencyjne testy Gwiazdy/Dotyku/Mrocznego Portalu i automatyczny upływ odpowiedniej liczby tur? Propozycja: koszt raz, testy osobno, bez podwójnego przesuwania czasu. Mroczny Portal: osobny przycisk przejścia z 2 Energii za istotę; cudze testy ręczne. Czy płatne odwołania Oka (0,5 tury) i Pomniejszych Demonów/Rumaków (1 tura Inne) także automatycznie pobierać zamiast obecnego ogólnego „Usuń”?
7. **Oczy Inkwizytora:** czy używać prostego wyboru lewe/prawe oko, z jedną próbą na oko/turę? Propozycja: pierwsze 0,5 tury/1 Energii, drugie darmowe/1 Energii i −15 szansy, oba jako Inne; +1 obrażeń przeciw celowi pod Agonią ręcznie, bez nowego pytania o status przeciwnika. Wymaganie utraty fizycznych oczu potwierdzane raz przy zakupie z MG.
8. **Chaotyczny Śmiech Demonów:** jak rozumieć kumulację do +3? Czy jedno zgłoszenie „zadałem obrażenia w turze” daje +1 pierwszej zdolności następnej tury, a kolejne tury z obrażeniami zwiększają premię mimo zużywania jej co turę? Czy kumulacje powstają za osobne instancje obrażeń? Nie można tego wywnioskować pewnie. Propozycja inputu: pojedyncze zgłoszenie rzeczywiście zadanych obrażeń, nigdy automatyczny trigger po samym sukcesie rzucania.
9. **Upiorna Osobliwość:** czy dodać przez 5 tur pytanie na koniec tury „Czy zadałeś oznaczonemu celowi ≥10 obrażeń?”, a po potwierdzeniu automatyczne `1+STA/20` leczenia? Propozycja: jeden aktywny efekt, bez rejestru celu. Zwrot 4 Energii po śmierci celu nadal ręczny — nie przywracać usuniętych zgłoszeń śmierci/nieprzytomności. Podobnie ręczne zostają Niestabilność Dusz, Wybuch duszy, Wyssanie Duszy i trwała nagroda Bicz Dusz, chyba że użytkownik wyraźnie zmieni wcześniejsze ograniczenie.

## Weryfikacja

- Nowy test `warlock-books`: wszystkie 56 opisów, premie/ich utrata, grants/wykluczenia, Zepsuta Dusza, Gra Chaosu, czas/koszt/limity Inkantacji, kontrolowane Demony, Impy, Siła, Ekspertyza, Oko, portal/zapis/import oraz UI zamknięcia i mobile.
- Dokładne wyniki końcowe: wybrana regresja **14/14 PASS** — `warlock-books` 117 sprawdzeń, pozostały zestaw jak w handoffie. `book-access-refunds` po drobnym fixie testu: rozwinięcie zwijanego `#abilityCatalog` przed użyciem `#abilityView`. Nie uruchamiano całej kolekcji. Brak builda/publikacji/instalacji i zmian prawdziwego profilu.
