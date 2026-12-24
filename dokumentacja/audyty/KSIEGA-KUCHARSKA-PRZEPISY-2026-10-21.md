# Audyt — Księga Kucharska: automatyzacja efektów przepisów (2026-10-21)

## Najnowsza decyzja użytkownika — zastępuje przenoszenie ładunków
- Koniec walki **zeruje ładunki Tortu**, ale nie usuwa efektu posiłku. Początek następnej walki przyznaje **pełne 3 ładunki**. Efekt posiłku pozostaje do odpoczynku / zastąpienia innym posiłkiem, zgodnie z zasadą jednego aktywnego posiłku.
- Wejście w Zdolności nadal nie odnawia Energii i nie zużywa aktywacji; kolejne wejście podczas tej samej walki nie odnawia puli. Właściwa regeneracja nadal następuje przed Tortem.
- `cooking`: 93 sprawdzenia PASS; `cooking-ui` PASS. Wytwarzanie przepisów jest już zaimplementowane — patrz `KUCHNIA-WYTWARZANIE-2026-10-21.md`; starsze zdania o ręcznym wytwarzaniu poniżej są nieaktualne.

## Aktualizacja — interpretacja Tortu ustalona przez użytkownika
- Nowsze doprecyzowanie: pula 3 aktywacji posiłku przechodzi między walkami. Koniec walki i nowa walka nie kasują ani nie odnawiają ładunków. Panel pokazuje rzeczywisty pozostały licznik także poza walką. Zastępuje wcześniejsze zdanie o odnawianiu limitu na każdą walkę poniżej.
- Ręczny przycisk rozpoczęcia walki usunięty. Wejście w Zdolności oznacza walkę dla posiłków, bez przyznawania zasobów/Osłony i bez zużycia aktywacji. Bazowa regeneracja przy Następnej turze poprzedza tort.
- Pyszny Czekoladowy Tort: 3 aktywacje na walkę, nie ograniczenie do tur numer 1–3. Pełny zasób i wstrzymana regeneracja nie zużywają aktywacji; +1 Energii/Gniewu zużywa jedną. Nowa walka odnawia limit; ponowne zjedzenie w tej samej walce go nie odnawia. To zastępuje starszy opis Tortu poniżej.
- Licznik `cooking.cakeCharges` jest opcjonalny i walidowany, widoczny w panelu posiłku. Starsze zapisy bez licznika zachowują ostrożne przybliżenie zużycia według poprzedniego numeru tury (`max(0, 3-round)`); nowa walka daje pełne 3 aktywacje. Nie da się odtworzyć historycznych niedoborów zasobu ze starego zapisu.
- Weryfikacja: cooking (80 sprawdzeń), cooking-ui, time-passage, time-upkeep — 4/4 PASS. HANDOFF i PDF bez zmian.

## Zakres
- Efekty spożycia przepisów (str. 431–436) liczone automatycznie; wytwarzanie posiłków pozostaje ręczne.
- Przycisk „Użyj” przy pozycji katalogu Kucharskiej `consumable` w Ekwipunku: pobiera 1 sztukę (dodatek pobiera też 1 sztukę dobranej potrawy), zapisuje aktywny posiłek na bohaterze (`h.cooking`, walidowane), wyświetla efekt w panelu „Efekty posiłku” (przy Upływie czasu / zakładce Zdolności).
- Zwinięty opis pozycji w ekwipunku pokazuje wyłącznie efekt (i rozpisany sposób użycia, jeśli jest); składniki, czas przygotowania i zasady ogólne dostępne po rozwinięciu. Pełny tekst pozostaje w rekordzie.
- Rozpoznanie przepisu: pole `cookingRecipe` na rekordzie (nadawane przy zakupie z katalogu, zachowane przy edycji/zapisie); heurystyka po nazwie/źródle tylko dla starszych zapisów, notatki ręczne nie uruchamiają efektów.

