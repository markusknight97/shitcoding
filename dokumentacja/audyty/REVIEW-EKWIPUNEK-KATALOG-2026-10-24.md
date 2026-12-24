# Kolejna partia review — ekwipunek, katalog i martwy kod

Kontynuacja `REVIEW-OPTYMALIZACJA-2026-10-24.md`. Bez zmian zasad, formatu zapisu, historycznych ID, HANDOFF ani PDF. Bez budowania i publikowania wydania.

## Zmiany

- `ekwipunek.js`, `bronie.js`: wydzielone fabryki i walidatory pojedynczego profilu (`freshItem`, `validateItem`). Pełne `fresh` i `validate` korzystają z tych samych reguł co wcześniej. Każdy profil ma własne tablice/obiekty bonusów.
- `bagaz.js`: tworzenie i walidacja przedmiotu nie budują już wszystkich siedmiu slotów pancerza i obu dłoni, by użyć tylko jednego profilu. W walidacji jednego prawidłowego wpisu liczba tworzonych profili spada z 18 do 4. Zachowane akcesoria, stare zapisy, wzmocnienia Kuźni, ciężar i migracja żywności. Czyszczenie drugiej dłoni również korzysta z fabryki pojedynczego profilu.
- `handel.js`: pominięcie przeszukiwania receptur dla przedmiotów spoza Księgi Kucharskiej; brak tymczasowej filtrowanej tablicy przy normalizacji opisu technologii. Kolejność pierwszego dopasowania i prefiksów pozostała identyczna.
- `zdolnosci.js`: jeden lokalny Set zakupów do wielokrotnych testów przynależności w domykaniu zależności. Jeden przebieg sumujący wydane PU podstawowe i ogólne zamiast dwóch. Sumowanie nadal iteruje po oryginalnej tablicy, aby zachować także dotychczasową obsługę surowych zduplikowanych zakupów.

Usunięty potwierdzony martwy kod:

- nieużywane aliasy `E` w modułach Czarnoksiężnika i Kapłana/Mnicha;
- pusta, nieczytana tablica `options` w obsłudze losowych wyników Czarnoksiężnika;
- nieużywane obliczenie `A.state` po udanym rzuceniu u Druida;
- alias `target` przy zmianie ładunków Kuźni;
- nieużywana funkcja `n` Panteonu;
- niepodłączany do DOM element `maximum` przy Stabilności Kobolda;
- nieczytane pobranie broni `w` przy tworzeniu wariantu zdolności Wojownika;
- nieużywane obliczenie `healing` i budowanie listy aktywnych efektów w przejściu czasu poza walką. Osobne, faktycznie używane leczenie na początku tury pozostawiono.

Analiza lokalnych odwołań obejmowała niegenerowane moduły w assets. Eksportowane globalne moduły nie są martwym kodem tylko dlatego, że używa ich inny plik. Nie usuwano argumentów zachowujących kontrakt wywołań ani celowo ręcznych mechanik.

## Weryfikacja

- `equipment-review`: **156 porównań** wyników z wersją sprzed tej partii; m.in. błędne wejścia, limity, akcesoria, metadane, migracja żywności i nazwy/opisy technologii. Dodatkowe **4 sprawdzenia** pełnego bagażu 500 elementów, braku użycia fabryk całego wyposażenia i niezależności obiektów bonusów.
- `ability-state-review`: **33 porównania** stanu zdolności dla 11 klas, zakupów pustych/zwykłych/zduplikowanych; zgodne posiadanie, granty, pule i wydatki PU oraz brak mutowania postaci. Punkt odniesienia wykonano przez izolowany preload z przywróconym poprzednim algorytmem w kopii pliku, bez podmieniania źródeł aplikacji.
- `warrior-paths-review`: nadal zgodne **192 porównania** wcześniejszych mechanik i **14 sprawdzeń** narzędzi.

Zaliczone **25 zestawów w kilku przebiegach**: equipment-review, ability-state-review, warrior-paths-review, inventory-weight, consumables, book-crafting-shop, resource-formulas, forge-equipment, forge-cleric, warlock-books, cleric-monk-druid-books, druid-corrections, titan-heir, warrior-inputs, warrior-inputs-ui, ability-prerequisites, book-access-refunds, class-books-lifecycle, summary-edits, race-reports-ui, startup, struktura, time-passage, time-upkeep, cooking.

Nie zaliczono sześciu starszych testów; każdy problem odtworzono również z poprzednią wersją odpowiednich modyfikowanych modułów przez izolowany preload:

- accessory-slots — locator summary pasuje do dwóch elementów;
- unequip — nieodnaleziony przycisk dla wskazanego indeksu summary;
- starting-equipment — oczekiwana Energia 8, rzeczywista 9;
- druid-reactions — kolejność opcji Nie/Tak zamiast Tak/Nie;
- all-specializations — brak oczekiwanego grantu zdolności III kręgu Furii;
- class-books-decisions — asercja `hit consumes buffs`.

Nie zmieniano tych testów ani mechanik, aby ukryć rozbieżności. Jedno uruchomienie przerwała błędna nazwa nieistniejącego testu grimoire; nie liczono go jako zaliczonego. Przegląd całego projektu pozostaje pracą etapową, nie deklaracją wyczerpującego audytu każdej mechaniki.
