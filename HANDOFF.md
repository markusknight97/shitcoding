# Handoff — Warcraft: Karta postaci

Stan: **2026-12-16 — stabilny; pełna regresja 169/169 (EXIT=0)**. Ukończono ścieżki Łowcy: **Szalony Naukowiec** (str. 84 + tabela Przełomowych Ulepszeń str. 537–539 w osobnej zakładce „Przełomowe”; nowy moduł `assets/przelomowe-ulepszenia.js`, testy `przelomowe-ulepszenia.test.cjs` 37 asercji i `szalony-naukowiec.test.cjs` 31), **Jazda Partyzancka** (str. 83, `jazda-partyzancka.test.cjs` 35), **Władca Bestii** (str. 82, `wladca-bestii.test.cjs` 41) oraz **Łowca Grubego Zwierza** (str. 81, `lowca-grubego-zwierza.test.cjs` 37). Szczegóły bieżącego etapu poniżej i w `dokumentacja/audyty/SCIEZKI-STATUS.md`; review zależności: `dokumentacja/audyty/zaleznosci-testow.md` (169 testów). Wcześniej ścieżka **Wybraniec Dzikich Ostępów** (Łowca, str. 80) w zakresie stałych reguł: dostęp do Ksiąg Równowagi i Odnowienia, dwie darmowe zdolności I kręgu, Gwiazda Przewodnia, Hołd Natury, Znaki na Niebie, Błogosławieństwo Bogini, Obrońca Natury, Walący się Nieboskłon, Skąpane w świetle gwiazd ostępy, Duch-Zwiadowca, Potęga Konstelacji oraz Księżycowe Ostrze/Strzały z darmowym rzuceniem Księżycowego Ognia. Nowy test `narzedzia-pages/wybraniec.test.cjs` (62 sprawdzenia mechaniki + 4 asercje UI). Wcześniej: ścieżka **Tarczownik** (Paladyn, str. 79) i Księga Tarczownika (str. 469–473), rangi 4/5 umiejętności podstawowych (`umiejetnosci-efekty.js`), naprawa lagu edycji pól liczbowych, narzędzie doboru testów `narzedzia-pages/testy-zaleznosci.cjs`; review zależności: `dokumentacja/audyty/zaleznosci-testow.md`. Ścieżki Obrońcy (str. 76), Rycerza Śmierci (str. 78), Tarczownika (str. 79) i Wybrańca (str. 80) kompletne w oznaczonym zakresie. Starsza historia: `dokumentacja/audyty/HANDOFF-ARCHIWUM-2026-10-20.md`; starsze sekcje handoffu (falowa naprawa regresji 2026-11-10/14, Łamacz Zaklęć, Rycerz Srebrnej Dłoni, Mech-pancerz, Zwojownik) — patrz zapisy w `dokumentacja/audyty/` i poniższe wzorce.

### Ukończone: Szalony Naukowiec i tabela Przełomowych Ulepszeń (Łowca, str. 84, 537–539) — 2026-12-16

**Status:** wdrożone stałe reguły; pełna regresja **169/169 (EXIT=0)**. Nowy moduł `assets/przelomowe-ulepszenia.js` (`WarcraftBreakthrough`), test `narzedzia-pages/przelomowe-ulepszenia.test.cjs` (**37 asercji** mechaniki + UI: pula, próg INT, opracowanie/losowanie, limity, PP, aplikacja/zdjęcie, statblock, Eksperymenty biologiczne, zapis i zakładka). Istniejący `szalony-naukowiec.test.cjs`: **31 asercji**. Zaktualizowany `character-progress.test.cjs`: 12 zakładek umiejętności, w tym `upgrades` ukryta poza ścieżką. `HANDOFF.md` zaktualizowany na wyraźną prośbę użytkownika.

**Działa automatycznie:**
- Ścieżka Łowcy „Szalony Naukowiec” (`assets/szalony-naukowiec.js`): wszystkie perki poziomu 1 (Księga Technologii i osobna pula 3 PU tylko na projekty, „Nieoczekiwane modyfikacje” z progiem INT ≥ 30 i limitami, „Wiedza o Świecie (1)”, +4 INT), Technologiczne Bronie (1 PP, 30 min i 10 srebra ręcznie; broń liczy obrażenia z INT), wybór Miotacza Spreju/Tasaka (str. 8), wybór na str. 14 (Eksperymenty biologiczne/Innowacyjne Wzmocnienia/Mechanika doskonała), „Wynalazca Doskonały” (+1 do obu limitów Ulepszeń) i Innowacyjne Wzmocnienia (+5 do ataków i strzałów podstawowych).
- Tabela 20 Przełomowych Ulepszeń: katalog `p84-u01`–`p84-u20` (rzuty 1–20, str. 537–539, koszty PP, czas, zdejmowalność, maks. 2 dla `u11`/`u12`, wybór typu dla `u12`).
- Opracowanie: wymaga INT ≥ 30 i perku „Nieoczekiwane modyfikacje”; koszt **4 PP** i **1 godzina** (czas i materiały ręcznie); limit znanych `⌊INT/20⌋ + ⌊poziom/2⌋ + 1 za Wynalazcę`. Przycisk losowania 1d20 wybiera losowo z dostępnych (ponowny rzut przy duplikacie jest równoważny), a wiersz z tabeli można też wybrać jawnie. Duplikat odrzucany.
- Aplikacja: wyłącznie na Zwierzęcego Towarzysza (`pet` w profilu); pobiera PP z tabeli (czas i materiały ręcznie); limit u Towarzysza `2 + ⌊poziom/5⌋ + 1 za Wynalazcę + 3, jeśli „Podatność Tkanek” jest zastosowana na tym Towarzyszu`. Miejsca: zwykłe Ulepszenie 1; „Mutagen: Przerost” 1 za każde użycie (maks. 2); „Operacja – Hybrydyzacja” 2 za pierwsze i łącznie 3 po drugim (maks. 2, typ musi być inny od typu okazu i wcześniejszego wyboru).
- Zdejmowanie: tylko Ulepszenia oznaczone jako zdejmowalne (`remove:true`); bez zwrotu PP. `u11`, `u12`, `u13`, `u14` i pozostałe stałe są trwałe. Po aktywacji bomby `u05` zdejmij ją przyciskiem „Zdejmij” ręcznie.
- Statblock automatycznie: `u01` Ostrza Zagłady (CHA→INT w bazowych obrażeniach), `u03` Dramatyczne Operacje (+10 ofensywy, −5 wybranych reakcji), `u08` Pełne Opancerzenie (+1 Pancerza, −4 Kondycji), `u10` Odrażające Macki (−4 maks. Życia), `u11` Przerost (Życie +1+⌊INT/10⌋, potem łącznie 2+⌊INT/5⌋, Pancerz −1, prędkości −1), `u12` Hybrydyzacja (defensywna +4 Życia; ofensywna +2 Życia/+1 Kondycji; przebiegła +1 Ruch/+1 Szarża/+3 Bieg), `u13` Zombestia (+3 Życia, Nieumarły), `u14` Podatność Tkanek (limit +3), `u17` Obślizgłe cielsko (+1 Odporności), `u20` Ogon (+1 reakcji, +5 Parady, −5 Uniku) oraz „Mechanika doskonała” przy co najmniej 4 zdejmowalnych Ulepszeniach (+1 Pancerza, +1 obrażeń, +3 maks. Życia).
- „Eksperymenty biologiczne”: wszystkie 5 Mutagenów (`u10`, `u11`, `u13`, `u14`, `u17`) są znane bez opracowania; przycisk w zakładce zwraca **+1 PU za każdy wcześniej opracowany Mutagen** (jednorazowo, `mutagenRefundClaimed`). Procedura na humanoidach pozostaje ręczna.

