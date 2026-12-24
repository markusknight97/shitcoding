# Audyt: Mech-pancerz — integracja ze Zdolnościami, STR→INT, Złom (2026-10-25)

## Zakres zmian

1. **Globalne STR→INT w Mechu** (`assets/app.js`, `assets/mech-pancerz.js`)
   - W `calculate()` bezpośrednio po przeliczeniu cech: `if(WarcraftMech.occupied(h))a.STR=a.INT;`
     (przed premiami pasywnych zdolności — wszystkie przeliczniki: umiejętności podstawowe,
     przeliczniki zdolności, udźwig `STR/5`, zasięg rzutu, BUM — liczą się z Inteligencją;
     realne premie z wyposażenia/pasów dodawane w `passiveAttributes` sumują się na SRC.
     Etykiety wzorów mogą nadal pokazywać „STR” — opis tego jest w notce Mech-pancerza).
   - Notka `talentNotes.mech` rozszerzona.
2. **Perki ścieżki w zakładce Zdolności** (`assets/mech-pancerz.js`, `assets/zdolnosci.js`, `assets/app.js`)
   - Nowe API `WarcraftAbilities.register(entries)` (bez rejestracji księgi — przeliczniki
     ability-state bez zmian), `WarcraftMech.abilityGrants(h)` zwraca id p70-* według wybranych perków.
   - Mergowanie w `WarcraftAbilities.state`: owned+granted jak `WarcraftWarrior.grants`.
   - Perki: Zasilanie, Technologiczne Bronie, Pole Magnetyczne, Zamykana Kabina, Wspomaganie,
     Magnetyczny chwyt, Magnetyczna tarcza → BIERNYCH; Megafon, Obuwie Odrzutowe,
     Przyciągnięcie Magnetyczne, Mech-pancerz → AKTYWNYCH (bez przycisków rzucania — akcje
     na przyciskach w panelu Ekwipunku; rzuty ręcznie poza kartą; ochrona `!a.techPerk` w katalogu i przy pętlach rzucań).
3. **Mniejszy panel** (`assets/ekwipunek.css`): `#mechPanel button.mech-action{font-size:.85em;padding:.3em .6em}`; przyciski mają klasę `mech-action`.
4. **Bez śledzenia wyłączności broni**: teksty pomocy i alertu modyfikacji mówią „karta nie śledzi, kto używa zmodyfikowanej broni” (tworzenie/modyfikacja nadal wymaga perku).
5. **Przyciągnięcie Magnetyczne**: przycisk tylko płaci 2 Energii i 0,5 tury; test przeciwstawny ręcznie (zgłoszenie MŻ jest teraz jasno zapisane).
6. **Magnetyczny chwyt/tarcza**: tylko opisy w biernych; przypomnienie przy Bloku tarczą w Podsumowaniu (str. 456, warunek `WarcraftMech.has(h,'Magnetyczna tarcza')`).
7. **Złom = zasób** (`assets/zlom.js`, NOWY moduł defer po mech-pancerz, wpis w index.html)
   - `WarcraftScrap.sync(h)` gdy postać posiada zdolność `tinker-general:1:zlom` (Majster/ścieżki/inne) — dodaje zasób `{id:'scrap', name:'Złom'}` (Pasek zasobów + Podsumowanie; parser kosztów już rozpoznaje „Złomu”), idempotentnie.
   - `WarcraftScrap.newDay(h)` podpięte w `limity-dzienne.js` — na nowy dzień +⌊INT/15⌋ (str. 384); komunikat czasu.
   - Koszt zasobu przy zdolnościach (np. Megafon 2 Złomu) rozliczany ręcznie przez gracza przyciskiem panelu / ręcznie; parser rozliczy koszt, bo nazwa pasuje.
   - Usunięto historyczne `+` z `limity-dzienne.js` (idempotentne wywołania Scrollów/Mecha).

