# Żołnierz Upadłych — zakończenie wdrożenia

Źródło: Warcraft RPG **10.1.0**, str. 67; powiązane bonusy Krwi str. 402–404, talenty Śmierci str. 405, Tabela Zmian Pośmiertnych str. 521. Kontynuacja `ZMIANY-POSMIERTNE-ZOLNIERZ-2026-10-25.md`, nie zastępuje historycznych wyników tego dokumentu.

## Domknięte efekty ścieżki

- **Moce śmierci:** działające granty, MR 6 / 10 z Runami Śmierci, początek walki z połową maksimum, przyrost na końcu tury. Sprawdzono pierwszy rzut za MR jeszcze przed rozpoczęciem walki: plan korzysta z przyszłej połowy puli, płatność następuje już po jej odtworzeniu.
- **Redukcje maksimum:** przywołania, Zgrzybiały Osobnik, Plecak bez dna i Prawdziwe Wskrzeszenie zmniejszają Życie zamiast Energii. Procent Wskrzeszenia odnosi się do nowego zasobu. Zwolnienie rezerwacji nie leczy, również gdy postać miała pełne poprzednie maksimum.
- **Rycerz krwi / Krwotok:** właściwe kostki d4/d6/d8 i czas 2/3 tur; zgłoszenie rzeczywistego krytyka i przytomności celu. Pochłonięcie wszystkich zgłoszonych Krwawień leczy według wpisanego wyniku, nie losuje za gracza.
- **Łaknące Ostrze:** osobne zgłoszenie pokonania/zabicia w panelu tej ścieżki; zabicie daje dwa użycia, pokonanie jedno. Trafienie atakiem podstawowym zużywa jedno użycie i otwiera rozliczenie d4 + SPT/20. Chybienie zachowuje efekt. Oczekujący rzut przechodzi przez zapis/reload; rozliczenie nie może leczyć dwa razy. Nie przywrócono usuniętych wcześniej ogólnych zdarzeń upadku przeciwnika.
- **Nieuchronna Śmierć:** darmowy atak okazji, rzeczywisty d4 Szaleństwa również przy porażce, odnowienie 4/1 tur i dodatkowy krytyk powyżej 75.
- **Echo umarłych:** dopłata 2 MR, podwojenie zasięgu, jeden powtórzony efekt na początku następnej tury, także po reloadzie; bez ponownego kosztu i rzutu. Własny wdrożony efekt Okrzyku Obronnego jest ponawiany automatycznie. Skutki okrzyków na innych istotach pozostają do rozliczenia na ich kartach.
- **W objęciach śmierci:** aktywny Bastion jako warunek, 2 MR i wpisany d4, wydłużenie czasu i limit dzienny. Nieudana walidacja nie dodaje Szaleństwa.
- **Zmarły Czempion:** granty trzech zdolności przy Władcy Śmierci; z innym talentem poziomu 10 Krwawienie trwa dłużej. Cios w Serce leczy po potwierdzonym trafieniu wzmocnionym Ciosem Krzyżowca, uwzględnia broń dwuręczną i krytyk. Zagotowanie Krwi zmienia Konsekrację w rozbłysk za pół tury, obniża koszt za potwierdzone trafione cele i daje do +5 następnemu trafionemu atakowi przez minutę. Rzeźnia rozlicza rzeczywisty d6 z obrażeń Unicestwienia.
- **Unicestwienie:** kolejne trafienia atakami podstawowymi podnoszą szansę o 5 i obniżają koszt o 1; bonus zanika po minucie bez ataku, zużywa go najbliższa próba zdolności. Atak/strzał są rozróżniane — strzał nie zużywa wzmocnień przeznaczonych dla ataku podstawowego.
- **Odrzucenie śmiertelności:** wcześniejsza wspólna warstwa Tabeli 521 pozostaje aktywna, bez zmiany pierwotnej rasy.
- **Granica Poczytalności:** limit Szaleństwa i obrażenia za nadmiar działają dla rzutów ścieżki, ręcznego przyrostu oraz przyrostu z obsługiwanej zdolności Cienia. Zachowano zgodność dawnych zaznaczeń wyboru Granicy/Awatara; jawny wybór w ścieżce ma pierwszeństwo.
- **Kontrola Posoki:** +4 SPT oraz jednorazowa zniżka łącznego kosztu Życia, po zamianie kosztu przez Krwawy Pakt.
- **Mistrz Krwi:** księga I/II, 3 PU i zapisany wybór dodatkowego talentu. Pole Krwi jest rzucalne; opisy Lepkiej Krwi/Globulki i dodatkowe skutki właściwych zdolności są prezentowane.
- **Awatar Potępienia:** na końcu tury powstaje oczekujące rozliczenie obrażeń. Następna tura wymaga rozstrzygnięcia poprzedniego efektu. Potwierdzone przynajmniej jedno zabójstwo daje **jedno** +1 PO (łącznie do 25) i jedną natychmiastową ofensywę o zwykłym czasie 0,5 tury. Ta ofensywa omija czas/limit rodzaju akcji, ale nie koszty zasobów, odnowienia i rzut. Powtórne zgłoszenie nie daje drugiej nagrody. Koniec walki usuwa oczekujące zdarzenie i niewykorzystaną ofensywę, zachowując zgromadzony PO.

