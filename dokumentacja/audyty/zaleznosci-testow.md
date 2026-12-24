# Zależności testów regresji — przegląd i dobór testów

Data: 2026-12-07
Zakres: 169 testów z `narzedzia-pages/*.test.cjs`, pełny przebieg po wdrożeniu tabeli Przełomowych Ulepszeń Szalonego Naukowca: **169/169 (EXIT=0)**.

## 1. Wnioski w skrócie

1. Testy są **end-to-end**: każdy plik testowy uruchamia całą aplikację (wszystkie skrypty, dane i ekrany), a nie pojedynczy moduł. Izolacji pilnuje się przez to, *co test ustawia i sprawdza*, a nie przez ładowanie tylko jednego pliku.
2. Zmiana logiki jednej klasy/ścieżki **zwykle nie wymaga** testów innej klasy. Klasy są rozdzielone strażnikami (`h.className`, `h.path`, `known(...)`), a testy jawnie ustawiają bohatera danej klasy.
3. Testy innej klasy mogą jednak paść, gdy zmienisz:
   - **wspólny rdzeń** (`app.js`, `zdolnosci.js`, `efekty-zdolnosci.js`, `dane-*.js` itd.),
   - **API modułu**, z którego korzysta wspólny silnik (np. `WarcraftPaladin.effective`),
   - **moduł współdzielony funkcyjnie** (np. `berserker.js` liczy chwyt broni dla wszystkich klas).
4. Do tego służy narzędzie `narzedzia-pages/testy-zaleznosci.cjs`: pokazuje, które testy naprawdę zależą od zmienionych plików.

## 2. Jak wygląda jeden test

`narzedzia-pages/regresja.cjs` uruchamia każdy plik testowy w osobnym procesie i osobnej przeglądarce (Playwright). Test:

1. serwuje `index.html` (HTTP) lub otwiera go przez `file://`,
2. ustawia bohatera w `localStorage` (klasa, rasa, poziom, zdolności, ekwipunek),
3. wywołuje realne funkcje aplikacji (`WarcraftTest.calculate`, `WarcraftAbilities`, UI),
4. porównuje wyniki i zapis, a na końcu zamyka przeglądarkę.

Nie ma mocków ani podmienianych modułów. Dzięki temu test wykrywa prawdziwe błędy, ale też oznacza to, że **każdy test ładuje cały kod** — więc statyczna analiza zależności jest jedynym sposobem na zawężenie przebiegu.

## 3. Kiedy zmiana jednej klasy ma prawo wpłynąć na inną

### 3.1 Wspólny „korytarz” `calculate()`

W `assets/app.js` (linie 271 i 273) dla **każdego bohatera** wywoływane są moduły wszystkich klas:

```js
WarcraftDruid.apply(originalHero,result,passiveState);
WarcraftPaladin.apply(originalHero,result);
```

Każdy moduł sam sprawdza, czy dotyczy jego klasy (np. `if(h.className!=='Paladyn')return;`). Analogia: to korytarz w akademiku — przechodzi pod wszystkimi drzwiami, ale wchodzi tylko tam, gdzie na drzwiach wisi jego tabliczka.

**Skutek:** literówka w `paladyn.js` (np. wyjątek przed strażnikiem) wywali każdą kartę, także druida. Poprawnie odizolowana zmiana liczb w `paladyn.js` nie dotknie druida.

### 3.2 Wspólny silnik efektów zdolności

`assets/efekty-zdolnosci.js` (linia 101) woła dla **każdej zdolności** m.in.:

```js
WarcraftPaladin.model(h,c,result);
```

a `assets/zdolnosci-pochodzenia.js` (linia 46) woła `WarcraftPaladin.configure(a,h)`.

**Skutek:** zmiana sygnatury lub znaczenia funkcji `model`, `effective`, `configure` może zmienić wyniki zdolności innych klas — bo korzysta z nich wspólny silnik. Zmiana samych liczb w środku funkcji (`effective`) zwykle zostaje w obrębie paladyna.

### 3.3 Wspólna broń — najlepszy przykład realnej zależności

`assets/bronie.js` (linie 80 i 84) korzysta z:

```js
WarcraftBerserker.weaponContext(h,equipped)
WarcraftBerserker.profile(h,it,baseProfile,mode,berserker)
```

**Skutek:** `berserker.js` to nie „tylko ścieżka Berserkera”. Jego kod liczy sposób trzymania broni (oburącz, dwie bronie, tarcza) dla **wszystkich klas**. Dlatego zmiana w `berserker.js` może zepsuć testy broni wojownika, maga czy łotra. Narzędzie pokaże to dopiero w zestawie rozszerzonym (`--szeroko`).

