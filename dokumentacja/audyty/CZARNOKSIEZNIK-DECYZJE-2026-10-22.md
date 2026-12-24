# Czarnoksiężnik — decyzje MG (2026-10-22)

Wdrożenie uzgodnionych decyzji (pytania 1–9 z audytu `CZARNOKSIEZNIK-KSIEGI-2026-10-21.md`) w nowym module
`assets/czarnoksieznik-decyzje.js` oraz integracjach. Zero zgadywania wyników — rzuty wpisuje gracz w formularzach.

## Zasady wdrożone

1. **Losowe efekty** — Inkantacja 1d6, (Niestabilna) Teleportacja 1d6, Ośmioramienna Gwiazda Chaosu 1d8: popup pyta o wynik;
   Inkantacja z efektem 6: bez Osłony → Osłona 2d4; z czynną → +1d4 na 2 tury.
2. **Zasoby własne** — Pocisk Chaosu (1d4+1 obrażeń własnych, przy porażce bez obrażeń), Zaczerpnięcie (1d4+1 Energii),
   Wyssanie Życia (połowa skradzionego Życia) — gracz podaje wartości w formularzu.
3. **Kamienie Życia** — pyta o SPT ofiary, limit 1 + poziom/10 (z ręcznym potwierdzeniem MG, opcja „allowUseLimit”),
   rytuał tworzenia `60 − INT/5` minut z blokadą regeneracji Energii (`state:no-energy-regeneration`),
   użycie 0,5 tury; kości d4 × 1/2/3 według Dusze zamknięte w kamieniu (+2/+3 Energii); zapis per kamień
   (`lifeStone:{spt}` w przedmiocie ekwipunku — utrwalane w `bagaz.js`).
4. **Ponury Pakt / Imp-reza** — przypomnienie o akcji istoty po sukcesie (nie blokuje); usunięcie demona po sukcesie
   rezygnacji; Osłona Paktu = bieżące Życie Demona; wygasa po 5 turach (długość okna 6).
5. **Demony** — dopłata +2 Impy (2 Energii, 0,5 tury) po rzucie; Imp-lozja pyta o trafienia/obrażenia/liczbę przy uniku
   (impy tworzone w module, nie generic summons); Infernal — czas pozostały = d4 + INT/20 (popup);
   Większy Demon — wskazanie zużytego Kamienia Życia; Kawalerzysta — zgłoszenia trafień Impów (−1 Energii, do −5,
   reset po sukcesie); Oko Kilrogga = 100 tur.
6. **Pomniejszy Demon** — dropdown wariantu (szybki/minutowy); minutowy przesuwa dosłownie o 1 turę
   (`WarcraftTime.nextTurn(h,{combat:true})`); Mroczny Portal — przejścia z panelu (2 Energii / istota);
   płatne odwołania: Oko 0,5 tury, Pomniejszy i Rumak 1 tura (intercept przycisków odwołania, darmowe za zgodą MG).
7. **Oczy Inkwizytora** — lewe/prawe osobno; pierwsze 0,5 tury + 1 Energii; drugie darmowe + 1 Energii − 15 Życia;
   oba liczone jako akcja „Inne”; markery niezależne od wyniku rzutu.
8. **Chaotyczny Śmiech Demonicznego Chóru** — licznik w `warlockDecisions.laugh` (zgłoszenia do 3; nad 3 tylko za
   zgodą MG → `laughOverride`, twardy cap 6); konsumpcja przy pierwszym sukcesie zdolności aktywnej w kolejnej turze;
   zalążek licznika dostępny też z menu zgłoszeń walki.
9. **Upiorna Osobliwość** — 5 tur (`time:warlock:spectre`); przy „Następna tura” popup: ≥10 obrażeń wygrywających →
   regeneracja `1 + STA/20`; checkbox „cel zginął” → +4 Energii i zdjęcie markera.

## Silnik rzucania (wielotury)

- `WarcraftCasting.stageInfo(a,h,c,options)` — koszty parzyste ≥ 4 półtury (≥ 2 pełne tury) rzucają etapami
  (tymczasowy klucz `staging:<usageKey>` w `castingTurns.uses`); pośrednia etapa: 1 pełna tura, bez kosztu zasobów
  (plan zwraca pseudo-ok z notą), porażka przerywa bez kosztów; finał — koszt zasobów normalnie, budżet tylko 2 półtury,
  po sukcesie automatyczny upływ 1 tury. Pomijane przy `options.castTurns>1` i ręcznych kosztach Maga.
- `WarcraftWarlockDecisions.restriction` honouruje `options.allowUseLimit` dla limitu kamieni (zgodne z MG-confirmem w app.js).

## Pliki zmienione

- `assets/czarnoksieznik-decyzje.js` — nowy moduł (panel `#warlockDecisionPanel` po `#timePassage`, dialogi, intercept).
- `assets/efekty-zdolnosci.js` — warstwa `WarcraftWarlockDecisions.effective` na końcu chaina `effective`.
- `assets/rzucanie-zdolnosci.js` — staged casting, `stageInfo`, przekazanie restriction, eksport `stageInfo`,
  `stagedCast` (budgetCost 2 + automatyczna tura).
- `assets/app.js` — walidacja `h.warlockDecisions`, prepare-chain, guardy etap pośredniej (`stagedInterim`),
  `afterCast`, `apply`, init, `nextTurnUI`, refresh, decorate (menu zgłoszeń).
- `assets/uplyw-czasu.js` — `WarcraftWarlockDecisions.startTurn` w chainie startu tury; etykiety czasowe
  `warlock:shield`, `warlock:chant-curse`, `warlock:spectre`.
- `assets/bagaz.js` — trwałość `lifeStone` (`validateStone`).
- `assets/towarzysze.js` — `summonSpec` nie obsługuje już Imp-lozji (obsługuje moduł decyzji).
- `assets/czarnoksieznik.js` — `repeatAllowed` dla Oczy Inkwizytora.
- `index.html` — `<script defer src="assets/czarnoksieznik-decyzje.js">` po `czarnoksieznik.js`.
- `narzedzia-pages/warlock-books.test.cjs` — nowe testy: kamień/Śmiech/zniżka Kawalerzysty/restriction/klątwa
  Osłona/teleport +10 oraz pełny przepływ użycia Kamienia Życia przez UI.
- `narzedzia-pages/companions-tasks-events.test.cjs` — oczekiwany przycisk „Chaotyczny Śmiech (+1)”.

## Zachowania istotne dla zapisów

- Klucze localStorage, PDF, historyczne ID (`Imp-onujace-impy`, `ekspertyza-przywolania-pomniejszego-demona`) bez zmian.
- Stare klucze modułu Czarnoksiężnika (`warlock:fel-wave`, `warlock:soul-ready`, `warlock:game`, `warlock:strength`,
  `warlock:portal`, `warlock:communication`) nietknięte.
- Semantyka czasu zgodna z resztą aplikacji: marker `time:X` aktywny gdy `turn < v.turn + v.count`.
- Bez budowania/wydania Cloudflare; HANDOFF.md nietknięty.

## Testy

`node narzedzia-pages/regresja.cjs warlock-books companions-tasks-events grimoire-special-summons class-books-lifecycle
ability-prerequisites book-access-refunds mage-books mage-decisions time-passage time-upkeep daily-time action-types
startup struktura` — 14/14 PASS (TEMP/TMP w `.tmp/testy`).