## Testy
- Rozszerzony `narzedzia-pages/mech.test.cjs`: rejestracja perków, state, grants Obuwia, zasób Złom
  (Majster, kształt, bez maksimum), idempotencja, nowy dzień (⌊INT/15⌋), brak Złomu bez zdolności,
  STR=INT wewnątrz Mecha, waga Złomu (7 × 0,15 j.), Megafon w efektach aktywnych.

## Uzupełnienie 26.10.2026
- **Mech-pancerz → zakładka Bierne** (`p70-mech-pancerz` kind/types `pasywna`); akcje budowy i użycia pozostają w panelu Ekwipunku.
- **Megafon w efektach aktywnych** — `WarcraftMech.entries(h)` dodaje wpis „Megafon…”, gdy perk wybrany i użyty dzisiaj (`mech.megaUsed>0`); panel efektów pokazuje to automatycznie.
- **Złom bez maksimum** — zasób z `maximum:0`: pole bieżące nieograniczone (`max` puste; dławienie `current = min(current, maximum)` w handlerze obejście dla `maximum<=0`), pasek szybkich akcji pokazuje „Złom N (bez maksimum)”.
- **Waga Złomu** — `calculate()` dolicza `0,15 j. × stan Złomu` do `totalWeight` (kolumna „Obciążenie — obecne” opisuje składnik); eksponowane w `result.scrapWeight/scrapCount`.

## Testy (kontynuacja)
- Suite PASS 9/9: mech, startup, struktura, warrior-paths-review, ability-state-review, all-paths, action-types, time-passage, scrolls.
- Test `casting.test` znane środowiskowe niepowodzenie (wymaga modułu playwright na C:) — jak wcześniej.

## Zapis / kompatybilność
- Klucz localStorage bez zmian; nowe pola tylko opcjonalne: `hands.*.techMod`, `mech`, zasób `scrap`.
- Wymagały regeneracji? Nie — `ability-state-review` i hasha pozostają stabilne, bo nie rejestruje księgi i perki pochodzą ze ścieżki.

## Uzupełnienie 26.10.2026 — rozdzielenie Złomu i Megafonu
- **Złom (str. 384) podzielony** w `assets/korekty-danych-zdolnosci.js`: `tinker-general:1:zlom` = część pasywna (kind `pasywna`, sam opis pasywny, nagłówek „Złom (pasywna)”), nowa zdolność `tinker-general:1:zlom-aktywna` „Złomowanie (aktywna)” — darmowa, wymaga posiadania „Złom”, zawiera część aktywną (zezłomowanie przedmiotu; Typ: Inne, 10 minut, Szansa 91%).
- **Routing zakładek**: wpisy ze znacznikiem `zlomSplit` omijają zakładkę Inżynierii i trafiają do Bierne/Aktywne (`app.js`: pętla routing + filtr katalogu `!a.zlomSplit`).
- **Megafon (str. 70) rozdzielony** w `PERK_ABILITIES`: `p70-megafon` = „Megafon — zasięg okrzyków” (pasywna), nowy `p70-megafon-triumf` = „Megafon — Triumf” (aktywna). `abilityGrants` mapuje oba wpisy na perk „Megafon” (`PERK_OF_ID`).
- **Nazwa „Złomowanie”** (nie „Złom (aktywna)”) — resolver grantów ścieżek (`mechanika-sciezek.resolveGift`) normalizuje nazwy usuwając przyrostki „(aktywna)/(pasywna)”; duplikat nazwy „Złom” psuł resolver grantów (test all-paths).
- **Poprawka błędu panelu**: `WarcraftMech.refresh` czytał `s.megaUsed` gdy Mech niezbudowany (TypeError dla herosa z perkiem Megafon bez Mecha) — teraz `s?.megaUsed`.
- Testy: `mech.test.cjs` rozszerzony (połówki Złomu, rozdział Megafonu); `ability-state-review` — zaktualizowany digest stanu (opisana przyczyna). UI: pasywna w Bierne, aktywna w Aktywne, poza Inżynierią, bez błędów strony.

