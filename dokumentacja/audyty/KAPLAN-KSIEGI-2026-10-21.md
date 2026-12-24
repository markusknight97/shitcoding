# Kapłan — księgi, wdrożenia i pytania na następną sesję

Źródło: Warcraft RPG 10.1.0, tekst podręcznika str. 292–304 i katalog `priest-*`. Przejrzano opisy 65 wpisów katalogu: Światło 24, Dyscyplina 18, Cień 23. Nie jest to deklaracja ukończenia całej klasy. Wymagania, zwykłe koszty, sukces/porażka, wzory, Awans Większej Pokuty i przywołania miały już wspólne mechanizmy; nie dublowano ich. Nowy moduł: `assets/kaplan-mnich-ksiegi.js`.

## Faktycznie dodane

- Samodyscyplina: +10 Odwagi, ze źródłem. Losowe odzyskanie Energii po teście nadal wymaga wyniku.
- Podstawy korzystania z różdżek i kosturów: +5 Uniku/Parady, gdy aktywnie używany Kostur (nie sam przedmiot w plecaku).
- Cenzura: +5 szansy i +1 obrażeń ataków podstawowych, bez automatycznego Wyciszenia celu.
- Skarbnica Wiary: przy dokładnie pełnej Energii dodatkowe `2+1/5 poziomu` w jawnych polach Leczenie / Wartość leczenia / Uzdrowienie. Warunek przed opłaceniem rzutu. Nie leczy automatycznie Kapłana. Alternatywne leczenie Pokutą bez pola leczenia i wspólne pole Świętej Novy nie zostały objęte premią (do dokończenia).
- Uderzenie Wizji: Uderzenie Umysłu ma kostkę d8. Wybór efektu i test Koncentracji celu nadal na stole.
- Zanikanie: +1 Pancerza do początku następnej tury, timer/zapis/wygaśnięcie. Wejście w Ukrycie pozostaje ręczne, bez pozorowania obserwacji przeciwników.
- Oczyszczenie: koszt kolejnych prób w tej turze 1/2/4/8… Energii; reset w nowej turze. Próba nieudana również przesuwa serię, bo opis mówi o użyciu, a koszt porażki dalej rozlicza wspólny silnik. Przepełnienie zabezpieczone limitem technicznym licznika 20.
- Błogosławiona Gorliwość: następna próba aktywnej zdolności w bieżącej turze skraca zwykły numeryczny czas 0,5/1/1,5/2 tury o 0,5. Nie udaje skrócenia rytuału ani niejednoznacznego wariantu; zasięg liczbowy/wzór +3 tylko bez typu Uderzenie. Znacznik zużywany na próbę, również porażkę; samo ponowienie Gorliwości nie zużywa go przed odświeżeniem. Obsługa reakcji/transformacji i rytuałów pozostaje do przeglądu.
- Święte Słowo: Pocieszenie: blokada użycia powyżej 10 Szaleństwa, przed pobraniem kosztu.

## Pytania — zadać w kolejnej sesji

