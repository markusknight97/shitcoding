# Bestiariusz i Zwierzęcy Ryk — 25.10.2026

## Polecenie i zakres

Użytkownik nakazał udostępnić statblocki z Bestiariusza (str. 557 do końca 10.1.0) w Towarzyszach/Istotach przywołanych. Dla Zwierzęcego Ryku: wybór bestii z rozdziału I dopiero w następnej turze, z właściwego Kręgu. To rozstrzyga pytanie z etapu 1 Dzikiego Barbarzyńcy o opóźnione przybycie.

## Bestiariusz

- `assets/bestiariusz.js` / `WarcraftBestiary`, defer po dostępnych definicjach zdolności, przed `towarzysze.js`.
- Dane pochodzą z tekstu 10.1.0 w `BOOK.pages`, od 557 do końca. Str. 557 opisuje Kręgi, 558–563 zawierają **12 bestii**, 565–569 **10 nieumarłych**, 571 **2 żywiołaki**. Str. 564/570/572 to zasady rodzajów istot; 573 to informacja prawna. W rozdziale Konstruktów nie ma dodatkowych statblocków. Łącznie **24**, nie 24 nowe gatunki bez odpowiedników w dawnym katalogu przywołań.
- Nowe ID `bestiary-*` nie zastępują starych `creature-*`. Dotychczasowe reguły/skalowanie istot przywoływanych pozostają osobne.
- Wszystkie nowe statblocki dostępne w istniejącej bibliotece ręcznego dodawania za zgodą MG. Opcje mają nazwę, KW/nazwę Kręgu i stronę.
- Przepisywane wartości: Życie, Pancerz, OM, krytyk, ruchy, liczba reakcji, siedem podstawowych szans obronnych/percepcji/Odwagi, dziewięć Cech, pierwszy atak i ewentualny strzał. Dodatkowe jawne szanse w nawiasach kwadratowych przepisywane bez wyliczania brakujących z rang NPC.
- Pełne zdolności/zasady, dodatkowe ataki, typy obrażeń, bonus Szarży i alternatywne ruchy zachowane w szczegółach/notatkach. Zasady wspólne nieumarłych i żywiołaków dołączone do każdego odpowiedniego statblocku.
- Profile Bestiariusza są stałe: nie skalują się do Cech/poziomu bohatera i nie przejmują premii przeznaczonych dla starych przywołań Żywiołaków. Ręczny edytor nadal działa.
- Przy bestiach jawna informacja o braku podanej puli Kondycji w źródle; nie zgadywano jej wartości. Brakujący ruch „-” nie staje się dostępną akcją ruchu. Opisy i odporności nadal wymagają rozliczenia przez gracza/MG; nie jest to pełny silnik walki NPC.
- Poprawiono ścieżkę renderowania szczegółów **wyłącznie nowych statblocków**: nie giną opisy zdolności zapisane bez znaków wypunktowania.

## Zwierzęcy Ryk (str. 66)

- `assets/dziki-barbarzynca.js`: aktywny Okrzyk, 0,5 tury, szansa CHA+25, koszt 3 Triumfu przez istniejące rzucanie. UI prosi o potwierdzenie możliwości występowania zwierzęcia w promieniu 0,5 km z MG.
- Udany rzut zapisuje oczekiwanie w istniejącym `castingTurns.uses['wild:roar-pending']`; `turn` = tura rzucenia, `count` = Krąg 1/2 według poziomu przy rzuceniu. Nieudana próba nie tworzy oczekiwania; koszty porażki według wspólnego resolvera.
- Następna tura **walki** ustawia `wild:roar-ready`. Dopiero wtedy otwiera się modal z dropdownem: do 21 poziomu Wilk/Kruk/Mastiff/Hiena; od 22 Wojownik Szmaragdowego Roju/Nocna Pantera. Żadnych bestii rycerskich/wyższych ani istot innych rozdziałów.
- Odłożenie/Escape nie tworzy istoty i zachowuje oczekiwanie. W Towarzyszach przycisk wznowienia wyboru; reload gotowego oczekiwania ponownie pokazuje dialog. Nie wylosowano ani nie wybrano gatunku za gracza.
- Zatwierdzenie tworzy jedną istotę przez istniejące `createRecords`, źródło `wild-beast-roar`, z pełnym Życiem ze statblocku. Brak ponownej płatności, brak rezerwacji Energii. Bestia przybywa na obrzeża pola walki (przypomnienie, bez mapy).
- Wspólny limit jednej bestii obejmuje oczekiwanie i już obecną istotę. Odwołanie istniejącej bestii zwalnia limit. Niewłaściwy Krąg, ponowne zatwierdzenie i limit 100 istot są blokowane bez częściowego dodania.
- Koniec walki usuwa oczekiwanie oraz bestię z Ryku, nie usuwa ręcznie dodanych statblocków. Nie wyznaczono innego, niepodanego w źródle czasu trwania.
- Nowe zapisy używają istniejących pól modelu; zachowano klucz localStorage, ID starych istot i format eksportu/importu.

## Weryfikacja

Końcowy wspólny przebieg **10/10 PASS**:

```powershell
node narzedzia-pages/regresja.cjs bestiary-roar wild-barbarian companions-review companions-tasks-events warrior-further warrior-books time-passage action-types startup struktura
```

- `bestiary-roar`: **196 sprawdzeń rdzenia** (24 niezależne wzorce Życia/Pancerza/OM/trafienia/obrażeń/strony/Kręgu, import wszystkich rekordów, dodatkowe tabele, poziomy 12/21/22/25, koszty, nieudana próba, oczekiwanie, błędny Krąg, limit, odwołanie i koniec walki). Ponadto rzeczywiste UI biblioteki, rzucenia, następnej tury i dropdownu; odłożenie/reload, brak duplikacji, szczegóły i mobile 390 px.
- `companions-review`: zachowano historyczne hashe bez podmiany. Wyłączono z historycznej listy tylko nowe wpisy `t.bestiary`, objęte nowym testem; **196 starych profili/opisów i 4 migawki DOM nadal zgodne 1:1**.
- `companions-tasks-events`: **122 profile** (dawne i nowe) oraz istniejące UI przywołań/rezerwacji/zadań.
- Testy przez runner z TEMP/TMP na D: w `.tmp/testy`, bez instalacji zależności. To wybrany zestaw, nie cała kolekcja.

PDF, HANDOFF i prawdziwy profil niezmienione. Bez builda/publikacji. Pozostałe niewdrożone efekty Dzikiego Barbarzyńcy z etapu 1 nadal nie są automatycznie zakończone przez dodanie Bestiariusza/Ryku.
