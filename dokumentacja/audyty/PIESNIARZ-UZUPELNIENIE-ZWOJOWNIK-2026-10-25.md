# Kolejne ścieżki — Pieśniarz Bitewny i punkt wejścia Zwojownika

**Aktualizacja:** użytkownik zatwierdził mechaniczne zwoje. Wdrożenie opisuje `ZWOJOWNIK-ZWOJE-2026-10-25.md`; poniższe pytanie o zgodę jest historyczne, nie pytać o nią ponownie.

## Wykonane uzupełnienie Pieśniarza, str. 68

Przeczytano wcześniejsze `PIESNIARZ-BITEWNY-PERKI-2026-10-20.md` i aktualny moduł `WarcraftBattleBard` w `assets/wojownik.js`. Nie zastępowano działającej implementacji nowym silnikiem.

- W panelu Pieśniarza dodano dropdown efektu Wojennej Pieśni, z podglądem wartości. Opcje poziomu 17 są dostępne wyłącznie po wyborze odpowiedniego perku. Można zachować dotychczasowe pełne przypomnienie zamiast konkretnego wyboru.
- Wybór przechowywany przez istniejący walidowany licznik `combat:bard-song`, przechodzi przez zapis/reload i znika na końcu walki.
- Przy rzucaniu udanego okrzyku Chórzysta pyta o opcjonalne objęcie 2 dodatkowych istot za **2 Gniewu**. Dopłata trafia do tego samego planu kosztów co zwykły koszt okrzyku; brak zasobu jest blokowany/obsługiwany jako jawny wyjątek MG zgodnie ze wspólnym silnikiem.
- Odrzucenie dopłaty nie blokuje samego okrzyku ani nie pobiera Gniewu.
- Komunikat wyniku podaje wybrany efekt, wartość i jedną albo trzy istoty oraz zakaz wybierania siebie. Nie przywraca zasobów własnej postaci zamiast zasobów sojuszników.
- Zachowano dotychczasowe mechaniki Instrumentalisty, Mocnego Akordu, zasięgu Chórzysty, Bloku, premii Cech i Triumfu, czasy i odnowienia.

**Nie cofano wcześniejszych decyzji:** Triumfalny zryw/upadek wroga, Wirtuoz i Blok jako zewnętrzne wyzwalacze Pieśni nadal są zgłaszane i rozliczane ręcznie. Nie przywrócono globalnych przycisków upadku istoty. Rytuał Inspiracji, zewnętrzne bonusy/cele oraz instrument jako własnoręcznie skonfigurowana broń pozostają zgodne z opisem wcześniejszego audytu; nie deklarować automatyki rejestru sojuszników lub ich 24-godzinnych bonusów.

## Zwojownik — nowa mechanika wymagająca uzgodnienia

Sprawdzono str. **69 i 429–430** w `BOOK.pages`, dostęp ksiąg, pule i obecne przedmioty z Inskrypcji. Następna ścieżka po Pieśniarzu: Zwojownik. Nie dodano jej częściowej automatyki przed uzgodnieniem zasad nowego interfejsu.

Obecne zwoje w `assets/dane-wytworow.js` są opisowymi przedmiotami zużywalnymi. Zapisane zaklęcie, twórca i pozostałe użycia są obecnie dopisywane w wolnym opisie — **nie ma mechanicznego powiązania konkretnego zwoju ze zdolnością i przepływu rzucania tej zdolności ze zwoju**.

Zwojownik wymaga wspólnej warstwy:

- zapisanej zdolności na konkretnym przedmiocie i liczby/zużycia zwojów;
- odróżnienia poznania zdolności wyłącznie do spisywania od prawa do jej zwykłego rzucania; niezależny dostęp z rasy lub innego źródła nie może zostać odebrany;
- oddzielnej Energii obok Gniewu i wyboru płatności przy rzucaniu ze zwoju;
- zasad pół kosztu/czasu/akcji Inne z Inskrypcji i ich modyfikacji przez ścieżkę;
- dziennego budżetu Pyłu, wytwarzania, czasowych bonusów oraz Heroicznego Zwoju.

Zgodnie z wcześniejszą prośbą użytkownika, aby wracać z pytaniami przy mechanikach niemieszczących się w obecnym kodzie/UI, **przed tym etapem zapytać o dodanie mechanicznych zwojów w istniejącym plecaku**, z wyborem zapisanej zdolności, automatycznym zużywaniem i wyborem Gniew/Energia. Rekomendowana jest ta opcja, zamiast pozornej automatyki na podstawie swobodnego tekstu przedmiotu.

Technologiczna Piechota (str. 70) została odczytana w ramach ustalenia kolejności. Nie rozpoczęto implementacji Mech-pancerza i nie należy oznaczać tej ścieżki jako zakończonej.

## Testy

- Nowy `bard-finish`: 14 sprawdzeń funkcji, rzeczywiste użycie dropdownu/okrzyku z dopłatą i bez, zapis/reload i mobile.
- `bard-chorister` dostosowano do istniejącego leniwego ładowania: otwarcie opisu widocznym przyciskiem, czekanie na załadowanie zakładki i akceptowanie prezentacji liczby 4 bez redundantnego unary plusa. Zachowano ścisłe sprawdzanie różnicy zasięgu **dokładnie 4** w części mechanicznej.
- Końcowy zestaw **11/11 PASS**: `bard-finish battle-bard bard-chorister bard-rhythm warrior-books warrior-paths-review ability-state-review fallen-soldier-finish action-types startup struktura`.
- Nie zmieniano historycznych hashy review. Nie instalowano zależności, nie zmieniano HANDOFF.md ani oryginalnego PDF. Bez publikacji/builda Cloudflare.
