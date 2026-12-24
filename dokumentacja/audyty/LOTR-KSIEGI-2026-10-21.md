# Łotr — pierwszy przebieg automatyki ksiąg

**Do następnej sesji:** na wyraźne życzenie użytkownika najpierw zadać pytania z sekcji poniżej (1–9), nie zgadywać odpowiedzi. Odnośnik i kolejność zapisane w HANDOFF.md. Zakres częściowy i prace możliwe bez inputu nadal jawnie wymienione.

Przejrzano opisy wszystkich wpisów trzech ksiąg `rogue-assassination`, `rogue-shadows`, `rogue-combat` w danych podręcznika 10.1.0 i istniejące mechanizmy kosztów, wymagań, odnowień, reakcji i upływu czasu. To **częściowa implementacja**, nie deklaracja pełnej automatyki klasy, talentów ani ścieżek. HANDOFF i PDF bez zmian. Kod zapisany w `assets/lotr.js`, jawnie ładowany w index.html; test `narzedzia-pages/rogue-books.test.cjs`.

## Zaimplementowane bez dodatkowego inputu

- Szczęście Zabójcy: +1 maksimum Przeznaczenia, bez odnawiania punktów.
- Mroczne Serce: +5 szansy Ukrycia; regeneracja wymagająca faktycznego ukrycia jeszcze nie.
- Szybki i Ciemny: stałe +3 Szybkości; warunkowe ruchy w ukryciu jeszcze nie.
- Plan Zapasowy: po sukcesie przywraca 2 Kondycji do maksimum; porażka nie odnawia.
- Postawa defensywna: na bieżącą turę +5 do Uniku, Parady i Wytrzymałości i dodatkowa reakcja. Ponowienie nie kumuluje premii. Pozostałe zastosowania umiejętności reakcji wymagają osobnego przeglądu.
- Taniec Cieni: +15% Bloku przez 3 tury; tekst warunkowych obrażeń i trudności uniknięcia pozostaje źródłowy.
- Napływ Adrenaliny: warunek poniżej 50% Życia sprawdzany przed pobraniem kosztu; +2 Energii na początku każdej z trzech następnych tur, obok zwykłej regeneracji. Bez odnowienia ponad maksimum.
- Istniejący silnik nadal obsługuje rozpoznane zwykłe koszty, czas, wymagania, wzory, deklarowane limity i odnowienia. Nie oznacza to obsługi wszystkich kosztów alternatywnych i wszystkich wyzwalaczy.
- Premie pochodne nie modyfikują bazowych Cech ani ręcznych korekt; timery używają walidowanego istniejącego zapisu castingTurns.

## Zebrane propozycje i pytania do użytkownika

