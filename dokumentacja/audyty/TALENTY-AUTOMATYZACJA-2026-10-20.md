# Talenty — częściowe wdrożenie, 20.10.2026

**Nowsze wdrożenie Grymuaru, Demonicznego Opętania i Totemicznego Golema:** patrz `GRYMUAR-OPETANIE-GOLEM-2026-10-20.md`. Opisane poniżej wcześniejsze braki tych mechanizmów są historyczne.

## Uzupełnienie po decyzjach użytkownika

Dodano moduły `zadania-talentow.js`, `zdarzenia-walki.js`, `towarzysze.js` i zakładkę Towarzysze/Istoty przywołane między Zdolnościami a Podręcznikiem.

- Wszystkie zadania z katalogu talentów mają checkbox ręcznego potwierdzenia. Częsty Konsument liczy użycia przycisku Wypij (tylko gdy talent jest wybrany), nie zwykłe zmiany ilości w plecaku. Przy 10 użyciach nagroda odblokowuje się automatycznie; dotyczy kolejnych mikstur, nie dziesiątej liczonej do zadania. Leczenie/Energię mikstury nadal wpisuje gracz; komunikat przypomina premię +50%.
- Mikstury leczące/Energii z katalogu Alchemii są rozpoznawane po źródłowym opisie i nazwie. Dla własnego przedmiotu jest checkbox „Mikstura alchemiczna do wypicia”. Nie klasyfikujemy każdego płynu, trucizny czy wyrobu Alchemii jako nadającego się do wypicia.
- Imp-onujący Ochroniarze: automatyczna weryfikacja trzech zakupów (również z ograniczonych pul). Aktywacja nagrody jest blokowana przed ukończeniem zadania. Każdy przywołany Ochroniarz rezerwuje 1 maks. Energii, limit 1/2/3 na poziomach 5/10/15.
- Grom z jasnego nieba: ręczne ukończenie zadania włącza prawdziwe obrażenia i czas rzucania 0,5 tury Porażenia. Grymuar ma checkbox, ale jego wyposażenie/pula zaklęć nadal wymagają osobnego wdrożenia.
- Mały, nierozwijany panel przy Upływie czasu: Ruch, Szarża, Krytyk, Sojusznik nieprzytomny/martwy, Cel nieprzytomny/martwy. Przechowuje krótką historię. Automatyczne skutki: Podmuch wiatru (Pancerz i nota krytyka ataku podstawowego), Boski Obrońca, Empatyczny Gniew z limitem na nazwanego sojusznika na godzinę, zwrot Energii krytycznego Tajemnego Strzału i Obiegu Many, istniejące zdarzenie odnowienia Ognistej Pięści. Inne zdarzenia nie oznaczają automatycznej obsługi wszystkich warunkowych talentów; komunikat informuje o ręcznym rozliczeniu.
- 87 profili z rozdziału Kompani/Istoty przywołane; pełny tekst źródłowy i podgląd katalogu bez przywoływania. Parametry liczbowe, zasoby bieżące, własna nazwa, korekty parametrów/Cech/obrażeń i notatki zapisują się przy istocie. Bonusy obejmują m.in. talenty/zdolności zwierzęcia Łowcy, Awanse Drapieżnika, Harmonię/Wyzwolone Żywiołaki, Emisariuszy, Mistrzostwo Pomniejszych Demonów i Rozwój z Bagna. Specjalne zdolności istot nie mają kompletnego osobnego silnika rzutów/akcji.
- Udane jednoznaczne przywołania dodają istoty. Losowy typ/liczba wymagają wskazania rzeczywistego wyniku, bez losowania w aplikacji. Anulowanie nie płaci ani nie rozpoczyna odnowienia. Rezerwacje maksimum Energii działają dla Pomniejszego Demona, Ponurego Rumaka, Powozu (łącznie 8), Kościanego Wierzchowca, Ochroniarzy, Impa Chowańca, Sekretarza oraz trwałych Żywiołaków/Ożywionych Zwłok. Porażka nie rezerwuje maksimum. Odwołanie zwalnia maksimum bez odnawiania bieżącej Energii. Zdolności mogą nadal mieć niezależny koszt aktywacji.
- Alternatywne pary przycisków rzutu: trwały Żywiołak, trwałe Ożywione Zwłoki i Powóz Otchłani. Trwałe przywołania i czas pozostały zwykłych przywołań przetrwają zapis/import oraz reset numeru tury po końcu walki. Czas podany po walce przesuwa timery istot.
- Sen/utrata przytomności: jawny przycisk kończący przywołania, z potwierdzeniem i uwagą o wyjątkach. Zwierzęcy Towarzysz i Imp Chowaniec pozostają. Nie dodano automatycznego usuwania wszystkich istot po samej edycji Życia bohatera.
- Treningi sprawnościowe: przy osiągnięciu maksymalnej rangi jest ostrzeżenie; nie przekraczamy limitu i nie zmieniamy historii zakupów rang.

