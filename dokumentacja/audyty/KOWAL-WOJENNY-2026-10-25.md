# Kowal Wojenny — etapy 1–2 i pozostałe decyzje

Źródło: Warcraft RPG 10.1.0, strony 64–65 i Suplement Kowala na stronie 533, odczytane z `BOOK.pages`. Aktualne polecenie użytkownika: rozpocząć dalsze ścieżki i wrócić z kwestiami, które nie mieszczą się w obecnych opcjach/UI. Rozpoczęto następnego Wojownika w kolejności podręcznika. Nie oznacza to zakończenia ścieżki.

## Wdrożone

- Moduł `assets/kowal-wojenny.js` / `WarcraftWarSmith`, klasyczny defer po module Pogromcy/Żywiołów/Awanturnika, przed aplikacją.
- Jednorazowe Narzędzia Kowala w plecaku; opcjonalny walidowany znacznik `pathBonuses['Wojownik|Kowal Wojenny'].smithTools`. Istniejących narzędzi o tej nazwie nie dublujemy. Nie zgadujemy masy — opis nowego przedmiotu wskazuje, że trzeba ją uzgodnić/uzupełnić.
- Pas na narzędzia: +5 maksymalnego Obciążenia przez wspólną warstwę statystyk ścieżek. Pozostałe podstawowe premie +3 STR, +1 Przygotowania, +2% PD oraz INT/granty Zaklętego arsenału/Olejów już istniały; zachowano je i objęto testem.
- Od poziomu 8 osobna pula `smith-preparation`, „Przygotowanie Kowala”: `floor(STR/15 + STA/20)`, od poziomu 17 dwukrotność tej puli. Nie zwiększa zwykłego Przygotowania. Maksimum przez istniejący ołówek, bez widocznego pola edycji; zwiększenie maksimum uzupełnia tylko wcześniej pełną pulę. Przejście poza ścieżkę zachowuje punkty i wyłącza kontrolkę. Na tym etapie wydatki i odnowienie ręczne, bez nieuzgodnionej kolejności płatności.
- Mistrzowskie hartowanie odblokowuje III krąg Alchemii **tylko** przy rzeczywiście wybranych Olejach na bronie. Nie usuwa historycznych wyborów/zakupów przy utracie dostępu.
- Suplement Kowala dostępny w opisie istniejącej zdolności „Kowal”, bez osobnej zakładki.

## Niezaimplementowane w tym etapie

Ostrzenie z terminem 24 h, kumulowane trwałe ulepszenia konkretnych przedmiotów, dodatkowe reakcje i aktywacje run/tarczy, rozliczanie pracy oraz postęp zadań suplementu. Istniejące Wzmocnienia Kuźni dotyczą darów Kleryka, nie tych samych efektów Kowala Wojennego; nie zamieniono jednych w drugie i nie nadano Kowalowi dostępu do Darów Kleryka.

### Pytania po etapie 1 — odpowiedzi otrzymane

Użytkownik zaakceptował punkty 1–2 poniżej. W punkcie 3 wybrał wspólną kategorię maczug i młotów, bez nowego oznaczenia broni. Wdrożenie opisuje etap 2 niżej.

1. Rozszerzyć istniejące kontrolki Wzmocnień przy przedmiotach o Ostrzenie/Kucie/Kunsztowne ulepszenia oraz ich czas/ładunki, zamiast nowego panelu lub zakładki?
2. Przy koszcie efektu ścieżki automatycznie wydawać najpierw Przygotowanie Kowala, a brakującą resztę ze zwykłego Przygotowania, czy wymagać wyboru źródła płatności?
3. Młot Kowala wymaga młota, podczas gdy katalog łączy młoty i maczugi. Czy bonus obejmuje wspólną kategorię, czy potrzebne jest jawne oznaczenie przedmiotu jako młota? Bez odpowiedzi nie naliczamy premii każdej maczudze i nie rozpoznajemy typu po dowolnej nazwie.

## Weryfikacja

`war-smith`: **21 sprawdzeń rdzenia** oraz zasób w UI, ukryte pole maksimum, reload i mobile. Końcowy wspólny przebieg **7/7 PASS**:

```powershell
node narzedzia-pages/regresja.cjs war-smith warrior-further forge-equipment mug-switch empty-hand-equip startup struktura
```

Nie zmieniano HANDOFF.md, PDF, klucza localStorage ani prawdziwego profilu. Nie budowano/publikowano Cloudflare. Nie deklarujemy pełnego ukończenia Kowala ani całej kolekcji testów.

## Etap 2 — praca przy konkretnych przedmiotach

