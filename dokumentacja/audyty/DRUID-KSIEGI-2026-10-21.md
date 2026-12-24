# Druid — dalsza automatyka i pytania

Punkt wyjścia: `DRUID-AUDYT.md`, 57 wpisów (16 Równowagi, 19 Dzikości, 22 Odnowienia), źródło 10.1.0 str. 318–329. W tej sesji przeczytano ponownie opisy wszystkich wpisów i istniejący `assets/druid.js`; nie dublowano wcześniejszych synergii, Nasycenia, transformacji ani Orzeźwienia.

## Nowe wdrożenie

**Dzika Regeneracja:** na początku trzech kolejnych tur automatycznie leczy `ceil(maks. Życie/10)`, do maksimum; nie kumuluje źródeł, ponowne użycie odświeża istniejący timer. Leczenie odbywa się także na trzecim początku tury, przed usunięciem timera. Nie leczy po porażce i nie wskrzesza przy Życiu ≤0. Nadmiarowe bieżące Życie nie jest obniżane do maksimum jako skutek leczenia. Usunięto sprzeczne przypomnienie nakazujące ręczne wpisanie tego samego leczenia.

Istniejący stan Dzikiego Odnowienia 25 korzysta z tego samego leczenia na rzeczywistych początkach tur w formie zwierzęcej. **Masowy upływ czasu poza walką dla bezterminowego stanu wymaga dalszego sprawdzenia/uzupełnienia** — nie deklarujemy pełnej obsługi tego talentu. Zwykła czasowa Dzika Regeneracja używa istniejącej pętli efektów czasowych i nie jest bezwarunkową premią przy calculate.

## Pytania do następnej sesji

1. **Dzień/noc/zadaszenie:** wspólna kontrolka warunków otoczenia do promieni, Furii Nocy i Zaćmienia? Wpływa na +/− szansy/obrażeń i wybór energii Światło/Natura albo Tajemna. Nie przyjmować pory komputera jako pory w grze.
2. **Zaćmienie:** wybór aktywacji/podtrzymania i potwierdzenia krytyka wydłużającego bez kosztu; limit podtrzymania i progi 4/8 Awansów. Potwierdzić, czy darmowe przedłużenie krytykiem zastępuje płatne podtrzymanie tej tury.
3. **Następna akcja:** kiedy przepadają Naturalna korelacja, Równowaga świata, Pazur, Dziki ryk i Zamaszysty cios: już przy próbie, po sukcesie czy po rzeczywistym ataku? Część ma istniejące zgłoszenia — nie zmieniać historycznych decyzji bez odpowiedzi. Przy dwóch broniach wskazać, czy premia dotyczy jednej ręki; w formach zwykle jeden profil.
4. **Osłony:** Tarcza Żywej Kory — rzeczywisty wynik d6; Gniew — rzeczywiste obrażenia przed redukcją i wybór najbliższego sojusznika, bez obejmowania domyślnie Druida. Dar Dzikich Ostępów i Opieka Lasu stosowane na właściwych kartach. Czy wprowadzić formularz własnej Osłony do Tarczy?
5. **Leczenie:** wspólny formularz wyboru celu / wyniku kości dla Gwałtownego Wzrostu, Uzdrawiającego Dotyku, Ukojenia i Kręgu Życia? Dotyk na Nieumarłym zadaje obrażenia, nie leczenie. Krąg wymaga pól, typu istoty i limitu zależnego od poziomu celu.
6. **Nasionka:** proponowany rozdział liczby nasion na cele (w tym siebie), maksimum 5, zużycie 3 i wybór jednego efektu; wynik d4 dla leczenia/obrażeń. Czy prowadzić tylko własne Nasionka, czy prostą listę nazw celów? Cierniste Pociski wymagają potwierdzenia celu i trafienia.
7. **Orzeźwiająca Moc Natury:** wybór jednego z trzech efektów i powiązanie go z faktycznym celem Orzeźwienia; wzmocnienie kolejnego leczenia / skrócenie czasu wymaga wiedzy, czy cel jest ten sam. Nie przyznawać wszystkich naraz.
8. **Sadzonki:** dodać zgłoszenie wyniku budzenia dla każdej uśpionej Sadzonki na początku tury (oraz ewentualnego krytyka)? Zachować już przebudzone Sadzonki Zielonego Aspektu; ich nie usypiać ani nie losować za gracza.
9. **Mówca zwierząt:** jawne rozpoczęcie/zakończenie blokady regeneracji, bez arbitralnego czasu? Astrologia i Zielone usta — kontrolka czasu rytuału, dodatkowych godzin i osobnego limitu „noc”, nie domyślnie doby.
10. **Odnowienie Życia / Rytuał:** wybór zastosowania, pyłu/kryształu, trzech przeciwstawnych wyników i upływu czasu; pozostawić rozstrzygnięcia fabularne MG.

## Dokończyć bez wymagania odpowiedzi

- Wyjątki akcji: drugie Sadzonki za kolejne 0,5 tury; Tarcza Żywej Kory obok innej zdolności, nadal z kosztem czasu. Perfekcjonizm/Skupienie może już używać istniejącego budżetu tur (stary audyt powstał przed nim).
- Pazur: własny Pancerz do końca kolejnej tury, oddzielnie od zużywalnego wzmocnienia ataku. Dziki ryk: własny następny atak i przypomnienie sojusznikom, bez stałego zwiększenia ich/ własnych obrażeń.
- Tajemna Szczelina: blokada drugiej aktywnej szczeliny i timer 5 tur. Przejście Fazowe: timer i ograniczenie ingerencji; nie pełny silnik planszy.
- Zweryfikować wyższe talenty z poprzedniego audytu i lot Wrony poza walką; nie deklarować ich zakończenia przy okazji jednej funkcji leczenia.
- Pozostałe aktywne: koszty/wzory/odnowienia i wymagania form pozostają z poprzednich wdrożeń; spętanie/spowolnienie, cudze premie Znaków, obszary Filara/Furii/Gwiazd i skoki Furią rozpatrywane na planszy.

Test nowy: `cleric-monk-druid-books` — trzy początki tury, wygaśnięcie, maksimum i brak wskrzeszania. Istniejące `druid-audit`, UI, transformacje, astromancja i upływ czasu sprawdzane oddzielnie; ostateczna lista w HANDOFF.
