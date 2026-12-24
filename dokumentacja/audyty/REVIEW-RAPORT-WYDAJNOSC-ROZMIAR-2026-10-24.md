# Wynik całej serii review: wydajność i rozmiar

## Wniosek

**Aplikacja wykonuje mniej zbędnej pracy, ale pliki nie stały się mniejsze.** W dwóch seriach A/B czas edycji Cechy z odświeżeniem i zapisem spadł o **48–57%**, obliczania zestawu kart o **21–23%**, walidacji dużego bagażu o **59–61%**. Ładowany JavaScript urósł o około **1,8 KB, czyli 0,027%**. Nie ma podstaw, by mówić o jednakowym, np. dwukrotnym przyspieszeniu całej aplikacji.

## 1. Co dokładnie porównano

Punkt odniesienia to stan **przed pierwszą partią tej serii review**, już po implementacji Rycerza, Gladiatora i Berserkera. Nie porównywano aplikacji sprzed wdrożenia tych mechanik.

Porównanie wielkości obejmuje `index.html` i wszystkie pliki `assets/`, w tym cały ładowany JS. Różnice obejmują **24 istniejące moduły JS, nowy moduł wspólny i index.html**. Niezmienione pliki są w obu wariantach identyczne. Nie wliczano PDF, dokumentacji, testów, kopii `.tmp` ani paczek wydań do rozmiaru aplikacji.

Nie ma historii Git ani jednej pełnej migawki sprzed wszystkich etapów:

- dla **13 plików** są oryginalne kopie sprzed zmian;
- **12 plików**, w tym index.html, wymagało rekonstrukcji na podstawie kopii etapowych i zapisanych zmian. Dotyczy to m.in. usuniętych zmiennych/funkcji oraz wcześniejszego wyszukiwania zdolności startowych;
- nowy `wojownik-sciezki-wspolne.js` nie występuje w wariancie „przed”.

Zatem historyczny rozmiar całego drzewa jest **rozmiarem jawnie odtworzonego punktu odniesienia**, nie potwierdzoną bajt w bajt kopią oryginalnego katalogu. Różnice formatowania w rekonstruowanych miejscach nie są rozstrzygane. Dla 13 zachowanych oryginałów porównanie jest dokładne: **178 851 → 178 527 B, −324 B**. Pochodzenie i SHA-256 każdego zmienionego pliku zapisano w danych pomiaru.

## 2. Metoda pomiaru wydajności

- Windows 11, AMD Ryzen 7 7840HS, 16 procesorów logicznych; Node v26.12.0, Chromium 156.0.8078.4, tryb headless.
- **Dwie niezależne serie**, każda po **7 próbek na wariant**. Wewnątrz serii kolejność A/B i B/A była naprzemienna.
- Dwie rundy rozgrzewki operacji; start strony miał jedną parę rozgrzewkową. Raportowane liczby to mediany.
- Te same zasoby podawane lokalnym HTTP z pamięci, bez cache HTTP; osobne konteksty przeglądarki i testowe zapisy. Bez dostępu do prawdziwego profilu gracza.
- Obliczenia: 8 syntetycznych postaci poziomu 25 z kilkoma zakupami i talentami — trzy ścieżki Wojownika oraz Paladyn, Łowca, Mag, Szaman i Czarnoksiężnik.
- UI: Berserker poziomu 25, 100 przedmiotów; zmiana korekty STR obejmuje synchroniczną obsługę zdarzenia, odświeżenie, zapis i wymuszenie layoutu. Nie jest to czas do fizycznego wyświetlenia nowej klatki na ekranie.
- Start: nowa karta/kontekst, bez zapisu; do zakończenia `load`. To nie start procesu przeglądarki, nie file:// ani pomiar Cloudflare.

W drugiej serii wyraźnie wzrosły czasy bezwzględne obu wariantów. Nie ustalano, czy odpowiada za to obciążenie systemu, temperatura czy częstotliwość CPU. **Nie łączono median z różnych warunków**; podajemy obie serie i zakres względnego zysku. Nie wykonywano formalnego testu istotności, pomiaru RAM, baterii ani urządzenia mobilnego.

## 3. Wyniki czasu

Wszystkie czasy w ms. „Krócej” oznacza redukcję czasu, a nie wzrost liczby operacji na sekundę.

