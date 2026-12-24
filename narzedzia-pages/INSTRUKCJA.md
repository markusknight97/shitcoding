# Regularne wydania Cloudflare — Pages / Workers Static Assets

## Obecna strona

Aktualizuj **ten sam projekt `warcraft-karta`**, przez **New deployment**, zachowując adres `https://warcraft-karta.markusknight97.workers.dev/`. Nie trzeba przenosić aplikacji do Pages ani zakładać nowego projektu. Nazwa lokalnego przycisku „ZBUDUJ CLOUDFLARE PAGES” jest historyczna; jego ZIP działa również w obecnym hostingu statycznym Workers.

Najnowsza paczka: **Cloudflare-Pages\v3.0\WARCRAFT-PAGES.zip** — pełne początkowe zasoby, przyrost bieżących wartości przy awansie i własne liczniki zasobów. Poprzednie paczki **v1.0** i **v2.0** są zachowane do ewentualnego powrotu. Nie ma już folderów Gotowe / Poprawione ani starej wadliwej paczki.

Numery folderów `v1.0`, `v2.0` itd. to wersje aplikacji / paczek. **v10.1.0** w logo nadal oznacza wydanie podręcznika.

## Testowanie lokalne — przed publikacją

Kliknij w folderze aplikacji **TESTUJ LOKALNIE.cmd** i wybierz:

| Opcja | Co testuje | Stały lokalny adres |
|---|---|---|
| **1** | Bieżące pliki źródłowe, bez budowania paczki | `http://127.0.0.1:8788/` |
| **2** | Najnowszy gotowy ZIP z folderów `vX.Y`, bez rozpakowywania | `http://127.0.0.1:8789/` |

Przeglądarka otwiera się automatycznie; tytuł karty zaczyna się od **TEST LOKALNY**. Zostaw okno programu otwarte. Po edycji kodu zapisz pliki i odśwież podgląd źródeł przez Ctrl+F5 — nie trzeba budować paczki ani robić deploymentu. Ten tryb wyłącza cache, aby pokazywać aktualne pliki. Do sprawdzenia wersji przeznaczonej na Cloudflare najpierw zbuduj ZIP i wybierz opcję 2. Podgląd ZIP automatycznie zauważa nową gotową paczkę po jej zbudowaniu; otwarta aplikacja pokaże standardowy przycisk odświeżenia.

Każdy adres ma **osobny zapis w przeglądarce**. Postacie lokalne nie pojawią się automatycznie na Cloudflare ani odwrotnie. Do testów prawdziwej karty użyj Eksportu ze strony publicznej i Importu do podglądu — pracujesz na kopii. Nie czyść danych strony. Samo zamknięcie podglądu nie kasuje jego kart; będą dostępne po ponownym otwarciu tego samego adresu w tej samej przeglądarce. Zmiana `127.0.0.1` na `localhost`, portu lub przeglądarki oznacza inny magazyn kart.

Podgląd słucha wyłącznie na **127.0.0.1**, nie jest dostępny innym graczom ani z internetu, nie tworzy tunelu, nie zmienia zapory i nie rejestruje autostartu. Nie zastępuje ani nie przywraca dawnego wdrożenia na drugim komputerze. Nie potrzebuje konta Cloudflare, internetu ani dodatkowych paczek npm — tylko obecnego Node.js 22+. Zakończ przez Ctrl+C albo zamknięcie okna. Jeśli port jest zajęty, zamknij poprzedni podgląd; program nie zatrzymuje sam obcych procesów.

Przy opcji 1 dostępny jest także wskazany w manifeście lokalny PDF obok projektu (jeśli nadal tam leży); w opcji 2 jest wyłącznie czytnik wbudowany, jak w paczce Cloudflare. Narzędzia i prywatne metadane nie są udostępniane jako pliki podglądu.

Zaawansowane polecenia (opcjonalnie):

```powershell
node .\narzedzia-pages\preview.cjs --source --no-open
node .\narzedzia-pages\preview.cjs --package --no-open
node .\narzedzia-pages\preview.cjs --package ".\Cloudflare-Pages\v1.0\WARCRAFT-PAGES.zip" --port 8790
```

Nie musisz przebudowywać ani ponownie publikować aplikacji w Cloudflare, żeby zacząć używać lokalnego podglądu.

## Pierwsza publikacja

