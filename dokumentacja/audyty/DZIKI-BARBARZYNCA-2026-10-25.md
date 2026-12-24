# Dziki Barbarzyńca — etap 1, 25.10.2026

**Późniejsza aktualizacja:** użytkownik rozstrzygnął obsługę Zwierzęcego Ryku: Bestiariusz i dropdown w następnej turze. Wdrożenie i weryfikacja w `BESTIARIUSZ-ZWIERZECY-RYK-2026-10-25.md`; poniższy opis zatrzymania jest historyczny. Pozostały zakres etapu 1 bez zmian.

**Kolejna aktualizacja:** pozostałe efekty uzupełniono w `DZIKI-BARBARZYNCA-ETAP-2-2026-10-25.md`. Lista braków poniżej opisuje już stan historyczny, nie bieżący. Żołnierz Upadłych czeka na uzgodnienie nowej warstwy przemiany w Nieumarłego według tabeli 521.

Kontynuacja na polecenie użytkownika: korzystać z istniejących mechanik i UI, a przed nowymi rozwiązaniami wrócić z pytaniami. Nie jest to zakończenie całej ścieżki. Żołnierz Upadłych został rozpoznany, bez zmian implementacyjnych.

## Źródła i sprawdzone punkty wejścia

- Zasady 10.1.0, str. 66 (tekst w `assets/podrecznik.js`), katalog `assets/dane-sciezek.js`; do rozpoznania następnej ścieżki także str. 67.
- Dostępy do Dzikości i Władzy nad Zwierzętami oraz utrata Protekcji były już w `assets/zdolnosci.js`.
- Oswajanie jest aktywną częścią zdolności Zwierzęcy Towarzysz (str. 278); katalog nie zawiera osobnej zdolności Oswojenie. Nie utworzono drugiej, fikcyjnej zdolności.
- Istniejący moduł transformacji, granty ścieżek, talenty i specjalizacje, Towarzysze oraz hook początku tury.

## Wdrożone

- Mój Brat Niedźwiedź: grant Zwierzęcego Towarzysza (wraz z jego aktywnym oswajaniem), bez wydawania PU.
- Dodatkowe opcje talentu na poziomie 10: Druid Pazura i Władca Bestii, tylko dla Dzikiego Barbarzyńcy. Korzystają z istniejącego wyboru talentu, walidacji zapisu i modelu specjalizacji (III krąg i reguła +5 szans dla właściwej księgi).
- Goła Doskonałość: +1 Pancerza oraz po `2+floor(poziom/5)` wszystkich dziewięciu Cech. Warunek sprawdzany na oryginalnym, noszonym tułowiu; techniczne wyłączenie wyposażenia przez transformację nie daje premii postaci noszącej pancerz.
- Wściekła Bestia: Komendy, Okrzyki i Stany dozwolone w formach zwierzęcych; nie znosi ograniczeń innych postaci. Bierne korzyści nadal przez istniejący model.
- Bohater Ostępów: Heroiczny Cios i Heroiczny Skok dozwolone w formach zwierzęcych; na początku tury walki w takiej formie +1 Gniewu z ograniczeniem maksimum przez istniejący resolver.
- Nowy klasyczny skrypt `assets/dziki-barbarzynca.js` przed `app.js`. Bez nowych pól zapisu/localStorage.

## Zatrzymanie przed nową mechaniką

Zwierzęcy Ryk wymaga przybycia bestii dopiero na początku następnej tury oraz utrzymania limitu jednej bestii. Obecne `WarcraftCompanions` tworzy przywołania od razu. Do decyzji użytkownika: tylko przypomnienie i ręczne dodanie istniejącego statblocku, czy rozszerzenie o oczekujące przywołanie oraz wybór bestii z MG. Nie tworzono automatycznie domyślnej bestii.

Pozostałe efekty ścieżki (Zwierzęca Adaptacja, Mordercze Wycie, Bestialska Siła, Instynkt Stadny, Flankowanie, Bratnia Dusza i obsługa Ryku) nie zostały wdrożone w tym etapie. Nie utożsamiać opisów i dostępów z pełną automatyką. Nie zmieniano ograniczeń pancerzy; ich opis pozostaje w Prymitywnym Uzbrojeniu.

## Weryfikacja

`node narzedzia-pages/regresja.cjs wild-barbarian warrior-further warrior-books companions-review time-passage action-types startup struktura`

**8/8 PASS**. Test dedykowany: 30 sprawdzeń rdzenia, m.in. dostępów, grantów, talentów/III kręgu i importu, wszystkich Cech Gołej Doskonałości, jej warunku w transformacji, wyjątków zdolności i Gniewu. To nie jest pełny test UI nowej ścieżki ani całej kolekcji.

TEMP/TMP obsługiwane przez runner na D: w `.tmp/testy`. Bez nowych zależności, zmian PDF, HANDOFF, prawdziwego profilu, builda i publikacji.