### 3.4 Wspólne dane i liczby

`assets/dane-*.js`, `assets/balans.js`, `assets/umiejetnosci.js` i `assets/zdolnosci.js` to źródła prawie wszystkich liczb. Zmiana tam dotyczy każdej klasy i każdego ekranu — pełna regresja jest obowiązkowa.

### 3.5 Wspólny interfejs

`app.js`, `uklad.js`, `ui-qol.js`, CSS i `index.html` budują ekrany dla wszystkich testów UI. Każda zmiana układu, etykiet czy obsługi pól wymaga pełnej regresji (tak było przy ostatniej poprawce wydajności pól liczbowych).

## 4. Co uruchamiać

| Rodzaj zmiany | Przykłady | Zestaw |
|---|---|---|
| Rdzeń, dane, UI, kolejność skryptów | `app.js`, `index.html`, `*.css`, `dane-*.js`, `balans.js`, `zdolnosci.js`, `efekty-zdolnosci.js`, `bronie.js`, `ekwipunek.js`, `talenty.js` | **pełna regresja** (168) |
| Klasa | `paladyn.js`, `druid.js`, `mag.js`, `wojownik.js` | testy klasy + ścieżek + 4 testy dymne |
| Ścieżka | `obronca.js`, `kleryk-kuzni.js`, `rycerz-smierci.js`, `sloncowierca.js`, `tarczownik.js`, `wybraniec.js`, `lowca-grubego-zwierza.js`, `wladca-bestii.js`, `jazda-partyzancka.js`, `szalony-naukowiec.js` | testy ścieżki + 4 testy dymne |
| Moduł współdzielony funkcyjnie | `berserker.js` (broń), `panteon-konstelar.js` | testy modułu + `--szeroko` |
| Zmiana API modułu (nazwy/argumenty funkcji eksportowanych) | dowolny plik | `--szeroko` lub pełna regresja |
| Wątpliwości, wydanie, Cloudflare | — | **pełna regresja** |

Zestaw dymny (zawsze dokładany): `startup`, `struktura`, `character-progress`, `all-paths`.

## 5. Narzędzie

```powershell
# Co zależy od zmienionych plików (bez uruchamiania)
node narzedzia-pages/testy-zaleznosci.cjs --dla assets/paladyn.js

# To samo, ale od razu uruchamia dobrane testy
node narzedzia-pages/testy-zaleznosci.cjs --uruchom assets/paladyn.js

# Pliki zmienione w ostatnich 120 minutach (brak gita w projekcie)
node narzedzia-pages/testy-zaleznosci.cjs --auto 120

# Szerszy zestaw: dolicza zależności pośrednie (np. berserker.js -> bronie.js)
node narzedzia-pages/testy-zaleznosci.cjs --dla assets/berserker.js --szeroko

# Mapy pomocnicze
node narzedzia-pages/testy-zaleznosci.cjs --mapa     # test -> pliki źródłowe
node narzedzia-pages/testy-zaleznosci.cjs --klasy    # klasa/ścieżka -> testy
```

Dobór opiera się na czterech sygnałach:

1. **moduł** — test używa `WarcraftX` zdefiniowanego w zmienionym pliku,
2. **klasa/ścieżka** — test ustawia klasę lub ścieżkę, którą plik obsługuje,
3. **nazwa** — wspólne słowa nazwy pliku i testu (z parami polsko-angielskimi, np. `mag` ↔ `mage`),
4. **zależność** (tylko `--szeroko`) — test używa modułu z pliku, który sam korzysta ze zmienionego modułu.

### Przykładowe wyniki doboru

| Zmieniony plik | Zestaw podstawowy | Zestaw rozszerzony |
|---|---:|---:|
| `paladyn.js` | 32 | 61 |
| `druid.js` | 24 | 34 |
| `mag.js` | 7 | 21 |
| `rycerz-smierci.js` | 11 | 13 |
| `kleryk-kuzni.js` | 14 | 67 |
| `obronca.js` | 9 | 14 |
| `sloncowierca.js` | 6 | 21 |
| `berserker.js` | 6 | **61** |
| `ludzie-nagi.js` | 9 | 31 |
| `app.js` | **169** | 169 |

## 6. Mapa rodzin testów

### 6.1 Klasy (liczba testów ustawiających daną klasę)

