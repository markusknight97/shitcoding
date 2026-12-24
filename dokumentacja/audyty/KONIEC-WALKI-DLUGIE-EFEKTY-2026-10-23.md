# Koniec walki — długie efekty

Decyzja użytkownika: koniec walki nie powinien usuwać efektów mających trwać ponad 10 tur po zakończeniu walki.

## Implementacja

- `assets/uplyw-czasu.js`: przed resetem numeracji do tury 1 zbierane są timery `castingTurns.uses['time:…']` z **pozostałym czasem >10 tur**. Po resecie mają `turn:1,count:pozostały_czas`, bez odnawiania długości. Podany w wywołaniu upływ czasu jest rozliczany przed wyznaczeniem reszty.
- Dla znanej zdolności zachowywane jest również jej pozostałe odnowienie jako `cooldown:<id>`. Dla technicznego timera z powiązanym wpisem danych zachowywany jest wpis bazowy. Efekty opisane jako „do końca walki” nie uzyskują nowej trwałości przez tę regułę.
- Dotychczasowe specjalistyczne mechanizmy zachowania efektów Maga/Czarnoksiężnika nie zostały zastąpione ani zawężone. Zmiana dotyczy wspólnego czyszczenia timerów, nie stanowi audytu wszystkich osobnych magazynów efektów wszystkich klas.
- `assets/app.js`: komunikat potwierdzenia informuje o zachowaniu długich efektów i braku upływu czasu przy zwykłym końcu walki.
- Przykład: Ścieżka przez Cienie po 2 minutach ma 80 tur. Koniec walki zachowuje 80 tur i 580 tur odnowienia, kolejny koniec walki nie odnawia czasu. Dalsze 8 minut kończy Ukrycie. Granica: 10 tur nie jest zachowane przez nową regułę, 11 tur jest.

## Testy

Rozszerzony `draenei-racial`: **45 sprawdzeń + UI PASS**, w tym czas po końcu walki, odnowienie, ponowny koniec walki, import, naturalne wygaśnięcie i granica 10/11.

Wybrana regresja **7/7 PASS**: `draenei-racial`, `time-passage`, `time-upkeep`, `daily-time`, `mage-decisions`, `warlock-books`, `startup`. TEMP/TMP na D: w `.tmp/testy`. Nie uruchamiano całej kolekcji.

Bez zmian PDF, klucza localStorage, HANDOFF i publikacji.
