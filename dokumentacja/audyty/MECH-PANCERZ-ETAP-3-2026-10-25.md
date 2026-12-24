# Technologiczna Piechota — etap 3 (Technologiczne Bronie, Przyciągnięcie Magnetyczne), 2026-10-25

Kontynuacja `MECH-PANCERZ-ETAP-2-2026-10-25.md`. **To nadal nie jest pełnia ścieżki.**

Wdrożone:

- **Technologiczne Bronie (perk, poziom 1)**: przycisk „Zmodyfikuj broń w dłoni głównej/pomocniczej” w panelu Mech-pancerza. Karta pobiera 1 PP (`current.preparation`) po potwierdzeniu; 30 minut i części za 10 srebrnych rozlicza gracz ręcznie. Flaga `techMod:true` zapisywana jest na przedmiocie w dłoni (`WarcraftWeapons.validateItem` ją zachowuje) i działa tylko gdy bohater ma perk „Technologiczne Bronie”. `WarcraftWeapons.attacks` liczy wtedy modyfikator obrażeń z INT zamiast STR także poza Mechem (`damageParts`, wzory `damageFormula`/`baseDamageParts`, Uścisk Giganta spójnie). Zmodyfikowanej broni używa wyłącznie Technologiczna Piechota — karta nie weryfikuje przekazania broni (rozmowa z MŻ). Bronie z plecaka mogą modyfikować dopiero po „Załóż” — świadome ograniczenie; modyfikacja nie jest odwracalna.
- **Przyciągnięcie Magnetyczne (perk, poziom 8)**: przycisk „Przyciągnięcie Magnetyczne — 2 Energii” w panelu: płaci 2 Energii z zasobu `mech-energy`, zużywa 0,5 tury (`turn:spent` +1; wymaga ≥1 połowy w puli) i zwraca zasięg 4+⌊INT/10⌋ j. oraz instrukcję przeciwstawnego testu Majsterkowanie +10 vs Wytrzymałość celu — wynik i przyciągnięcie (1 j. za 2 stopnie przewagi) rozstrzyga MŻ. Bez limitu dziennego (podręcznik go nie podaje).
- **Pole Magnetyczne (perk, poziom 8)**: notatka w `WarcraftMech.entries` (limit 3+⌊INT/20⌋ j.) — pozycje wrogów rozlicza MŻ (brak rejestru wrogów).
- QoL: naprawiono uszkodzony komunikat przycisku Odrzutowego (obecny znak tekstowy w treści alertu); przyciski nowych akcji blokują się wg perku, Energii/puli tury i broni w dłoni.

Testy: `mech` (dodatkowo: brak modyfikacji bez potwierdzenia, 1 PP za broń, STR→INT poza Mechem po modyfikacji, druga broń, płatność 2 Energii + 0,5 tury, utrwalenie `techMod` po przeładowaniu) — PASS. Pakiety `scrolls`, `warrior-books`, `action-types`, `time-passage`, `startup`, `struktura`, `ability-state-review`, `warrior-paths-review` — PASS (8/8). NOWE POLA ZAPISU: `hands.*.techMod` (przedmiot w dłoni, opcjonalny boolean). Klucz localStorage, format koperty i ID zdolności bez zmian.

Pozostaje nie wdrożone: Magnetyczny chwyt / Magnetyczna tarcza (poziom 21) i szczegóły Kabiny/Wspomagania (paliwo, tlen) — rozliczane ręcznie, notatki istnieją. Nie oznaczać ścieżki jako ukończonej; nie publikować i nie budować Cloudflare; HANDOFF bez zmian.
