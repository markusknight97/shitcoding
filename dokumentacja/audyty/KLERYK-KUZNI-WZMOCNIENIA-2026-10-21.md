# Kleryk Kuźni — przypisanie Wzmocnień do ekwipunku

Źródło: Warcraft RPG 10.1.0, str. 74 oraz 525–528 (tekst podręcznika w `BOOK.pages`). HANDOFF i PDF niezmienione.

- Zakładka Wzmocnienia pozwala przypisać poznane Wzmocnienie do zgodnego założonego przedmiotu lub przedmiotu w plecaku. Nakładanie wymaga potwierdzenia rozliczenia czasu/kuźni; nie przesuwa automatycznie zegara.
- Jedno Wzmocnienie na przedmiot. Moździerz wyłącznie na Węglowego Smoka, jako drugie Wzmocnienie nie zwiększa wykorzystania limitu. Licznik obejmuje przedmioty na tej karcie, nie cudze wyposażenie poza kartą. Pozwala usunąć konkretne przypisanie.
- Pole opcjonalne `forgeGifts` na rekordzie broni/pancerza, walidowane identyfikatory. Zachowane przy walidacji, edycji bagażu, przekładaniu, eksporcie/importowaniu. `forgeMechanical` jawnie potwierdza mechaniczną rękę w miejscu Ręce (nie rozpoznajemy jej po dowolnych notatkach).
- Automatycznie: Akumulator +3 maksimum Energii bez odnawiania; Celownik +2 zasięgu oraz dodatkowe +5 przy aktywnym Celowaniu; Topienie −6 zasięgu; Moździerz +3 zasięgu, +4 obciążenia również w plecaku, −10 trafienia przy STR <30. Zasięg liczony osobno w profilu broni, widoczny w podpowiedzi przedmiotu, nie zmienia globalnego bazowego zasięgu wszystkich broni.
- Nazwy Wzmocnień przy ekwipunku; pełne efekty przy broni, w podpowiedzi i opisie plecaka. Profil ataku zawiera opis Wzmocnień.
- Nadal ręczne: ładunki/pył/odnawianie o świcie, aktywacje run/tarczy/butów, czasowe premie, wyniki losowe, cudze efekty, przełączanie mechanicznej dłoni w broń i koszty jej akcji. Tryby Moździerza (dodatkowe −20 bez Celowania albo −10 kuli armatniej), ich obszary i zasięgi szczególne rozpatrywane według opisu, nie jako stałe modyfikatory obu trybów naraz. To przypisywanie i stałe premie, nie pełny silnik aktywacji wszystkich przedmiotów.

## Weryfikacja

`forge-equipment`: 19 sprawdzeń mechaniki + UI nakładania/anulowania, zapis/reload i mobilność — PASS. `forge-casting-history`, `dwarf-paladin-passives`, `struktura` — PASS.

`forge-cleric`, `ability-effects`: blokada UI przez `startingEquipmentDialog`, zgodna z wcześniej udokumentowaną przeszkodą w HANDOFF; nie zaliczone. Nowy test UI jawnie zamyka niezwiązane okno startowe przed testowaniem nakładania. Bez publikacji/builda/instalacji.