| Operacja | Seria 1: przed → po | Seria 2: przed → po | Czas krótszy o | Przyspieszenie |
|---|---:|---:|---:|---:|
| Edycja STR + UI + zapis, jedna zmiana | 145,03 → 62,88 | 192,05 → 100,33 | **47,8–56,6%** | **1,91–2,31×** |
| Pełne obliczenie zestawu 8 kart | 133,33 → 105,65 | 222,23 → 171,90 | **20,8–22,6%** | 1,26–1,29× |
| Stan zdolności zestawu 8 postaci | 8,50 → 6,78 | 15,48 → 12,30 | 20,3–20,5% | 1,25–1,26× |
| Walidacja 500 przedmiotów | 5,02 → 2,04 | 8,26 → 3,22 | **59,4–61,0%** | **2,46–2,57×** |
| Obliczenie wszystkich 98 profili towarzyszy | 164,30 → 119,40 | 254,70 → 196,50 | 22,9–27,3% | 1,30–1,38× |
| Odczyt perków zestawu 8 postaci | 0,211 → 0,031 | 0,412 → 0,071 | 82,8–85,3% | 5,80–6,81× |
| Start strony | 280,90 → 269,70 | 318,70 → 313,20 | 1,7–4,0% | 1,02–1,04× |

**Najbardziej odczuwalny zysk dotyczy odświeżania po edycji i powtarzanych obliczeń, nie startu strony.** Różnica startu jest niewielka na tle rozrzutu próbek; nie deklarujemy pewnego istotnego przyspieszenia ładowania. Duży mnożnik odczytu perków dotyczy małej operacji — nie oznacza sześciokrotnie szybszej całej karty.

W obu seriach wyniki scenariuszy obliczeniowych były porównane SHA-256 z wariantem „przed”. Druga seria dodatkowo potwierdziła identyczny końcowy zapis bohatera i tekst podsumowania po edycjach UI. W obu seriach brak błędów JavaScript.

## 4. Rozmiar kodu i zasobów

Liczby historyczne odnoszą się do punktu odniesienia opisanego w sekcji 1.

| Zakres | Przed [B] | Po [B] | Różnica |
|---|---:|---:|---:|
| Cały JS ładowany przez index.html | 6 798 476 | 6 800 307 | **+1 831 B (+0,027%)** |
| JS poza plikami katalogów/danych | 1 175 525 | 1 177 356 | +1 831 B (+0,156%) |
| Wszystkie zmienione pliki aplikacji, łącznie z nowym helperem i HTML | 436 089 | 437 980 | +1 891 B (+0,434%) |
| Całe index.html + assets/, z grafikami i CSS | 7 132 972 | 7 134 863 | **+1 891 B (+0,027%)** |
| Suma rozmiarów gzip-9 ładowanych skryptów | 1 792 869 | 1 794 327 | +1 458 B (+0,081%) |

Gzip jest obliczeniem porównawczym dla każdego pliku osobno, nie pomiarem faktycznego transferu hostingu. Nie budowano ZIP ani wydania Cloudflare.

Za pliki danych/katalogów w rozbiciu JS uznano `dane-*`, `podrecznik.js`, `formatowanie.js`, `sciezki.js`, `opisy.js`. `rasy.js` zawiera także logikę i pozostaje w części kodowej. Niezmienione pliki danych zajmują **5 622 951 B — około 82,7% ładowanego JS**. Ich rozmiaru ta seria review nie redukowała.

Pozostałe wskaźniki:

- liczba ładowanych skryptów: **75 → 76**;
- fizyczne linie ładowanego JS: **21 538 → 21 764**, +226;
- linie w zmienionych plikach, wraz z HTML i nowym helperem: **2 868 → 3 095**, +227.

Przyrost linii pochodzi głównie z rozpisania ciasnych funkcji, dodania komentarzy i narzędzi wspólnych. **Liczba linii nie jest miarą złożoności ani szybkości. Nie uzyskano redukcji całkowitego rozmiaru plików.** Nowy helper ma 2 232 B; pozostałe zmiany JS dają łącznie −401 B. Dodatkowe indeksy i wspólne funkcje kosztują kilka bajtów, ale ograniczają wykonywaną pracę.

### Różnice każdego pliku aplikacji

`K` — zachowana oryginalna kopia; `R` — rekonstrukcja; `N` — nowy plik.

| Plik w assets/ (poza wskazanym HTML) | Podstawa | Zmiana [B] |
|---|:---:|---:|
| bagaz.js | K | −13 |
| berserker.js | K | −435 |
| bronie.js | K | −140 |
| czarnoksieznik-decyzje.js | R | −128 |
| czarnoksieznik.js | R | −25 |
| druid.js | R | −29 |
| efekty-zdolnosci.js | K | −200 |
| ekwipunek.js | K | +121 |
| gladiator.js | K | −444 |
| handel.js | K | +57 |
| kaplan-mnich-ksiegi.js | R | −25 |
| kleryk-kuzni.js | R | −9 |
| limity-dzienne.js | K | −41 |
| mechanika-sciezek.js | K | +343 |
| panteon-konstelar.js | R | −78 |
| pule-ksiag.js | K | +503 |
| rasy-zgloszenia.js | R | −36 |
| rasy.js | R | −41 |
| rycerz.js | K | −90 |
| talenty.js | K | +108 |
| towarzysze.js | K | −93 |
| uplyw-czasu.js | R | −116 |
| wojownik-zdolnosci.js | R | −13 |
| zdolnosci.js | R | +423 |
| wojownik-sciezki-wspolne.js | N | +2 232 |
| index.html | R | +60 |

