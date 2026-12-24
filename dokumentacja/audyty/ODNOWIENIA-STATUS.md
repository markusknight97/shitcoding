# Odnowienia wieloturowe

## Wdrożenie

- `WarcraftCasting.cooldownInfo/cooldownMessage` obliczają odstęp, pozostałe tury, turę rzucenia i turę ponownej dostępności. Rzut w turze 7 z odnowieniem 4 jest dostępny od tury 11. Sam render i wczytanie nie przesuwają licznika.
- Po rzuceniu zdolności z wieloturowym odnowieniem jest alert do zatwierdzenia. W trakcie odnowienia przyciski są przygaszone, lecz klikalne dla komunikatu o pozostałych turach i potwierdzenia wyjątku: „Czy chcesz rzucić zdolność mimo Czasu Odnowienia? Ustal z MG czy jest to zgodne z zasadami.” Anulowanie niczego nie zmienia. Zgoda przekazuje jawne `options.allowCooldown=true` do modelu; pozostałe wymagania nadal obowiązują. Zaakceptowany, dozwolony rzut płaci raz i rozpoczyna nowe odnowienie. Model domyślnie nadal blokuje rzut bez zgody.
- „Następna tura” zmniejsza pozostały czas przez zmianę licznika tur. Stan zachowuje zapis/import. Wspólna niedarmowa akcja nadal obowiązuje niezależnie od odnowienia.
- Zachowano wyjątki porażki ze str. 11: dla wieloturowych limitów zwykle można ponowić od kolejnej tury; dzienne/walkowe porażki 5 tur; Ognista Pięść i Wir Krainy Cieni mają własne reguły.
- Parser uwzględnia „raz na N tur”, „tury”, „turę”, itp. oraz pomija zablokowane sekcje Awansów. Nadal nie jest pełnym interpreterem dowolnej składni i warunkowych opisów całego podręcznika.

## Modyfikatory

- Orzeźwienie: bazowo 4; Większe Orzeźwienie 3; Symbioza 5. Zmieniona liczba w opisie jest zielona i ma źródło. Pozostałych efektów tych talentów nie wdrażano tu w całości.
- Energia astralna Adepta: udany rzut Mocy Tajemnych skraca aktywne odnowienie Orzeźwienia o 1, maksymalnie raz na turę. Nie przyznaje redukcji „na zapas”.
- Pocisk Żywiołów: 10 minus liczba aktywnych, unikalnych Mistrzostw Żywiołów, w tym Rozwój na 15/20/25. Zielona liczba i zestaw źródeł.
- Uderzenie Sprawiedliwości Paladyna: Pięść Sprawiedliwości 4 zamiast 5.
- Ognista Pięść: zgłoszenie rzeczywistego trafienia podstawowego z zadanymi obrażeniami skraca odnowienie o 1. Krytyk ofensywny podczas trzech tur aktywnych Pięści Smoka skraca o dodatkową 1. Oddzielne przyciski zgłoszenia przy odnawiającej się Ognistej Pięści, API `reportCooldownEvent`. Nie zakładamy, że sam udany rzut potwierdza trafienie/zadanie obrażeń.
- `reduceCooldown` zapisuje redukcję osobno, bez zmieniania tury rzucenia; nowy rzut zeruje redukcje poprzedniego użycia.

## Naprawa katalogu Mnicha

Wygenerowany katalog pochłaniał nagłówki „Złamanie Limitu: …” do wcześniejszych opisów, przez co sześć zdolności nie miało osobnych wpisów. `odnowienia-katalog.js` (po dane-zdolnosci, przed indeksami) odtwarza je z `BOOK.pages.find` str. 307–308, 312, 315 oraz odcina pochłonięte fragmenty od poprzednich opisów w modelu wykonawczym. Nie zmienia pliku wygenerowanych danych ani historycznych ID innych zdolności.

Prędkość/Rzeźbiarz Mirażu: 4 tury. Pięści Smoka/Niebiańskie Mgły/Alkoholizm/Odległość: 10 tur. Koszty i wymagania z podręcznika; wzajemne wykluczenie zakupu Złamań Limitu. Działanie wszystkich wzmocnień tych zdolności poza odnowieniem i zgłaszaniem krytyka nie jest pełnym silnikiem efektów.

## Ograniczenia

Nie dodano pełnego silnika celów, trafień, krytyków, dziennych/godzinowych limitów ani automatycznego wykonywania efektów ekwipunku na podstawie tekstowych notatek. Warunkowe efekty np. przedmiotów Objęć Natury, poszczególnych Duchowych Zwierzęcych Form i płatne resetowanie odnowień nie są automatycznie wywnioskowywane z opisu. Nie twierdzić, że wszystkie czasy i efekty całego podręcznika są zweryfikowane.

## Testy

`cooldowns.test.cjs`: wskazane przykłady, 6 Złamań, dialogi, upływ tur, brak podwójnej płatności, zapis, sukces/porażka, talenty, Mistrzostwa/Rozwój, Energia astralna, zgłaszane trafienia/krytyki, wygasanie Pięści Smoka i 390 px.

Przeszły też `casting-turns`, `casting-outcomes`, `astromancy`, `transformations`, `shaman-mastery-growth`. Bez paczki publikacyjnej.
