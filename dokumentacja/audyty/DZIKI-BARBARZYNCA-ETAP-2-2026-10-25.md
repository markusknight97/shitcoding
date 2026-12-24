# Dziki Barbarzyńca — etap 2, 25.10.2026

Kontynuacja na polecenie użytkownika, w ramach istniejących mechanik/UI; nowe mechaniki poza obecnym modelem wymagają uzgodnienia. Pierwszy etap i Bestiariusz/Ryk pozostają ważne. Ten etap nie jest wdrożeniem Żołnierza Upadłych.

## Źródła

- Zasady 10.1.0, **str. 66**, przeczytane także bezpośrednio z PDF (wydzielona kopia dwóch stron do `.tmp/testy/wojownik-strony-66-67.pdf`, oryginał niezmieniony).
- Poprzednie audyty `DZIKI-BARBARZYNCA-2026-10-25.md` i `BESTIARIUSZ-ZWIERZECY-RYK-2026-10-25.md`.
- Istniejące moduły transformacji, rzucania, model początku/końca walki, dodatkowe zasoby/Gniew, raporty w Zgłoś, Cechy/przedmioty i edytor Towarzyszy.

## Wdrożone efekty

### Zwierzęca Adaptacja

- Przy wejściu w rzeczywistą formę zwierzęcą, przy Życiu **ściśle poniżej połowy**, UI pozwala wybrać darmowy wariant za 1 Kondycji. „Nie” zachowuje zwykły koszt i czas.
- Wybrany wariant przekazywany jako nietrwała kopia zdolności `wildAdaptation`; wspólny resolver kosztów pobiera Kondycję, a opis efektywny ustawia czas darmowy. Nie modyfikuje katalogowego oryginału.
- Sukces daje +2 Gniewu do maksimum; porażka nie zmienia formy i nie daje Gniewu, płatność porażki według wspólnej reguły. Powrót nie jest Adaptacją.

### Mordercze Wycie

- Zasięgi rozpoznanych Okrzyków +1 w istniejącym efektywnym opisie.
- Po udanym rzuceniu pytanie o co najmniej pięć istot w zasięgu. Potwierdzenie daje +1 Gniewu do maksimum. Bez rejestru istot i bez premii po nieudanym rzuceniu.

### Bestialska Siła

- Początek walki korzysta ze wspólnego modelu już używanego przez Kuchnię/akcje. Zapisuje oczekujący test Sztuki Przetrwania, nie losuje wyniku.
- UI prosi o rzeczywiste stopnie sukcesu; 0 oznacza porażkę. Odłożenie zachowuje oczekiwanie i daje przycisk przy zdolności biernej. Reload zachowuje już rozliczony wynik i nie powtarza testu.
- Czas liczony od **początku walki**, nie od opóźnionego wpisania wyniku. `time:wild:strength` = liczba stopni, a `wild:strength-roll` nie pozwala ponownie nakładać efektu w tej samej walce.
- Ataki podstawowe otrzymują `floor(bieżącej STA/20)` obrażeń wyłącznie poza formą zwierzęcą. Transformacja wyłącza premię, ale nie zatrzymuje timera.
- Koniec walki kończy również premię z ponad 10 turami pozostałego czasu; nie przenosi jej jako ogólnego długiego efektu.

### Instynkt Stadny

- Przycisk przy Biernej: „Towarzysz zadał obrażenia (nie w czasie): +1 Gniewu”. Wymaga formy zwierzęcej i posiadanego Zwierzęcego Towarzysza.
- Potwierdzenie rzeczywistego zdarzenia daje +1 Gniewu do maksimum. Nie dodano niepodanego limitu raz na turę ani rejestru trafień.

### Flankowanie

- Checkbox w istniejącym **Zgłoś** oznacza, że bohater i Towarzysz sąsiadują z aktualnym wspólnym celem. Warunek celu pozostaje świadomym zgłoszeniem gracza, bez rejestru przeciwników.
- Poza formą zwierzęcą +1 obrażeń własnych profili ataków/pól obrażeń zdolności i ataku/strzału właściwego Towarzysza. Jego pozostałe zdolności i szczególne warunki nadal według statblocku.
- Zmiana checkboxa natychmiast odświeża także karty Towarzyszy (rozszerzony klucz lokalnego renderowania). Formularz importu/reload zachowuje stan; koniec walki go usuwa.
- Ręczne nadpisania obrażeń Towarzysza nadal są końcową wartością, nie zwiększa się ich ponownie automatycznie.