## Powiązane talenty Śmierci

`assets/zolnierz-upadlych-talenty.js`, defer po `zolnierz-upadlych.js`:

- Lodowata Krew: koszt i czas, odporność na kontrolę tłumu do początku następnej tury.
- Władca Śmierci: istniejąca wspólna obsługa specjalizacji zapewnia III krąg i +5 szansy.
- Aura Szału: informacja do rozliczenia na sojusznikach, bez bezpodstawnego bonusu dla własnych przywołań.
- Aura Umarłych: obrażenia własnych szkieletów 1d8+2, nowe przywołania +2 tury i przesunięcie progu śmierci o 5 w stronę dalszej granicy.
- Desakracja: zniżka, opcjonalna dopłata MR, dodatkowe obrażenia oraz potwierdzenie objęcia postaci własnym efektem i rzeczywisty wynik leczenia.
- Hebanowy Pancerz: +5 Życia, +2 Energii/Gniewu, +3% krytyka.
- Szkieletowy Giermek: dropdown istniejącego własnego szkieletu, stała kontrola, brak rezerwacji/wyłączenie z limitu Kontroli Zmarłych i bonusy profilu. Ożywione Zwłoki z tabelki 225 mają Stertę Kości i są tu obsługiwane jako szkielet. Nie podmieniono ich ręcznych korekt; po zmianie talentu wracają zwykłe zasady rekordu. Upływ długiego czasu nie iteruje po niewygasającym Giermku.
- Runiczne Ostrze: wybór jednej dodatkowej runy str. 78, jej użycia i limit godzinny powiększony o 1; wykorzystanie i odnowienie liczone zegarem gry, nie zegarem komputera. Runa Popielnego Lodowca zwiększa dostępne reakcje, Upadłego Krzyżowca daje niekumulowane bonusy, Antymagiczna opisuje warunki przekierowania cudzej zdolności.
- Tarcza Antymagiczna / Absolutna Ochrona: osobna ograniczona absorpcja, aktywacja po zejściu poniżej 25% Życia, odnowienie godzinne i wygaśnięcie na początku następnej tury. Podgląd obrażeń niczego nie zużywa. Dla przebijających/prawdziwych użytkownik potwierdza magiczne pochodzenie w formularzu obrażeń; Absolutna Ochrona obejmuje także fizyczne i daje +10 absorpcji.

## Model obsługi / granice zakresu

To zakończenie **ścieżki**, nie deklaracja pełnej automatyki całej Czarnej Księgi Śmierci, Nekromancji czy Krwi. Nie powstał rejestr wrogów: przytomność, trafienia po reakcjach, zabójstwa, cudze Osłony i stany, Globulki, obszary oraz wyniki kości nadal potwierdza gracz. Karta automatyzuje własne wynikające z tych potwierdzeń koszty, bonusy, limity i leczenie. Anulowanie pytania przed rzutem nie pobiera kosztu.

Nowy opcjonalny stan `fallenSoldier` przechowuje wykorzystania/oczekujące rozliczenia i wybór Giermka; wybór talentu Krwi/runy nadal w `pathBonuses`. Nie zmieniono dotychczasowych identyfikatorów ani klucza localStorage, nie migrowano pliku głównego, nie modyfikowano oryginalnego PDF, HANDOFF.md ani prawdziwego profilu. Nie publikowano/buildowano Cloudflare.

## Testy

- `fallen-soldier-finish`: **112 sprawdzeń funkcji**, rzeczywiste UI Awatara/natychmiastowej ofensywy, Zrywu, pierwszej płatności MR, Giermka i wyboru talentu Krwi; anulowanie, reload, mobile. Dodatkowo starsze `fallen-soldier`: 32 i `posthumous`: 200.
- Końcowa regresja **26/26 PASS**. Historyczne hashe `warrior-paths-review`, `ability-state-review`, `companions-review` pozostały bez zmian.
- W starszym `class-books-decisions` doprecyzowano **wyłącznie fixture drugiej próby ataku w tej samej turze**: dodano jawne `allowException:true`, ponieważ scenariusz sprawdza zużycie wzmocnień, nie pominięcie istniejącego limitu Ataku. Nie osłabiono limitu w aplikacji ani asercji efektów.
- Testy `require.resolve('playwright')` wymagają w obecnym odtworzonym środowisku ustawienia `NODE_PATH` na lokalne `.tmp/testy/browser-tools/node_modules`. Niczego nie instalowano na C:. Pierwszy łączny przebieg przerwał limit polecenia 240 s; powtórzony z 600 s zakończył się w całości.

```powershell
$env:NODE_PATH = Join-Path (Get-Location) '.tmp\testy\browser-tools\node_modules'
node narzedzia-pages/regresja.cjs fallen-soldier-finish fallen-soldier posthumous warrior-books warrior-paths-review ability-state-review companions-review companions-tasks-events wild-barbarian-finish wild-barbarian bestiary-roar warrior-further races-chapter race-followup loa-jinyu human-naga racial-refunds cooking time-passage action-types startup struktura class-books-decisions class-books-decisions-ui resource-formulas insanity
```

Następna ścieżka w kolejności podręcznika: **Pieśniarz Bitewny, str. 68**. W tej kontynuacji nie rozpoczęto jej dalszego wdrażania.