### Nadal otwarte / niepełne

Demoniczne Opętanie wymaga statystyk naczynia, wyboru Demona i rezerwacji 2/4 Energii — nie wolno zastąpić naczynia zwykłym statblockiem Demona. Totemiczny Golem wymaga wyboru połączonych totemów i sumy ich Życia/efektów; w podglądzie jest ostrzeżenie o konieczności uzupełnienia danych. Inkantacja do Chaosu i Ośmioramienna Gwiazda nie przywołują automatycznie Impa przy każdym sukcesie (ich efekt zależy od dodatkowego rzutu). Efekty te wymagają dalszego interfejsu rozstrzygania wariantów. Nie wszystkie przywołania/rytuały mają już parsowalne koszty, czasy i ograniczenia — karta statblocku nie jest deklaracją pełnej automatyzacji zdolności. Obsługa płatności dodatkowych +2 Impów, kolejnych rzutów istot, stanów cudzych celów i specjalnych efektów pozostaje niepełna.

Nowy test `companions-tasks-events` obejmuje model i UI: zadania, Wypij, save/reload, checkbox, Porażenie, porażkę/sukces przywołania, rezerwacje/zwrot maksimum bez regeneracji, limit, wybór/anulowanie, zwierzaka/talenty, ruch/czas i limit Empatii. W przebiegu 12 testów 11 PASS; `casting-outcomes` przeszedł część obliczeń, ale UI zatrzymało znane okno ekwipunku startowego. Nie budowano ani nie publikowano.

Poniższe sekcje dokumentują pierwszy etap i jego ówczesne braki; powyższe uzupełnienie ma pierwszeństwo.

Źródło: lokalny PDF Warcraft RPG 10.1.0 (zweryfikowane strony 260, 271, 281, 291, 304, 316, 329, 352–353, 366–368, 383, 398) i tekst `BOOK.pages.find`. Nie zmieniano podręcznika ani zapisów gracza. To nie jest deklaracja pełnej automatyzacji wszystkich talentów.

## Dodane

- Specjalizacje poziomu 10: +5 do szansy zdolności właściwych Ksiąg wszystkich klas. Szaman: jedna premia +5 dla czterech Ksiąg żywiołów, niezależnie od liczby Mistrzostw. Zachowano osobną obsługę Szermierza Magicznego Ostrza bez podwajania premii.
- Wojownik, Bohaterski Wizerunek: wszystkie Cechy +2+floor(poziom/5), +0,5 Pancerza bez pancerza na głowie.
- Paladyn: Aura Pokrzepienia +2 maks. Życia; Fala Światłości +2 krytyka. Pozostałe efekty tych talentów nie są nową automatyką.
- Łowca: I po strachu +15 Odwagi; Życie to pułapki +5 Uniku; Koordynacja Ruchów +3 Uniku i Parady. Efekty ruchu/zwierzęcia nie są automatyczne.
- Łotr: Treningi sprawnościowe +2 Życia/+1 Kondycji (bez nowych rang); Dziedzictwo Złodzieja +5 Spostrzegawczości (bez nowej ograniczonej puli PU); Szybka Trutka +1 Przygotowania; Przewaga +1 zasięgu Szarży.
- Kapłan: Pośpiech ku dobremu +3 Szybkości, zachowane premie poziomu 5.
- Mnich: Mądrość Węża +2 Energii/+1 Kondycji; Odwaga Tygrysa +15 Odwagi i ruchy +1/+1/+2; Niezłomność Wołu +4 Życia.
- Czarnoksiężnik: Demoniczne Wywyższenie +10 Życia/+30 Odwagi/+10 Koncentracji i Wytrzymałości; Mistrz Magii Otchłani +4 maks. Energii (pozostałe efekty nie są w tym wdrożeniu).
- Majster: Tragarz +4 STR oraz +2 Obciążenia; STR wpływa na dalsze wzory.
- Szaman, Wybraniec przy dokładnie jednym Mistrzostwie: Powietrze +1/+1/+3 ruchów, +1 reakcja, +2 odporności; Ogień +4 krytyka; Woda +3 odporności. Inne efekty błogosławieństw pozostają do rozliczenia.
- Wszystkie wybrane talenty czysto pasywne mają karty w Biernych. Karta nie jest dowodem implementacji całej mechaniki. Zachowano ID istniejących kart aktywnych.
- Uzupełniono kontynuację Wybrańca i Totemicznego Golema ze str. 353.

