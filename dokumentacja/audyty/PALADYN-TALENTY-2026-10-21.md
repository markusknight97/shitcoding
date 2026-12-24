# Paladyn — audyt wszystkich 18 talentów

Źródło: Warcraft RPG 10.1.0, str. 271, `BOOK.pages.find(p=>p.number===271)`. Sprawdzono `talenty.js`, efektywne opisy, koszty/rzucanie, pule ksiąg, przywołania, leczenie, odnowienia i limity dzienne. Katalog nie jest dowodem automatyki. Aktualne decyzje z HANDOFF i audytu ksiąg zachowane; HANDOFF bez zmian.

## Aktualizacja po odpowiedziach użytkownika — 2026-10-21

Poniższe ustalenia zastępują historyczne pytania z końca dokumentu:

- **Wierzchowiec:** usuwanie pojedynczej istoty otwiera wybór „odwołany / zginął / anuluj”. Anulowanie i Escape nie zmieniają stanu. Śmierć z Kawalerzystą zapisuje godzinę blokady w istniejącym zegarze odnowień; bez talentu blokadę do wschodu Słońca, odnawianą jawnym nowym dniem, nie samym wpisaniem 24 h. Dobrowolne odwołanie, sen/utrata przytomności i odwołanie z braku Energii nie nakładają kary za śmierć. Samo ręczne wpisanie Życia wierzchowca nie jest zgłoszeniem jego śmierci — wybierz ją przy usuwaniu.
- Aktywny Wierzchowiec pobiera **1 Energii na początku kolejnych tur**, po bazowej regeneracji (jak inne podtrzymania na początku tury). Koszt pobierany także poza walką przez „Upływ czasu”, nigdy przez calculate/render/reload ani samo zakończenie walki. Brak środków kończy podtrzymanie bez ujemnej Energii. Przy zwykłej regeneracji +1 i podtrzymaniu −1 wynik netto może wynosić 0. Szybka ścieżka upływu czasu zachowuje kolejność na granicach wygaśnięcia innych przywołań/rezerwacji.
- **Aura Poświęcenia:** pozostaje całkowicie ręczna na wyraźną prośbę. Nie dodawać formularza przejmowania obrażeń ani zgadywanych parametrów rzucania.
- **Pieta:** bierny wpływ w szczegółowych opisach zdolności leczących inne cele oraz Zbawienia; wskazuje +4 dla nieprzytomnego celu i niewrażliwość, z przypomnieniem ręcznego rozliczenia leczenia i godziny. Brak pytania o nieprzytomność, automatycznego +4 i timera. Nie przypinać do Modlitwy Obrońcy, która działa wyłącznie na Paladyna.
- **Strażnik Królów:** zgodnie z decyzją pewna, darmowa akcja bez kosztu zasobów; warunek bieżącego Życia <1/3 maksimum. Przywołuje istniejący statblock str. 241, z automatycznym timerem 1+floor(SPT/20) kolejnych tur (bieżąca nie zużywa tego czasu), limitem raz na dzień i przypomnieniem kolejności pierwszej tury. Akcje Strażnika nadal przy stole; karta nie losuje jego leczenia.
- **Światło Gniewu:** pewna darmowa akcja bez kosztu zasobów, raz na dzień; efekt widoczny do końca bieżącej tury. Obrażenia przed redukcją oraz wynikające leczenie sojuszników w 10 j. rozliczane przy stole; nie zwiększa własnego Życia.
- **Fala Światłości:** nie liczyć leczenia dodatkowego sojusznika ani nie przenosić go na własną kartę. Zachowane +2% krytyka i przypomnienie dodatkowego celu. Możliwe powiązanie regułowe z Latarnią Światłości (również z Paladynem jako celem Latarni) nadal rozliczane ręcznie; nie budowano nowej automatyki Latarni ani nie zgadywano liczby punktów leczenia Fali.

Nowy `paladin-talent-decisions`: **49 asercji** oraz UI usuwania/anulowania wierzchowca, zapis/reload, bierna Pieta, faktyczne rzucenie Strażnika i Światła Gniewu, brak porażek przy pewnych akcjach, brak kosztów zasobów i widok mobilny. Porównuje też szybki upływ czasu z kolejnymi turami przy różnych poziomach Energii, wstrzymanej regeneracji i wygaśnięciu rezerwacji.

