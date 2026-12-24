# Błogosławiony posiłek — Błogosławieństwo Uczty

Źródło: Warcraft RPG 10.1.0, str. 116; zasada niekumulowania Osłon, str. 251. Wdrożenie według polecenia użytkownika: własny aktywny efekt do końca dnia, popup w czwartej turze każdej walki, podany wynik odnawia zasoby.

- Udana aktywacja istniejącej zdolności „Błogosławiony posiłek” pobiera istniejący koszt 1 Przygotowania i zapisuje opcjonalne, walidowane `feastBlessing={active,level,pending}`. Nie zmieniono historycznego ID `origin-188790ad`.
- W Zdolnościach widnieje osobny aktywny efekt „Błogosławiona uczta — do końca dnia”. Nie zajmuje slotu zwykłego posiłku ani dodatku i nie jest zastępowany Tortem.
- Faktyczna czwarta tura liczona wspólnym numerem rundy posiłków (`cooking.round`), nie numerem tury przesuwanym przez czas poza walką. Marker `combat:feast-blessing` zapobiega wielokrotnemu wyzwoleniu w jednej walce. Koniec walki usuwa marker i nierozliczony popup, ale zachowuje dzienne błogosławieństwo.
- Popup po „Następnej turze” / przycisku szybkiej tury prosi o **łączny wynik 1d4 + 1/5 poziomu kapłana z aktywacji**. Nie losujemy kości. Formularz przyjmuje nieujemną liczbę całkowitą; nie wymusza zakresu kości ze względu na możliwe korekty MG.
- Życie i Kondycja rosną o podaną wartość do aktualnego maksimum. Nie obcinamy już istniejącej wartości ponad maksimum. Osłona nie ma własnego parametru maksimum: zgodnie z PDF nie sumuje się z poprzednią, pozostaje wyższa z wartości obecnej i podanej. Przy zastąpieniu słabszej czasowej Osłony modułu ClassBooks usuwamy jej dawne znaczniki, by jej timer nie odjął nowej Osłony z Uczty.
- „Później” i Escape niczego nie przywracają, pozostawiają nierozliczony efekt i przycisk ponownego otwarcia. Pending jest zapisany przed popupem, przechodzi reload/import; zatwierdzony wynik nie może być użyty ponownie. Po zmianie bohatera lub zakończeniu błogosławieństwa otwarte okno nie zmienia zasobów.
- Popup jest kolejkowany po istniejących dialogach końca/początku tury (Sadzonki, Pieśń Nadziei itd.), nie otwierany równolegle z nimi. Upływ czasu poza walką nie uruchamia premii.
- Efekt kończy jawny „Odpoczynek — nowy dzień”. Samo zgłoszenie 24 godzin nie resetuje dnia. Kończenie błogosławieństwa nie usuwa niewykorzystanej Osłony, której opis nie określa jako wygasającej z końcem dnia.
- **Potrojenie naturalnej regeneracji nadal ręczne** — obecna prośba dotyczyła efektu i rozliczania czwartej tury. Karta wyraźnie o tym informuje. Nie dodano automatyki zasobów sojuszników ani efektów Świętej Uczty/Faworyta Faworków.

Moduł: `assets/blogoslawiona-uczta.js`; integracje: `app.js`, `rzucanie-zdolnosci.js`, `uplyw-czasu.js`, `limity-dzienne.js`, `index.html`.

Test `feast-blessing`: aktywacja i koszt, trzecia/czwarta tura, dwie walki jednego dnia, limity Życia/Kondycji, niekumulowanie Osłon, walidacja, brak podwójnego zastosowania, reload, 24 h versus nowy dzień oraz rzeczywisty popup/Później/ponowne otwarcie.
