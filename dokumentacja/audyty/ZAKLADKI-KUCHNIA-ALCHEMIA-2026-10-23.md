# Osobne zakładki Księgi Kucharskiej i Alchemii

- Polecenie użytkownika: posiadane zdolności Księgi Kucharskiej i Księgi Tajemnic Alchemicznych w osobnych zakładkach obok Biernych/Aktywnych.
- `assets/app.js`: zakładki `cooking` („Księga Kucharska”) i `alchemy` („Alchemia”), klasyfikacja po stabilnym `bookId`. Wpisy tych ksiąg trafiają wyłącznie do odpowiedniej zakładki zamiast Biernych/Aktywnych. Wszystkie rodzaje wpisów, również przepisy i zadania. Katalog zakupu/dostępy/PU bez zmian.
- Zachowano istniejące elementy kart i ich przyciski (w tym Stwórz), opisy lazy, wyszukiwarkę i ulubione. Dodano liczniki, komunikat pustej zakładki, ARIA i obsługę strzałek/Home/End.
- Aktualizacja według kolejnego polecenia: każda zakładka widoczna wyłącznie przy rzeczywistym dostępie do odpowiedniej księgi (`WarcraftAbilities.state().allowed`, co najmniej jeden krąg). Dostęp rasowy, ze ścieżki i ręczny uwzględnione; samo posiadanie historycznego przepisu nie wystarcza. Zakładka z dostępem może być pusta. Po utracie dostępu wybrana zakładka przełącza się na Aktywne; klawiatura pomija ukryte. Specjalne warunki Glifów/Wzmocnień/Grymuaru niezmienione.
- `assets/karta.css`: zawijanie paska zakładek także po przeniesieniu go przez ui-qol poza toolbar; nowe panele objęte dotychczasową regułą druku.
- Test `cooking-crafting` otwiera teraz Księgę Kucharską zamiast Biernych. Nowy `profession-tabs` testuje grupowanie bez duplikatów, liczniki, przyciski tworzenia, przełączanie/klawiaturę, rozwijanie opisów, wyszukiwanie, reload i mobile.
- Wybrana regresja **6/6 PASS**: `profession-tabs`, `cooking-crafting`, `cooking-ui`, `acquired-level-ui`, `startup`, `struktura`. TEMP/TMP w `.tmp/testy` na D:.

Bez aktualizacji HANDOFF, zmian PDF, formatu/klucza zapisu, budowania i publikacji.

## Rozszerzenie: Inskrypcje, Pakty, Inżynieria, Zaklinanie

- Osobne zakładki `inscription`, `pacts`, `technology`, `enchanting`, z licznikami i widocznością uzależnioną od dostępu do księgi (dowolny dostępny krąg). „Inżynieria” odpowiada Księdze Technologii, str. 461–468 wersji 10.1.0; pozostałe księgi: str. 429–430, 437–440, 457–460.
- Zdolności ksiąg trafiają wyłącznie do odpowiednich zakładek, niezależnie od typu aktywna/bierna. Istniejące specjalne Wzmocnienia Kuźni i Grymuar zachowują swoją klasyfikację. Przyciski, opisy, wyszukiwanie i refundacje pozostają na tych samych kartach. Uwzględniono klawiaturę, ukrywanie paneli i druk.
- Wspólny resolver dostępu uwzględnia efektywną rangę umiejętności (razem z rangami darmowymi): Rękodzielnictwo 4 → Inskrypcje (str. 186), Majsterkowanie 4 → Technologia (str. 183), Mistycyzm 4 → Zaklinanie (str. 184), Przetrwanie 4 → Kuchnia (str. 187). Otwiera kręgi I/II zgodnie z dotychczasowym modelem dostępu; nie otwiera III. Spadek rangi poniżej progu usuwa to źródło dostępu, ale nie inne niezależne źródła. Pakty nie mają automatycznego dostępu z tych umiejętności.
- Zakres tego rozszerzenia obejmuje dostęp/zakładki, nie dodatkowe granty zdolności i pule PU opisane przy perkach rang 4/5.
- Rozszerzony `profession-tabs`: wszystkie sześć zakładek, wyłączne grupowanie czterech nowych ksiąg, widoczność z rzeczywistych rang 3/4, dostęp z rasy/ścieżki/potwierdzenia, cofnięcie dostępu i fallback oraz dotychczasowe testy klawiatury, tworzenia, wyszukiwania, reloadu i mobile.
- Wybrana regresja po rozszerzeniu **6/6 PASS**: `profession-tabs cooking-crafting cooking-ui book-access-refunds startup struktura`, TEMP/TMP na D: w `.tmp/testy`. Bez publikacji ani builda.