1. **Ukrycie:** czy dodać jawny przełącznik ukrycia (zwykłe / magiczne), wyjście z ukrycia i timer? Pozwoli na Mroczne Serce (+1 Energii na początku tury), ruchy Szybkiego i Ciemnego, Cios w plecy (pierwszy atak do dwóch tur), Zniknięcie, Matactwo i blokadę Substancji Usypiającej / Garoty / Ciosu poniżej pasa / Kradzieży Cienia poza ukryciem. Sam sukces zdolności nie rozstrzyga, czy postać pozostaje niezauważona.
2. **Zgłaszanie trafień:** czy rozszerzyć istniejące zgłoszenie o atak/strzał, rękę, wykonanie rzutu na obrażenia, krytyk i darmowy atak? Potrzebne dla Skrytobójcy (3 ładunki, wygaśnięcie 30 s), Szybkiego Ataku, Ciosu i Strzału, Śmiałego ataku, Wykrwawienia i wielocelowych Śmierci z wysoka / Tańca Miecza. Dodatkowy atak nie może naliczać sam siebie. Walka oburącz i Śmiała Inicjacja wymagają jawnego zgłoszenia wykorzystania, nie automatycznego rzucania ataków.
3. **Zabójcza Kombinacja:** czy osobna pula 0–4 z kontrolką „zadano obrażenia w turze” i opcją wydania 2 na −4 Energii następnej zdolności? Sama udana zdolność nie oznacza obrażeń. Wymaga tego także Dobijający Strzał, Rozjątrzenie, Cieniste Rozprucie, Kradzież Cienia, Śmierć z wysoka i Zabójczy Wir. Nie pobierać ładunków z nieistniejącej automatycznej puli.
4. **Kombinacja:** czy liczyć każdą próbę opłaconej zdolności (także porażki) czy tylko sukcesy? Przy trzeciej użytej zdolności z kosztem Energii rabat −3; seria ma limit minuty. Kiedy rabat redukuje koszt do zera, czy taka zdolność nadal liczy się do nowej serii? Potrzebna decyzja o kolejności z innymi rabatami.
5. **Trucizny na Bronie:** proponowany osobny wybór wytwarzania (1 Przygotowania / 15 min) i nakładania (0,5 tury, dawka z plecaka), wybór trucizny i ręki lub sześciu pocisków. Potwierdź ewidencję dawek i masy 0,1, licznik sześciu rzutów na obrażenia / utraconego pocisku i minutowy timer. Wachlarz Zatrutych Ostrzy wymaga wyboru efektu; Rozjątrzenie pozostawia efekty na konkretnym celu. Nie wybieramy ani nie tworzymy fiolki za użytkownika.
6. **Cel i wyniki:** Vendetta wymaga oznaczenia właściwego celu i zgłoszeń trafień (rabat Wypatroszenia / Patroszącego Strzału). Wachlarz Ostrzy wymaga liczby faktycznie zranionych wrogów (zwrot realnie opłaconej Energii przy ≥2). Dobijający Strzał wymaga potwierdzenia zabicia/nieprzytomności i wyniku d4. Cieniste Rozprucie wymaga tego samego oraz d8 dla własnej Osłony albo obrażeń. Czy wdrożyć te konkretne formularze bez pełnego rejestru przeciwników?
7. **Kości:** Rzut kości wymaga wpisania wyniku d4 na początku tury; nie losować za gracza. Kolekcjoner Kości: proponowane pięć ręcznie opisanych kości z wybraną Cechą i wartością, sprawdzeniem Mistycyzmu (2). Czy bonus odnosi się wyłącznie do Cech WS–CHA, czy także innych statystyk?
8. **Śmiały atak:** wybrać Energii lub Kondycji przy aktywacji? Efekt do początku kolejnej tury: +5 trafienia ataków/strzałów, +1 obrażeń, +10 Odwagi, −10 Uniku/Parady. Wybór kosztu nie powinien arbitralnie wydawać jednego zasobu.
9. **Reakcje:** Większa Parada, Kontratak i Ekspercki Kontratak potrzebują zgłoszenia rzeczywistego sukcesu Parady i wyboru broni. Zgodnie z wcześniejszym HANDOFF nie dodano samowolnie nowych wyzwalaczy Parady. Czy teraz je dodać dla Łotra? Szpon Ciemności / Krytyczne podejście / Ekspercki Kontratak wymagają odpowiednich przypomnień, nie automatycznego losowania krytyka.

## Pozostałe rozpoznane prace bez rozstrzygniętych nowych formularzy

- Pewne, lecz jeszcze niezakodowane w tym przebiegu: warunkowe wyposażeniem Kafar i Szpon Ciemności, warianty obrażeń Szybkiego Ataku, Łamacz Mieczy, Mistrz zwarcia, Między oczy i Pchnięcie zależne od broni, Sprint i koszt kolejnego Biegu, Przygotowanie (pierwsza zadająca obrażenia zdolność), Nieczyste zagrywki (wspólny licznik typów akcji z wyjątkiem Magicznego Ostrza), Oczy Ciemności (odwołanie i blokada regeneracji).
- Złowieszczy Cios / Ostrze Nocy: wzajemnie wykluczające się wzmocnienia następnego ataku, rozliczenie właściwej ręki; w Tańcu Cieni dodatkowe obrażenia Ostrza. Znalezienie Słabości: przypomnienie penetracji po Garocie/Ciosie poniżej pasa, bez zmieniania pancerza innej karty.
- Profesjonalny złodziej i Cienista dłoń: zasadniczo rozpatrywane przy stole; dłoń wymaga jawnej aktywacji godzinnego ograniczenia mimo etykiety pasywnej. Strzał w tył głowy, Śmiała Inicjacja, krytyczne mnożniki, działania na celach, tłumienie leczenia i efekty kontroli pozostają opisane, nie automatycznie stosowane innym postaciom.
- Przejście przez Cienie, Substancja Usypiająca, Garota, Cios poniżej pasa, Znak Żniwiarza i pozostałe ofensywne zdolności mają źródłowe parametry; nie utożsamiono sukcesu z zadaniem obrażeń ani nie przesuwano figur na mapie.

## Testy

`rogue-books`: **14/14 sprawdzeń PASS** (pochodne, koszt sukces/porażka, warunek Życia, trzy regeneracje i wygaśnięcie, reakcja, zapis, wygaśnięcie Postawy). Pozostałe uruchomione regresje: paladin-events, time-passage, time-upkeep, all-specializations, struktura — PASS. Nie deklarujemy całej kolekcji ani pełnej implementacji Łotra. Bez builda/publikacji. Użytkownik zlecił wyłączenie komputera po zapisaniu wyników.
