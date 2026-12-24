# Mnich — księgi i pytania na następną sesję

Przejrzano opisy katalogu 10.1.0, str. 305–317: Chodzący po Wietrze 16, Tkanie Mgieł 18, Gorzelnik 21 wpisów (**55**). Osobne Złamania Limitu są dodatkowo wydzielane przez moduł źródłowy; część znajduje się w surowym tekście ostatniej zdolności. Nie traktować liczby wpisów jako liczby wszystkich efektów. Moduł nowych reguł: `assets/kaplan-mnich-ksiegi.js`.

## Dodane bez nowego formularza

- Bycze Życie: +1+floor(STA/15) maksimum Energii, nie bieżącej Energii.
- Równowaga Gorzelnika: +5 Koncentracji; losowa Osłona nadal ręczna.
- Czysty umysł, brak zmartwień: przy 0 Szaleństwa +1 maks. Przeznaczenia, +3 do szans ataków podstawowych i aktywnych zdolności; pewna szansa pozostaje pewna. Utrata warunku cofa premie bez kasowania ręcznych korekt.
- Wiatry Krytyczne: +4 krytyka **ataków**, nie globalnego krytyka zaklęć, przez attack.criticalBonus. Sprawdzić prezentację tej wartości we wszystkich widokach, nie powiększać globalnego stats.crit.
- Stała Fala Niebiańskiego Przypływu: Pocisk Fali kosztuje 0 Energii i zajmuje 0,5 tury. Opcjonalny typ Strzał jeszcze niewdrożony.
- Ki otoczenia: po sukcesie +floor(SPT/10) krytyka do końca kolejnej tury, z zapisem i wygaśnięciem. Darmowe Celowanie z Precyzją Cięcia jest jeszcze do połączenia z kontrolką Celowania; nie udawać wykonania akcji.
- Pancerz Wiatru: istniejące zgłoszenie Krytyka daje +1 Pancerza, maks. +2 do początku następnej tury. Nie wymaga nowego popupu, nie nalicza automatycznie po każdym sukcesie.
- Ruch to zdrowie: istniejące zgłoszenia Ruch/Szarża/Bieg zapisują ruch; na końcu takiej tury +1 Energii do maksimum, maksymalnie raz. Przemieszczenia nieuwzględnione w tym mechanizmie, w tym wybieralny odskok Kopnięcia, wymagają zgłoszenia ruchu; nie przypisujemy ruchu po samej deklaracji zdolności translokacyjnej.
- Podmuch wiatru talentu 25 zachowuje własne +3 krytyka i już nie nadpisuje innych premii attack.criticalBonus.

## Pytania na kolejną sesję

