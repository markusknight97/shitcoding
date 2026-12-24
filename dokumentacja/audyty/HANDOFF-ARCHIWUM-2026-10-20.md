# Archiwum handoffu — 2026-10-20

Historia zachowana przy kompresji. Nie czytaj rutynowo na początku sesji: aktualny kierunek i zasady zawiera główny `HANDOFF.md`. Poniżej występują historyczne, wzajemnie sprzeczne ustalenia — nowsze mają pierwszeństwo. Dawne względne ścieżki odnoszą się do katalogu głównego projektu.

## NAJNOWSZY HANDOFF — 2026-10-20 — Wojownik zamknięty, następnie Paladyn i drobne poprawki

**Ta sekcja ma pierwszeństwo przed wszystkimi starszymi wpisami poniżej.** Aktualizacja na wyraźne polecenie użytkownika: „Przygotuj handoff, kończymy z wojownikiem. Teraz zajmiemy się resztą zdolności paladyna i drobnymi fixami obecnych feature'ów”. W tej wiadomości wykonano przekazanie stanu, nie rozpoczęto implementacji Paladyna.

### Następny zakres

- **Kończymy pracę nad Wojownikiem.** Nie otwieraj ponownie listy dawnych pytań i świadomie ręcznych mechanik. Kolejny etap: **pozostałe zdolności Paladyna** oraz drobne poprawki istniejących funkcji według następnych poleceń użytkownika.
- Zacznij od porównania trzech ksiąg Paladyna i ich opisów w PDF 10.1.0 / `BOOK.pages` z obecną automatyką. Kleryk Kuźni, talenty i część pasywów były już rozwijane — nie uznawaj ani całej klasy za gotową, ani wszystkiego za niezaimplementowane. Nie przebudowuj istniejących funkcji bez potrzeby.
- Punkty wejścia Paladyna: `assets/dane-zdolnosci.js` (`pal-*`), `assets/efekty-zdolnosci.js`, `assets/kleryk-kuzni.js`, `assets/talenty.js`, `assets/zdolnosci-pochodzenia.js`, `assets/mechanika-sciezek.js`, `assets/rzucanie-zdolnosci.js`, `assets/zasoby-wzory.js`, `assets/uplyw-czasu.js`, `assets/app.js`. Starsze sekcje tego pliku opisują szczegóły Broni Duszy, Kuźni i talentów; zweryfikuj je w bieżącym kodzie.
- Istniejące testy Paladyna/Kuźni do sprawdzenia przy konkretnych zmianach: `forge-cleric`, `forge-casting-history`, `ability-effects`. Sam katalog zdolności ani obecność opisu na karcie nie oznaczają wykonania mechaniki. Nie przywracaj Boskiego Obrońcy po zgłoszeniu upadku sojusznika.

### Aktualnie wykonane — Wojownik i Pieśniarz Bitewny

- Audyt **53 zdolności Wojownika**, premie stanów i ich ulepszeń, właściwe koszty/czas/limity, Blok tarczą, Ciężki Metal, Ignorowanie Bólu, Ostatni Bastion, regeneracja Gniewu/Triumfu i wzmocnienia następnego ataku. Szczegóły: `dokumentacja/audyty/WOJOWNIK-KSIEGI-2026-10-20.md`; **aktualizacja po decyzjach gracza na początku audytu zastępuje jego starsze pytania**. Talenty: `dokumentacja/audyty/WOJOWNIK-TALENTY-2026-10-20.md`.
- **Uścisk Giganta** działa w obu dłoniach, selektorach, plecaku, obliczeniach i po reloadzie. Dwie bronie wręcz zachowują kości, używają STR/20 i liczą się jako jednoręczne dla kosztów, warunków zdolności i odpowiadających im opisów cech broni. Pojedyncza broń trzymana dwuręcznie zachowuje zwykłe parametry. Utrata dostępu/zwrot zakupu wyłącza drugą broń bez kasowania przedmiotu. Przetestowano Krasnoluda z magicznymi przedmiotami — nie wprowadzać cyklu broń → dostęp → cechy → broń.
- **Wzmocnienia broni:** przy dwóch broniach wybór wzmacnianej ręki; Wielocios pozwala wybrać obie i sumuje koszty. Istniejący przycisk ataku pyta o rękę tylko przy dwóch broniach i aktywnej premii. Atak jedną nie usuwa premii drugiej. Dotyczy również przypisanego Mocnego Akordu. Wybór/zużycie i timery przeżywają zapis/reload.
- **Heroiczny Cios:** po wskazaniu sukcesu, jeśli postać posiada Zabójczy Cios, popup pyta, czy cel zniweczył atak reakcją. Odpowiedź „nie” daje jednorazową zniżkę 1 Gniewu do następnej próby Zabójczego Ciosu; nie kumuluje się. Nie dodano ogólnego rejestru trafień/celów/rzutów.
- **Warianty:** Heroiczny rzut wybiera konkretną jednoręczną broń z dłoni/plecaka, komunikuje jej wzór obrażeń; Nawałnica Grzmotu pyta o opcjonalny koszt 1 Gniewu + 1 Kondycji. Dopłata Kulturystyki pozostaje ręczna na wyraźne polecenie.
- **Jucha:** dodatkowy zasób aktualizowany ręcznie po rozliczeniu obrażeń wybranego celu. Wydanie 7 daje +2 Gniewu i +5 Życia lub, z Pragnieniem Zmiażdżenia, +5 Życia i cztery akcje z Pancerzem celu najwyżej 3 zamiast Gniewu. Osobny przycisk zgłasza faktyczne zadanie obrażeń i zmniejsza pozostałe akcje Zmiażdżenia; próba ataku sama tego nie potwierdza.
- **Krwawy Szał:** po wskazaniu sukcesu popup o pełnej wartości Gniewu do dodania po rzeczywistym rzucie, do maksimum. Anulowanie nic nie pobiera.
- **Wir Ostrzy:** istniejące Rzut (sukces)/(porażka) obsługują aktywację i maks. dwa podtrzymania w kolejnych turach. Sukces prosi o liczbę trafionych wrogów, +Gniew maks. 3; porażka podtrzymania zużywa 0,5 tury i kończy efekt. Odnowienie od aktywacji, nie od każdego podtrzymania. Podtrzymywanie: −10 Parada/Unik. Uderzenie Grzmotu także pyta o liczbę trafionych celów dla Gniewu.
- **Stałe leczenie:** Ulepszony Stan Berserkera sam przywraca 2 Życia na koniec tury przy co najmniej 6 Gniewu; Jucha samodzielnie przywraca 5. Do maksimum, bez leczenia od renderu/zakupu/reloadu. Nie zakładać pełnej automatyzacji wszystkich warunkowych lub losowych uzdrowień (np. Drugi oddech nadal ma nieobserwowane warunki).
- **Gniew Berserkera:** wszystkie zgłoszone instancje obrażeń, w tym własny koszt Życia oraz całkowita absorpcja, generują Gniew. Formularz liczy osobno dodatnie typy obrażeń; Prawdziwy Berserker daje 2 zamiast 1. `WarcraftWarrior.damage` deleguje do `WarcraftWarriorBooks.onDamage` — nie wywołuj obu dla jednego zdarzenia.
- **Pieśniarz** jest znacznie dalej niż opisuje starszy handoff: premie cech/umiejętności/maksimum Triumfu bez odnawiania, Wojenna Pieśń, zasięg Chórzysty, bonusy Instrumentalisty, zapas połówek tur, Mocny Akord, koszty/limity zdolności ścieżki, Godna Prezencja i Dźwięczna tarcza. Zmienione wartości Instrumentalisty są zielone także w panelu ścieżki. Checkbox instrumentu pojawia się dopiero po faktycznym uzyskaniu Chórzysty/Instrumentalisty; dodatkowe opcje tur tylko dla Instrumentalisty. Zob. `dokumentacja/audyty/PIESNIARZ-BITEWNY-PERKI-2026-10-20.md`.

### Aktualne decyzje i wspólne funkcje — zachować także przy Paladynie

- Rzuty/obrażenia i cudze efekty rozstrzygane są przy stole. **Nie dodawać pełnego rejestru przeciwników, pól „ranny / poniżej 1/3 Życia / samotny”, stopni sukcesu i krytyków, jeśli zmieniają tylko parametry samego ataku.** Dodatkowy input ma służyć rzeczywistemu rozliczeniu zasobów lub trwającego efektu i wynikać z polecenia użytkownika.
- Nie dodawać obsługi wyzwalaczy Parady/Bloku, Kontrataku, Płomiennej obrony ani Szału Zemsty. Nie przywracać usuniętych zgłoszeń nieprzytomności/śmierci sojusznika/celu (`ally`/`target`), Empatycznego Gniewu, Boskiego Obrońcy i przypomnienia Wstrząsów wtórnych. Efekty po utracie przytomności/śmierci ręcznie.
- Stałe leczenie/stałe odnawianie własnego zasobu przez aktywowany efekt można automatyzować, gdy jego warunki są znane. Wyników kości nie zgadywać ani nie losować za gracza — pytanie o rzeczywisty wynik. Leczenie losowe/cudze nadal ręczne.
- **Budżet czasu:** bazowo 1 tura; ręczna korekta „Ilość tur w turze” w `summaryEdits.turns`, licznik pozostałego czasu. `castingTurns.uses['turn:spent']` liczy całkowite połówki. Ruch 0,5 tury, Szarża/Bieg po 1 turze i 1 Kondycji. Darmowa Szarża talentu nie pobiera czasu, lecz nadal 1 Kondycji.
- Brak zasobu/przekroczenie czasu lub limitu wyszarza akcję, ale pozwala użyć po jawnym potwierdzeniu MG. Anulowanie popupów nie płaci, nie zużywa użycia i nie zaczyna odnowienia. Przy braku zasobu MG pomija **cały** jego koszt, zachowując dostępne punkty; pozostałe koszty normalnie, bez długu. Limity dzienne odnawia wyłącznie nowy dzień, nie sam czas/reload/koniec walki.
- **Wymagania zdolności:** parser zależności, alternatyw i wymaganej liczby typów działa automatycznie. `abilityState.storyExceptions` to jawne, indywidualne wyjątki fabularne zatwierdzane popupem; nie otwierają całej księgi i nie omijają PU. `requirements(a,h,c,owned,{ignoreStory:true})` sprawdza faktyczne warunki. Stare `confirmed` nie zwalnia z rozpoznanych wymagań. Utrata wymaganej zdolności wyłącza zależną, ale nie usuwa jej zakupu/wydanych PU.
- Układ paneli: Aktywne efekty → Szukaj w posiadanych → zakładki → lista zdolności. Zachować kompaktowe kontrolki, widok mobilny i wyjątki fabularne.

### Pliki i stan techniczny

- `assets/wojownik-zdolnosci.js` / `WarcraftWarriorBooks`: trzy księgi, wybór wariantu i popupy, przypisania broni, efekty, Jucha, zniżka, podtrzymanie, leczenie i Gniew. `assets/wojownik.js`: talenty i `WarcraftBattleBard`.
- `assets/bronie.js`, `assets/bagaz.js`, `assets/ekwipunek.js`, `assets/efekty-broni.js`: uprawnienia dłoni, efektywny chwyt, wyposażanie, obrażenia/bonusy, redukcja Ignorowania Bólu. `assets/rzucanie-zdolnosci.js`, `assets/uplyw-czasu.js`, `assets/app.js`: integracja kosztów, popupów, tur, obrażeń i UI.
- Dalsze wspólne moduły: `assets/tury-w-turze.js`, `assets/zdarzenia-walki.js`, `assets/zdolnosci.js`, `assets/efekty-zdolnosci.js`, `assets/ui-qol.js`/`.css`, `assets/zasoby-wzory.js`, `assets/mechanika-sciezek.js`.
- Nowe stany zapisują się w walidowanych `castingTurns.uses`: `time:warrior-book:*`, `weapon:<efekt>:main/off`, `weapon:bard:main/off`, `warrior:mortal-discount`, `warrior:whirl`, `warrior:whirl-cooldown`, `warrior:crush`; Jucha w `extraResources`. Nie zmieniać klucza localStorage, historycznych ID ani kasować korekt/starych zakupów.
- Projekt: `D:\RPG\Filipowy WoW\Warcraft - Karta Bohatera`. Najpierw `AGENTS.md`; `index.html` z `<base href="assets/">` pozostaje na miejscu, klasyczne skrypty defer w jawnej kolejności. Bez wdrażania/buildowania Cloudflare i nowych instalacji na C: bez zgody. Tymczasowe skrypty ostatnich zmian usunięto. Handoff aktualizować tylko na wyraźną prośbę.

### Testy ostatniego etapu

Końcowa regresja **24/24 PASS** (to konkretny zestaw, nie deklaracja pełnej zielonej regresji projektu):

```powershell
$env:TEMP="$PWD\.tmp\testy"
$env:TMP=$env:TEMP
$env:TMPDIR=$env:TEMP
node narzedzia-pages/regresja.cjs warrior-inputs warrior-inputs-ui warrior-books warrior-defense-ui warrior-talents warrior-triumph battle-bard bard-chorister ability-prerequisites daily-time daily-exception resource-exception time-passage time-upkeep ui-qol turn-budget movement-budget summary-edits staff-grip inventory-weight book-access-refunds all-specializations all-paths struktura
```

- `warrior-inputs`: 30 asercji; `warrior-inputs-ui`: popupy/anulowanie bez kosztu, wybór i zużycie ręki, brak zbędnego pytania, zniżka, Krwawy Szał, zapis/reload. `warrior-books`: 70 asercji + UI/mobile; `warrior-defense-ui`: rzeczywisty formularz obrażeń i wygasanie obron.
- Fixture `summary-edits` ma Podstawy obrony dla Wojownika z tarczą; fixture talentów Berserkera faktycznie przyznaje Stan Berserkera. Nie usuwać tych warunków jako „zbędnych”.
- `all-paths` przechodzi, ale nadal raportuje stary nierozpoznany grant `Druid|Kaznodzieja Xaviusa / Nieczysty dotyk / "Dotyk Natury"`. Starsza pełna regresja miała nieaktualne fixture'y; nie przypisywać automatycznie wszystkich historycznych porażek nowym zmianom ani nie deklarować pełnego zestawu jako zielonego.

## POPRZEDNI HANDOFF — 2026-10-20 — limity dzienne, wyjątki MG, upływ czasu i początek Pieśniarza