**Integracja i zapis:**
- Stan w `h.breakthrough`: `{version:1, learned:[...], applied:[{id, companionId, count, types?}], mutagenRefundClaimed:false}`. Walidacja w `app.js` przez `WarcraftBreakthrough.validate(raw.breakthrough)`; klucz localStorage i format pozostałych zapisów bez zmian. `WarcraftBreakthrough.canResearch`/`limit`/`companionLimit`/`costFor`/`learn`/`claimMutagenRefund`/`apply`/`remove`/`applyPetStats`/`applyPetSkills`/`render`/`init` są eksportowane.
- `assets/app.js`: walidacja `h.breakthrough`, `allowed.upgrades = WarcraftBreakthrough.active(h)`, zakładka `#owned-tab-upgrades` („Przełomowe”) i panel `#owned-upgrades` z licznikiem znanych, `WarcraftBreakthrough.init({hero,update,save,calculate})`, render w `updateAbilities`.
- `assets/szalony-naukowiec.js`: eksport `baseUpgradeLimit`, `upgradeLimit` (znane), `baseCompanionLimit`, `companionLimit` (z bonusem Podatności), `canResearch`; notki ścieżki wskazują nową zakładkę i automatyczną Mechanikę.
- `assets/towarzysze.js`: hooki `WarcraftBreakthrough.applyPetStats` i `applyPetSkills` w `profile`.
- `assets/karta.css`: style `.breakthrough-row`, `.breakthrough-target`, `.breakthrough-pool` i widoczność w druku.
- `index.html`: `przelomowe-ulepszenia.js` jako `defer` po `szalony-naukowiec.js`, przed `app.js`.
- Dokumentacja: `dokumentacja/audyty/SCIEZKI-STATUS.md` (sekcja Szalonego Naukowca), `dokumentacja/audyty/zaleznosci-testow.md` (169 testów).

**Świadomie ręczne (bez automatyzacji):** czas, materiały i dostępność akcji aktywnych; efekty aktywne/progowe (m.in. `u02`, `u04`, `u05`, `u06`, `u07`, `u09`, `u15`, `u16`, `u18`, `u19`), dodatkowe ataki/strzały z Hybrydyzacji, zasięg i typy ataków, leczenie od innych, procedura Eksperymentów biologicznych na humanoidach, Miotacz Spreju i Tasak oscylacyjny. Nie dodawać automatyki bez polecenia użytkownika.

**Pozostałe ukończone ścieżki Łowcy (str. 81–83, 2026-12-02/16):**
- **Łowca Grubego Zwierza** (str. 81): `assets/lowca-grubego-zwierza.js`, `lowca-grubego-zwierza.test.cjs` (37 asercji) — wybór 2 z 4 perków L1, premie cech/umiejętności, wybór L4, stałe premie L8, „Pewna Ręka” (`dailyUses['lowca:pewna-reka']`), „Pewne Oko” po potwierdzonym krytyku, „Zabójcza Precyzja” +1/20 PER; warunkowe „Przewaga liczebna”, „Trofea Myśliwskie”, „Jak na strzelnicy” i „Prosto w Czachę!” ręcznie.
- **Władca Bestii** (str. 82): `assets/wladca-bestii.js`, `wladca-bestii.test.cjs` (41 asercji) — wybór 1 z 4 perków L1, „Adept jeździectwa”, „Zwierzęce Zmysły”, „Dobrze wykarmiony” (+4 Życia wariantowi defensywnemu), „Dotyk Przyjaciela” („Wylizanie Ran”), „Szybcy i krytyczni” (+5% krytyka dla bohatera i Towarzysza w pierwszych 3 turach), „Wezwanie Władcy” (`dailyUses['wladca:wezwanie']`, 2/dzień); pozostałe warunkowe i przywołanie drugiego Towarzysza ręcznie.
- **Jazda Partyzancka** (str. 83): `assets/jazda-partyzancka.js`, `jazda-partyzancka.test.cjs` (35 asercji) — trzy perki L1, „Dosiadanie Przyjaciela” (Jeździectwo (2), Księga Manewrów I–II, ruchy Towarzyszy +1/+1/+2), „Kulbaka” (+2 Kondycji, +5 Uniku/Parady/Wytrzymałości), „Adept Broni Dwuręcznych” (notka o +1,5 zasięgu i +1/20 STR krytyka na wierzchowcu); pozostałe efekty jeździeckie ręcznie.

### Ukończone: ścieżka Wybraniec Dzikich Ostępów (Łowca, str. 80) — 2026-12-02

**Status:** wdrożone stałe reguły; pełna regresja **164/164**. Nowy test `narzedzia-pages/wybraniec.test.cjs` (62 sprawdzenia mechaniki + 4 asercje UI: panel, zapis, plakietka i przycisk darmowego rzucenia). Nowy moduł `assets/wybraniec.js` (`WarcraftWybraniec`), wpis `defer` po `tarczownik.js`, przed `app.js`.

**Działa automatycznie:**
- „Dar Niebios”: I krąg obu Ksiąg Druida jest dostępny od poziomu 1 (istniejące `pathRules`); wybrana księga otwiera jej II krąg. Wybór w `pathBonuses['Łowca|Wybraniec Dzikich Ostępów'].book` (pole `book`).
- Dwie darmowe zdolności I kręgu obu ksiąg (koszt > 0): wybór w `gifts[0..1]`, unikalny, walidowany w `WarcraftWybraniec.validate` (wywoływane z `WarcraftPaths.validatePath`). Przyznawane przez `WarcraftWybraniec.gifts(h)` → `WarcraftPaths.grants`; bez kosztu PU, wymagania nadal obowiązują.
- „Gwiazda Przewodnia”: +1 SPT za każdy osiągnięty próg 6/11/16/21 (przez `attributeBonuses`), współczynnik PD +6+⌊SPT/10⌋ (doliczany do bazowego 100+INT/5) i +1 PU za próg.
- „Hołd Natury”: +4 PU i III krąg wybranej księgi (`rights`); bez wybranej księgi brak III kręgu.
- „Znaki na Niebie”: +4 maks. Energii; +10 do linii `Szansa:` zdolności (poza zdolnościami „pewnymi”).
- „Błogosławieństwo Bogini”: +1 STA i +1 SPT za każdy aktywny element tkaniny (hełm/tułów/ramiona/nogi); pełny pancerz tkaninowy daje +⌊SPT/15⌋ do ataków i strzałów podstawowych oraz +1 Energii na turę regeneracji. Mieszany pancerz wyłącza oba efekty.
- „Obrońca Natury”: Zwierzęcy Towarzysz dostaje +4+⌊SPT/15⌋ maks. Życia i +1 Odporności (od poziomu 16: +2) przez `applyPet`; notka w Towarzystwie.
- „Walący się Nieboskłon”: grant „Spadające Gwiazdy” (`granty-sciezek.js`), opis z „efekt powtórny (2)”, +⌊PER/20⌋ obrażeń w linii `Obrażenia:` i notka o towarzyszu.
- „Skąpane w świetle gwiazd ostępy”: grant „Dar Dzikich Ostępów”, czas działania 2 → 3 tury i notka o strzałach/towarzyszu.
- „Duch-Zwiadowca”: zdolność ścieżki konfigurowana jako aktywna akcja przywołania (1 minuta, `castCost:'brak'`); opis dostaje `Czas działania: 10+1/2 SPT minut` i „raz na godzinę” → `turnLimit` z interwałem 600 tur; `summonSpec` daje jednego „Duchowego Zwiadowcę” (limit 1, statblock z rozdz. 5 podręcznika).
- „Potęga Konstelacji”: +3% szansy na krytyk; ładunki w `castingTurns.uses['wybraniec:konstelacje']`, maks. 1+⌊SPT/20⌋, czyszczone z końcem walki. Automatycznie +1 po potwierdzonym skutecznym ataku lub strzale podstawowym (`WarcraftPaths.basic` → `WarcraftWybraniec.basic`, `confirm`); panel daje +1 / „zużyj na krytyk zdolności” (+1d4 leczenia) / −1.
- „Księżycowe Ostrze”: licznik trzech skutecznych akcji typu atak (`wybraniec:ostrze`, reset po trzecim) daje darmowe rzucenie; „Księżycowe Strzały”: potwierdzony krytyk strzału podstawowego daje darmowe rzucenie. Ładunki w `wybraniec:ksiezyc`.
- Darmowe rzucenie Księżycowego Ognia: `freeMoon()` ustawia `Koszt: brak`, `Czas rzucania: darmowe`, `castCost:'brak'`, typ `darmowe` — poza kosztem Energii i pulą tur; ładunek zużywa `Wybraniec.onCast` przy sukcesie lub porażce. Na karcie zdolności plakietka „Darmowe rzucenie” + jeden przycisk `[data-wybraniec-moon]` (wynik rzutu przez `confirm`).
- Panel ścieżki: `markup` w `#pathBonuses` — wybór księgi (`data-wybraniec-book`), dwa wybory darów (`data-wybraniec-gift`), licznik Konstelacji (`#wybraniecStatus`) i darmowych rzuceń, przyciski `data-wybraniec-charge`, komunikat `#wybraniecNote`. Sygnatura `WarcraftWybraniec.signature(h)` wchodzi do cache `renderAllPathBonuses`.

