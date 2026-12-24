# Rozszerzony test zakładek postaci — bez Podręcznika

## Zakres `character-progress.test.cjs`

Stare oczekiwanie „5 zakładek” zastąpiono sprawdzeniem jawnej listy sześciu testowanych głównych zakładek wraz z nazwami:

1. Podsumowanie
2. Cechy
3. Umiejętności
4. Ekwipunek
5. Zdolności
6. Towarzysze/Istoty przywołane

**Podręcznik jest wyłączony z tego testu.** Nie jest otwierany, nie testujemy jego treści ani działania. Główna nawigacja klawiaturą nie używa przejścia z Towarzyszy w prawo ani End, które prowadziłyby do Podręcznika. Test nie wymaga zmniejszania liczby zakładek aplikacji; rzeczywisty układ nadal zawiera również Podręcznik.

### Sprawdzane zachowanie

- Nazwy i identyfikatory zakładek, role/ARIA, powiązania przycisku z panelem, pojedynczy wybrany element, `tabindex`, widoczność właściwego panelu i ukrywanie pozostałych testowanych paneli.
- Główna nawigacja klawiaturą w obu kierunkach w testowanym zakresie i przeniesienie fokusu.
- Zachowano wcześniejsze sprawdzenia tożsamości/PD: podpisane zmiany PD, mnożnik, odrzucenie niedozwolonego ujemnego salda i anulowanie formularza.
- Cechy: rzeczywisty zakup/zwrot rozwinięcia, odpowiedni koszt i zachowanie edycji po przełączeniu oraz reloadzie.
- Umiejętności: zakup/zwrot z właściwej puli, zachowanie danych przy zmianie zakładek.
- Ekwipunek: rzeczywisty formularz dodania przedmiotu, ilość, masa, obecność w plecaku, przełączanie i reload.
- Towarzysze: karta rzeczywistego typu przygotowanego w scenariuszu, edycja bieżącego Życia, nazwy i notatek, przełączanie/reload bez utraty danych.
- Każda z sześciu głównych zakładek sprawdzana również przy szerokości 390 px pod kątem poziomego przepełnienia.

### Wszystkie 11 podzakładek Zdolności

**Bierne, Aktywne, Księga Kucharska, Alchemia, Inskrypcje, Pakty, Inżynieria, Zaklinanie, Glify, Wzmocnienia, Grymuar.**

- Jawna lista i nazwy z licznikami, role/powiązania ARIA, tylko jeden widoczny panel.
- Oddzielne zapisane postacie testowe przygotowują właściwe dostępy: Magiczne Ostrze z księgami, Kleryk Kuźni ze znanym Wzmocnieniem oraz Czarnoksiężnik z wybranym Grymuarem i potwierdzonym zadaniem. Nie usuwamy warunków widoczności z aplikacji, aby test przeszedł.
- W scenariuszach sprawdzana niepusta zawartość każdej podzakładki, wyłączne przypisanie wpisów ksiąg (bez duplikowania w Biernych/Aktywnych), wyszukiwanie, nawigacja klawiaturą, Home/End, stan po reloadzie.
- Wzmocnienie zachowane po reloadzie; Grymuar ma rzeczywiste zapisane zaklęcie, zatwierdzenie formularza i ponowne wczytanie. Postać bez uprawnień ma ukryte kontekstowe podzakładki.
- Wszystkie 11 podzakładek odwiedzane i sprawdzane także na szerokości 390 px; końcowe asercje zestawów pokrycia pilnują, by żadna nie została pominięta.

## Aktualizacja wcześniejszych kroków

- Projekt Flary i jego refundacja testowane w **Inżynierii**, nie Biernych.
- Opis otwierany obecnym przyciskiem `.ability-details-toggle`, nie niewidocznym wewnętrznym `summary`.
- Przed zmianami tożsamości test otwiera właściwy panel. Obsługuje aktualne potwierdzenie zmiany klasy/ścieżki z zakupami; sprawdza, że potwierdzenie rzeczywiście nastąpiło. Okno ekwipunku startowego odkładane przyciskiem „Później”.
- Zachowano kontrolę ograniczonych pul, cen, zwrotów, dostępu do ksiąg/kręgów, trwałości zakupów i warunkowej nagrody ścieżki. Nie usunięto dalszych asercji tylko po to, aby ominąć starą porażkę.

## Dwa powiązane stare testy

Szerszy przebieg ujawnił kolejne nieaktualne kroki, poprawione wyłącznie w testach:

- `companions-tasks-events`: sprawdzenie statycznego WS Żywiołaka Powietrza wskazuje teraz konkretną komórkę WS tabeli Cech, a nie pierwsze dowolne `<strong>` w całym statblocku. Zachowano oczekiwanie WS=35 i dziewięciu komórek.
- `forge-cleric`: jawne odłożenie okna ekwipunku startowego oraz otwarcie zwiniętego katalogu przed wyszukaniem Wzmocnienia. Zachowano dotychczasowe asercje mechanik/limitów.

**W tej sesji nie zmieniano kodu aplikacji ani jej zasad, danych, zapisu lub układu.** Nie aktualizowano HANDOFF ani PDF. Nie wykonywano builda/publikacji ani instalacji zależności.

## Wynik końcowy

**9/9 PASS** przez runner z TEMP/TMP na D: w `.tmp/testy`:

`node narzedzia-pages/regresja.cjs character-progress profession-tabs book-access-refunds summary-edits companions-tasks-events grimoire-special-summons forge-cleric startup struktura`

Historyczna blokada `character-progress` na oczekiwaniu 5 zamiast 7 zakładek jest usunięta. Test przeszedł w całości, łącznie z dawnymi dalszymi asercjami i rozszerzeniem. Jest to pokrycie wymienionych przepływów i zakładek, a nie dowód poprawności każdej reguły, przycisku i wszystkich kombinacji postaci w aplikacji.
