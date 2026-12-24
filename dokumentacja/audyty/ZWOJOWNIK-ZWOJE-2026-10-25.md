# Zwojownik i mechaniczne zwoje — 2026-10-25

Użytkownik zatwierdził dodanie do istniejącego plecaka zwojów przypisanych do konkretnych zaklęć, automatyczne zużywanie i wybór płatności Energią/Gniewem. Nie pytać ponownie o tę decyzję.

Źródło: **10.1.0**, Zwojownik str. **69**, Inskrypcje **429–430**, Heroiczny Rzut **255**. Kontynuacja `PIESNIARZ-UZUPELNIENIE-ZWOJOWNIK-2026-10-25.md`.

## Warstwa przedmiotu

`assets/zwoje.js`, jawny defer przed app.js. Opcjonalne `inventory[].spellScroll = {version:1, ability:<ID>, circle:<krąg z katalogu>}`. Walidacja odrzuca nieznane ID, pasywy, niewłaściwe typy i wersje; kręgu nie przyjmuje na wiarę z importu. Nie wykonuje kodu/opisu przedmiotu.

- Można przypisać zaklęcie do **już posiadanej partii** przedmiotów używalnych po potwierdzeniu z MG, bez zgadywania zaklęcia z nazwy i bez zmiany nazwy, opisu, masy ani ilości. Jedzenie, mikstury alchemiczne i Kamienie Życia nie dostają tego przepływu.
- Zapisanie nowej partii wymaga znanego zaklęcia, odpowiedniego zapisywania pomniejszego/większego/najwyższego zaklęcia i dozwolonego typu. III krąg Inskrypcji od poziomu 10 nie wymaga specjalizacji; niezależne wcześniejsze uprawnienie III kręgu pozostaje bez duplikowania źródła.
- Arkusze, przybory, płatny Pył/Kryształy i czas są **potwierdzane jako rozliczone przez gracza**. Nie zgadywano przedmiotów materiałowych z wolnego opisu i nie zdejmowano losowo podobnie nazwanych wpisów. Automatycznie rozliczany jest tylko dokładnie określony budżet bezpłatnego Pyłu ścieżki.
- Masa gotowego zwoju nie jest podana w źródle: wpis startuje z technicznym 0 i ostrzeżeniem o uzupełnieniu, nie deklaracją, że zwój jest bezmasowy.
- Edycja przedmiotu, zapis, ponowne otwarcie i walidowany import zachowują powiązanie. Stare opisowe zwoje nie są migrowane/zużywane automatycznie.

## Użycie i atomowość

- **Użyj zapisanego zaklęcia** otwiera formularz w plecaku. Działa także dla postaci, która nie zna zapisanego zaklęcia. Zwoje nie nadają trwałej znajomości ani powiązanych pasywów.
- Główny silnik rzucania otrzymuje wariant oryginalnej zdolności z referencją do konkretnej partii. Przed walidacją i przed rzutem sprawdza istniejącą sztukę, ID zapisanego zaklęcia, legalność płatności oraz limity.
- Przyjęta próba zużywa **jedną sztukę**, również przy porażce. Odrzucony plan, anulowanie formularza i zmiana danych na niepoprawne nie zużywają sztuki ani zasobów.
- Połowa kosztu **Energii**, inne zasoby pozostają osobnymi kosztami. Krąg III ma minimum 1 Energii przed zniżką Ciała i Umysłu. Porażka stosuje wspólne reguły połowy kosztów i minimum 1 dla dodatniego kosztu Energii.
- Szansa jest oparta na UM osoby używającej: I = UM, II = UM−10, III = UM−20, z właściwymi premiami ścieżki i wspólnymi karami akcji.
- Użycie jest akcją **Inne**, ale **zużywa rzeczywisty czas**. Dla II dodano 0,5 tury, dla III 1 turę do oryginału. Nie odziedziczono ogólnego zwolnienia Innych z puli czasu ani wyjątku powtórzeń klasowych zamiast zapłaty czasem.
- Zwoje wieloturowe mają własne klucze etapów per partia i zaklęcie. Sztuka i zasoby są pobierane na zakończenie; rezerwacja skróconego czasu przechodzi przez etap/reload. Działa też **1,5 tury**: po ostatniej połówce pozostaje druga połowa tury. Zgłoszona porażka podczas etapów przerywa użycie, pobiera koszt porażki, zużywa jedną sztukę i usuwa etapy; nie daje darmowego ponowienia.
- Wyjątki MG są jawne, opcjonalne i opisują pomijanie całego brakującego zasobu, jak dotychczas w karcie. Nie wyłączono codziennych/turowych ograniczeń ani wspólnych odnowień bazowej zdolności.