**Integracja:**
- `assets/wybraniec.js`: `key`, `books`, `ids`, `giftPool`, `validate`, `gifts`, `rights`, `generalPU`, `attributes`, `stats`, `apply`, `regeneration`, `applyPet`, `configure`, `effective`, `freeMoon`, `moonCount`, `onCast`, `basic`, `charge`, `signature`, `markup`, `choice`, `decorateAbilities`.
- `assets/mechanika-sciezek.js`: `grants`, `validatePath`, `rights`, `generalPU`, `attributeBonuses`, `abilityStats`, `apply`, `effective`, `onCast` (przed wczesnym zwrotem Łamacza Zaklęć), notka w `declareStrike`.
- `assets/zdolnosci-pochodzenia.js`: `configure` (Duch-Zwiadowca).
- `assets/towarzysze.js`: `applyPet` i `summonSpec` (limit 1, „Duchowy Zwiadowca”).
- `assets/uplyw-czasu.js`: `regeneration` (+1 tylko Energii) i `WarcraftPaths.basic?.(h,c,kind)` w `reportActionBasic`.
- `assets/granty-sciezek.js`: „Walący się Nieboskłon” → `druid-balance:2:spadajace-gwiazdy`; „Skąpane w świetle gwiazd ostępy” → `druid-restoration:2:dar-dzikich-ostepow`.
- `assets/app.js`: sygnatura i `markup` w `renderAllPathBonuses`, gałąź `change` dla księgi/darów (przed generyczną walidacją `pathBonuses`), obsługa `data-wybraniec-charge`, `decorateAbilities` w `renderAbilities`, obsługa `data-wybraniec-moon` w panelu Zdolności.
- `index.html`: `wybraniec.js` po `tarczownik.js`.

**Decyzje / interpretacje (zatwierdzone przez użytkownika):**
- Panel: selektor księgi (krąg II) + dwa selekty darmowych zdolności I kręgu.
- Potęga Konstelacji: licznik w panelu (+/−/użycie) **oraz** automatyczne wykrywanie po potwierdzonym skutecznym ataku/strzale.
- Księżycowe Ostrze/Strzały: plakietka „Darmowe rzucenie” + **jeden** przycisk na karcie Księżycowego Ognia; `confirm` rozstrzyga sukces/porażkę; zużycie ładunku bez kosztu Energii i puli tur.
- Duch-Zwiadowca: karta zdolności z limitem raz na godzinę i czasem działania **oraz** statblock w Towarzystwie.
- Krytyki zdolności, obszar Spadających Gwiazd, cele i efekty sojusznicze pozostają ręczne (przycisk/panel).

**Testy i dokumentacja:**
- `node narzedzia-pages/regresja.cjs wybraniec tarczownik` → PASS; pełna regresja → **164/164** (log `.tmp/testy/pelny-run.txt`).
- `dokumentacja/audyty/SCIEZKI-STATUS.md`: nowa sekcja Wybrańca i wpis `wybraniec.js`.
- `dokumentacja/audyty/zaleznosci-testow.md`: licznik 163 → 164, dopisany `wybraniec.js`.
- `narzedzia-pages/pools-review.test.cjs`: odświeżony hash baseline’u — jedyna różnica snapshotu to diagnostyczne `expectedObroncaTotal` ścieżki Wybrańca (wynika z +4 SPT „Gwiazdy Przewodniej” na poziomie 25).

**Uwaga:** `HANDOFF.md` zaktualizowany na wyraźną prośbę użytkownika; nie zmieniano klucza localStorage, ID zdolności, formatu zapisu ani wcześniejszych decyzji ścieżek.

### Ukończone: ścieżka Tarczownik (Paladyn, str. 79, 469–473) — 2026-11-26/30

**Status:** wdrożone stałe reguły; pełna regresja **163/163**. Nowy test `narzedzia-pages/tarczownik.test.cjs` (40 asercji: dostęp, granty, panel, talenty, Wigor, tarcze, zapis). Zaktualizowany `paladin-talents.test.cjs`: 18 bazowych + 9 Tarczownik = 27 wpisów katalogu Paladyna.

**Działa automatycznie:**
- Księga Tarczownika: kręgi I–II od poziomu 1; Księga Pomsty usunięta. III krąg odblokowuje talent „Tarcza to życie” (`Paladyn:10:tarczownik-1`) po wykupieniu „Ścieżki Tarczy” (`shieldbearer:2:sciezka-tarczy`).
- Poziom 1: „Droga wyrozumiałości” daje darmowe „Podstawy obrony” (`pal-protection:1:podstawy-obrony`) i wybór jednego z dwóch darów: `shieldbearer:1:niegodziwe-narzedzia-wielka-tarcza-opieki` albo `...-dwie-tarcze-sprawiedliwosci`. Wybór w `pathBonuses['Paladyn|Tarczownik'].shieldGift`; przed wyborem żaden dar nie jest przyznany.
- „Dotyk światła”: dla zdolności `pal-light` zasięg → „dotyk”, koszt Energii −1 (efektywny opis).
- Poziom 6: „+1 PU, +10 Odwagi”; poziom 11: „Ciało i duch” — STA += floor(końcowe SPT/5).
- Talenty Tarczownika (str. 473) na poziomach 5/10/15/20/25 są dokładane do wyboru talentów Paladyna tylko dla ścieżki Tarczownik i po „Ścieżce Tarczy”. ID `Paladyn:<poziom>:tarczownik-<n>`, pole `path:'Tarczownik'`, `requiresShieldPath:true`.
- Wigor (`shieldbearer:3:wigor-tarczownika`): 40 STA → +3 Obciążenia, 55 STA → +2 maks. Życia. Bonus jest doliczany przez `WarcraftPaths.abilityStats(h,a)` **przed** nadmiarem wagi, karą z przeciążenia i progiem śmierci.
- Dwie tarcze: Blok = średnia z obu tarcz +5% (z zachowaniem pozostałych premii przez deltę do dotychczasowego maksimum), źródło w `paladinBlockSource`. „Ciężar Tarcz, Lekkość Serca”: Ruch +1, Szarża +1, Bieg +2 przy dwóch tarczach.
- Panel ścieżki: selektor daru (`data-tarczownik-gift`) i automatyczny opis grantów; zmiana zapisywana przez walidację `pathBonuses`.