## Uzupełnienie 26.10.2026 (2) — Megafon jako zdolność rzucana
- Usunięto osobny wpis „Megafon — Triumf” (`p70-megafon-triumf`) i przycisk Megafonu z panelu Ekwipunku. `p70-megafon` = „Megafon (str. 70)” — jedna zdolność aktywna: pasywny bonus zasięgu okrzyków (+1/10 INT, nadal automatyczny) oraz część aktywna: Typ: Inne, Czas rzucania: darmowe, Koszt: 2 Złomu, Szansa: pewne.
- Przycisk rzucania dopuszczony dla tej jednej zdolności `techPerk` (`app.js` 816: wyjątek `p70-megafon`). Plan płaci 2 Złomu z zasobu; dzienny limit „Raz na dzień” parsowany jest z opisu i pilnowany przez WarcraftDailyLimits (odnowienie — nowy dzień w Upływie Czasu, dodatkowe użycie po potwierdzeniu „zgoda MG”).
- Nowy `WarcraftMech.onCast` wywoływany z `rzucanie-zdolnosci.js`: po sukcesie dodaje **1+⌊INT/20⌋ Triumfu** do zasobu Triumf (do maksimum; gdy brak zasobu Triumf — dopisek ręczny). Mechanika `megaUsed` usunięta; wpis „Megafon” w Efektach aktywnych opiera się o `h.dailyUses['p70-megafon']`.
- mech.test: rzut Megafonu (płaci Złom, generuje Triumf, limit dzienny po rzucie, wpis w efektach, odnowienie nowym dniem). Suite 9/9 PASS; UI: przycisk „Rzuć (sukces)” w zakładce Aktywne, koszty i Triumf zapisane, drugie użycie wymaga potwierdzenia MG.

## Uzupełnienie 26.10.2026 (3) — Złom: edycja z paska bez maksimum
- Naprawiono błąd: `validateExtraResources` (`assets/app.js`) przycinał zasób bez wzoru do `maximum=0` przy każdym zapisie/przeładowaniu — wpisanie Złomu z paska wracało do 0. Teraz zasoby bez wzoru i z `maximum<=0` (jak Złom — maksimum usunięte z rekordu w `zlom.js`) są dławione jedynie do 1 000 000.
- Zasób „Złom” jest traktowany jako bez maksimum: pasek zasobów „Złom N (bez maksimum)”, pole maksimum w podsumowaniu — z podpowiedzią „Bez maksimum — kasuj, aby wprowadzić limit”. UI zweryfikowane: wpisanie 7 z paska zapisuje 7 i przetrwało przeładowanie.

## Uzupełnienie 26.10.2026 (4) — „Dotyk Natury” → „Dar Natury”
- Według potwierdzenia użytkownika perk „Nieczysty dotyk” (Druid | Kaznodzieja Xaviusa, str. 136) przyznaje zdolność **„Dar Natury”** (druid-restoration:1:dar-natury, str. 325).
- `dane-sciezek.js`: tekst perku poprawiony na „otrzymujesz zdolność „Dar Natury””.
- `granty-sciezek.js`: dar mapowany do istniejącej zdolności `[['Dar Natury','druid-restoration']]` (unikalny resolver `resolveGift`).
- `all-paths`: oczekiwana lista nierozstrzygniętych grantów pusta — „Unresolved grants: []”; pełny zestaw 9/9 PASS. UI: perk przyznaje „Dar Natury” (bierna/aktywna — zdolność aktywna dostępna w zakładce Aktywnych), cofnięcie perku usuwa grant.

## Uzupełnienie 26.10.2026 (5) — naprawa w Mechu
- Przycisk „Napraw” działa teraz również będąc w Mechu: zdjęto warunki `s.inside` (disabled w `refresh`) i `h.mech.inside` z `repair(h,...)`; koszty (1 Złomu i 10 minut za każde rozpoczęte 10 brakującego Życia) bez zmian, rozliczane ręcznie. Opis w panelu zaktualizowany.
- mech.test: rozszerzony o naprawę wewnątrz Mechu (maximum−15 → naprawa 1 jednostki → maximum−5). PASS.

