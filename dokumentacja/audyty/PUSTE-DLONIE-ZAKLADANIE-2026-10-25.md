# Zakładanie przedmiotu do pustej dłoni

Na prośbę użytkownika dodano w `assets/app.js` przycisk **Załóż przedmiot** przy każdej pustej, niezablokowanej dłoni. Przycisk jest dostępny także przy zwiniętym szczegółowym opisie dłoni; rozwija kartę i pokazuje dropdown broni z plecaka.

- Lista respektuje `WarcraftWeapons.canEquip`, chwyt i wyjątki Uścisku Giganta / Obrońcy Królestwa. Zablokowana druga dłoń nie dostaje przycisku.
- Wybór używa istniejącego `WarcraftInventory.equip`: przenosi rzeczywisty przedmiot do wybranej dłoni, zachowuje jego parametry i usuwa wpis z plecaka, bez tworzenia kopii.
- Gdy broń dwuręczna zakładana do pierwszej dłoni wypiera wyposażenie drugiej, wymagane jest istniejącego rodzaju potwierdzenie; wyparty przedmiot wraca do plecaka.
- Lista jest aktualizowana razem z wyposażeniem; pusta lista pokazuje czytelny komunikat. Zachowano dotychczasowe ręczne pola i zakładanie z plecaka.
- Nie zmieniono formatu zapisu, klucza localStorage, PDF ani HANDOFF.md. Nie publikowano wydania.

## Weryfikacja

Nowy `empty-hand-equip` sprawdza prawdziwy dropdown i przeniesienie Harpuna do drugiej dłoni, zachowanie pierwszej broni, przyrost STR, brak kopii w plecaku, reload, pierwszą dłoń, blokadę bronią dwuręczną, wyjątek Uścisku Giganta, pustą listę i mobile 390 px.

Końcowy przebieg **4/4 PASS**:

```powershell
node narzedzia-pages/regresja.cjs empty-hand-equip warrior-books startup struktura
```

W poprzedniej, szerszej próbie `empty-hand-equip` i `warrior-further` przeszły, po czym całe wywołanie narzędzia przekroczyło 180 s podczas `warrior-items-attributes`; nie deklarujemy pełnego zaliczenia tamtego przebiegu. Wcześniejszy osobny audyt 841 wektorów Cech pozostaje udokumentowany w audycie ścieżek, ale nie jest wynikiem końcowego zestawu powyżej.