## Zwojownik

- Kompetencje na piśmie: osobna **Energia Zwojownika** = floor(5 + poziom/5 + SPT/10), obok Gniewu. Regeneruje się także u Wojownika, z respektowaniem wstrzymanej regeneracji. Korekta maksimum ołówkiem pozostaje dostępna.
- Mag I i wybrana księga z poziomu 7 mogą być poznawane do spisywania, ale nie rzucane bez zwoju. Warstwa sprawdza **niezależny dostęp bez ścieżki**: nie odbiera rzucania z rasy, umiejętności, innych potwierdzonych praw czy jawnego wyjątku fabularnego.
- Zasób wiedzy: floor(INT/10 + poziom/5) Pyłu na jawnie rozpoczęty dzień. Wytwarzanie może pokryć całość lub część Pyłu z tego budżetu; nie pokrywa arkuszy ani Kryształów. Ponowne przeliczenie/reload nie odnawia budżetu.
- Pisarz zawodowy: INT +5+floor(STR/5), pisanie 20 zamiast 30 minut na sztukę (czas potwierdzany, bez podwójnego przesuwania zegara).
- Gniewne czary: od poziomu 4 wybór, ile kosztu zwoju pokryć Gniewem (także całość lub 0), reszta osobną Energią. Co najmniej 1 Gniewu daje +10 szansy. Rzeczywiste obrażenia potwierdza gracz; dopiero wtedy karta dodaje 1 Gniewu do maksimum.
- Poziom 7: trzy wzajemnie wykluczające się bonusy Cech i pule **2 PU do odpowiedniej księgi I/II**. Zmiana wyboru nie usuwa dawnych zakupów.
- Szybki zwój: rozpoznane opłacone wydatki Gniewu i osobnej Energii sumują się w turze. Po przekroczeniu 5 następny zwój w tej/kolejnej turze jest krótszy o 0,5 tury. Kredyt jest zużywany raz, nie wstecz przez zwój, który go właśnie wygenerował; osobne etapy przechowują już zarezerwowany czas.
- Magia i miecz: w formularzu gracz wskazuje 0/1/2 rzeczywiste trafienia atakiem podstawowym w ten sam cel (+0/+15/+30 do zwoju), bez pozornego rejestru przeciwników. Potwierdzone obrażenia ze zwoju dają własnym atakom podstawowym +15, maks. +30, do końca kolejnej tury. Nie zwiększają strzałów.
- Ciało i Umysł: udane użycie zaklęcia ze zwoju daje niekumulowane +4% krytyka na 2 tury. Zgłoszony Krytyk daje jedną zniżkę 1 Energii na następny zwykły zwój; odnowienie/zużycie są zdarzeniowe, nie przy renderowaniu.
- Magiczny Okrzyk: przy okrzyku opcjonalne 2 Kondycji i rzeczywisty wynik d4+1 (2–5). Własna osobna Energia przywracana automatycznie, sojusznicy i zasięg wskazani w wyniku do rozliczenia na ich kartach. Anulowanie wyniku anuluje rzut przed kosztami.
- Heroiczny Zwój: osobny przycisk przy przygotowanej partii od poziomu 22, wymaga posiadania Heroicznego Rzutu. Rzut ma jego zwykły koszt 1 PP, odnowienia i zasięg, lecz bazowe obrażenia **1d4+INT/10**. Zużywa jedną sztukę również przy chybieniu. Dopiero po potwierdzonym trafieniu pokazuje aktywację zapisanego zaklęcia na trafionej istocie.
- Dla Heroicznego Zwoju zachowano rozróżnienie źródła: zapisane zaklęcie **aktywuje się** po trafieniu, nie jest drugim zwykłym rzuceniem zwoju. Nie pobrano drugiego kosztu Energii/czasu ani nie wymyślono drugiego rzutu UM. Działanie na trafionej istocie jest rozliczane według pokazanego opisu.
- Ulepszona Formuła: formularz jasno wskazuje prawo do obrażeń krytycznych ze zwojów dopiero po uzyskaniu tego perku; nie dodaje fikcyjnego bonusu krytyka wcześniej.
- Zakaz pancerzy ciężkich pozostaje informacją/ostrzeżeniem według istniejącego wzorca projektu. Nie usunięto rzeczy użytkownika ani nie zmieniono samowolnie parametrów noszonego wyposażenia.

