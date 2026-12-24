# Berserker — automatyzacja ścieżki

Źródło: **Warcraft RPG 10.1.0.pdf, str. 60**, odczyt bezpośrednio z PDF. Użytkownik zaakceptował propozycje 1–4 dotyczące pięści, Krwi na rękach, Taranu i Niepohamowanego szału.

## Zakres

Moduł `assets/berserker.js` / `WarcraftBerserker`, klasyczny defer po `gladiator.js`, przed `app.js`. Integracje w obliczeniach, profilach broni, rzucaniu, turach, reakcjach i zgłoszeniach. Bez nowych paneli i rejestru przeciwników.

- **Poziom 1:** −10 do współczynnika doświadczenia; wcześniejsze +2 STR/+2 STA zachowane. Prawdziwy Berserker ze ścieżki jest niezależny od talentu o tej samej nazwie. Zgłoszona instancja obrażeń w aktywnym Stanie Berserkera daje niekumulowane +5 szansy i +1 obrażeń następnego ataku podstawowego. Dotyczy także własnych i całkowicie pochłoniętych instancji zgodnie z istniejącą obsługą Wojownika. Zużycie przy zaakceptowanej deklaracji ataku, nie po potwierdzeniu trafienia. Strzał nie zużywa premii.
- **Ramiona ponad bronie:** puste, dostępne dłonie mają wirtualne profile pięści `1d8 + STR/20`, traktowane jako bronie jednoręczne wręcz. Nie tworzą przedmiotów ani nie zastępują zapisanych dłoni. Tarcza zajmuje swoją dłoń, broń dwuręczna zajmuje obie. Brak innych aktywnych broni daje wszystkim Cechom `1 + floor(poziom/5)` przed obliczeniem pochodnych. Przy STR ≥40 zniesiono ogólny zakaz powtarzania typu akcji i domyślny limit jednego niedarmowego użycia; jawne limity konkretnych zdolności, odnowienia, koszty zasobów i pula czasu pozostają. Pięści nie są przedmiotem do Heroicznego rzutu.
- **Rzeź:** jedna aktywna broń otrzymuje kość d12 i STR/10 przy chwycie dwuręcznym albo d8 i STR/20 przy jednoręcznym. Zachowane dodatki przedmiotu. Zgodnie z zapisem bez ograniczenia rodzaju broni dotyczy także pojedynczej broni dystansowej. Generacja za upadek wroga pozostaje ręczna; nie dodano globalnego zgłoszenia śmierci/nieprzytomności.
- **Poziom 6:** próg ściśle poniżej połowy aktualnego maksimum Życia, bez aktywacji na dokładnej połowie. Wybrane Adrenalina, Emocje, Wola Przetrwania, Ujście Szału, Zaprzeczenie i Desperacja automatycznie zmieniają obrażenia ataków podstawowych, zasięgi ruchów, Pancerz, zasięg Okrzyków, Odporność na Magię i krytyk. Przy wyjściu z progu premie znikają. Nadal wybiera się dwa różne perki.
- **Krew na rękach:** istniejący Atak podstawowy pyta o trafienie wroga niezniweczone reakcją. Potwierdzenie daje zniżkę 1 Życia następnego Krwawego Szału, maks. 2. Porażka Krwawego Szału płaci pełny **obniżony** koszt. Wykonana próba zużywa kredyt, odrzucona przed opłaceniem go zachowuje. Zniżka trwa do następnego użycia, również przez reload i koniec walki. Nie ma nowego przycisku zgłoszenia trafienia.
- **Demoralizujące Jęki:** przy Demoralizującym Okrzyku przypomnienie dodatkowej kary −5 i dalszego −2 po otrzymaniu obrażeń przez cel. Cudze kary nie są naliczane na własnej karcie.
- **Bastion Gniewu:** aktywny Ostatni Bastion na końcu tury daje +1 Pancerza, maks. +2. Na początku tury bez Ostatniego Bastionu bonus jest usuwany. Nie nalicza się podczas renderowania ani na podstawie samego historycznego zakupu.
- **Niezniszczalny Taran:** przy Szarży pytanie o dopłatę 1 Kondycji; zaakceptowany wariant kosztuje łącznie 2 Kondycji i przypomina +1d6 obrażeń. Kości nie są losowane. Brak zasobów i wyjątek MG stosują istniejące zasady atomowego odrzucenia / pomijania całego brakującego kosztu. Aktywna tarcza zastępuje modyfikator ataku podstawowego przez STR/15, nie dodaje go drugi raz. Zachowuje kości broni, współpracuje z Rzezią i wirtualną pięścią, obejmuje też zwykły atak bez broni przy tarczy.
- **Niepohamowany szał:** aktywna, darmowa, pewna zdolność od poziomu 23; wejście wyłącznie poniżej połowy maksimum Życia. Trwa 2 tury, daje +10% krytyka i blokuje wszystkie reakcje, również darmowe. Przekroczenie progu Życia po aktywacji nie kończy przedwcześnie szału. Ponowna aktywacja podczas działania jest zablokowana. Godzinne odnowienie w zegarze gry (`combatEvents.cooldowns['berserker-rampage']`) nie odnawia się od końca walki lub reloadu.

