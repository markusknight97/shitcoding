# Rozdzielenie końca walki, upływu czasu i odnowienia dnia

## Uzupełnienie — wyjątek za zgodą MG

Na kolejne polecenie użytkownika kliknięcie „Rzuć” przy wyczerpanym limicie dziennym otwiera osobne potwierdzenie wyjątku z MG. Dopiero zgoda przekazuje jednorazowe `allowDailyLimit:true`; zwykłe `allowCooldown` nadal nie omija dziennej blokady modelu. Anulowanie nie modyfikuje postaci. Dodatkowy rzut zwiększa licznik ponad limit, płaci normalne koszty i wymaga ponownego potwierdzenia przy kolejnym przekroczeniu. Pozostałe ograniczenia obowiązują; jeśli trwa także odnowienie, jest osobne potwierdzenie odnowienia. Status rzutu oznacza wyjątek. Przycisk przy limicie jest dostępny do potwierdzenia, chyba że blokują go inne wymagania/koszty. To zastępuje wcześniejszy opis bezwarunkowej blokady UI.

Testy uzupełnienia **4/4 PASS**: `daily-exception daily-time certain-actions casting-turns`, w tym realne UI odmowy/zgody, kolejne potwierdzenia, zachowanie licznika i reload.

- **Koniec walki**: od razu dotychczasowe zakończenie z czasem 0. Zachowano ostrzeżenie przy trwających efektach; nie otwiera formularza czasu. Zachowano dotychczasowy reset `castingTurns.uses` (nie jest to ogólna naprawa długich odnowień).
- **Upływ czasu** obok: dotychczasowe pola godzin i minut, Anuluj/Zatwierdź, nowy checkbox **Odpoczynek - zacznij nowy dzień**. Czas rozlicza istniejące podtrzymanie, timery, regenerację Energii i Kondycji; nie czyści stanów jak koniec walki i nie resetuje numeru tury. Wpisuje się przyrost czasu, a nie sumę od poprzedniej walki. Koniec walki i upływ czasu można wywoływać niezależnie.
- **Nowy dzień**: jawne odnowienie globalnych limitów użyć dziennych/dobowych/na 24 godziny. Sam czas nawet 24+ godzin nie resetuje użyć. Zaznaczenie przy 0 godzin i minut jest dozwolone; nie dodaje domyślnego czasu odpoczynku i nie leczy/nie napełnia zasobów. Regeneracja wynikająca z jawnie wpisanego czasu nadal działa.
- `assets/limity-dzienne.js`: parser limitów liczbowych, słownych i wzorów cech/poziomu z efektywnego opisu oraz aktywnych Awansów. Nie interpretuje czasu działania „przez 24 godziny” jako limitu użyć. Limity per cel/sojusznik pozostają ręczne — nie zamieniamy ich na globalną blokadę bohatera.
- Każdy wykonany rzut sukces/porażka zużywa jedno dzienne użycie; niedozwolony rzut nie zużywa nic. Blokada modelu działa także przy `allowCooldown`, a UI nie włącza ponownie przycisków z wyczerpanym dziennym limitem jako wyjątku zwykłego odnowienia.
- Nowy dzień czyści liczniki i krótkie odnowienia zdolności zarejestrowanych jako użyte dziennie. Powrót z transformacji nie zużywa użycia dziennego i pozostaje możliwy przy wyczerpanym limicie wejść.
- Dane `h.dailyUses` są opcjonalne, walidowane przy imporcie; oddzielne od rejestru tur, zachowane przez koniec walki, reload i eksport/import. Nie rekonstruujemy historycznych użyć sprzed wdrożenia. Bez zmiany klucza zapisu, ID i wersji eksportu. Starsza wersja importera może nie zachować nowych pól.
- Pasywne aktywacje oraz efekty/akcje bez obsługiwanego rzutu nie zyskują nowego automatycznego silnika ani nowych przycisków. Ich rozliczenie pozostaje dotychczasowe. Nie resetujemy codziennie samego zasobu o nazwie „Pula Rytualna” ani innych własnych liczników.

API: `WarcraftTime.passTime(h,{hours,minutes,newDay})` nie kończy walki; `endCombat(h)` kończy z czasem 0. Stary wariant modelu `endCombat(h,{hours,minutes})` pozostaje zgodny wstecznie, ale nie jest używany przez nowy formularz. Historyczne ID dialogu/formularza zachowano.

Test końcowy: **9/9 PASS** — `daily-time time-passage time-upkeep naaru-action ui-qol casting-turns certain-actions warrior-talents struktura`. `daily-time` sprawdza limity, porażki, twardą blokadę, import, brak resetu przez koniec walki/24 h, nowy dzień, brak czyszczenia stanu przy upływie czasu i rzeczywiste UI wraz z anulowaniem oraz reloadem. Bez instalacji, budowania ani publikacji; testy na odizolowanych danych i TEMP na D:.