## Granice zakresu

To mechaniczne przedmioty i obsługa ścieżki, **nie pełna automatyka wszystkich zdolności w całym podręczniku**. Efekty na celu, kości, specjalne warianty o niejednoznacznym koszcie i skutki niewdrożone w bazowym silniku pozostają ręczne. Nie nadano za pomocą przedmiotu trwałych praw, prerekwizytów lub pasywów do obcej księgi. Koszt/czas, zużycie przedmiotu i własne opisane wyżej premie są rozliczane przez kartę. Oczekujące potwierdzenia obrażeń/aktywacji można wznowić po reloadzie z panelu zwojów; nie dają drugi raz nagrody.

Nie zmieniono klucza localStorage, ID starych zdolności, formatu głównej koperty zapisu, HANDOFF.md ani oryginalnego PDF. Nowe opcjonalne pola: `spellScroll` w przedmiocie i `scrollwork` w bohaterze. Bez publikacji/builda Cloudflare i bez instalacji zależności.

## Weryfikacja

- `scrolls.test.cjs`: **76 sprawdzeń funkcji**, faktyczne UI użycia/sporządzenia/przypisania/edycji/anulowania/Heroicznego Zwoju, reload i mobile. Obejmuje niezależne uprawnienia, brak znajomości przy użyciu gotowego zwoju, osobne zasoby, koszt porażki, limity czasu, etapy 2 i 1,5 tury oraz dzienny budżet.
- Końcowy główny zestaw **29/29 PASS**: `scrolls ability-state-review warrior-paths-review companions-review companions-tasks-events warrior-books fallen-soldier-finish fallen-soldier posthumous bard-finish battle-bard bard-chorister bard-rhythm wild-barbarian-finish wild-barbarian bestiary-roar warrior-further cooking time-passage action-types startup struktura class-books-decisions class-books-decisions-ui resource-formulas insanity book-access-refunds book-crafting-shop consumables`.
- Historyczne hashe review pozostają bez podmiany.
- Osobna próba starszego `casting-turns` zatrzymuje się na asercji `blocked` dla powtórzenia **Błysku**. Fixture zakłada dawną blokadę niedarmowej Translokacji i dawne disabled przyciski; nie jest zgodny z obecnymi wyjątkami akcji Ruch i UI wyjątków MG. Nie zmieniano testu ani zasad Błysku w ramach zwojów. Bieżące `action-types`, `time-passage` i nowe testy zwojów pokrywają aktualne limity; nie deklarować przejścia całej kolekcji testów.

Następna ścieżka: **Technologiczna Piechota, str. 70**. Nie została w tym etapie wdrożona. Jej Mech-pancerz wymaga osobnego stanu Życia pancerza, przejęcia obrażeń oraz blokady akcji po jego unieruchomieniu — to kolejna nowa warstwa do uzgodnienia przed implementacją.
