# Kleryk Kuźni — zakres wdrożenia

Źródła: ścieżka str. 74; Broń Duszy i limity str. 525; Wzmocnienia str. 526–528 podręcznika v10.1.0.

## Broń Duszy

Dropdown w Bonusach ze ścieżki wyposaża jedną z czterech broni. Dla dwuręcznych zwalnia obie dłonie. Istniejące przedmioty są przenoszone do plecaka po potwierdzeniu, nie usuwane. Ponowny wybór już dzierżonej broni nie tworzy kopii. Wybór broni i wzmocnień zapisuje się w `h.forge`.

- Młot Błogosławionego Ognia: 1d12 + STR/8; WS/STR/SPT.
- Bastion Kowadła: oburącz, 1d6 + STR/10; STR/STA/SPT; bazowy blok jak dla tarczy.
- Wierny Towarzysz Kowala: 1d8 + STR/15; SPT/CHA/STA; +2 do limitu **utrzymywanych**, nie poznanych Wzmocnień.
- Węglowy Smok: strzał 1d10 + PER/8; BS/CHA/STA; +1 ranga MBS za wybór, bez kolejnego naliczania przy przeliczeniu.

Premia do każdej wymienionej Cechy wynosi `1 + floor(poziom/5)` i działa przy aktywnie dzierżonej wybranej broni. Zwykłe bonusy wyposażenia pozostają odrębne. Reakcje, dodatkowe obrażenia wyzwalane efektem młota, ochrona sąsiada i zamiana wzmocnienia ataku na strzał wymagają rozliczenia przy stole.

## Dary Kuźni

Katalog zawiera wszystkie **20** wpisów ze stron 526–528. Kowal przyznawany bezwarunkowo, poza limitem. Pozostałe poznaje się przyciskiem „Naucz się” w katalogu — podręcznik nie podaje kosztu PU, więc nauka zużywa miejsce w limicie, nie zwykłe PU. Nie przyznajemy wszystkich wpisów naraz.

Znane Wzmocnienia: `2 + floor((poziom−1)/3)`, do 10 na poziomie 25. Utrzymywane: `3 + floor(poziom/6)`, z ewentualnym +2 od Towarzysza. To dwa różne limity.

Osobna zakładka **Wzmocnienia** obok Biernych/Aktywnych/Glifów. Sprawdzane są poziom, INT Zaklinania, dostęp do Technologii i poprzednie wymagane Wzmocnienia. Jeden poznany przepis można wymienić na poziom od poziomu 2: najpierw zwolnić miejsce, potem wybrać nowy wpis w katalogu. Spadek poziomu wyłącza nadmiarowe przepisy bez kasowania wyborów; ponowny awans je przywraca.

Zaklinanie otwiera Zaklinanie I–II, daje Odczarowanie i osobną pulę 2 PU. Faktyczne nakładanie Wzmocnień na przedmioty, zużycie pyłu, czas pracy, ładunki, ich regeneracja i czasowe efekty **nie są automatyczne**. Samo poznanie Akumulatora Magicznego nie daje +3 Energii postaci — musi on zostać nałożony na noszony napierśnik.

## Inżynier i Walka oburącz

Wybrany Inżynier od poziomu 4 automatycznie daje Technologię I–II, Majstra i ograniczoną pulę 4 PU wyłącznie na projekty. Nie wymaga dodatkowego ręcznego potwierdzenia. Zmiana perka/ścieżki lub spadek poziomu wyłącza pulę.

Walka oburącz dodaje +3 WS. Przy dwóch aktywnych jednoręcznych broniach drugi wiersz obrażeń podstawowych pojawia się również, gdy obie bronie mają identyczne obrażenia. Atak dodatkowy i limit raz na turę są opisane w perku, nie wykonywane automatycznie.

Pozostałe mechaniki ścieżki ze str. 74 nie były celem tego etapu i nie należy zakładać ich pełnego wdrożenia.

Moduł: `kleryk-kuzni.js`, ładowany po danych zdolności, przed `zdolnosci.js`. Test: `node narzedzia-pages/forge-cleric.test.cjs`.
