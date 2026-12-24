# Review i refaktor bez zmiany reguł — 2026-10-24

## Zakres tej partii

Przegląd rozszerzono poza trzy ścieżki Wojownika na wspólny silnik ścieżek, katalog zdolności, efekty i moduły aplikacji. Nie oznacza to ukończenia dogłębnego review każdej mechaniki w całym projekcie.

- `wojownik-sciezki-wspolne.js`: wspólne liczniki, sprawdzanie wyposażenia, unikalne profile ataków i dopisywanie obrażeń. Zachowane prefiksy, limity i odrębne reguły czasowe.
- Rycerz, Gladiator, Berserker: lokalne zestawy perków i pojedyncze odczyty wyposażenia zamiast ich powtarzania w pętlach. Bez trwałego cache stanu postaci. Usunięte nieodczytywane źródła profilu Berserkera i niewykorzystywane pomocniki.
- `mechanika-sciezek.js`: walidacja aktywnej ścieżki bez walidowania wszystkich zapisanych ścieżek; jeden odczyt wyborów podczas zbierania perków. Pełna walidacja importu pozostaje.
- `efekty-zdolnosci.js`: wspólna kolejność przekształceń i jedno dzielenie oryginalnego tekstu przy porównywaniu zmienionych linii.
- `zdolnosci.js`: indeks pierwszego dopasowania klasy i nazwy do zdolności startowych; zachowane świeże tablice odpowiedzi.
- `rasy.js`: usunięta nieużywana zmienna przed przyznaniem Gniewu.
- `czarnoksieznik-decyzje.js`: usunięty nieużywany `shieldTrackActive`.
- Dodany konserwatywny audyt kandydatów do martwego kodu: `node narzedzia-pages/audyt-martwego-kodu.cjs`. Nie usuwa kodu automatycznie; współdzielone nazwy mogą ukrywać lokalnych kandydatów. Korzysta z wewnętrznego parsera obecnej instalacji Node, więc nie jest przenośnym API Node.

## Kontrola zachowania

Nowy `warrior-paths-review` porównuje skrót 192 zestawów wyników, kosztów, wzorów, opisów i wyborów z kodem sprzed zmian. Dodatkowo 14 testów narzędzi wspólnych, m.in. walidacja liczników, wygasanie, limity zasobów i brak nieaktualnego cache. Wyniki zgodne. Czasy są informacyjne, nie gwarantują przyspieszenia na każdej karcie.

Zaliczone po zmianach: warrior-paths-review, knight, gladiator, berserker, all-paths, warrior-inputs, warrior-inputs-ui, time-passage, time-upkeep, action-types, turn-budget, summary-edits, races-chapter, race-followup, loa-jinyu, paladin-events, human-naga, elf-racial, cooking, cleric-monk-druid-books, startup, struktura, warlock-books, ability-prerequisites, book-access-refunds, resource-formulas. Wyniki pochodzą z kilku przebiegów, nie jednego pełnego uruchomienia kolekcji.

- Pierwsze uruchomienie knight zatrzymało się na widoczności panelu; osobne ponowienie przeszło bez zmian kodu.
- path-bonuses: nieaktywny select; path-abilities: dialog wyposażenia przechwytujący kliknięcie. Obie porażki odtworzone na kopiach modułów sprzed refaktoru przez izolowany preload w `.tmp/`; nie zaliczono ich i nie zmieniano testów, by ukryć problem.
- all-paths nadal zgłasza nierozwiązany grant Druida „Nieczysty dotyk / Dotyk Natury”; nie jest to naprawa w tej partii.
- Pierwszy długi przebieg przerwał limit czasu; drugi zakończył się po 12 zaliczonych testach na błędnej nazwie warlock-decisions. Właściwy warlock-books i pozostałe cztery zestawy uruchomiono oddzielnie i zaliczono.

Nie zmieniono zasad, klucza localStorage, identyfikatorów, formatu zapisu, HANDOFF ani PDF. Nie budowano i nie publikowano wydania. Nie proponowano uproszczeń zmieniających mechanikę.
