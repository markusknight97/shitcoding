'use strict';
// Dane balansu oddzielone od interfejsu. Tablice zaczynają się od rangi 1.
const WARCRAFT_BALANCE = {
  skillCosts:{basic:[1,1,1,1,1],battle:[1,2,3],advanced:[2,2,2]},
  skillLevels:{basic:[1,1,8,12,16],battle:[1,1,8],advanced:[1,1,5]},
  pu:{starting:5,perLevel:2,bonusLevel:10,bonus:2,basicPerLevel:1},
  magic:{
    // +10 SM/rangę jest przyjętą interpretacją, nie liczbą wypisaną w tabeli PDF.
    rankBonuses:[0,10,20,30],
    secondary:{'Wojownik':'CHA','Paladyn':'CHA','Kapłan':'CHA','Łowca':'STA','Mnich':'STA','Druid':'STA','Łotr':'INT','Szaman':'INT','Czarnoksiężnik':'INT','Mag':'INT','Majster':'INT'}
  }
};
