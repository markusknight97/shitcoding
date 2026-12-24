# Rasy — refundacje ze ścieżki i istniejące interfejsy bonusów

## Kolcobestie

- W Przetrwaniu na Pustkowiach dotychczasowy wybór refundacji podstawowych umiejętności z klasy/rasy uwzględnia również aktualne darmowe rangi ze ścieżki (`WarcraftPaths.totals(h).skills`).
- Zaznaczenie wymienia dany darmowy grant na jego koszt w PU podstawowych; zwykłe zakupy pozostają zapisane. Wybór dotyczy danej umiejętności we wszystkich aktualnych źródłach, nie pojedynczego wybranego źródła. Wiele grantów tej samej podstawowej umiejętności nie tworzy dodatkowej darmowej rangi po refundacji.
- Odznaczenie przywraca grant i usuwa zwrot. Utrata ścieżki/rangi usuwa odpowiadający zwrot; nieważny wybór pozostaje historycznie w zapisie, nie generuje samodzielnie punktów. To wyliczany zwrot, nie wielokrotne dopisywanie punktów po kliknięciu.
- Oddzielnie wdrożono dotychczas brakujące **+2 PU wyłącznie na umiejętności**, wspólne dla wszystkich trzech grup, z osobnym przyciskiem zakupu przy każdej umiejętności. Nie trafiają do budżetu Cech ani zdolności.

## Akunda

- **2 PU podstawowe + 2 PU bitewne + 2 PU zaawansowane**, trzy odrębne pule. Przyciski `PU rasowe` przy umiejętnościach i stan pul w dotychczasowym pasku PU.
- Zakup zapisuje źródło `racial` w istniejącej tablicy zakupów umiejętności. Grupa wynika z definicji umiejętności. Cofnięcie zakupu zwraca do tej samej ograniczonej puli; punkty nie przechodzą na zdolności/Cechy.
- Zmiana Loa/rasy zachowuje historię zakupów i pokazuje niedobór ograniczonej puli, bez cichego obciążenia zwykłych PU lub kasowania rang. Dalszy zakup z wyczerpanej puli jest blokowany. Imienia postaci nie nadpisujemy automatycznie.

## Metamorfozy

- Oczy Mozaikowe: dotychczasowe +5 Spostrzegawczości/+1% krytyka bez dublowania; dodany 1 dzienny przerzut Spostrzegawczości bez Przeznaczenia.
- Naturalny Kamuflaż: wybór jednego z 6 podręcznikowych środowisk po jawnym potwierdzeniu snu ≥6 h; samo potwierdzenie nie przesuwa czasu. Checkbox rzeczywistej obecności w dostosowanym środowisku daje +5 Ukrycia i umożliwia odliczany 1/dzień przerzut nieudanego Ukrycia.
- Termowizja: checkbox rzeczywistego tropienia śladu ciepła celu obecnego w lokacji do godziny daje +10 Przetrwania; 1/dzień przerzut nieudanego takiego testu.
- Bonusy wymagają posiadania wybranej Metamorfozy i odpowiedniego poziomu. Utrata poziomu/wyboru wyłącza bonus mimo zachowanych ustawień. Warunki otoczenia i wyniki rzutów deklaruje gracz.

## Jinyu

- Harmonia Wód: przy Biernej przycisk zgłoszenia zdanej Koncentracji. Formularz rzeczywistego wyniku 1d4−1 (0–3) dodaje tyle Energii/Gniewu, maksymalnie do maksimum, i odejmuje 1 Szaleństwa, minimalnie do zera. Brak losowania i brak automatycznego uznawania testów za zdane.
- Pozostałe zakresy Loa/Jinyu/Metamorfoz wymagające zdarzeń lub dodatkowego modelu celu przedstawione użytkownikowi jako konkretne pytania. Nie deklarujemy pełnej automatyki ras.

## Weryfikacja

- Nowy `racial-refunds`: **17 sprawdzeń + UI**: rzeczywisty grant podstawowy ze ścieżki, odwracalność, utrata źródła/import, ograniczone pule Kolcobestii/Akundy, poziomy i warunki Metamorfoz, zaznaczenie refundacji, zakup z rasowych PU i formularz Harmonii Wód.
- Wybrany przebieg **10/11 PASS**: `racial-refunds race-followup races-chapter race-reports-ui profession-tabs book-access-refunds character-progress summary-edits human-naga startup struktura`.
- `character-progress` nadal zatrzymuje się na znanym, opisanym w HANDOFF oczekiwaniu 5 zakładek postaci zamiast istniejących 7 (linia 8). Nie uznano go za zaliczony, nie sprawdzono jego dalszych asercji i nie zmieniano niezwiązanego oczekiwania w tej sesji.
- TEMP/TMP na D: w `.tmp/testy`; bez instalacji, builda, publikacji, zmian PDF i aktualizacji HANDOFF.