### Bratnia Dusza

- Typ z faktycznego Zwierzęcego Towarzysza `pet-*`, nie ze statblocku bestii z Ryku. Brak towarzysza wyłącza premię. Przy sprzecznych typach ręcznie dodanych kopii karta nie wybiera typu za gracza i pokazuje ostrzeżenie.
- Ofensywny: ruchy +1/+1/+1, krytyk +3%.
- Defensywny: +4 STA z przeliczeniem zależnych statystyk, +1 Pancerza, +5 Uniku/Parady/Odwagi, +5 Bloku tylko gdy istnieje zdolność Bloku; +5 do liczbowych szans rzucanych reakcji. Szczególne testy reakcji nieobjęte zwykłymi licznikami nadal rozlicza się według opisu, bez globalnego podnoszenia umiejętności używanych także jako akcje.
- Przebiegły: +2 obrażeń Heroicznego Rzutu, +2 zasięgu rzutu i +2 Przygotowania. Wspólny cel ze strzałem Towarzysza/Spętanie/odporność i dodatkowe 1d6+2 pozostają jawnym przypomnieniem przy zdolności, bez automatycznego śledzenia wroga.

### Pozostałe

- Prymitywne Uzbrojenie ostrzega w Aktywnych efektach o noszonym pancerzu lekkim/płytowym, analogicznie do Pogromcy. Nie usuwa automatycznie wyposażenia.
- Źródłowe perki ścieżki poza Rykiem są Bierne; przyciski pomocnicze mają własne konkretne działania zamiast niedookreślonego rzucania całego opisu perku.
- Nowe stany w istniejących `castingTurns.uses` (`wild:*`, `time:wild:strength`), bez nowego formatu zapisu i bez trwałego dopisywania premii do ręcznych Cech.

## Następna ścieżka: nowa mechanika do uzgodnienia

**Żołnierz Upadłych, str. 67 — Odrzucenie śmiertelności.** PDF zawiera link słowa „tabeli”; odczytano jego cel z adnotacji PDF: **str. 521, Tabela zmian pośmiertnych**. Nie pytać użytkownika, gdzie znajduje się tabela. Jej tekst jest też w `BOOK.pages`.

Obecny kod nie ma wspólnej warstwy statusu Nieumarłego z wybiórczym wyłączaniem pojedynczej zdolności pierwotnej rasy i wszystkich jej efektów w modułach rasowych. Sama zmiana `h.race='Nieumarli'` odebrałaby zbyt wiele, a same korekty liczb nie wyłączyłyby aktywacji i wyzwalaczy. To nowa mechanika wykraczająca poza dotychczasowy model. Użytkownik ma zdecydować: wdrożyć tę warstwę według tabeli 521, czy zostawić przemianę do ręcznego rozliczenia i kontynuować inne efekty.

Tabela obejmuje także zakaz przemiany Worgenów i Eterycznych, wybór utraconego Daru Furbolga oraz szczególną utratę PU/awansu dla Ogrów i Przeklętych Arakkoa. Nie zgadywano rozliczeń ani nie wdrażano częściowej przemiany. **Żołnierz Upadłych pozostaje rozpoznany, bez nowych zmian implementacji w tej sesji.**

## Weryfikacja i narzędzia

Końcowy wspólny przebieg **14/14 PASS**:

```powershell
node narzedzia-pages/regresja.cjs wild-barbarian-finish wild-barbarian bestiary-roar warrior-further warrior-books companions-review companions-tasks-events warrior-paths-review ability-state-review cooking time-passage action-types startup struktura
```

- `wild-barbarian-finish`: **39 sprawdzeń rdzenia**, rzeczywisty prompt testu na początku walki, zapis/reload bez powtórki, checkbox Flankowania z odświeżaniem karty Towarzysza, przycisk Instynktu i mobile 390 px.
- Historyczne hashe review zachowane; bez zmiany oczekiwanych wyników.
- Nie jest to pełna kolekcja ani pełny silnik cudzych celów, warunków i zdolności Bestiariusza.
- PDF-lib zainstalowano **wyłącznie na D:** w `.tmp/testy/pdf-tools`, cache npm i TEMP/TMP również na D:, do wydzielenia stron z dużego PDF dla czytnika. Bez zależności aplikacji i bez instalacji na C:.
- PDF oryginalny, HANDOFF, prawdziwy profil i klucz localStorage niezmienione. Bez builda/publikacji.
