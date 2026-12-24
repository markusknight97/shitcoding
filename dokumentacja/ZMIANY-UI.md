# Interfejs — październik 2026

## Powrót do wcześniejszej wersji

Przed zmianami zapisano i zweryfikowano SHA-256 163 pliki projektu:

`D:\RPG\Filipowy WoW\Kopie karty\Przed zmianami UI 2026-10-19 16-35-52`

Instrukcja: `PRZYWROCENIE.txt` wewnątrz kopii. Pliki tymczasowe testów pominięto. Kopia plików nie zawiera postaci z pamięci przeglądarki — ich kopię wykonuje się przyciskiem Eksport.

## Nowe możliwości

- Jeden dropdown „Twoje postacie” w nagłówku łączy wybór karty, tworzenie oraz checkboxy do grupowego powielania i usuwania, w stylu wcześniejszego menu „Nowe postacie”. Pokazuje nazwę, poziom, rasę, klasę i ścieżkę. Kliknięcie nazwy otwiera kartę; checkboxy służą tylko zaznaczaniu do operacji grupowych. Przy otwarciu zaznaczona jest bieżąca postać. Brak zaznaczenia blokuje powielanie i usuwanie; usuwanie pokazuje potwierdzenie z nazwami. Usunięcie wszystkich kart pozostawia jedną nową postać, jak dotychczas. Eksporty nie są usuwane.

- Pasek zasobów i numeru tury na zakładkach postaci poza Podsumowaniem. Pokazuje Życie, Energię/Gniew, Kondycję, Przygotowanie, Przeznaczenie, GP (gdy dostępne) i wszystkie własne zasoby. Zasób prowadzi do istniejącego pola edycji w Podsumowaniu, przyciski uruchamiają istniejące zgłoszenie obrażeń i zmianę tury. Przy wielu zasobach lista liczników przewija się wewnątrz paska, aby nie zasłaniać strony.
- Posiadane zdolności są pierwsze. Katalog pozostaje na tej samej stronie, bez dodatkowej podzakładki.
- Podręcznik jest zakładką obok Podsumowania, Cech itd.; usunięto jego pozycję z lewego menu. Dotychczasowe odnośniki do stron otwierają tę zakładkę, a „Wróć do postaci” prowadzi do Podsumowania. Pasek walki nie pojawia się podczas czytania. Przycisk widoku kompaktowego jest po prawej stronie w tym samym rzędzie co zakładki, poza ich listą nawigacji klawiaturą.
- Gwiazdki ulubionych, wyszukiwanie posiadanych i filtr ulubionych. Nieaktywne zdolności nie są automatycznie ukrywane.
- Skrócone parametry zdolności i widoczny licznik odnowienia. Szczegóły, źródła, historia i para sukces/porażka zachowane. Zgoda MG na odnowienie nadal działa.
- Panel obsługiwanych efektów i zapisanych oczekujących premii. Nie jest nowym silnikiem reguł ani śledzeniem celów.
- Widok kompaktowy znacznie zmniejsza nagłówek, karty, formularze, tabele i odstępy. Od 1100 px posiadane zdolności mają dwie kolumny, z parametrami i przyciskami obok siebie. Na telefonie zachowano jedną kolumnę i wysokość przycisków rzucania co najmniej 40 px. Żadne informacje ani akcje nie są ukrywane. Istniejąca sekcja danych bohatera jest zwijana; pamięta wybór użytkownika.
- Założone wyposażenie przed plecakiem. Plecak ma wyszukiwanie po nazwie/efekcie i filtr rodzaju.
- Kliknięcie lub Enter/Spacja na nazwie przypina podpowiedź. Zamknięcie przyciskiem lub Escape; dotyk również działa. Nadal istnieje zwykła podpowiedź po sekundzie.
- Krótkie przejścia CSS, pojawianie paneli i podświetlenie zmienionych zasobów. Systemowe ograniczenie ruchu wyłącza animacje.

## Dla dalszego rozwoju

Prezentacja jest w `assets/ui-qol.js` i `assets/ui-qol.css`. `app.js` przekazuje bieżący kontekst i wywołuje warstwę po renderowaniu. Bez obserwowania całego DOM i bez naliczania zdarzeń mechanicznych z kodu UI.

Opcjonalne preferencje są zapisywane osobno dla postaci pod kluczem `warcraft-ui-qol-v1:<id>`: ulubione, filtry, wyszukiwanie, rozwinięcia opisów oraz widok kompaktowy. Nie zmieniono formatu eksportu postaci. Preferencje wyglądu nie są częścią eksportu i nie przenoszą się z nim na inny komputer. Brak miejsca lub blokada localStorage nie blokuje działania karty; preferencje pozostają wtedy tylko w pamięci sesji.

Test: `node narzedzia-pages/regresja.cjs ui-qol`. Zrzuty testowe: `.tmp/testy/ui-qol/`. Nie generowano wydania Cloudflare.