Nowy moduł `assets/kowal-wojenny-praca.js` / `WarcraftSmithWork`, po rdzeniu Kowala, przed `app.js`. Bez nowej zakładki. Kontrolki pracy/aktywacji znajdują się w istniejących Wzmocnieniach przy wyposażonych przedmiotach i w kartach przedmiotów w plecaku. Po pracy karta zostaje otwarta, a wynik jest pokazany przy kontrolkach.

### Rozliczanie

- Najpierw Przygotowanie Kowala, brakująca część ze zwykłego Przygotowania. Pozostałe wydatki ogólnego Przygotowania nie korzystają automatycznie z tej puli.
- Brak zasobu/narzędzi, nieprawidłowy cel, brak wyniku testu lub anulowanie formularza nie pobiera kosztu i nie zmienia przedmiotu. Potwierdzona nieudana praca zużywa koszt próby, ale nie daje ulepszenia.
- Użytkownik potwierdza **już rozliczony** czas pracy, analogicznie do dotychczasowych Wzmocnień Kleryka; zegar nie jest automatycznie przesuwany. Ostrzenie liczy następne 24 h od chwili potwierdzenia zakończonej pracy.
- Test Kowalstwa korzysta z Majsterkowania z STR zamiast INT, zachowując rangi i inne modyfikatory. Wyświetlana szansa uwzględnia również niecałkowite ręczne bonusy i poprawne zaokrąglenie.
- Mistrz metalurgii skraca czas o 1/3; Kucie w kuźni ma bazę 60 min, poza nią 120 min. Z Mistrzem odpowiednio 40/80 min. Ostrzenie 15→10 min; Kunsztowne ulepszenie 240→160 min.

### Wzmocnienia i premie

- **Młot Kowala:** mace1/mace2 (wspólna kategoria młotów i maczug) oraz młot duszy. +5 właściwego ataku podstawowego tą bronią, +3 Parady raz, nie za każdą dłoń. Inne bronie nie otrzymują +5.
- **Ostrzenie:** +5 szansy, +1 obrażeń, bez kumulacji. Termin w zegarze gry: 14400 tur; koniec walki i sam reset dnia nie odnawiają ani nie usuwają pozostałych 24 h. Jedna praca obejmuje 5 różnych zapisów broni miotanej, z Mistrzowskim profilowaniem 10; walidacja całego wyboru poprzedza płatność.
- **Kucie na miarę:** trwałe 0,25 Pancerza, od 23 poziomu 0,5; od 15 +1 STA. Mistrz metalurgii dodaje +1 STR płytowym / +1 AGY lekkim elementom. Są to parametry wykonanej pracy, a nie automatyczna modernizacja dawnych przedmiotów po awansie. Ponowne Kucie zastępuje ten pakiet zamiast go sumować.
- **Kunsztowna Broń:** kolejne udane prace sumują +2%/+3% krytyka dla broni jedno-/dwuręcznej. Premia działa przy korzystaniu z ulepszonej broni również na karcie odbiorcy, bez wymagania ścieżki Kowala. Drugą aktywację może wykonywać Kowal: 0,5 tury, 10 min odnowienia konkretnego przedmiotu, następny atak obniża Pancerz celu o 2 (skutek na cudzej karcie ręczny).
- **Kunsztowna Tarcza:** trwałe +3 Bloku, bez niepodanej w opisie kumulacji. Nie odblokowuje Bloku postaci bez wymaganej zdolności. Dodatkowy efekt ma w kontrolkach jawne zgłoszenie wykorzystania i 10-minutowe odnowienie; przepołowienie obrażeń pozostaje na tym etapie ręczne — patrz pytania niżej.
- **Runiczne wzmocnienia:** opcjonalna runa podczas Ostrzenia, darmowa aktywacja przy broni. Odbiorca nie musi być Kowalem. Następny zgłoszony atak tą fizyczną bronią pokazuje +1d10 Ognia i zużywa runę przy deklaracji; nie losujemy kości. Wygaśnięcie Ostrzenia wyłącza runę.
- **Runy antymagiczne:** opcjonalnie przy Kuciu, wymagane wybrane Runiczne wzmocnienia. Trzy noszone elementy pozwalają użytkownikowi pancerza (także nie-Kowalowi) aktywować +2 OM do końca następnej tury przez istniejące kontrolki przy pancerzu. Wybrany negatywny efekt usuwa gracz; brak automatycznego rozpoznawania cudzych efektów. Nie dopisano niepodanego kosztu, odnowienia ani zużycia run.
- **Kolczasta Tarcza:** aktywna reakcja wymagająca tarczy, z pytaniem o udany Blok. Normalne użycie pobiera wspólną reakcję; po Bloku jest darmowe i nie wymaga wolnego limitu. Dostępne reakcje pozwalają ponawiać tę zdolność bez sztucznego limitu 1/turę. Od 13 poziomu opis efektywnych obrażeń jest prawdziwy. Obrażenia celu ręczne.
- **Ząbkowane Ostrze / Dociążona zbroja:** właściwe przypomnienia przy profilach odpowiednich broni / zgłoszeniu Szarży, bez zgadywania trafienia, krytyka czy stanu celu.
- **Mistrzowskie profilowanie:** poprawione opisy konkretnych typów broni, z zachowaniem niezmienianych efektów podstawowych. Ruch kostura +1, zasięg konkretnej broni miotanej +2 i połowa szansy złamania; efekty progów trafienia/Parady, krwawienie i Ogłuszenie rozliczane przy stole. Nie dodano liczników przeciwników.

