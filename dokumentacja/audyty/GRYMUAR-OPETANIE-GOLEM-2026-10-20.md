# Grymuar, Demoniczne Opętanie, Totemiczny Golem

Wdrożenie na polecenie użytkownika. Źródło: Warcraft RPG 10.1.0, str. 230, 352–353 i 366 oraz opisy sześciu totemów Ksiąg Szamana. Ten dokument uzupełnia wcześniejszy audyt talentów; wymienione tam braki Grymuaru/Opętania/Golema są poniżej zaktualizowane. HANDOFF i PDF nie były zmieniane.

## Grymuar

- Podzakładka obok Biernych, Aktywnych, Glifów i Wzmocnień; widoczna wyłącznie po wybraniu talentu Grymuar, od wymaganego poziomu. Samo ukończenie zadania bez wybranego talentu jej nie pokazuje. Przed ukończeniem zadania widoczna jest blokada nagrody.
- Przedmiot `grimoire` zajmuje jedną dłoń. Gotową księgę dodaje się po ukończeniu zadania; masa musi być podana przez użytkownika. Nie pobieramy ponownie składników, pieniędzy ani losowego Szaleństwa za zadanie. Zakładanie z plecaka zachowuje wypierane przedmioty.
- Gdy księga jest w aktywnej dłoni, INT i SPT dostają po `2+floor(poziom/10)`. Wpływa to na zależności, lecz nie odnawia bieżących zasobów. Druga kopia nie podwaja premii. Zdjęcie, zablokowanie dłoni bronią dwuręczną, utrata talentu lub wyłączenie ukończenia zadania wyłączają efekt.
- Osobna pula `2+floor(poziom/4)` PU; tylko płatne zdolności aktywne dostępnych Ksiąg i Kręgów z zachowaniem wymagań, bez dopisywania zakupów do zwykłych PU. Wiedza istnieje wyłącznie przy trzymaniu księgi, ale lista zapisów pozostaje po jej zdjęciu.
- Zatwierdzana jest cała lista docelowa. Limit wymiany 3 PU na poziom dotyczy wartości nowych zdolności zastępujących usunięte wpisy. Zdolności są niepodzielne; poprzednio wolną pulę można uzupełniać bez wymiany. Zachowane `replacementSpace` zapobiega obejściu limitu przez osobne usunięcie i późniejsze dodanie. Historia wykorzystania budżetu jest osobna dla każdego poziomu — cofnięcie i ponowne podniesienie poziomu nie odnawia już wykorzystanych wymian.
- Rzuty w podzakładce korzystają z tego samego silnika kosztów, sukcesu/porażki i odnowień. Wyszukiwanie i ulubione obejmują również wpisy Grymuaru. Zdolności znane wyłącznie z księgi nie dublują się w Aktywnych.

## Totemy i Golem

- Rzuty sześciu aktywnych totemów Szamana i talentu Totem Podniebny tworzą osobne rekordy z Życiem, Pancerzem, efektami i czasem działania. Zwykłe totemy mają limit jednego egzemplarza danego typu.
- Udany Totemiczny Golem automatycznie łączy **wszystkie aktywne, niezniszczone totemy**. UI prosi o potwierdzenie, że są w wymaganym zasięgu 8 j.; karta nie przechowuje pozycji na mapie.
- Maksimum Golema: `20 + suma maksymalnego Życia totemów`. Bieżące: `20 + suma bieżącego Życia totemów`. Zachowujemy rany, nie leczymy przy połączeniu. Skonsumowane rekordy znikają; ich nazwy, źródłowe efekty i notatki są zachowane w Golemie, również po reloadzie/imporcie.
- Totem Podniebny daje Wielką Maczugę — rzeczywisty profil obrażeń Golema zmienia się na `2d8+6`. Pancerz i inne parametry konstruktu pochodzą z jego statblocku, nie z sumy pancerzy totemów.
- Golem ma czas jednej minuty (10 tur). Wzmocnienie totemów dodaje 2 tury aktywnym czasowym totemom i Golemowi; pojedynczy Golem przyjmuje je najwyżej `floor(SPT/20)` razy. Wygaśnięcie usuwa Golema, nie odtwarza złączonych totemów. Porażka rzutu nie zużywa totemów.
- Efekty celu, leczenie, rzuty obrażeń i akcje istot nadal są rozliczane przez gracza zgodnie z dotychczasowym modelem karty; transfer efektów nie uruchamia automatycznego silnika akcji sojuszników/przeciwników. Nie dodajemy bezwarunkowo aur Golema bohaterowi.

