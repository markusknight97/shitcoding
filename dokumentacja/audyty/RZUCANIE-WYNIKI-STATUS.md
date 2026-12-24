# Sukces i porażka rzucania

## Wdrożone

Aktualizacja: dodatni koszt Energii przy porażce ma minimum 1 punkt (np. bazowy koszt 1 → porażka 1). Brak kosztu lub koszt 0 nadal nie pobiera Energii. Przyciski obu wyników są obok siebie, również na telefonie.

- Wszystkie przyciski rzucania, w tym rasowe, ścieżkowe, talenty i alternatywny Ognisty Pocisk, mają osobne wyniki. Domyślny argument modelu pozostaje `success` dla zgodności ze starszym kodem.
- Porażka pobiera połowę każdego rozpoznanego składnika kosztu, z zaokrągleniem w dół (polecenie użytkownika rozszerza zasadę str. 11 dotyczącą Energii i Życia na wszystkie koszty). Zero nie wymaga utworzenia brakującego zasobu. Walidacja i pobranie kosztów są atomowe.
- Pełny koszt porażki: Krwawy Szał (253), Heroiczny cios (255), Dewastacja (259), Przełamanie Ochrony (264), Wzmocnienie Postrzegania (410).
- Ładunek Improwizowany (390): porażka nie pobiera Przygotowania.
- Str. 11: porażka zdolności raz na X tur pozwala ponowić w następnej turze; raz na walkę/dzień — po 5 turach. Sukces przywraca zwykłe rozpoznane odnowienie. Dotychczasowy wspólny limit niedarmowych akcji pozostaje.
- Ognista Pięść (305): przy porażce nie zużywa limitu akcji zdolności ani swojego odnowienia (akcja „Inne”).
- Wir Krainy Cieni (408): 4 tury po sukcesie / 2 po porażce; Herald Rozkładu: 3 / 1.
- Ognisty Pocisk: porażka nie daje premii krytycznej ani Energii ze specjalizacji.
- Przy posiadaniu odpowiedniej pasywki i zasobu: porażka Pocisku Pustki zabiera 2 Widma (303); porażka Tajemnego Wybuchu usuwa Przeładowanie, sukces dodaje 1 do maks. 4 (381). Przeładowanie zwiększa rzeczywisty koszt Wybuchu i obrażenia jego opisu. Nazwy własnych zasobów: „Widmo”, „Przeładowanie”. Brak śledzonego zasobu jest komunikowany, nie jest interpretowany jako nieznana liczba ładunków.
- Tajemne Pociski z Mistrzostwem Energii usuwają Przeładowanie i podają należny rzut regeneracji 2d(liczba ładunków).

## Granice automatyzacji — nie uznawać za ukończony silnik wszystkich efektów

Sukces rzucenia nie oznacza trafienia po reakcjach ani zadania obrażeń. Nie ma modelu innych istot, pozycji, przywołań ani pełnego czasu pozawalkowego. Dlatego Zaprzestanie walki, Kompost, wadliwy Mecha-Zwierzak, wybuchy Min sterowanych i Eksperta wyświetlają konsekwencje wyniku, ale nie zmieniają nieistniejących modeli celu/przedmiotu. Losowy granat i jego obrażenia rozlicza gracz; nie usuwamy losowo przedmiotów z plecaka.

Wynik d100, krytyczny Pech (494), dodatkowe testy, liczba trafionych pocisków i wyniki kości regeneracji wymagają ręcznego rozliczenia. Rzucenie nie generuje fikcyjnego wyniku kości. Prawdziwe Wskrzeszenie nadal nie ma rozpoznanego liczbowego kosztu ani identyfikatora celu, więc blokady i kary wobec konkretnego celu pozostają ręczne. Sukcesy raz na dzień/godzinę i niektóre nietypowe limity nadal nie mają pełnego zegara/kalendarza.

Nie wdrożono wszystkich możliwych wyzwalaczy pasywów całego podręcznika. Przegląd opisów wyjątków kosztu i porażki nie jest dowodem implementacji każdego efektu sukcesu/trafienia/krytyka.

## Testy

`node narzedzia-pages/casting-outcomes.test.cjs`: 463 rozpoznane koszty, reguła połowy, pełne koszty wyjątków, odnowienia, Ognista Pięść, Wir, wiele zasobów, alternatywny Pocisk, Przeładowanie/Widmo i przyciski UI. Pozostałe regresje: casting, casting-turns, mage-talents, owned-tabs, ability-effects.