1. W folderze aplikacji kliknij **ZBUDUJ CLOUDFLARE PAGES.cmd**. Node.js jest potrzebny tylko tutaj, do przygotowania paczki, nie graczom ani Cloudflare. Gotowe paczki są w podfolderze `Cloudflare-Pages`.
2. W najnowszym podfolderze `vX.0` znajdź **WARCRAFT-PAGES.zip**. Wysyłasz tylko ten ZIP. Rozpakowany folder `strona` jest usuwany automatycznie po poprawnym sprawdzeniu ZIP-a, aby nie zajmować miejsca. Nie wysyłaj całego projektu ani pliku metadanych.
3. Zaloguj się na https://dash.cloudflare.com/ (lub załóż bezpłatne konto i potwierdź e-mail).
4. Otwórz **Workers & Pages → Create application → Pages / Get started → Drag and drop your files / Upload assets**. Nazwy zależą od układu panelu. Chodzi o projekt **Pages z Direct Upload**, nie Tunnel, nie Git i nie Worker z kodem serwera. Oficjalna instrukcja: https://developers.cloudflare.com/pages/get-started/direct-upload/#drag-and-drop
5. Nadaj projektowi unikalną nazwę, np. `moja-karta-warcraft`. Przeciągnij **WARCRAFT-PAGES.zip** do pola wysyłania plików. Zatwierdź **Deploy site / Save and Deploy**. Nie wybieraj płatnego planu; własna domena nie jest potrzebna.
6. Po powodzeniu otwórz **stały produkcyjny adres projektu**, np. `https://moja-karta-warcraft.pages.dev/`. Cloudflare może zmodyfikować nazwę, jeśli jest zajęta. Adres otrzymany w panelu jest rozstrzygający.
7. Graczom przekazuj ten adres. Nie używaj adresu preview ani adresu konkretnego wdrożenia z losowym prefiksem — to inne adresy i inne magazyny postaci.

**Nie trzeba Node.js na serwerze, komputera z RDP, tunelu cloudflared, domeny ani włączonego własnego komputera.** Ta paczka jest hostingiem statycznym. Dawne narzędzia i paczki serwera RDP zostały usunięte z projektu. Node.js na komputerze deweloperskim pozostaje potrzebny do budowania paczek Pages i narzędzi aktualizacji podręcznika.

## Przeniesienie kart

Na dotychczasowej stronie / lokalnym `index.html` każdy gracz robi Eksport. Następnie otwiera produkcyjny adres Pages i wykonuje Import. To jednorazowe przejście, ponieważ pamięć postaci zależy od domeny, protokołu i portu. Samo opublikowanie strony nie przenosi kart i nie daje administratorowi dostępu do zapisów graczy.

Sprawdź: utwórz testową postać na właściwym adresie, odśwież stronę i zamknij / otwórz przeglądarkę — postać powinna pozostać. Unikaj trybu prywatnego i nadal rób Eksport ważnych kart; czyszczenie danych strony może usunąć localStorage.

## Kolejne aktualizacje

1. Zmieniasz i testujesz aplikację na swoim komputerze.
2. Ponownie klikasz **ZBUDUJ CLOUDFLARE PAGES.cmd**. Narzędzie wybiera następny wolny numer: po `v3.0` powstanie `v4.0`, potem `v5.0`. Nigdy nie nadpisuje istniejącego folderu wersji.
3. Otwierasz **ten sam projekt `warcraft-karta`** w Cloudflare.
4. Wybierasz **New deployment**, przesyłasz **cały nowy WARCRAFT-PAGES.zip** z najwyższej wersji i publikujesz go jako wdrożenie produkcyjne. Nazwy przycisków zatwierdzenia zależą od widoku panelu.
5. Stały adres projektu pozostaje taki sam. Nie twórz nowego projektu dla każdej aktualizacji.

Otwarte karty sprawdzają dostępność nowego wydania co około minutę i po uaktywnieniu karty. Pojawi się przycisk odświeżenia — nic nie przeładuje się samo podczas edycji. Odświeżenie pobiera nowe wydanie, ale nie kasuje localStorage. Nowe zasady mogą przeliczyć statystyki i koszty, więc przed dużymi zmianami zalecany jest Eksport.

W razie wadliwego wydania użyj rollbacku w panelu Cloudflare lub wgraj zachowany starszy ZIP. Powrót do starszego kodu nie cofa migracji kart automatycznie — zachowuj eksporty sprzed dużych zmian zasad. Przed pierwszym przejściem na zoptymalizowane v2.0 zalecane jest odświeżenie przez Ctrl+F5; nie czyść danych strony.

## Co zawiera paczka

Pakowanie ZIP używa ścieżek WWW z `/`, także w Windows, i sprawdza bezpośrednio gotowe archiwum. Błędna pierwsza paczka została usunięta. Nie pakuj ręcznie przez Compress-Archive — używaj przygotowanego przycisku.

Jeśli istniejący adres kończy się na `.workers.dev`, jest to hosting statyczny Workers, a nie Pages. Ta paczka statyczna nadaje się również do ponownego przesłania tam. Aktualizuj ten sam projekt i zachowaj adres, aby nie zmieniać magazynu kart postaci.

