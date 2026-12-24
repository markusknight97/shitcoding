# Tabela 521 i Żołnierz Upadłych — etap implementacji

**Dalszy etap zakończony:** bieżący zakres ścieżki i wyniki opisuje `ZOLNIERZ-UPADLYCH-ZAKONCZENIE-2026-10-25.md`. Poniższa lista braków jest historyczna.

## Zakres

Na wyraźne polecenie użytkownika dodano wspólną automatyczną warstwę przemian. Nie zmieniono pierwotnej rasy/podrasy, klucza localStorage, oryginalnego PDF ani HANDOFF.md. Nie publikowano wydania.

`assets/zmiany-posmiertne.js` obsługuje Odrzucenie śmiertelności, Godzinę Śmierci i Klątwę Satyra. Usuwa wskazaną zdolność z katalogu i blokuje stare próby rzucenia; wyłącza jej istniejące bonusy i wyzwalacze. Zachowuje inne zdolności i ręczne korekty. Dodaje konkretne bonusy przemiany (nie cały pakiet rasowy Nieumarłych). Furbolg wybiera utracony Dar. Ogry i Przeklęci Arakkoa otrzymują zapis jednorazowego rozliczenia 2 PU, długu na następny poziom albo kary −3 do Cech na poziomie maksymalnym. Worgeni/Eteryczni nie otrzymują automatycznej niedozwolonej przemiany; UI informuje o konieczności ustalenia wyjątku z MG.

## Żołnierz Upadłych — wykonane, ale NIE pełne zakończenie ścieżki

Nowy moduł `assets/zolnierz-upadlych.js`:

- granty Mocy Runicznej i Krwawego Paktu; zasób 6 MR, połowa na początku walki, +1 na koniec tury walki;
- dobrowolna zamiana kosztu Gniewu na Życie z dopłatą 1 oraz zniżka Kontroli Posoki;
- +4 SPT Kontroli Posoki; aktywne przywołania rezerwują maksymalne Życie zamiast Energii;
- zgłoszenie Krwawienia po krytyku, poprawne kostki i czas, ulepszenie tekstu Zwycięskiego Zrywu;
- Nieuchronna Śmierć: wpisany d4 Szaleństwa, odnowienie 4/1 tur, warunkowe +3% krytyka;
- podtrzymanie Bastionu z kosztem MR, d4 i limitem dziennym;
- Echo okrzyku: dopłata, zasięg, zapis powtórzenia; automatyczne ponowienie obsługiwanych efektów Ksiąg Wojownika;
- Granica Poczytalności: limit i obrażenia nadmiarowego przyrostu przez Osłonę;
- Krwotok: liczba efektów i rzeczywisty wynik leczenia;
- Mistrz Krwi: pula 3 PU oraz wybór dodatkowego talentu z opisem;
- katalog talentów Rycerza Śmierci po zakupie Sekretów zza Grobu, granty Zmarłego Czempiona.

## Pozostałe prace i ograniczenia do sprawdzenia przed przejściem dalej

- Nie ogłaszać pełnej automatyki Żołnierza ani talentów/księgi Śmierci. Nowo udostępnione talenty nie mają jeszcze wszystkich mechanicznych efektów (np. szkielety, Desakracja, Absolutna Ochrona).
- Awatar Potępienia na razie daje komunikat końca tury. Natychmiastowa ofensywa i przyrost Progu Obłędu pozostają ręczne, bez dedykowanego zdarzenia potwierdzającego zabójstwo.
- Łaknące Ostrze zmienia opis; nie ma pełnego licznika zabójstw/użyć Zwycięskiego Zrywu.
- Efekty na cudzych celach (Krwawienia, zasięg i powtórzenie okrzyku, Globulki) potwierdza gracz, nie powstał rejestr przeciwników.
- Sprawdzić wszystkie źródła redukcji maksymalnej Energii, nie tylko rezerwacje towarzyszy: np. Zgrzybiały Osobnik, Prawdziwe Wskrzeszenie. Moce śmierci wymagają ogólnej zamiany takich redukcji na Życie.
- Zmarły Czempion: granty są, lecz bonusy wyboru Mocy Krwi wymagają dalszej weryfikacji.
- Sprawdzić pełny przepływ UI rzutów i pierwszego kosztu MR przed rozpoczęciem walki. Obecny test dedykowany jest testem funkcji w przeglądarce, nie pełnym scenariuszem kliknięć.
- Następne ścieżki Wojownika nie zostały w tym etapie wdrożone.

## Testy faktycznie wykonane

- `posthumous`: 200 sprawdzeń + wybór Furbolga/reload/mobile.
- `fallen-soldier`: 32 sprawdzenia funkcji w przeglądarce.
- Przeszły także: `races-chapter`, `race-followup`, `loa-jinyu`, `human-naga`, `racial-refunds`, `warrior-paths-review`, `ability-state-review`, `warrior-books`, `wild-barbarian`, `wild-barbarian-finish`, `cooking`, `time-passage`, `action-types`, `startup`, `struktura`.
- Nie podmieniano historycznych hashy przeglądu. Wyniki nie dowodzą pełnego pokrycia wyżej wymienionych ograniczeń.
