# Transformacje i Gwiezdny Pył — zakres wdrożenia

## Źródła

Sprawdzono `BOOK.pages.find(p=>p.number===N)`: Materia międzygwiezdna i Poszerzenie firmamentu (134), ogólne zasady transformacji (249), formy Druida (321–323), Duch Wilka (332), Żaba/Krokoliszek (445–446), Worgen (24), Dinomanta (128), Mówca Lasu (129), Druid Płomieni (133) i suplement form (524). Przeszukano wszystkie strony pod kątem „transformacja” i cały katalog typów.

## Stan i integracja

- `transformacje.js` ładowane po `rzucanie-zdolnosci.js`, przed `app.js`. Globalne `WarcraftTransformations` i `WarcraftStardust`.
- `h.transformation={id,turn}` lub null: jedna forma, nowa zastępuje poprzednią. Sukces włącza/wyłącza, porażka nie zmienia. Aktywna karta i przycisk sukcesu zielone. Powrót jest akcją Inne, bez kosztu zasobów; nie zużywa wspólnego limitu akcji typu Zdolność. Czas powrotu trafia do efektywnego opisu, metadanych i przycisku.
- Czas powrotu: Kot/Niedźwiedź/Wrona/Jeleń/Wilk/Worgen 0,5 tury; Mors/Żaba/Krokoliszek/Drzewiec 1 tura. Szybkie ukorzenienie zmienia wejście i wyjście Drzewca na 0,5. Diabłozaur i Wiwerna: brak czasu w podręczniku, jawne ustalenie z MG, bez wymyślonej liczby.
- `h.environment=land/water/air`, `h.formHidden` są zapisywane. Formularz środowiska przy aktywnej formie. Modyfikatory wody/lotu nie naliczają się bezwarunkowo.
- Obliczenia używają kopii postaci bez przedmiotów w dłoniach i pancerzach, jeżeli forma zabrania ich używania. Nie przenoszą ani nie usuwają wyposażenia. Po powrocie wracają premie. Ręczne korekty pozostają nietknięte. Rozmiar bazowy pozostaje zapisany, rozmiar formy opisany osobno, by nie zmieniać „Życie: forma bazowa” przez bazowy składnik wzoru rozmiaru.
- Formy z ksiąg są rozpoznawane po typie, formy pochodzenia po typie w tekście i jawnym Worgenie. `WarcraftAbilities.state` zachowuje posiadanie aktywnej formy nawet po utracie wymagań Cech wskutek wyłączenia przedmiotów (zapobiega samoczynnemu anulowaniu Jelenia i niemożności powrotu).
- Utrata uprawnienia/zakupu lub wybranej ścieżki/rasy wyłącza efekt. HP <=0 kończy formę. Duch Wilka wygasa po 100 turach (10 minut). Diabłozaur i Wiwerna mają odliczane podtrzymanie przy Następnej turze. Życie bieżące nie jest automatycznie odnawiane wraz z większym maksimum formy.

## Jawne profile efektów

| Forma | Automatyka |
| --- | --- |
| Kot | obrażenia, ruch, Wejście w cienie; Jedność z naturą: bazowa kość używanej broni +1d4+AGY/10 |
| Niedźwiedź | +2 Życia/+2 pancerza, obrażenia/ruch; Jedność z naturą: +5/+3 i nowy wzór obrażeń |
| Wrona | obrażenia i ruch zależny od lądu/lotu; koszt lotu i pozawalkowe Awanse opisane do ręcznego rozliczenia |
| Jeleń | obrażenia, zasięgi podróżne 5/8/13 lub premia +1/+2/+4 przy odpowiednio wysokiej bazie; udźwig +4 |
| Mors | +1 pancerza, brak ataku, zasięgi zależne od lądu/wody |
| Duch Wilka | obrażenia, stałe 5/7/12, czas trwania; bonusowe akcje i przedłużanie za Energię ręczne |
| Żaba | +5 Życia, ruch, obrażenia, +10 Wytrzymałości |
| Krokoliszek | +4 Życia, dwa wzory ataku, Wytrzymałość, Unik/ruch i kara szczęk zależne od środowiska/Ukrycia |
| Worgen | +3 krytyka, +1 Szarży/Biegu, obrażenia bez broni; zachowuje wyposażenie |
| Drzewiec | +2 Życia/+1 pancerza, ruch/obrażenia; Pradrzewiec zmienia Życie, obrażenia i stałe zasięgi |
| Diabłozaur | +30 Życia/+4 pancerza, ruch/obrażenia, −15 Uniku/Parady; inne reakcyjne testy mają ostrzeżenie, bez bezwarunkowej kary do zwykłych akcji |
| Wiwerna | +4 Życia/+3 pancerza, ruch/obrażenia, +20 Koncentracji/+10 Wytrzymałości |