| Klasa | Testy | Uwaga |
|---|---:|---|
| Wojownik | 44 | największa rodzina (ścieżki, księgi, broń) |
| Mag | 31 | w tym ścieżka Magiczne Ostrze i Dziedzic Tytanów |
| Paladyn | 27 | w tym Kleryk Kuźni, Smoczy Czempion, Rycerz Śmierci, Obrońca |
| Druid | 19 | w tym Adept Astromancji, Nauki Cenariusa |
| Kapłan | 9 | |
| Szaman | 7 | |
| Czarnoksiężnik | 6 | |
| Łowca | 6 | w tym Wybraniec Dzikich Ostępów, Łowca Grubego Zwierza i Szalony Naukowiec |
| Łotr | 3 | |
| Majster | 3 | |
| Mnich | 0 | brak testu ustawiającego klasę; pokrycie tylko przez `all-specializations`, `class-books-*` i `cleric-monk-druid-books` |

### 6.2 Największe ścieżki

| Ścieżka | Testy |
|---|---:|
| Adept Astromancji | 13 |
| Kleryk Kuźni | 7 |
| Magiczne Ostrze / Kapłan Uczty / Rycerz Śmierci | 6 |
| Żołnierz Upadłych / Pieśniarz Bitewny / Obrońca | 5 |
| Nauki Cenariusa | 4 |
| Gladiator / Dziki Barbarzyńca / Smoczy Czempion / Kowal Wojenny | 3 |
| Rycerz / Pogromca / Kaznodzieja Xaviusa / Zaklinacz Bojowy / Słońcowierca / Dziedzic Tytanów | 2 |
| Wybraniec Dzikich Ostępów / Łowca Grubego Zwierza | 1 |
| Szalony Naukowiec | 2 |

Pełną listę generuje `--klasy`.

## 7. Co wykazał przegląd

1. **Izolacja klas działa.** Testy jawnie ustawiają `className`/`path`, a moduły klas mają strażników. Zmiana wnętrza klasy nie powinna wymagać testów innych klas.
2. **Cztery pliki naprawdę „rozlewają się” na inne rodziny:**
   - `berserker.js` — wspólna mechanika broni (`bronie.js`),
   - `panteon-konstelar.js` — wspólne bonusy panteonu,
   - `zdarzenia-walki.js` — wspólne zdarzenia bojowe,
   - `towarzysze.js` — wspólne towarzysze (m.in. wierzchowce paladyna).
3. **22 pliki nie mają bezpośredniego odwołania w testach**, ale nie znaczy to, że są nieprzetestowane:
   - dane i teksty (`dane-*.js`, `balans.js`, `opisy.js`, `podrecznik.js`, `wersja-zasad.js`) — pośrednio przez każdą kartę,
   - silniki pomocnicze (`efekty-broni.js` przez `weapon-effects`, `szalenstwo.js` przez `insanity`, `sciezki.js`, `bonusy-sciezek.js`, `granty-sciezek.js`, `korekty-danych-zdolnosci.js`, `odnowienia-katalog.js`) — pośrednio przez obliczenia,
   - UI (`uklad.js`, `ui-qol.js`, `start.js`, `formatowanie.js`, `podpowiedzi.js`) — przez testy ekranów,
   - `sloncowierca.js` — przez `pools-review` i `wierzchowce` (deklarowana ścieżka `Słońcowierca`).
4. **Luka do rozważenia:** klasa Mnich nie ma dedykowanego testu klasy (tylko integracyjne). Warto dodać test analogiczny do `paladin-talents`/`druid-audit`.
5. **Testy dymne są tanie i skuteczne:** `startup`, `struktura`, `all-paths` łapią błędy globalne (wyjątek w dowolnym module, zepsuty układ, brak skryptu).

## 8. Zalecenia

1. W codziennej pracy: `--auto 120` albo `--dla <zmienione pliki>`.
2. Jeżeli zmieniasz **nazwy, argumenty lub kontrakt** funkcji eksportowanych z modułu (`apply`, `sync`, `model`, `effective`, `configure`, `attributeBonuses`), użyj `--szeroko` albo pełnej regresji.
3. Przed wydaniem, publikacją Cloudflare lub większym porządkowaniem plików — zawsze pełna regresja.
4. Nowy test pisz tak, aby mapa go widziała: nazwa związana z modułem + jawne `className`/`path` + odwołanie do `WarcraftX`.
5. Nie zmieniaj `regresja.cjs` pod kątem doboru — dobór jest osobnym, read-only narzędziem; pełny przebieg ma pozostać domyślny.

## 9. Ograniczenia

- Dobór jest **heurystyczny** (analiza tekstu, nie typów). Może pominąć test, jeśli zależność jest ukryta w zmiennej lub dynamicznym kluczu.
- Projekt nie jest repozytorium git, więc `--auto` działa po czasie modyfikacji plików, a nie po diffie.
- Statyczna analiza nie odróżnia zmiany „w środku funkcji” od zmiany jej API — dlatego istnieje `--szeroko` i zasada „w razie wątpliwości: pełna regresja”.