**Integracja:**
- `assets/tarczownik.js`: `key`, `gifts`, `validate`, `grants`, `circleThree`, `stats`, `attributes`, `apply`, `effective`, `note`.
- `assets/mechanika-sciezek.js`: granty Tarczownika, walidacja `shieldGift`, `abilityStats`, `attributeBonuses`, `apply`, `effective`, eksport.
- `assets/talenty.js`: katalog 9 talentów Tarczownika i filtr `options`/`selected`.
- `assets/zdolnosci.js`: `pathRules` (Księga Tarczownika 1–2, usunięta Pomsta) + III krąg przez `WarcraftTarczownik.circleThree(h)`.
- `assets/granty-sciezek.js`: `PATH_GRANTS` dla „Drogi wyrozumiałości” → „Podstawy obrony”.
- `assets/app.js`: hook `attributeBonuses` po cechach płaskich, hook `abilityStats` przed statystykami pochodnymi, selektor daru i gałąź `change`.
- `index.html`: `tarczownik.js` jako klasyczny `defer` po `rycerz-smierci.js`, przed `app.js`.

**Decyzje / interpretacje:**
- `+1/+1/+2` z „Ciężaru Tarcz” = `move +1`, `charge +1`, `run +2` (jak „Emocje” Berserkera).
- „Ciało i duch” zaokrągla w dół (`floor`), zgodnie z pochodnymi statystykami.
- Wigor automatyzuje tylko stałe progi 40/55 STA; pozostałe progi (30/35/45/50) są sytuacyjne i pozostają ręczne.
- Ręczne: ograniczenie broni i obrażenia tarczy jako broni, parada ze średniej WS/SPT, atak drugą tarczą, blok po Sprincie, efekty sojuszników/szarż/zdarzeń.

**Testy i dokumentacja:**
- `node narzedzia-pages/regresja.cjs tarczownik paladin-talents` → PASS.
- Pełna regresja po zmianach → **163/163**.
- `dokumentacja/audyty/SCIEZKI-STATUS.md`: nowa sekcja Tarczownika i wpis w plikach/testach.
- `dokumentacja/audyty/zaleznosci-testow.md`: licznik 162 → 163, dopisany `tarczownik.js`.
- Przy okazji naprawiono gałąź `change` w `app.js`: „Mądrość Tyra” jest teraz `else if` w łańcuchu z `pasterz`/`tarczownik` (wcześniej wpadała do gałęzi atrybutów i nie zapisywała wyboru).

**Uwaga:** `HANDOFF.md` zaktualizowany na wyraźną prośbę użytkownika; nie zmieniano klucza localStorage, ID zdolności, formatu zapisu ani wcześniejszych decyzji ścieżek.

### Ukończone: rangi 4/5 umiejętności podstawowych (2026-11-22/24)

**Status:** wdrożone i podłączone do aplikacji. Pełna regresja po wdrożeniu: **162/162** (nowy test `umiejetnosci-efekty`; poprzednio 161/161). Moduł `assets/umiejetnosci-efekty.js` jest wpisany w `index.html` po `pule-ksiag.js`, przed `efekty-zdolnosci.js`.

**Co działa:**
- `WarcraftSkillEffects.rank/ranks` liczą rangi bez `WarcraftSkills.state` (test lazy `pools-review` nadal PASS). Karty rang 4/5 trafiają do „Biernych”/„Aktywnych” przez `WarcraftSourceAbilities.owned` — bez `register` na listach zdolności.
- 20 umiejętności podstawowych; rozdzielone karty `Pływanie R5` (pasywne +3 Kondycji / aktywne „Lepsza Termoregulacja”) i `Sztuka Przetrwania R4` (pasywny dostęp do Księgi Kucharskiej / aktywne „Łowy”).
- ID kart: `skill:<umiejętność>:<ranga>:<slug>`.
- `applyResult`/`afterCast`: `skill:swimming:5:lepsza-termoregulacja` (2d4 Życia) i `skill:trade:5:awatar-banku-swiatowego` (1d(1/10 CHA)+1 Energii); dialog rozdziela „Pomiń” i „Dodaj wynik” jawnymi wartościami (Esc/`returnValue` nie zatwierdza).
- Pule PU (`WarcraftBookPools.register`): `craft` R4 → 2 PU `inscription`; `mysticism` R4 → 2 PU `enchanting`; `tinkering` R4 → 2 PU `technology`; `tinkering` R5 → 3 PU `technology` (zawsze); `survival` R4 → 1 PU `cooking`; `riding` R4 → 2 PU `riding`. Pule z `requiresPrior:true` są ukrywane przez `available()`, dopóki `priorAccess` nie potwierdzi wcześniejszego dostępu.
- Duplikat „Odczarowania” (`enchanting:1:odczarowanie` / `inscription:1:odczarowanie`) → `refundPU` +1 zwykłe PU, gdy zdolność pochodzi z innego źródła albo obie księgi dają ją darmowo bez wcześniejszego dostępu.

**Integracja (wszystko wdrożone):**
- `assets/pule-ksiag.js`: `register(entries)`, eksport `priorAccess(h,c)`, filtr `requiresPrior` w `available()`, `freeGrants(h,c)` (darmowe granty tylko przy braku wcześniejszego dostępu; uwzględnia `warlock-destruction:1:zaklinanie`).
- `assets/zdolnosci.js`: `access(h,c,{ignoreSkillBooks})`, mapowanie `['riding','riding']`, wywołanie `freeGrants(h,c)`.
- `assets/zdolnosci-pochodzenia.js`: `h.skills` w sygnaturze cache `owned()` i `WarcraftSkillEffects.owned(h)` w źródłach/`byId`.
- `assets/app.js`: `refundPU` w `puBudget`; `search.choice` (kryt/Energia) i `sailing.aboard` (+1 Przeznaczenia) w `calculate`; listy `data-skill-choice`/`data-skill-aboard` w `updateSkills`; `afterCast` po `result.ok`; przycięcie bieżących zasobów po obniżeniu maksimum.
- `assets/umiejetnosci.js`: `search.choice:''` i `sailing.aboard:false` w `fresh()` oraz `validate()`.
- `assets/karta.css`: kompaktowy `.skill-option`.
- Testy: `narzedzia-pages/umiejetnosci-efekty.test.cjs`; `pools-review` bez zmian hasha (`e7dd87fe…`) — nowe pule są poza baseline.

**Decyzje użytkownika (nie revisijować):**
- „Przeszukiwanie” R4: wybór krytyk/Energia jako lista w wierszu umiejętności, od razu wpływa na statystyki.
- „Żegluga” R4: +1 Przeznaczenia tylko przy przełączniku „na pokładzie”.
- Wcześniejszy dostęp do księgi wykrywany automatycznie (bez ręcznego potwierdzania).
- Efekty pasywne i aktywne z tej samej rangi na osobnych kartach.
- Duplikat „Odczarowania” rozliczany automatycznie jako +1 PU; w razie niejednoznaczności — pytanie do użytkownika, nie zgadywanie.

### Ostatnie zmiany — 2026-11-24/25: wydajność pól i dobór testów

**Testy:** pełna regresja **162/162, EXIT=0** (log `.tmp/testy/pelny-run-typing.txt`).

