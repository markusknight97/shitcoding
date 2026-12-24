# Wydajność i przyciski Wzmocnień — 2026-10-21

- Zwykły przedmiot po nałożeniu Wzmocnienia pokazuje „Usuń Wzmocnienie” zamiast dodawania. Usunięcie nie zależy od wyboru w select.
- Węglowy Smok z jednym Wzmocnieniem ma obok siebie dodawanie drugiego i usuwanie; przy dwóch dodawanie znika. Zachowane osobne przyciski wyboru usuwanego efektu przy dwóch Wzmocnieniach.
- Profil CPU w izolowanym Chromium podczas 20 edycji masy wskazał m.in. `updateAbilities`, `norm`, `state` i koszt odśmiecania pamięci. Pełne `update()` nadal odświeża wiele paneli i wielokrotnie wylicza postać — to dalszy obszar optymalizacji, nie rozwiązany w całości.
- Dodano ograniczony cache 8192 wyników czystej normalizacji tekstu. Brak cache stanu postaci lub statystyk; zachowana semantyka polskich znaków, białych znaków i interpunkcji.
- Edycja pola ogólnych notatek zapisuje dane bez pełnego `update()`; pozostałe pola zachowują dotychczasową synchronizację.
- Orientacyjny pomiar 12 synchronicznych zdarzeń input na świeżej karcie: mediana masy przed zmianą 92 ms, po 55–59 ms; notatek przed 98 ms, po poniżej 1 ms. To czas obsługi zdarzenia, nie całego renderowania/ładowania ani gwarancja dla każdej postaci i sprzętu.
- Test `performance-input`: zgodność normalizacji także po przekroczeniu limitu cache, zapis/reload notatek i brak przebudowy statystyk podczas ich edycji. Test `forge-equipment`: zwykła broń, pancerz, Węglowy Smok z jednym/dwoma Wzmocnieniami, usuwanie i ponowne udostępnienie dodawania.
- Bez zmian PDF, formatu zapisów, klucza localStorage i bez publikowania wydania.

## Przyspieszenie uruchamiania lokalnego

- `uklad.js` przeniesiony bezpośrednio za jego zależności `wersja-zasad.js` i `balans.js`, przed podręcznik i pozostałe katalogi. Dotychczasowy HTML nadal jest przebudowywany, ale znacznie wcześniej; nie dodano zasłony ani sztucznego ekranu ładowania. Nie jest to gwarancja całkowitego braku pierwszej klatki pierwotnego HTML na każdym sprzęcie.
- `update()` nie buduje katalogu/opisów/przycisków zdolności w ukrytej zakładce. Oznacza go jako nieaktualny; wejście do zakładki synchronizuje widok przed interakcją. Model i inicjalizacja `abilityState` pozostają niezależne od renderowania. Widoczna zakładka odświeża się nadal od razu.
- Izolowany Chromium, rzeczywisty `file://`, profil CPU włączony: wcześniejsze DOMContentLoaded 372 ms / load 410 ms; po zmianach 234 ms / 270 ms (inny przebieg pośredni 243/280 ms). Orientacyjne pomiary świeżej postaci, nie gwarancja dla istniejących zapisów.
- `startup` sprawdza file:// i HTTP: kolejność zależności, obecny układ, brak budowy ukrytego katalogu na starcie, budowę po wejściu i odświeżenie po edycji w innej zakładce.
- Zweryfikowane PASS: startup, struktura, forge-equipment, book-tab, class-books-decisions-ui, summary-edits, cooking-ui, performance-input, ability-prerequisites, class-books-lifecycle, warrior-books, paladin-talents.