## Demoniczne Opętanie

- Standardowy rzut: Żałosny Imp i rezerwacja 2 maks. Energii. Alternatywny: wybór Pomniejszego Demona i rezerwacja 4. Formularz wymaga żywego naczynia, danych przed opętaniem oraz potwierdzenia duszy, rozumności, unieruchomienia i warunków rytuału.
- Parametry fizyczne i obrażenia pochodzą z naczynia, nie z przywołującego lub ciała Demona. Atak, strzał i umiejętności bitewne dostają −20. Podstawowe korzystają ze statystyk/wyszkolenia Demona i premii +30; jawne procenty statblocku mają pierwszeństwo przed ogólnym przelicznikiem.
- Pozostałe niestandardowe akcje naczynia są notatką, nie kodem wykonującym rzuty. Warunki śmierci przywołującego i test Koncentracji Demona rozlicza gracz z opisu, nie aplikacja na podstawie samego licznika Życia.
- Sukces tworzy rekord opętania i rezerwację maksimum, bez odejmowania bieżącej Energii. Porażka/anulowanie nie tworzą naczynia ani rezerwacji. Dane naczynia i Demona przetrwają zapis/import bez ponownego nakładania kary −20.
- Przycisk opuszczenia naczynia zwalnia rezerwację, nie regeneruje bohatera i zamienia rekord na właściwy statblock Demona, pojawiającego się na polu przyległym. Los naczynia pozostaje do rozstrzygnięcia przez MG.
- Opętanie nie znika po kliknięciu snu/utraty przytomności przywołującego — podręcznik nie przewiduje takiego zakończenia.

## Pliki i testy

Nowe moduły: `assets/grymuar.js`, `assets/przywolania-specjalne.js`. Integracja: `app.js`, `zdolnosci.js`, `zdolnosci-pochodzenia.js`, `rzucanie-zdolnosci.js`, `towarzysze.js`, `bronie.js`, `towarzysze.css`, jawna kolejność skryptów w `index.html`.

Dane opcjonalne: `h.grimoire`, dodatkowe pola rekordów `h.companions` (`vessel`, `demonTemplate`, `fusedTotems`, `totemExtensions`). Bez zmiany głównego klucza localStorage, wersji eksportu lub historycznych ID. Starszy importer nie zna nowych pól — preferuj tę samą lub nowszą aplikację.

Nowy `grimoire-special-summons` PASS: model, prawdziwe UI rzucania wszystkich trzech mechanizmów, anulowanie, zapis/reload, ograniczenia PU i brak obejścia usunięcie/dodanie, aktywna dłoń, zachowanie poprzedniej broni, brak regeneracji, rany przy fuzji, transfer efektów, Podniebna Maczuga, limit przedłużenia, warianty 2/4 i opuszczenie naczynia.

Przebieg 14 testów: 12 PASS (`grimoire-special-summons`, `companions-tasks-events`, `class-talent-bonuses`, `all-specializations`, `priest-talents-5`, `holy-haste`, `casting-turns`, `time-passage`, `time-upkeep`, `consumables`, `summary-edits`, `struktura`). `owned-tabs` i `forge-cleric` zatrzymane przez istniejące `startingEquipmentDialog`, przechwytujące kliknięcia. Osobno po integracji wyszukiwania/ulubionych PASS `grimoire-special-summons ui-qol`. Nie wyciszano asercji. Brak pełnej regresji i publikacji/builda Cloudflare.
