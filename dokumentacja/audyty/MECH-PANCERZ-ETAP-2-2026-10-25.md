# Technologiczna Piechota — etap 2 (Mech, dokończenie), 2026-10-25

Kontynuacja etapu 1 (`MECH-PANCERZ-ETAP-1-2026-10-25.md`). Użytkownik polecił „kontynuuj”. Zakres: zamiana przeliczników STR→INT w Mechu, blokada zdarzeń akcji, Energia ścieżki, Megafon, Obuwie Odrzutowe oraz wskazówki QoL. **To nadal nie jest pełnia ścieżki.**

Wdrożone:

- **STR→INT**: będąc w sprawnym zajętym Mechu (`WarcraftMech.substitute`), `WarcraftWeapons.attacks` liczy modyfikator obrażeń z INT zamiast STR (`dmgAttr`) w `damageParts`, wzorach `damageFormula` i `baseDamageParts`. Atak bez broni pozostaje według podręcznika. Przeliczniki STR poza bronią (np. bonusy ksiąg Wojownika) nie są zamieniane — rozliczaj ręcznie.
- **Blokada akcji przy 0 Życia**: `WarcraftCombatEvents.report` (Ruch/Szarża/Bieg/Krytyk) oraz `WarcraftCasting.plan/cast` odmawiają z komunikatem; jawny wyjątek MG nadal możliwy (`allowException`).
- **Energia (Zasilanie, str. 70)**: zasób `mech-energy` „Energia Technologicznej Piechoty” = ⌊5+poziom/5+INT/10⌋ z korektą ołówkiem `summaryEdits['extra:mech-energy']`; regeneracja +1/turę z poszanowaniem wstrzymanej regeneracji. Parser kosztów (`rzucanie-zdolnosci.js`) przy aktywnej ścieżce rozpoznaje „Energii/Energia” i kieruje płatność na ten zasób (ten sam schemat co Knight).
- **Megafon (perk, poziom 4)**: opisy zasięgu okrzyków doliczają `+⌊INT/10⌋ (Megafon)`. Przycisk w panelu „Megafon: Triumf raz na dzień” pilnuje limitu dziennego (`mech.megaUsed`, reset w `WarcraftDailyLimits.newDay`). Karta nie tworzy zasobu Triumfu — wygenerowanie 1+⌊INT/20⌋ rozlicz ręcznie (komunikat podaje zakres). Zużycie 2 Złomu potwierdza gracz; karta niczego nie odlicza.
- **Obuwie Odrzutowe (perk, poziom 4)**: przycisk „Ruch odrzutowy — darmowy”; cooldown „raz na godzinę” liczony zegarem przeglądarki (`mech.jetsUsed`/`jetsAt`). Użycie nie odlicza czasu walki ani ruchu; trasę rozlicz ręcznie wg `technology:1:projekt-rakietowe-buty` (str. 467). Paliwo nie jest kartowane.
- **QoL**: status panelu pokazuje Życie, Pancerz i zasób Energii; `WarcraftMech.entries(h)` dodaje przypomnienia STR→INT, przeciwstawnego testu magnetycznego, Chwytu/Tarczy, kabiny i Wspomagania.

Testy: `mech` (budowa, PP, wejście/wyjście za 1 turę, Pancerz 4, przejmowanie obrażeń, unieruchomienie, naprawa, wybuch, odbudowa, walidacja/reload, panel; Energia, Megafon z limitem dziennym, Odrzutowe z cooldownem) — PASS. Pakiety `scrolls`, `warrior-books`, `warrior-further`, `action-types`, `time-passage`, `ability-state-review`, `warrior-paths-review`, `startup`, `struktura` — PASS.

**Pozostaje na kolejny etap ścieżki:** Technologiczne Bronie (modyfikacja broni za 1 PP/30 min/parts 10 srebra), Przyciągnięcie Magnetyczne (przeciwstawny test Majsterkowanie vs Wytrzymałość), Magnetyczny chwyt i Magnetyczna tarcza (poziom 21), szczegóły Kabiny/Wspomagania (paliwo, tlen). Nie oznaczać ścieżki jako ukończonej; nie publikować i nie budować Cloudflare.
