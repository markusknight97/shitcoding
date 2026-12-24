# Stały układ projektu

- Przed zmianami przeczytaj `HANDOFF.md`. Nie aktualizuj go bez wyraźnej prośby.
- Zachowaj `index.html` w katalogu głównym: jego adres jest istotny dla istniejących zapisów otwieranych przez file://. Nie zastępuj go przekierowaniem ani iframe.
- Kod aplikacji, dane, CSS i grafiki umieszczaj w `assets/`. HTML ma `<base href="assets/">`; ścieżki w HTML i dynamicznych obrazkach są względem tego folderu. CSS odwołuje się do grafik w tym samym folderze.
- Nie dodawaj nowych luźnych plików kodu do katalogu głównego. Nowe moduły nadal są klasycznymi skryptami defer, w jawnej kolejności w index.html.
- Dokumentacja i instrukcje: `dokumentacja/`; audyty/statusy: `dokumentacja/audyty/`. Starsze ścieżki w HANDOFF odnoszą się teraz do tych folderów lub assets/.
- Narzędzia/testy: `narzedzia-pages/` i `narzedzia-aktualizacji/`. Wspólny resolver plików źródłowych: `narzedzia-pages/sciezki.cjs`.
- Podręcznik PDF pozostaje w katalogu głównym. Nie zmieniaj jego zawartości. Źródłem zasad nadal jest wersja 10.1.0.
- Testy uruchamiaj przez `node narzedzia-pages/regresja.cjs <nazwy testów>`, z TEMP/TMP na D: w `.tmp/testy`. Nie instaluj nowych zależności na C: bez zgody.
- Nie buduj ani nie publikuj Cloudflare bez osobnej prośby. Przy zmianach ścieżek kontroluj build/preview/aktualizator, ale nie generuj wydania.
- Nie zmieniaj klucza localStorage, identyfikatorów, formatu zapisu ani zasad przy porządkowaniu plików.
