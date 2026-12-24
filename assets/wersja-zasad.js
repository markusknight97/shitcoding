'use strict';
// Zmieniaj wersję dopiero po porównaniu PDF-ów, przeglądzie zasad i testach.
const RULE_RELEASE = {
  schemaVersion:1,
  edition:'10.1.0',
  sourceFile:'Warcraft RPG 10.1.0.pdf',
  sourceSHA256:'54c0acdd0499e764e47d5f548a3109aa5be421d20139c4b10b9a8cd7668b9e8d',
  sourcePages:573,
  excludedReaderPages:[3],
  // Zmiana nazwy zdolności nie może zmieniać zakupów starych postaci.
  // Format: 'dawne-id':'obecne-id'. Nie wpisuj tu zdolności zastępującej inną mechanicznie.
  abilityAliases:{},
  sources:{attributes:[4,18],races:[20,50],classes:[51,56],paths:[57,181],skills:[182,191],abilities:[252,484],armor:[487],shop:[488,493],bum:[518]},
  manualReview:['Cechy i wzory statystyk w app.js','Pasywne efekty i pule PU ras w umiejetnosci.js','Uprawnienia i wymagania zdolności w zdolnosci.js','Parametry broni i Pancerza','Warunki fabularne, wybory, talenty i ograniczone pule PU','Ilustracje oraz formatowanie czytnika']
};