**Lag i edycja pól (`assets/app.js`):**
- Pola opisowe (`name`, `notes`, `abilities`, `equipment`, `phobiasManias`, `migrationNote`): natychmiastowa etykieta (`refreshTextEditPreview`), pełny `update()` odroczony 250 ms (`scheduleTextUpdate`); `change`/`Enter` domykają odroczenie przez `flushTextUpdate` z `setTimeout(…,0)` — nie synchronicznie, bo przebudowa `#derived` odłącza kliknięty przycisk i dialog „Edytuj” się nie otwiera.
- Pola liczbowe: pisanie z klawiatury (`typingRecently` — WeakMap + `keydown`) odkłada pełne przeliczenie o 250 ms; zmiany programistyczne/import nadal przeliczają natychmiast.
- Pola `data-current` (Życie/Energia/Kondycja/Przygotowanie/Przeznaczenie): natychmiast lekki `refreshCurrentPreview` z `lastCalculation`; pełny `update()` po 250 ms.
- `update()` liczy jedno `syncC=calculate(hero())` dla łańcucha synchronizacji; świeży wynik powstaje dopiero do renderu.
- `arrangeSkills` przenosi wiersze tylko przy rzeczywistej zmianie kolejności i przywraca fokus/zaznaczenie — „Korekta szansy” przyjmuje wiele znaków (`12`, `-3`) bez gubienia kursora.
- Pomiar: `name` 0,2 ms; `current-hp` 0,4 ms; `data-skill-bonus` 0,1 ms; `data-attr` 0,1 ms (przy pisaniu). Po ~450 ms wartości się aktualizują (np. STR 61, szansa 86%).
- Odrzucono globalny cache `computedStates` (niespójny; wykryły go `startup`, `obronca-poziom12`, `turn-budget`).

**Dobór testów (nowe, read-only):**
- `narzedzia-pages/testy-zaleznosci.cjs`: `--dla`, `--uruchom`, `--auto <min>`, `--szeroko`, `--mapa`, `--klasy`.
- Sygnały: moduł (`WarcraftX`), klasa/ścieżka deklarowana w teście, nazwa pliku (pary `mag`↔`mage`, `kleryk`↔`cleric` itd.), a w `--szeroko` zależności pośrednie; zawsze 4 testy dymne (`startup`, `struktura`, `character-progress`, `all-paths`).
- Zasada: rdzeń/dane/UI → pełna regresja; plik klasy/ścieżki → podzbiór; zmiana API modułu współdzielonego → `--szeroko` lub pełna.
- Przykłady (podstawowy/szeroki): `paladyn.js` 32/61, `druid.js` 24/34, `mag.js` 7/21, `obronca.js` 9/14, `sloncowierca.js` 6/21, `berserker.js` 6/61 (broń wspólna z `bronie.js`), `app.js` 163/163.
- `regresja.cjs` bez zmian — pełny przebieg pozostaje domyślny.
- Review, mapa klas/ścieżek i wyjaśnienie zależności: `dokumentacja/audyty/zaleznosci-testow.md`.

### Instrukcja dla kolejnej sesji — samodzielne odnajdywanie kontekstu

- Użytkownik nie musi wskazywać archiwum ani dodatkowych plików. Po przeczytaniu tego handoffu samodzielnie odnajduj potrzebne źródła w projekcie.
- Przed zmianą istniejącej funkcji sprawdź jej kod, testy i właściwy audyt/status w `dokumentacja/` (zwłaszcza `dokumentacja/audyty/`); wyszukuj po nazwie zdolności, modułu lub mechaniki. Zakres automatyzacji ścieżek: `dokumentacja/audyty/SCIEZKI-STATUS.md`.
- Gdy skrót nie wyjaśnia wcześniejszej decyzji, wyjątku lub ograniczenia, przeszukaj archiwum i nowsze audyty tematyczne. Ograniczaj czytanie do potrzebnych fragmentów.
- Pierwszeństwo: bieżące polecenia użytkownika → ten handoff → najnowsze audyty tematyczne → starsza historia. PDF 10.1.0 jest źródłem zasad gry, z uwzględnieniem jawnych odstępstw użytkownika.
- Pytaj dopiero o rzeczywiście nierozstrzygniętą zasadę lub decyzję. Użytkownik zażądał wracania z pytaniami przy mechanikach, które nie mieszczą się w obecnym kodzie UI.

### Decyzje użytkownika, których nie revisijować

- Mechaniczne zwoje Zwojownika — zatwierdzone; nie pytać ponownie.
- Panel Mech-pancerza z przejmowaniem obrażeń i blokadą akcji — zatwierdzony (etap 2); kontynuacja bez ponownego pytania.
- Efekty warunkowe na wrogach/sojusznikach pozostają graczem potwierdzone (brak rejestru wrogów).
- Transformacje pośmiertne automatyczne wyłącznie w granicach Tabeli Zmian Pośmiertnych str. 521.
- Słońcowierca: czasowe/warunkowe efekty walki (Obrońca Ludu, Światłość Moc okazała, aura Odwagi, objęcie sojusznika Świętą Ochroną, zasięg Kodo za MG) pozostają ręczne — bez zaległości, zgodnie z `SCIEZKI-STATUS.md`.
- Goła Doskonałość: warunek = perk wybrany w konkretnej ścieżce + `!WarcraftEquipment.active('torso', h.armorPieces.torso)`; bonusy: Łowca Demonów (str. 151) +0,5 Pancerza, Mnich|Droga Ostrza (str. 118) +1 Pancerza; oba +2+⌊poziom/5⌋ do wszystkich 9 Cech. Customowy element na tułowiu z rodzajem „Brak elementu” nie wyłącza premii, ale sam daje 0 (bonusy tylko przy aktywnym elemencie). Brakujące `current.preparation` w starszych zapisach = 0.
- Obrońca: Draenei z rodzimą zdolnością Dar/Gniew Naaru nie bierze bonusu poziomu 1 ścieżki — wybiera jedną z opcji poziomu 7 (podmiana w UI i walidacji). Efekty „do początku najbliższej tury” aktywne tylko w turze rzutu. Czempion Naaru podnosi limit dzienny wyłącznie zdolności ze `sourceTag==='Ścieżka'`.
- Rycerz Śmierci: „Moc Krwi” leczy 2 Życia **przy deklaracji ataku podstawowego** (nie po trafieniu), maksymalnie raz na turę — decyzja użytkownika z 2026-11-16.
- Rycerz Śmierci, poziom 16/22 (2026-11-18): runy są **aktywnymi zdolnościami ścieżki** uruchamianymi ręcznie, z limitami `max(1,⌊cecha/dzielnik⌋)` na przesuwne 600 tur; Popielny płaci **1 Energii** (nie Moc Runiczną); Upadły wymaga udanego Ciosu Krzyżowca **w tej samej turze**, a jego +1 obrażeń trafia w **następny** atak podstawowy (Cios jest już rozstrzygnięty), nie kumuluje się i nie wygasa z turą; Antymagiczna tylko przełącza cel i zapisuje użycie — skutki rozlicza się ręcznie na postaci. „Ostateczna Moc” startuje walkę z pełną Mocą Runiczną, „Obieg Mocy” daje maks. 2 punkty na turę po potwierdzeniu ataku wręcz.
- Tarczownik (2026-11-30): Księga Tarczownika I–II od poziomu 1, III krąg wyłącznie przez talent „Tarcza to życie”; talenty Tarczownika (str. 473) są w tym samym drzewku co Paladyn, ale tylko po „Ścieżce Tarczy”; darmowy dar „Niegodziwych narzędzi” wybierany raz i zapisany jako `shieldGift`; efekty warunkowe/sojusznicze oraz broń-tarcza pozostają ręczne.
- Wybraniec Dzikich Ostępów (2026-12-02): panel z selektorem księgi (II krąg) i dwoma selekty darmowych zdolności I kręgu; licznik Potęgi Konstelacji w panelu (+/−/użycie) **oraz** automatyczne wykrywanie po potwierdzonym skutecznym ataku/strzale; Księżycowe Ostrze/Strzały — plakietka „Darmowe rzucenie” + jeden przycisk na karcie Księżycowego Ognia z `confirm` (OK = sukces, Anuluj = porażka), bez kosztu Energii i puli tur; Duch-Zwiadowca — karta zdolności z limitem raz na godzinę i czasem działania + statblock w Towarzystwie. Krytyki zdolności, obszar Spadających Gwiazd, cele i efekty sojusznicze pozostają ręczne.

