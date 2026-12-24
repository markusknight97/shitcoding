# Paladyn — automatyka i pozostałe decyzje

## Aktualizacja 2026-10-21 — decyzje użytkownika wdrożone

Ta sekcja zastępuje wcześniejsze propozycje 1–4 poniżej. Nowy moduł `assets/paladyn.js`; zachowano istniejący format zapisu, stan walki używa walidowanego `castingTurns.uses`, Moc Pomsty istniejących dodatkowych zasobów.

- Zgłoszenie Krytyka odnawia 1 Energii przy posiadanym Zapale, do maksimum. Przy posiadanych Ciosie Krzyżowca i Mocy Pomsty formularz wymaga odpowiedzi, czy to był krytyczny Cios Krzyżowca: wtedy +3 Mocy Pomsty (1 podstawowa +2 dodatkowe) i +1% krytyka. Osobny przycisk niekrytycznego trafienia daje +1 Mocy Pomsty i +1% krytyka. Nie zgłaszać dwukrotnie jednego trafienia. Premia krytyka maks. +4%, reset na koniec walki; punkty Mocy Pomsty zachowane. PDF nie podaje maksimum zasobu — domyślne 1 000 000 to limit techniczny, nie zasada gry; istniejące ręczne maksimum zachowane.
- Udane bezpośrednie zdolności leczące przy posiadanych wzmacniających je zdolnościach otwierają formularz celu, rzeczywistego wyniku leczenia i krytyka. Własne leczenie do maksimum; sojusznicy i Osłony ręcznie. Szerzenie Słowa dodaje +1 do wpisanego wyniku i zwraca rzeczywiście pobraną Energię. Świetliste Znaki dają własne +1 Pancerza przez 1 turę, nie kumulują. Napełnienie Światłem przypomina premię sojusznika. Krytyczne leczenie odblokowuje jeden Święty Wstrząs bez Energii. Formularz ma wariant obrażeń dla Egzorcysty i Wstrząsu, bez efektów leczenia. Anulowanie/Escape przed rzutem nie zmienia kosztów, limitów ani efektów. Odroczona Modlitwa Obrońcy nadal ręczna po obrażeniach; Latarnia nadal bez automatycznego leczenia nieznanego celu.
- Przełącznik „Jestem na Uświęconym Gruncie” dostępny tylko przy posiadanej zdolności: +1 Odporności na Magię i +3% Bloku przy używanej tarczy. To ręczne potwierdzenie aktualnej pozycji w istniejącej strefie; gracz wyłącza je po opuszczeniu/wygaśnięciu strefy. Nie dodano wyzwalaczy reakcji.
- Niezachwiany obrońca: koniec tury bez zgłoszonego Ruchu/Szarży/Biegu/translokacji daje 1 ładunek. Użytkownik zgodził się na naliczanie mimo możliwości pominięcia ruchów. Dostępna ręczna korekta oraz wydanie 3 ładunków na +2 własnego Pancerza do początku kolejnej tury; premie sojuszników ręcznie. Sam upływ czasu poza walką nie generuje ładunków.
- Automatyczne premie zielone, bez trwałego nadpisywania ręcznych pól. Brak zmiany HANDOFF i publikacji.

Nowy test `paladin-events`: mechanika i UI, +1/+3, limit krytyka, reset/persistencja Mocy Pomsty, tarcza/przełącznik, ruch/ładunki/wygaśnięcie, leczenie/refundacja/darmowy Wstrząs, anulowanie bez kosztów, zapis/reload i mobile.

Końcowy zestaw tej aktualizacji: **13/13 PASS** — paladin-events, paladin-books, dwarf-paladin-passives, time-passage, time-upkeep, movement-budget, turn-budget, warrior-inputs, warrior-inputs-ui, forge-casting-history, resource-exception, daily-exception, struktura. Nie jest to cała kolekcja; dwa wcześniejsze testy z blokadą dialogu wyposażenia opisane na końcu nie były ponownie uruchamiane.

Źródło: tekst PDF 10.1.0 w `BOOK.pages`, księgi str. 261–270; porównanie z katalogiem i rzeczywistymi modułami. HANDOFF bez zmian.

## Dodane

