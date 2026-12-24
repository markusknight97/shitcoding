# Aktualizowanie podręcznika i zasad

## Dla właściciela aplikacji

Zachowaj nowy PDF pod nową nazwą i przekaż go razem z tym folderem osobie aktualizującej aplikację. **Nie wystarczy podmienić samego PDF-a.** Najpierw wyeksportuj ważne postacie. Nie kasuj starego podręcznika ani folderu aplikacji.

Narzędzia poniżej są dla osoby wprowadzającej aktualizację. Gracze nadal otwierają `index.html`, bez instalacji, Node, internetu ani serwera.

## Co jest już przygotowane

- `../wersja-zasad.js`: wersja wydania, źródłowy PDF, zakresy stron, wykluczenia czytnika, aliasy ID i lista kontroli ręcznych.
- `../balans.js`: koszty i progi rang, główne pule PU, premie SM i wybór Cech do BUM. Zmiany odczytuje działająca aplikacja.
- `update.cjs prepare`: kopia robocza aplikacji, hash SHA-256 obu PDF-ów, pełny tekst wszystkich stron, porównanie stron i plan kontroli. Nie zmienia oryginałów i nie importuje reguł do gry.
- `update.cjs snapshot / compare`: migawki danych i raport zmian zdolności, kosztów, opisów, Ksiąg, przedmiotów, ras, klas, ścieżek, balansu oraz plików kodu.
- `update.cjs check`: kontrola kosztów, ID, odwołań, aliasów i podstawowych tabel. Dołączona skompresowana migawka `punkt-odniesienia-10.1.0.json.gz` służy jako stan odniesienia obecnego katalogu; polecenia snapshot i compare obsługują też pliki `.json.gz`.
- Kopia zapisu w localStorage **przed** migracją wydania. Nie nadpisuje poprzedniej kopii tego samego wydania. Klucz ma postać `warcraft-rpg-10.1-local-v1-before-rules-<poprzednia wersja>`. Brak miejsca na kopię wstrzymuje automatyczny zapis — trzeba wtedy wyeksportować postacie.
- Nieznane zakupione zdolności zostają w `abilityState.archivedPurchases`; ich ID są widoczne na karcie. Nie działają i nie pobierają PU do wyjaśnienia migracji. Przywrócenie ID lub zatwierdzony alias pozwala je odzyskać. Nie zmieniono klucza dotychczasowego zapisu ani formatu eksportu v1; postać i zapis mają dodatkowo `rulesEdition`.

## Instalacja narzędzi (tylko deweloper)

Wymagany Node 22+:

```powershell
npm install
npx playwright install chromium
npm test
```

Pierwsza instalacja narzędzi może wymagać internetu. Nie jest potrzebna do korzystania z gotowej aplikacji. Polecenia wykonuj w tym folderze. Opcja `--deps` pozwala użyć już istniejącej instalacji zależności; nie jest wymagana po `npm install`.

## Procedura kolejnego wydania

1. Wyeksportuj przykładowe postacie (różne rasy, klasy, ścieżki, zakupy i przedmioty). Zachowaj oryginalny folder aplikacji. Zrób kopię także poza przeglądarką — localStorage nie zastępuje eksportu.
2. Przygotuj **nowy, nieistniejący** folder poza działającą aplikacją:

```powershell
node update.cjs prepare --app "D:\RPG\Filipowy WoW\Warcraft - Karta Bohatera" --pdf "D:\RPG\Filipowy WoW\Warcraft RPG 10.2.0.pdf" --version "10.2.0" --out "D:\RPG\Filipowy WoW\Aktualizacja 10.2.0"
```

   Poprzedni PDF jest szukany obok aplikacji, według `sourceFile`. Jeśli leży gdzie indziej, dodaj `--oldpdf "pełna ścieżka.pdf"`. Liczba stron nie jest zakodowana na 573. Nowy PDF zostaje skopiowany obok `aplikacja-robocza`, więc po zatwierdzeniu jego nazwy odnośniki mogą zachować układ folderów.