Końcowa regresja tej aktualizacji: **15/15 PASS** — paladin-talent-decisions, paladin-talents, paladin-events, paladin-books, class-talent-bonuses, dwarf-paladin-passives, forge-casting-history, companions-tasks-events, daily-time, daily-exception, resource-exception, time-passage, time-upkeep, cooldowns, struktura. Nie jest to cała kolekcja. HANDOFF bez zmian, bez budowania/publikacji.

## Wynik według talentu

| Poziom | Talent | Rzeczywista obsługa po audycie |
| --- | --- | --- |
| 5 | Uderzenie Sprawiedliwości | **Poprawione:** koszt Pięści 3 Energii zamiast 6; porażka 1. Odnowienie 4 tury potwierdzone testem. |
| 5 | Oślepiające Światło | **Uzupełnione:** jawne parametry do rzucania: UM+10, 0,5 tury, 2 Energii, obszar (5), zasięg 6+PER/15. Testy Koncentracji i kary obcych celów przy stole. |
| 5 | Kawalerzysta | Wierzchowiec darmowy czasowo, aktywacja 2 Energii, automatyczne podtrzymanie 1 Energii/turę. Usunięcie pyta o śmierć/odwołanie; po śmierci automatyczna godzinna blokada. |
| 5 | Boski Obrońca | **Świadomie ręczny:** nie przywrócono zgłoszeń upadku towarzysza, zgodnie z dotychczasową decyzją użytkownika. |
| 10 | Cel Życia: Światło | Potwierdzone: właściwy III krąg do kupowania, nie darmowy grant; +5 szansy zdolności księgi. |
| 10 | Cel Życia: Ochrona | Jak wyżej dla Ochrony. |
| 10 | Cel Życia: Pomsta | Jak wyżej dla Pomsty. |
| 15 | Aura Oddania | +1 Pancerza sojuszników w 2,5 j. ręcznie na ich kartach. Nie doliczono własnego Pancerza. |
| 15 | Aura Poświęcenia | Całkowicie ręczna na życzenie użytkownika. |
| 15 | Aura Pokrzepienia | Potwierdzone +2 maks. Życia, bez leczenia przy wyborze. **Dodane:** w formularzu leczenia sojusznika można potwierdzić zasięg 10 j.; wtedy wynik +1, bez doliczania do samoleczenia. Leczenie sojusznika z innych źródeł przy stole. |
| 20 | Przytłaczająca Moc Sprawiedliwości | **Dodane:** Pięść pokazuje 2d4+2 prawdziwych obrażeń Mocy Świętej i informację −2 Pancerza/−2 Odporności celu przez 2 tury po trafieniu. Sam sukces rzucenia nie oznacza trafienia, cudze redukcje ręczne. |
| 20 | Pieta | Bierne przypomnienie w szczegółach leczenia innych celów/Zbawienia. Leczenie, niewrażliwość i godzina ręczne na życzenie użytkownika. |
| 20 | Ciężar Światłości | **Dodane:** Cios Krzyżowca, Młot Osądu i Konsekracja +2 obrażeń, albo +1 przy dwóch aktywnie używanych broniach jednoręcznych. Wzory nie zmieniają trwale danych; Typ rozszerzony o spowolnienie (2,1), nakładane na obce cele przy stole. |
| 20 | Strażnik Królów | Pewne, darmowe, bez zasobów; warunek własnego Życia <1/3, statblock, timer i limit dzienny automatyczne. Jego akcje ręczne. |
| 25 | Inspirujące Modły | **Uzupełnione:** pewna akcja, 1 tura, 1 Punkt Przygotowania, zasięg 7 j.; godzinne odnowienie zachowane również po końcu walki, zapisie i imporcie. +5/+3 obrażeń sojuszników i ich następne tury ręcznie. |
| 25 | Światło Gniewu | Pewne, darmowe, bez zasobów; limit dzienny i timer bieżącej tury automatyczne. Leczenie sojuszników ręczne. |
| 25 | Łaska Niebios | **Poprawione:** Święta Ochrona kosztuje 9 Energii (porażka 4), ma limit raz na dzień zamiast raz na godzinę, informuje o sojusznikach w 5 j. Limit dzienny przeżywa koniec walki i upływ 24 h; reset tylko nowym dniem. Osłony pozostają ręczne. |
| 25 | Fala Światłości | +2% krytyka i przypomnienie dodatkowego sojusznika w 5 j. od celu. Dodatkowego leczenia nie liczymy w karcie Paladyna. |