### Zapis i kontekst wyposażenia

Opcjonalne walidowane `smithWork` na rekordach broni/pancerza. Wspólne walidatory zachowują je przy imporcie, przekładaniu z plecaka i zdejmowaniu. Edytor bagażu zachowuje ulepszenia podczas zwykłej edycji nazwy/opisu/parametrów. Nie nadpisujemy ręcznych bonusów przedmiotu — automatyka jest odrębną warstwą.

Premie i zużycie dotyczą rzeczywiście aktywnego wyposażenia. Forma niekorzystająca z wyposażenia nie dostaje premii broni, nie aktywuje jej i nie zużywa runy atakiem formy. Zablokowana druga dłoń nie daje premii.

### Pozostałe decyzje przed dalszą automatyką

1. **Kunsztowna Tarcza:** formularz obrażeń nie rozpoznaje nieudanego Bloku ani typu strzał/pocisk. Propozycja: dodać w nim jawne pole potwierdzające te warunki, rozliczające połowę obrażeń i odnowienie zamiast obecnego ręcznego przepoławiania. Nie dodano takiego pola bez zgody.
2. **Mistrzowskie hartowanie:** dostęp do III kręgu Alchemii działa; nakładanie trucizny czeka na rozstrzygnięcie. Czy 24 h zastępuje wyłącznie bazową minutę, zachowując limit 6 trafień z „Trucizn na Bronie”, czy trucizna ma działać pełne 24 h bez tego limitu? Nie zgadujemy tej zmiany.
3. **Zadania Suplementu Kowala:** str. 533 wymienia „Najlepiej Dokuta Stal”, której nie ma na stronach 64–65. Czy traktować tę nazwę jako Kucie na miarę przy zliczaniu wydanego Przygotowania? Postęp i nagrody pozostawiono ręczne, bez zakładania historycznych wydatków ani samoczynnego dopisywania nagród.

Proste Rzemiosło / artefakty i relikty suplementu pozostają do rozliczenia przez istniejący własny przedmiot i ustalenia MG; nie wdrożono pełnego warsztatu produkcyjnego, rozliczania cudzych kart ani całej ścieżki jako kompletnego silnika.

### Weryfikacja etapu 2

`war-smith-work`: **60 sprawdzeń rdzenia**, rzeczywiste kontrolki pracy, anulowanie, podanie wyniku testu, zapis/reload, zachowanie ulepszenia w edytorze bagażu i rozwinięte kontrolki mobile 390 px. Obejmuje także płatność mieszaną, paczki 5/10 sztuk, formy bez wyposażenia, odbiorców ulepszeń, Blok i reakcje.

Końcowy przebieg **26/26 PASS** w jednym uruchomieniu:

```powershell
node narzedzia-pages/regresja.cjs war-smith-work war-smith warrior-further knight gladiator berserker warrior-books warrior-talents warrior-triumph warrior-inputs warrior-inputs-ui warrior-defense-ui forge-equipment mug-switch empty-hand-equip warrior-paths-review equipment-review ability-state-review pools-review daily-review companions-review all-paths time-passage action-types startup struktura
```

Zachowane ostrzeżenie `all-paths` o grancie Druida „Nieczysty dotyk / Dotyk Natury”. To wybrany zestaw, nie pełna kolekcja. Po przebiegu zmieniono tylko ten audyt. HANDOFF/PDF, klucz localStorage i prawdziwy profil niezmienione; bez builda/publikacji.

## Etap 3 — odpowiedzi użytkownika i rozdzielenie ścieżek

Użytkownik odpowiedział **tak** na trzy pytania etapu 2: checkbox Tarczy; zachowanie **6 trafień** trucizny mimo wydłużenia czasu do 24 h; „Najlepiej Dokuta Stal” = **Kucie na miarę**. Dodatkowo nakazał rozdzielić dostęp Kowala Wojennego i Kleryka Kuźni do Wzmocnień. Te pytania są zamknięte, nie zadawać ponownie.

