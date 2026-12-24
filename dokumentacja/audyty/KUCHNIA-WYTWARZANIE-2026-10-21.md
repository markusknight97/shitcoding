# Kuchnia — wytwarzanie przepisów

Nowe polecenie użytkownika zastępuje wcześniejsze ograniczenie wytwarzania dań do obsługi ręcznej. HANDOFF bez zmian.

- „Stwórz” przy posiadanych, dostępnych przepisach Księgi Kucharskiej (27 przepisów, str. 432–436). Składniki odczytywane z opisów, z zachowaniem ilości, kwalifikatorów i ułamków butelki. Koszt PU dotyczy nauki, nie ponownego wytworzenia.
- Jeden wyrób trafia do plecaka jako `consumable` z `cookingRecipe`, pełnym opisem oraz masą podaną przez użytkownika. Zasady standardowego wyrobu: prowiant dla jednej osoby na trzy dni (str. 431), nie trzy osobne aktywacje efektu. Samo tworzenie nie aktywuje posiłku.
- Pobieranie dostępnych składników z wielu wpisów plecaka; brakująca ilość każdego składnika wymaga osobnego popupu „Czy posiadasz 'nazwa' lub zastępnik?”. Zatwierdzenie obejmuje tylko deficyt, nie tworzy zapasu zastępnika w plecaku. Anulowanie któregokolwiek okna nie pobiera niczego i nie tworzy wyrobu.
- Dopasowanie nazw bez wielkości liter i znaków diakrytycznych. Ogólne Warzywa/Owoce pasują do ogólnych warzyw/owoców, Piwo do Butelki piwa. Wymagania szczególne (ryba, spaczone mięso, słodkie/suszone owoce itp.) nie są automatycznie zastępowane ogólnym produktem. „Dowolne Ziele” przyjmuje znane zioła z tabeli Podstaw Kuchni.
- Starsze składniki `equipment`, również zbiorcze zakupy `N × 1x …`, są zużywane jako składnik i przekształcane w liczony zapas używalny z zachowaniem masy pozostałych sztuk. Nie zmienia to nieużytych przedmiotów.
- Opcjonalne walidowane `inventory[].cookingFraction` przechowuje pozostałą część ostatniej sztuki. `quantity` nadal całkowite, obejmuje napoczętą sztukę; masa i opis uwzględniają faktyczną zawartość. Pole zachowane po zapisie, imporcie i edycji.
- Przed zatwierdzeniem ponownie sprawdzane uprawnienie do przepisu, tożsamość bohatera oraz niezmieniony plecak. Limit 500 wpisów nie pobiera składników.
- Czas, naczynia/ogień/piec, przetwarzanie surowców z tabeli Podstaw Kuchni oraz Konserwacja pozostają ręczne. Brak automatycznego starzenia/psucia żywności. Nie zmieniano zasad spożywania.

Test: `cooking-crafting` (mechanika i UI: składniki, brakujące ilości, starsze materiały, anulowanie kolejnego popupu, utworzenie i reload, ułamek destylatu i masa).