## Istotne szczegóły implementacji

- Relacje są w `WarcraftPaladin.model()`, używają istniejących `activeRules` i `links`. Parametry kosztu/czasu/obrażeń są zielone i faktycznie używane przez rzucanie, nie tylko pokazane w osobnej notatce.
- Dwie bronie rozpoznawane przez aktywne dłonie i `effectiveHands`, z uwzględnieniem własnej broni i chwytu kostura; tarcza nie liczy się jako druga broń.
- Wybór, usunięcie lub utrata poziomu talentu odwraca pochodne premie bez nadpisywania ręcznych korekt czy bieżących zasobów.
- Przy Aurze Pokrzepienia zasięg potwierdza gracz, nie jest wnioskowany z samego wybrania sojusznika. Szerzenie Słowa i Aura są doliczane osobno do wpisanego wyniku; formularz to wyjaśnia.
- Godzinne odnowienia Inspirujących Modłów oraz zwykłej Świętej Ochrony zapisane w istniejącym walidowanym `combatEvents.cooldowns`, odliczane zegarem `combatEvents.clock`. Koniec walki nie udaje upływu godziny. Wariant Łaski korzysta z istniejących limitów dziennych.
- Nie dodano automatycznego leczenia/Osłon obcych kart, rejestru przeciwników, zgłoszeń upadku sojusznika ani nowych wyzwalaczy reakcji.

## Historyczne pytania — rozstrzygnięte aktualizacją powyżej

1. **Kawalerzysta:** czy przy usuwaniu Wierzchowca pytać „zginął czy został odwołany”, aby śmierć uruchamiała godzinę blokady, oraz automatycznie pobierać 1 Energii na początku kolejnych tur utrzymywania?
2. **Aura Poświęcenia:** jaki czas i test aktywacji stosować (PDF ich nie podaje)? Czy wprowadzać przejęte obrażenia już po redukcji, bez ponownego odejmowania Pancerza, czy kierować je do formularza obrażeń Paladyna?
3. **Pieta:** czy dodać w formularzu leczenia pytanie o nieprzytomny cel, doliczać +4 i zapisywać godzinne odnowienie niewrażliwości, z samym efektem na cudzej karcie nadal ręcznie?
4. **Strażnik Królów i Światło Gniewu:** czy ich aktywacja ma być pewna, bez kosztu zasobów (PDF podaje darmową akcję, ale nie podaje testu ani kosztu)? Strażnik może dostać automatyczny warunek własnego Życia, przywołanie/timer i limit dzienny; Światło Gniewu — limit dzienny i efekt do końca bieżącej tury, z cudzym leczeniem przy stole.
5. **Fala Światłości:** ile Życia odzyskuje dodatkowy sojusznik — ten sam wynik co główny cel, czy inną wartość? PDF mówi tylko, że zostaje również uleczony.

## Weryfikacja

Nowy `paladin-talents`: **68 asercji** oraz UI (płatność, reload, zielony koszt Łaski, 390 px). Obejmuje wszystkie pozycje katalogu, poziomy, specjalizacje, brak darmowych grantów, koszty sukcesu/porażki, czas, godzinne/dzienne limity i ich reset, dwa oręża/tarczę/dwuręczną broń, premie leczenia, usuwanie talentu, import i czystość calculate.

Końcowy zestaw **11/11 PASS**: paladin-talents, paladin-events, paladin-books, class-talent-bonuses, dwarf-paladin-passives, forge-casting-history, daily-exception, time-passage, time-upkeep, cooldowns, struktura. Nie jest to cała kolekcja. Nie budowano ani nie publikowano wydania.
