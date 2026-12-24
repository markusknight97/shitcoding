# Rasy — zgłoszenia, zasoby i reakcje

Wdrożenie według kolejnych decyzji użytkownika, zasady 10.1.0 str. 23, 32, 39, 43, 46–48. Nie zmieniano PDF ani HANDOFF. Nowy klasyczny moduł `assets/rasy-zgloszenia.js`.

- **Analiza Bitewna** w Aktywnych. Szczegóły zawierają skanowanie 5 tur z widocznością, jeden skan naraz, 3 przeanalizowane cele, czas 10 min i karę −20 wobec ukrytego celu. Checkbox w zgłoszeniach oznacza aktualny zanalizowany cel: +5 ofensywy/+1 obrażeń, +15 Spostrzegawczości/Przeszukiwania. Historia wrogów, widoczność, skanowanie i kara za Ukrycie ręczne. Checkbox zapisuje się; wyłącz przy zmianie celu.
- **Czas to pieniądz:** +0,5 tury/+1 obrażeń w Turze 1, jeśli godzinny limit wolny. Przy przejściu do Tury 2 potwierdzenie rzeczywistego użycia; „tak” uruchamia 600 tur (godzinę), „nie” nie zużywa limitu. Wyłączenie bonusu w turze zaskoczenia pozostaje decyzją gracza w potwierdzeniu. Stałe +4 Szybkości zachowane.
- **Grzmot:** rasowy ręczny licznik 0–5. Aktywacja z Aktywnych wymaga i zużywa 5, formularz rzeczywistego 1d4 Energii. W tej turze profile ataków/strzałów i opisy pocisków pokazują +SPT/15 obrażeń. Po rzeczywistym trafieniu kliknij „Grzmot: zgłoś trafienie i zużyj bonus”; pudło go nie zużywa. Przejście tury kończy bonus. Odpoczynek/nowy dzień zeruje licznik, zwykły koniec walki nie.
- **Brutalność:** zasób 0–7, domyślnie 3; każdy koniec walki resetuje na 3 (nowa Tura 1). Przed kolejną turą pytanie o zadanie wrogowi obrażeń i odpowiednio +1/−1; progi szans i krytyka automatyczne.
- **Stabilność:** licznik 0–10 w zasobach. Płonąca Świecunia +1 na początku tury, otrzymana instancja obrażeń −1 (bez własnych i w czasie), utrata przytomności −4 dodatkowo. Zero gasi świecę. „Świecunia płonie” domyślnie włączona; wyłączenie zeruje licznik i blokuje regenerację, ponowne włączenie ustawia 6. Bierna ma przycisk rozpalenia za pełną turę. Progi bonusów automatyczne; przy 0–2 komunikat testu Odwagi (wynik/Strach ręcznie). Dodano niezależny checkbox obrażeń w czasie na dole formularza obrażeń; nie zmienia innych rasowych wyzwalaczy.
- **Gniew Thorima:** Bierne, pilnowanie celu/pierwszej instancji ręczne.
- **Łupienie:** Nadmorskie Klany mają ręczny zasób 0–20. Przy przejściu do Tury 2 pytanie o liczbę widocznych na początku wrogów w 25 j.; odpowiedź ustawia zasób, maks. 20. W następnych turach pytanie o wykonany rzut obrażeń daje +1. Przy Biernej zużycie 5 maksymalnie raz na turę; pokazuje +1d4 w profilach i nieobszarowych opisach. Wybraną wzmocnioną ofensywę rozlicz przyciskiem w Zgłoś; bonus nie sumuje się. Przeszukiwanie/łup konkretnego celu po walce ręczne.
- **Reakcje:** wspólny licznik zużycia bieżącej tury. Parada/Unik w Zgłoś zużywają po jednej. Kolce mają zwykły przycisk silnika rzucania oraz dodatkowy wariant za reakcję (bez czasu, z przypomnieniem parametrów i równoległości trafień). Brak reakcji blokuje wariant. Pozostałe rzucane zdolności o typie reakcja korzystają z tego samego limitu. Następna tura odnawia dostępność; nie zmieniono maksymalnej liczby wynikającej ze zdolności.

Weryfikacja: `races-chapter` 1490 sprawdzeń + wcześniejsze UI, nowy `race-reports-ui` (Analiza zapis/reload, Świecunia wył./wł./następna tura, wspólne reakcje/reset, potwierdzenie Goblina). Pozostałe pytania i mechaniki poza wymienionym zakresem odłożone zgodnie z prośbą.

Końcowy wybrany przebieg: **11/11 PASS** — `race-reports-ui races-chapter startup struktura time-passage time-upkeep action-types draenei-racial elf-racial human-naga sanlayn-ui`. TEMP/TMP na D: w `.tmp/testy`. Nie budowano ani nie publikowano aplikacji.

## Korekta menu i darmowych reakcji

Reakcje znajdują się bezpośrednio pod `#combatEventMenu`, w osobnej sekcji `#reactionReportMenu` o tym samym stylu `combat-event-menu`. Obok Parady i Uniku jest bieżące „Dostępne reakcje: pozostałe / limit”. Przyciski współdzielą dotychczasowy licznik i blokadę po wyczerpaniu.

Zdolność o typie „reakcja” domyślnie wymaga i zużywa reakcję również po nieudanym rzucie. Darmowe reakcje i jawne zapisy o niezużywaniu reakcji nie wymagają wolnego limitu ani go nie zmniejszają. Brak kosztu Energii nie oznacza darmowej reakcji. Zapis mieszany „darmowe / 1 akcja reakcji” zachowuje jawny koszt reakcji; rozstrzyganie dowolnych fabularnych warunków z opisu nadal nie jest automatycznym interpreterem zasad.

Weryfikacja korekty: **3/3 PASS** — `race-reports-ui action-types startup`. Rozszerzony test sprawdza położenie/styl/liczbę reakcji, blokadę zwykłych, darmowe i jawne wyjątki po wyczerpaniu limitu oraz mieszany zapis czasu.