1. **Leczenie:** dodać wspólny wybór „siebie / sojusznika / atak” i rzeczywistego wyniku leczenia, analogiczny do Paladyna? Dotyczy Szybkiego Uzdrowienia, Uzdrowienia, Desperackiej Modlitwy, Halo, Boskiej Gwiazdy, Pokuty i Uzdrowienia Cieni. Nie zakładać leczenia siebie po każdym sukcesie.
2. **Losowe zasoby:** formularz wyniku d4 dla Pocieszenia (+ wybór dodatkowych wrogów/sojuszników), Samodyscypliny i Krzyża Płomieni (liczba rzeczywiście zranionych → właściwa kostka)? Modlitwy o Powrót do Zdrowia potrzebują potwierdzenia, że leczono najbardziej rannego sojusznika.
3. **Pontyfikat / Boski Hymn:** czy rozszerzyć zgłoszenie krytyka o krytyczne leczenie oraz zgłoszenie udanego leczenia? Wtedy premia +2 leczenia, skrócenie Porażenia oraz stosy Hymnu do 4. Przy Hymnie potwierdzić znaczenie „użycie”: również nieudana próba czy tylko faktyczne leczenie? Reset po minucie poza walką, nie po kliknięciu Koniec walki bez czasu.
4. **Nagana:** wybór przed rzutem „Pokuta / Porażenie”, odpowiednio 4/2 Energii; wzmocnienie tylko tego następnego zaklęcia? Czy przepada po nieudanej próbie? Nie pobierać arbitralnie droższego/tańszego kosztu.
5. **Cele Osłon i Kontrola:** czy dodać jawne zgłoszenie zniszczenia Tarczy/Bariery (ładunki Kontroli 0–5) i wydanie 5 na przerzut? Znak Pokutnika, Umocnienie, Odnowienie, Hart, Zapał, Nowina Uzdrowienia i Blask wymagają wskazania celu oraz jego tur; bez rejestru cudzych kart efekty pozostają na nich.
6. **Święta Nova:** opcja „obejmuję co najmniej 3 istoty” pozwalająca pierwszą próbę w turze wykonać darmowo? Suma obrażeń/leczenia i Skarbnica nie powinny zwiększać obrażeń przyrostem przeznaczonym tylko na leczenie.
7. **Cień:** wspólne kontrolki trwania Wejrzenia, Kontroli Cieni i Sieci Myśli oraz odwołania blokady regeneracji? Czy blokada dotyczy Kapłana nawet przy Wejrzeniu użytym na innej postaci (tak brzmi koszt)? Mroczne Wizje wymagają czasu rzucania i danych MG.
8. **Objęcia Wampiryzmu, Śmierć, Widmo:** formularz rzeczywistych obrażeń, przytomności celu, d4/Szaleństwa; pule Widma 0–7 i zablokowanego/unikniętego Pocisku? Sam sukces nie oznacza obrażeń. Śmierć ma ograniczenie raz dziennie **na cel**, nie globalnie.
9. **Kontrola tłumu:** Słowo Cienia: Pustka ma naliczać rabat dopiero po potwierdzonym nałożeniu efektu, nie samym sukcesie zaklęcia? Uderzenie Wizji — opcja bez obrażeń i wybór jednego z czterech efektów po porażce Koncentracji celu.
10. **Wskrzeszenia/rytuały:** osobny wybór zastosowania, wpis katalizatora, 3 rzeczywistych testów oraz czasu od śmierci? Prawdziwe Wskrzeszenie wymaga kumulowanego zmniejszenia maksimum Energii na następny dzień i stałego wydania Przeznaczenia przy przerzucie — nie używać zwykłego kosztu Energii jako zamiennika.

## Dokończyć bez zadawania zbędnych pytań

- Forma Cienia ma istniejący mechanizm transformacji; porównać wszystkie progi 3/6/9/12, koszt podtrzymania Pustki, ochronę i regenerację; nie stworzyć drugiej aktywnej formy.
- Dyspersja: redukcja obrażeń do 25%, zakazy akcji i trzy tury, bez mapy. Wspólne wyjątki Słowa Cienia: Ból od limitu zdolności, z zachowaniem budżetu czasu.
- Uzupełnić źródła/kolor i prezentację wszystkich premii w każdym widoku; przetestować Kostur, Cenzurę z bronią i nakładanie modyfikatorów innych klas.
- **Problem ekstrakcji:** Schizma znajduje się w tekście Zarzutu, a nie osobno w katalogu. Nie nadawać nowych ID ani nie rozdzielać wpisu bez planu kompatybilności starych zakupów; sprawdzić istniejące `schism()` w rzucaniu.
- Sytuacyjne: Skok Wiary, Ukojenie, Umocnienie sojusznika, Duchowe Przewodzenie, Zarzut, Cisza, Macki, Kradzież Myśli, Krzyk, Szaleństwo Cieni, Bomba — parametry i testy są w opisach, skutki na cudzych kartach. Świetlik, Studnia i Stwór używają istniejących przywołań, ich akcji nie wykonywać za gracza.

Testy wspólne: `cleric-monk-druid-books` oraz regresje wskazane w HANDOFF. Bez publikacji i bez deklaracji pełnej automatyki.