**Ta sekcja ma pierwszeństwo przed wszystkimi starszymi wpisami poniżej.** Aktualizacja na wyraźną prośbę użytkownika („zajmiemy się dalej pieśniarzem i wojownikiem").

### Następna sesja — kierunek od użytkownika

- Kontynuujemy **Pieśniarza Bitewnego (Wojownik, str. 68)** i **Wojownika (talenty str. 260, Księgi od str. 252)**. Draenei od str. 25 pozostaje nieprzetworzona — nie uznawaj rasy za zautomatyzowaną.
- Zautomatyzowane dla Pieśniarza: tylko przeliczanie szans **Bitewnego Rytmu** (+10) i **Oniemiającego Solo** — szczegóły w `dokumentacja/audyty/PIESNIARZ-BITEWNY-2026-10-20.md`. Reszta ścieżki (Wojenna Pieśń, Chórzysta/Instrumentalista, Mocny Akord/Ogłuszające nuty, poziom 11+, Wirtuoz/Dźwięczna tarcza itd.) wymaga audytu i decyzji o kontroli przed implementacją. **Ogłuszające nuty** (poziom 7) mają brakującą automatykę: limit raz na 3 tury i koszt 2 Triumfu nie są rozliczane, bo perk nie jest zdolnością katalogową.
- Dla Wojownika już działają: automatyczny zasób Triumf (wzór w `assets/zasoby-wzory.js`), godzinne odnowienia (Triumfalny Okrzyk, Śmiertelnie Spokojny, Szarże za szarżami) przez `combatEvents.cooldowns`, bonus Krzykacza, audyt `dokumentacja/audyty/WOJOWNIK-TALENTY-2026-10-20.md` (sekcja „Późniejsze uzupełnienie"). Nadal ręczne: Zapas Gniewu na start walki, Heroiczna Szarża (sukces), +6 Gniewu po trafieniu Rozbiciem Czaszki, Drugi oddech, kara Prawdziwego Berserkera za próbę reakcji, odnowienie Szarż za szarżami po śmierci celu, Straszliwy okrzyk i liczba celów Triumfalnego Okrzyku.

### Co przybyło w tej sesji (wszystko przetestowane, patrz sekcja Testy)

1. **Rozdział „Koniec walki" i „Upływ czasu"** (`assets/uplyw-czasu.js`, `assets/app.js`, UI w `assets/ui-qol.js`):
   - **Koniec walki** — zamyka walkę (reset `castingTurns`, efektów walki) **bez** upływu czasu; potwierdzenie przy trwających efektach.
   - **Upływ czasu** — osobny przycisk obok, ten sam kolor/formularz (dialog `#endCombatDialog`): godziny/minuty + checkbox **„Odpoczynek - zacznij nowy dzień"**. Czas przesuwa timery, podtrzymanie i regenerację, ale nie resetuje numeru tury ani stanów walki. API: `WarcraftTime.passTime(h,{hours,minutes,newDay})` (bez końca walki) i `endCombat(h,{finishCombat,newDay})`.
2. **Limity dzienne** `assets/limity-dzienne.js` / dane `h.dailyUses`:
   - parser „X razy na dzień / dobę / 24 godziny" (liczby, słowa, wzory cech/poziomu); limity per cel/sojusznik nie są liczone automatycznie — rozliczaj ręcznie;
   - sukces i porażka zużywają użycie; wyczerpany limit blokuje rzuty; zwolnienie **tylko** checkboxem nowego dnia (nie odnawia leczenia/zasobów) — reload, koniec walki i wpisane 24 h niczego nie odnawiają;
   - transformacje nie zużywają dziennego użycia powrotem.
3. **Wyjątki za zgodą MG** (`assets/app.js`, `assets/rzucanie-zdolnosci.js`):
   - rzut **ponad limit dzienny**: osobny confirm `allowDailyLimit:true`; licznik rośnie ponad limit, koszty płatne, limit nie odnawia się, każde kolejne przekroczenie znów pyta;
   - rzut **mimo braku zasobu**: confirm `allowMissingResources:true`; decyzja użytkownika: **cały koszt brakującego zasobu pominięty w całości** (bez odejmowania dostępnych punktów, bez długów), pozostałe koszty płatne normalnie.
   - Anulowanie dialogu niczego nie zmienia. Przy trwającym odnowieniu jest osobne stare potwierdzenie `allowCooldown` (nie omija limitu dziennego).
4. **Wygląd**: komunikat rzutu zdolności przeniesiony nad panel **Aktywnych efektów**, usunięto licznik „Widoczne w tej zakładce", zmniejszono odstępy. Opis perka ścieżki odwołujący się do „Odgrywanie i Występy" renderuje wyliczenia (punkt 5); pozostałe perki bez zmian.
5. **Bonus z tej sesji**: alias nazw umiejętności z „i"/`&` w parserze wzorów — teksty podręcznika typu „Odgrywanie i Występy”+10 liczą się jak umiejętność; cudzysłowy rozwijane tylko przy arytmetyce (`„X”+10` i tuż po `Szansa:`).

### Nadal obowiązujące ograniczenia

- Najpierw `AGENTS.md`. Vanilla JS, klasyczne skrypty defer w jawnej kolejności w `index.html`; kod w `assets/`; bez Git. Źródło zasad: niezmieniony lokalny PDF **Warcraft RPG 10.1.0** i `BOOK.pages`. Strony szukaj przez `BOOK.pages.find(p=>p.number===N)`, nie indeks.
- Zachować klucz `warcraft-rpg-10.1-local-v1`, historyczne ID, korekty i format zapisu. Nowe pola dziennej bazy to `h.dailyUses` (opcjonalne, walidowane).
- Zielone wyniki automatyczne, niebieskie korekty, żółte reakcje. Leczenie, Osłony, kości, cudze cele i przeciwniki zasadniczo ręcznie; rzuty Koncentracji wrogów (Oniemiające Solo) ręcznie.
- Testy przez `node narzedzia-pages/regresja.cjs <nazwy>`; TEMP/TMP/TMPDIR na `$PWD\.tmp\testy` (D:). Bez instalacji na C:, bez Cloudflare build/preview/publikacji. **Nie aktualizuj HANDOFF bez wyraźnej prośby.** Zakupy zdolności i ręczne wydatki PU to dwie osobne rzeczy — nie dubluj zakupów zdolności w ręcznych wydatkach PU.
- Zestaw stabilny testów: `daily-time daily-exception resource-exception time-passage time-upkeep naaru-action ui-qol casting-turns certain-actions warrior-talents struktura` = 11/11; plus `bard-rhythm`, `resource-formulas help-current summary-customization` (3/3). Porażki **pre-istniejące, niezależne od tej sesji**: `ability-formulas`, `path-abilities`, `path-bonuses` (fixture dialogu wyposażenia startowego / wyłączony select), `casting`, `casting-outcomes` (syntetyczne obiekty bez `name` przy `summonSpec`); do sprzątnięcia przy okazji, nie blokują.

## POPRZEDNI HANDOFF — 2026-10-20 — talenty, istoty, Grymuar i następny zakres

**Ta sekcja ma pierwszeństwo przed wszystkimi starszymi wpisami poniżej.** Aktualizacja na wyraźną prośbę użytkownika. Ostatnie zlecenie: handoff do kolejnej sesji, nie dalsza implementacja w tej sesji.

### Następna sesja — kierunek od użytkownika

- Skupiamy się na **Wojowniku / Draenei / ścieżce nazywanej przez użytkownika „pieśniarz bojowy”**. W tekście podręcznika właściwa nazwa to **Pieśniarz Bitewny**, str. **68**. Draenei: rozdział ras od str. **25**; talenty Wojownika str. **260**, Księgi Wojownika od str. **252**. Zweryfikuj szczegółowe zasady przez `BOOK.pages.find(p=>p.number===N)` oraz PDF 10.1.0.
- To zapowiedziany zakres kolejnej sesji. Nie uznawaj całej klasy/rasy/ścieżki za już zautomatyzowaną. Zacznij od porównania źródła z istniejącą mechaniką; nie wybieraj za użytkownika podrasy/perków i nie dopisuj bezwarunkowo premii zależnych od sojuszników/celów.
- Dla Wojownika z nowych zmian szczególnie istotne: Bohaterski Wizerunek, zgłoszenia zdarzeń i Empatyczny Gniew. Zgłoszenie Szarży nie jest automatycznym potwierdzeniem jej sukcesu. Panel zdarzeń nie obsługuje jeszcze wszystkich talentów warunkowych.

### Nadal obowiązujące ograniczenia

- Najpierw `AGENTS.md`. Vanilla HTML/CSS/JS, klasyczne skrypty defer; kod w `assets/`, główny `index.html` i `<base href="assets/">` zostają. Projekt bez Git. Źródło zasad: niezmieniony lokalny PDF **Warcraft RPG 10.1.0** i tekst `BOOK.pages`.
- Zachować rzeczywiste zapisy, historyczne ID, korekty i klucz `warcraft-rpg-10.1-local-v1`. Nowe dane są opcjonalne; wersji eksportu nie zmieniono. Starszy importer może nie zachować nowych pól — preferuj tę samą/nowszą aplikację.
- Zielone wyniki automatyczne, niebieskie korekty, żółty licznik reakcji. Leczenie, Osłony, wyniki kości oraz efekty na cudzych celach zasadniczo ręczne. Nie budować silnika kolejnych instancji obrażeń w czasie ani automatycznego zarządzania przeciwnikami.
- Testy przez `node narzedzia-pages/regresja.cjs <nazwy>`; TEMP/TMP/TMPDIR w `$PWD\.tmp\testy` na D:. Bez nowych instalacji na C:. Nie budowano ani nie publikowano Cloudflare. Nie aktualizuj HANDOFF rutynowo bez nowej prośby.

### 1. Talenty klas — wdrożenie nadal częściowe

- Rozszerzono premie specjalizacji poziomu 10 do szansy zdolności wszystkich 11 klas; Szaman dostaje jedną premię +5 do czterech Ksiąg żywiołów, nie kolejne +5 za każde Mistrzostwo. Zachowano osobną obsługę Szermierza Magicznego Ostrza bez podwajania premii.
- `assets/talenty.js:bonuses` liczy nowe stałe premie do Cech/parametrów/umiejętności. Wojownik: **Bohaterski Wizerunek** +`2+floor(poziom/5)` do wszystkich Cech i +0,5 Pancerza bez pancerza na głowie. Pozostałe przykłady: Tragarz Majstra, talenty poziomu 5 Mnicha, stałe premie Łotra/Łowcy, Pośpiech ku dobremu, Demoniczne Wywyższenie i maks. Energia Mistrza Magii Otchłani. Pełna lista w audycie.
- Wszystkie rozpoznane czysto pasywne talenty mają karty w Biernych. **Karta nie oznacza implementacji całego efektu.** Nie wszystkie granty/zwroty PU, koszty, zdarzenia i warunki talentów są obsługiwane.
- Uzupełniono stronę 353 katalogu Szamana: kontynuację Wybrańca Władcy Żywiołów i Totemicznego Golema.
- Treningi sprawnościowe: użytkownik polecił ostrzegać przy maksymalnej randze i nie przekraczać limitu. Dodano ostrzeżenie; nie zmieniano historii zakupów rang. Nowe premie Życia/Kondycji działają, **automatyczne dodatkowe rangi nie zostały wdrożone**.
- Premie nie nadpisują ręcznych korekt i nie odnawiają bieżących zasobów. Stare mechanizmy Maga/Druida/Kapłana pozostają; nie cofaj ich na podstawie historycznych wpisów niżej.

### 2. Zadania talentów i mikstury

- Nowy `assets/zadania-talentow.js` / `WarcraftTalentTasks`; dane `h.talentTasks` z ręcznym ukończeniem i licznikiem. Każde zadanie z katalogu ma checkbox w sekcji wyboru talentu.
- **Częsty Konsument**: przycisk **Wypij** zużywa 1 sztukę mikstury i liczy postęp, gdy talent jest wybrany. Przy 10 użyciach zadanie kończy się automatycznie. Premia +50% jest przypominana dla kolejnych mikstur, nie dziesiątej zaliczanej do zadania. Leczenie/Energię mikstury nadal wpisuje gracz; nie korzystamy błędnie z Cech pijącego jako Cech alchemika.
- Zwykłe −/+/edycja ilości w plecaku **nie zaliczają** zadania. Własny używalny przedmiot może mieć checkbox „Mikstura alchemiczna do wypicia” (`alchemyPotion`); katalogowe mikstury leczące/Energii rozpoznajemy po źródle i nazwie, nie dowolny płyn/truciznę.
- **Imp-onujący Ochroniarze**: automatyczne sprawdzenie trzech wymaganych zakupów, także z ograniczonych pul; nagroda nie jest aktywowana przed ukończeniem zadania. **Grom z jasnego nieba**: checkbox włącza prawdziwe obrażenia i 0,5 tury Porażenia.

### 3. Kompaktowy panel zgłoszeń walki

- Nowy `assets/zdarzenia-walki.js` / `WarcraftCombatEvents`, dane `h.combatEvents` (zegar, limity, efekty, krótka historia).
- Przy Upływie czasu stale widoczny mały panel: **Ruch / Szarża / Krytyk / Sojusznik nieprzytomny lub martwy / Cel nieprzytomny lub martwy**. Dla krytyka można wskazać zdolność; dla sojusznika podaje się nazwę potrzebną do limitów.
- Wdrożone skutki: Podmuch wiatru Mnicha (Pancerz i nota krytyka ataku podstawowego), Boski Obrońca, **Empatyczny Gniew** (+3 do maksimum, limit na nazwanego sojusznika na godzinę), zwroty Energii krytycznego Tajemnego Strzału/Obiegu Many i istniejące zgłoszenie odnowienia Ognistej Pięści.
- Pozostałe przyciski mogą tylko zapisać zdarzenie i przypomnieć warunki. **Nie deklarować automatyzacji wszystkich efektów po Szarży, zabiciu celu lub krytyku.** Wstrząsy wtórne nadal wymagają rozliczenia pierwotnego celu/limitu z MG i potwierdzenia wyjątku odnowienia przy rzucie.

### 4. Zakładka Towarzysze/Istoty przywołane

- Nowa główna zakładka **między Zdolnościami a Podręcznikiem**. Nie przywracaj starego układu sześciu zakładek. Moduły: `assets/towarzysze.js` / `WarcraftCompanions`, `assets/towarzysze.css`.
- Początkowo 87 profili z rozdziałów Kompani/Istoty przywołane; po dodaniu totemów i opętanego naczynia **95 profili**. Podgląd katalogu nie przywołuje ani nie przyznaje uprawnień. Pełny tekst źródłowy pozostaje dostępny obok obliczonych parametrów.
- Dane `h.companions`: statblock, nazwa, źródło, bieżące zasoby, korekty, notatki, rezerwacja maks. Energii, pozostały czas. Walidacja/import zachowują nowe pola. Są premie m.in. zwierzęcia Łowcy, Awanse Drapieżnika według historii nabycia, Emisariusze, Harmonia/Wyzwolone Żywiołaki, Mistrzostwo Pomniejszych Demonów, Rozwój z Bagna. **Nie ma kompletnego silnika wszystkich zdolności/akcji istot**.
- Udane jednoznaczne przywołania tworzą rekordy; losowy typ/liczba wymagają wskazania faktycznego wyniku, bez losowania przez aplikację. Anulowanie formularza niczego nie płaci ani nie rozpoczyna odnowienia. Nie każda zdolność/rytuał ma już parsowalny koszt i pełną obsługę.
- Rezerwacja maksimum działa m.in. dla Pomniejszego Demona, Ponurego Rumaka, Powozu (łącznie 8), Kościanego Wierzchowca, Impów Ochroniarzy/Chowańca/Sekretarza, trwałych Żywiołaków i trwałych Ożywionych Zwłok. **Rezerwacja nie jest kosztem bieżącej Energii; jej zwolnienie nie regeneruje zasobu.** Niezależny koszt aktywacji nadal może występować. Porażka nie tworzy rezerwacji.
- Alternatywne pary rzutów: trwały Żywiołak, trwałe Ożywione Zwłoki, Powóz Otchłani i opętanie przez Pomniejszego Demona. Timery istot przechodzą przez Następną turę i czas po walce niezależnie od resetu numeru tury.
- Przycisk snu/utraty przytomności usuwa przywołania z potwierdzeniem i uwagą o wyjątkach. Zachowuje Zwierzęcego Towarzysza, Impa Chowańca i opętanie. Nie usuwa się wszystkich istot automatycznie przy samej edycji Życia bohatera.

### 5. Demoniczne Opętanie i Totemiczny Golem

- Nowy `assets/przywolania-specjalne.js` / `WarcraftAdvancedSummons`, integracja w Companion/Casting/SourceAbilities. Dane rekordów: `vessel`, `demonTemplate`, `fusedTotems`, `totemExtensions`.
- **Opętanie (str. 366):** standardowy rzut rezerwuje 2 maks. Energii (Żałosny Imp); alternatywny 4 (wybór jednego z 10 Pomniejszych Demonów). Formularz zbiera statystyki żywego naczynia i potwierdzenie warunków rytuału. Parametry fizyczne/obrażenia są z naczynia, szanse bitewne i ataku/strzału −20; podstawowe Demona +30 (jawne procenty statblocku mają pierwszeństwo). Nie używa Cech przywołującego jako danych ciała.
- Przycisk **Demon opuszcza naczynie** zwalnia rezerwację i zamienia rekord na statblock Demona pojawiającego się na polu przyległym. Nie regeneruje Energii bohatera. Pozostałe niestandardowe akcje naczynia są notatką; test po śmierci przywołującego i los naczynia pozostają do rozliczenia z MG. Opętanie nie znika od snu/utraty przytomności przywołującego.
- **Totemy:** udane rzuty sześciu aktywnych totemów Ksiąg Szamana i Totemu Podniebnego tworzą rekordy z Życiem, Pancerzem, efektami i czasem. Zwykłe totemy mają limit jednego danego typu.
- **Golem (str. 230, 353):** zgodnie z poleceniem użytkownika udany rzut natychmiast usuwa **wszystkie aktywne, niezniszczone totemy** i zachowuje w Golemie ich efekty/notatki. UI potwierdza wymagany zasięg 8 j.; karta nie ma mapy/pozycji.
- Maks. Życie Golema = **20 + suma maksimów totemów**; bieżące = **20 + suma ich bieżącego Życia**. Nie leczymy ran przy fuzji. Totem Podniebny zmienia rzeczywiste obrażenia na **2d8+6**. Inne bazowe parametry konstruktu nie są sumowane z pancerzami totemów.
- Czas Golema 10 tur (1 minuta). Wzmocnienie totemów przedłuża czasowe totemy i Golema o 2 tury; pojedynczy Golem przyjmuje najwyżej `floor(SPT/20)` takich przedłużeń. Wygaśnięcie nie odtwarza totemów. Porażka/anulowanie nie zużywają ich. Transfer efektów nie wykonuje automatycznie leczenia/rzutów/akcji na cudzych celach.

### 6. Grymuar — podzakładka i mechanika

- Nowy `assets/grymuar.js` / `WarcraftGrimoire`; przedmiot `grimoire` w katalogu dłoni. Dane `h.grimoire`: `spells`, `exchanges` dla poszczególnych poziomów, `replacementSpace`.
- Podzakładka **Grymuar** obok Biernych/Aktywnych/Glifów/Wzmocnień pojawia się **wyłącznie przy wybranym talencie**, nie dopiero po zadaniu. Przed ukończeniem zadania nagroda jest zablokowana. Zmiana talentu chowa zakładkę i wyłącza wiedzę/premie, nie kasuje zapisów.
- Ukończoną księgę można dodać do plecaka z jawną masą uzgodnioną z MG, potem założyć w jednej dłoni. Wypierane przedmioty zachowujemy. Nie pobieramy ponownie składników/monet i nie losujemy 2d4 Szaleństwa — to część zadania do ręcznego rozliczenia.
- Trzymana w aktywnej dłoni księga: **+`2+floor(poziom/10)` INT oraz SPT**. Nie dodajemy tych premii na stałe do ręcznych pól i nie odnawiamy bieżących zasobów. Dwie kopie nie podwajają premii; zablokowana druga dłoń nie aktywuje księgi.
- Osobna pula **`2+floor(poziom/4)` PU**, na płatne aktywne zdolności dostępnych Ksiąg/Kręgów z respektowaniem wymagań. To wiedza księgi, nie zwykłe zakupy PU. `WarcraftAbilities.state` ma opcję `ignoreGrimoire` do sprawdzania normalnej wiedzy bez rekurencji i zbiór `grimoire` aktywnej wiedzy tylko z księgi.
- Zatwierdzana jest cała lista docelowa. Limit **3 PU wymiany na poziom dotyczy nowych zdolności zastępujących usunięte wpisy**; całej zdolności nie dzielimy między pule. Wcześniej wolne miejsce można uzupełniać bez wymiany. `replacementSpace` zapobiega obejściu limitu przez osobne usunięcie i późniejsze dodanie. Cofnięcie/powtórzenie tego samego poziomu nie zeruje wykorzystanej historii wymian.
- Zdjęcie księgi zachowuje listę, ale wyłącza dostęp do zaklęć znanych wyłącznie z Grymuaru. Rzuty korzystają ze zwykłego silnika kosztów/odnowień i nie dublują się w Aktywnych. Wyszukiwanie, podpowiedzi i ulubione obejmują karty Grymuaru.

### Testy, pliki i znane ograniczenia

- Nowe testy w `narzedzia-pages/`: **`class-talent-bonuses`, `companions-tasks-events`, `grimoire-special-summons`**. Ostatni sprawdza modele i prawdziwe UI wszystkich trzech specjalnych mechanizmów, anulowanie, rezerwacje, brak regeneracji, zapis/reload, pule/wymiany (w tym brak obejścia), utratę dostępu po zdjęciu księgi, fuzję ran/efektów, Podniebną Maczugę, przedłużenia i opuszczenie naczynia.
- Szerszy przebieg **12/14 PASS**: `grimoire-special-summons companions-tasks-events class-talent-bonuses all-specializations priest-talents-5 holy-haste casting-turns time-passage time-upkeep consumables summary-edits struktura`.
- **`owned-tabs` i `forge-cleric` nie przeszły UI:** `startingEquipmentDialog` przechwycił kliknięcia po zmianie klasy, nie asercja nowych mechanik. Nie wyciszano asercji i nie naprawiano tych fixture'ów. W podobnych testach trzeba jawnie wybrać **Później** albo przygotować spójny stan wyposażenia początkowego. Wcześniejszy `casting-outcomes` również miał tę blokadę.
- Po ostatnim dodaniu integracji ulubionych/wyszukiwania Grymuaru: **`grimoire-special-summons ui-qol` 2/2 PASS**. Nie jest to pełna regresja całego projektu na końcowym stanie.
- Szczegóły: `dokumentacja/audyty/TALENTY-AUTOMATYZACJA-2026-10-20.md` oraz nowszy `dokumentacja/audyty/GRYMUAR-OPETANIE-GOLEM-2026-10-20.md`.
- Zachowane luki sprzed tego zadania: reset całego `castingTurns.uses` w `endCombat` może usuwać długie odnowienia/stany; nie naprawiano tu ogólnego silnika cooldownów. Znana luka płatności Energią z pustki (ujemna Energia) i historyczne niepotwierdzone problemy `mage-talents` / `character-progress` nadal nie są uznane za naprawione. Nie traktować PASS starszych uproszczonych testów jako potwierdzenia tych reguł.
- Pozostają wcześniejsze odłożone pytania Druida: kiedy zużywa się Naturalna korelacja i czy porażka zużywa premię Równowagi świata. Nie rozstrzygano ich samowolnie.

### Prompt startowy kolejnej sesji

> Przeczytaj AGENTS.md i najnowszą sekcję HANDOFF.md. Kolejny zakres od użytkownika: Wojownik / Draenei / „pieśniarz bojowy” — w PDF Pieśniarz Bitewny, str. 68. Źródło Warcraft RPG 10.1.0, Draenei od str. 25, Wojownik/Księgi od str. 252, talenty str. 260; strony znajdować przez BOOK.pages.find, nie indeks. Zacznij od audytu istniejących zasad i mechanik, nie zakładaj pełnej automatyzacji talentów. Zachowaj nowe zakładki Towarzysze/Istoty przywołane i warunkowy Grymuar, zadania/mikstury, zgłoszenia walki, rezerwacje maksimum i zapisy istot. Golem konsumuje wszystkie aktywne totemy, zachowuje ich efekty i rany. Grymuar daje wiedzę/premie tylko w aktywnej dłoni; Opętanie ma warianty 2/4 Energii. Kod w assets/, główny index.html/base i klucz localStorage bez zmian. Leczenie/Osłony/rzuty i warunki celu zasadniczo ręczne. Testy z temp na D:, bez instalacji na C:, bez budowy/publikacji Cloudflare i bez kolejnej rutynowej aktualizacji HANDOFF.

---

## POPRZEDNI HANDOFF — 2026-10-20 — stan sprzed rozbudowy talentów i istot

Zapis na wyraźną prośbę użytkownika. Ostatnie zadanie: przygotowanie przekazania dla nowej sesji. Brak kolejnego zlecenia implementacyjnego — czekaj na użytkownika.

### Aplikacja i zasady pracy

- Polska karta postaci do Warcraft RPG **10.1.0**: wiele postaci, Cechy i rozwój za PU, umiejętności, klasy/rasy/ścieżki/talenty, zdolności i rzucanie, zasoby, wyposażenie i plecak, sklep, podręcznik. Cel: automatyzacja zasad z widocznym źródłem premii, nie tylko opisy.
- Vanilla HTML/CSS/JS, klasyczne skrypty defer, bez backendu/bundlera, działa offline przez file:// oraz HTTP. Projekt bez Git. Główny `index.html` musi zachować adres i `<base href="assets/">`; kod i CSS w `assets/`.
- Najpierw przeczytaj `AGENTS.md`. Źródło zasad: niezmieniony PDF 10.1.0 oraz `BOOK.pages.find(p=>p.number===N)`. Nie publikuj/buduj Cloudflare bez prośby. Nie aktualizuj HANDOFF rutynowo.
- Zachowuj lokalne zapisy, historyczne ID, korekty i klucz `warcraft-rpg-10.1-local-v1`. Testy działają na odizolowanych profilach, nie na rzeczywistych postaciach gracza. Leczenie i Osłony zasadniczo ręczne; warunkowych bonusów celu nie dodawaj bezwarunkowo bohaterowi.
- Automatyczne przeliczenia zielone `#81dc91`, ręczne korekty niebieskie; licznik reakcji żółty. Testy: ustaw TEMP/TMP/TMPDIR na `$PWD\.tmp\testy`, następnie `node narzedzia-pages/regresja.cjs <nazwy>`; bez instalacji na C:.

### Co zmieniono w tej sesji i poprzedzającym ją ciągu prac

1. **Ekwipunek i sklep**
   - Bonusy/opisy przedmiotów widoczne obok nazwy; rzadkości: magiczny zielony `#79ce83`, artefakt niebieski `#72b7ff`, relikt fioletowy `#bd8aef`.
   - Akcesoria Talizman/Peleryna/Inne: usunięto checkbox „Założony przedmiot”. Wypełniony slot oznacza założony przedmiot, również gdy dawny zapis ma `equipped:false`. `Zdejmij przedmiot` przenosi do plecaka z zachowaniem parametrów, masy, opisu i statBonuses; `Załóż` przywraca premie. `WarcraftEquipment.active` decyduje o aktywności.
   - Kostur: przełączanie chwytu jednorącz/oburącz (1d6+STR/20 lub 1d8+STR/10); +5 UM w obu.
   - Sklep ma osobne Kup / Dodaj do bagażu, bez pola „Sposób dodania”; zmienione etykiety tworzenia i standardowego ekwipunku.
   - `assets/ekwipunek-startowy.js`: zestawy 11 klas, wybór wariantów i losowych bonusów przez gracza, raz na postać (`startingEquipmentClass`). Bez automatycznego zakładania/regeneracji/płatności. Zmiana klasy tylko ostrzega o ręcznym skorygowaniu przedmiotów. Dialog startowy może przesłaniać testy po zmianie klasy — wybierz „Później”.
2. **Zdolności, stany, UI**
   - Żółta strzałka rozwijania po lewej nazwy, gwiazdka ulubionych po prawej; zwinięte szczegóły nie zostawiają pustego miejsca.
   - Panel aktywnych efektów pokazuje obsługiwane stany/transformacje, nie wszystkie zdolności. Stany: `active-state:<id>` w `castingTurns.uses`. Forma z kamienia daje +5 Pancerza do następnej tury, przetrwa reload, znika po końcu walki; obsłużono współistnienie wersji rasowej/ścieżkowej.
3. **Zarzut i Schizma, Kapłan, str. 298**
   - Ekstrakcja połączyła Zarzut ze „Schizma (pasywa)”. `assets/korekty-danych-zdolnosci.js` ładowany po `dane-zdolnosci.js` rozdziela je bez zmiany historycznego ID Zarzutu. Schizma ma ID `priest-discipline:2:schizma`, pasywna, II krąg, 2 PU; zakup Zarzutu nie przyznaje jej automatycznie.
   - Posiadana Schizma znosi ogólny limit jednej niedarmowej zdolności na turę, lecz zachowuje jawne limity i odnowienia (np. Zarzut co 4 tury).
   - Automatyczna kara do kolejnej niedarmowej zdolności aktywnej z ksiąg: −10 za wcześniejszą niedarmową akcję z ksiąg w tej turze, licznik `turn:schizma-book-nonfree`. Darmowe oraz efekty przedmiotów/rasy/ścieżki nie zwiększają licznika i nie otrzymują tej kary.
   - `WarcraftCasting.schismaPenalty` → kontekst `schismaPenalty` → wzory „Szansa” w `wzory-zdolnosci.js`, z wyjaśnieniem „Schizma (str. 298)”. Wyświetlane opisy i metadane aktualizują się po rzucie. Obłęd nadal osobno. Zniżka kosztu przy sojuszniku do 3 j. pozostaje ręczna.
4. **Upływ czasu**
   - `assets/uplyw-czasu.js`: Kondycja +1 za wpisaną minutę odpoczynku po walce, do maksimum; 0 minut nic nie odnawia. Tury walki nigdy nie dają naturalnej regeneracji Kondycji. Energia nadal +1/turę z istniejącymi wyjątkami.
   - Po zatwierdzeniu „Koniec walki” i rozliczeniu czasu aktualny kod ustawia **`h.castingTurns={turn:1,uses:{}}`**. Licznik na pasku wraca do tury 1, nie 0. Ważny skutek uboczny: usuwa cały rejestr uses, również odnowienia, stany i blokadę regeneracji Energii; nie tylko licznik. Użytkownik prosił o zerowanie licznika, nie osobno o usuwanie wszystkich tych danych. Nie traktuj starego opisu jako dowodu poprawności — ewentualne zgłoszenia analizuj w tym miejscu.
5. **Talenty poziomu 5 Kapłana (str. 304)**
   - Zakres automatyzacji w tym zleceniu dotyczył Kapłana, nie wszystkich klas.
   - „Wiara moją tarczą!”: −0,5 Pancerza, +2 Odporności na Magię; noty źródła przy obronach.
   - „Ukoronowanie wiary”: +1 do maks. Życia, Energii, Kondycji, Szybkości i Obciążenia, w `calculate` przed zaokrągleniem. Nie odnawia bieżących zasobów. `talentNotes` podaje źródła; noty zasobów są renderowane, ale sprawdź kompletność not Szybkości/Obciążenia przy przyszłej pracy.
   - „Święty pośpiech”: karta w Biernych przez `namedPassiveTalents` w `zdolnosci-pochodzenia.js`; nota przy `priest-discipline:1:slowo-mocy-tarcza` i `priest-discipline:3:slowo-mocy-bariera`: „Święty pośpiech — cel otrzymuje bonus do ruchów +1/+2/+3.” Bonus trwa na czas osłony celu, nie zwiększa na stałe ruchów bohatera.
   - Nota ma klasę `ability-passive-highlight` (`ui-qol.css`), kolor przeliczonych wartości `#81dc91`, font-weight 800; druk `#17672b`.
   - **Nie wszystkie nowe talenty Kapłana dodano do Biernych**: `namedPassiveTalents` obejmuje obecnie tylko Święty pośpiech. Poprzednia odpowiedź sugerowała szersze zakończenie zadania — zweryfikuj, jeśli użytkownik wróci do brakujących kart.
6. **Energia z pustki (użytkownik ostatnio mówił też „Energia z cienia”)**
   - Właściwa nazwa z PDF: „Energia z pustki”, talent Kapłana poziomu 5. Przy kliknięciu Rzuć (sukces i porażka) z dodatnim kosztem Energii modal proponuje Energię lub +X bieżącego Szaleństwa. Koszt porażki według dotychczasowego `outcomeCosts`, zwykle połowa w dół, minimum 1 Energii.
   - `plan` nie blokuje braku Energii, bo można zapłacić Szaleństwem. `cast(...,{voidPayment:'insanity'})` dodaje koszt do `h.insanity` zamiast odejmowania Energii. Pozostałe zasoby płatne normalnie. UI zapisuje postać i odświeża Obłęd.
   - Ostatnia zmiana: przycisk **×** w prawym górnym rogu (`.void-payment-close`) zamyka modal **bez rzutu**, kosztu i odnowienia. Escape również zwraca `cancel`. Status „Anulowano rzut…”. `voidPaymentDialog` zwraca insanity / energy / cancel; obsługa kliknięcia jest async i sprawdza jawnie `payment==='cancel'`.
   - **Znana luka techniczna do uwzględnienia przy kolejnych zgłoszeniach:** wybór Energii przy niewystarczającej Energii nadal pozwala zejść poniżej 0, bo `plan` pomija ten brak dla talentu niezależnie od metody płatności. Aktualny test wręcz oczekuje −3, nie oznacza to poprawnej zasady. Nie przedstawiaj tego jako zamierzonej funkcji. Test nie pokrywa wszystkich kombinacji płatności sukces/porażka. Etykieta aria krzyżyka ma niezręczne „Anuluj — rzucaj bez tego okienka”, title poprawnie mówi o powrocie bez rzutu.

### Główne pliki i testy

- `assets/app.js`: obliczenia/UI, talenty Kapłana, dialog płatności, przyciski rzutu, przepływ końca walki.
- `assets/rzucanie-zdolnosci.js`: koszty/plan/cast, Schizma i Energia z pustki.
- `assets/efekty-zdolnosci.js`: powiązania pasywów, noty Świętego pośpiechu i render przeliczeń; specjalny wpis Świętego pośpiechu używa `links.set`, więc może zastąpić inne linki tego celu — uwaga przy rozbudowie.
- `assets/zdolnosci-pochodzenia.js`: karty z rasy/ścieżki/talentów; `assets/wzory-zdolnosci.js`: parser arytmetyki i tooltipy źródeł; `assets/ui-qol.css`: wyróżnienia/dialog.
- Ostatni przebieg **4/4 PASS**: `priest-talents-5 holy-haste ui-qol cooldowns`. Wcześniej PASS także `schism casting-turns time-passage time-upkeep stardust-action struktura`, testy ekwipunku `accessory-slots dwarf-paladin-passives unequip inventory-weight starting-equipment`.
- `priest-talents-5` ma test UI krzyżyka oraz obliczeń; `holy-haste` karta/oba cele/usunięcie talentu/reload. Testy zawierają parę uproszczeń/historycznych oczekiwań opisanych wyżej — PASS nie zastępuje weryfikacji reguł.
- Nie budowano ani nie publikowano Cloudflare. Tymczasowe skrypty debugujące usunięto. Starsze sekcje niżej są historią i nie powinny cofać opisanych zmian.

## START NOWEJ SESJI — aktualny stan i cel projektu

**Ta sekcja ma pierwszeństwo przed wszystkimi starszymi wpisami poniżej i historycznymi dokumentami statusowymi.** Dalsze sekcje zawierają m.in. nieaktualny koszt Błysku 2 Energii, dawny priorytet Magicznego Ostrza, trzy zakładki zamiast czterech i dawne przenoszenie poprzedniej Broni Duszy do plecaka. Nie przywracaj tych zachowań.

### Co robimy

Rozwijamy polską **kartę postaci do Warcraft RPG v10.1.0**, w `D:\RPG\Filipowy WoW\Warcraft - Karta Bohatera`. Celem jest **maksymalna automatyzacja zasad**: wybór rasy, klasy, ścieżki, perka, talentu, zdolności lub wyposażenia ma automatycznie przyznawać właściwe uprawnienia i darmowe zdolności, dodawać przedmioty do odpowiednich slotów, liczyć Cechy, zasoby, obrażenia i pozostałe zależności. Sam opis nie jest wdrożeniem efektu.

Wyniki mają wskazywać źródło (perk/zdolność/strona podręcznika). Rozpoznane automatyczne premie wyróżniamy na zielono, ręczne korekty ołówkiem na niebiesko; liczba dostępnych reakcji na ostatnie polecenie pozostaje żółta. Zachowuj ręczne korekty i możliwość późniejszych zmian na polecenie użytkownika. Opisy w Bonusach ścieżki powinny odpowiadać oryginalnemu podręcznikowi; nie podmieniaj ich na interpretacje zasad. Efektów warunkowych nie dodawaj bezwarunkowo do stałych statystyk.

Źródłem zasad jest lokalny `Warcraft RPG 10.1.0.pdf` w katalogu głównym projektu oraz jego wbudowany tekst `BOOK.pages` w `assets/podrecznik.js`. Stronę znajduj przez `BOOK.pages.find(p=>p.number===N)`, nie przez indeks tablicy. Nie trzeba pobierać całego PDF ponownie do każdej poprawki.

To aplikacja vanilla HTML/CSS/JS, klasyczne skrypty `defer`, bez bundlera/backendu. Działa również offline z `index.html`. Nie ma repozytorium Git. Nie przepisuj technologii. **Nie buduj ani nie publikuj paczki Cloudflare bez osobnej prośby.**

### Bieżący kierunek

**BIEŻĄCY ZAKRES: EKWIPUNEK, ręczne korekty parametrów i aktualna pomoc.** W tej sesji wdrożono zachowanie masy, przedmioty używalne z ilością, ołówki w „Twojej karcie”, katalog wyrobów z Ksiąg i nową instrukcję użytkownika. Ostatnie polecenie: „Przygotuj handoff”. Nie ma rozpoczętej edycji ani następnego konkretnego wymagania do realizacji — poczekaj na polecenie użytkownika. Druid → Adept Astromancji → Nocne Elfy pozostaje kontekstem, nie poleceniem wznowienia dawnego audytu.

### HANDOFF NA KOLEJNĄ SESJĘ — Ekwipunek, korekty ołówkiem, sklep i pomoc (2026-10-19)

**Ta sekcja zastępuje sprzeczne wpisy poniżej**, zwłaszcza dawną „znaną lukę masy”, dwa typy przedmiotów, pieniądze na górze Ekwipunku, brak korekt parametrów i starą instrukcję. Zapis na wyraźną prośbę użytkownika na końcu sesji. Nie aktualizuj HANDOFF po każdej kolejnej poprawce.

#### Ograniczenia i otoczenie — nadal obowiązują

- Najpierw `AGENTS.md`. Kod/dane/CSS/grafiki w `assets/`, klasyczne skrypty `defer` w jawnej kolejności. Główny `index.html` z `<base href="assets/">` pozostaje w tej samej ścieżce; żadnego przekierowania/iframe. Projekt bez Git.
- Źródło zasad: niezmieniony `Warcraft RPG 10.1.0.pdf` i `BOOK.pages.find(p=>p.number===N)`. Nie zmieniano PDF-a.
- Zachowaj istniejący dropdown „Twoje postacie”, sześć zakładek, Pomoc z `?`, kompaktowy widok, pasek poza Podsumowaniem/Podręcznikiem i brak banera „Automatyczne”. Puste bieżące zasoby = 0; poprawnych wartości nie zerować, ujemne Życie zachować.
- Nie ruszano rzeczywistych zapisów/localStorage gracza. Testy używają odizolowanych profili. Klucz `warcraft-rpg-10.1-local-v1`, historyczne ID i istniejące korekty nie zostały zmienione. Dodano opcjonalne dane masy, ilości i nowych korekt — stary importer może ich nie zachować; preferuj tę samą lub nowszą wersję.
- Leczenie i Osłony pozostają ręczne. Opis przedmiotu nie uruchamia efektu. Nie dodawaj automatyki wytwarzania, zużycia składników, rzutów ani stanów innych postaci bez polecenia.
- Testy: `node narzedzia-pages/regresja.cjs <nazwy bez .test.cjs>`, TEMP/TMP/TMPDIR w `.tmp/testy` na D:. Bez nowych instalacji na C:. **Nie budowano i nie publikowano Cloudflare**; nie rób tego bez osobnej zgody.
- Kopia sprzed UI nadal w `D:\RPG\Filipowy WoW\Kopie karty\Przed zmianami UI 2026-10-19 16-35-52`; nie przywracać samowolnie, nie obejmuje obecnych zmian ani zapisów w przeglądarce.

#### Masa — naprawiony cykl i ostateczna decyzja użytkownika

- `assets/bronie.js` i `assets/ekwipunek.js`: profile mają `weight:0`, walidacja zachowuje nieujemną skończoną masę; brak w dawnych profilach oznacza 0, nie zgadywaną wartość katalogową.
- `assets/bagaz.js:equip`: przenosi zewnętrzne `source.weight` do profilu założonego przedmiotu; wypierane przedmioty wracają z masą ich profilu. `assets/app.js:addUnequipButtons` kopiuje ją przy zdjęciu. Test obejmuje obie dłonie, broń dwuręczną, pancerz, kolejne zdjęcia, wymianę i reload.
- **Pancerz w plecaku zwiększa obciążenie; założony aktywny pancerz nie zwiększa obciążenia, ale zachowuje masę do zdjęcia.** To nowsza decyzja użytkownika, zastępuje pierwszą wersję liczącą masę całego założonego wyposażenia.
- Broń i akcesoria w slotach nadal ważą. `WarcraftInventory.equippedWeight(h)` pomija aktywne pancerze, ale nie akcesoria; wyłączenie premii akcesorium nie usuwa jego masy.
- `calculate`: `totalWeight = pozostała ręczna masa + inventoryWeight + equippedWeight`; rozpiska jest w Obciążeniu. Nie zmieniano ręcznego `h.weight` i nie odtwarzano mas utraconych przed poprawką.

#### Przedmiot Używalny i ilość

- `h.inventory[].type`: dotychczasowe `weapon` / `equipment` oraz nowe **`consumable`**, etykieta **„Przedmiot Używalny”**. `quantity` domyślnie 1, walidacja 0–1 000 000, całkowite; przy 0 rekord zostaje w plecaku.
- Dla używalnych `weight` to masa jednej sztuki, `totalWeight` mnoży ją przez ilość. Dla wcześniejszych typów nadal pojedynczy wpis z dotychczasową masą; nie mnożyć im masy automatycznie przez nowy domyślny licznik.
- Formularz pokazuje nazwę, typ, masę jednej sztuki, ilość, rzadkość i efekt; ukrywa/wyłącza pola broni, pancerza i premii. W plecaku pole ilości oraz −/+, aktualizacja obciążenia i zapis. Wyszukiwanie/filtr obsługuje nowy typ i zapamiętuje filtr.
- Używalnych nie można założyć (brak przycisku i blokada modelu). Zmiana ilości nie aktywuje efektu. Nie migrowano istniejących przedmiotów na nowy typ i nie dodawano automatycznie ekwipunku startowego Czarnoksiężnika.

#### Ołówki w „Twojej karcie”

- **Nowy `assets/edycja-podsumowania.js` / `WarcraftSummaryEdits`**, w HTML po `ui-qol.js`, przed `app.js`; inicjowany przed pierwszym renderem. Dialog `#summaryEditDialog`, `#summaryEditValue`, `#summaryEditReset`; przyciski `[data-summary-edit]`.
- Małe ołówki przy etykietach zasobów/obron i obok ↑/↓ wyników. Edytuje się wartość docelową. Zwykłe parametry zapisują różnicę ponad automatykę, nie nadpisują wcześniejszych `h.bonuses`, `h.armor`, `h.resist`, korekt PO itd. „Usuń korektę” usuwa tę nową warstwę.
- Opcjonalne **`h.summaryEdits`** walidowane przy imporcie: `stat:hp/energy/stamina/preparation/fate/crit/xpRate/speed/move/charge/run/range/throwRange/load/courage`, obrony, reakcje, krytyk, śmierć, blok, `gp`, `threshold`, `extra:<id>`, klucze ataków. Zachować te klucze i stare korekty.
- **Zasób: edycja ołówkiem zmienia maksimum bez odnawiania bieżących punktów.** Dotyczy podstawowych, GP i własnych zasobów (także ze wzorem). Zmniejszenie maksimum własnego zasobu ogranicza bieżący licznik jak wcześniej. Osłona jest wyjątkiem: ręczna bieżąca wartość, nie nowe maksimum.
- Nowe poprawki podstawowych statystyk trafiają do obliczeń przed zależnościami. Końcowe obrony/reakcje/blok/krytyk/próg śmierci i ataki obsługuje `WarcraftSummaryEdits.apply`. `assets/szalenstwo.js` uwzględnia nową korektę progu; `assets/transformacje.js` uwzględnia korektę maksimum GP i ruchów w formach z ustalonym zasięgiem.
- Trafienie ataku ma korektę liczbową. Obrażenia są **jawnym nadpisaniem wyrażenia**, np. `2d6 + 7`, nie bonusem do automatycznie rozwijającego się wzoru; tylko dozwolony zapis kości/liczb, bez wykonywania JS. Klucz ataku zależy od trybu i slotu, a dla form też od hasha nazwy, aby oddzielić formy/ogon. To nie edytor obrażeń wszystkich zaklęć.
- `assets/zasoby-wzory.js` dodaje `extra:<id>` do wyniku wzoru bez przepisywania tokenów. Dla stałego własnego maksimum zapisywana jest nowa wartość i różnica pozwalająca cofnąć korektę.
- Ręczne wyniki niebieskie (`.summary-manual-value`), automatyczne wyróżnienia zielone. **Ostatni wyjątek: `#reactionTotal` zawsze żółty, rozmiar jak inne wartości kolumny**, również przy korekcie. Usunięto tekst „Stały limit na turę — nie licznik pozostałych użyć.”; logika reakcji bez zmian.
- Stary panel `#statBonuses` nadal istnieje w ukrytej sekcji „Umiejętności i modyfikatory” (`uklad.js`). Dawne `h.bonuses` nadal działają. Nie odblokowywano starego panelu — aktualną drogą użytkownika są ołówki i istniejące szczegółowe korekty.

#### Ostateczny układ Ekwipunku i rozszerzony sklep

- Kolejność: **Obciążenie → założone wyposażenie → dłonie → wspólna sekcja plecaka**. W niej lista przedmiotów, **„Inny ekwipunek”** (stare `data-field="equipment"`, zawartość zachowana), następnie **Pieniądze / portfel / „Modyfikuj ilość pieniędzy”** na samym dole.
- **„Kup standardowe przedmioty” obok „+ Dodaj ekwipunek”**, we wrapperze `.inventory-actions` w nagłówku plecaka, nie przy portfelu. Układ tworzą `assets/uklad.js`, `ui-qol.js` i inicjalizacja `handel.js`.
- **Nowy `assets/dane-wytworow.js` / `BOOK_CRAFT_ITEMS`** po `dane-zdolnosci.js`. Dopisuje 120 gotowych wyrobów do istniejącego `SHOP_ITEMS`, nie zastępuje historycznych ID standardowego sklepu.
- Katalog: **42 mikstury (str. 422–425, masa 0,25 j. ze str. 420), 31 wytworów Kucharskiej (27 przepisów + mięso i 3 rodzaje przypraw), 17 przenośnych projektów Technologii (bez 2 wierzchowców), 9 zwojów Inskrypcji**. Dodatkowo m.in. Kamienie Życia/Duszy, Kryształ Many, para Kryształów Komunikacji, Filakterium, Krwawy Fetysz/Zwierciadło, Mech-Plecak, Awaryjny Defibrylator, 4 trucizny Łotra, 7 totemów Moczarów, fiolka krwi Eredara z klasy.
- Wytwory Ksiąg mają źródło i stronę. Tabele mikstur wydzielane według jawnej listy nazw z `BOOK.pages.find`, pozostałe wpisy przepisów/projektów korzystają z istniejącego `ABILITY_DATA`. To katalog przedmiotów, nie zakup zdolności.
- Mikstury, wyroby kucharskie, zwoje, zużywalne totemy/kamienie/fetysz i materiały wybuchowe są `consumable`; Granat, Bomba miedziowa, Mina pełzająca, Boom-bot mają ilość i prawidłową masę jednej sztuki. Flara też zużywalna.
- Technologia: inne urządzenia są obecnie rekordami **Wyposażenia z pełnym opisem**, nie nowym automatycznym silnikiem ich ataków/ładunków. Nie twierdzić, że cała technologia ma wdrożone profile mechaniczne. Zaklinanie istniejącego wyposażenia nie jest katalogowane jako osobny przedmiot.
- **Nazwy Technologii zwykłą wielkością liter**, np. „Ostateczny gnomi scyzoryk”, „Granatnik G08L1N”. Pole `originalName` służy do prezentacji starych katalogowych nazw capslockiem; ID `crafted-<strona>-<slug>` zachowano.
- `handel.js`: tryb **Kup** albo **Dodaj bez opłaty** (`#shopMode`). Zakup płaci z portfela, gratis go nie zmienia. Oba tryby dodają przedmiot bez zakładania i wykonywania efektu. Nie pobierają PU, składników, czasu ani Przygotowania.
- Cena gotowego wyrobu Ksiąg jest **`null`**, nie 0 i nie koszt składników. Przy zakupie trzeba podać cenę uzgodnioną z MG. Brak masy też **`null`** — wymagane jawne uzupełnienie `#shopWeight`, także dla gratisu. Nie zgadywać mas Kucharskiej z kg ani ceny z PU.
- `itemRecord` dla używalnych zachowuje nazwę, `quantity` i masę sztuki; dla starych typów pozostaje dawny zapis zbiorczy „N × nazwa” z masą łączną. Limit zakupów 10 000 sztuk, plecaka 500 wpisów. Opis zapłaty synchronizowany z kopiami profilu przed zapisem.
- Nie dodajemy wierzchowców/pojazdów do plecaka. Projekty Motorower i Mega gorący pręt nie są w nowym katalogu; dawne pozycje `standard-107` i `standard-108` zachowane w danych, ale wyłączone z wyboru i `itemRecord`. Nie usuwano graczowi dawnych pojazdów ani zbroi dla wierzchowców.

#### Opisy przedmiotów i bezpieczeństwo zapisów

- `WarcraftInventory.effectsHTML` w `assets/bagaz.js`: bezpieczne escapowanie tekstu, zamiana prywatnych glifów PDF na listy `ul/ol`, obsługa dalszych linii punktu i nagłówków. Używane w sklepie, plecaku i podglądach wyposażenia; style w `assets/handel.css`.
- `WarcraftTrade.itemName/itemEffects` poprawiają **wyłącznie prezentację** dawnych kanonicznych nazw/nagłówków Technologii, jeśli opis zawiera jej źródło. Nowe zakupy dostają już poprawną nazwę. Nie nadpisywano starych ręcznych nazw/opisów w zapisach. Pola edycji zachowują oryginalny tekst.

#### Pomoc dla użytkownika strony Cloudflare — najnowszy stan

- Zaktualizowano treść `#help` w głównym `index.html`: zakładki, dropdown, kompakt, pasek zasobów, ołówki/kolory, ręczne leczenie/Osłony, PU, awans, zdolności i upływ czasu, wyposażenie/masa/ilość, portfel/sklep, podpowiedzi i źródła. Usunięto „BEZ KODOWANIA. BEZ SERWERA.”.
- Instrukcja opisuje aplikację użytkowaną **w przeglądarce pod adresem wdrożenia Cloudflare**, nie wymaga od endusera pobierania paczki/otwierania index.html. Nie obiecuje pracy wdrożenia offline; do wczytania strony potrzebny internet.
- Na ostatnie polecenie **usunięto pierwsze dwa zdania**: „Otwórz otrzymany adres…” i „Aplikacja jest udostępniana przez Cloudflare; nie musisz…”. Pierwszy akapit zaczyna się teraz od **„Do wczytania strony potrzebujesz połączenia z internetem.”** Nie przywracaj tego wstępu.
- Ostateczna kolejność nagłówków na górze: **Jak uruchomić? → Automatyczny zapis na Twoim urządzeniu → Opcjonalna kopia zapasowa → Zmiana komputera, telefonu lub przeglądarki → Pierwsza postać**; następnie pozostała pomoc.
- Wprost opisano: dane i preferencje lokalnie w przeglądarce/profilu dla danego adresu, Cloudflare hostuje aplikację, nie synchronizuje kart. Czyszczenie danych/tryb prywatny/zmiana domeny to ryzyko utraty dostępu do zapisów. Regularne kopie JSON.
- Przenoszenie: eksport **każdej postaci osobno**, przeniesienie pliku, import na nowym urządzeniu. Import tworzy nową kopię, nie scala ani nie synchronizuje zmian. Wygląd/ulubione nie są eksportowane.
- Użytkownik zapytał o przeniesienie z lokalnego `index.html` do Cloudflare: odpowiedź **tak, przez Eksport → Import**, ta sama lub nowsza wersja aplikacji. Nie przeprowadzano migracji jego rzeczywistych danych ani testu produkcyjnego wdrożenia.
- Pozostałe instrukcje w `dokumentacja/` i plik startowy mogą zawierać starsze opisy; w tej sesji aktualizowana była pomoc w aplikacji i ten handoff, nie wszystkie dokumenty.

#### Testy, ograniczenia i następna sesja

- Nowe testy: **`inventory-weight`, `consumables`, `summary-edits`, `book-crafting-shop`, `help-current`** w `narzedzia-pages/`.
- **Końcowa weryfikacja po wszystkich zmianach: 8/8 PASS**:
  `node narzedzia-pages/regresja.cjs inventory-weight consumables summary-edits book-crafting-shop help-current ui-qol struktura unequip`
- Testy obejmują m.in. masę pancerza po zdjęciu/reloadzie/wymianie, ilości/0, zachowanie starych danych, ołówki bez regeneracji, GP/własne wzory, reset/anulowanie, import/walidację, katalog/klasyfikację, ceny/masy nieznane, zakupy płatne i gratis, brak wierzchowców, punktory/escapowanie i stabilne ID, układ pomocy, widok 390 px i działanie file:// oraz HTTP.
- Wcześniej w tej sesji przeszły także: `weapon-effects`, `dwarf-paladin-passives`, `forge-cleric`, `forge-exchange-warning`, `summary-layout`, `summary-customization`, `resource-formulas`, `resource-zero`, `transformations`, `transformations-ui`, `insanity`, `compact-view`, `blink-protection`, `casting-turns`, `resources`. Nie jest to pełna regresja całej aplikacji na końcowym stanie.
- `resources` początkowo nie znalazł Playwright. Bez instalacji przeszedł przez runner z PowerShell:
  `$env:NODE_PATH='C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools\node_modules'; node narzedzia-pages/regresja.cjs resources`
- **`character-menu` w tej sesji nie przeszedł**: popup postaci zasłonił `#compactView` i przechwycił kliknięcie. Nie poprawiano ani nie wyciszano asercji i nie potwierdzono ponownego przejścia. Historyczne `mage-talents` („arcane regeneration”) i `character-progress` nie są potwierdzone jako naprawione.
- Ograniczenia audytu: masa i nowe ołówki mają testy celowane, nie każdą interakcję klas/perków. Przy dalszej pracy sprawdzić zmiany własnego zasobu **na przemian ołówkiem i starym edytorem wzoru/maksimum**. Nie deklarować pełnego pokrycia.
- Obciążenie w transformacji wymaga osobnego uzgodnienia/testu: `WarcraftTransformations.calculationHero` dla form bez wyposażenia używa pustych kopii dłoni/pancerza, a `calculate` z nich liczy `equippedWeight`. Nie zmieniano zasad masy przemienionego ekwipunku; bez polecenia nie rozstrzygać nowej mechaniki.
- Nie ma polecenia budowy/publikacji ani kolejnego zadania mechanicznego. **Poczekaj na wymagania użytkownika.**

#### Prompt startowy następnej sesji

> Przeczytaj AGENTS.md i początek HANDOFF.md, zwłaszcza „Ekwipunek, korekty ołówkiem, sklep i pomoc (2026-10-19)”. Zachowaj obecny UI i dane gracza. Masa pancerza liczy się w plecaku, nie przy noszeniu, ale jest zachowywana do zdjęcia. Przedmioty używalne mają ilość i masę sztuki. Ołówki zmieniają maksimum zasobów bez regeneracji; nowe korekty są osobno w summaryEdits, na niebiesko, z żółtym wyjątkiem reakcji. Sklep ma wyroby Ksiąg, zakup lub dodanie bez opłaty, bez wierzchowców i bez automatycznego craftingu. Pomoc opisuje lokalne zapisy w przeglądarce Cloudflare i transfer Eksport/Import. Kod w assets/, index.html i base assets/ zostają. PDF 10.1.0 i BOOK.pages.find to źródło zasad. Nie ruszaj zapisów/localStorage, historycznych ID i starych korekt; leczenie i Osłony ręczne. Testy przez regresja.cjs z temp na D:, bez instalacji na C:. Nie buduj/publikuj Cloudflare ani nie aktualizuj ponownie HANDOFF bez osobnej prośby. Następne zadanie poda użytkownik.

---

### HISTORYCZNY HANDOFF — Ekwipunek, nowy układ folderów i UI

**Wpis historyczny: w razie sprzeczności obowiązuje nowsza sekcja „Ekwipunek, korekty ołówkiem, sklep i pomoc” powyżej.** Poniżej zachowano kontekst organizacji projektu i poprzedniej sesji.

#### Organizacja projektu — buduj dalej w tych folderach

- Najpierw przeczytaj `AGENTS.md`. Wszystkie skrypty aplikacji, dane, CSS i grafiki są w **`assets/`**. Dawne odwołania w tym handoffie do `app.js`, `bagaz.js` itd. oznaczają teraz `assets/app.js`, `assets/bagaz.js` itd.
- **`index.html` pozostaje w katalogu głównym**, bez przekierowania i iframe; zachowano adres otwierania i klucz zapisu `warcraft-rpg-10.1-local-v1`. HTML ma **`<base href="assets/">`**. Relatywne adresy skryptów/obrazków oraz odnośniki PDF uwzględniają ten base. Nie przenoś samego index.html do innego folderu.
- PDF pozostał w katalogu głównym. Próba przeniesienia była blokowana przez inny proces; nie zamykano go ani nie usuwano podręcznika. Oryginalny plik nie został zmieniony.
- Dokumentacja: **`dokumentacja/`**; wszystkie dawne `*-STATUS.md` i `*-AUDYT.md`: **`dokumentacja/audyty/`**. Instrukcja użytkownika: główny `ZACZNIJ TUTAJ.txt`; starsza szczegółowa: `dokumentacja/INSTRUKCJA-SZCZEGOLOWA.txt` (zawiera historyczne opisy). Aktualna mapa UI: **`dokumentacja/ZMIANY-UI.md`**.
- Narzędzia nadal w `narzedzia-pages/` i `narzedzia-aktualizacji/`. `narzedzia-pages/sciezki.cjs` udostępnia `assetFile(app,name)` z obsługą nowego i starego układu. Dostosowano preview, build i aktualizator oraz testy używające bezpośrednio plików źródłowych. **Nie budowano ani nie publikowano Cloudflare.**
- Bez instalacji nowych zależności. Testy uruchamiaj przez **`node narzedzia-pages/regresja.cjs <nazwy bez .test.cjs>`**. Uruchamiacz ustawia TEMP/TMP/TMPDIR na **`.tmp/testy/` w projekcie na D:**; uruchamia sekwencyjnie, bez budowania paczek przy jawnie podanych testach UI/mechanik. Nie uruchamiaj testów pakowania bez osobnej zgody na budowanie.
- Użytkownik ma mało miejsca na C:. W chwili pomiaru było ok. 874 MiB wolnego; istniejące narzędzia PDF/Playwright ok. 108 MiB, przeglądarki Playwright ok. 718 MiB. Niczego stamtąd nie usuwano. Testy nadal czytają istniejący Playwright z C:, ale ich pliki tymczasowe kierujemy na D:. OpenCode i zwykły profil przeglądarki mogą niezależnie zapisywać na C: — nie obiecuj całkowitego braku takich zapisów.

#### Kopia sprzed zmian interfejsu

Na prośbę użytkownika **przed zmianami UI** wykonano pełną kopię 163 plików (bez `.tmp`), zweryfikowaną SHA-256:

`D:\RPG\Filipowy WoW\Kopie karty\Przed zmianami UI 2026-10-19 16-35-52`

W kopii jest **`PRZYWROCENIE.txt`**. Kopia obejmuje projekt po porządkach folderów, ale przed dodaniem nowego UI. Nie jest bieżącą wersją i nie obejmuje kart zapisanych w przeglądarce. Przywracanie na życzenie użytkownika do pierwotnej ścieżki; najpierw zabezpieczyć nowszy projekt i eksporty. **Nie przywracaj kopii samodzielnie podczas pracy nad ekwipunkiem.**

#### Ostateczny stan UI — zachowaj

1. **Jeden dropdown „Twoje postacie”** w nagłówku, w stylu wcześniejszego menu „Nowe postacie”. Pokazuje bieżącą nazwę/poziom/rasę/klasę/ścieżkę. Kliknięcie nazwy w rozwinięciu zmienia aktywną kartę; osobne checkboxy zaznaczają jedną lub wiele postaci do operacji grupowych. W tym samym menu są **Powiel zaznaczone / Usuń zaznaczone / Stwórz nową postać**. Nie przywracaj osobnego menu „Nowe postacie” ani dawnych trzech luźnych przycisków.
   - Technicznie `#heroSelect` jest ukryty i pozostaje synchronizatorem istniejącego wyboru; widoczny dropdown to `#characterActionsMenu`, `#characterPickerSummary`, `#characterActionChoices`, `[data-switch-character]` i `[data-character-action-id]`.
   - Brak zaznaczeń blokuje powielanie/usuwanie. Usuwanie ma jedno potwierdzenie z nazwami; anulowanie nic nie zmienia. Usuwanie nieaktywnej karty nie przełącza bieżącej. Usunięcie wszystkich pozostawia nową postać. Powielanie nadaje nowe ID i zachowuje dane/zasoby/wzory.
2. Zakładki **Podsumowanie / Cechy / Umiejętności / Ekwipunek / Zdolności / Podręcznik**. Przycisk **Widok kompaktowy** jest po prawej w **tym samym rzędzie**, poza semantyczną listą zakładek. Wrapper `.character-navigation`.
3. Podręcznik jest przeniesiony do zakładek karty: `#book` wewnątrz `.character-pages`, ma `.character-page`, już nie `.tab`. `tab('book')` otwiera kartę i `characterTab('book')`; dotychczasowe linki do stron i wyszukiwanie działają. „← Wróć do postaci” prowadzi do Podsumowania. **W lewym menu nie ma przejścia do podręcznika.**
4. Uchwyt lewego menu nazywa się **„Pomoc”**, ma wyśrodkowane **`?`** zamiast strzałki, również po rozwinięciu. `#menuToggle`, `.menu-help-icon`, `#menuSectionLabel`. Rozwijanie i zwijanie nadal działa; aktualizują się aria-expanded i etykiety Rozwiń/Zwiń pomoc. Usunięto dawny MutationObserver przywracający tekst uchwytu.
5. Pasek **`#combatBar`** pokazuje Życie, Energię/Gniew, Kondycję, Przygotowanie, Przeznaczenie, GP (gdy dostępne) i wszystkie własne zasoby, oraz turę / Przyjmij obrażenia / Następna tura. **Ukryty w Podsumowaniu i Podręczniku.** Licznik przenosi do istniejącego pola edycji w Podsumowaniu; akcje wywołują oryginalne przyciski, nie drugi silnik. Przy wielu licznikach ich obszar przewija się w pasku.
6. **Posiadane zdolności są pierwsze.** Katalog pozostaje poniżej na tej samej stronie, bez nowej podzakładki. Zachowane Bierne/Aktywne/Glify/Wzmocnienia, warunkowa widoczność, ograniczenia i para sukces/porażka.
7. Ulubione ★, wyszukiwanie posiadanych i filtr ulubionych; skrót rzeczywistych kosztów/akcji/zasięgu/wartości, jawny licznik odnowienia; źródła i historia w szczegółach. **Nieaktywne nie są automatycznie ukrywane.** Przygaszone przyciski cooldownu nadal pozwalają na uzgodniony wyjątek MG.
8. Panel aktywnych i oczekujących efektów czyta istniejący stan: nie wdraża brakujących mechanik, nie leczy, nie wykonuje rzutów i nie prowadzi stanów cudzych celów. Uwzględnia m.in. czasowe efekty, premie Druida/Materii, podtrzymanie form, krytyk Ognistego Pocisku i oczekujące pytania o trafienie. Zachowane pytanie reakcji i ręczne zgłoszenia.
9. **Ekwipunek: pieniądze/obciążenie → założone wyposażenie i dłonie → plecak.** Plecak ma wyszukiwanie po nazwie/efekcie i filtr rodzaju. To porządki UI, nie naprawa obciążenia przy przekładaniu przedmiotów.
10. **Widok kompaktowy ma robić wyraźną różnicę:** znacznie ciaśniejsze nagłówki, karty, formularze i tabele. Od 1100 px dwie kolumny posiadanych zdolności; parametry i przyciski obok siebie. Na telefonie jedna kolumna, przyciski rzucania minimum 40 px. Niczego nie ukrywamy. W scenariuszu testowym lista skróciła się o 51% na 1440 px i 19% na 390 px — to pomiar scenariusza, nie gwarancja dla każdej postaci.
11. Podpowiedzi nadal po sekundzie, dodatkowo kliknięcie / Enter / Spacja przypina opis. Zamknięcie przyciskiem lub Escape. Działa na dotyku. `assets/podpowiedzi.js`; stan pinned, klasa `.is-pinned`.
12. **Usunięto z `index.html` cały baner „Automatyczne: Cechy i rangi startowe…”** na ostatnie polecenie. Nie przywracaj go. Ta ostatnia zmiana była tylko usunięciem jednego div; po niej nie uruchamiano ponownie regresji.

#### Zasoby — najnowsze polecenie użytkownika

- **Puste lub brakujące bieżące zasoby mają 0, nie pusty string.** Walidacja/import wypełniają tak hp/energy/stamina/preparation/fate oraz własne liczniki. Istniejących poprawnych liczb nie nadpisujemy; ujemne Życie zachowane.
- Wyczyścienie bieżącego pola zapisuje 0; po wyjściu z pola widać 0. Dotyczy także własnych zasobów. Maksimum własnego zasobu ma wcześniejsze zasady i walidację.
- **Nowo tworzona postać nadal zaczyna z pełnymi zasobami** (`fresh()`), zgodnie z wcześniejszym wdrożeniem. Zmiana dotyczy pustych/brakujących wartości i edycji, nie zerowania poprawnych kart czy zmiany reguły tworzenia. `fresh(false)` to pomocniczy szablon walidacji; nie traktować jego dawnych pustych pól jako docelowego widoku.

#### Warstwa UI i rozmiar

- **`assets/ui-qol.js` / `WarcraftUI`**, **`assets/ui-qol.css`**: prezentacja, preferencje, dropdown postaci, pasek, filtry. Kolejność w HTML: `uklad.js` → `ui-qol.js` → `app.js`.
- `app.js` inicjuje UI po setupach, przed pierwszym renderem. `prepare/restoreFilters/abilities/refresh/visibility` współpracują z istniejącymi rendererami. `init` dostaje `hero` i `characters:()=>state.heroes`. Zdarzenia mechaniczne nie są wywoływane z obliczeń ani renderowania UI.
- Preferencje są osobno pod **`warcraft-ui-qol-v1:<id>`**: ulubione, filtry, wyszukiwania, rozwinięcia opisów i tryb kompaktowy. **Nie zmieniono formatu eksportu postaci; te preferencje nie są eksportowane.** Nie zmieniaj głównego klucza zapisu.
- Stany szczegółów zapisują się także przed domyślnym toggle, aby zamknięcie + natychmiastowy reload nie gubiły wyboru. Zakładki Bierne/Aktywne nie są dodatkowo zapamiętywane po przeładowaniu — zachowano dotychczasową domyślną Aktywne.
- Bez bibliotek, pobierania fontów i animowanych grafik. Przejścia CSS, podświetlenie zmian zasobów i obsługa `prefers-reduced-motion`. Pierwszy etap UI dodał ok. 22 KiB; później doszły dalsze poprawki. Wcześniejszy pomiar źródeł assets+HTML: ok. 6 MiB; historyczny ZIP v14 ok. 1,87 MiB nie jest pomiarem bieżącej paczki. Limit 25 MiB narzędzia dotyczy pojedynczego pliku. Nie buduj nowej paczki tylko do pomiaru bez zgody.

#### Następny temat: ekwipunek — mapa i ograniczenia

- **`assets/bagaz.js` / `WarcraftInventory`**: `fresh`, `validate`, `totalWeight`, `equip(h,id,hand)`; rekordy `h.inventory` (maks. 500), typ weapon/equipment, slot, rarity, effects, weight i kopia profilu weapon/armor.
- **`assets/ekwipunek.js`**: sloty pancerza/akcesoriów, walidacja, aktywność, premie i liczenie magicznych przedmiotów.
- **`assets/bronie.js`**, **`assets/efekty-broni.js`**: katalog, dłonie/uchwyt, blokowanie drugiej dłoni, parametry ataków i modyfikacje.
- **`assets/app.js`**: `addUnequipButtons`, `renderInventory`, formularz przedmiotu, obsługa Załóż/Zdejmij, `renderArmor/renderHands/updateHands`, obciążenie i `calculate`.
- **`assets/handel.js`**, **`assets/dane-sklepu.js`**: portfel i sklep; zakup płaci i dodaje rekord do bagażu. Usunięcie przedmiotu nie jest sprzedażą.
- **`assets/kleryk-kuzni.js`**: wyjątki Broni Duszy i Wzmocnienia Kuźni. Nie cofać reguły: wybór nowej Broni Duszy usuwa poprzednią i jej kopie z plecaka; zwykłe zdjęcie pozwala ją ponownie założyć. Pozostałe przedmioty przy wymianie zachowujemy.
- **Załóż/Zdejmij zachowują parametry, rzadkość, premie i opis efektów.** Zajęte sloty wracają do plecaka po potwierdzeniu. Broń dwuręczna zwalnia obie dłonie. Akcesoria są aktywowane. Przedmiot nie ma pozostać naraz w slocie i plecaku. Ręczne korekty i dane historyczne zachować.
- **Znana luka: masa nie ma pełnego cyklu między plecakiem a slotami.** `bagaz.js:equip` kopiuje weapon/armor bez przeniesienia zewnętrznego `source.weight`, a odkładane rekordy startują od `fresh().weight=0`. Sloty nie mają równoważnego zachowania masy. Potwierdzono to przez odczyt kodu, **nie naprawiono w tej sesji**. Nie twierdzić, że obciążenie po zakładaniu/zdejmowaniu jest kompletne; przy audycie sprawdzić też `addUnequipButtons`, sklep, przedmioty dwuręczne i cofanie.
- Tekst `effects` jest opisem, nie dowolnym wykonywanym kodem. Faktyczne wytwarzanie/nakładanie Wzmocnień, pył, ładunki i część efektów nadal ręczne; nie rozszerzać bez uzgodnienia. Nie naliczać efektów warunkowych bezwarunkowo i nie usuwać graczowi zapisanych przedmiotów przy transformacji.
- Na początek ekwipunku przeczytaj reguły właściwe dla planowanej zmiany w `BOOK.pages.find(...)` i obecny kod. Użytkownik nie wskazał jeszcze konkretnego ulepszenia ekwipunku — nie traktuj tej mapy jako zgody na automatyczną przebudowę wszystkich mechanik.

#### Testy i faktyczny stan regresji

- Nowe testy: `ui-qol`, `struktura`, `compact-view`, `book-tab`, `character-menu`, `resource-zero` w `narzedzia-pages/`. Przeszły przy opisanych zmianach. Scenariusze obejmują też 390 px, tryb ograniczonego ruchu, import/walidację, nawigację, preferencje i brak zmian danych postaci przez sam wygląd.
- Po ostatnim scaleniu dropdownów przeszły **`character-menu`, `ui-qol`, `book-tab`, `resource-formulas`, `compact-view`**. Ten ostatni doprecyzowano: powrót wysokości z tolerancją poniżej 1 px (zaokrąglenia subpikselowe), bez osłabiania warunku zagęszczenia ≥30% na desktopowym scenariuszu.
- Przed scaleniem dropdownów przeszły też **`resources` z `--deps`**, `resource-zero`; po zmianach UI m.in. `unequip`, `weapon-effects`, `summary-layout`, `summary-customization`, `owned-tabs`, `casting-turns`, `casting-outcomes`, `cooldowns`, `transformations`, `transformations-ui`, `blink-protection`, `druid-reactions`, `druid-corrections`, `druid-audit`, `druid-audit-ui`, `time-passage`, `time-upkeep`, `stardust-action`, `astromancy`, `astromancy-discharge`, `ability-effects`, `acquisition-warning`, `talents`, `all-specializations`, `book-access-refunds`, `disabled-purchases`, `dwarf-paladin-passives`, `forge-casting-history`, `forge-cleric`, `forge-exchange-warning`, `insanity`, `magic-blade-audit`. **Nie jest to pełna regresja po ostatniej zmianie.**
- `resources` i `resource-formulas` testowo otwierają teraz menu przed kliknięciem Nowa/Powiel. Test `resources` dostosowano do zatwierdzonego 0 zamiast pustych bieżących zasobów. `ability-effects` uwzględnia zapamiętane rozwinięcia opisów. Nie zmieniano reguł w celu zadowolenia tych testów.
- **`mage-talents.test.cjs` nie przechodzi asercji „arcane regeneration”. Potwierdzono identyczną awarię na kopii sprzed UI.** Nie naprawiano mechaniki Maga. Historyczna awaria `character-progress` z niższych sekcji również nie została potwierdzona jako naprawiona.
- Dla ekwipunku zacznij od: `node narzedzia-pages/regresja.cjs unequip weapon-effects dwarf-paladin-passives forge-cleric ui-qol character-menu`. Starszy `resources`: `node narzedzia-pages/resources.test.cjs --deps C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools`, z TEMP/TMP ustawionymi na D:.

#### Prompt startowy

> Przeczytaj AGENTS.md i początek HANDOFF.md, sekcję „Ekwipunek, nowy układ folderów i UI”. Kontynuujemy EKWIPUNEK; konkretne wymagania wynikną z następnego polecenia użytkownika. Kod jest w assets/, index.html z base assets/ pozostaje na miejscu. Zachowaj nowy UI: jeden dropdown Twoje postacie z wyborem karty i grupowymi akcjami, zakładkę Podręcznik, przycisk Pomoc z ?, kompaktowy widok, pasek zasobów poza Podsumowaniem/Podręcznikiem, brak banera Automatyczne. Puste bieżące zasoby = 0, poprawnych wartości nie resetuj. Sprawdź Załóż/Zdejmij i znaną lukę zachowania masy, ale nie przebudowuj mechanik bez polecenia. Źródło zasad to Warcraft RPG 10.1.0, PDF i BOOK.pages.find. Nie ruszaj zapisów/localStorage gracza, nie zmieniaj historycznych ID i ręcznych korekt; leczenie i Osłony pozostają ręczne. Kopia sprzed UI jest na D: w Kopie karty. Testy kieruj do .tmp/testy na D:, bez nowych instalacji na C:. Nie buduj ani nie publikuj Cloudflare bez osobnej prośby. Nie aktualizuj HANDOFF ponownie bez wyraźnej prośby na koniec sesji.

---

### HANDOFF NA KOLEJNĄ SESJĘ — Upływ czasu i Materia międzygwiezdna

**Ta sekcja zastępuje sprzeczne historyczne ustalenia niżej.** Ostatnie żądanie wykonane: jedna aktywna Materia międzygwiezdna, cztery wybory w oknie użycia, koszty GP i automatyczne odzyskanie Punktu Przeznaczenia. Wcześniej wdrożono uzgodnione poprawki po przeglądzie mechanik, Upływ czasu i warunkową Ochronę po Błysku. Nie ma rozpoczętej edycji do dokończenia. Nie twierdzić, że cała klasa/ścieżka jest już zautomatyzowana.

#### Sposób współpracy — ważne

- **HANDOFF.md aktualizować dopiero na wyraźną prośbę użytkownika, na koniec sesji.** Ten wpis powstał na taką prośbę. Nie dopisuj dziennika po każdej zmianie.
- Użytkownik chce review i konkretne pytania o niejasne mechaniki („grilluj mnie”), nie samowolne rozstrzyganie. Zakres review: **Druid / Adept Astromancji i powiązane rzucanie/statystyki**. Priorytet: poprawność, mniej duplikacji i prostszy kod, nie ryzykowny cache ani przebudowa aplikacji.
- Jeśli zatwierdzone działanie już jest poprawne, nie wprowadzaj pozornych zmian. Nie wybieraj za gracza podrasy/perków.

#### Dwa nierozstrzygnięte pytania — wrócić do użytkownika

1. **Pytanie 4: Naturalna korelacja.** Czy premia zużywa się przy wykonaniu ataku podstawowego, dopiero trafieniu, czy zadaniu obrażeń? Użytkownik odłożył odpowiedź i zażądał powrotu do pytania w przyszłości. Zachowano dotychczasowy przycisk zgłoszenia ataku, który zużywa premię. Nie łącz go samowolnie z nowym popupem reakcji. TODO przy `WarcraftDruid.event`.
2. **Pytanie 5: Równowaga świata.** Czy oczekująca premia przepada po porażce rzucenia następnego właściwego promienia? Również odłożone. Zachowano dotychczasowe zużycie/zastąpienie dopiero po udanym rzuceniu. TODO przy `WarcraftDruid.onCast`.

#### Zatwierdzone zasady i rzeczywiste wdrożenie

**Błysk / Ochrona**
- Migoczący na horyzoncie daje +5 Ochrony **dopiero po udanym Błysku**, do początku kolejnej własnej tury. Premia dodaje się do ręcznej Ochrony (3 + 5 = 8), nie nadpisuje `h.protection`.
- Odznaczenie perka/zmiana ścieżki tylko wyłącza premię: przywrócenie perka w tej samej turze przywraca efekt bez kolejnego Błysku. Nie kasować markera przy takim przełączeniu.

**Rzucanie i trafienie**
- Sukces to udane rzucenie, nie trafienie. Na potrzeby tej karty **trafienie i zadanie obrażeń to jedno zdarzenie**; nie badamy Pancerza/Osłony/odporności przeciwnika. Przy wielu celach wystarcza co najmniej jeden trafiony.
- Gdy ofensywna zdolność ma istotny efekt trafienia (własny lub z innego źródła), okno pyta dokładnie: **„Czy akcja została zniweczona reakcją?”**. Wyłącznie **Tak / Nie**, Escape nie zamyka. **Tak = zniweczona, brak efektów trafienia; Nie = trafienie**. Bez pytań dla leczenia/przywołań/wzmocnień ani nieistotnych ofensywnych rzutów.
- `pending-hit:<id>` w `castingTurns.uses` zachowuje pytanie po zapisie/przeładowaniu. Koszt i akcję płacimy przy rzuceniu, nie drugi raz przy odpowiedzi.
- Wdrożono Kompost po potwierdzonym trafieniu: +3 następnego leczenia lub +1 obszarowego, bez kumulacji; bonus w rzeczywistym opisie. Ulotna materia daje +1 GP po potwierdzonym ataku podstawowym w formie zwierzęcej. Osobne zgłoszenie ataku podstawowego jest widoczne, gdy ma znaczenie dla Kompostu/Ulotnej materii. Nie zużywa automatycznie Naturalnej korelacji (otwarte pytanie 4).
- **Nie tworzyć silnika obrażeń w czasie ani nie zliczać ich kolejnych instancji.** Nie śledzimy stanów sojuszników/przeciwników na tej karcie.

**Upływ czasu**
- Przy posiadanych zdolnościach jest sekcja **Upływ czasu**, `#timePassage`: **Następna tura** (`#nextCastingTurn`) oraz **Koniec walki** (`#endCombat`). Następna tura to początek kolejnej własnej tury postaci. **1 tura = 6 sekund; 1 minuta = 10 tur**.
- Koniec walki otwiera `#endCombatDialog`, osobne godziny/minuty. Czas każdego zgłoszenia dotyczy osobnej zakończonej walki: **nie sumujemy np. dwóch zgłoszeń po 1 minucie do progu 10 minut**. Użycia/cooldowny przesuwają się o odpowiednią liczbę tur; parser rozpoznaje również „raz na minutę / N minut / godzinę”.
- Koniec walki usuwa premie kolejnej akcji: Naturalna korelacja, obie synergie Równowagi świata, Gwiezdne Wpływy, premia wyjścia z Ukrycia, Skupienie, Kompost, obie oczekujące premie Materii. Krótkie efekty czasowe wygasają według podanego czasu, a nie automatycznie przy samym końcu walki.
- Puste oba pola przy trwających efektach tur wywołują potwierdzenie kontynuacji. Jawne 0 to podany czas. GP zerowane dopiero przy zadeklarowanych **co najmniej 10 minutach**. Stary jawny przycisk zerowania po 10 minutach również pozostaje.
- Naturalna regeneracja **+1 Energii na turę do maksimum**, również za zadeklarowany czas po walce. Nie odnawia Życia/Kondycji/Przygotowania/Przeznaczenia. Nie dodaje regeneracji Gniewu Wojownika.
- Kontrolka **Wstrzymana bazowa regeneracja Energii** (np. Mówca zwierząt) zapisuje `state:no-energy-regeneration`. Blokuje tylko naturalne +1, nie Symbiozę/Nasycenie. Nie deklarować pełnego automatycznego silnika wszystkich zdolności blokujących regenerację: kontrolka jest jawna/ręczna.
- Kolejność: efekty/koszty **końca obecnej tury** → Nasycenie za tę turę → zmiana numeru i wygaśnięcia → regeneracja początku nowej tury → koszty **początku nowej tury**. Nasycenie `floor(wydatki/4)`, bez przenoszenia reszty między turami.
- Koszt końca tury liczy się do jej wydatków; początku nowej — do nowej. Diabłozaur: 3 Kondycji + 1 Energii na początku; Wiwerna: 1 Energii na końcu. Pobieramy przy kliknięciu. Brak któregokolwiek zasobu: komunikat, zakończenie formy i **zero częściowej płatności**.
- Po walce płatne formy nie kończą się tylko dlatego, że skończyła się walka. Rozliczamy koszty, regenerację i wygasanie za podany czas. **Bez bojowego przyrostu GP**. Dłuższe stabilne okresy rozliczane są zbiorczo, bez tysięcy identycznych przeliczeń.

**Życie, leczenie, Osłony i pozostałe poprawki**
- Wejście w formę: bieżące Życie zwiększa się o dodatnią różnicę maksimów. Przy każdej zmianie/powrocie **bieżące Życie ograniczamy do nowego maksimum**. To ostateczna decyzja użytkownika, zastępująca chwilowe ustalenie o pozostawianiu Życia ponad maksimum.
- Leczenie i Osłony **użytkownik wpisuje ręcznie**. Nie dodawać ich automatycznie i nie robić przycisku rzutu. Wyjątek zmian Życia przy transformacji powyżej jest osobno zatwierdzony. Zwroty Energii i Punkt Przeznaczenia z Materii są obsługiwane zgodnie z własnymi zasadami.
- Dzika Regeneracja: śledzenie trzech kolejnych początków tur i przypomnienia, **bez automatycznego leczenia**. Nie leczy w turze rzucenia. Koniec walki przypomina o trwającym efekcie; gracz sam ewentualnie wpisuje leczenie. Dzikie Odnowienie: koszt Regeneracji 0, typ stan i znacznik do wyjścia z formy zwierzęcej/utraty przytomności; nadal tylko ręczne leczenie. Tarcza Żywej Kory ma licznik i przypomnienie wygaśnięcia; nie kasujemy cudzej/nieoznaczonej ręcznej Osłony.
- Żelaznokora skóra: **jedno zgłoszenie dodatnich obrażeń = +1 Pancerza, maks. +2**, także gdy całość pochłonęły Pancerz/Osłona, dowolny rodzaj obrażeń. Premia dopiero po rozliczeniu zgłoszenia, nie redukuje właśnie przyjętych obrażeń. Wygasa na początku kolejnej tury.
- Gwiezdne Wpływy wzmacniają i zużywają się tylko przy zdolnościach z zasięgiem w jednostkach; nie dotyk, nie rozbłysk, nie działanie tylko na rzucającego. Rzut niekwalifikującej zdolności zachowuje premię. Wdrożono pola Zasięg / Zasięg skoku / Zasięg doskoku.
- Symbioza: jeden wspólny rzut, Druid odzyskuje Energię **raz na rzucenie**, nawet ze Strefą Orzeźwienia. Sojuszników nie edytujemy. Naturalna korelacja również daje jedną premię, nie premię za każdego sojusznika.
- Wyjątki akcji: Tarcza Żywej Kory obok innej niedarmowej (obie kolejności); Sadzonki do dwóch użyć w turze, bez trzeciego. Zachowano Niebieski Gniew i Inne. Nie traktować tego jako pełnego ogólnego parsera wszystkich wyjątków całego PDF.
- GP za udane aktywne Równowagi/Mocy Tajemnych, **także darmowe**; reakcja przeciwnika nie odbiera GP. Porażka nie jest rzuceniem i nie daje GP. Przyrost zwierzęcej formy działa również w turze wejścia w formę.

#### Ostatnie wdrożenie: Materia międzygwiezdna (str. 134)

- **Jedna zdolność w Aktywnych**, dotychczasowe historyczne ID pochodzenia zachowane; `stardustAction:true`, typ **Inne**, czas **darmowe**, wspólny limit **raz na turę dla wszystkich czterech opcji**. Nie zużywa wspólnego slotu niedarmowych zdolności. Przycisk „Użyj — wybierz efekt”, okno `#stardustActionDialog`. Zamknięcie/anulowanie nic nie kosztuje.
- 2 GP: następna zdolność lecząca +1d4+1 Życia. **Użytkownik jawnie zatwierdził kumulację:** ponowienia w kolejnych turach przed zużyciem sumują się, np. +2d4+2. Wszystkie zgromadzone premie zużywa następna udanie rzucona zdolność lecząca. Parametry są zielone, lecz samego leczenia nie dopisujemy do Życia.
- 2 GP: kolejny Księżycowy Ogień, Słoneczny Blask lub atak podstawowy z obrażeniami prawdziwymi. Opis promieni dostaje pole Rodzaj obrażeń, ataki opis i źródło. Promień zużywa efekt po sukcesie; dla ataku podstawowego jest jawny przycisk zgłoszenia zużycia (nie rozstrzyga pytania 4).
- 2 GP: przywrócenie sobie 1d4+1 Życia — tylko komunikat, wpis ręczny.
- 4 GP: **natychmiast +1 bieżący Punkt Przeznaczenia**, wyłącznie poniżej `c.stats.fate`. Przy maksimum opcja nieaktywna, również model blokuje ją bez kosztu. Za mało GP i limit tury również blokowane w modelu.
- Wybrana opcja w modelu: kopia zdolności z `stardustChoice` (`healing`, `true-damage`, `self-heal`, `fate`). Stan premii: `castingTurns.uses['stardust:healing']` (count = liczba premii) i `['stardust:true-damage']`. Zapis/import zachowują stan, Koniec walki usuwa oczekujące premie.

#### Mapa zmian i testy tej sesji

- **Nowy `uplyw-czasu.js` / `WarcraftTime`**, w `index.html` po `druid.js`, przed `app.js`: `nextTurn`, `endCombat`, `activeEffects`, `onCast`, `resolveReaction`, podtrzymanie, regeneracja, korekty Życia przy zmianach formy. Kalkulator przekazywany przez `setCalculator`; nigdy nie wywoływać tych zdarzeń z modelu/obliczeń efektów.
- `rzucanie-zdolnosci.js`: delegacja następnej tury, wyjątki akcji, interwały minut/godzin, koszty Materii i zastosowanie wyboru. `transformacje.js`: faza podtrzymania Wiwerny, `WarcraftStardust.choices/isMaterial/materialCost/useMaterial`.
- `druid.js`: wspólne sprawdzanie Ochrony po Błysku; filtrowanie Gwiezdnych Wpływów; Kompost, premie Materii, zgłoszenie pochłoniętych obrażeń, Nasycenie i nierozstrzygnięte TODO. Po porażce nie liczy niepotrzebnie ponownie stanu zdolności; sumowanie kosztów bez pośredniej tablicy.
- `zdolnosci-pochodzenia.js`: aktywna Materia z metadanymi, oryginalny opis plus jawne pola użycia. `app.js`: sekcja czasu, okna reakcji/końca walki/Materii i kontrolki. Stan nadal w walidowanym `castingTurns.uses` (`druid:…`, `time:…`, `pending-hit:…`, `state:…`, `stardust:…`). Nie czyścić localStorage użytkownika.
- **Po ostatnich zmianach Materii przeszły:** `stardust-action`, `astromancy-discharge`, `druid-audit`, `time-passage`.
- **Wcześniej w tej sesji przeszły:** `blink-protection`, `time-upkeep`, `druid-reactions`, `druid-corrections`, `transformations`, `casting-turns`, `cooldowns`, `druid-audit-ui`, `astromancy`, `ability-effects`, `casting-outcomes`, `transformations-ui`, `resources` (ten ostatni z `--deps`). To nie pełna regresja po ostatniej zmianie.
- Nowe testy `stardust-action`, `time-passage`, `time-upkeep`, `druid-reactions`, `blink-protection` w `narzedzia-pages/*.test.cjs`. `druid-corrections` dostosowany do czasowej Ochrony, `druid-audit` do naturalnego +1 Energii obok Nasycenia. Uruchamianie i ścieżka Playwright niżej pozostają aktualne.
- Nie budowano ani nie publikowano Cloudflare. Nie aktualizowano teraz starszych audytów — mogą mieć nieaktualne opisy, ta sekcja ma pierwszeństwo.

#### Stan obowiązujący — nie cofać

1. **Cechy:** usunięto z UI „Korektę rasy”. Obok siebie są dwa węższe pola **Inne ±**, każde z tekstem źródła. Zachowano stare dane: pierwsze `h.attrs[k].other` + `otherSource`, drugie używa dawnego `race` + `raceSource`. Dawna ręczna korekta nadal wpływa na wynik, ale nie ma osobnego pola w kolumnie rasy. Nie kasuj ani nie migrój jej ponownie do automatycznych bonusów rasy.
2. **Moce niebios:** +1 INT za każdą unikalną wykupioną aktywną zdolność Druida, maks. +10. Zwykłe zakupy i zakupy z aktywnych ograniczonych pul, bez darmowych grantów/pasywek; bieżące niespełnienie wymagań użycia samo nie odbiera premii za zakup. Bonus ma zielony, widoczny opis pod wynikiem INT, nie tylko tooltip; nie wpisujemy go do ręcznych Inne.
3. **GP:** dedykowany automatyczny zasób `h.stardust={current}`; maksimum `5+floor(poziom/5)`, +2 po wybraniu Poszerzenia firmamentu. Bez checkboxa Walki i bez `inCombat`/automatycznego wygaszania po 100 turach. +1 po udanym aktywnym rzucie Równowagi/Mocy Tajemnych oraz po Następnej turze w aktywnej formie zwierzęcej. Nie przyznajemy GP z samego przeliczenia/wczytania. Przycisk „Minęło 10 minut bez walki — wyzeruj GP” pozostaje.
4. **Wyładowanie (15):** wybór ścieżki warunkuje posiadanie. Sukces odejmuje wszystkie GP bez Energii, porażka standardowo połowę GP w dół. Przy 0 GP zablokowane. Szczegóły pokazują zielone `N d4 − N`, zakres 0–3N i informację, że **ten sam wynik** leczy sojuszników. Po sukcesie status zachowuje wzór sprzed wyzerowania. Typ `Inne`, czas 0,5 tury; nie jest to akcja darmowa, ale nie podlega wspólnemu slotowi niedarmowych zdolności. Nie leczy automatycznie Druida i nie wykonuje rzutu za gracza.
5. **Transformacje:** jedna naraz, sukces włącza/zastępuje, ponowny sukces tej samej wraca do normy, porażka nie przełącza. Zielone karty/przycisk aktywnej formy. Powrót jako Inne, czas z opisu; dla Diabłozaura i Wiwerny czas powrotu nie jest podany — ustalenie z MG, bez wymyślonej wartości. Profile statystyk/obrażeń/szans, środowisko ląd/woda/lot i wyłączenie wyposażenia na kopii obliczeń. Przedmiotów nie usuwa ani nie przenosi. Szczegóły i wyjątki: `TRANSFORMACJE-GP-STATUS.md`.
6. **Duch nieba:** po wyborze podwaja opis bonusu za odpowiednią porę dnia w Księżycowym Ogniu i Słonecznym Blasku do +2 obrażeń / +20 szansy; obie liczby zielone. Nie dodaje tych warunkowych bonusów stale do głównych pól zaklęcia. Pełne warunki dnia/zadaszenia nie są jeszcze silnikiem kontekstu walki.
7. **Migoczący na horyzoncie — najnowsza poprawka użytkownika:** +5 Ochrony wyłącznie po udanym Błysku z wybranym perkiem, do kolejnej tury (str. 134). Zastępuje wcześniejszy wyjątek ze stałą premią, także we wszystkich historycznych wpisach poniżej. Stan `castingTurns.uses['druid:blink-protection']`; zapis/import zachowują efekt, Następna tura go wygasza. `c.protectionBonus`/`c.protection` oddzielone od ręcznego `h.protection`; widoczne źródło w Modyfikatorach ochrony i Osłonie.
8. **Odnowienia:** liczone od tury rzucenia, pozostałe tury odświeża Następna tura, zapis/import zachowują licznik. Po rzucie alert informacyjny. Przy ponownym kliknięciu podczas odnowienia **confirm z Anuluj** i dokładnym tekstem: „Czy chcesz rzucić zdolność mimo Czasu Odnowienia? Ustal z MG czy jest to zgodne z zasadami.” Zgoda przekazuje `options.allowCooldown=true`; bez zgody model blokuje. Nie omija zasobów, posiadania, form ani wspólnej niedarmowej akcji. Zgoda płaci raz i zaczyna nowe odnowienie; anulowanie niczego nie zmienia. Przygaszone przyciski cooldownu są celowo klikalne dla tego potwierdzenia.
9. **Druid:** przejrzano 57 zdolności i 13 pasywów. Orzeźwienie ma pełne parametry/opisy czterech talentów 5; Symbioza daje koszt 0 i kontrolkę zgłoszenia wyniku 1d4 dla Druida, z kolejką i ochroną przed podwójnym zastosowaniem. Naturalna korelacja realnie zmienia następny atak i ma zgłoszenie zużycia. Niebieski Gniew dodaje kości i pozwala na parę Księżycowy/Słoneczny bez trzeciej niedarmowej zdolności. Jedność dodaje +1 Odporności, ulepszone profile **i opisy** form oraz alternatywny Zamaszysty cios po 3 Awansach (2 Energii/1 Kondycji, czas darmowy). Nasycenie zwraca Energię na końcu tury z rozpoznanych wydatków. Żelaznokora skóra reaguje na przyjęte obrażenia, maks. +2 do kolejnej tury. Skupienie, wyjście z Ukrycia i wykonanie podstawowego ataku mają jawne kontrolki zgłoszeń. **Nie utożsamiaj tego z pełnym silnikiem wszystkich efektów aktywnych i wyższych talentów.**
10. **Podręcznik:** u góry jest duży żółty „← Wróć do postaci”, `data-tab="hero"`; wraca do głównej zakładki Karta postaci.

#### Mapa nowych integracji

- `odnowienia-katalog.js` po `dane-zdolnosci.js`, przed indeksami: odtwarza 6 brakujących Złamań Limitu Mnicha ze stron 307–308/312/315. Nagłówki z dwukropkiem były pochłonięte przez poprzednie opisy. Nie zmienia historycznych ID innych zdolności ani wygenerowanego pliku danych.
- `transformacje.js` po rzucaniu: `WarcraftTransformations` i `WarcraftStardust`. Wyładowanie rozpoznaje `WarcraftStardust.discharge(a,h)` wyłącznie dla źródła ścieżki Adepta na str. 134, nie wszystkich zdolności o tej nazwie.
- `druid.js` po transformacjach, przed `app.js`: `model/apply`, wyzwalacze i kontrolki Druida. Stan efektów w walidowanym `h.castingTurns.uses['druid:…']`. Model/obliczanie efektów nie wywołuje calculate. Callback calculate jest użyty w `endTurn` wyłącznie na zdarzeniu zmiany tury, nie w `state`/efektach.
- `rzucanie-zdolnosci.js`: `cooldownInfo`, `cooldownMessage`, `reduceCooldown`, `reportCooldownEvent`; dodatkowe `options` w `plan/cast/castAlternative`; `isOther` odróżnia typ Inne od darmowego czasu. Własne jawne limity Inne nadal obowiązują.
- `zdolnosci-pochodzenia.js`: stałe historyczne ID pochodzenia, jawne metadane Wyładowania. `efekty-zdolnosci.js`: parametry, źródła i zielone zmiany, w tym dynamiczne GP. `app.js`: integracja statystyk, paneli, zatwierdzeń i zgłoszeń.

#### Dokumenty do dalszej pracy i rzeczywiste braki

Przeczytaj `DRUID-AUDYT.md`, `TRANSFORMACJE-GP-STATUS.md`, `ODNOWIENIA-STATUS.md`. To mapa wdrożeń, nie polecenie przepisywania wszystkiego.

- Podstawowe cztery opcje Materii międzygwiezdnej i Wyładowanie są wdrożone (szczegóły na początku). **Leczące gwiazdy / płatne Poszerzenie firmamentu i wybór efektu Wybrańca Sklepienia** nadal nie mają pełnej automatyki.
- Ulotna materia ma zgłoszenie ataku podstawowego i potwierdzenie reakcji. Światło poranka ma rzeczywisty koszt Filaru 4 Energii; nie prowadzić stanów leczenia sojuszników na tej karcie.
- Znaki i skutki na innych istotach stosuje się na ich kartach; nie przyznawaj tych efektów Druidowi bezwarunkowo.
- Zaćmienie, warianty Orzeźwiającej Mocy Natury, przywołania, wiele efektów talentów 15/20/25 i część dodatkowych reguł form nadal wymagają osobnych wyzwalaczy/wariantów/testów. Dzika Regeneracja ma teraz licznik/przypomnienia, Dzikie Odnowienie koszt 0 i stan; leczenie pozostaje ręczne na wyraźne polecenie. Nie twierdzić, że cały Druid jest gotowy.
- Nocne Elfy: potwierdzono bazowy przyrost SPT, odrębności Kaldorei/Wysoko Urodzonych, dostęp i pulę Sztuczek oraz Sztukę Magiczną. Nie ukończono pełnego audytu efektów nocy/demonów. Nie zakładaj konkretnej podrasy użytkownika.
- Nie naprawiano historycznej awarii `character-progress.test.cjs` przy zmianie klasy z zakupami; nie ma potwierdzenia pełnej regresji. Zachowaj wcześniej opisane ograniczenia masy ekwipunku i Glifów/Kuźni.

#### Historyczne testy poprzedniej sesji — aktualne wyniki wyżej

**Po ostatniej zmianie Wyładowania przeszły:** `astromancy-discharge`, `casting-turns`, `casting-outcomes`, `druid-audit`.

**Wcześniej w tej sesji, przy odpowiednich zmianach, przeszły:** `druid-audit-ui`, `druid-corrections`, `astromancy`, `transformations`, `transformations-ui`, `cooldowns`, `ability-effects`, `weapon-effects`, `book-access-refunds`, `shaman-mastery-growth`, `resources`. To nie jest ponowne uruchomienie całego zestawu po ostatniej zmianie.

Uruchamianie: `node narzedzia-pages/<nazwa>.test.cjs`. Playwright jest w `C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools`; starsze `resources.test.cjs` wymaga `--deps C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools`. Testy używają izolowanych kontekstów, nie profilu użytkownika. Nie czyść localStorage gracza. Nie generowano ani nie publikowano paczki Cloudflare.

#### Prompt startowy do kolejnej sesji

> Przeczytaj początek HANDOFF.md, szczególnie „Upływ czasu i Materia międzygwiezdna”. Kontynuujemy Druid / Adept Astromancji / Nocne Elfy. Nie aktualizuj HANDOFF bez wyraźnej prośby na koniec sesji. Zachowaj Ochronę +5 dopiero po udanym Błysku do kolejnej własnej tury, sekcję Upływ czasu, regenerację Energii, podział kosztów końca/początku tury, GP bez checkboxa walki i zerowanie po zadeklarowanych 10 minutach bez sumowania oddzielnych zgłoszeń. Materia to jedna aktywna darmowa akcja Inne raz na turę, cztery wybory; premie leczenia kumulują się, Punkt Przeznaczenia dodajemy do maksimum. Leczenie/Osłony ręcznie, bez losowania, bez silnika obrażeń w czasie i bez stanów sojuszników. Istotne efekty trafienia rozstrzyga obowiązkowy popup zniweczenia Tak/Nie. Wróć do nierozstrzygniętych pytań 4 (Naturalna korelacja) i 5 (Równowaga świata), nie zgaduj. Nie przedstawiaj całego Druida jako gotowego. Zachowaj zapisy i ręczne korekty, nie buduj/publikuj Cloudflare bez osobnej prośby. Ostatnie żądanie funkcjonalne wykonano; dalszy krok wynika z nowego polecenia użytkownika.

---

#### Dziennik wdrożeń tej sesji — czytać w świetle podsumowania powyżej

**Najnowsze Wyładowanie Adepta:** od wyboru na 15 jest rzeczywiście rzucalne. Sukces zużywa wszystkie bieżące GP, bez Energii; porażka zachowuje ogólną połowę kosztu GP w dół. Przy 0 GP rzut zablokowany. Szczegóły pokazują `N d4 − N`, zakres 0–3N oraz ten sam wynik leczenia sojuszników, aktualizowane z GP i zielone. Komunikat po sukcesie zachowuje wzór sprzed zużycia GP. Metadane typu Inne i czasu 0,5 tury; jawne typy Inne nie zużywają ani nie podlegają wspólnemu limitowi niedarmowych zdolności, ale własne jawne limity nadal obowiązują. Test `astromancy-discharge.test.cjs` przeszedł (obie kolejności z zaklęciem, koszt, stan 0, porażka, próg/wybór, UI/zapis/390 px); przeszły też casting-turns, casting-outcomes, druid-audit.

**Najnowszy audyt Druida:** `DRUID-AUDYT.md` — przegląd 57 zdolności / 13 pasywów i czterech talentów 5, z tabelą automatyki i granic. Nowy `druid.js` po transformacjach. Talenty 5 Orzeźwienia: Większe +2 wartości; Symbioza koszt 0 i jawne zastosowanie zgłoszonego wyniku 1d4 do Energii Druida, z kolejką oczekujących wyników; Naturalna korelacja faktycznie modyfikuje następny atak z kontrolką zużycia; Oczyszczające Wody dodają leczenie i oczyszczenie celu w opisie, nie leczą automatycznie Druida. Niebieski Gniew dodaje kości oraz dopuszcza parę Księżycowy/Słoneczny w jednej turze bez trzeciej niedarmowej zdolności. Jedność: +1 Odporności, alternatywny darmowy Zamaszysty cios po 3 Awansach z kosztem 2 Energii/1 Kondycji. Nasycenie zwraca Energię na końcu tury z rozpoznanych kosztów; Żelaznokora skóra reaguje na przyjęte obrażenia, maks. +2 do kolejnej tury. Są stany Równowagi świata / Gwiezdnych Wpływów i zgłoszenia Skupienia / wyjścia z Ukrycia. Znaki i cudze cele pozostają na ich kartach; inne granice w dokumencie. Nowe testy druid-audit i druid-audit-ui przeszły. Nie traktować przeglądu 57 wpisów jako pełnego silnika aktywnych efektów/wyższych talentów.

**Najnowsza korekta użytkownika:** Migoczący na horyzoncie daje na jego wyraźne polecenie **stałe +5 Ochrony po wyborze perka**, zamiast warunkowej Ochrony (5) po Błysku do następnej tury z podręcznika. `calculate` zwraca `protectionBonus`/`protection`, nie nadpisuje ręcznego `h.protection`. Zielony wynik i opis bonusu w Modyfikatorach ochrony i Osłonie. Równowaga to życie daje rzeczywiste +10 Koncentracji z zielonym wynikiem i źródłem, bez trwałej zmiany ręcznej korekty. Przy próbie rzutu podczas odnowienia jest teraz **confirm z anulowaniem i opcją wyjątku MG**, nie sam alert. `plan/cast/castAlternative` przyjmują dodatkowe `options.allowCooldown=true` tylko po zgodzie UI; omijany jest wyłącznie cooldown, nie zasoby, posiadanie czy wspólna niedarmowa akcja. Anulowanie nie zmienia niczego; zaakceptowany rzut normalnie płaci i rozpoczyna nowe odnowienie. Test `druid-corrections.test.cjs` przeszedł, podobnie cooldowns i transformations.

**Odnowienia:** `ODNOWIENIA-STATUS.md`. Dodano odliczanie pozostałych tur i alert informacyjny po rzucie. Przygaszony przycisk podczas odnowienia pokazuje teraz confirm z opcją wyjątku MG opisany powyżej. Uwzględniono Większe Orzeźwienie/Symbiozę, Mistrzostwa Żywiołów z Rozwojem, Energię astralną i Uderzenie Sprawiedliwości. `odnowienia-katalog.js` odtwarza sześć brakujących Złamań Limitu z podręcznika (nagłówki były pochłonięte przez poprzednie opisy). Przy Ognistej Pięści można zgłosić rzeczywiste trafienie podstawowe/krytyk podczas Pięści Smoka dla redukcji odnowienia. Nie wnioskować trafień z samego sukcesu rzucania. Nowy test `cooldowns.test.cjs` przeszedł; zakres i ograniczenia w dokumencie statusowym.

**Najnowsza decyzja GP:** usunięty checkbox „Walka — naliczaj GP”. Przy rzucaniu i zmianie tury zakładamy walkę; przyrosty GP są automatyczne bez potwierdzenia. Pozostawiono przycisk zerowania po 10 minutach bez walki. Nie przywracaj warunku `inCombat` ani automatycznego wygaszania po 100 turach.

**Etap GP/transformacji:** `TRANSFORMACJE-GP-STATUS.md` opisuje wdrożenie i ograniczenia. Dodano `transformacje.js`, dedykowany zasób GP z limitem i przyrostami po sukcesie Równowagi/Mocy Tajemnych oraz po Następnej turze w formie zwierzęcej. Dawny wybór walki usunięto. Zaimplementowano pojedynczą aktywną transformację dla 8 form z ksiąg, Worgena i 3 form ścieżek, zielone oznaczenie, powrót, jawne profile obrażeń/statystyk/szans i wyłączenie wyposażenia na kopii obliczeń. Przeszły nowe testy `transformations` i `transformations-ui` oraz wskazana regresja w dokumencie statusowym. GP wydaje się już automatycznie przez Wyładowanie; inne wydatki pozostają ręczne. Nie wszystkie wyzwalacze i dodatkowe zdolności form są automatyczne.

- Przeczytano str. 26, 54, 134 i 318–329. Istniejące granty Astrologii (bez wymagań) i Wywyższenia Konstelara zachowane.
- `efekty-zdolnosci.js`: Moce niebios liczą +1 INT za unikalną wykupioną aktywną zdolność Druida (zwykłe i aktywne ograniczone PU, bez darmowych grantów), maks. +10; liczy się zakup, nie bieżące wymagania użycia. Bez trwałego zmieniania ręcznych Cech. Gwiazda północna od 12 dodaje `1/10 PER` do istniejącego pola Zasięg Równowagi/Mocy Tajemnych. Światło poranka po wyborze zmienia rzeczywisty koszt Filaru na 4 Energii. Specjalizacje Druida 10 dają +5 Szansy odpowiedniej księgi. Zmienione pola zdolności są zielone i mają źródła.
- `pule-ksiag.js`: pula 5 PU i dostępy Kosmos/Moce Tajemne I–III od 21 wynikają teraz z faktycznego wyboru Objęć Kosmosu, bez osobnego potwierdzania; identyfikator puli zachowany. Zmiana wyboru wyłącza pulę i dostęp, nie kasuje archiwum zakupów.
- Potwierdzono testem istniejące odrębności Kaldorei/Wysoko Urodzonych: brak Sztuczek u Kaldorei; Wysoko Urodzony Druid ma Sztukę Magiczną 2, pulę 2 + floor(poziom/5); Dzieci Gwiazd rosną co 5 poziomów.
- Przeszły: `astromancy.test.cjs`, `ability-effects.test.cjs`, `book-access-refunds.test.cjs`. Nowy test obejmuje progi, cofanie wyborów, INT, zasięg, koszt, premię specjalizacji, walidację zapisu i szerokość 390 px (bez pełnego scenariusza UI tej postaci).
- **Pozostałe braki:** inne wydatki GP poza Wyładowaniem, wyższe talenty i perki zależne od celów/warunków; bonus leczenia Światła poranka nadal informacyjny. GP, jego zapis i przyrosty, transformacje oraz Energia astralna zostały już wdrożone w opisanym zakresie — nie rozpoczynaj ich od zera. Nie wybieraj podrasy/perków za użytkownika i nie przedstawiaj etapu jako pełnej automatyzacji.

#### Plan wejścia w kolejną sesję

1. Przeczytaj **str. 134 — Adept Astromancji**, **str. 26 — Nocne Elfy**, księgi Druida **str. 318–329**, talenty Druida **str. 329** oraz opis klasy. Korzystaj z `BOOK.pages.find(p=>p.number===N)` i odsyłaczy; sprawdź kontynuacje i suplementy. Nie wybieraj za użytkownika konkretnej podrasy ani perków do wyboru.
2. Sprawdź istniejące reguły przed dopisywaniem: `dane-sciezek.js`, `mechanika-sciezek.js`, `granty-sciezek.js`, `zdolnosci.js`, `pule-ksiag.js`, `rasy.js`, `umiejetnosci.js`, `zdolnosci-pochodzenia.js`, `efekty-zdolnosci.js`, `app.js`. Obecność opisu nie dowodzi działania mechaniki.
3. Dostęp Adepta do `mage-arcane` I–II i pula 2 PU są zachowane; Objęcia Kosmosu od 21 automatycznie otwierają właściwe kręgi i pulę 5 PU po faktycznym wyborze perka, bez drugiego potwierdzania. Wysoko Urodzeni mają dostęp `mage-universal` i pulę Sztuczek; nie stosuj ich wszystkim Nocnym Elfom. Szczegółowy stan i pozostałe braki opisano powyżej.
4. Zestaw: źródło / próg / wybór / warunek / rzeczywisty efekt / brak automatyzacji. Wdrażaj dostępy, granty, pule PU, Cechy, zasoby i wzory z zielonymi zmianami i źródłami. Warunków walki/pory dnia/form nie naliczaj bezwarunkowo.
5. Zachowaj historię, ręczne korekty, zapis/import i cofanie efektów. Testuj progi, wybory, zmianę ścieżki/rasy, ponowne przeliczanie oraz 390 px. Nie wywołuj `calculate()` z wnętrza `state`/efektów.

#### Najnowsze drobne ustalenia do zachowania

- „Doświadczenie” to **`output[data-field="xp"]#xpCurrent`**, nie `input`; wizualnie jak „PD do kolejnego poziomu”. Ręcznie zmienia je wyłącznie „Zmień Doświadczenie”; „Awans!” odejmuje koszt automatycznie.
- Błąd „Awans!” znika po kliknięciu poza `#levelUpBtn`; obrazek wewnątrz przycisku jest częścią przycisku.
- Wymiana Wzmocnień po wykorzystaniu limitu jest **aktywna**, z komunikatem i potwierdzeniem ustalenia wyjątku z MG. Nie przywracaj twardej blokady/wyszarzenia.
- Ognisty Pocisk nie jest już wyłącznie panelem informacyjnym: ma rzeczywiste alternatywne przyciski sukces/porażka; sukces Ognia/Tajemnej stosuje efekty, porażka ich nie przyznaje.

#### Testy — stan na zakończenie sesji

- **Po dodaniu Rozwoju Szamana przeszły:** `shaman-mastery-growth`, `all-specializations`, `talents`, `book-access-refunds`.
- Wcześniej, przy odpowiednich zmianach, przeszły: `forge-exchange-warning`, `level-up`, `resources`, `acquisition-warning`, `forge-casting-history`, `casting-outcomes`, `forge-cleric`, `ability-effects`, `summary-customization`, `summary-layout`, `weapon-effects`, `mage-talents`, `magic-blade-audit`, `casting`, `casting-turns`, `owned-tabs`.
- To **nie jest pełna regresja po ostatnich edycjach**. Starszy `character-progress.test.cjs` zatrzymał się na ścieżce Dziedzic Starożytnych po próbie zmiany klasy z zakupami. Nie potwierdzono naprawy; możliwa zależność od potwierdzenia zwrotów.
- Nie zbudowano ani nie publikowano paczki Cloudflare. Nadal wymaga to osobnej prośby.

Poniższe akapity „Bieżącego kierunku” dokumentują wykonane zadania, a nie priorytet następnej sesji.

Szaman — „Mistrzostwo Żywiołów: Rozwój” (str. 352) na 15/20/25: dodane osobne dropdowny dodatkowego talentu poziomu 10. Zapisy `h.shamanMasteries={15:talentId,20:talentId,25:talentId}`, walidacja w `WarcraftTalents.validateShamanMasteries`. `shamanMasteries(h)` zwraca aktywne, unikalne wybory, `unlockedBooks(h)` otwiera III kręgi wszystkich wybranych żywiołów. Wybranie innego talentu/obniżenie poziomu wyłącza dany dostęp, ale zachowuje zapis. Osobne pule `shaman-mastery-15/20/25`: 1/1/2 PU tylko na wskazaną księgę (nie są dowolnymi PU). Nie dodano darmowych zdolności ani bezwarunkowych premii Wybrańca Władcy Żywiołów. Testy shaman-mastery-growth i all-specializations przechodzą.

Talenty poziomu 10 — wszystkie 11 klas: wspólne `WarcraftTalents.specializationBook(h)` mapuje 34 zwykłe specjalizacje na właściwe księgi; `WarcraftAbilities.access` otwiera ich III krąg od poziomu 10 po faktycznym wyborze. Nie daje darmowych zakupów ani dodatkowych premii do szans dla klas, których mechaniki nie były wcześniej wdrożone. Zachowano alternatywnego Szermierza Magicznego Ostrza i jego grant Zabójczej Kombinacji. Przeszły `all-specializations.test.cjs` (34 wybory / 11 klas, faktyczny katalog, zmiana wyboru, próg poziomu, brak darmowych zakupów, zapis/import), magic-blade-audit i book-access-refunds.

Wymiana Wzmocnień — najnowsza decyzja: po wykorzystaniu wymiany przycisk pozostaje aktywny, pod nim komunikat o wykorzystanym limicie i konieczności ustalenia kolejnej wymiany z MG. Kliknięcie pokazuje potwierdzenie świadomego przekroczenia limitu; anulowanie nic nie zmienia. `WarcraftForge.forget(id,h,allowExtra=false)` omija limit tylko po jawnym potwierdzeniu UI. Poziom 1 nadal blokuje wymianę, Kowal nie podlega wymianie. Test `forge-exchange-warning.test.cjs` sprawdza ostrzeżenie, anulowanie, zgodę i zapis.

Awans za PD: przy „Zmień Doświadczenie” jest „Awans!” z `durnog.png`. `WarcraftExperience.levelCost/advance` planuje pojedynczy awans: koszt `25+(poziom+1)*25`, poziom +1, odjęcie kosztu PD z zachowaniem nadwyżki. Przycisk stosuje dotychczasową historię awansów i przyrost bieżących zasobów wyłącznie o różnicę maksimów; nie odnawia wszystkiego. Za mało PD → czerwony wykrzyknik i komunikat obok; poziom 25 blokuje przycisk. Ręczna edycja poziomu nie zmienia PD. Usunięto „Liczba progów talentów”. Test `level-up.test.cjs` przechodzi (obrazek, koszt, nadwyżka, zapis, brak PD, ręczny poziom, maksimum, mobile). Starszy `character-progress.test.cjs` zatrzymuje się na zmianie klasy na Kapłana / wyborze ścieżki Dziedzic Starożytnych po zakupach; nie przeszedł całej regresji.

Historia otrzymania: jeżeli zapisany poziom jest wyższy od poziomu postaci, pole w szczegółach ma czerwony tekst/tło/obramowanie i `aria-invalid`, poniżej wyjaśnienie rozbieżności. Gdy szczegóły są zwinięte, obok nazwy pojawia się wyłącznie czerwony `!` (po rozwinięciu znika). To ostrzeżenie nie blokuje rzucania ani nie poprawia automatycznie historii. Test `acquisition-warning.test.cjs`.

Kleryk Kuźni — dodatkowa poprawka dostępu: wybrany od poziomu 9 Ogień Kuźni jawnie otwiera Księgę Ognia I–II w `WarcraftAbilities.access`, bez dodatkowego ręcznego potwierdzania. Testy `forge-casting-history.test.cjs` i casting-outcomes odtwarzają Paladyna 10 / Cel Życia: Pomsta / Ogień Kuźni / historię otrzymania na poziomie 25; Cios Krzyżowca, Kula Ognia i Podpalenie są rzucalne, a przyszłe Awanse pozostają zablokowane. Przeszły też forge-cleric i ability-effects.

Poprawka blokady „Zdolność nieaktywna”: `WarcraftCasting.plan` nie porównuje już `abilityHistory[id]` z poziomem postaci. Aktualne posiadanie/wymagania określa `A.state` lub aktywne źródło. Historia nadal steruje Awansami i nie jest przepisywana. Wcześniejsze sprawdzanie daty otrzymania mogło blokować wszystkie rzuty postaci edytowanej z wyższego poziomu na niższy, także darmowe starty/granty. Nie zmieniono naliczania progów Awansów.

Najnowsze doprecyzowanie rzucania: przyciski sukces/porażka są w poziomych parach `.cast-button-pair` (także alternatywa). Dodatni koszt Energii po porażce wynosi co najmniej 1; koszt 0 i brak kosztu Energii pozostają bezpłatne. Inne zasoby nadal połowione w dół; zachowano wyjątki pełnego kosztu. `casting-outcomes.test.cjs` uwzględnia minimum Energii i układ par na 1280/390 px.

Najnowszy wygląd „Twojej karty”: premia krytyczna Ognistego Pocisku ma zieloną wartość i źródło +7% pod spodem. Mistrzostwo w różdżkach: zielone trafienie i obrażenia (także pierwszy strzał); źródła dostępne w `title` zielonej cyfry, bez stałego wypisywania nazwy talentu pod wynikiem. Punkty specjalizacji w opisie talentu są prawdziwą listą HTML. Prawa kolumna statystyk, włącznie z Dostępnymi Reakcjami, ma przyciski ↑/↓; kolejność per postać w `h.summaryOrder`, walidowana, zapisywana i importowana. Reakcje są na czas odświeżenia odpinane z `#derived`, aby `innerHTML` nie usunął ich stanu/identyfikatorów. Test `summary-customization.test.cjs`; przeszły również weapon-effects i summary-layout.

Najnowsze rzucanie: wszystkie przyciski rozdzielone na sukces/porażkę, włącznie z alternatywą. `WarcraftCasting.cast(a,h,c,outcome='success')`, `castAlternative` analogicznie; `plan(a,h,c,m,outcome)` i `outcomeCosts`. Porażka połowi każdy koszt (w dół) z jawnymi wyjątkami. Odnowienia po porażce według str. 11, szczególne reguły Ognistej Pięści i Wiru Krainy Cieni. Stan niestandardowego odnowienia: `castingTurns.uses['cooldown:'+abilityId]`, count = odstęp tur. Szczegóły i istotne ograniczenia: **RZUCANIE-WYNIKI-STATUS.md**. Nie twierdzić, że wszystkie efekty całego podręcznika są wdrożone; część skutków tylko komunikowana, rzuty dodatkowe i cele pozostają ręczne. Test `casting-outcomes.test.cjs`.

Nowsze doprecyzowanie: zakładka Wzmocnienia jest widoczna tylko dla Paladyn / Kleryk Kuźni i Majster / Krasnoludzka Inżynieria; Glify tylko dla Mag / Magiczne Ostrze. Nawigacja klawiaturą pomija ukryte zakładki. Ognisty Pocisk ma osobny przycisk „Rzuć alternatywnie”: koszt 0 Energii, wspólny limit niedarmowych akcji zachowany. Specjalizacja Ognia zapisuje premię +7 krytyka wyłącznie w następnej turze (według „Następna tura”), w `castingTurns.uses['effect:firebolt-crit']`; Tajemna dodaje 1 bieżącej Energii do maksimum po udanym rzuceniu. Oba efekty uruchamia rzucenie zgodnie z poleceniem użytkownika, bez sprawdzania trafienia. Mroźne spowolnienie nadal rozliczane ręcznie. Test mage-talents rozszerzony o rzuty alternatywne, regenerację, premię czasową, zapis i widoczność zakładek.

Aktualizacja — talenty Maga: `WarcraftTalents.mageBook/intellect`, specjalizacje otwierają III krąg i dają +5 Szansy odpowiedniej księgi. Mistrzostwo w różdżkach daje +7 trafienia/+2 obrażeń aktywnej różdżki w dowolnej dłoni, bez zmiany zapisanych przedmiotów. Tajemny Intelekt: +3 maksimum Energii i +1 do puli dowolnych PU, bez kumulacji. Opis Kuli Ognia pokazuje alternatywny Ognisty Pocisk z kosztem 0, kośćmi zależnymi od poziomu i efektem wybranej specjalizacji. Panel alternatywy jest informacyjny: zwykły przycisk Rzuć nadal rzuca zwykłą Kulę Ognia; efekty trafienia rozlicza gracz. Test `mage-talents.test.cjs`; przeszły też talents, weapon-effects, ability-effects.

Przeszliśmy z Magicznego Ostrza Maga do **Kleryka Kuźni Paladyna**, wraz z poprawkami ogólnych zdolności, talentów, Krasnoluda i wyposażenia. Ostatnie wykonane zadanie: pełny cykl **Zdejmij przedmiot → plecak → Załóż**, z zachowaniem zapisanych premii i efektów. Nie pytaj ponownie, którą ścieżkę wybrać; dalsze zadanie wynika z kolejnej wiadomości użytkownika.

### Wykonane w tej sesji — stan obowiązujący

**Kleryk Kuźni** — ścieżka str. 74, suplement str. 525–528, moduł `kleryk-kuzni.js`:

- Dropdown **bezpośrednio przy „Broń Duszy” w progu poziomu 1** w Bonusach ścieżki. Cztery bronie z tabeli; wybór od razu wyposaża rękę/obie ręce, przelicza atak/strzał i dynamiczne premie Cech `1 + floor(poziom/5)` podczas dzierżenia. Węglowy Smok zwiększa MBS o rangę, bez kumulacji przy ponownych obliczeniach.
- **Tylko jedna Broń Duszy. Zmiana usuwa poprzednią i jej wcześniejsze kopie z plecaka.** To jawne polecenie użytkownika. Zwykłe przedmioty z zajmowanych dłoni są zachowywane w plecaku po potwierdzeniu. Samo zdjęcie aktualnej Broni Duszy do plecaka nie oznacza zmiany wyboru; można ją ponownie założyć.
- Dary Kuźni: 20 wpisów w katalogu, osobna zakładka **Wzmocnienia**, darmowy Kowal poza limitem. Pozostałe poznaje się przyciskiem „Naucz się”. Tabela nie podaje ceny PU, więc nauka zużywa miejsce w limicie, nie PU; zostało to jawnie zakomunikowane użytkownikowi.
- Znane Wzmocnienia: `2 + floor((poziom−1)/3)` (maks. 10 na poziomie 25). Limit utrzymywanych Wzmocnień: `3 + floor(poziom/6)`; Wierny Towarzysz Kowala dodaje do **tego drugiego** limitu 2. Przepisy nie są przyznawane wszystkie naraz. Sprawdzane są poziom, INT Zaklinania, wymagany dostęp do Technologii i wcześniejsze przepisy. Od poziomu 2 można wymienić jeden przepis na poziom.
- Inżynier: po faktycznym wybraniu dostęp do Technologii I–II, darmowy Majster, automatyczna ograniczona pula **4 PU tylko na projekty**. Bez dodatkowego ręcznego potwierdzania perka.
- Poznane Zaklinanie: dostęp do Zaklinania I–II, Odczarowanie i osobna pula 2 PU.
- Walka oburącz: +3 WS; przy dwóch jednoręcznych broniach drugi wiersz obrażeń podstawowych pokazuje się także przy identycznych broniach. Sam atak dodatkowy nie jest wykonywany automatycznie.

**Krasnolud i Paladyn**:

- Pragnienie odkryć oraz Mocarna Głowa są w biernych zdolnościach rasowych (str. 22).
- Pragnienie: +1 SPT/+1 STA za aktywnie używany przedmiot rzadkości **magic/artifact/relic**. Liczy pancerz, aktywne akcesoria i faktycznie używane dłonie; nie liczy plecaka, pustych rąk ani drugiej dłoni zablokowanej dwuręczną bronią. Opis pokazuje bieżącą liczbę i nazwy przedmiotów.
- Nauki Miłosierdzia (str. 261): aktywna posiadana pasywka daje +6 SPT/+6 CHA **przed** obliczaniem statystyk pochodnych i −2 obrażeń wszystkich ataków/strzałów podstawowych. Dropdown rodzaju celu pod statystykami wyłącza karę wobec Demonów, Istot Pustki i Nieumarłych. Pole zapisane jako `h.basicAttackTarget`.
- Talenty Paladyna 10: Cel Życia Światło/Ochrona/Pomsta otwiera właściwy III krąg oraz dodaje +5 do pola Szansa zdolności księgi. **Dostęp nie oznacza darmowego otrzymania wszystkich zdolności**.

**Magiczne Ostrze** — str. 166, Glify str. 529:

- Darmowe Szybki atak i Nieczyste zagrywki. Ograniczenie Zagrywek „nie możesz powtarzać w turze akcji typu zdolność” jest dopisane i zielone.
- Alternatywny talent Największy Szermierz na całym Azeroth na poziomie 10: Walka III, +5 do szans aktywnych zdolności Walki i **darmowa Zabójcza Kombinacja** (na życzenie użytkownika, zamiast wcześniejszego samego prawa zakupu).
- Tajemna Mobilność: ostatecznie zgodnie z PDF **+2 Energii, czyli 3 łącznie**, Błysk darmowy, raz na turę. Faktyczne odliczanie kosztu 3; tekst perka zgodny z oryginałem. Wcześniejsze ustalenie kosztu 2 jest nieaktualne.
- Sześć Glifów jest wyłącznie w zakładce **Glify**. Na prośbę użytkownika **bez przycisków Rzuć, linków do podręcznika i poziomu otrzymania**; lista ma mniejsze odstępy. Reguły rzutów/glifowej regeneracji istnieją w modelu, ale z tego widoku nie rzuca się Glifów. Nie obiecuj pełnego silnika Glifów ani automatycznego wyboru zaklęcia w Glifach Pomniejszego/Większego Zaklęcia.
- Gotowe znaki: +1 Przygotowania; perk odlicza 1 punkt. Łańcuch Znaków ma regułę regeneracji +3 przy użyciu zwykłego Glifu przez model. Rozpoznane koszty Wachlarza Mieczy i Muru Ostrzy.
- Zachowane Szybki Atak (obrażenia jednoręcznych broni w obu dłoniach), zielone zmiany i cofanie efektów oraz Jednoręczność/Reakcja tajemna (limit reakcji). Nie myl Szybkiego Ataku z Jednoręcznością.

**Zasoby, rzucanie i układ**:

- Punkty Przeznaczenia w zasobach: edytowalna bieżąca wartość oraz maksimum, zapisywane/importowane. Maksimum korzysta z istniejącego `bonuses.fate`, bez drugiego niezależnego limitu.
- Zasady Szaleństwa można schować (`details`, domyślnie zamknięte).
- Posiadane zdolności: **Bierne / Aktywne / Glify / Wzmocnienia**.
- Po rzuceniu **dowolnej niedarmowej zdolności wszystkie niedarmowe są blokowane** do następnej tury, nie tylko użyta zdolność. Darmowe zachowują rozpoznane limity z opisu; bez limitu nie są blokowane. Obsługiwane też „raz na N tur” i wspólna pula Wypatroszenia/Patroszącego Strzału.
- Żółty przycisk **Następna tura** jest po prawej od zakładek posiadanych zdolności; krótki tekst zasad nad nim po prawej, w osobnym bloku o szerokości do 560 px. Nie odnawia zasobów. Stan tur jest zapisywany w `h.castingTurns`.
- Żółte **Zdejmij przedmiot** w nagłówkach wszystkich 9 slotów wyposażenia (widoczne także po zwinięciu). Przenosi rekord do plecaka, resetuje slot i wyłącza jego bonusy. Zwykłe przedmioty nie są kasowane.
- Plecak: żółte **Załóż**, dla broni dropdown dłoni. Kopiuje zapisane parametry, rzadkość, premie i notatki efektów do odpowiedniego slotu; akcesoria aktywuje. Zajęte sloty są po potwierdzeniu odkładane do plecaka; broń dwuręczna zwalnia obie dłonie. Brak kopiowania przedmiotu równocześnie w plecaku i slocie.

### Ważne pliki i niezmienniki

- `app.js`: `calculate`, UI, walidacja, zapis, `addUnequipButtons`. `bagaz.js`: `WarcraftInventory.equip(h,id,hand)` i walidacja przedmiotów. `bronie.js`: parametry i aktywne dłonie, `totals(h.hands,h)` zawiera dynamiczne premie Broni Duszy.
- `kleryk-kuzni.js` ładowany w `index.html` po `dane-zdolnosci.js`, przed `zdolnosci.js`; rejestruje księgę i wpisy Wzmocnień przed budową indeksów zdolności. Stan `h.forge={weapon,learned,exchangedAt}`.
- `umiejetnosci.js`: rasowe Cechy Krasnoluda. `ekwipunek.js`: `magicalItems(h)`. `zdolnosci-pochodzenia.js`: widoczność biernych zdolności Krasnoluda, Glify i perki pochodzenia.
- `efekty-zdolnosci.js`: `attributeBonuses(h,{a,skillState})` dla Nauk Miłosierdzia oraz efekty parametrów/talentów. `efekty-broni.js`: Szybki Atak i kara Nauk Miłosierdzia. `rzucanie-zdolnosci.js`: koszt, limity i tury.
- `zdolnosci.js`, `pule-ksiag.js`, `granty-sciezek.js`, `mechanika-sciezek.js`: dostęp, zakupy, granty, wybory i premie. **Nie wywołuj calculate z wnętrza state ani efektów — grozi rekurencją.** Wczesne naliczanie Nauk używa częściowego kontekstu `{a,skillState}`.
- Pochodne premie licz od źródeł na nowo, nie dopisuj ich trwale do ręcznych pól. Zachowuj zapisy, historię i identyfikatory. Nie czyść localStorage użytkownika (`warcraft-rpg-10.1-local-v1`).
- Nie nadpisuj wygenerowanych opisów w `dane-sciezek.js`/`dane-zdolnosci.js` jako sposobu implementacji reguł.

### Ograniczenia i miejsca do dalszej kontroli

Nie wdrożono wszystkich ścieżek/pasywów podręcznika. Pełny katalog i opis nie świadczą o pełnej mechanice. Wzmocnienia Kuźni są poznawane, lecz ich faktyczne wytwarzanie, nakładanie na przedmioty, pył, ładunki i efekty czasowe nadal ręczne. Tak samo część warunkowych efektów Broni Duszy, Skumulowana Moc, alternatywne źródło darmowego Błysku i wynikające z niego zwolnienie z kosztu. Parser limitów rzutów nie obejmuje wszystkich możliwych sformułowań ani wszystkich limitów dziennych/wspólnych. Nie interpretuje dowolnego tekstu notatki przedmiotu jako kodu efektów — zachowuje tekst i jawne pola bonusów.

Do kontroli przy dalszych pracach: masa przedmiotu z plecaka nie ma jeszcze pełnego cyklu zachowania w slotach (sloty nie przechowują analogicznego pola wagi). Testy zakładania dotyczą parametrów/efektów, nie gwarantują poprawnego przenoszenia masy. Nie przedstawiaj tego jako ukończonej mechaniki obciążenia przy przekładaniu przedmiotów.

### Testy i uruchamianie

Testy korzystają z Playwright w `C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools`, izolowane konteksty, nie prawdziwy profil użytkownika. Polecenia: `node narzedzia-pages/<nazwa>.test.cjs`; część starszych wymaga `--deps C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools`. Codzienny podgląd: `TESTUJ LOKALNIE.cmd` → opcja 1 (źródła; opcja 2 może pokazywać starą paczkę).

Nowe/rozszerzone testy: `forge-cleric`, `dwarf-paladin-passives`, `unequip`, `casting-turns`, `magic-blade-audit`. Ostatnio po zmianach zakładania przeszły **unequip, forge-cleric, dwarf-paladin-passives**. Wcześniej w tej sesji przeszły także **magic-blade, weapon-effects, all-paths, book-access-refunds, talents, ability-effects, casting, resources**. Nie oznacza to ponownego uruchomienia całej kolekcji po ostatniej edycji. `all-paths`: 114 ścieżek, 1311 przypadków poziomów, 871 opcji; znane ostrzeżenie „Dotyk Natury” Kaznodziei Xaviusa pozostaje nierozstrzygnięte.

### Tekst do rozpoczęcia nowej sesji

> Przeczytaj początkową sekcję „START NOWEJ SESJI” w HANDOFF.md i kontynuuj na jej podstawie. W tej sesji skupiamy się na klasie Druida, ścieżce Adept Astromancji (str. 134) i rasie Nocnych Elfów (str. 26). Sprawdź zasady oraz istniejące implementacje i rozwijaj rzeczywistą automatyzację, nie tylko opisy. Zachowaj najnowsze działanie rzutów sukces/porażka, kosztów i tur, grantów i talentów III kręgu wszystkich klas, Rozwoju Szamana, historii otrzymania z ostrzeżeniami, awansowania za PD, kolejności statystyk i wyjątków wymiany Wzmocnień po potwierdzeniu z MG. Nie kasuj zapisów ani ręcznych korekt, nie generuj ani nie publikuj paczki Cloudflare bez prośby. Nie pytaj ponownie o klasę/rasę/ścieżkę; podrasa i perki nie zostały jeszcze wybrane.

---

## Starsze wpisy i szczegóły techniczne — czytać z uwzględnieniem powyższego stanu

## Zakładanie i zdejmowanie wyposażenia

Żółte „Zdejmij przedmiot” w nagłówkach wszystkich 9 slotów przenosi przedmiot do plecaka i resetuje slot. Plecak ma żółte „Załóż”; dla broni wybór dłoni (dwuręczne tylko główna). `WarcraftInventory.equip(h,id,hand)` przenosi zapisane parametry, premie, rzadkość i efekty na właściwy slot; akcesoria aktywuje. Zajęte sloty po potwierdzeniu zachowuje w plecaku, dwuręczna broń zwalnia obie dłonie. Broń Duszy używa dedykowanego `WarcraftForge.equip`, zachowującego zasadę jednej Broni Duszy. Test `narzedzia-pages/unequip.test.cjs`: pełen cykl zdjęcia/założenia 9 slotów, obie dłonie, zamiana na dwuręczną, zapis i mobile.

## Broń Duszy — tylko jedna

Najnowsze polecenie: zmiana Broni Duszy **usuwa poprzednią**, zamiast przenosić ją do plecaka. `WarcraftForge.equip` usuwa też wcześniejsze kopie Broni Duszy z plecaka przy wyborze, pozostawiając jedną w rękach. Pozostałe, zwykłe przedmioty z zajmowanych dłoni nadal zachowuje w plecaku. Opis i potwierdzenie w UI zostały dostosowane.

## Krasnolud i pasywy Paladyna — ostatnia poprawka

- `WarcraftSourceAbilities` pokazuje Pragnienie odkryć i Mocarną Głowę jako bierne zdolności rasowe (str. 22).
- `WarcraftEquipment.magicalItems(h)` liczy aktywne części pancerza/akcesoria i aktywnie dzierżone przedmioty rzadkości magic/artifact/relic. Nie liczy plecaka, pustych rąk ani zablokowanej drugiej dłoni. `WarcraftSkills.racial` daje Krasnoludowi +1 SPT/+1 STA za przedmiot; opis Pragnienia pokazuje bieżącą liczbę i nazwy.
- `WarcraftAbilityEffects.attributeBonuses(h,{a,skillState})` sprawdza aktywne Nauki Miłosierdzia i daje +6 SPT/+6 CHA **przed** obliczaniem statystyk pochodnych, bez wywoływania calculate z state. `efekty-broni.js` obniża obrażenia wszystkich ataków i strzałów podstawowych o 2, zachowując inne modyfikacje. `h.basicAttackTarget` ordinary/demon/void/undead; dropdown pod statystykami wyłącza karę dla trzech wyjątków. Pole jest walidowane i zapisywane. Bierne premie nie nadpisują ręcznych pól.
- Talenty Paladyna poziomu 10 (Cel Życia: Światło/Ochrona/Pomsta) otwierają III krąg odpowiedniej księgi i dodają +5 do pola Szansa jej zdolności. Nie przyznają zdolności automatycznie, nadal trzeba je wykupić.
- Nowy test: `narzedzia-pages/dwarf-paladin-passives.test.cjs`. Przeszły też forge-cleric, weapon-effects, magic-blade, all-paths, book-access-refunds, talents, ability-effects.

## Bieżący priorytet: Kleryk Kuźni (Paladyn)

Użytkownik przeszedł do Kleryka Kuźni. Nowszy stan i ograniczenia: `KLERYK-KUZNI-STATUS.md`. Moduł `kleryk-kuzni.js` rejestruje cztery Bronie Duszy i 20 Wzmocnień z suplementu str. 525–528. Dropdown Broni Duszy w Bonusach ze ścieżki wyposaża dłonie; poprzednie przedmioty zachowuje w plecaku po potwierdzeniu. `h.forge={weapon,learned,exchangedAt}` walidowane w app.js. Wzmocnienia poznawane w katalogu (limit zamiast kosztu PU, którego tabela nie podaje); osobna czwarta zakładka Wzmocnienia. Kowal poza limitem, nauka innych jawna. Inżynier aktywuje Majstra i pulę 4 PU tylko na projekty Technologii bez ręcznego potwierdzania. Walka oburącz: +3 WS i drugi wiersz obrażeń także przy identycznych broniach. Test `narzedzia-pages/forge-cleric.test.cjs`. Nie zakładaj pełnej automatyki wszystkich perków, wytwarzania ani nakładania Wzmocnień.

## Doprecyzowanie limitów i zakładka Glify

Posiadane zdolności mają trzy zakładki: Bierne, Aktywne, Glify. Sześć Glifów Magicznego Ostrza znajduje się wyłącznie w Glifach. Rzucenie niedarmowej zdolności zapisuje wspólny znacznik `castingTurns.uses['turn:nonfree']` i blokuje **wszystkie** inne niedarmowe zdolności do następnej tury. Darmowe nie zużywają tego wspólnego limitu i zachowują własne ograniczenia. Test: `casting-turns.test.cjs`.

## Limity rzucania i zwijane Szaleństwo

`rzucanie-zdolnosci.js`: `castingTurns={turn,uses}` zapisywane i walidowane przez `validateTurns`. Po udanym rzuceniu niedarmowa zdolność blokuje się na turę; darmowa respektuje rozpoznane liczbowe limity z opisu (bez limitu pozostaje dostępna). `Następna tura` w Zdolnościach przesuwa licznik, nie odnawia zasobów. Obsługiwane również „raz na N tur” i wspólna pula Wypatroszenia/Patroszącego Strzału. Nietypowe limity, inne pule wspólne i limity dzienne nadal ręczne. Limity są sprawdzane w modelu, nie tylko na przycisku. Zasady Szaleństwa w `uklad.js` są domyślnie zwiniętym `details`. Test `narzedzia-pages/casting-turns.test.cjs`.

## Najnowsza korekta użytkownika — Tajemna Mobilność

Obowiązuje oryginalna zasada: koszt Błysku zwiększony o 2, czyli **3 Energii łącznie**. Wcześniejsze uzgodnienie 2 łącznie jest nieaktualne. Usunięto podmiany tekstu w Bonusach ze ścieżki i Zdolnościach: opis Tajemnej Mobilności pochodzi z oryginalnego podręcznika. Rzucanie odlicza 3 Energii.

## Uzupełnienie audytu 2026-10-19

Nowszy szczegółowy stan: `MAGICZNE-OSTRZE-AUDYT.md`. Dodano darmowe Nieczyste zagrywki z ograniczeniem Szermierza, alternatywny talent Maga 10 (WarcraftTalents.options), Walkę III i dostęp wyłącznie do Zabójczej Kombinacji, +1 Przygotowania za Gotowe znaki, sześć aktywnych Glifów z wymaganiami, regenerację Łańcucha przy zwykłych Glifach i rozpoznawalne koszty późnych perków. Glify rzucające zaklęcia nadal wymagają osobnego wybrania zaklęcia i ręcznej regeneracji. Skumulowana Moc i wyzwalacze czasowe nie są automatyczne. Test: `narzedzia-pages/magic-blade-audit.test.cjs`.

## Bieżący priorytet — Magiczne Ostrze (2026-10-19)

**Kontynuujemy dopracowywanie ścieżki Maga „Magiczne Ostrze”. Nie pytaj, którą ścieżkę wybieramy.** Przeczytaj najpierw tę sekcję i `SCIEZKI-STATUS.md`. Dalsze sekcje dokumentu są częściowo historyczne; przy sprzeczności ta sekcja ma pierwszeństwo.

### Źródła i uzgodnienia z użytkownikiem

- Pełny opis ścieżki: `BOOK.pages`, str. **166**. Glify: suplement na str. **529**. Szybki Atak: Księga Walki Łotra, str. **288**. Błysk: str. **379**. Reakcje: str. **9**; rangi Parady/Uniku/Spostrzegawczości: str. **189**.
- **Ważne rozróżnienie:** perk ścieżki **Jednoręczność** daje dodatkową reakcję z karą −15 do szansy tej reakcji. Obrażenia jednoręcznej broni zmienia zdolność bierna **Szybki Atak**. Użytkownik mówił o „jednoręczności” przy obrażeniach; wyjaśniono to i zachowano rozdział mechanik.
- **Jawne odstępstwo od podręcznika:** przy Tajemnej Mobilności Błysk ma koszt **łącznie 2 Energii**, zgodnie z dosłownym poleceniem użytkownika. Podręcznik mówi „koszt zwiększony o 2”, co przy bazowej 1 Energii dawałoby 3. Rozbieżność została wskazana użytkownikowi; nie zmieniaj po cichu na 3.
- „Dostępne Reakcje” to wyliczony **stały limit na turę**, nie licznik zużywania/resetowania tur.
- Nie generuj ani nie publikuj paczki Cloudflare bez osobnej prośby. Nadal praca na bieżących źródłach, bez repozytorium Git.

### Co już działa w Magicznym Ostrzu

1. Stałe Cechy ścieżki +2 WS/+2 AGY/+2 INT, księga Walki Łotra (I–II), darmowy Szybki Atak. Granty są w `granty-sciezek.js`, dostęp w `zdolnosci.js`.
2. Panel ścieżki pokazuje progi i zapisane wybory. Odnośniki do **Glifów, str. 529**, są przy dotyczących ich perkach i w szczegółach zdolności pochodzenia. To odnośniki do suplementu, **nie pełny silnik wybierania i rzucania Glifów**.
3. **Pancerze Lekkie (7): −4 maksymalnej Energii** po faktycznym wybraniu. Reguła w `mechanika-sciezek.js`. Opis dostępu do lekkiego pancerza pozostaje tekstowy — uprawnienia do typów zbroi nie są ogólnie egzekwowane przez edytor wyposażenia.
4. **Tajemna Mobilność (7):** bierna zdolność pochodzenia. Modyfikuje rzeczywisty opis Błysku: `Czas rzucania: darmowe`, `Koszt: 2 Energii`, `Ograniczenie: Można użyć raz na turę.` Zmienione pola są zielone. Jest widoczna w „Wpływie posiadanych zdolności pasywnych”. „Rzuć” odlicza **2**, nie bazową 1 Energię. Metadane czasu rzucania również się aktualizują. Limit raz na turę jest informacją, nie automatyczną blokadą kolejnego kliknięcia.
5. **Reakcja tajemna (7): +1 reakcja**, z informacją o karze −25 do szansy tej dodatkowej reakcji, nie do wszystkich reakcji. Jednoręczność daje osobno +1 z karą −15 przy rozpoznanej wolnej drugiej dłoni.
6. **Szybki Atak i obrażenia używanej broni:** jednoręczne ataki wręcz otrzymują AGY/20. Gdy druga dłoń jest pusta: kość co najmniej 1d8 i AGY/15. Działa dla broni w **dowolnej dłoni**. Tarcza, przedmiot lub druga broń blokują wariant za pustą dłoń, ale nie samo AGY/20. Broń dwuręczna oraz rzuty/strzały nie dostają tej modyfikacji. Zachowane są ręczne bonusy do obrażeń. Kość własnej broni większa niż d8 nie jest obniżana do d8.
7. Na **„Twojej karcie”** i w Ekwipunku zmieniona kość, przelicznik i wynik są zielone; podpowiedź pokazuje parametr bazowy. Druga faktycznie używana broń ma dodatkowy wiersz obrażeń, jeśli różni się wynik **lub wzór**. Identyczne warianty nie są dublowane. Analogicznie obsłużono drugą broń strzelecką. Samo wyposażenie drugiej broni nie daje dodatkowego ataku.
8. Zmiana perka, ścieżki, poziomu lub ekwipunku przelicza efekty od podstaw. Dane zapisanej broni nie są trwale modyfikowane przez pasyw.

### Moduły i istotne punkty integracji

- `dane-sciezek.js` — wygenerowane pełne opisy 114 ścieżek. **Nie edytuj ręcznie wygenerowanych opisów jako sposobu wdrażania mechaniki.** Generator: `narzedzia-aktualizacji/build-paths.cjs`.
- `mechanika-sciezek.js` / `WarcraftPaths`: `entry`, `perks`, `selected`, `saved`, `validate`, `totals`, `grants`, `rights`, `explicitChoice`, `chosen`. Wybory są w `h.pathBonuses['Mag|Magiczne Ostrze']`, oddzielnie od zakupów PU. Aktualny wybór poziomu 7 ma ID bloku `l7-2`; identyfikatory perków znajdują się w katalogu. Nie zmieniaj ID bez migracji.
- `bonusy-sciezek.js` / `WarcraftPathBonuses` zachowuje dedykowany wariant Kapłana Uczty i deleguje obsługę innych ścieżek. **`active()` tego modułu nadal oznacza tylko Kapłana Uczty**, nie dowolną ścieżkę.
- `zdolnosci-pochodzenia.js` — bierne i aktywne perki pochodzenia. Tajemna Mobilność ma jawny wyjątek klasyfikujący ją jako bierną. Cache uwzględnia wybory ścieżki/talenty/zakupy. Zachowano dawny schemat ID źródeł (ścieżka + poziom + nazwa), żeby nie utracić historii nabycia.
- `efekty-zdolnosci.js`: `model()` uwzględnia już **bierne zdolności pochodzenia**, nie tylko posiadane z ksiąg. Jawne reguły Tajemnej Mobilności są tutaj. `effective()` daje tekst do prezentacji **i naliczania kosztów**, `render()` wyróżnia zmienione pola klasą `.ability-effect-change`. Dla aktywnego perka ścieżki nie uzależniamy efektu od przypadkowej daty jego pierwszego wyrenderowania w historii.
- `rzucanie-zdolnosci.js` korzysta z `effective()`. Nie nadpisuj wyłącznie etykiet UI — koszt musi zgadzać się z faktycznym odliczaniem.
- `bronie.js` / `WarcraftWeapons.attacks()` daje teraz `damageParts:{die,attr,divisor,flat,modifier}` dla ataków bronią.
- **`efekty-broni.js` / `WarcraftWeaponEffects.apply(h,c)`** nakłada jawny efekt Szybkiego Ataku na obliczone ataki. Sprawdza rzeczywistą aktywność zdolności przez `WarcraftAbilities.state()`, a przy zakupie także poziom nabycia (darmowy grant nie jest blokowany przez przypadkową późniejszą datę zapisania historii). Zachowuje `baseDamageParts` i `damageSources`; modyfikuje obiekt ataku, który współdzielą `c.attacks.basic` i `c.attacks.melee[0]`.
- `app.js`: `calculate()` najpierw buduje bazowy wynik, potem wywołuje `WarcraftWeaponEffects.apply`, wylicza reakcje i stosuje Szaleństwo. **Nie wywołuj `calculate()` z wnętrza `WarcraftAbilities.state()` ani efektów broni — powstałaby rekursja.** `damageRow()` renderuje zielone składniki i wartości bazowe. Używaj zwykłego tekstu w modelu, HTML wyłącznie w rendererze.
- **`reakcje.js` / `WarcraftReactions.state(h,c)`** — baza 1, Jednoręczność, Reakcja tajemna, Wilk Morski Pogromcy. Wynik: `c.reactionState` i `c.stats.reactions`. Notatki: darmowa pierwsza Parada i pierwszy Unik przy randze 3, darmowy Blok, +1 czasowa reakcja w pierwszych dwóch turach ze Spostrzegawczości (3). Nie dodajemy tych darmowych/czasowych reakcji bezwarunkowo do stałego limitu.
- `uklad.js` tworzy `#availableReactions` w kolumnie statystyk. Pola `#reactionTotal`, `#reactionSources`, `#reactionHelp` aktualizuje `app.js`.
- `karta.css`: `.weapon-effect-change`, `.ability-effect-change`; zielony `#81dc91`, osobne kolory druku.

### Uwaga: nieukończone mechaniki i możliwe następne kroki

- **Magiczne Ostrze nie jest w całości wdrożone.** Nadal trzeba sprawdzać każdy perk ze str. 166 i jego powiązania. Same opisy w panelu/Zdolnościach nie oznaczają działania.
- Szermierz: brak pełnego wdrożenia dodatkowej zdolności **Nieczyste zagrywki**, jej ograniczenia powtarzania akcji oraz alternatywnego talentu poziomu 10 i wynikającego z niego dostępu do Zabójczej Kombinacji.
- Glify, Gotowe znaki (w tym +1 Punkt Przygotowania), Łańcuch Znaków Magicznych, Skumulowana Moc, Wachlarz Mieczy i Mur Ostrzy: nie zakładaj automatyzacji ich wszystkich efektów, zasobów, wyzwalaczy czy kosztów.
- Tajemna Mobilność: zwolnienie z Energii, gdy darmowy Błysk pochodzi z **innego źródła**, nie jest jeszcze rozpoznawane automatycznie; rozliczenie ręczne.
- Szybki Atak automatycznie stosuje AGY do obrażeń — nie ma przełącznika zachowania STR mimo podręcznikowego „możesz”. Nie przypisuj tej reguły Jednoręczności i nie udawaj wdrożenia wszystkich innych pasywów obrażeń.
- **Znana niespójność do sprawdzenia przy dalszym dopracowaniu:** obrażenia Szybkiego Ataku działają symetrycznie dla obu dłoni, ale `reakcje.js` nadal rozpoznaje Jednoręczność przez pustą zapisaną dłoń `off` i brak dwuręcznego chwytu `main`. Nie uogólniono jeszcze tego sprawdzania do wolnej dłoni po dowolnej stronie. Zmianę oprzyj na zasadach i oczekiwaniu użytkownika; nie pomyl z dopiero co poprawionymi obrażeniami.
- Wiele innych premii do reakcji i obrażeń z całego podręcznika nadal nie jest wdrożonych. Nie dodawaj warunkowych premii do stałych statystyk bez sprawdzenia warunków.

### Pozostałe zmiany z ostatniej rozmowy — zachować

- **Rozmiar obok Bonusów ścieżki:** `.path-size-row` w `uklad.js`/`karta.css`, osobny wiersz dwóch kolumn z `align-items:start`. Rozwinięcie bonusów nie przesuwa Rozmiaru w dół. Linki do podręcznika pozostają pod Rozmiarem. Test układu ma już założenie położenia względem nagłówka bonusów, nie dawnego wrappera pola ścieżki.
- **Katalog ksiąg:** funkcja dostępów już wcześniej istniała. Nie twierdzić, że została stworzona od nowa. Poprawiono tylko wyjątki: wszystkie widoki katalogu (Dostępne/Posiadane/Zakupione) wymagają `s.available(a)`; filtr Księga pokazuje wyłącznie aktualnie dostępne księgi. Dawny zakup nie daje dostępu. Zachowano automatyczne i ręczne uprawnienia do konkretnych kręgów. Lista posiadanych zdolności jest osobnym widokiem od katalogu.
- **Zwroty PU przy zmianie klasy/ścieżki:** `WarcraftAbilities.professionChangePlan(h,field,value,calculate)` planuje na kopii i iteracyjnie usuwa niedostępne lub nieaktywne zakupy (także po utracie wymagań zależnych). `app.js` pokazuje potwierdzenie, jeśli były zakupy. Anulowanie nie zmienia danych ani wyboru formularza. Zatwierdzenie cofa zakupy do właściwych pul: zwykłej, podstawowej lub tej samej ograniczonej. **Nie dopisujemy równocześnie `extraPU`**, bo punkty wracają przez zmniejszenie wydatków. Nieaktywna pula ograniczona nie staje się zwykłymi PU. Zachowywane są nadal dostępne zakupy, ręczne dostępy, wybory ścieżek i nieznane archiwa; historia nabycia zwróconej zdolności jest usuwana, chyba że nadal jest darmowo posiadana.
- **Kupowanie przy niespełnionych wymaganiach:** przyciski są nieaktywne i wizualnie wyszarzone (`[data-buy-ability]:disabled`, `#bookPoolBuy:disabled`), z podpowiedzią powodu. Niespełnione wymagania blokują także zakup za PU podstawowe. Handler zakupu dodatkowo sprawdza wymagania, więc sam wygląd nie jest zabezpieczeniem.
- Wspólna obsługa ścieżek: 114 ścieżek, 657 bloków poziomów, ale **nie wszystkie mechaniki**. `SCIEZKI-STATUS.md` rozróżnia katalog i rzeczywiste efekty. „Dotyk Natury” Kaznodziei Xaviusa pozostaje znanym nierozstrzygniętym grantem; testy celowo oczekują tego jednego ostrzeżenia.

### Testy i uruchamianie

Node/Playwright jak w sekcji 7 poniżej. Nowe testy używają istniejącej instalacji Playwright w `C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools`; nie wymagają instalowania zależności projektu. Używają izolowanego kontekstu, nie prawdziwego profilu gracza.

Najważniejsze dla następnego etapu:

```powershell
node narzedzia-pages/weapon-effects.test.cjs
node narzedzia-pages/magic-blade.test.cjs
node narzedzia-pages/book-access-refunds.test.cjs
node narzedzia-pages/disabled-purchases.test.cjs
node narzedzia-pages/path-size-layout.test.cjs
```

- `weapon-effects`: obie dłonie, jedna broń, tarcza/przedmiot, dwie różne i dwie identyczne bronie, brak broni, dwuręczność, osobne obrażenia rzutu, zielone składniki i tooltipy, cofanie efektu, wielokrotne obliczenia, zapis, 390 px.
- `magic-blade`: odnośnik Glifów, −4 Energii, bierna modyfikacja Błysku i odliczanie 2 Energii, zielony limit raz na turę, reakcje i notatki rang, cofanie efektów, zapis, mobile.
- `book-access-refunds`: uprawnienia automatyczne/ręczne, trzy widoki katalogu, plan na kopii, anulowanie/zatwierdzenie, zachowanie dostępnych zakupów, zwroty do trzech rodzajów pul i zapis.
- `disabled-purchases`: wystarczające PU, ale niespełnione wymagania — zakup blokowany i szary; możliwe zakupy pozostają aktywne.
- `path-size-layout`: wspólna linia Rozmiaru/Bonusów ścieżki i brak przesunięcia po rozwinięciu, desktop i 390 px.

Ostatnio przeszły: `weapon-effects`, `magic-blade`, `insanity`, `all-paths` (1311 przypadków poziomów, 871 opcji), `ability-formulas`, `book-access-refunds`, `summary-layout`. Wcześniej w tej rozmowie przeszły również `ability-effects`, `casting`, `resources`, `owned-tabs`, `path-bonuses`, `talents`, `disabled-purchases`, `path-size-layout`. **Nie oznacza to ponownego uruchomienia całej kolekcji po ostatniej zmianie.** Nie uruchamiaj testów pakowania jako pretekstu do generowania wydania.

### Tekst startowy do nowego chatu

> Kontynuujemy Warcraft — Karta postaci w `D:\RPG\Filipowy WoW\Warcraft - Karta Bohatera`. Przeczytaj `HANDOFF.md`, zaczynając od „Bieżący priorytet — Magiczne Ostrze”, oraz `SCIEZKI-STATUS.md`. Skupiamy się teraz na dopracowaniu Magicznego Ostrza (Mag, str. 166; Glify str. 529), nie na wyborze kolejnej ścieżki. Zachowaj już wdrożone efekty Błysku, Energii, reakcji, Szybkiego Ataku i zielonych obrażeń obu dłoni oraz działanie zapisów, dostępów do ksiąg i potwierdzanych zwrotów PU. Błysk z Tajemnej Mobilności ma na życzenie użytkownika koszt łącznie 2 Energii. Nie utożsamiaj Jednoręczności (reakcja) ze Szybkim Atakiem (obrażenia). Nie twierdź, że wszystkie mechaniki ścieżki już działają. Nie generuj paczki Cloudflare bez osobnej prośby.

---

## Aktualizacja: wspólna obsługa wszystkich ścieżek

Nowszy stan opisuje `SCIEZKI-STATUS.md` — przeczytaj go przed sekcjami historycznymi poniżej. Dodano katalog 114 ścieżek (`dane-sciezek.js`), wspólny moduł wyborów i części mechanik (`mechanika-sciezek.js`) oraz jawne granty (`granty-sciezek.js`). `WarcraftPathBonuses.active()` nadal oznacza dedykowany wariant Kapłana Uczty; inne ścieżki obsługuje `WarcraftPaths`. Walidacja i `attributes/grants` istniejącego modułu delegują do nowego API. `WarcraftSkills.state()` i `calculate()` korzystają z aktywnych premii nowego modułu, a `WarcraftSourceAbilities` pokazuje również bierne perki oraz respektuje zapisane wybory. Cache uwzględnia `pathBonuses` i zakupy zdolności.

**Nie ukończono pełnej automatyzacji wszystkich efektów ścieżek.** Lista braków i dokładny zakres automatyczny są w `SCIEZKI-STATUS.md`. Nie utożsamiaj pełnego katalogu opisów z pełną implementacją. Nowy test: `node narzedzia-pages/all-paths.test.cjs`.

---

Dokument do rozpoczęcia pracy w nowej sesji. Stan po wdrożeniu Progu Obłędu, przed dalszym rozwijaniem ścieżek. Bieżące pliki źródłowe są nowsze niż ostatnia paczka publikacyjna.

## 1. Cel i miejsce pracy

Projekt: `D:\RPG\Filipowy WoW\Warcraft - Karta Bohatera`.

Polskojęzyczna karta postaci do autorskiego Warcraft RPG i przeszukiwalny podręcznik (572 strony, wersja zasad v10.1.0). To aplikacja przeglądarkowa bez kont i backendu: vanilla HTML/CSS/JavaScript, działająca również offline przez dwuklik `index.html`. To nie jest projekt React/Node wymagający bundlera; Node służy głównie narzędziom i testom.

Najbliższy priorytet użytkownika: **dopracowanie ścieżki Maga „Magiczne Ostrze”** — szczegóły aktualnego stanu na początku tego dokumentu.

Nie zakładaj, że użytkownik chce przepisać aplikację lub zmieniać technologię. Ścieżka została już wskazana: Magiczne Ostrze.

## 2. Funkcjonalność

- Pięć zakładek karty: Podsumowanie, Cechy, Umiejętności, Ekwipunek, Zdolności.
- Rasa/podrasa, klasa/ścieżka, poziom, doświadczenie, talenty i rozwój za PU.
- Cechy, podstawowe/zaawansowane/bitewne umiejętności, szanse ataku, UM i statystyki pochodne.
- Broń, pancerz, bagaż, obciążenie, sklep, handel i portfel.
- Zdolności z ksiąg oraz pochodzenia; widoki Bierne/Aktywne, opisy, formuły, historia nabycia i efekty rozwoju.
- Rzucanie zdolności odejmuje rozpoznane koszty zasobów atomowo; przy niejednoznaczności rozliczenie pozostaje ręczne.
- Bieżące Życie, Energia, Kondycja i Przygotowanie; własne zasoby z limitem liczbowym lub wzorem.
- Szaleństwo, Fobie i manie, Próg Obłędu i kary do szans powodzenia.
- Automatyczny zapis, wiele postaci, duplikacja, eksport/import JSON i druk.
- Wbudowany podręcznik: wyszukiwanie, nawigacja i linki ze zdolności/perków.

## 3. Architektura i przepływ

`index.html` ładuje klasyczne skrypty w określonej kolejności (`defer`); moduły udostępniają globalne stałe i API, najczęściej przez IIFE, np. `WarcraftAbilities`. To nie są moduły ES import/export. Zanim dodasz zależność, sprawdź kolejność skryptów.

`app.js` zarządza stanem postaci, walidacją, zdarzeniami i renderowaniem. Istotne punkty wejścia: `calculate(h)` oblicza dane pochodne, `update()` odświeża kartę i zapis, `render()` synchronizuje pełny interfejs; wyszukaj ich aktualne definicje przed zmianą. `h` oznacza postać, `c` wynik obliczeń. `WarcraftTest` udostępnia m.in. `fresh()`, `calculate(h)` i `validate(raw)` do testów.

Typowy przepływ: zdarzenie formularza → zmiana `h` → przeliczenie `c` → odświeżenie UI → localStorage. Dane pochodne powinny wynikać z aktywnych źródeł, a nie z trwałego dopisywania premii do ręcznych pól przy każdym renderze.

### Mapa plików

| Plik | Odpowiedzialność |
| --- | --- |
| `app.js` | Model postaci, walidacja/migracje, główne obliczenia, UI i obsługa zmian |
| `index.html`, `uklad.js` | Bazowy DOM i przebudowa układu/zakładek; część elementów powstaje dynamicznie |
| `karta.css`, pozostałe CSS | Style karty i modułów; zachować responsywność i druk |
| `podrecznik.js` | Wbudowany `BOOK`, tekst stron i indeksy; źródło opisów, nie uniwersalny silnik mechanik |
| `sciezki.js` | `CLASS_PATHS`: klasy → nazwy ścieżek, strony, uwagi |
| `bonusy-sciezek.js` | `WarcraftPathBonuses`: obecnie dedykowana implementacja Kapłana Uczty |
| `talenty.js` | `WarcraftTalents`: wybory poziomów 5/10/15/20/25, katalog z tekstu podręcznika |
| `zdolnosci-pochodzenia.js` | `WarcraftSourceAbilities`: aktywne efekty rasy, ścieżki i wybranych talentów |
| `dane-zdolnosci.js` | `ABILITY_DATA`: katalog zdolności i ksiąg |
| `zdolnosci.js` | Dostępy do ksiąg/kręgów, wymagania, zakupy, darmowe granty i stan zdolności |
| `pule-ksiag.js` | Ograniczone pule PU z określonych źródeł, wybory i potwierdzenia warunków |
| `efekty-zdolnosci.js` | Historia nabycia, wymagane awanse, aktywność części opisów i zweryfikowane efekty bierne |
| `wzory-zdolnosci.js` | Bezpieczna arytmetyka opisów, zielone wyniki, zachowanie symbolicznych kości |
| `rzucanie-zdolnosci.js` | Rozpoznawanie kosztów i odejmowanie bieżących zasobów |
| `zasoby-wzory.js` | Strukturalny edytor i obliczanie wzorów limitów własnych zasobów |
| `szalenstwo.js` | Próg Obłędu, bonusy/wyjątki i kary do szans akcji |
| `umiejetnosci.js`, `dane-zasad.js` | Umiejętności, rangi, definicje i szanse |
| `balans.js`, `rasy.js` | Stałe obliczeń i dane ras |
| `ekwipunek.js`, `bronie.js`, `bagaz.js`, `handel.js` | Wyposażenie, ataki, ekwipunek i ekonomia |
| `doswiadczenie.js` | Obsługa doświadczenia |
| `wersja-zasad.js`, `narzedzia-aktualizacji/` | Wersjonowanie danych, aliasy i bezpieczne aktualizowanie zasad |
| `narzedzia-pages/` | Lokalny podgląd, pakowanie i testy przeglądarkowe |

## 4. Najważniejsze: wdrażanie ścieżek

### Obecny stan — nie pomylić katalogu z implementacją

Wiele ścieżek już jest na liście `CLASS_PATHS`. **Obecność nazwy, opisu lub zdolności w UI nie oznacza wdrożenia wszystkich premii i wyborów.**

`WarcraftSourceAbilities.path(h)` czyta fragmenty podręcznika według strony i nagłówków poziomów. Pokazuje rozpoznane stałe efekty aktywne, ale celowo pomija bloki „Wybierz…”, aby nie wybrać za gracza. Parser zależy od formatowania tekstu; wymaga weryfikacji zakresów stron. Nie wdraża automatycznie wszystkich bonusów liczbowych, zmian kosztów, wyjątków i efektów warunkowych.

`bonusy-sciezek.js` nie jest obecnie ogólnym rejestrem wszystkich ścieżek. Ma jeden klucz `Kapłan|Kapłan Uczty`, konkretne `milestones`, walidację, wybór przepisów, granty, bonusy cech i zdolności specjalizacyjne. UI w `app.js` także może mieć dedykowane fragmenty. Dodanie kolejnej ścieżki wymaga przejrzenia wszystkich wywołań `WarcraftPathBonuses`, nie tylko dopisania obiektu.

### Wzorzec referencyjny: Kapłan Uczty

- Poziom 1: dostęp do Księgi Kucharskiej, Podstawy Kuchni, wybór dwóch darmowych przepisów I kręgu, +3 STA/+2 SPT.
- Poziomy 3 i 7: zapisane wybory perków.
- Poziom 10: zdolność zależna od wybranego talentu kapłańskiego; dawny osobny wybór specjalizacji jest migrowany do talentów.
- Dalsze stałe perki i odnośnik do tabeli świąt na stronie 556.
- Wybory ścieżki oddzielone od zakupów PU; źródła oznaczone w opisach zdolności.

Traktuj to jako przykład integracji, nie jako dowód, że każdy efekt opisu automatycznie wpływa na wszystkie inne zdolności.

### Checklista dla każdej nowej ścieżki

1. Przeczytaj całą ścieżkę w `BOOK.pages`, włącznie z kontynuacjami. Ustal klasę, nazwę, strony, poziomy, ograniczenia wejścia i wybory. Nie rekonstruuj zasad z samej nazwy perka.
2. Sporządź tabelę: poziom / perk / stały czy wybór / warunek / efekt / moduł docelowy / automatyczny czy ręczny. Pokaż niejednoznaczności użytkownikowi.
3. Sprawdź wpis w `sciezki.js`; dodaj go tylko jeśli brakuje. Nowa autorska ścieżka bez strony podręcznika potrzebuje jawnych danych opisowych, nie przypadkowego odczytu sąsiedniej strony.
4. Zdefiniuj stabilne identyfikatory wyborów i ich walidację; zachowaj wybory przy czasowej zmianie ścieżki, jeśli taki model jest stosowany. Nie kasuj cudzych danych ani nie zmieniaj istniejących ID bez migracji.
5. Upewnij się, że perk działa dopiero od właściwego poziomu i po faktycznym wybraniu. Obniżenie poziomu lub zmiana ścieżki powinny wyłączyć efekt, a nie uszkodzić zapisaną historię.
6. Bonusy cech integruj z obliczeniami (np. `WarcraftPathBonuses.attributes(h)`), nie z ręcznym `other`. Bonusy pochodne, koszty i wyjątki dodawaj do właściwych warstw; unikaj podwójnego naliczania.
7. Księgi/kręgi: przejrzyj `WarcraftAbilities.access()` i `state()`. Rozróżniaj dostęp do księgi, dostęp do kręgu, darmową zdolność i fundusz PU. To cztery różne rzeczy.
8. Ograniczone PU implementuj w `pule-ksiag.js`: źródło, budżet, typy, księgi, kręgi, warunki i refundacja do tego samego źródła. Sam fundusz nie daje automatycznie dostępu do III kręgu.
9. Zdolności aktywne i mieszane dodaj do właściwego katalogu/źródła; podaj opis, pochodzenie, koszt i poziom. Sprawdź duplikaty z automatycznego parsera pochodzenia.
10. Efekty pasywne i zmiany istniejących zdolności wdrażaj jawnie w warstwie efektów. Sam opis nie zmienia parametrów. Warunków typu „raz dziennie”, „po zabiciu” czy „na głodnym celu” nie traktuj jak stałej premii.
11. Zapis/odczyt/eksport/import/duplikacja: nowe pola muszą przejść walidację w `app.js` lub walidatorze modułu. Nieznane pola mogą zniknąć przy imporcie, jeśli nie dodasz ich obsługi.
12. Dodaj testy granic poziomów, wszystkich opcji wyboru, zmiany ścieżki, wielokrotnych przeliczeń, zapisów i zależności z innymi modułami.

### Pułapki architektoniczne

- Wyszukuj odwołania do nazwy ścieżki w całym projekcie: część reguł jest celowo implementowana w konkretnych modułach, np. `szalenstwo.js`.
- `WarcraftSourceAbilities.owned()` ma cache oparty obecnie o rasę, podrasę, klasę, ścieżkę, poziom i talenty. Jeśli nowe wybory zmieniają zwracane zdolności, uwzględnij je w sygnaturze albo inaczej unieważniaj cache.
- Walidator `WarcraftPathBonuses.validate()` zna obecnie tylko Kapłana Uczty. Nowy rejestr musi zachować istniejący format i migracje.
- Nie buduj zależności kołowej: obliczenia postaci, stan zdolności i wymagania odwołują się do siebie. Testuj start strony i `calculate()` dla świeżej postaci.
- Parser tekstu podręcznika nie jest niezawodnym silnikiem zasad. Dla złożonych efektów preferuj jawne, zweryfikowane dane.
- Przy rozbudowie można zaproponować rejestr ścieżek z jednakowym API, ale nie wykonywać wielkiej przebudowy poza zakresem uzgodnionej ścieżki.

## 5. Stan, zapis i niezmienniki

- Klucz localStorage: `warcraft-rpg-10.1-local-v1`. Zapis zawiera listę `heroes` i identyfikator `selected`.
- Ważne pola: `className`, `path`, `level`, `race`, `subrace`, `attrs`, `talents`, `pathBonuses`, `restrictedPU`, `extraResources`, `insanity`, `phobiasManias`.
- `restrictedPU = {purchases:[{pool,ability}],choices:{},confirmed:[]}` — osobno od zwykłych i podstawowych PU.
- Dane są lokalne dla konkretnego originu. `file://`, lokalny podgląd i strona publiczna nie muszą współdzielić zapisu. Przenoszenie postaci: eksport/import JSON.
- Zachować istniejące zapisy i pola użytkownika. Nie czyścić localStorage w celu „naprawy”.
- Wyniki obliczeń zaokrąglać w dół; Pancerz może być prezentowany ułamkowo, ale redukcja obrażeń korzysta z części całkowitej.
- Nowe postacie startują z pełnymi podstawowymi zasobami. Awans dodaje dodatnią różnicę maksymalnego Życia/Energii/Kondycji, nie pełne odnowienie.
- Własny zasób: wzrost maksimum nie odnawia punktów; spadek ogranicza bieżące punkty do limitu.
- Dodatnie doświadczenie uwzględnia współczynnik doświadczenia, ujemne nie jest mnożone.
- Rozwój zdolności zależy od poziomu nabycia i wymaganych awansów. Nie wymyślać daty nabycia dla starych zapisów; służy do tego ręczna korekta.
- Formuły parsować bez `eval` i bez wykonywania tekstu jako kodu. Kości pozostają symboliczne.

### Własne zasoby

`extraResources[]` ma `{id,name,maximum,current}` i opcjonalne `formula:{version:1,tokens:[...]}`. Tokeny: `number`, `operator` (`+ - x / ( )`), `value` z kluczem np. `attr:STA`, `skill:<id>`, `hp`, `energy`, `level`, `insanity`.

Limity wzorów są zaokrąglane w dół i ograniczone do 0–1 000 000; błąd wzoru zachowuje ostatnie maksimum i pokazuje komunikat. Życie/Energia w zmiennych oznaczają maksimum. Zaawansowane MBB/MBS oznaczają szansę ataku wręcz/dystansowego, SM — szansę UM; brak broni dystansowej oznacza brak wartości, nie zero. To przyjęta interpretacja, którą można uzgodnić przy zmianie zasad.

## 6. Ostatnio wdrożone: Szaleństwo i Próg Obłędu

Zasady na stronach 495–496; opis efektu Obłędu także w podręczniku. UI: licznik Szaleństwa / PO, status, źródła bonusów, rozwijane modyfikatory, zasady i notatki Fobie i manie.

- Bazowy PO = 100. Osiągnięcie progu daje karę 5; każdy punkt ponad próg dodaje 1. Poniżej progu kara znika. Zwykłe Szaleństwo może przekraczać wyświetlane maksimum.
- `szalenstwo.js`: `state(h,c)` wyznacza próg i wyjątki; `apply(c,state)` nakłada karę na szanse ataków, umiejętności, Odwagę i blok. `c.actionPenalty`, `c.effectiveUm`, `c.insanityState` służą reszcie UI.
- Bazowe `c.um` pozostaje niezmienione, aby nie obniżać obrażeń/leczenia liczonych z UM. Kara dotyczy szansy powodzenia. Parser opisów odejmuje ją od rozpoznanych pól szans, bez podwójnej kary dla użytych umiejętności.
- Uwzględniono jawne bonusy rasowe, Kaznodzieję Xaviusa, rozpoznane bierne zdolności/talenty, potwierdzaną mutację Zdegenerowany Umysł (+50 PO i −5 INT), wybory Żołnierza Upadłych i ręczny bonus ze źródłem.
- Awatar Potępienia: zgromadzony bonus wpisywany ręcznie, maks. 25; aplikacja nie obserwuje zabójstw na stole.
- Zidentyfikowane wyjątki ścieżek wyłączają zwykłą karę Obłędu. **Ich własne obrażenia, dzienne kary i testy nie są w pełni automatyzowane** — UI informuje o osobnym rozliczeniu. Nie twierdzić, że wdrożono całą mechanikę tych ścieżek.
- Niezależny licznik `h.insanity` nie jest scalany z ewentualnym własnym zasobem nazwanym „Szaleństwo”.

## 7. Testowanie

Do codziennego podglądu uruchom `TESTUJ LOKALNIE.cmd` → **1** (aktualne źródła). Opcja **2** pokazuje ostatni istniejący ZIP, więc może prezentować starszą aplikację. Podgląd `narzedzia-pages/preview.cjs` nasłuchuje tylko na loopback i nie wymaga dodatkowego npm install.

Testy przeglądarkowe korzystają z Playwright dostępnego w:
`C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools`.

Przykład PowerShell:

```powershell
node 'D:\RPG\Filipowy WoW\Warcraft - Karta Bohatera\narzedzia-pages\resources.test.cjs' --deps 'C:\Users\marku\AppData\Local\Temp\opencode\warcraft-pdf-tools'
```

Nie wszystkie skrypty mają domyślnie ścieżkę zależności; błąd `Cannot find module 'playwright'` może oznaczać brak `--deps`, a nie regresję aplikacji.

Testy szczególnie istotne dla ścieżek:

- `path-bonuses.test.cjs`, `talents.test.cjs`, `owned-tabs.test.cjs`.
- `ability-effects.test.cjs`, `ability-formulas.test.cjs`, `casting.test.cjs`.
- `character-progress.test.cjs`, `resources.test.cjs`, `resource-formulas.test.cjs`.
- `insanity.test.cjs`, `summary-layout.test.cjs`, `preview.test.cjs`.

Po ostatnim wdrożeniu przeszły: `insanity`, `ability-formulas`, `casting`, `resource-formulas`, `resources` (ostatni z `--deps`). Nie oznacza to ponownego wykonania całego katalogu testów. Nowe ścieżki wymagają własnych scenariuszy.

Sprawdzać także start bez błędów JS, offline `file://`, szerokość 390 px, druk i import starego JSON. Testów nie uruchamiać na prawdziwym profilu użytkownika z jego zapisami.

## 8. Publikacja — ważne ograniczenia

- **Nie generować paczki Cloudflare po każdej zmianie.** Użytkownik zamawia ją osobno lub uruchamia `ZBUDUJ CLOUDFLARE PAGES.cmd`.
- Ostatnia wygenerowana paczka: `Cloudflare-Pages\v12.0\WARCRAFT-PAGES.zip`; jest starsza niż aktualne źródła. Nie traktować jej jako aktualnej kopii zapasowej źródeł.
- Publiczny projekt/adres zachować: `warcraft-karta`, `https://warcraft-karta.markusknight97.workers.dev/`.
- Publikacja to Workers Static Assets: ZIP przez **New deployment** w istniejącym projekcie. Nazwy lokalnych narzędzi „Pages” są historyczne.
- ZIP musi używać separatorów `/`, weryfikacji i istniejącego mechanizmu hashowania/retencji zasobów. Nie zastępować go zwykłym Windows Compress-Archive. Oryginalnego PDF nie dodawać do wydania publicznego.
- Przed testowaniem przyszłej paczki poprawić stare czterozakładkowe założenie w `zip-test.cjs`; aktualna karta ma pięć zakładek.

## 9. Start następnej sesji

1. Przeczytaj ten dokument, zaczynając od najnowszej sekcji na górze, oraz ewentualne instrukcje repozytorium. Obecna ścieżka: Magiczne Ostrze. Dalszy zakres wynika z kolejnego polecenia użytkownika.
2. Pracuj na bieżących źródłach, nie na rozpakowanej v12.0. Sprawdź stan plików — dotychczasowe zmiany były bezpośrednimi edycjami, bez commita/pusha/merge.
3. Przeczytaj stronę ścieżki i wszystkie punkty integracji. Przygotuj krótką tabelę perków i brakujących implementacji.
4. Wdrażaj etapami, zachowując dane postaci. Dodaj testy rzeczywistych skutków mechanicznych, nie tylko obecności opisów.
5. Podaj użytkownikowi, co działa automatycznie, co wymaga potwierdzenia i co pozostaje ręczne. Nie buduj wydania, jeśli o nie nie prosi.

### Tekst do wklejenia w nowej sesji

> Kontynuujemy rozwój Warcraft — Karta postaci w `D:\RPG\Filipowy WoW\Warcraft - Karta Bohatera`. Przeczytaj najnowszą sekcję `HANDOFF.md` i `SCIEZKI-STATUS.md`. Skupiamy się na Magicznym Ostrzu (Mag, str. 166; Glify str. 529). Zachowaj wdrożone modyfikacje Błysku (koszt łącznie 2 Energii na życzenie użytkownika), Energii, reakcji, Szybkiego Ataku i zielonych obrażeń broni w dowolnej dłoni. Nie myl Jednoręczności z premią obrażeń Szybkiego Ataku. Zachowaj offline, zapisy, dostępy do ksiąg i potwierdzane zwroty PU. Nie generuj paczki Cloudflare bez osobnej prośby. Dalszą pracę oprzyj na następnym poleceniu użytkownika, bez pytania o wybór ścieżki.