- **Kunsztowna Tarcza:** `#damageSmithShield` w istniejącym formularzu obrażeń potwierdza nieudany Blok strzału/pocisku. Po standardowej Osłonie i redukcjach dzieli pozostałe straty każdego typu przez 2, w dół. Nie zmienia zużycia Osłony. Jeśli aktywne jest Ignorowanie Bólu, działa na jego już rozliczonym wyniku. Podgląd/anulowanie nie zużywają odnowienia; dopiero zaakceptowana instancja ustawia `smithWork.shieldReady` na +100 tur. Brak aktywnej ulepszonej tarczy, zdolności Bloku, właściwej ścieżki, przytomności albo odnowienia blokuje użycie. Dawny ręczny przycisk użycia Tarczy usunięto z menu, aby nie było dwóch ścieżek zużycia.
- **Trucizny Hartowania:** cztery opcje z Trucizn na Bronie wybierane przy Ostrzeniu, tylko z Olejami i Mistrzowskim hartowaniem. +1 PP na każdą pokrywaną broń, bez dodatkowego czasu; końcowy koszt całej paczki jest potwierdzany przed płatnością. Osobna walidowana trójka `poison`, `poisonUntil`, `poisonHits` w `smithWork`. Termin +14400 tur, do 6 rzutów na obrażenia; chybienie/zniweczenie reakcją zachowuje ładunek, brak przebicia Pancerza nie chroni ładunku, jeśli rzut na obrażenia wykonano. Potwierdzenie przez istniejące zgłoszenie ataku. Niestabilna Magia daje +1 obrażeń i opis magicznego ataku; cudze skutki pozostałych trucizn są przypomnieniami i wymagają utraty Życia celu. Nie tworzymy rejestru wrogów.
- **Zadania suplementu:** opcjonalne walidowane `pathBonuses['Wojownik|Kowal Wojenny'].smithSpent`; podstawowy koszt Ostrzenia i Kucia dopisywany po rzeczywistej płatności, także za nieudaną próbę Kucia. Dodatkowy koszt alchemicznej trucizny nie podnosi licznika pracy Kowalstwa. Inne prace i wcześniejszą historię można uzupełnić w istniejących Bonusach ścieżki. Progi 10/25/60/150 odblokowują kumulowane nagrody; razem +8 STR, +6 STA i +4% PD. Cechy są wyliczane od źródła — bez trwałego dopisywania do ręcznych pól, bez powielania przy reloadzie i z możliwością korekty historii.
- **Rozdzielenie Wzmocnień:** Kowal Wojenny nie dostaje selektorów/dodawania Darów Kleryka przy dłoniach ani pancerzach; `WarcraftForge.applyAlly` nie pozwala ominąć tej blokady. Kleryk Kuźni nie dostaje menu prac ani aktywacji Kowala i nie wykona ich przez `WarcraftSmithWork.craft/activate`. Nagłówki rozróżniają „Wzmocnienia Kowala Wojennego” i „Wzmocnienia Kuźni”. Nie kasujemy istniejących przypisań z zapisów; zachowane wcześniej otrzymane premie są osobną sprawą od dostępu do tworzenia/aktywacji.

### Weryfikacja końcowa po etapie 3

`war-smith-decisions`: **25 sprawdzeń rdzenia** i rzeczywisty formularz obrażeń (podgląd, anulowanie, zatwierdzenie, odnowienie), rozdzielenie menu i mobile. `war-smith-work`: **60** sprawdzeń rdzenia + rzeczywiste UI/edytor bagażu; `war-smith`: **21** + UI zasobu.

Ostatni kompletny wspólny przebieg **27/27 PASS**:

```powershell
node narzedzia-pages/regresja.cjs war-smith-decisions war-smith-work war-smith warrior-further knight gladiator berserker warrior-books warrior-talents warrior-triumph warrior-inputs warrior-inputs-ui warrior-defense-ui forge-equipment mug-switch empty-hand-equip warrior-paths-review equipment-review ability-state-review pools-review daily-review companions-review all-paths time-passage action-types startup struktura
```

Osobny przebieg **3/3 PASS**: `summary-edits startup struktura`. Wcześniejsza łączona próba z `summary-edits` przekroczyła limit całego wywołania po 25 zaliczonych zestawach; nie jest deklarowana jako 28/28 PASS. Pozostaje ostrzeżenie `all-paths` o grancie Druida. Nie uruchamiano całej kolekcji projektu.

Po testach aktualizowane są wyłącznie audyty i HANDOFF, na wyraźne polecenie użytkownika. PDF, klucz localStorage i prawdziwy profil bez zmian; bez buildowania/publikowania. Nadal nie jest to pełny silnik produkcji artefaktów/reliktów i obcych kart — te granice nie są otwartymi pytaniami 1–3.