### Ostatnie zmiany — 2026-11-14/15: Osłona/Ochrona, Goła Doskonałość, audyt Słońcowiercy

**Testy regresji — 149/151 pełny bieg.** Naprawione fale: `summary-edits`, `casting`, `ui-qol`, `magic-blade-audit` (+ wcześniej cała kolejka 2026-11-10). Rozstrzygnięte decyzje: brakujące `current.preparation` w starszych zapisach = 0; wzrost zasobów przy awansie nalicza wyłącznie `applyLevelResources`. Pozostałe 2 faily pełnego przebiegu to flakę timingowe (`preview`, `resources` — standalone PASS; dodać `waitForTimeout(300)` przed asercjami po `page.reload()`).

**Sekcja „Modyfikatory ochrony i Osłona” w „TWOJEJ KARCIE”** — ukończona: wiersz `.defense-empty` ukrywa `<b>` i `<small>` CSS-em, ołówek zawsze widoczny; w stanie pustym (0) pokazuje się zwięzły wiersz. `assets/app.js` ~429–431.

**Goła Doskonałość (perk) — zautomatyzowana dla dwóch ścieżek:**
- Łowca Demonów (str. 151): `assets/czarnoksieznik.js` (`bare`, `attributes`, pancerz +0,5 w `apply`); merger w `app.js` ~216; adnotacja `warlockArmorSource` w `app.js` ~426.
- Mnich|Droga Ostrza (str. 118): `assets/mechanika-sciezek.js` (`mnkBare`, eksport `bareAttributes`, pancerz +1 w `apply`, adnotacja `pathArmorSource`); mergery i render adnotacji w `app.js` (~216–218, ~426). Perk Mnicha działa od poziomu 11 (warunek bloku poziomu).
- Wspólny wzorzec perku-Gołej w `mechanika-sciezek.js` (~229–233; obok `pasterzGift`).
- Test: `narzedzia-pages/warlock-bare-perfection.test.cjs` (2 warianty: hunter lvl 8 / monk lvl 12, 16 asercji) — PASS.

**Audyt Słońcowiercy** (8 bloków perków vs `assets/sloncowierca.js`, `granty-sciezek.js`, `pule-ksiag.js`, `wierzchowce.js`): wszystkie zautomatyzowane perki działają, reszta ręczna zgodnie z `SCIEZKI-STATUS.md` — bez zmian kodu.

### Ukończone: ścieżka Obrońca (Paladyn, str. 76)

Wdrożona w całości (L1, 3, 7, 12, 17, 22). Nowy moduł `assets/obronca.js` (`WarcraftObronca`; hooki `configure/onCast/apply/effective/decorate`, init z `hero`), wpis defer przed `app.js`. Dodatkowo: `rasy.js` helper `naaru()`, limit „raz na 2 tury” w `rzucanie-zdolnosci.js` dla `sourceTag==='Ścieżka'`, pula Księgi Modlitw w `pule-ksiag.js` (`path('Obrońca',12,…)`, helper `spt(h,c)`, sygnatury `available/pools/allocate/access` z `c`), podmiana Draenei L1→L7 w `mechanika-sciezek.js` i `app.js`, wykluczenie `l1-0`↔`l7-2`, Czempion Naaru (+2 do limitu dziennego) w `limity-dzienne.js`, notka Opieki Naaru w panelu. Testy: `obronca-poziom1`, `obronca-poziom3-7`, `obronca-poziom12`, `obronca-poziom17-22`. Szczegóły decyzji w `dokumentacja/audyty/SCIEZKI-STATUS.md` (jeśli nieaktualne — dopisać przy okazji).

### Ukończone: ścieżka Rycerz Śmierci (Paladyn, str. 78) — L3, L6, L11, L16, L22

Tekst perków: `assets/dane-sciezek.js` (~2383–2506), nie edytować. Modalności: ścieżkę można wybrać od razu na poziomie 3 (start postaci) albo przez sprzedaż duszy — wtedy poprzednia ścieżka traci bonusy (obsługuje istniejący przepływ zmiany ścieżki ze zwrotami PU).

- **Poziom 3** (automatyczny):
  - dostęp do Czarnej Księgi Śmierci w pełni (Krąg I–III) — `zdolnosci.js` `pathRules['Paladyn|Rycerz Śmierci']=[[3,'death',123,'pal-light']]` (zmienione z `12`, bo perk nie ogranicza Kręgów),
  - odebranie księgi Światła od poziomu 3 (`pal-light` w `remove`; zwroty PU przy zmianie ścieżki — `book-access-refunds` PASS),
  - darmowa „Moc Runiczna” z `granty-sciezek.js`,
  - zasób Moc Runiczna (max 6, start walki z połową, +1 na koniec tury, Runy Śmierci +4) — `assets/zolnierz-upadlych.js`: nowy `runicActive(h)` = Żołnierz Upadłych **lub** Paladyn|Rycerz Śmierci od poziomu 3; użyty w `sync/paymentResource/beginCombat/endTurn`, wyeksportowany; `app.js` przekazuje `calculate()` do `sync` przez `runicActive` (wcześniej tylko `active` → wyjątek `null.a` w `all-paths`),
  - „Upadły” +3 STR/+3 STA/+3 SPT — parser.
- **Poziom 6** (automatyczny):
  - „Godzina Śmierci” — obsłużona istniejącym `assets/zmiany-posmiertne.js` (`starts` ma `'Paladyn|Rycerz Śmierci':6`): utrata zdolności rasowej przez panel zmian pośmiertnych, „Nieumarły Rycerz” = korzystniejszy wzór Życia (`lifeStamina`: max(2/3 STA + 1/2 SPT, 2/3 STA + 1/2 STR)) + notka o leczeniu od innych −1,
  - „+3 SPT lub +3 STR” — parser alternatyw (`alternatives`) daje wybór cechy w panelu ścieżki,
  - „Spaczony Umysł” — **nowy moduł `assets/rycerz-smierci.js`** (`WarcraftDeathKnight`: `has/sync/note`), wpis defer po `obronca.js`: jednorazowo ustawia Szaleństwo na 33 (flaga `madnessSet` w `pathBonuses['Paladyn|Rycerz Śmierci']`, utrwalana w `validatePath` w `mechanika-sciezek.js`), późniejsze obniżenia (Racjonalizacja) nie są nadpisywane; `sync` wołany na początku `update()` w `app.js` (+ odświeżenie pola `[data-field=insanity]`), notka o podwójnym d100 wyświetlana w `<small id="insanityPathNote">` (dodane w `uklad.js`).