- Stronę i wszystkie jej lokalne zasoby, w tym wbudowany czytnik podręcznika.
- **Bez oryginalnego PDF-a** i bez odnośników otwierających oryginał. Lokalna źródłowa aplikacja nadal może korzystać z własnego PDF-a.
- Bez narzędzi deweloperskich, pakietów serwera, konfiguracji, haseł, eksportów postaci i kopii zapisu.
- `version.json` z identyfikatorem opublikowanego wydania i plik `_headers` sterujący bezpieczeństwem oraz cache.
- Tylko dwa skrypty: rzadko zmieniane dane podręcznika oraz logikę aplikacji; style są połączone w jeden plik. Nieużywane ilustracje nie są kopiowane. Pierwsza kompaktowa paczka ma łącznie **9 plików** zamiast 66.
- Nazwy zasobów zawierają hash treści. Niezmieniony plik ma ten sam adres i nie jest kopiowany drugi raz do tego samego wydania. Przy aktualizacji dołączamy najwyżej brakujące zasoby jednego poprzedniego **kompaktowego** wydania, odczytując je z ZIP-a. Zwykła zmiana interfejsu nie dubluje całego podręcznika. Dawne niekompaktowe zestawy nie są dołączane.
- Sprawdzenie limitu 25 MiB na plik i maksymalnie 1000 plików dla wysyłania przez panel.

**Nie zmieniaj `_headers`, `version.json` ani nazw zasobów w gotowym ZIP-ie.** Nie dodawaj własnych reguł „Cache Everything” dla HTML i `version.json`. Nie instaluj service workera buforującego stronę bez dostosowania aktualizacji.

## Miejsce na dysku

Każdy folder wersji zawiera tylko **WARCRAFT-PAGES.zip** i **wydanie.json**. Metadane są małe i pomagają wyznaczyć następną wersję oraz uniknąć duplikacji zasobów. Nie są wysyłane na hosting. Rozpakowane pliki są jedynie etapem budowania i są usuwane dopiero po poprawnej walidacji ZIP-a.

Nie usuwamy automatycznie dawnych ZIP-ów: stanowią kopię do powrotu. Jeżeli po wielu aktualizacjach zabraknie miejsca, można ręcznie usuwać całe najstarsze foldery, zachowując najnowsze wydanie, co najmniej jedną sprawdzoną kopię i własne eksporty postaci. Nie zmieniaj numerów istniejących wersji. Rozpakowanie ZIP-a jest potrzebne tylko do szczególnych zastosowań deweloperskich, nie do New deployment.

Paczka nie wymaga Functions, Workers, bazy danych ani GitHuba. Konto Cloudflare jest potrzebne Tobie do publikacji; gracze wchodzą bez konta. Direct Upload nie ma późniejszego przełączenia tego samego projektu na integrację Git — aktualizacje przez panel nadal działają; można też później użyć Wrangler Direct Upload.

## Zanim opublikujesz

### Sprzątanie dawnego komputera-serwera

Najpierw sprawdź działanie docelowego adresu Pages i wyeksportuj postacie, jeżeli były tworzone w przeglądarce pod starym adresem. Nie kasuj danych przeglądarki ani oryginalnych eksportów.

Na dawnym komputerze-serwerze, tylko jeśli wykonywałeś te kroki instalacji:

1. Zatrzymaj okno uruchomione przez `START-SERWER.cmd` (Ctrl+C, potem zamknij okno).
2. W Harmonogramie zadań usuń zadanie **WarcraftRPG-Serwer**, jeżeli zostało utworzone. Nie usuwaj innych zadań.
3. Jeśli tunel cloudflared był używany wyłącznie dla tej aplikacji, zatrzymaj jego okno albo usługę. Usługę można odinstalować z PowerShella administratora poleceniem `cloudflared.exe service uninstall`, uruchamiając je z folderu zawierającego ten program. Nie rób tego, jeśli obsługuje inne strony. Zbędny nazwany tunel / trasę tej aplikacji możesz też usunąć w panelu Cloudflare Tunnel — nie usuwaj projektu Pages.
4. Usuń folder instalacji Warcraft, np. **C:\WarcraftSerwer**, oraz stare ZIP-y **SERWER-START.zip** i **WYDANIE-….zip**. Jeżeli dodałeś tam własne pliki, najpierw je zachowaj.
5. Usuń wyłącznie regułę zapory dotyczącą tej aplikacji / portu 8080, jeżeli ją utworzyłeś. Pulpit zdalny i jego reguły pozostaw bez zmian.
6. Node.js i cloudflared można odinstalować z tego komputera, jeśli żaden inny program ani strona z nich nie korzystają. **Nie odinstalowuj Node.js z komputera, na którym kodujesz i budujesz paczki Pages.**

Te czynności nie są wykonywane zdalnie przez narzędzia projektu. Samo korzystanie z Pages nie usuwa usług na Twoim drugim komputerze.

### Uprawnienia do materiałów

Brak oryginalnego PDF-a w ZIP-ie nie usuwa praw autorskich do jego tekstu i grafik osadzonych w aplikacji. Publikuj te materiały tylko z odpowiednimi uprawnieniami. Domyślny projekt Pages jest publicznie dostępny — sam nie zapewnia prywatnej grupy ani logowania.

Przy problemach z panelem prześlij nazwę ekranu lub zrzut bez haseł, tokenów i kodów logowania. Nie trzeba udostępniać dostępu do konta.