## Uzupełnienie 26.10.2026 (6) — przyciski Mech-pancerza w szczegółowym opisie zdolności
- `WarcraftMech.syncDetails` dokleja (po każdym renderze zdolności i w `refresh`) wiersz przycisków „mech-action” do bloku „Szczegółowy opis” zdolności `p70-mech-pancerz` (każda lokalizacja karty, w tym zakładka Biernych/Aktywnych i katalog).
- Przyciski są lustrzanymi kopiami panelu w Ekwipunku (te same etykiety, tytuły i stan disabled); kliknięcie jest delegowane do prawdziwego przycisku panelu (`[data-mech-proxy]`), więc wszystkie potwierdzenia, PP, limity i komunikaty działają bez duplikowania logiki.
- UI zweryfikowane: wiersz widoczny w opisie; klik „Zbuduj” z opisu potwierdza koszt (confirm), buduje Mecha i pobiera 2 PP; stany disabled zsynchronizowane.

## Uzupełnienie 26.10.2026 (7) — Złom bez maksimum (pełne usunięcie) i panel zwojów
- **Złom**: maksimum całkowicie usunięte z interfejsu — w Podsumowaniu zasób bez maksimum i bez wzoru pokazuje tylko pole „Bieżące” plus napis „(bez maksimum)” (`renderExtraResources`); `updateExtraResources` nie ustawia już `max=0` na polu bieżącej wartości (`max` pusty dla bez-maksimum). Dialog „Edytuj zasób”: pole bieżącej wartości ma max 1 000 000 gdy maksimum ≤0 lub puste; wpisanie maksimum 0/kasowanie pola nie dławi bieżącej wartości (`resourceMaximum.oninput`). Edytor podsumowania nie oferuje już „maksimum” dla zasobów bez maksimum (`edycja-podsumowania.js`). Walidacja zapisu (`validateExtraResources`) dławi bez-wzoru/maximum≤0 do 1 000 000. UI: wpisanie 9 z klawiatury zostaje i zapisuje się; podpowiedź „Bieżąca wartość — bez maksimum”; pasek „Złom 9 (bez maksimum)”.
- **Zwoje zaklęć**: panel `#scrollWorkshop` w Ekwipunku ukryty (i przycisk wyłączony), jeśli bohater nie ma dostępu do Księgi Inskrypcji (`WarcraftAbilities.state(h,c).allowed.inscription` puste) — ukrywane w `WarcraftScrolls.refresh`. UI: bez dostępu → hidden; z `extraBooks=['inscription@1']` → widoczny. Użycie gotowych zwojów z przedmiotów pozostaje możliwe niezależnie od dostępu (zgodnie z zasadami).
- Tests 9/9 PASS (mech, all-paths, ability-state-review, startup, struktura, warrior-paths-review, action-types, time-passage, scrolls).

## Uzupełnienie 26.10.2026 (8) — jeden Megafon w Aktywnych; „Złomowanie” → „Złom”
- **Megafon**: usunięto zdublowany wiersz w Aktywnych — dużą część duplikatów stanowił wiersz „źródła ścieżki” (`origin-…`) generowany dla wybranego perku; `app.js` filtruje teraz wiersze źródłowe, których nazwa odpowiada już zgranej zdolności `techPerk` (np. `p70-megafon`). W Aktywnych zostaje jeden wpis „Megafon (str. 70)” z przyciskiem rzucania.
- **Złom**: aktywną połowę podzielonego wpisu (str. 384) przemianowano z „Złomowanie (aktywna)” na **„Złom”** (`korekty-danych-zdolnosci.js`; nagłówek tekstu „Złom (aktywna)”). Aby podwojona nazwa „Złom” nie psuła rozstrzygania darów ścieżek, `resolveGift` w `mechanika-sciezek.js` pomija wariant `tinker-general:1:zlom-aktywna` (dar „Złom” z perku „Podstawy Technologii” / „Żywiołowy Technik” wskazuje rekord pasywny). `all-paths`: Unresolved grants [] — pełny zestaw PASS.