## Mechanika
- Nowy posiłek zastępuje poprzedni (jedno danie + opcjonalnie jeden dodatek; max 2 aktywne efekty).
- Stałe efekt dnia: Żeberka (+1 STR/STA), Potrawka (+1 SPT/PER/AGY), Ciasto z Owocami (+1 CHA/INT), Sałatka (+1 maks. Życia), Zupa Rybna ALA Mogu (+2 wybrane Cechy, −1 CHA), Zupa Grzybowa (+5 Aura), Wykwintny Ser (+1% XD za rok, maks. +12). Cechy widoczne w „Cechy ogółem”; trwają do odpoczynku (start nowego dnia).
- Batonik: 3 aktywacje, automatycznie +1 Kondycji przy spadku do 0.
- Pierożki po Pandareńsku: +3/−3 do szansy aktywnych zdolności, ataków i umiejętności zależnie od wyniku testu Wytrzymałości.
- Obrażenia żywiołowe (Filet, Kanapka, Macka, Napar, Ciastka, Polewka, Napitek): +1 do pierwszych obrażeń danego typu w turze; zużycie dopiero po potwierdzeniu zadania obrażeń (dialog po rzucie lub przycisk w panelu).
- Dodatki zużywają się przy pierwszym trafieniu zdolnością odpowiedniego typu: Ragna-sos (Okrzyk: 1 prawdziwego obrażenia wrogom w 2 j., potem 2 tury bez Okrzyków), Magiczny Lukier (Translokacja: Ochrona (5) na 2 tury), Owocowy Aromat (Transformacja/Przemiana: 92–95 = sukces, ignoruje Tabelę Pecha; wynik podawany ręcznie).
- Makaron Taunka: +1 do Bloku tarczą w zrzucie poza Blok tarczą; Pyszny Czekoladowy Tort: +1 Energii/Gniewu w turach 1–3 walki; Osłona wyrównywana do 2 na start walki (nie sumuje się); przycisk „Rozpocznij walkę” w panelu.
- Fala-Fel: porcja daje jednorazowy Stożek Promieni Spaczenia (lista Zdolności); po krytycznym rzucie (pytanie po rzucie) następny Stożek liczony jako akcja Inne i przebijające — bez przyznawania dodatkowego rzutu; wygasa po minucie poza walką.
- Błyskawica: blokada Okrzyków w `WarcraftCooking.restriction`; blokada nie przerywa rzucania, tylko zgłasza.

## Pliki
- `assets/kuchnia.js` (nowy moduł `WarcraftCooking`), `index.html` (defer przed app.js).
- Integracje: `assets/app.js` (walidacja zapisu, Cechy/kurs XP/panel/Blok/Użyj), `assets/bagaz.js` (brief zwiniętego opisu, `cookingRecipe`), `assets/handel.js` (nadanie przepisu przy zakupie), `assets/efekty-zdolnosci.js`, `assets/rzucanie-zdolnosci.js` (restriction/Inne/onCast/budżet tury), `assets/uplyw-czasu.js` (start walki, tury, outside, reportBasic), `assets/zdarzenia-walki.js`, `assets/zdolnosci-pochodzenia.js` (źródło Stożka), `assets/limity-dzienne.js` (rest kończy efekty dzienne).

## Decyzje
- Nie losujemy rzutów k100/testów — dialog ręczny z wynikiem.
- Podrównanie z Osłoną: „rozpocznij walkę z co najmniej 2 Osłony” → `max(obecna, 2)`.
- Ponad 11 lat dojrzewania sera nie zwiększa premii.
- Efekty dzienne nie wygasają od upływu 24 h bez odpoczynku; wygasają przy „zacznij nowy dzień”. Stan jest per bohater i walidowany przy imporcie.

## Testy
- `narzedzia-pages/cooking.test.cjs` (72 sprawdzenia) i `narzedzia-pages/cooking-ui.test.cjs` — PASS.
- Regresja 16/16 (cooking, cooking-ui, class-books*, time-passage, time-upkeep, daily-time, daily-exception, resource-exception, inventory-weight, forge-equipment, forge-casting-history, dwarf-paladin-passives, consumables, book-crafting-shop, starting-equipment, struktura): PASS.

## Poza zakresem
- Automatyczne preparowanie przepisów (typy Gotowanie/Pieczenie/XYZ, dostęp do pieca) — rozliczane ręcznie.
- Pozostałe pozycje katalogu `consumable` (mikstury, zwoje, trucizny) — automatyzacja wymaga osobnego ustalenia zakresu.