1. **Gorzałka:** dodać zasób w litrach, połączony z Antałkiem/plecakiem? Koszty 0,1/0,15/0,2/0,25/0,4 litra, liczenie litrów w walce dla Trzepu (maks. +6), Mityczna Głowa co czwarte zamiast trzeciego picia i Niekończący Antałek tylko bezpośrednio do picia. Nie zakładać nieograniczonego alkoholu bez pasywu.
2. **Osłony i leczenie:** formularze rzeczywistych kości Antałka, Szybkiego Łyku, Równowagi Gorzelnika i Uzdrawiającego Eliksiru, z zastąpieniem poprzedniej osłony i kontrolą pochodzenia/czasu? Leczenie Detoksem/Mgłą/Kokonem i cudze zasoby nie mogą leczyć automatycznie Mnicha.
3. **Trafione ciosy:** Grad Pięści zwraca Energię za faktyczne trafienia; Latający Smok potrzebuje krytyka i liczby trafionych. Czy rozszerzyć zgłoszenie o te wyniki? Ognista Pięść ma już zgłoszenie redukcji odnowienia, ale sukces zniweczony reakcją/blokiem potrzebuje jawnego potwierdzenia przywrócenia limitu typu Inne.
4. **Krytyki lecznicze:** Nauki klasztorne — potwierdzenie krytyka Detoksu/Mgły i jednorazowo darmowe Kopnięcie bez Energii. Przeminęło z trafieniem krytycznym: przypomnienie dodatkowego ciosu Gradu zamiast mnożnika 150%, bez rzucania kości automatycznie.
5. **Połączenie Duszy:** wybór jednej esencji przy zakupie i do trzech konkretnych broni; ewidencja medytacji i dematerializacji? Czy esencja jest zmienialna po zakupie? Nie przyznawać wszystkich siedmiu efektów naraz. Esencje Wody/Ognia/Błyskawicy/Światła potrzebują wyników trafień i celów.
6. **Medytacja:** wybór 15 minut (Koncentracja+30) lub godziny (pewne), wynik redukcji d4 Szaleństwa. Czy dodawać automatycznie upływ czasu czy tylko koszt i przypomnienie? Nie naliczać równocześnie ręcznie wpisanego czasu.
7. **Teren i ruch:** Chmurka — przełącznik używania z kosztem 1 Energii/turę i odwołaniem; Chodzenie po powietrzu — osobny Bieg po ścianie za dodatkową Kondycję? Jedność z wiatrem, Długi zasięg, Przeskok i Lotnik mają warunki mapy, nie są stałym zwiększeniem zwykłego Ruchu.
8. **Statuetki:** wspólny limit jednej dowolnej statuetki z wyborem zastąpienia starej, a Rzeźbiarz Mirażu jako wyjątek? Obrażenia/leczone cele Tygrysa/Smoka oraz zasięg aury Wołu są ręczne. Nie dodawać sobie aury Wołu bez potwierdzenia położenia.
9. **Pieśń Chi-Ji:** przycisk przesunięcia chmury (1 Energii, raz/turę), jawne potwierdzenie przebywania w obszarze dla Pieśni Nadziei? Kokon, Dłoń Nieba, Dar Byka — efekty na sojuszniku, jego Życie/tury oraz pozycja wrogów, nie automatyczne bonusy Mnicha.
10. **Napojenie/oczyszczenie/wskrzeszenie:** dane celu, test Mocnej Głowy i jego wynik, kryształ/pył oraz wybór zastosowania Odrodzenia; nie pobierać dowolnego katalizatora z plecaka.

## Pozostałe prace bez dodatkowych decyzji

- Dokończyć Styl Pijanego Mistrza (Ochrona 5 i utrudnienie reakcji), Lekarza z powołania (dwa leczenia przy zachowaniu budżetu tury), darmową alternatywę Strzału dla Pocisku Fali i integrację Celowania/Precyzji/Ki.
- Wzmocnienia Ciosu Ręki Włóczni i Błyskającego Ostrza powinny używać istniejącej kontroli ręki/zużycia następnego ataku, nie bonusu trwałego; bonus Błyskającego Ostrza wymaga odpowiedniej kategorii broni. Cios Gasimy Światło wymaga kostura/maczugi/drzewcowej; Grad i Ognista Pięść wolnej dłoni.
- Zweryfikować wszystkie Złamania Limitu: Prędkość, Pięści Smoka, Niebiańskie Mgły, Rzeźbiarz Mirażu, Alkoholizm, Odległość — obecność wydzielonego przycisku nie dowodzi pełnej automatyki. Nie wolno nadawać ich efektów na podstawie fragmentu przyklejonego do opisu pasywu.
- Kopnięcia Wschodzącego Słońca / Żurawia, Turlanie, Pocisk Fali, Jedność z wiatrem, Obrót, Ognisty Oddech, Napojenie i efekty kontroli: istnieją koszty/wzory/limity, ale teren, dodatkowe cele, spowolnienie gorzałką i ich obrażenia pozostają na planszy/cudzej karcie.
- Nie odpływamy! wymaga jawnego wydania Przygotowania przy przerzucie, Lot wśród chmur jest uprawnieniem, nie nowym stałym zasobem.

Testy wspólne w `cleric-monk-druid-books`, dalsze regresje w HANDOFF. Zakres częściowy; bez publikacji.