- **Poziom 11** (wybór 1 z 3; zautomatyzowana **Moc Krwi** — decyzja użytkownika):
  - +4% kryta — parser statystyk perku (Uwaga: parser już to łapie; nie dodawać ręcznie, bo liczy się podwójnie),
  - leczenie 2 Życia przy **deklaracji** ataku podstawowego, raz na turę — `mechanika-sciezek.js`: `bloodKey='rycerz:krew'` + blok w `declareStrike(h,c)` (licznik w `castingTurns.uses`, odnowienie z nową turą), notka w zwrocie `WarcraftPaths.basic`.
  - „Moc Mrozu” i „Moc Nieczysta” — bez automatyki (dostęp do ksiąg/darmowe zdolności i modyfikacja Wyssania Życia pozostają ręczne do czasu polecenia użytkownika).
- **Poziom 16** (wybór 1 z 3 run; wszystkie trzy zautomatyzowane w `assets/rycerz-smierci.js`):
  - wspólne: `configure` ustawia `kind:'aktywna'`, `casting:'darmowe'`, `types:['aktywna',…]`; koszt `1 Energii` tylko dla Popielnego, pozostałe `brak`; `restriction` (wołany z `rzucanie-zdolnosci.js` ~135) blokuje użycie nie wybranej runy lub po wyczerpaniu limitu;
  - limity godzinowe: `limit(h,c,name)=max(1,floor(cecha/dzielnik))` — Popielny STA/20, Upadły STR/15, Antymagiczna SPT/15; okno **przesuwne 600 tur** po `h.combatEvents.clock` (`spent`/`record`), nie stała godzina zegarowa; minimum 1 także przy cesze < dzielnik;
  - trwałość: `pathBonuses['Paladyn|Rycerz Śmierci'].runeUses=[{name,at}]` (max 1000 wpisów, przycinane do ostatniej godziny), utrwalane przez `WarcraftDeathKnight.validate` wywoływane z `WarcraftPaths.validatePath` (`mechanika-sciezek.js` ~103);
  - **Runa Popielnego Lodowca** — 1 Energii (nie Moc Runiczna) za nadliczbową reakcję w bieżącej turze: `rycerz:rune-reactions` = `{turn,count}`; `extraReactions` czyta wyłącznie wpis z bieżącej tury (efekt nie przechodzi na następną), a `reakcje.js` ~17 dolicza go do puli reakcji z adnotacją;
  - **Runa Upadłego Krzyżowca** — decyzja **ręczna, po udanym Ciosie Krzyżowca i w tej samej turze**: `onCast` ustawia `rycerz:crusader-cast` i tylko dopisuje notkę (brak wymuszonego dialogu — okno zamyka się z końcem tury); `restriction` wymaga znacznika z bieżącej tury i blokuje ponowną aktywację, gdy `rune-damage` czeka (efekt nie kumuluje się); aktywacja ustawia `rune-damage=1` (bonus) + `rune-resist=1` (odporność); `apply` dodaje +1 do `c.attacks.basic` oraz +1 do `c.resist` (`paladinResistSource`); `basic()` wołany z `declareStrike` **zużywa** `rune-damage` przy deklaracji ataku podstawowego — bonus dotyczy więc następnego ataku (Cios już rozstrzygnięty), nie wygasa z turą i znika dopiero z końcem walki; `rune-resist` żyje tylko do początku następnej tury (`T.counters.live`: `turn < aktywacja+1`);
  - **Runa Antymagiczna** — darmowa reakcja bez kosztu: przekierowuje wrogą zdolność „natychmiastową”/„pocisk” na postać (przy obszarowej postać jest centrum). Kod zapisuje użycie i notkę; obrażenia/warunki rozliczane ręcznie na sobie (brak rejestru wrogów — nie automatyzować celu).
- **Poziom 22** (wybór 1 z 2; oba zautomatyzowane):
  - **Ostateczna Moc** — `fullRunicStart` → `beginCombat` (`zolnierz-upadlych.js` ~42) startuje z **pełną** Mocą Runiczną zamiast połowy; `effective` dopisuje `+ 1` do pierwszej linii `Obrażenia:` i notkę tylko dla zdolności typu `pocisk`/`natychmiastowe` (`WarcraftAbilities.norm`);
  - **Obieg Mocy** — `apply` daje +1 do `c.attacks.basic` (źródło `Obieg Mocy`); `onDamage` (`app.js` ~1426; wyłącznie `source==='enemy'` i `result.total>0`) pyta `confirm` o atak wręcz i przyznaje +1 Mocy Runicznej, maks. 2 na turę (`rycerz:obieg`, odnowienie z nową turą); notka tylko przy faktycznym zysku (przy pełnej puli brak).
- **Sprzątanie końca walki** — `finishCombat` (`uplyw-czasu.js` ~153) czyści liczniki `rycerz:*`: `crusader-cast`, `rune-damage`, `rune-resist`, `rune-reactions`, `obieg`.
- **Testy dedykowane:** `narzedzia-pages/rycerz-smierci-poziom3.test.cjs`, `…-poziom6…`, `…-poziom11…`, `…-poziom16…`, `…-poziom22…` — PASS; pełna regresja 2026-11-18: **161/161**.
- **Świadomie ręczne (bez automatyki):** rozliczanie obrażeń i warunków przejętych Runą Antymagiczną (patrz wyżej) oraz Moc Mrozu/Moc Nieczysta (patrz poziom 11).

### Wzorce testów (utrwalone)