Prastare Formy Dinomanty: zmiana obrażeń Morsa, +10 Uniku Wrony, zwiększony udźwig Jelenia. Pozostałe wyzwalacze, premie do opcjonalnej Szarży, osłony, połykanie, kontrola celów, aury i zdolności dodatkowe form pozostają opisane, nie są pełnym silnikiem walki. Nie twierdzić, że wdrożono wszystkie perki wszystkich ścieżek korzystających z form. Talent Zwierzęca Dusza / płatne Szybkie przemiany nie mają jeszcze alternatywnych darmowych przycisków. Jedność z naturą poza profilami form (np. stała Odporność na Magię) nie była rozszerzana w tym etapie.

## Gwiezdny Pył

- Dedykowany panel automatyczny obok zasobów, nie zajmuje miejsca w 30 własnych zasobach. `h.stardust={current}` walidowane i zapisywane/importowane. Dawne pola walki nie sterują już naliczaniem GP.
- Maksimum `5+floor(poziom/5)`; +2 tylko po faktycznym wybraniu Poszerzenia firmamentu od 15. Bieżące GP ograniczane do maksimum, bez odnawiania przy wzroście maksimum.
- Na polecenie użytkownika usunięto checkbox Walka: rzucanie zdolności i przechodzenie tur traktujemy jako walkę. Automatycznie +1 po udanym aktywnym rzucie Równowagi/Mocy Tajemnych, niezależnie od testu trafienia celu, nie po porażce. +1 na końcu tury przy aktywnej formie zwierzęcej. Samo wejście w formę nie daje GP.
- Pozostawiono przycisk „Minęło 10 minut bez walki — wyzeruj GP”. Nie ma automatycznego wygaszania po 100 kliknięciach tury ani zegara komputerowego. Nie nalicza z samych renderów, przeliczeń ani wczytania. Dawne `inCombat`/`quietTurns` nie wpływają na naliczanie ani zapis.
- Zmiana ścieżki wyłącza panel i zeruje GP. Ręczna edycja bieżącej wartości dozwolona. **Wyładowanie** od wyboru na 15 zużywa po sukcesie wszystkie bieżące GP, pokazuje aktualne `N d4 − N` obrażeń (0–3N) i ten sam wynik leczenia. Przy porażce standardowo pobiera połowę GP w dół; przy 0 GP zablokowane. Typ Inne, czas 0,5 tury, nie zużywa ani nie wymaga wspólnego slotu niedarmowych zdolności. Zadaje obrażenia/leczy zewnętrzne cele, więc sam wynik kości i cele rozlicza gracz; nie leczy automatycznie Druida. Pozostałe wydawanie GP i wzmocnienia następnego ataku/zaklęcia nadal ręczne; Ulotna materia wymaga zdarzenia zadania obrażeń.

## Testy

Przeszły: `transformations.test.cjs`, `transformations-ui.test.cjs` (zapis, powrót, zielone oznaczenia, 390 px), `astromancy.test.cjs`, `casting-outcomes.test.cjs`, `casting-turns.test.cjs`, `weapon-effects.test.cjs`, `ability-effects.test.cjs`, `book-access-refunds.test.cjs`, `resources.test.cjs --deps C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools`. Nie jest to pełna regresja całego projektu. Nie budowano paczki publikacyjnej.