Premie nie zapisują się w ręcznych korektach, nie odnawiają bieżących zasobów, są blokowane poziomem i znikają po odznaczeniu talentu. Rangi, ograniczone pule PU, koszty oraz zdarzenia nie wymienione powyżej nie zostały tutaj nowo zautomatyzowane. Dotychczasowe mechanizmy Maga i Druida pozostają w swoich modułach.

## Potrzebne mechanizmy i decyzje

1. Zadania: zapis jawnego ukończenia (Częsty Konsument, Grom z jasnego nieba, Grymuar), ewentualnie liczniki postępu. Sam wybór nie może odblokować nagrody.
2. Przywołania/towarzysze: liczba i typ aktywnych demonów/impów, parametry zwierzęcia Łowcy, rezerwacja maks. Energii i zakończenie przywołania. Grymuar wymaga przedmiotu w dłoni oraz osobnej puli zdolności.
3. Zdarzenia walki: początek walki, ruch, Szarża, śmierć/nieprzytomność sojusznika lub celu, krytyk, liczba trafień/celów, wynik d100. Potrzebne jawne zgłoszenia; nie wolno zgadywać tych zdarzeń na podstawie kliknięcia sukcesu rzucania.
4. Aktywne efekty talentów: karty już są dostępne, ale pełne mechaniki wielu talentów wymagają stanów, odnowień, wyboru wariantu/płatności i czasowych premii. Rewersja czasu wymaga kontrolowanej migawki stanu. Inwazja wymaga kalkulatora MI, nie automatycznego zarządzania przeciwnikami.
5. Rangi z Treningów sprawnościowych: trzeba ustalić rozliczenie już zakupionych rang, koszt następnych zakupów i zachowanie po usunięciu talentu. Nie zmieniono historii zakupów.
6. Ograniczone pule PU: Krzykacz (granty/zwroty), Dziedzictwo Złodzieja, Fachowiec i Grymuar muszą korzystać z dedykowanych reguł wydawania; nie wolno dodawać ich do dowolnych PU.
7. Oczy Ziemi: jawny wybór warunków Słońce/Księżyc (czy możliwe jednocześnie?). Therazane wymaga wyniku d4 i zgłoszenia braku ruchu.
8. Do ustalenia nadal pytania z HANDOFF: kiedy zużywa się Naturalna korelacja i czy porażka zużywa premię Równowagi świata.

Leczenie i Osłony nadal ręczne zgodnie z dotychczasowymi ustaleniami. Bez śledzenia cudzych stanów ani silnika kolejnych instancji obrażeń w czasie.

## Testy

PASS: `class-talent-bonuses`, `priest-talents-5`, `holy-haste`, `all-specializations`, `druid-audit`, `summary-edits`, `struktura`.

`talents` i `ability-effects`: test UI zatrzymany przez `startingEquipmentDialog` zasłaniający przyciski; nie wyciszano asercji. Brak pełnej regresji. Nie budowano ani nie publikowano wydania.