- Runner: `node narzedzia-pages/regresja.cjs <nazwy>`; TEMP/TMP = `.tmp/testy`; pełny bieg `node narzedzia-pages/regresja.cjs > .tmp/testy/pelny-run.txt 2>&1` (nie przez `Select-Object -First` — ucina potok). Falami po kilka testów; wiszący test zabij, runner przejdzie dalej.
- Playwright: testy czytają `--deps` (runner przekazuje `.tmp/testy/browser-tools`) z fallbackiem na `C:/Users/marku/AppData/Local/Temp/opencode/warcraft-pdf-tools/node_modules`; wzorzec: `require(require.resolve('playwright',{paths:[deps]}))` + `require('./preview.cjs')` (w `.tmp/testy` ścieżka względna: `../../narzedzia-pages/preview.cjs`).
- Dialog ekwipunku startowego otwiera się przy każdej zmianie klasy przez UI → **dopóki jest otwarty, `update()` nie odświeża reszty karty** (notki/sync nie działają). Zamykaj go od razu: `page.evaluate(()=>document.querySelector('dialog[open]')?.querySelector('button:last-of-type')?.click())`. W evaluate (localStorage) dialog się nie otwiera.
- `.ability-details-toggle` zamiast `.ability-description>summary` (summary ukryte); leniwe renderowanie opisów — panel Zdolności odświeża się przy `abilitiesDirty`; po `page.reload()` klik tab + `waitForTimeout(300–500)`.
- Katalog: `#abilityCatalog>summary`; przycisk Materii w `#owned-active`; select talentów: `selectOption` na `[data-talent-level]` w `#talentsCard`.
- Okienko reakcji `#reactionOutcomeDialog`: kolejność ['Nie','Tak']; `confirm()/alert()` przez `page.on('dialog')`.
- Pułapki: perk na poziomie M wymaga `h.level>=M`; `WarcraftEquipment.fresh()` bez argumentu (`.torso`); hero przez `WarcraftTest.validate(WarcraftTest.fresh())`; `base` liczyć przed dodaniem `pathBonuses`; po zmianie klasy w evaluate dialog nie otwiera się. `hero()` nie jest eksportowane — w testach UI czytaj DOM albo twórz bohatera przez `WarcraftTest.*`.
- Stany ścieżek zapisywane w `pathBonuses['Klasa|Ścieżka']`; dodatkowe pola perku utrwalaj w `validatePath` (`mechanika-sciezek.js`) — inaczej `validate()` je odrzuci. Wzorzec: `runeUses` Rycerza Śmierci (`[{name,at}]`) — walidacja w module ścieżki, wywołanie `Object.assign(saved, WarcraftDeathKnight.validate(source))` (~103). Analogicznie `shieldGift` Tarczownika.
- Bonusy do statystyk bazowych: cechy dynamiczne po płaskich cechach przez `WarcraftPaths.attributeBonuses(h,a)` („Ciało i duch”), a stałe bonusy do Obciążenia/Życia **przed** statystykami pochodnymi przez `WarcraftPaths.abilityStats(h,a)` (Wigor). Nie doliczaj load/HP w `apply` — nadmiar wagi, kara z przeciążenia i próg śmierci zostałyby policzone ze starych wartości.
- Limity „na godzinę”: wzorzec `assets/rycerz-smierci.js` (`limit`/`spent`/`record`, okno 600 tur po `h.combatEvents.clock`) — nie licz stałych godzin zegarowych; liczniki per-tura trzymaj w `castingTurns.uses` albo `WarcraftWarriorPathTools.counters(...)` (dla Rycerza Śmierci prefiks `rycerz:`).
- `WarcraftPaths.effective(a,h,c,value)` wymaga czwartego argumentu `value` — pominięcie zwraca `undefined` i psuje opis zdolności.
- Darmowe rzucenie poza pulą tur: `castCost:'brak'` + `Czas rzucania: darmowe` (wzorzec `WarcraftWybraniec.freeMoon`) — `isFree` w `rzucanie-zdolnosci.js` pomija budżet tur i limity; zużycie ładunku rozliczaj w `WarcraftPaths.onCast` (wołane także przy darmowym rzucie).
- Potwierdzanie skutecznego ataku/strzału: `WarcraftPaths.basic(h,c,kind)` jest wołane z `reportActionBasic` dla `melee`/`ranged`; `confirm` rozdziela sukces od nietrafienia (wzorzec `WarcraftWybraniec.basic`, ładunki Konstelacji i Księżycowe Ostrze/Strzały).
- Testy parsera: `WarcraftPaths.perks(h)` + `WarcraftPaths.definition(h,perk).attributeChoices`; wybory zapisuj w `pathBonuses[key].choices[milestoneId]=[perkId]`.
- Flakę pełnego biegu: asercje zaraz po `page.reload()` → `waitForTimeout(300)` lub poll.
- Dobór testów: `node narzedzia-pages/testy-zaleznosci.cjs --dla assets/<plik>.js` (lub `--auto 120`); po zmianie API współdzielonego modułu `--szeroko`; przed wydaniem zawsze pełne 169. Mapy: `--klasy`, `--mapa`.
- Testy są end-to-end (każdy ładuje całą aplikację) — izolacja wynika z warunków `className`/`path`, nie z osobnych importów. Zmiana `app.js`/danych/UI = pełna regresja.

### Narzędzia i ograniczenia projektowe

- Kod/dane/CSS/grafiki w `assets/`; HTML ma `<base href="assets/">`; nowe moduły to klasyczne skrypty `defer` w jawnej kolejności w `index.html`; nie dodawaj luźnych plików do katalogu głównego.
- `index.html` zostaje w katalogu głównym (adres istotny dla istniejących zapisów file://). Podręcznik PDF w katalogu głównym — nie zmieniać zawartości.
- Nie instaluj zależności na C: bez zgody. Nie buduj/publikuj Cloudflare bez osobnej prośby. Nie zmieniaj klucza localStorage (`warcraft-rpg-10.1-local-v1`), ID zdolności, formatu zapisu.
- Narzędzia/testy: `narzedzia-pages/` i `narzedzia-aktualizacji/`; wspólny resolver: `narzedzia-pages/sciezki.cjs`.
- Edycja plików: `edit` regularnie mija na tych plikach (CRLF/wcięcia/cudzysłowy „”) — używaj `write` całych plików lub skryptów patchujących Node w `.tmp/` (`replace` z zamianą `\n` na `\r\n` przy CRLF), ewentualnie PowerShell `[IO.File]::ReadAllText/WriteAllText` z UTF8-no-BOM. Mojibake w wyjściu Select-String to artifact konsoli — pliki sprawdzać przez `read`.
- Zmiany niezacommitowane (repo nie jest gitem).
- Zaległe sprzątanie: sonda `.tmp/testy/sonda-pospiech.cjs` (wyjaśniona — zjawisko nieodtwarzalne; użytkownik potwierdził naprawę); `console.log('DBG-DIGEST2'...)` w `companions-review.test.cjs`.
- Dobór testów: `narzedzia-pages/testy-zaleznosci.cjs` (tylko czyta pliki, nie zmienia runnera); opis w `dokumentacja/audyty/zaleznosci-testow.md`.

### Otwarte tematy

- Rycerz Śmierci: ścieżka kompletna (L3–L22). Pozostają wyłącznie świadomie ręczne elementy z sekcji wyżej (Moc Mrozu, Moc Nieczysta, rozliczanie Runy Antymagicznej) — nie automatyzować bez polecenia.
- Tarczownik: stałe reguły kompletne (księga, granty, Dotyk światła, PU/Odwaga, Ciało i duch, talenty, III krąg, Wigor, bliźniacze tarcze). Ręczne pozostają: ograniczenie broni i obrażenia tarczy jako broni, parada ze średniej WS/SPT, atak drugą tarczą, blok po Sprincie oraz efekty sojuszników/szarż/zdarzeń — nie automatyzować bez polecenia.
- Wybraniec Dzikich Ostępów: stałe reguły kompletne (księgi, darmowe zdolności, Gwiazda, Hołd, Znaki, Błogosławieństwo, Obrońca, Walący się Nieboskłon, Skąpane, Duch-Zwiadowca, Potęga Konstelacji, Ostrze/Strzały). Ręczne pozostają: krytyki zdolności (poza zużyciem ładunku), obszar i cele Spadających Gwiazd, efekty sojusznicze i warunki przy stole — nie automatyzować bez polecenia.
- Szalony Naukowiec: stałe reguły ścieżki i tabela Przełomowych Ulepszeń (str. 537–539) kompletne; 20 wierszy, limity znanych/u Towarzysza, koszty PP, losowanie 1d20, Eksperymenty biologiczne i stałe zmiany statblocku są automatyczne. Ręczne pozostają: efekty aktywne/progowe, dodatkowe ataki/strzały, czas i materiały, procedura Eksperymentów biologicznych na humanoidach, Miotacz Spreju i Tasak — nie automatyzować bez polecenia.
- Łowca Grubego Zwierza / Władca Bestii / Jazda Partyzancka: stałe reguły zaimplementowane; warunkowe efekty wymienione w sekcji wyżej i w `SCIEZKI-STATUS.md` pozostają ręczne.
- Kolejne ścieżki bez mechaniki — sprawdź `assets/dane-sciezek.js` i `SCIEZKI-STATUS.md`; kandydaci „warunkowe na stole” pozostają ręczni.
- Flakę `preview`/`resources` w pełnym biegu (standalone PASS) — do wygaszenia `waitForTimeout`.
- `pools-review`: przy każdej nowej puli PU dopisać do `newLines` w teście i zaktualizować hash (obecny: `12cd4389e68128c2390725c6c9760210eb21b8df41879e0c5bb1910b97b6691a`; odświeżony po Wybrańcu — jedyna różnica snapshotu to diagnostyczne `expectedObroncaTotal` tej ścieżki z powodu +4 SPT na poziomie 25; wcześniej `e7dd87fe…` bez zmian po Obrońcy i rangach 4/5).
- Mnich: brak dedykowanego testu klasy (pokrycie tylko `all-specializations`, `class-books-*`, `cleric-monk-druid-books`). Dodać odpowiednik `paladin-talents`/`druid-audit`.