## Generacja Gniewu

`WarcraftBerserker.gain(h,c,amount)` podwaja jawny przyrost przed ograniczeniem maksimum, tylko podczas Niepohamowanego szału. Poza nim zachowuje dotychczasową wielkość przyrostu. Nie przechwytuje przypisań do licznika ani nie interpretuje ręcznych korekt jako generacji.

Objęto rozpoznane przyrosty Wojownika (początek tury, Stan Berserkera, Krwawy Szał, Jucha, Uderzenie Grzmotu/Wir Ostrzy), wspólne przyrosty ksiąg oraz istniejące rasowe/żywnościowe źródła. Formularz Krwawego Szału wprost wymaga wyniku **przed podwojeniem**. Zwroty kosztów, np. Szerzenie Słowa, pozostają bez podwojenia; sprawdzono to osobnym testem.

Nie dorabiano nieobserwowalnych zdarzeń i brakujących wcześniej zgłoszeń, np. generacji za pokonanie wroga Rzezią. Ręcznie rozliczając takie źródło, gracz uwzględnia mnożnik szału przy stole. Zwykły bonus Gniewu za faktyczne obrażenia ataku podstawowego nie został rozszerzony poza dotychczasowy zakres Wojownika.

## Zapis i bezpieczeństwo

- Nowe krótkie stany w istniejącym walidowanym `castingTurns.uses`: `berserker:retaliation`, `berserker:blood`, `berserker:bastion`, `time:berserker:rampage`. Koniec walki kończy szał, Bastion i premię następnego ataku, zachowuje zniżkę Krwi na rękach i odnowienie godziny. Utrata perku usuwa jego oczekujące stany podczas synchronizacji.
- Brak trwałego dopisywania premii do Cech i przedmiotów; obliczenia nie zmieniają postaci. Ręczne nadpisania obrażeń i korekty Podsumowania zachowują pierwszeństwo. Nowe maksima zasobów nadal podlegają dotychczasowej zasadzie uzupełniania wyłącznie uprzednio pełnych zasobów.
- Bez zmian PDF, HANDOFF, historycznych ID i klucza localStorage. Bez instalacji zależności, budowania/publikacji Cloudflare i używania rzeczywistego profilu gracza.

## Testy

`berserker`: **60 sprawdzeń mechanik** oraz UI aktywacji, zakazu reakcji, pytania o trafienie, zniżki, formularza bazowego wyniku Gniewu, dopłaty Szarży, reloadu i mobile 390 px. Sprawdzono też brak rekurencji z Krasnoludem liczącym wyposażenie, próg STR 39/40, dokładną połowę Życia, odrzucenie bez kosztu, zachowanie zniżki przez koniec walki i niezależność ścieżki od talentu o tej samej nazwie.

Końcowy zestaw **20/20 PASS** (wybrany zestaw, nie cała kolekcja):

```powershell
node narzedzia-pages/regresja.cjs berserker gladiator knight warrior-inputs warrior-inputs-ui time-passage time-upkeep action-types turn-budget summary-edits races-chapter race-followup loa-jinyu paladin-events human-naga elf-racial cooking cleric-monk-druid-books startup struktura
```

Runner ustawia TEMP/TMP/TMPDIR w `.tmp/testy` na D:.