Do repozytorium roboczego doszło też **23 493 B sześciu testów review** i **16 902 B dwóch narzędzi audytowo-pomiarowych**. To nie są zasoby ładowane przez aplikację. Dokumentacja, dane pomiarowe i kopie porównawcze również zwiększają zajętość katalogu roboczego, ale nie rozmiar uruchamianej strony.

## 5. Skąd przyspieszenie

1. Walidacja tylko aktywnej ścieżki i jednokrotne pobieranie jej wyborów zamiast ponownej walidacji wszystkich zapisanych ścieżek przy każdym odczycie perku.
2. Lokalne zestawy perków i wyposażenia oraz pominięcie pełnego stanu umiejętności w pulach, które nie korzystają z Mistycyzmu.
3. Indeksy do wielokrotnych sprawdzeń zakupów/pul/zdolności startowych; zachowanie pierwszego dopasowania i kolejności zakupów.
4. Pojedyncze fabryki i walidatory profili wyposażenia: **18 → 4 profile na wpis bagażu**; dla 500 wpisów **9 000 → 2 000** takich profili. To liczba konstrukcji profili, nie pomiar zużycia RAM.
5. Jeden odczyt zdolności dla własnych warunków profilu towarzysza, ponowne używanie wzorców pól oraz usunięcie dwóch nadpisań gotowego podglądu.
6. Usunięte martwe zmienne/funkcje i zbędne przeliczenia oraz połączone funkcje opakowujące. Ich główny zysk to prostsze utrzymanie; nie każda ma mierzalny wpływ na czas.

Wcześniejsze liczniki potwierdzają ograniczenie pracy: w warrior-paths-review **140 298 → 34 691** zewnętrznych odczytów perków; w companions-review **742 → 370** odczytów stanu zdolności. Nie należy utożsamiać procentu mniej wywołań z takim samym procentem przyspieszenia całej aplikacji.

## 6. Zgodność i ograniczenia

Po pomiarach ponownie uruchomiono razem sześć testów porównawczych: **6/6 PASS**:

`warrior-paths-review equipment-review ability-state-review pools-review daily-review companions-review`

Obejmują **805 zapisanych zestawów wyników**, dodatkowe **4 zestawy DOM** kart/podglądów, testy liczników, izolacji obiektów, kolejności resetu dnia i braku nieaktualnego cache. Wcześniejszy końcowy przebieg etapu Towarzyszy: **14/14 PASS**, w tym UI i przywołania specjalne.

To nie pełny przebieg wszystkich testów projektu ani dowód zgodności każdej reguły z PDF. Wcześniejsze niezaliczone testy UI i starych oczekiwań opisano w audytach poszczególnych etapów; nie naprawiano ich w zadaniu pomiarowym. Żaden plik aplikacji nie został zmieniony w tym zadaniu.

## 7. Najważniejsze pozostałe miejsca kosztów

- `assets/app.js:update` nadal wielokrotnie wywołuje `calculate` między kolejnymi operacjami synchronizacji. Dalsze łączenie wywołań wymaga uwzględnienia mutacji między etapami, nie bezwarunkowego globalnego cache.
- Badana edycja UI nadal trwa około **63–100 ms**, więc nie mieści się w budżecie pojedynczej klatki 60 Hz. Zysk jest realny, ale nie oznacza całkowitego usunięcia opóźnień.
- Start obciążają przede wszystkim duże, niezmienione dane podręcznika/katalogów. Refaktor pętli nie usuwa kosztu ich pobierania i parsowania. Oddzielna optymalizacja ładowania wymagałaby testów offline/file:// i kolejności inicjalizacji.

Nie wdrażano tych propozycji w ramach raportu.

## Dane i odtworzenie

- Pełne próbki, mediany obu serii, skróty wyników, rozmiary i pochodzenie źródeł: [REVIEW-POMIARY-2026-10-24.json](REVIEW-POMIARY-2026-10-24.json).
- Narzędzie: `node narzedzia-pages/pomiar-review.cjs`. Wymaga zachowanych kopii etapowych w `.tmp/review-*-przed/`, wskazanych w kodzie i manifeście. Wynik nowego przebiegu zapisuje do `.tmp/pomiar-review/wyniki.json`.
- Nie instalowano zależności, nie zmieniano HANDOFF/PDF/zapisów, nie budowano ani nie publikowano wydania.
