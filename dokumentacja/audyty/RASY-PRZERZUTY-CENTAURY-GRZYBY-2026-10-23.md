# Rasy — Przeznaczenie, przerzuty, Centaury i codzienne grzyby

Wdrożenie według odpowiedzi użytkownika 1–7. Zasady 10.1.0: Wola Nieumarłego str. 33/46, Grummle i Furbolgi str. 44, Centaury str. 47, Zarodnikowce str. 50 i Zgrzybiały Osobnik str. 450. Nowy klasyczny moduł `assets/rasy-dalsze.js`, za `rasy-zgloszenia.js`, przed `app.js`.

## Rozstrzygnięcia zachowane jako ręczne

- Zasadzka Sauroków pozostaje Bierną: bez checkboxa i bez automatycznego doliczania bonusu.
- Heroiczna Saga: nie dodano początku sesji, automatycznego odtwarzania zniszczonego Przeznaczenia ani resetu PD przez odpoczynek. Rozliczenie sesji przy stole; wcześniejszy ręczny checkbox PD bez zmian.
- Koncentracja u Nieumarłych/Ymirjar: przypomnienie bezpośrednio przy szansie o uznaniu nieudanego przerzutu za Przeznaczenie za 1 stopień sukcesu. Brak automatycznego rozstrzygania rzutu.

## Wola Nieumarłego

- Zmniejszenie bieżącego Przeznaczenia w zasobach oraz koszt Przeznaczenia zapłacony w silniku zdolności tworzą oczekujące leczenie.
- Wzór za 1 punkt: `(1 + floor(poziom / 5))d4`. Popup pokazuje bieżący wzór oraz liczbę faktycznie oczekujących kości (zachowanych z chwili wydania punktów), wymaga rzeczywistego wyniku; nie losuje. Wydanie kilku punktów sumuje kości.
- Leczenie ograniczone do maksimum; zgodność z istniejącym alternatywnym zasobem życia Konstelara. Zmiana maksimum Przeznaczenia ani zwiększenie bieżących punktów nie uruchamiają leczenia. Puste pole podczas edycji nie jest wydaniem punktów.
- „Odłóż” nie usuwa oczekującego leczenia; przy Biernej jest przycisk wznowienia. Reload ponawia formularz bez ponownego wydania Przeznaczenia. Zatwierdzenie usuwa rozliczone kości, nie można drugi raz odebrać tego samego leczenia.
- Ręczne zmniejszenie bieżących punktów interpretowane jest jako ich użycie. Jeżeli gracz koryguje wcześniejszą pomyłkę albo oznacza zniszczenie punktu zamiast jego użycia, nie powinien odbierać leczenia z takiej korekty.

## Przerzuty przy Biernych

- **Stepowy Łupieżca:** 1/dzień, Przeszukiwanie, bez Przeznaczenia.
- **Lud Lasów:** 3/dzień, Przetrwanie na terenach leśnych, nie dżungla tropikalna. Warunek środowiska potwierdza użytkownik przy stole.
- **Obładowani Handlarze:** wspólne 2/dzień na Targowanie/Atletykę, bez Przeznaczenia.
- **Farcik:** liczba noszonych Farcików 0–3 (domyślnie 1), przycisk użycia 1 Przeznaczenia i efektu wyboru z 3 rzutów, limit dzienny według liczby noszonych Farcików. Utrata Farcika nie zwraca wydanych użyć. Masa 0,05 j. za Farcik pozostaje do wpisania w plecaku, bez automatycznego dublowania przedmiotów.
- Oddzielny przycisk dziennego poszukiwania Farcika: wpisz rzeczywisty d100; 1–10 zwiększa licznik do maks. 3. Brak automatycznego losowania.
- Dzienny limit resetuje wyłącznie Odpoczynek / nowy dzień, nie Koniec walki ani upływ 24h bez zadeklarowania nowego dnia. Przerzuty wykonuje gracz; przyciski pilnują wykorzystania, nie modyfikują historii rzutu. Bezlimitowe efekty rzucania dwoma kośćmi pozostają opisami.