3. Czytaj `RAPORT.md` i `zmiany-pdf.json`. Identyczne teksty przesunięte na inne strony są oddzielone od zmian treści. Zmienione strony dopasowujemy heurystycznie — sprawdź ich odpowiedniki w PDF. Tekst to pomoc, nie ostateczne źródło: ilustracje, układ, kolumny, pogrubienia i tabele trzeba sprawdzić wizualnie.
4. **Kopia robocza nadal ma stare zasady!** Zaktualizuj jej pliki według źródła. Numer wersji w argumentach `prepare` jest planem, nie zatwierdzeniem. Nie wprowadzaj zmian w działającym oryginale.
5. Zachowuj istniejące ID. Przy faktycznej zmianie nazwy tej samej zdolności dodaj mapowanie w `abilityAliases`. Przy usunięciu zdolności świadomie ustal zwrot / zamianę z MG i udokumentuj decyzję. Sugestie raportu nie są automatyczną migracją.
6. W kopii dopiero po wprowadzeniu treści ustaw `edition`, `sourceFile`, `sourceSHA256` (z planu aktualizacji), `sourcePages`, `sources` i `excludedReaderPages`. Nie przenoś wykluczenia „strona 3” bez sprawdzenia, gdzie w nowym wydaniu są Zasady podstawowe. Narzędzie prepare odrzuci poprzedni PDF o innym SHA-256 niż w manifeście — chroni to przed niezauważonym nadpisaniem pliku źródłowego.
7. Wygeneruj migawkę po zmianach i raport:

```powershell
node update.cjs snapshot --app "D:\RPG\Filipowy WoW\Aktualizacja 10.2.0\aplikacja-robocza" --out "D:\RPG\Filipowy WoW\Aktualizacja 10.2.0\dane-po.json"
node update.cjs compare --before "D:\RPG\Filipowy WoW\Aktualizacja 10.2.0\dane-przed.json" --after "D:\RPG\Filipowy WoW\Aktualizacja 10.2.0\dane-po.json" --out "D:\RPG\Filipowy WoW\Aktualizacja 10.2.0\raport-danych"
node update.cjs check --app "D:\RPG\Filipowy WoW\Aktualizacja 10.2.0\aplikacja-robocza"
node browser-check.cjs --app "D:\RPG\Filipowy WoW\Aktualizacja 10.2.0\aplikacja-robocza"
```

8. Uruchom także pełne testy mechanik i przejrzyj rzeczywiste eksporty starych postaci. Smoke test nie dowodzi poprawności wszystkich reguł. Uzupełnij `plan-aktualizacji.json` i notatkę zmian. Skontroluj opisy podpowiedzi, wersje, strony źródłowe i zgodność obliczeń z nowymi tabelami.
9. Wydaj **osobny nowy folder / ZIP**. Nie kasuj starego. Otwórz go, zaimportuj kopię postaci i dopiero po kontroli używaj dalej. Narzędzia celowo nie mają polecenia nadpisującego produkcyjną aplikację.

## Mapa miejsc wymagających aktualizacji

| Obszar | Pliki |
|---|---|
| Tekst / formatowanie czytnika i numery stron | `podrecznik.js`, `formatowanie.js`, `rasy.js`, `sciezki.js` |
| Startowe dane ras, podras i klas | `dane-zasad.js` |
| Pasywne i skalujące efekty ras, szanse umiejętności | `umiejetnosci.js` |
| Koszty rang, progi, pule PU, SM i BUM | `balans.js` |
| Wzory HP, ruchu, Obciążenia, bonusy klas i część efektów | `app.js` |
| Katalog zdolności, pełne opisy, koszty, źródła | `dane-zdolnosci.js` |
| Uprawnienia ścieżek, wymagania, darmowe zdolności | `zdolnosci.js` |
| Opisy rang i Cech | `opisy.js`, `podpowiedzi.js` |
| Broń, Pancerz, obrażenia | `bronie.js`, `ekwipunek.js` |
| Ceny, waga, efekty standardowych przedmiotów | `dane-sklepu.js` |
| Metadane wydania i aliasy | `wersja-zasad.js` |

## Granice automatyzacji

To bezpieczna infrastruktura aktualizacji, **nie automatyczny konwerter dowolnego PDF-a na reguły gry**. Import tekstu nie rozpoznaje niezawodnie warunków, wyjątków ani decyzji MG. Część wzorów pozostaje kodem. Tabele receptur, ograniczone pule PU, nowe rasy / klasy i zmiany struktury zapisów wymagają oddzielnej implementacji i migracji. Oryginalne eksporty postaci są najważniejszą kopią; nowe wydanie może inaczej wyceniać zachowane zakupy.

Testy i raporty nie podejmują decyzji o wdrożeniu. Akceptacja zasad i migracji pozostaje ręczna. W razie błędu wróć do starego folderu i własnych eksportów — nie usuwaj wpisów localStorage w ciemno.
