# Review — profile i podglądy towarzyszy

Kontynuacja review bez zmiany zasad. Zmiany aplikacji wyłącznie w `assets/towarzysze.js`; dodany test `narzedzia-pages/companions-review.test.cjs`.

## Zmiany

- Obliczanie profilu pobiera listę posiadanych zdolności leniwie, raz dla własnych warunków zamiast osobno dla każdego bonusu. Zestaw żyje tylko podczas pojedynczego wywołania `profile`; zmiana bohatera, zakupów lub historii działa od następnego wywołania. Nie zmieniano niezależnych odczytów wykonywanych przez moduły specjalnych przywołań/Czarnoksiężnika.
- Wyrażenia regularne odczytujące pola statblocku są budowane raz dla danej etykiety, zamiast przy każdym polu każdego profilu. Wzorce są nieglobalne, a cache zawiera tylko wzorce stałych etykiet, nie wartości, teksty statblocków ani stan postaci.
- Wyszukiwanie identyfikatora umiejętności po znormalizowanej nazwie korzysta z indeksu zbudowanego po inicjalizacji wewnętrznych etykiet. Zachowane pierwsze dopasowanie oraz wcześniejsza kolejność odkrywania dodatkowych etykiet ze statblocków.
- Podgląd biblioteki od razu renderuje ostateczną wersję źródła z tabelą Cech. Usunięto dwa kolejne nadpisania tego samego podglądu, zbędną funkcję opakowującą `refresh` oraz alias `refreshBase`.

Nie zmieniano automatyki czasu, rezerwacji Energii, przywoływania, limitów, leczenia, ręcznych korekt, Opętania ani fuzji totemów. Pełne statblocki i ich opisy pozostają dostępne. Nie wprowadzano wspólnego cache profili wielu istot, który wymagałby ostrożniejszej kontroli wszystkich zależności stanu.

## Kontrola zachowania

Przed refaktorem zachowano kopię modułu w `.tmp/review-towarzysze-przed/`. Test porównuje ze stałymi skrótami wyników sprzed zmian:

- **196 zestawów** walidowanych rekordów, profili i HTML źródła: wszystkie 98 szablonów, dwa warianty posiadanych bonusów, Awanse, korekty, przebudzenie i poprawnie zdefiniowane opętane naczynie. Syntetyczne zestawy posiadanych zdolności celowo sprawdzają także współwystępowanie bonusów, a nie tylko typową jedną klasę. Profile nie mutują bohatera ani rekordu.
- **4 zestawy DOM** kart i kolejnych podglądów biblioteki: dwa typy zwierząt, Żywiołak Powietrza i Sadzonka. Punkt odniesienia DOM pobrano z oryginalnego modułu przez izolowany preload, bez podmieniania źródeł aplikacji.
- Liczba odczytów `WarcraftAbilities.state` w części profilowej testu: **742 → 370**. To pomiar konkretnego zestawu, nie deklaracja dwukrotnego przyspieszenia całej aplikacji.

Końcowy przebieg **14/14 PASS**:

`companions-review companions-tasks-events grimoire-special-summons warlock-books class-books-lifecycle cleric-monk-druid-books paladin-events time-passage time-upkeep ability-state-review pools-review equipment-review startup struktura`

Obejmuje m.in. rzeczywiste UI przywołań, rezerwacje, zapis/reload, korekty profili, Grymuar, Golema, Opętanie, mobilny widok i działanie file://. Nie jest pełnym przebiegiem wszystkich testów projektu.

Bez zmiany HANDOFF, PDF, identyfikatorów, klucza localStorage i formatu zapisu. Bez budowania/publikowania wydania ani instalacji zależności.