- Światło Mnie Broni!: +1 Odporności na Magię, bez trwałego wpisu w ręcznej korekcie.
- Niezachwiana Wiara: po sukcesie +floor(CHA/20) Pancerza na 2+floor(SPT/15) tur. Ponowne rzucenie odświeża, nie kumuluje. Wartość zapamiętana przy rzuceniu; porażka bez premii.
- Ochrona przed fałszywymi bogami: własne +10+floor(CHA/2) Odporności na Magię do końca następnej tury. Cudze cele nadal przy stole.
- Święte Uniesienie: widoczny licznik 3 tur wliczający turę użycia; +30 dotyczy krytyka leczenia, nie globalnego krytyka ataków. Wynik rzutu nadal przy stole.
- Prawdziwy Krzyżowiec: Cios Krzyżowca ma efektywny czas darmowy i pewną szansę; parametry obsługuje istniejący system rzucania. Utrzymanie wzmocnienia po chybieniu nie zostało jeszcze zautomatyzowane.
- Uświęcony Grunt: po 5 awansach Konsekracja ma obszar (5).
- Oczyszczająca Łaska: efektywny opis Oczyszczenia usuwa do 2 negatywnych efektów magicznych.
- Egzorcysta: dodatkowy wzór obrażeń trzech zaklęć leczących, uwzględniający efektywne ulepszenia leczenia, bez zastąpienia wariantu leczenia.

Istniejące Nauki Miłosierdzia, Uświęcone Modlitwy, Większa Modlitwa Obrońcy, Ulepszona Tarcza Światłości i talenty zachowane. Dar Królów nie podnosi Cech Paladyna: PDF wyklucza własny cel.

## Propozycje wymagające danych gracza

1. Wspólny formularz po zdolności: własny cel/sojusznik, rzeczywisty wynik leczenia, krytyk. Pozwoli obsłużyć własne leczenie, Świetliste Znaki, Szerzenie Słowa i darmowy Święty Wstrząs. Nie pytać przy każdym zwykłym rzucie, jeśli gracz nie chce tej obsługi.
2. Zgłoszenie trafienia podstawowego: chybienie/reakcja/trafienie/krytyk. Pozwoli zużywać Cios Krzyżowca zgodnie z Prawdziwym Krzyżowcem, dodawać Moc Pomsty i jej krytyk do końca walki, obsłużyć Zapał. Nie utożsamiać sukcesu rzucenia wzmocnienia z trafieniem.
3. Uświęcony Grunt: przełącznik „jestem w strefie” i timer strefy; bez potwierdzenia pozycji nie przyznawać odporności/bloku. Reakcji nie dodawać bez osobnej zgody.
4. Niezachwiany obrońca: ładunki za turę bez zgłoszonego ruchu i jawne wydanie 3 na własne +2 Pancerza. Wymaga decyzji, czy gracz gwarantuje zgłaszanie wszystkich ruchów.
5. Psalm Zemsty i Modlitwa Obrońcy: pytanie o rzeczywisty wynik kości; Młot Osądu o faktyczne zadanie obrażeń. Sukces rzutu nie wystarcza do regeneracji.
6. Święta Ochrona i Oręż Światłości: Osłony potrzebują obsługi źródeł i wygasania; Oręż dodatkowo wyniku kości oraz rozdzielenia etapów (nie pobierać ponownie kosztu etapu 1).
7. Nakładanie Rąk i Latarnia: wymagają wiedzy o celu i rzeczywiście uleczonym Życiu. Dar Królów, Większy Dar, Napełnienie Światłem i cudze efekty nadal rozliczane przy stole.
8. Święty Cel Tyra i Oko za oko: wymagają zgłoszeń cudzych obrażeń / źródła własnych obrażeń. Bez rejestru przeciwników; nie przywracać zgłoszeń upadku sojusznika ani Kontrataku.

## Weryfikacja

5/7 PASS: paladin-books (nowy), dwarf-paladin-passives, time-passage, time-upkeep, forge-casting-history. ability-effects i forge-cleric zatrzymane w części UI przez otwarty startingEquipmentDialog; nie uznaję ich za zaliczone ani za potwierdzoną regresję mechaniki. Nowy test obejmuje premie, porażkę, wygaśnięcie, stabilność calculate, walidowany zapis, parametry Krzyżowca, Egzorcysty i próg Gruntu. Nie uruchamiano całej kolekcji ani publikacji.