## Centaury

- Pierwsza próba Heroicznego rzutu przy wolnym limicie godzinnym nie pobiera Przygotowania. Zwolnienie jest uwzględnione przed sprawdzeniem dostępności zasobów i w opisie kosztu. Próba zakończona porażką również rozpoczyna odnowienie.
- Godzina = 600 tur wspólnego zegara; koniec walki nie odnawia limitu. Upływ czasu go odlicza. Inne ograniczenia Heroicznego rzutu (w tym raz na turę) zachowane.
- Istniejące przyciski zgłoszenia Szarży/Biegu dają po poprawnym rozliczeniu ruchu **jedno** darmowe użycie Ataku kopytami. Nieudany/odrzucony raport nie daje uprawnienia. Kolejne ruchy nie kumulują zapasu.
- Dostępny kredyt zmienia czas kopyt z 0,5 tury na darmowe (również gdy ruch zużył całą turę). Każda rzeczywiście wykonana próba kopyt, udana lub nie, zużywa kredyt. Odrzucony plan/anulowanie nie zużywa. Bez kredytu wraca zwykły koszt. Zapas zachowany aż do wykorzystania, także po zmianie tury, zapisie i końcu walki, zgodnie z odpowiedzią użytkownika.

## Codzienne grzyby Zarodnikowców

- Odpoczynek / nowy dzień tworzy formularz rzeczywistych osobnych wyników 1d4; istniejący poziom otrzymania i Awanse Zgrzybiałego Osobnika dają 1/2/3 kości. Dla rasy Awanse liczone nie wcześniej niż od poziomu 8, więc dodatkowe kości od 11 i 13 przy bazowej historii 8.
- Formularz można odłożyć i wznowić przy Biernej albo po reloadzie. Zapisane wyniki tworzą osobne przyciski „Zbierz do plecaka”. Zbieranie nie pobiera Przygotowania i jest jednorazowe dla każdego grzyba. Pełny plecak blokuje zebranie, nie zabiera grzyba.
- Nazwy i pełne efekty pobierane z list podręcznika; bazowa lista str. 449. Trzeci grzyb może użyć odpowiedniej listy Dobrych/Niedobrych Grzybów, jeśli silnik wykazuje posiadanie tej zdolności. Nie przyznajemy jej samodzielnie i nie ignorujemy warunków nabycia.
- Dodany grzyb jest przedmiotem używalnym z opisem, ilością 1 i nieokreśloną w podręczniku masą ustawioną na 0 (można poprawić ręcznie). Rzucanie, jedzenie, testy i efekty przy stole; nie rozszerzano tu silnika używania grzybów.
- Nowy dzień zastępuje niezebrane wyniki nowymi. Zebrane grzyby pozostają w plecaku z informacją „świeży do końca dnia”; nie usuwamy ich automatycznie ani nie udajemy automatycznej kontroli świeżości przedmiotów.

## Zapis i weryfikacja

Opcjonalne walidowane `racialFollowup`: oczekujące kości, dzienne użycia, liczba Farcików, godzinny termin rzutu, pojedynczy kredyt kopyt i dzienne wyniki grzybów/stan zebrania. Klucz localStorage, identyfikatory zdolności i format istniejących przedmiotów bez zmian. Bez aktualizacji HANDOFF, treści PDF, budowania i publikacji.

**10/10 wybranych testów PASS:** `race-followup race-reports-ui races-chapter time-passage time-upkeep daily-time action-types startup struktura profession-tabs`. Nowy test: 28 sprawdzeń mechanicznych i UI (przerzuty Grummli/limit/reload, dostępność Furbolga, rzeczywiste leczenie/odłożenie/reload, nowy dzień/grzyby/jednorazowe zebranie). TEMP/TMP na D: w `.tmp/testy`.
