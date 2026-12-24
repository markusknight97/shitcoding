'use strict';
// Wygenerowano z Warcraft v10.1.0 przez build-paths.cjs. Pełne opisy, bez wnioskowania o mechanice.
const PATH_DATA = {
 "Wojownik|Rycerz": {
  "name": "Rycerz",
  "page": 58,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p58-l1-0-0",
      "name": "Święty Wojownik",
      "text": "Święty Wojownik – obok Gniewu, zyskujesz również zasoby Energii. Twoja Energia jest równa 5+1/5 poziomu. Możesz wykupywać zdolności 1-wszego Kręgu Paladyna oraz zdolności jego wybranego 2-giego kręgu. Możesz za darmo wybrać 2 zdolności kręgu 1-wszego Paladyna."
     },
     {
      "id": "p58-l1-0-1",
      "name": "Giermek",
      "text": "Giermek – zwiększa Ducha (SPT) o 5. Rozpoczynasz z umiejętnością „Koncentracja (1)”"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p58-l4-1-0",
      "name": "Tarcza Pomsty",
      "text": "Tarcza Pomsty – użycie „Grzmotnięcia Tarczą” zmniejsza czas rzucania „Tarczy Światłości” o 0,5 tury w tej lub kolejnej turze. Użycie „Tarczy Światłości” zwiększa obrażenia kolejnego „Grzmotnięcia Tarczą” w tej lub kolejnej turze o +1/15 CHA."
     },
     {
      "id": "p58-l4-1-1",
      "name": "Ferwor",
      "text": "Ferwor – jeśli użyłeś 6 Gniewu w ciągu tury, twoja kolejna zdolność lecząca wyprowadzona na sojusznika ma czas rzucania skrócony o 0,5 tury."
     },
     {
      "id": "p58-l4-1-2",
      "name": "Heroiczny Cios Krzyżowca",
      "text": "Heroiczny Cios Krzyżowca – wyprowadzasz potężny cios, który zadaje 1d12 + 1/20 STR + 1/20 CHA. Użycie jest darmową akcją typu „Uderzenie” o szansie na sukces równej WS+MBB+10 i koszcie 6 Energii i 6 Gniewu. Zadanie obrażeń „Heroicznym Ciosem” zmniejsza koszt następnego użycia o 1 Energii, a zadanie obrażeń atakiem wzmocnionym „Ciosem Krzyżowca” zmniejsza koszt następnego użycia o 1 Gniewu."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p58-l8-2-0",
      "name": "Szpica",
      "text": "Szpica – jeśli wykonujesz akcję „Szarża” wobec celu który nie sąsiaduje z żadnym z twoich sojuszników, zadajesz dodatkowo 1+1/20 CHA obrażeń, a twoja szansa na trafienie krytyczne wobec tej akcji jest zwiększona o 3%."
     },
     {
      "id": "p58-l8-2-1",
      "name": "Dowodzenie",
      "text": "Dowodzenie – za każdym razem, kiedy wykonujesz jeden ze swoich Okrzyków, regenerujesz 1 punkt Energii."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p58-l13-3-0",
      "name": "Samotna walka",
      "text": "Samotna walka – zwiększa Żywotność (STA) o 4. Jeśli w promieniu 5 j. nie ma żadnego sprzymierzeńca, twoja szansa na sukces ataków podstawowych rośnie o 5, a szansa na trafienie krytyczne rośnie o 3%."
     },
     {
      "id": "p58-l13-3-1",
      "name": "Duma Komandora",
      "text": "Duma Komandora – zwiększa Charyzmę (CHA) o 4. Za każdym razem, kiedy wykonujesz Okrzyk, zwiększasz dodatkowo szansę na sukces kolejnej akcji wszystkim sojusznikom w promieniu do 12 j. (nie sobie) o 5 oraz przywracasz im 1 punkt Energii."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p58-l18-4-0",
      "name": "Obrońca Królestwa",
      "text": "Obrońca Królestwa – możesz używać jednocześnie jednej broni dwuręcznej do walki w zwarciu i tarczy. Obrażenia broni dwuręcznej pozostają niezmienione. Szansa na blok zapewniana przez tarczę rośnie o 1+1/10 SPT."
     },
     {
      "id": "p58-l18-4-1",
      "name": "Czempion",
      "text": "Czempion – twoja Energia rośnie o 5. Zasięg Okrzyków rośnie o 1/20 SPT. Po użyciu zdolności Paladyna, twój kolejny atak podstawowy zignoruje 2 punkty Pancerza celu."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p58-l22-5-0",
      "name": "Pełne Uświęcenie",
      "text": "Pełne Uświęcenie – możesz wykupywać zdolności 3 Kręgu z jednej z ksiąg Paladyna [uzależnionej od wyboru danego Kręgu 2 przy „Świętym Wojowniku”]. Otrzymujesz 2 PU."
     }
    ]
   }
  ]
 },
 "Wojownik|Gladiator": {
  "name": "Gladiator",
  "page": 59,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p59-l1-0-0",
      "name": "Zawodowiec",
      "text": "Zawodowiec – zwiększa Siłę (STR) o 4. Rozpoczynasz z umiejętnością „Parada (2)”."
     },
     {
      "id": "p59-l1-0-1",
      "name": "Niewolnik",
      "text": "Niewolnik – zwiększa Żywotność (STA) o 4. Rozpoczynasz z umiejętnością „Wytrzymałość (2)”."
     },
     {
      "id": "p59-l1-0-2",
      "name": "Awanturnik",
      "text": "Awanturnik – zwiększa Charyzmę (CHA) o 6. Rozpoczynasz z umiejętnością „Sztuki Walki (2)”."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p59-l4-1-0",
      "name": "Specjalizacja: Miecze",
      "text": "Specjalizacja: Miecze – kiedy korzystasz z samych mieczy, twoje szanse na Paradę i Unik rosną o 4+1/20 WS."
     },
     {
      "id": "p59-l4-1-1",
      "name": "Specjalizacja: Młoty",
      "text": "Specjalizacja: Młoty – kiedy wykonujesz atak podstawowy młotem, jego obrażenia penetrują dodatkowo 1 punkt Pancerza."
     },
     {
      "id": "p59-l4-1-2",
      "name": "Specjalizacja: Topory",
      "text": "Specjalizacja: Topory – atak podstawowy przy użyciu topora, który trafił w zakresie 01-08, będzie zadawał 200% obrażeń (zamiast 150%)."
     },
     {
      "id": "p59-l4-1-3",
      "name": "Specjalizacja: Broń Drzewcowa",
      "text": "Specjalizacja: Broń Drzewcowa – twoje ataki podstawowe wyprowadzone przy pomocy broni drzewcowej mogą być wyprowadzane w cele w zasięgu 2,5 jednostki (o ile pomiędzy tobą a celem nie znajduje się żadna przeszkoda lub istota)."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p59-l7-2-0",
      "name": "Specjalizacja: Tarcze",
      "text": "Specjalizacja: Tarcze – jeśli korzystasz z tarczy, jej szansa na blok rośnie o 5, a twój Pancerz o 1."
     },
     {
      "id": "p59-l7-2-1",
      "name": "Specjalizacja: Bliźniacze Ostrza",
      "text": "Specjalizacja: Bliźniacze Ostrza – jeśli oba twoje ataki podstawowe w twojej turze trafiły cel [wykonywałeś rzuty na obrażenia], możesz wyprowadzić kolejny atak podstawowy, jednak jego szansa na trafienie jest zmniejszona o 20."
     },
     {
      "id": "p59-l7-2-2",
      "name": "Specjalizacja: Wielkie Ostrze",
      "text": "Specjalizacja: Wielkie Ostrze – jeśli korzystasz z jednej broni dwuręcznej, obrażenia „Heroicznego Ciosu” rosną do 1d10+1/10 STR."
     },
     {
      "id": "p59-l7-2-3",
      "name": "Ulubieniec Tłumu",
      "text": "Ulubieniec Tłumu – użycie okrzyku bojowego zwiększa obrażenia twojego kolejnego trafionego ataku podstawowego lub szarży o 1/10 CHA."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p59-l11-3-0",
      "name": "+2 do wybranej Cechy",
      "text": "+2 do wybranej Cechy"
     },
     {
      "id": "p59-l11-3-1",
      "name": "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu",
      "text": "Zaczynasz każdą walkę z 1 dodatkowym punktem Gniewu"
     },
     {
      "id": "p59-l11-3-2",
      "name": "-1 Życia, +5 wybranej Cechy",
      "text": "-1 Życia, +5 wybranej Cechy"
     },
     {
      "id": "p59-l11-3-3",
      "name": "+4 CHA",
      "text": "+4 CHA"
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p59-l16-4-0",
      "name": "Mistrz Areny",
      "text": "Mistrz Areny – jeśli w promieniu 8-1/10 CHA [min. 2,5 j.] jest tylko jeden wróg, twoja szansa na wszystkie akcje wymierzone przeciw niemu rośnie o 6, a także generujesz dodatkowo 1 punkt Gniewu na koniec tury."
     },
     {
      "id": "p59-l16-4-1",
      "name": "+2 STR, +2 CHA",
      "text": "+2 STR, +2 CHA"
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p59-l22-5-0",
      "name": "Ostrze Gniewu",
      "text": "Ostrze Gniewu – jeśli korzystasz z 1 broni, twoje ataki podstawowe generują dodatkowo 1 Punkt Gniewu. Zmniejsza szansę na zablokowanie twoich ataków przy użyciu „Parady” o 10."
     },
     {
      "id": "p59-l22-5-1",
      "name": "Rozdzierające Uderzenia",
      "text": "Rozdzierające Uderzenia – zadanie obrażeń atakiem podstawowym sprawia, że twoje kolejne ataki podstawowe zignorują 1 punkt Pancerza celu. Efekt może kumulować się maksymalnie 3 razy. Niepowodzenie w rzucie na atak podstawowy lub jego zniweczenie reakcją spowoduje zresetowanie tego bonusu."
     }
    ]
   }
  ]
 },
 "Wojownik|Berserker": {
  "name": "Berserker",
  "page": 60,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p60-l1-0-0",
      "name": "Zmniejsza współczynnik doświadczenia o 10%.",
      "text": "Zmniejsza współczynnik doświadczenia o 10%."
     },
     {
      "id": "p60-l1-0-1",
      "name": "Prawdziwy Berserker",
      "text": "Prawdziwy Berserker – bycie w „Stanie Berserkera” sprawia, że kiedy otrzymujesz obrażenia, twoja szansa na sukces kolejnego ataku podstawowego rośnie o 5, a jego obrażenia o 1 [nie kumuluje się]."
     },
     {
      "id": "p60-l1-0-2",
      "name": "+2 STR, +2 STA",
      "text": "+2 STR, +2 STA"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p60-l3-1-0",
      "name": "Ramiona ponad bronie",
      "text": "Ramiona ponad bronie – twoje ręce liczą się jako bronie jednoręczne do walki w zwarciu. Obrażenia tych broni to 1d8+1/20 STR. Jeśli nie korzystasz z innych broni, otrzymujesz 1+1/5 poziomu do wszystkich cech. Jeśli posiadasz przynajmniej 40 Siły (STR), możesz powtarzać w przeciągu tury wielokrotnie ten sam typ akcji."
     },
     {
      "id": "p60-l3-1-1",
      "name": "Rzeź",
      "text": "Rzeź – jeśli korzystasz z 1 broni, jej obrażenia wzrastają do 1d12+1/10 STR (dwuręcznej) lub d8+1/20 STR (jednoręcznej). Ilekroć w promieniu 5 j. od Ciebie umiera lub przytomność traci wróg, któremu zadałeś obrażenia w ciągu ostatnich 3 tur, generujesz 2 punkty Gniewu."
     }
    ]
   },
   {
    "id": "l6-2",
    "level": 6,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p60-l6-2-0",
      "name": "Adrenalina",
      "text": "Adrenalina – kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, obrażenia twoich ataków podstawowych rosną o 1."
     },
     {
      "id": "p60-l6-2-1",
      "name": "Emocje",
      "text": "Emocje – kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, otrzymujesz bonus do prędkości ruchu o wartości +1/+1/+2 ."
     },
     {
      "id": "p60-l6-2-2",
      "name": "Wola Przetrwania",
      "text": "Wola Przetrwania – kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, otrzymujesz dodatkowo 1 punkt Pancerza."
     },
     {
      "id": "p60-l6-2-3",
      "name": "Ujście Szału",
      "text": "Ujście Szału – kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, zasięg twoich Okrzyków jest podwojony."
     },
     {
      "id": "p60-l6-2-4",
      "name": "Zaprzeczenie",
      "text": "Zaprzeczenie – kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, twoja Odporność na Magię rośnie o 2."
     },
     {
      "id": "p60-l6-2-5",
      "name": "Desperacja",
      "text": "Desperacja – kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, twoja szansa na trafienie krytyczne rośnie o 4%."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p60-l11-3-0",
      "name": "Krew na rękach",
      "text": "Krew na rękach – trafiony we wroga atak podstawowy [rzut na obrażenia] zmniejsza koszt Życia kolejnego „Krwawego Szału” o 1. [może się kumulować maksymalnie 2 razy]."
     },
     {
      "id": "p60-l11-3-1",
      "name": "Demoralizujące Jęki",
      "text": "Demoralizujące Jęki – zwiększa karę na sukces nakładaną przez „Demoralizujący Okrzyk” o 5. Kiedy istota objęta tym okrzykiem otrzyma obrażenia, kara ta urośnie dodatkowo o 2."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p60-l16-4-0",
      "name": "Bastion Gniewu",
      "text": "Bastion Gniewu – na końcu każdej tury, w której „Ostatni Bastion” jest aktywny, otrzymujesz 1 Pancerza. Efekt ten może się kumulować maksymalnie 2 razy. Bonus kończy się na początku tury, jeśli nie jesteś objęty tą zdolnością."
     },
     {
      "id": "p60-l16-4-1",
      "name": "Niezniszczalny Taran",
      "text": "Niezniszczalny Taran – możesz zwiększyć koszt swojej szarży o 1 Kondycji, by zadała ona dodatkowo 1d6 obrażeń. Jeśli korzystasz z Tarczy, twoje ataki podstawowe zadają obrażenia o modyfikatorze 1/15 STR."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p60-l23-5-0",
      "name": "Niepohamowany szał",
      "text": "Niepohamowany szał – kiedy twoje Życie jest poniżej 1/2 swojej wartości maksymalnej, możesz wejść w szał, trwający 2 tury. W trakcie szału generacja Gniewu jest podwojona, a twoja szansa na trafienie krytyczne rośnie o 10%. Podczas szału nie możesz wykonywać akcji reakcji. Wejście w szał jest darmową akcją o pewnym sukcesie. Efekt może aktywować się raz na godzinę."
     }
    ]
   }
  ]
 },
 "Wojownik|Pogromca": {
  "name": "Pogromca",
  "page": 61,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p61-l1-0-0",
      "name": "Harpun",
      "text": "Harpun – rozpoczynasz grę ze „Szczęśliwym Harpunem”, który możesz trzymać w swojej drugiej dłoni. Harpun na wyposażeniu zwiększa twoją szansę na „Paradę” o 3+1/5 poziomu. Jest to jednoręczna broń do walki w zwarciu. Obrażenia harpuna to 1d6+1/20 STR. Harpun zapewnia dodatkowo STR i STA o wartości 1+1/5 Poziomu i na potrzeby bonusów liczy się jako przedmiot magiczny."
     },
     {
      "id": "p61-l1-0-1",
      "name": "Techniki Pogromcy",
      "text": "Techniki Pogromcy – Pogromca zyskuje dostęp do Księgi Harpunnika. Otrzymuje zdolności „Rzut Harpunem” i „Zasoby Mórz”, jak również 2+1/5 poziomu PU do wydania na zdolności z tej księgi."
     },
     {
      "id": "p61-l1-0-2",
      "name": "Wilk Morski",
      "text": "Wilk Morski – Pogromca zyskuje umiejętności „Pływanie (1)” i „Żegluga & Nawigacja (1)”. Traci dostęp do pancerzy lekkich i płytowych, ale w zamian zyskuje 1 dodatkową reakcję na turę."
     },
     {
      "id": "p61-l1-0-3",
      "name": "+2 STR, +2 PER",
      "text": "+2 STR, +2 PER"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p61-l3-1-0",
      "name": "Pogromca Krakenów",
      "text": "Pogromca Krakenów – szansa na akcje ofensywne przeciwko celom dużym lub większym jest zwiększona o 5. Zadajesz dodakowe 2 obrażeń celom bardzo dużym lub większym."
     },
     {
      "id": "p61-l3-1-1",
      "name": "+2 Kondycji",
      "text": "+2 Kondycji"
     }
    ]
   },
   {
    "id": "l10-2",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego].",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p61-l10-2-0",
      "name": "Furia Myśliwego [„Specjalizacja: Furia”]",
      "text": "Furia Myśliwego [„Specjalizacja: Furia”] – zwiększa obrażenia Harpuna do 1d10+1/15 STR. Kiedy zadajesz ostateczny cios wrogowi (traci przytomność bądź umiera), zyskujesz 1 akcję reakcji do początku kolejnej tury. Efekt może wystąpić raz za danego wroga na dzień."
     },
     {
      "id": "p61-l10-2-1",
      "name": "Oręż Pogromcy [„Specjalizacja: Oręż”]",
      "text": "Oręż Pogromcy [„Specjalizacja: Oręż”] – Harpun staje się przystosowany do trzymania jako broń dwuręczna. Jego obrażenia stają się równe 1d12+1/8 STR. Harpun zapewnia od teraz również 2+1/5 poziomu Percepcji (PER) i Zręczności (AGY), oraz 1 Siły (STR) i Żywotności (STA)."
     },
     {
      "id": "p61-l10-2-2",
      "name": "Upór Pogromcy [Specjalizacja: Protekcja”]- zwiększa Odporność na Magię o 2. Zwiększa Kondycję o 3.",
      "text": "Upór Pogromcy [Specjalizacja: Protekcja”]- zwiększa Odporność na Magię o 2. Zwiększa Kondycję o 3."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p61-l14-3-0",
      "name": "Okrzyk Pogromcy",
      "text": "Okrzyk Pogromcy – kiedy zadajesz ostateczny cios wrogowi (traci przytomność bądź umiera), regenerujesz 1 punkt Triumfu. Postać otrzymuje +5 CHA."
     },
     {
      "id": "p61-l14-3-1",
      "name": "Cel Gniewu",
      "text": "Cel Gniewu – jeśli na początku tury Pogromcy w zasięgu do 5 j. od niego znajduje się istota duża, Pogromca generuje 1 punkt Gniewu. Bonus ten rośnie do 2 punktów Gniewu, jeśli jest to istota bardzo duża lub większa."
     },
     {
      "id": "p61-l14-3-2",
      "name": "Bez litości!",
      "text": "Bez litości! – jeśli posiadasz przy sobie jednoręczną broń zasięgową, po próbie wyprowadzenia ataku podstawowego o wartości 11, 22, 33, 44, 55, 66, 77, 88 lub 99, możesz jako akcja darmowa podjąć ją, wykonać 1 darmowy strzał podstawowy, a następnie odłożyć. Zapewnia MBS (1, 2, 3)."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p61-l17-4-0",
      "name": "Zatwardziały Myśliwy",
      "text": "Zatwardziały Myśliwy – po wykonaniu ataku podstawowego (sukces na rzut, niezależnie od reakcji celu), szansa na sukces twojej „Wytrzymałości” rośnie o 7 do początku twojej kolejnej tury [efekt ten nie kumuluje się]."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p61-l21-5-0",
      "name": "Harpun Przeznaczenia",
      "text": "Harpun Przeznaczenia – możesz użyć swojego Punktu Przeznaczenia, by wzmocnić się do końca walki (maksymalnie do 3 minut). Szansa za sukces ataku podstawowego wyprowadzanego „Szczęśliwym Harpunem” wzrasta o 5, a twoja Inicjatywa w tej walce rośnie o 4. Dodatkowo, twoja szansa na trafienie krytyczne rośnie o 3% (jeśli nie korzystasz z tarczy) lub szansa na blok rośnie o 3% (jeśli korzystasz z tarczy). Decyzja podejmowana jest na początku walki (w momencie rzutu na inicjatywę lub zaraz po otrzymaniu wartości tego rzutu)."
     },
     {
      "id": "p61-l21-5-1",
      "name": "+1 Punkt Przeznaczenia",
      "text": "+1 Punkt Przeznaczenia"
     }
    ]
   }
  ]
 },
 "Wojownik|Wojownik Żywiołów": {
  "name": "Wojownik Żywiołów",
  "page": 62,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p62-l1-0-0",
      "name": "Moc Żywiołów",
      "text": "Moc Żywiołów – obok Gniewu, zyskujesz również zasoby Energii. Twoja Energia jest równa 5+1/5 poziomu. Możesz wykupywać zdolności 1-wszego Kręgu Szamana z Ksiąg: Powietrza, Ognia, Ziemi i Wody. Przeliczniki do obrażeń z Inteligencji obecne w tych Księgach zostają zamienione na przeliczniki z Ducha (SPT). Zyskujesz 3 PU do wydania na zdolności z tych Ksiąg."
     },
     {
      "id": "p62-l1-0-1",
      "name": "+2 STR , +2 SPT",
      "text": "+2 STR , +2 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p62-l4-1-0",
      "name": "Dary Żywiołów",
      "text": "Dary Żywiołów – zyskujesz możliwość otoczyć się Mocą konkretnego Żywiołu, która wspomoże Cię w walce. Raz na godzinę, jako akcja darmowa, możesz na okres 10 tur wzmocnić się jednym z poniższych efektów:  Dar Powietrza – zwiększa twój zasięg ruchu o +1/+1/+2.  Dar Ognia – na koniec tury generujesz 1 punkt Gniewu.  Dar Wody – na koniec każdej tury regenerujesz 1 punkt Energii.  Dar Ziemi – na koniec tury zyskujesz Osłonę o wartości 2, która utrzymuje się do końca kolejnej tury. Wartość otrzymywanej osłony rośnie o 1 na poziomach 10-tym i 20-tym."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p62-l7-2-0",
      "name": "Barbarzyńca",
      "text": "Barbarzyńca – jeśli wszystkie elementy twojego Pancerza są typu „Skóry”, zyskujesz 1 akcję reakcji na turę, szansa na sukces zdolności oraz ataków podstawowych rośnie o 5, szansa na trafienie krytyczne rośnie o 2%, a maksymalna Energia rośnie o 2."
     },
     {
      "id": "p62-l7-2-1",
      "name": "Gniew Żywiołów",
      "text": "Gniew Żywiołów – każdy zużyty przez Ciebie punkt Gniewu zwiększa szansę na sukces kolejnej zdolności Szamana o 5."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p62-l13-3-0",
      "name": "Większe Dary Żywiołów",
      "text": "Większe Dary Żywiołów – możesz użyć Daru Żywiołów dwa razy na godzinę [zamiast raz]. Dary Żywiołów otrzymują dodatkowy efekt:  Dar Powietrza – na koniec tury, jako akcja darmowa, możesz zadać wybranemu celowi w zasięgu 5 j. 1d4 obrażeń prawdziwych.  Dar Ognia – na koniec tury zadajesz wszystkim celom na obszarze rozbłysku wokół Ciebie 1 punkt obrażeń prawdziwych.  Dar Wody – na koniec każdej tury regenerujesz 2 punkty Życia.  Dar Ziemi – na koniec każdej tury, możesz dać osłonę o wartości 3 punktów Życia wybranemu sojusznikowi w zasięgu 5 j. Osłona utrzymuje się do końca twojej kolejnej tury."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p62-l17-4-0",
      "name": "Znajomość Duchów",
      "text": "Znajomość Duchów – zyskujesz dostęp do zdolności 2-giego Kręgu z wybranej z Ksiąg Szamana: Powietrza, Ognia, Ziemi lub Wody. Zyskujesz 3 PU do wydania w tej księdze."
     },
     {
      "id": "p62-l17-4-1",
      "name": "+1 Odporności na Magię",
      "text": "+1 Odporności na Magię"
     },
     {
      "id": "p62-l17-4-2",
      "name": "+2 Energii",
      "text": "+2 Energii"
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p62-l22-5-0",
      "name": "Ryk Żywiołów",
      "text": "Ryk Żywiołów – jeśli posiadasz przynajmniej 40 Charyzmy (CHA), możesz wzmocnić Dary Żywiołów. W momencie kiedy decydujesz się użyć Daru Żywiołów, wszystkie wybrane przez Ciebie istoty w promieniu do 10 j. muszą zdać test na Koncentrację. Jeśli go nie zdadzą, otrzymują 2d4 obrażeń prawdziwych i zostają Ogłuszone. Jeśli zaś zdadzą, nie zostają Ogłuszone, i otrzymują jedynie połowę obrażeń."
     },
     {
      "id": "p62-l22-5-1",
      "name": "+2 CHA, +2 SPT",
      "text": "+2 CHA, +2 SPT"
     },
     {
      "id": "p62-l22-5-2",
      "name": "+2 Energii",
      "text": "+2 Energii"
     }
    ]
   }
  ]
 },
 "Wojownik|Karczemny Awanturnik": {
  "name": "Karczemny Awanturnik",
  "page": 63,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p63-l1-0-0",
      "name": "Pijak",
      "text": "Pijak - postać traci dostęp do Księgi Protekcji, ale zyskuje dostęp do zdolności z Księgi Gorzelnika Mnicha. Szansa na sukces zdolności z tej księgi liczone z UM są zastępowane „Wytrzymałością” postaci. Otrzymujesz za darmo zdolności „Antałek” i Cios „Gasimy Światło””. Karczemny Awanturnik zyskuje zasób Energii równy 4+1/5 STA, a na początku każdej swojej tury regeneruje 1 jej punkt. Na poziomie 10-tym może wybrać talent „Zawodowy Alkoholik” z drzewka Mnicha (zamiast „Specjalizacja: Protekcja”)."
     },
     {
      "id": "p63-l1-0-1",
      "name": "Ulubiony Kufel",
      "text": "Ulubiony Kufel – rozpoczynasz grę z „Ulubionym Kuflem” – przedmiotem, który zapewnia +2 do STR, jak również +1+1/5 poziomu do STA i CHA. Kufel może liczyć się jako talizman lub maczuga jednoręczna (dla potrzeby bonusów liczy się jako przedmiot magiczny)."
     },
     {
      "id": "p63-l1-0-2",
      "name": "+5 do szansy na „Wytrzymałość”",
      "text": "+5 do szansy na „Wytrzymałość”"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p63-l4-1-0",
      "name": "Gniewne Popijanie",
      "text": "Gniewne Popijanie – jeśli w ciągu obecnej tury postać zużyła przynajmniej 5 punktów Gniewu, czas użycia „Antałka” zostaje zmniejszony o 0,5 tury [jeśli „Antałek” miałby być akcją darmową przed aktywacją, efekt ten wygeneruje postaci 0,5 tury]."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p63-l8-2-0",
      "name": "Do bitki i do wypitki",
      "text": "Do bitki i do wypitki – istota trafiona atakiem podstawowym twojego „Ulubionego Kufla” otrzymuje efekt Spowolnienia (1,2). Istota ta liczy się jako spowolniona gorzałką. Jeśli w tej turze Karczemny Awanturnik wydał przynajmniej 3 Gniewu, koszt „Ognistego Oddechu” spada do 1 punktu Energii, a jego obrażenia rosną o 1."
     },
     {
      "id": "p63-l8-2-1",
      "name": "Rozwalmy tę budę!",
      "text": "Rozwalmy tę budę! – bronie improwizowane używane przez Karczemnego Awanturnika zadają obrażenia tożsame ze standardowym uzbrojeniem. Wykonanie „Heroicznego rzutu” przy pomocy kufli, butelek lub beczek, zadaje dodatkowo 1 obrażeń i generuje 1d4 Gniewu."
     },
     {
      "id": "p63-l8-2-2",
      "name": "Pijany Zwycięzca",
      "text": "Pijany Zwycięzca – jeśli używasz swojego „Ulubionego Kufla” jako talizmanu, możesz sprawić, by przez najbliższą minutę nie być pod wpływem kar do szans na sukces w wyniku negatywnych efektów z Tabeli Mocnej Głowy, Ponadto 3 najbliższe akcje jakich użyjesz otrzymają bonus do szansy na sukces równy wcześniejszej karze. Aktywacja „Pijanego Zwycięzcy” jest darmową, pewną akcją typu „inne”, którą można wykonać raz na godzinę bez kosztu zasobów (każde kolejne użycie wymaga 1 Punktu Przygotowania). Ta zdolność nie wpływa na efekty inne niż kara do szans na sukces."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p63-l13-3-0",
      "name": "Szał od gorzały",
      "text": "Szał od gorzały – użycie „Antałka” albo „Szybkiego Łyku” zwiększa szansę na trafienie krytyczne postaci do końca jej następnej tury o +4%."
     },
     {
      "id": "p63-l13-3-1",
      "name": "+2 Energii",
      "text": "+2 Energii"
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p63-l18-4-0",
      "name": "Rozsierdzony Pijak",
      "text": "Rozsierdzony Pijak – kiedy używasz zdolności „Antałek”, możesz użyć 1 Gniewu, by zwiększyć wartość pozyskiwanej Osłony o +1d4. Wartość rośnie do 2d4, jeśli obecna wartość Życia jest poniżej 1/3 wartości maksymalnej."
     },
     {
      "id": "p63-l18-4-1",
      "name": "Karczemna Bójka",
      "text": "Karczemna Bójka – zadanie obrażeń atakiem podstawowym lub „Heroicznym rzutem” wykonanych bronią improwizowaną regeneruje 1 punkt Energii, jak również zwiększa obrażenia „Heroicznego Rzutu” i „Heroicznego Ciosu” o 1 na okres 1 minuty (efekt utrzymuje się 3 tury i może kumulować się do maksymalnie 2 ładunków – kolejne użycia go odświeżają)."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p63-l23-5-0",
      "name": "Zamykamy Bar",
      "text": "Zamykamy Bar – „Cios „Gasimy Światło” zwiększa obrażenia ataku podstawowego który obejmuje o +1d4. Efekt Ogłuszenia wywoływany przez to wzmocnienie ataku ignoruje potencjalną odporność na Ogłuszenie - po niezdanym teście takiego przeciwnika, traci 0,5 tury w swojej najbliższej turze."
     }
    ]
   }
  ]
 },
 "Wojownik|Kowal Wojenny": {
  "name": "Kowal Wojenny",
  "page": 64,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p64-l1-0-0",
      "name": "Kowal",
      "text": "Kowal – zyskujesz dostęp do treści zawartych w Suplemencie Kowala."
     },
     {
      "id": "p64-l1-0-1",
      "name": "Ostrzenie i przygotowanie broni",
      "text": "Ostrzenie i przygotowanie broni – zyskujesz możliwość wzmocnienia pojedynczego elementu broni do walki w zwarciu na kolejne 24 godziny (w przypadku broni miotanej, do 5 sztuk). Broń zuskuje 5 szansy na trafienie i zadaje dodatkowe 1 obrażeń. Wzmocnione broni wymaga poświęcenia 15 minut czasu i 1 Punktu Przygotowania. Wymaga skorzystania z „Narzędzi Kowala”."
     },
     {
      "id": "p64-l1-0-2",
      "name": "+3 STR, +1 Punkt Przygotowania",
      "text": "+3 STR, +1 Punkt Przygotowania"
     },
     {
      "id": "p64-l1-0-3",
      "name": "+2% współczynnika doświadczenia",
      "text": "+2% współczynnika doświadczenia"
     },
     {
      "id": "p64-l1-0-4",
      "name": "Otrzymujesz przedmiot „Narzędzia Kowala”",
      "text": "Otrzymujesz przedmiot „Narzędzia Kowala”"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p64-l3-1-0",
      "name": "Kolczasta Tarcza",
      "text": "Kolczasta Tarcza – kiedy wróg wykonuje w Ciebie atak podstawowy lub uderzenie, możesz wykorzystać reakcję, aby zadać mu 1d4+1 obrażeń. Jeżeli z sukcesem wykonałeś „blok” przeciw jego atakowi, reakcja staje się darmowa. By korzystać z tego efektu, wymagana jest tarcza. Na poziomie 13-tym, obrażenia te stają się prawdziwe."
     },
     {
      "id": "p64-l3-1-1",
      "name": "Ząbkowane Ostrze",
      "text": "Ząbkowane Ostrze – broń przy trafieniu krytycznym zadaje dodatkowo 1 obrażeń i spowalnia wroga [2,2]. Wymaga korzystania z miecza, topora lub broni drzewcowej."
     },
     {
      "id": "p64-l3-1-2",
      "name": "Młot Kowala",
      "text": "Młot Kowala – zwiększa szansę na trafienie atakiem podstawowym korzystając z broni do walki wręcz o 5, jak również szansę na sukces „Parady” o 3. Wymaga korzystania z młota."
     },
     {
      "id": "p64-l3-1-3",
      "name": "Zaklęty arsenał",
      "text": "Zaklęty arsenał – Kowal Wojenny otrzymuje dostęp do Księgi Zaklinania. Kowal otrzymuje zdolność pasywną „Odczarowanie” z tej księgi, jak również +4 INT."
     },
     {
      "id": "p64-l3-1-4",
      "name": "Dociążona zbroja",
      "text": "Dociążona zbroja – Przeciwnik trafiony szarżą przez Kowala otrzymuję karę -25 na najbliższą reakcje (w tej lub kolejnej turze)."
     },
     {
      "id": "p64-l3-1-5",
      "name": "Pas na narzędzia",
      "text": "Pas na narzędzia - Maksymalne Obciążenie kowala zwiększa się o 5."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p64-l8-2-0",
      "name": "Siła Przygotowania",
      "text": "Siła Przygotowania – zyskujesz dodatkową pulę Punktów Przygotowania o wartości 1/15 STR + 1/20 STA. Możesz wykorzystywać je jedynie na efekty zapewniane przez tą ścieżkę. Na poziomie 17-tym, ta pula podwaja się."
     },
     {
      "id": "p64-l8-2-1",
      "name": "Kucie na miarę",
      "text": "Kucie na miarę – zyskujesz możliwość wzmocnienia Pancerzy należących do sojuszników. Za 4 Punkty Przygotowania i 2 godziny pracy, możesz wzmocnić dany element pancerza tak, by zapewniał dodakowe 0,25 Pancerza (wymaga zdanego testu na „Kowalstwo”). Wymaga skorzystania z „Narzędzi Kowala”. Praca w kuźni skraca czas wykonania do 1 godziny. Począwszy od poziomu 15-tego, nowo wzmocnione elementy Pancerza zapewniają użytkownikowi dodatkowo +1 STA, a od poziomu 23-giego, wartość zapewnianego bonusu rośnie do 0,5 Pancerza."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p64-l13-3-0",
      "name": "Kunsztowna Broń",
      "text": "Kunsztowna Broń – możesz ulepszyć broń do walki wręcz. Akcja zabiera 4 godziny i 6 Punktów Przygotowania, jak również wymaga zdania testu na „Kowalstwo”. Przy sukcesie broń zapewnia użytkownikowi bonus do trafienia krytycznego: +3% (broń dwuręczna) lub +2% (broń jednoręczna) [efekt może się kumulować]. Dodatkowo, jeśli to Kowal korzysta z tej broni, zyskuje dodatkowy bonus: Broń można aktywować aby następny atak podstawowy zmniejszył Pancerz celu o 2 do końca kolejnej tury kowala. Jest to wzmocnienie ataku zajmujące 0,5 tury, o pewnym sukcesie. Efektu można użyć jeden raz na 10 minut."
     },
     {
      "id": "p64-l13-3-1",
      "name": "Kunsztowna Tarcza",
      "text": "Kunsztowna Tarcza – Kowal ma możliwość wzmocnienia danej tarczy. Akcja zabiera 4 godziny i 6 Punktów Przygotowania, jak również wymaga zdania testu na „Kowalstwo”. Przy sukcesie, szansa na „blok” zapewniana przez tę tarczę rośnie na stałe o +3. Dodatkowo, jeśli to Kowal korzysta z tej tarczy, zyskuje dodatkowy bonus: po nieudanej próbie „bloku” akcji typu „strzał” lub „pocisk” może przepołowić otrzymane obrażenia [po redukcji przez Pancerz] – możesz użyć tego efektu maksymalnie 1 raz na 10 minut."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p64-l17-4-0",
      "name": "Mistrz metalurgii",
      "text": "Mistrz metalurgii - Skraca czas wykonywania przedmiotów i wzmocnień z „Kowalstwa” o 1/3. Elementy pancerza płytowego ulepszone zdolnością „Kucie na miarę” zapewniają dodatkowy bonus +1 STR, natomiast elementy pancerza lekkiego +1 AGY."
     },
     {
      "id": "p64-l17-4-1",
      "name": "Oleje na bronie",
      "text": "Oleje na bronie – Kowal Wojenny otrzymuje dostęp do pierwszego i drugiego kręgu Księgi Tajemnic Alchemicznych. Kowal otrzymuje zdolność pasywną „Herbalizm” z tej księgi, jak również +5 INT."
     },
     {
      "id": "p64-l17-4-2",
      "name": "Runiczne wzmocnienia",
      "text": "Runiczne wzmocnienia – Kowal Wojenny uczy się podstawowych run wzmacniających przedmioty. Podczas „Ostrzenia i przygotowania broni” może nałożyć na oręż runę, którą można jednorazowo aktywować, aby przy następnym ataku eksplodowała, zadając dodatkowo 1d10 obrażeń [Ogień]. Aktywacja runy jest darmową akcją typu „inne” o pewnym sukcesie."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p64-l23-5-0",
      "name": "Mistrzowskie hartowanie (Wymaga: „Oleje na bronie)",
      "text": "Mistrzowskie hartowanie (Wymaga: „Oleje na bronie) – Kowal wojenny otrzymuje dostaje dostęp do 3-ciego kręgu księgi Tajemnic Alchemicznych. Podczas użycia „Ostrzenia i przygotowania broni” może nałożyć na oręż jedną z trucizn zapewnianych przez zdolność „Trucizny na bronie” z Księgi Zabójstwa łotra. Nałożenie trucizny nie zajmuje dodatkowego czasu, jednak zachowuje koszt Punktów Przygotowania. Nałożona trucizna będzie utrzymywać się przez 24 godziny."
     },
     {
      "id": "p64-l23-5-1",
      "name": "Runy antymagiczne (Wymaga: „Runiczne wzmocnienia”)",
      "text": "Runy antymagiczne (Wymaga: „Runiczne wzmocnienia”) – Podczas użycia zdolności „Kucie na miarę” kowal może nałożyć na każdy element pancerza runę antymagiczną. Jeżeli użytkownik pancerza nosi na sobie co najmniej 3 runy, może aktywować je aby oczyścić z siebie jeden, wybrany, negatywny efekt oraz otrzymać 2 Odporności na Magię do końca swojej kolejnej tury."
     },
     {
      "id": "p64-l23-5-2",
      "name": "Mistrzowskie profilowanie",
      "text": "Mistrzowskie profilowanie – Zwiększa się siła efektów dodatkowych oręża objętego \"Ostrzeniem i przygotowaniem broni\" (patrz: Suplement Przedmiotów). Dokładne działanie zależy od rodzaju broni:  Miecze: Obrażenia efektu dodatkowego rosną do +2 (broń jednoręczna) lub +4 (broń dwuręczna)  Topory: Obrażenia efektu krwawienia zwiększają się z 2 do 4 na turę.  Maczugi/Młoty: Pierwsze trafienie przeciwnika w trakcie walki w zakresie 5+1/2 WS wywołuje u niego Ogłuszenie (0).  Bronie drzewcowe: możesz wykonywać ataki w zasięgu 2,5 j. tak, jakby ten znajdował się w zwarciu (o ile między nimi nie stoi inny cel).  Sztylety: Ataki okazji za pomocą sztyletu zadają dodatkowe 1d4+1 obrażeń. Znosi karę za rzut bronią do tego nie przystosowaną.  Kostury: Zwiększa zasięg akcji „Ruch” użytkownika o 1.  Bronie miotane: Zmniejsza szanse na złamanie o połowę, a zasięg rzutu za ich pomocą zwiększa się o 2. Kowal może nałożyć efekt „Ostrzenia i przygotowania broni” na dodatkowe 5 sztuk broni jednym użyciem."
     }
    ]
   }
  ]
 },
 "Wojownik|Dziki Barbarzyńca": {
  "name": "Dziki Barbarzyńca",
  "page": 66,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p66-l1-0-0",
      "name": "Wściekła Bestia",
      "text": "Wściekła Bestia – zyskujesz dostęp do Księgi Dzikości Druida. Zdolności te kosztują Gniew zamiast Energii, o tej samej wartości. Będąc w formie zwierzęcej, możesz aktywnie używać zdolności typu Komenda i Okrzyk oraz czerpać korzyści ze zdolności pasywnych i Stanów. Na poziomie 10-tym możesz wybrać talent „Druid Pazura” z drzewka Druida."
     },
     {
      "id": "p66-l1-0-1",
      "name": "Prymitywne Uzbrojenie",
      "text": "Prymitywne Uzbrojenie – tracisz dostęp do księgi Protekcji wojownika oraz pancerzy płytowych i lekkich."
     },
     {
      "id": "p66-l1-0-2",
      "name": "Otrzymujesz umiejętność „Sztuka Przetrwania (2)”",
      "text": "Otrzymujesz umiejętność „Sztuka Przetrwania (2)”"
     },
     {
      "id": "p66-l1-0-3",
      "name": "+3 CHA lub +2 STR lub +2 AGY",
      "text": "+3 CHA lub +2 STR lub +2 AGY"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p66-l4-1-0",
      "name": "Zwierzęca Adaptacja",
      "text": "Zwierzęca Adaptacja – kiedy twoje Życie jest poniżej 1/2 maksymalnej wartości, możesz wejść w formę zwierzęcą jako darmowa akcja o koszcie 1 Kondycji, dodatkowo generując 2 Gniewu."
     },
     {
      "id": "p66-l4-1-1",
      "name": "Mordercze Wycie",
      "text": "Mordercze Wycie – zwiększa zasięg Okrzyków o 1. Jeśli w zasięgu Okrzyku znajduje się co najmniej 5 istot, generujesz 1 Gniewu."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p66-l7-2-0",
      "name": "Mój Brat Niedźwiedź",
      "text": "Mój Brat Niedźwiedź – otrzymujesz dostęp do Księgi Władzy Nad Zwierzętami Łowcy oraz zdolności „Zwierzęcy Towarzysz” i „Oswojenie” z tej księgi. Zdolności te kosztują Gniew zamiast Energii, o tej samej wartości. Na poziomie 10-tym możesz wybrać talent „Władca Bestii” z drzewka Łowcy."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p66-l12-3-0",
      "name": "Zwierzęcy Ryk",
      "text": "Zwierzęcy Ryk – jeżeli walczysz w miejscu, gdzie w obrębie 0,5 km przebywać może dzikie zwierzę, możesz wezwać bestię do walki po twojej stronie (poziom pospolity, na poziomie 22 poziom awanturniczy). Przybędzie na początku twojej następnej tury, na obrzeża pola walki. Tylko jedna bestia może zostać wezwana na raz. [Typ: Okrzyk; Czas rzucania: 0,5 tury; Szansa: CHA+25, Koszt: 3 Triumfu]"
     },
     {
      "id": "p66-l12-3-1",
      "name": "Goła Doskonałość",
      "text": "Goła Doskonałość – jeśli nie nosisz elementu ekwipunku na tułowiu, otrzymujesz 1 Pancerza oraz 2+1/5 Poziomu do wszystkich Cech."
     },
     {
      "id": "p66-l12-3-2",
      "name": "Bestialska Siła",
      "text": "Bestialska Siła – na początku walki wykonujesz rzut na „Sztukę Przetrwania”. Nie będąc w formie zwierzęcej, otrzymujesz +1/20 STA obrażeń do ataków podstawowych na tyle tur, ile stopni sukcesu osiągnąłeś w teście."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p66-l17-4-0",
      "name": "Instynkt Stadny",
      "text": "Instynkt Stadny – zadawanie obrażeń przez twojego towarzysza [nie w czasie] generuje Barbarzyńcy 1 punkt Gniewu. Wymaga przebywania w zwierzęcych formie."
     },
     {
      "id": "p66-l17-4-1",
      "name": "Flankowanie",
      "text": "Flankowanie – jeśli ty i twój towarzysz sąsiadujecie z jednym wrogiem, obrażenia zadawane temu wrogowi przez Ciebie i towarzysza zwiększone są o 1. Wymaga nie przebywania w zwierzęcej formie."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p66-l22-5-0",
      "name": "Bratnia Dusza",
      "text": "Bratnia Dusza – uczysz się walczyć jak twój najbliższy kompan. Dostajesz bonus zależny od aktualnie posiadanego typu towarzysza: - Ofensywny – zwiększa zasięg ruchów o +1/+1/+1. Szansa na trafienie krytyczne wzrasta o 3%. - Defensywny – otrzymujesz 1 Pancerza, +4 STA, oraz +5 do szans na wszystkie reakcje. - Przebiegły – zwiększa obrażenia od „Heroicznego Rzutu”, zasięg rzutu i Punkty Przygotowania Postaci o 2. Jeśli wykonasz „Heroiczny Rzut” wraz z strzałem podstawowym towarzysza w jeden cel w swojej turze, zostaje on spętany [jeśli jest odporny na Spętanie, otrzymuje 1d6+2 obrażeń prawdziwych]."
     },
     {
      "id": "p66-l22-5-1",
      "name": "Bohater Ostępów",
      "text": "Bohater Ostępów – możesz wykonywać zdolności „Heroiczny Cios” i „Heroiczny Skok” w formie zwierzęcej. Na początku tury będąc w formie zwierzęcej, generujesz dodatkowe 1 Gniewu."
     }
    ]
   }
  ]
 },
 "Wojownik|Żołnierz Upadłych": {
  "name": "Żołnierz Upadłych",
  "page": 67,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p67-l1-0-0",
      "name": "Moce śmierci",
      "text": "Moce śmierci – zyskujesz dostęp do Czarnej Księgi Śmierci, oraz zdolności „Moc Runiczna” i „Krwawy Pakt”. Zdolności zmniejszające maksymalną Energię, zmniejszają maksymalne Życie."
     },
     {
      "id": "p67-l1-0-1",
      "name": "Rycerz krwi",
      "text": "Rycerz krwi – postać nie może zadać obrażeń krytycznych w przytomne cele. Zamiast tego, nakłada na cel efekt „Krwawienia”, który zada na początku 2 kolejnych tur celu 1d4+1+1/10 poziomu obrażeń prawdziwych. Jeśli miałbyś zadać 200% obrażeń krytycznych, zwiększasz kostkę obrażeń krwawienia [z d4 do d6]."
     },
     {
      "id": "p67-l1-0-2",
      "name": "+4 SPT, +2 STA",
      "text": "+4 SPT, +2 STA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p67-l4-1-0",
      "name": "Łaknące Ostrze",
      "text": "Łaknące Ostrze – wartość leczenia „Zwycięskiego zrywu” wzrasta do 1d4+1/20 SPT. Efekt nie jest tracony przy chybieniu. Zabójstwo wroga powoduje dodatkowe użycie efektu."
     },
     {
      "id": "p67-l4-1-1",
      "name": "Nieuchronna Śmierć",
      "text": "Nieuchronna Śmierć – możesz wykonać darmowy atak okazji, kosztem zyskania 1d4 Szaleństwa. Efekt może wystąpić raz na 4 tury. Jeśli posiadasz więcej niż 75 Szaleństwa, efektu można użyć raz na turę, a szansa na trafienie krytyczne takiego ataku zwiększa się o 3%."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p67-l9-2-0",
      "name": "Echo umarłych",
      "text": "Echo umarłych – podczas użycia zdolności typu „Okrzyk”, możesz dopłacić 2 punkty Mocy Runicznej, aby podwoić jego zasięg. Dodatkowo, okrzyk aktywuje się ponownie w następnej turze [efekt powtórny (1)]."
     },
     {
      "id": "p67-l9-2-1",
      "name": "W objęciach śmierci",
      "text": "W objęciach śmierci – zamiast Gniewu, możesz podtrzymywać „Ostatni Bastion” kosztem 2 Mocy Runicznej i zyskania 1d4 Szaleństwa. Efektu można użyć (1+1/25 Szaleństwa) razy w ciągu dnia."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p67-l14-3-0",
      "name": "Zmarły Czempion",
      "text": "Zmarły Czempion – jeśli posiadasz talent „Władca Śmierci”, zyskujesz zdolności „Cios Krzyżowca”, „Konsekracja” z Księgi Pomsty Paladyna oraz „Unicestwienie” z Czarnej Księgi Śmierci. Możesz zyskać te bonusy do zdolności Rycerza Śmierci, które pochodzą z wyboru Mocy Krwi. Jeśli posiadasz inny talent poziomu 10, „Krwawienie” trwa o jedną turę dłużej."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p67-l19-4-0",
      "name": "Odrzucenie śmiertelności",
      "text": "Odrzucenie śmiertelności – postać staje się Nieumarła. Zyskuje zdolności rasowe „Wola Nieumarłego” i „Przegniły Umysł”, a maksymalne Życie wzrasta o 3+1/10 Szaleństwa, traci jednak bonus rasowy według tabeli."
     },
     {
      "id": "p67-l19-4-1",
      "name": "Granica Poczytalności",
      "text": "Granica Poczytalności – kiedy poziom Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie zwiększa się powyżej tego poziomu. Zamiast tego, kiedy masz otrzymać Szaleństwo, otrzymujesz 3 obrażenia prawdziwe za każdy nadliczbowy punkt Szaleństwa."
     },
     {
      "id": "p67-l19-4-2",
      "name": "Krwotok",
      "text": "Krwotok – zwiększa kostkę obrażeń „Krwawienia” [z d4 do d6, z d6 do d8]. Możesz jako akcja darmowa pochłonąć wszystkie efekty „Krwawienia” i odzyskać 1d6+2 Życia za każdy."
     },
     {
      "id": "p67-l19-4-3",
      "name": "Kontrola Posoki",
      "text": "Kontrola Posoki – koszt Życia zdolności zmniejsza się o 1. Zwiększa Ducha (SPT) o 4."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p67-l22-5-0",
      "name": "Mistrz Krwi",
      "text": "Mistrz Krwi – zyskujesz dostęp do 1 i 2 kręgu Księgi Krwi oraz 3 PU do wydania z tej księgi. Dostajesz jeden z talentów z tej księgi: „Pole Krwi”, „Lepka Krew” lub „Krwawa Globulka”."
     },
     {
      "id": "p67-l22-5-1",
      "name": "Awatar Potępienia",
      "text": "Awatar Potępienia – wszyscy nieprzytomni wrogowie w zasięgu 5j. od ciebie otrzymują na koniec twojej tury 1d6+1/20 SPT obrażeń. Jeśli od tego efektu zginie przynajmniej 1 wróg, możesz wykonać natychmiast zdolność ofensywną o czasie rzucania 0,5 tury, a twój Próg Obłędu zwiększa się o 1 (maksymalnie 25)."
     }
    ]
   }
  ]
 },
 "Wojownik|Pieśniarz Bitewny": {
  "name": "Pieśniarz Bitewny",
  "page": 68,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p68-l1-0-0",
      "name": "Wojenna Pieśń",
      "text": "Wojenna Pieśń – podczas użycia zdolności typu „Okrzyk”, możesz wywołać dodatkowe efekty:\n• Przywracasz 1 celowi 1d4+1 Życia\n• Przywracasz 1 celowi 1 Energii/Gniewu\n• Zadajesz 1 celowi 1d4 obrażeń przebijających\nNie możesz być celem tych efektów. Zasięg efektu jest równy okrzykowi. Jeśli efekt wywołany jest czymś innym niż okrzyk, zasięg wynosi 6 j."
     },
     {
      "id": "p68-l1-0-1",
      "name": "Bitewny Rytm",
      "text": "Bitewny Rytm – możesz użyć akcji „Skupienie” obejmując jednocześnie sojusznicze istoty w zasięgu 1/10 CHA j. Jest to akcja typu „inne”, zajmuje 0,5 tury i ma szansę równą „Odgrywanie i Występy”+10."
     },
     {
      "id": "p68-l1-0-2",
      "name": "Ciężka muzyka, nie pancerz",
      "text": "Ciężka muzyka, nie pancerz – tracisz dostęp do pancerzy płytowych. Otrzymujesz 2 Maksymalnego Triumfu i „Odgrywanie i Występy (1 i 2)”."
     },
     {
      "id": "p68-l1-0-3",
      "name": "+4 CHA, +2 WS",
      "text": "+4 CHA, +2 WS"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p68-l3-1-0",
      "name": "Chórzysta",
      "text": "Chórzysta – jeśli nie korzystasz z instrumentu podczas walki, zasięg twoich Okrzyków zwiększa się o 4j. Gdy aktywujesz „Wojenną Pieśń”, możesz dopłacić 2 Gniewu by objąć 2 dodatkowe istoty."
     },
     {
      "id": "p68-l3-1-1",
      "name": "Instrumentalista",
      "text": "Instrumentalista – możesz korzystać z instrumentów jako broni [instrumenty powyżej 70cm można używać jako broń dwuręczna]. Jeśli korzystasz z instrumentu, na początku walki rzuć na „Odgrywanie i Występy”, Za każde 2 stopnie sukcesu otrzymujesz 0,5 tury do wykorzystania w walce [raz na turę]. Efekty „Wojennej Pieśni” zwiększają się o 1/20 CHA."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p68-l7-2-0",
      "name": "Mocny Akord",
      "text": "Mocny Akord – kosztem 1 Triumfu, możesz zmniejszyć koszt kolejnego wzmocnienia ataku o 3 Gniewu i zwiększyć obrażenia tego ataku o 1."
     },
     {
      "id": "p68-l7-2-1",
      "name": "Ogłuszające nuty",
      "text": "Ogłuszające nuty – wywołujesz Ogłuszenie (10) u wybranego celu. Można użyć raz na 3 tury. [typ: okrzyk, czas rzucania: darmowe, koszt: 2 Triumfu, Szansa: Odgrywanie i Występy + 10]"
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p68-l11-3-0",
      "name": "Bardowska Inspiracja",
      "text": "Bardowska Inspiracja – za 1 Punkt Przygotowania i 1h czasu, możesz zainspirować sojuszników. Rzuć na „Odgrywanie i Występy”. Za każdy stopień sukcesu, sojusznicy otrzymują 1 bonus +10 do szans na dowolny test na 24h [można użyć 1 bonusu na akcję, po rzucie]."
     },
     {
      "id": "p68-l11-3-1",
      "name": "Triumfalny zryw",
      "text": "Triumfalny zryw – utrata przytomności wroga regeneruje 1 Triumfu i aktywuje „Wojenną Pieśń”. Może aktywować się raz na turę."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p68-l17-4-0",
      "name": "Godna Prezencja",
      "text": "Godna Prezencja – jeśli nie korzystasz z żadnego elementu pancerza lekkiego, otrzymujesz +10 CHA."
     },
     {
      "id": "p68-l17-4-1",
      "name": "Pieśń Potęgi",
      "text": "Pieśń Potęgi – otrzymujesz dodatkowe użycie „Wojennej Pieśni” do wyboru: zwiększasz trafienie krytyczne celu o 3 do końca jego następnej tury."
     },
     {
      "id": "p68-l17-4-2",
      "name": "Wzmacniająca Pieśń -",
      "text": "Wzmacniająca Pieśń -– otrzymujesz dodatkowe użycie „Wojennej Pieśni” do wyboru: zwiększasz kolejne obrażenia zadane przez cel o 1."
     },
     {
      "id": "p68-l17-4-3",
      "name": "Wirtuoz",
      "text": "Wirtuoz – rzut w zakresie trafienia krytycznego na „Odgrywanie i Występy” aktywuje „Wojenną Pieśń”. Podwaja zarobki z twoich występów."
     },
     {
      "id": "p68-l17-4-4",
      "name": "Dźwięczna tarcza",
      "text": "Dźwięczna tarcza – Blok aktywuje „Wojenną Pieśń”. Szansa na blok zwiększa się o 1+1/20 CHA."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p68-l21-5-0",
      "name": "Oniemiające Solo",
      "text": "Oniemiające Solo – wszyscy wrogowie wykonują rzut na „Koncentrację”. Jeśli nie zdadzą, w najbliższej turze będą zbliżać się do pieśniarza, nie wykonując żadnych akcji ofensywnych. Wszyscy sojusznicy w zasięgu zostają objęci jednym, wybranym efektem „Wojennej Pieśni”. Można użyć raz na godzinę. [Typ: okrzyk, czas rzucania: 1 tura, Koszt: 4 Triumfu, Zasięg: 3+1/10 CHA, Szansa: „Odgrywanie i Występy”]"
     }
    ]
   }
  ]
 },
 "Wojownik|Zwojownik": {
  "name": "Zwojownik",
  "page": 69,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p69-l1-0-0",
      "name": "Pióro silniejsze od miecza",
      "text": "Pióro silniejsze od miecza – otrzymujesz dostęp do Księgi Inskrypcji oraz 4 PU do wydania na jej zawartość. Tracisz jednak dostęp do pancerzy ciężkich."
     },
     {
      "id": "p69-l1-0-1",
      "name": "Kompetencje na piśmie",
      "text": "Kompetencje na piśmie – obok Gniewu, zyskujesz również zasoby Energii. Twoja Energia jest równa 5+1/5 poziomu+1/10 SPT. Możesz wykupywać zdolności zdolności 1-wszego Kręgu Maga. Nie możesz jednak dowolnie ich używać, a jedynie tworzyć zwoje na ich podstawie."
     },
     {
      "id": "p69-l1-0-2",
      "name": "Zasób wiedzy",
      "text": "Zasób wiedzy – Zwojownik może wykonywać zwoje o łącznej wartości 1/10 INT + 1/5 poziomu Pyłu Magicznego dziennie, bez zużycia Pyłu."
     },
     {
      "id": "p69-l1-0-3",
      "name": "+4 CHA, +2 STA",
      "text": "+4 CHA, +2 STA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p69-l4-1-0",
      "name": "Pisarz zawodowy",
      "text": "Pisarz zawodowy – skraca czas potrzebny na spisywanie zwojów do 20 min. Twoja Inteligencja rośnie o 5+1/5 STR."
     },
     {
      "id": "p69-l4-1-1",
      "name": "Gniewne czary",
      "text": "Gniewne czary – Zwojownik może rzucać zaklęcia ze zwojów zarówno za pomocą Energii jak i Gniewu. Zdolność rzucona z uzyciem co najmniej 1 Gniewu, ma szansę na sukces zwiększoną o 10. Zadanie obrażeń za pomocą zwoju generuje 1 Gniewu."
     },
     {
      "id": "p69-l4-1-2",
      "name": "+2 SPT",
      "text": "+2 SPT"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p69-l7-2-0",
      "name": "Pisarskie oświecenie",
      "text": "Pisarskie oświecenie – otrzymujesz dostęp do I i II Kręgu Księgi Światła Kapłana i 2 PU do wydania w ich obrębie. Nie możesz jednak dowolnie ich używać, a jedynie tworzyć zwoje na ich podstawie. Dodatkowo otrzymujesz +2 SPT."
     },
     {
      "id": "p69-l7-2-1",
      "name": "Kaligraficzna równowaga",
      "text": "Kaligraficzna równowaga – otrzymujesz dostęp do I i II Kręgu Księgi Równowagi Druida i 2 PU do wydania w ich obrębie. Nie możesz jednak dowolnie ich używać, a jedynie tworzyć zwoje na ich podstawie. Dodatkowo otrzymujesz +2 STA."
     },
     {
      "id": "p69-l7-2-2",
      "name": "Mroczne natchnienie",
      "text": "Mroczne natchnienie – otrzymujesz dostęp do I i II Kręgu Księgi Cierpienia Czarnoksiężnika i 2 PU do wydania w ich obrębie. Nie możesz jednak dowolnie ich używać, a jedynie tworzyć zwoje na ich podstawie. Dodatkowo otrzymujesz +2 INT."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p69-l12-3-0",
      "name": "Szybki zwój",
      "text": "Szybki zwój – jeżeli zwojownik w ciągu tury zużył łącznie co najmniej 5 Gniewu lub Energii, czas rzucania kolejnego zwoju w tej lub kolejnej turze zmiejsza się o 0,5 tury."
     },
     {
      "id": "p69-l12-3-1",
      "name": "Magia i miecz",
      "text": "Magia i miecz – po zadaniu przeciwnikowi obrażeń za pomocą ataku podstawowego, szansa na trafienie go za pomocą zdolności ze zwoju zwiększa się o 15. Zadanie przeciwnikowi obrażeń za pomocą zwoju, zwiększa szansę na trafienie atakiem podstawowym o 15, do końca twojej kolejnej tury. Kumuluje się do 2 razy."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p69-l18-4-0",
      "name": "Ciało i Umysł",
      "text": "Ciało i Umysł – rzucenie zdolności ze zwoju zwiększa szansę na trafienie krytyczne o 4% na 2 tury. Trafienie Krytyczne zmniejsza koszt użycia kolejnego zwoju o 1 Energii. Oba efekty nie kumulują się."
     },
     {
      "id": "p69-l18-4-1",
      "name": "Magiczny Okrzyk",
      "text": "Magiczny Okrzyk – podczas wykonywania Okrzyku, Zwojownik może dopłacić 2 Kondycji, aby przywrócić 1d4+1 Energii sobie i swoim sojusznikom w zasięgu 2+1/10 CHA."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p69-l22-5-0",
      "name": "Heroiczny Zwój",
      "text": "Heroiczny Zwój – podczas używania „Heroicznego Rzutu” możesz rzucić przygotowanym zwojem. Bazowe obrażenia takiego zwoju wynoszą 1d4+1/10 INT. Po trafieniu przeciwnika, aktywuje się zdolność na nim zapisana, obierając za cel trafioną istotę."
     },
     {
      "id": "p69-l22-5-1",
      "name": "Ulepszona Formuła",
      "text": "Ulepszona Formuła – zdolności używane za pomocą twoich zwojów mogą zadawać obrażenia krytyczne."
     }
    ]
   }
  ]
 },
 "Wojownik|Technologiczna Piechota": {
  "name": "Technologiczna Piechota",
  "page": 70,
  "className": "Wojownik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p70-l1-0-0",
      "name": "Podstawy Technologii",
      "text": "Podstawy Technologii – otrzymujesz dostęp do Księgi Inżynierii Ogólnej i Księgi Fortyfikacji majstra. Zyskujesz zdolność „Złom” oraz 2 PU do wydania na zawartość tych ksiąg."
     },
     {
      "id": "p70-l1-0-1",
      "name": "Technologiczne Bronie",
      "text": "Technologiczne Bronie – możesz zmodyfikować posiadaną przez Ciebie broń, by jej przeliczniki obrażeń liczone były z INT, zamiast bazowej cechy. Koszt to 1 Punkt Przygotowania, 30 minut czasu i części mechaniczne warte 10 srebra. Tylko Technologiczna Piechota może korzystać z tej broni."
     },
     {
      "id": "p70-l1-0-2",
      "name": "Zasilanie",
      "text": "Zasilanie – obok Gniewu, zyskujesz również zasoby Energii. Twoja Energia jest równa 5+1/5 poziomu+1/10 INT."
     },
     {
      "id": "p70-l1-0-3",
      "name": "+4 INT, +2 CHA",
      "text": "+4 INT, +2 CHA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p70-l4-1-0",
      "name": "Megafon",
      "text": "Megafon – zwiększa zasięg okrzyków o 1/10 INT j. Raz na dzień, możesz jako pewna akcja darmowa zużyć 2 Złomu i wygenerować 1+1/20 INT Triumfu."
     },
     {
      "id": "p70-l4-1-1",
      "name": "Obuwie Odrzutowe",
      "text": "Obuwie Odrzutowe – otrzymujesz „Projekt: Rakietowe Buty” z Księgi Technologii. Nosząc Rakietowe Buty, możesz raz na godzinę wykonać darmową akcję „Ruch”."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p70-l8-2-0",
      "name": "Pole Magnetyczne",
      "text": "Pole Magnetyczne – zdolność „Pole Prowokujące” nie pozwala istotom z wbudowanymi elementami metalowymi lub w pancerzu lekkim/płytowym oddalić się od wojownika dalej niż 3+1/20 INT j. w najbliższej turze [nawet jeśli nie zostały objęte Prowokacją]. Jeśli to wojownik wyjdzie z zasięgu, efekt znika."
     },
     {
      "id": "p70-l8-2-1",
      "name": "Przyciągnięcie Magnetyczne",
      "text": "Przyciągnięcie Magnetyczne – możesz przyciągnąć do siebie istotę z wbudowanymi elementami metalowymi lub w pancerzu lekkim/płytowym w zasięgu 4+1/10 INT. Wykonujesz przeciwstawny test „Majsterkowanie” +10, przeciw „Wytrzymałości” celu – cel zostaje przyciągnięty o 1 j. za każde 2 stopnie przewagi w teście. [typ: „inne”’; czas rzucania: 0,5 tury; Koszt: 2 Energii]"
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p70-l14-3-0",
      "name": "Mech-pancerz",
      "text": "Mech-pancerz – możesz skonstruować pancerz do którego jesteś w stanie wsiadać, dalej mogąc korzystać z przedmiotów i zdolności. Pancerz posiada INT Życia i 4 Pancerza i będzie przyjmował za Ciebie obrażenia. Dopóki jesteś w pancerzu, wszystkie przeliczniki z Siły (STR) zmienione są na Inteligencję (INT). Jeśli Życie Pancerza osiągnie 0 lub niżej, tracisz zdolność podejmowania akcji, poza wyjściem z Pancerza. Wejście i wyjście z Pancerza zajmuje 1 turę. Jeśli Pancerz otrzyma obrażenia, które sprawią, że jego Życie spadnie do przeciwności jego maksymalnego Życia, wybucha, zostając całkowicie zniszczony i zadając 2d12+4 obrażeń prawdziwych natychmiastowych w zasięgu 3 j. Koszt budowy to 10 żelaza, części o wartości 6 złota, oraz 2 Punkty Przygotowania. Konstrukcja Pancerza zajmuje 6h. Naprawa wymaga 1 Złomu i 10 minut czasu za każde brakujące 10 Życia Pancerza."
     },
     {
      "id": "p70-l14-3-1",
      "name": "+1 poziom umiejętności podst. „Majsterkowanie”",
      "text": "+1 poziom umiejętności podst. „Majsterkowanie”"
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p70-l17-4-0",
      "name": "Zamykana Kabina",
      "text": "Zamykana Kabina – przebywając w Mech-Pancerzu, jesteś chroniony od warunków atmosferycznych i posiadasz zapas tlenu na 24h."
     },
     {
      "id": "p70-l17-4-1",
      "name": "Wspomaganie",
      "text": "Wspomaganie – przebywając w Mech-Pancerzu, Obciążenie zwiększa się o 4 j. Jeśli korzystasz z „Projektu: Rakietowe Buty” w Mech-Pancerzu, pierwsze 5 minut lotu dziennie nie zużywa paliwa."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p70-l21-5-0",
      "name": "Magnetyczny chwyt",
      "text": "Magnetyczny chwyt – ignorujesz efekt rzutu 96-97 na akcji „atak”. Otrzymujesz bonus +10 do akcji „Rozbrojenie”. Możesz przyciągać do swojej ręki i podnosić metalowe przedmioty w odległości 3 j."
     },
     {
      "id": "p70-l21-5-1",
      "name": "Magnetyczna tarcza",
      "text": "Magnetyczna tarcza – możesz użyć „Bloku” wobec akcji wykonanych w cele przyległe do Ciebie. [max. 2 razy na kolejkę inicjatywy]"
     }
    ]
   }
  ]
 },
 "Paladyn|Rycerz Srebrnej Dłoni": {
  "name": "Rycerz Srebrnej Dłoni",
  "page": 71,
  "className": "Paladyn",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p71-l1-0-0",
      "name": "Wojownik Sprawiedliwości",
      "text": "Wojownik Sprawiedliwości – obrażenia ataków podstawowych wymierzane wobec Nieumarłych, Demonów i Istot Pustki są zwiększone o 1/10 SPT. Dodatkowo, jeśli w czasie sesji zadałeś ostateczny cios przynajmniej jednemu z przeciwników któregoś z tych typów, otrzymujesz dodatkowo 20 Punktów Doświadczenia na jej koniec."
     },
     {
      "id": "p71-l1-0-1",
      "name": "Spowiednik",
      "text": "Spowiednik – Paladyn może uwalniać siebie lub innych od ciężaru spoczywającego na duszy. Za 10 Punktów Doświadczenia (spowiadanego) może obniżyć jego Szaleństwo o 4+1d4."
     },
     {
      "id": "p71-l1-0-2",
      "name": "+2 SPT, +2 STA",
      "text": "+2 SPT, +2 STA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p71-l4-1-0",
      "name": "Błogosławieni Pokorni",
      "text": "Błogosławieni Pokorni – wszystkie twoje Cechy spadają o 1. Kiedy awansujesz na poziom 8, otrzymasz jednorazowo dodatkowe 3 PU."
     },
     {
      "id": "p71-l4-1-1",
      "name": "Wiara nad nauką",
      "text": "Wiara nad nauką – zmniejsza twój Przelicznik Doświadczenia o 5%. Zyskujesz dostęp do zdolności pierwszego Kręgu z ksiąg Światła i Dyscypliny Kapłana."
     },
     {
      "id": "p71-l4-1-2",
      "name": "Aura Czystości",
      "text": "Aura Czystości – Szansa na sukces akcji ofensywnych każdego towarzysza Paladyna, który nie posiada punktów Szaleństwa, rośnie o 5."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p71-l7-2-0",
      "name": "Przyjaciel w Wierze",
      "text": "Przyjaciel w Wierze – kiedy jeden z twoich Sojuszników ma otrzymać punkty Szaleństwa, możesz obniżyć ilość otrzymanych przez niego punktów Szaleństwa o 1d4. Jest to darmowa reakcja, którą możesz wykonać raz na turę."
     },
     {
      "id": "p71-l7-2-1",
      "name": "+3 SPT, +2 STA",
      "text": "+3 SPT, +2 STA"
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p71-l11-3-0",
      "name": "Wzór Cnót",
      "text": "Wzór Cnót – jeśli Paladyn nie posiada żadnych punktów Szaleństwa, szansa na sukces jego akcji wzrasta o 5, a jego szansa na trafienie krytyczne rośnie o 2%."
     },
     {
      "id": "p71-l11-3-1",
      "name": "Ciężar Sprawiedliwości",
      "text": "Ciężar Sprawiedliwości – zmniejsza Pancerz o 1. Możesz używać jednocześnie broni dwuręcznej i tarczy. Trafienie wroga atakiem podstawowym lub szarżą (nawet jeśli atak został zniweczony reakcją), zwiększa twoją szansę na blok o 7 do początku twojej następnej tury."
     },
     {
      "id": "p71-l11-3-2",
      "name": "Sprawiedliwość i Pomsta",
      "text": "Sprawiedliwość i Pomsta – kiedy w promieniu 10j. umiera lub wygnany zostaje Nieumarły, Demon lub Istota Pustki, Paladyn regeneruje 1 punkt Energii. Szansa na trafienie krytyczne wobec powyższych typów istot rośnie o 5%."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p71-l16-4-0",
      "name": "Przysięga Srebrnej Dłoni (zadanie)",
      "text": "Przysięga Srebrnej Dłoni (zadanie) Zadanie (!): Udaj się do Sanktuarium Nadziei Światła i złóż uroczyste śluby. Nagroda(?): Uzyskujesz dostęp do wszystkich zdolności 3 Kręgu Paladyna. Dodatkowo otrzymujesz 3 PU."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p71-l22-5-0",
      "name": "Boska Zemsta",
      "text": "Boska Zemsta – zwiększa obrażenia zadawane przez twoje ataki podstawowe o 1. Szansa na sukces akcji przeciwko wszystkim Nieumarłym, Demonom i Istotom Pustki rośnie o 7. Kiedy zadajesz atak podstawowy Nieumarłemu, Istocie Pustki lub Demonowi, twoje rzuty na szansę o wartościach: 11, 22, 33, 44, 55, 66, 77 i 88 powodują możliwość zadania kolejnego ataku podstawowego jako akcji darmowej."
     },
     {
      "id": "p71-l22-5-1",
      "name": "Poszukiwanie Srebrnej Dłoni (zadanie) Zadanie (!): Odnajdź Srebrną Dłoń Tyra. Nagroda(?): Wybierz 1 z poniższych mądrości: o Odwaga Tyra",
      "text": "Poszukiwanie Srebrnej Dłoni (zadanie) Zadanie (!): Odnajdź Srebrną Dłoń Tyra. Nagroda(?): Wybierz 1 z poniższych mądrości: o Odwaga Tyra– nie utracisz przytomności poniżej 0 punktów Życia. o Poświęcenie Tyra – kiedy jeden z twoich sprzymierzeńców (w zasięgu do 5+1/20 SPT j.) otrzymuje obrażenia (po redukcji przez Pancerz), możesz je przekierować na siebie (jako obrażenia prawdziwe, darmowa reakcja raz na turę), jednak zmniejszone o 1 punkt; o Niezachwianie Tyra – automatycznie zdajesz wszystkie testy na Szaleństwo. Zwiększasz swojego Ducha (SPT) o 12. o Światło Tyra – co trzy ataki podstawowe, które nie zadały obrażeń krytycznych (cios musiał być wyprowadzony, ale nie być w zakresie trafienia krytycznego lub pozostał bez skutku przez akcje reakcji / blok przeciwnika), twój następny atak podstawowy zada 1+1/10 SPT dodatkowych obrażeń i przywróci Ci 2 punkt Energii [nawet jeśli chybisz]. Efekt może wystąpić nie częściej niż raz na 3 tury."
     }
    ]
   }
  ]
 },
 "Paladyn|Łamacz Zaklęć": {
  "name": "Łamacz Zaklęć",
  "page": 73,
  "className": "Paladyn",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p73-l1-0-0",
      "name": "Łowca Magów",
      "text": "Łowca Magów – zwiększa Percepcję (PER) o 5. Rozpoczynasz z umiejętnością „Wyczucie Aury (2)”."
     },
     {
      "id": "p73-l1-0-1",
      "name": "Spalanie Energii",
      "text": "Spalanie Energii – twoje ataki podstawowe niszczą 2 punkty Energii trafionemu celowi."
     },
     {
      "id": "p73-l1-0-2",
      "name": "Ochrona od Magii",
      "text": "Ochrona od Magii – możesz zwiększyć Odporność na Magię celu w zasięgu do 8+1/10 SPT j. o wartość równą 1d4-1+1/15 INT. Efekt działa do początku kolejnej tury Paladyna. Czas rzucania tej akcji to 0,5 tury, jej koszt to 2 Energii, a szansa na sukces wynosi UM+10. Można użyć na sobie."
     },
     {
      "id": "p73-l1-0-3",
      "name": "+2 INT, +2 STA",
      "text": "+2 INT, +2 STA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p73-l4-1-0",
      "name": "Rozproszenie Magii",
      "text": "Rozproszenie Magii – otrzymujesz zdolność „Oczyszczenie”. Umożliwia użycie zdolności na wrogu, co powoduje zadanie mu obrażeń prawdziwych o wartości uzdrowienia, jak również może (ocenia Mistrz Gry) powodować usunięcie z celu 1 pozytywnego efektu magicznego."
     },
     {
      "id": "p73-l4-1-1",
      "name": "Zakłócający Cios",
      "text": "Zakłócający Cios – jako akcja darmowa możesz wzmocnić swój kolejny „Cios Krzyżowca” tak, by spowodował on u istoty, która otrzymała od niego obrażenia, rzut na „Koncentrację” z bonusem +10 - jeśli go nie zda, cel zostaje wyciszony na 1 turę. Efektu można użyć raz na 4 tury."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p73-l9-2-0",
      "name": "Znajomość wroga",
      "text": "Znajomość wroga – Zyskujesz dostęp do zdolności pierwszego Kręgu z ksiąg Ognia i Magii Tajemnej Maga. Otrzymujesz 3 PU do wydania na zdolności z tych ksiąg."
     },
     {
      "id": "p73-l9-2-1",
      "name": "Tarcza Światła",
      "text": "Tarcza Światła – jeśli używasz tarczy, twoja szansa na blok rośnie o 1+1/15 INT. Zmniejsza koszt użycia „Ochrony od Magii” o 1 Energii."
     },
     {
      "id": "p73-l9-2-2",
      "name": "Strefa Kontroli",
      "text": "Strefa Kontroli – jeśli cel w zasięgu 8+1/10 SPT j. rzuca zdolność, której szansa na sukces liczona jest z UM, możesz przed ukończeniem jego rzucania użyć swojej reakcji, w celu podjęcia próby użycia „Ochrony od Magii” na siebie lub inny cel."
     }
    ]
   },
   {
    "id": "l16-3",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p73-l16-3-0",
      "name": "Pocisk Spalenia Many",
      "text": "Pocisk Spalenia Many – możesz wysłać we wroga pocisk, który po trafieniu zada mu obrażenia prawdziwe o wartości 1d4+1/20 SPT i spali mu tyle samo Energii. [Typ: pocisk, prawdziwe, Obrażenia: 1d4+1/20 SPT, Koszt: 2 Energii, Czas rzucania: 0,5 tury, Zasięg: 8+1/20 PER, Szansa: UM+5]"
     },
     {
      "id": "p73-l16-3-1",
      "name": "Błyskawiczna Ochrona przed Magią",
      "text": "Błyskawiczna Ochrona przed Magią – zwiększa Inteligencję (INT) Łamacza Zaklęć o 4. Kiedy twój atak podstawowy zada obrażenia wrogowi, możesz użyć jednorazowo „Ochrony od Magii” jako akcji darmowej."
     }
    ]
   },
   {
    "id": "l22-4",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p73-l22-4-0",
      "name": "Nieprzenikniona Ochrona",
      "text": "Nieprzenikniona Ochrona – Łamacz Zaklęć zyskuje na stałe 1 punkt Odporności na Magię. Kiedy cel objęty „Ochroną od Magii” otrzymuje obrażenia prawdziwe od zdolności, liczą się one dla niego jako obrażenia przebijające."
     },
     {
      "id": "p73-l22-4-1",
      "name": "Łamiąca Pieczęć",
      "text": "Łamiąca Pieczęć – gdy widoczny przez ciebie wróg w zasięgu 10+1/10 PER j. używa zdolności, której szansa na sukces liczona jest z UM, możesz jako reakcja próbować stłamsić magię w jego rękach, wykonując test przeciwstawny – twoje UM+30, przeciwko jego UM. W przypadku twojej przewagi stopni sukcesu, wróg zużywa całe zasoby oraz czas rzucania, jednak bez żadnego efektu. Jeśli osiągnąłeś przynajmniej 5 stopni sukcesu w tym teście, refundujesz reakcję, a cel otrzyma karę do UM o wysokości -20 na 3 tury. Reakcji można użyć raz na 5 tur, kosztem 4 Energii."
     },
     {
      "id": "p73-l22-4-2",
      "name": "Kat Magów",
      "text": "Kat Magów – atak podstawowy, który zadał obrażenia wrogowi (cel otrzymał przynajmniej 1 punkt obrażeń), wywołuje u niego rzut na „Koncentrację” - przy porażce, cel zostaje wyciszony na 1 turę. Jeśli atak wzmocniony był „Zakłócającym Ciosem”, szansa na sukces zdania tego testu na „Koncentrację” spada o 20 (cel nie wykonuje jednak osobnego rzutu dyktowanego „Zakłócającym Ciosem”)."
     }
    ]
   }
  ]
 },
 "Paladyn|Kleryk Kuźni": {
  "name": "Kleryk Kuźni",
  "page": 74,
  "className": "Paladyn",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p74-l1-0-0",
      "name": "Broń Duszy",
      "text": "Broń Duszy – rozpoczynając grę Paladyn wybiera jedną z wyjątkowych broni."
     },
     {
      "id": "p74-l1-0-1",
      "name": "Dary Kuźni",
      "text": "Dary Kuźni – Kleryk kuźni ma możliwość wzmocnienia przedmiotów swoich i sojuszników (według tabeli). Kiedy Kleryk awansuje na kolejny poziom, ma możliwość wymiany jednego znanego Wzmocnienia na inne dostępne. Wzmocnienie przedmiotu wymaga przebywania w Kuźni przez określony czas [podany przy opisie wzmocnienia]. Otrzymuje dodatkowo wzmocnienie „Kowal”, które nie wlicza się do limitu z tabeli. Nie można wielokrotnie wzmocnić jednego przedmiotu."
     },
     {
      "id": "p74-l1-0-2",
      "name": "+3 STR lub +3 PER",
      "text": "+3 STR lub +3 PER"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p74-l4-1-0",
      "name": "Walka oburącz",
      "text": "Walka oburącz – jeśli używasz dwóch broni jednoręcznych, po wykonaniu ataku jedną z nich, możesz wykonać atak drugą z nich jako darmową akcję. Dodatkowy atak może wystąpić raz na turę. Dodatkowo zwiększa WS o 3."
     },
     {
      "id": "p74-l4-1-1",
      "name": "Wewnętrzny Ogień",
      "text": "Wewnętrzny Ogień – możesz wykorzystać pokłady swojej wewnętrznej siły, by przywrócić sobie część utraconej żywotności. Raz na godzinę, możesz jako darmową akcję przywrócić sobie 1d6+1/5 poziomu Życia."
     },
     {
      "id": "p74-l4-1-2",
      "name": "Inżynier",
      "text": "Inżynier – zyskujesz dostęp do Księgi Technologii. Otrzymujesz za darmo zdolność „Majster” oraz 4 PU do wydania na projekty z tejże Księgi."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p74-l9-2-0",
      "name": "Ogień Kuźni",
      "text": "Ogień Kuźni – otrzymujesz dostęp do 1-wszego i 2-giego Kręgu Księgi Ognia Maga. Zyskujesz 2 PU do wydania na zdolności z tej Księgi. Modyfikatory obrażeń dla zdolności z tej księgi zmieniają się na przeliczniki z Charyzmy [zamiast Inteligencji]."
     },
     {
      "id": "p74-l9-2-1",
      "name": "Święty Kuźni",
      "text": "Święty Kuźni – jeśli trafiłeś atakiem lub strzałem podstawowym wroga, możesz rzucić na sojusznika [nie siebie] zdolność o czasie rzucania 1 tury jako akcję darmową. Może wystąpić raz na turę."
     },
     {
      "id": "p74-l9-2-2",
      "name": "Roztapiające ataki",
      "text": "Roztapiające ataki – trafienia krytyczne ataków i strzałów podstawowych Kleryka zadają obrażenia prawdziwe. Zwiększa szansę na trafienie krytyczne Kleryka o 3%."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p74-l13-3-0",
      "name": "Boski Kowal",
      "text": "Boski Kowal – każda istota, która dzierży jeden ze Wzmocnionych przez Ciebie przedmiotów, ma możliwość osłonięcia się mocą Kleryka. Kiedy istota otrzymuje obrażenia, może wybrać, by otrzymać jedynie ich połowę [decyzja może być podjęta po poznaniu wartości obrażeń]. Efekt może wystąpić raz na godzinę na cel."
     },
     {
      "id": "p74-l13-3-1",
      "name": "Cierpliwość i Skupienie",
      "text": "Cierpliwość i Skupienie – kiedy zdajesz z sukcesem test na „Koncentrację”, regenerujesz 3 punkty Życia i 2 punkty Energii."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p74-l18-4-0",
      "name": "Dar Kuźni",
      "text": "Dar Kuźni – jeśli masz wykupioną zdolność „Dar Królów”, zostajesz nią również pasywnie objęty. Dodatkowo, jeśli używasz „Daru Królów”, by wzmocnić sojusznika dzierżącego jeden ze wzmocnionych przez Ciebie przedmiotów, wszyscy inni sojusznicy dzierżący Wzmocnione przedmioty zostają nim objęci (wersją podstawową zdolności „Dar Królów”)."
     },
     {
      "id": "p74-l18-4-1",
      "name": "Golem Kuźni",
      "text": "Golem Kuźni – możesz wykuć potężnego Golema. Wykucie zajmuje 12 godzin i wymaga surowców o koszcie 15 złotych monet. Możesz kontrolować na raz maksymalnie 1 Golema."
     }
    ]
   }
  ]
 },
 "Paladyn|Słońcowierca": {
  "name": "Słońcowierca",
  "page": 75,
  "className": "Paladyn",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p75-l1-0-0",
      "name": "Hołd Matce Naturze",
      "text": "Hołd Matce Naturze – daje Słońcowiercy dostęp do zdolności 1 Kręgu z ksiąg Powietrza, Ognia, Ziemi i Wody Szamana. Otrzymujesz 2 PU do wydania na zdolności z tych Ksiąg."
     },
     {
      "id": "p75-l1-0-1",
      "name": "+2 SPT, +4 INT",
      "text": "+2 SPT, +4 INT"
     }
    ]
   },
   {
    "id": "l6-1",
    "level": 6,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p75-l6-1-0",
      "name": "Dzielna Dusza",
      "text": "Dzielna Dusza – zwiększa Odwagę Paladyna o 20. Zwiększasz odwagę sprzymierzeńców w promieniu 5+1/20 SPT j. o 5+1/20 SPT."
     },
     {
      "id": "p75-l6-1-1",
      "name": "Świetliste Kodo",
      "text": "Świetliste Kodo – zwiększa bonus do zasięgu zapewniany przez „Wierzchowca Krzyżowca” o +1/+2/+3. W czasie, kiedy przebywasz na wierzchowcu, twój Pancerz jest większy o 1."
     }
    ]
   },
   {
    "id": "l11-2",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p75-l11-2-0",
      "name": "Obrońca Ludu",
      "text": "Obrońca Ludu – kiedy zdolność „Obrońca Uciśnionych” jest aktywna, wszystkie zdolności leczące wyprowadzane na Ciebie zwiększą też dodatkowo twój Pancerz o 1 na okres 1 tury [nie kumuluje się]. Dodatkowo wydłuża czas działania „Obrońcy Uciśnionych” o 1 turę."
     },
     {
      "id": "p75-l11-2-1",
      "name": "Pasterz Duchów",
      "text": "Pasterz Duchów – zyskujesz dostęp do zdolności 2 Kręgu wybranej Księgi Żywiołów Szamana. Możesz wybrać jedną z tych zdolności za darmo."
     },
     {
      "id": "p75-l11-2-2",
      "name": "Rycerz Matki Ziemi",
      "text": "Rycerz Matki Ziemi – otrzymujesz dostęp do zdolności 1 i 2 Kręgu z księgi „Odnowienie” Druida. Zyskujesz 2 PU do wydania na zdolności z tejże księgi."
     }
    ]
   },
   {
    "id": "l16-3",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p75-l16-3-0",
      "name": "Słoneczny Wojownik",
      "text": "Słoneczny Wojownik – kiedy Słońce spogląda na Ciebie z Niebios, twoja szansa na sukces wszystkich akcji rośnie o 6, a szansa na trafienie krytyczne wzrasta o 3%."
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p75-l21-4-0",
      "name": "Bezinteresowność",
      "text": "Bezinteresowność – kiedy używasz „ Świętą Ochronę”, obejmuje ona swoim efektem również wybranego sojusznika. Zwiększa Duch (SPT) o 5."
     },
     {
      "id": "p75-l21-4-1",
      "name": "Strażnik Dnia",
      "text": "Strażnik Dnia – kiedy stoisz w świetle dnia, twój Pancerz rośnie o 1, a obrażenia zadawane przez twoje zdolności rosną o 1/20 SPT."
     },
     {
      "id": "p75-l21-4-2",
      "name": "Słoneczny Ruch",
      "text": "Słoneczny Ruch – jeśli w turze przemieściłeś się o przynajmniej 6 j., na jej koniec, twoja szansa na trafienie krytyczne rośnie o 2%. Może się kumulować maksymalnie do 8%, na czas pojedynczej walki. Zwiększa Percepcję (PER) o 5."
     }
    ]
   }
  ]
 },
 "Paladyn|Obrońca": {
  "name": "Obrońca",
  "page": 76,
  "className": "Paladyn",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p76-l1-0-0",
      "name": "„Dar Naaru”",
      "text": "„Dar Naaru” – przywraca celowi w zasięgu 10 j. 1d6+2 Życia. Można użyć trzy razy na dzień, raz na 2 tury, jako darmowej, pewnej akcji „Inne”."
     },
     {
      "id": "p76-l1-0-1",
      "name": "„Gniew Naaru”",
      "text": "„Gniew Naaru” – zadajesz celowi w zasięgu 10 j. 1d6+2 punktów natychmiastowych obrażeń przebijających. Można użyć trzy razy na dzień, raz na 2 tury, jako darmowej, pewnej akcji „Inne”. Jeśli Paladyn otrzymuje jedną z powyższych zdolności ze swojej rasy, nie wybiera już bonusu 1-wszego poziomu tej ścieżki. Zamiast tego na poziomie 1-wszym wybiera jedną z opcji poziomu 7-mego ścieżki."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p76-l3-1-0",
      "name": "Rycerz Naaru",
      "text": "Rycerz Naaru – po użyciu bonusu z 1-wszego poziomu ścieżki, wartość twojego Pancerza, obrażenia jakie zadajesz, jak również wartość leczenia jakie wyprowadzasz rosną o 1 do początku twojej najbliższej tury."
     },
     {
      "id": "p76-l3-1-1",
      "name": "+2 CHA, +2 STA",
      "text": "+2 CHA, +2 STA"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p76-l7-2-0",
      "name": "Wierność w trudach",
      "text": "Wierność w trudach – kiedy jeden z twoich sprzymierzeńców traci przytomność, zyskujesz możliwość użycia jednego z bonusów 1-wszego poziomu, jeden dodatkowy raz obecnego dnia. Efekt może aktywować się maksymalnie 1 raz za danego sojusznika dziennie. Nie liczy się wobec istot przywołanych czy zwierzęcych towarzyszy."
     },
     {
      "id": "p76-l7-2-1",
      "name": "Światłość Moc okazała",
      "text": "Światłość Moc okazała – użycie bonusu 1-wszego poziomu ścieżki, inspiruje twoich sojuszników. Ich pierwsza akcja ofensywna / leczenie w ich najbliższej turze zada lub przywróci o 1 punkt Życia więcej. Wartość dodatkowego uzdrowienia / obrażeń wzrasta o 2 na poziomie 14-tym."
     },
     {
      "id": "p76-l7-2-2",
      "name": "Prowadzące Światło",
      "text": "Prowadzące Światło – po użyciu bonusu 1-wszego poziomu, twoja szansa na sukces akcji ofensywnych i zdolności leczących rośnie o 10 do początku twojej najbliższej tury. Począwszy od poziomu 14-tego zapewnia również dodatkowe 2% szansy na trafienie krytyczne i szansa na sukces reakcji rośnie o 4."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p76-l12-3-0",
      "name": "Naprzeciw Demonom!",
      "text": "Naprzeciw Demonom! – zwiększa pierwszą instancję obrażeń w turze o 1 [bonus podwaja się wobec Demonów]. Raz na 10 minut możesz zredukować instancję obrażeń, którą masz przyjąć Ty lub sojusznik w zasięgu do 10 j. o 2d4+1/15 SPT [3d4+1/10 SPT, jeśli istotą atakującą był Demon i/lub akcja ofensywna ma typ obrażeń \"Fel\"]"
     },
     {
      "id": "p76-l12-3-1",
      "name": "Błogosławiony Oręż",
      "text": "Błogosławiony Oręż – podczas 10 minutowej modlitwy, Paladyn może przelać moc wiary w swoją broń. Na kolejne 24 godziny broń ta zapewnia 6 bonusowych punktów Cech, które Paladyn może dowolnie rozdystrybuować między swoje Cechy [łącznie z BS i WS]. Bonusy nie działają, jeśli bronią posługuje się inna istota."
     },
     {
      "id": "p76-l12-3-2",
      "name": "Księga Modlitw",
      "text": "Księga Modlitw – otrzymujesz pulę 1+1/15 SPT PU, która służyć może do poznania zdolności 1-wszego Kręgu z Ksiąg Światła i Dyscypliny Kapłana. Można wybrać tylko zdolności aktywne. Zdolności z tej puli mogą być wymieniane, wymaga to jednak 1 godziny modlitwy. Począwszy od poziomu 18-tego, pula PU zwiększa się o 2, jak również możesz wybierać zdolności 2-giego Kręgu."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p76-l17-4-0",
      "name": "Czempion Naaru",
      "text": "Czempion Naaru – bonus z Poziomu 1 ścieżki może być użyty dodatkowo 2 razy na dzień."
     },
     {
      "id": "p76-l17-4-1",
      "name": "+2 CHA, +2 SPT",
      "text": "+2 CHA, +2 SPT"
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p76-l22-5-0",
      "name": "Opieka Naaru",
      "text": "Opieka Naaru – kiedy wartość Życia Paladyna spadnie poniżej 0, na koniec aktualnej kolejki inicjatywy pojawia się eteryczna forma Naaru i uzdrawia postać, ustawiając wartość jej życia na 10+1/10 SPT. Jeśli Paladyn jest martwy, zostaje wskrzeszony, a wartość Życia ustawiona jak wyżej. Czas odnowienia efektu zależy od Mistrza Gry i nie informuje on gracza o jego wyniku."
     }
    ]
   }
  ]
 },
 "Paladyn|Smoczy Czempion": {
  "name": "Smoczy Czempion",
  "page": 77,
  "className": "Paladyn",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p77-l1-0-0",
      "name": "„Stado”",
      "text": "„Stado” – wybierz Smocze Stado z tabeli, któremu służysz. Otrzymujesz 1 Smocze Błogosławieństwo postaci wybranego Stada teraz, jak również na poziomach 7-mym, 14-tym, i 21-wszym."
     },
     {
      "id": "p77-l1-0-1",
      "name": "„Uderzenie Aspektu”",
      "text": "„Uderzenie Aspektu” – atak wzmocniony „Ciosem Krzyżowca” (jeśli zadał obrażenia) otrzymuje specjalne wzmocnienie zależne od wybranego przez Ciebie Smoczego Stada (z tabeli)."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p77-l4-1-0",
      "name": "Dziedzictwo Porządku",
      "text": "Dziedzictwo Porządku – zwiększa „Koncentrację”, Odwagę i Umiejętności Magiczne postaci o 5."
     },
     {
      "id": "p77-l4-1-1",
      "name": "+2 Energii",
      "text": "+2 Energii"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p77-l7-2-0",
      "name": "Opiekun leża",
      "text": "Opiekun leża – po użyciu z sukcesem akcji typu Zdolność, postać może dopłacić 2 punkty Kondycji, by uzyskać w tej turze dodatkowe 0,5 tury do zużycia na akcję typu Atak. „Cios Krzyżowca” liczyć się może jako akcja typu Inne."
     },
     {
      "id": "p77-l7-2-1",
      "name": "Łuskowana Egida",
      "text": "Łuskowana Egida – sukces „Parady”, „bloku” lub „Wytrzymałości” zwiększa do końca najbliższej tury postaci jej Pancerz o 1 – kolejne aktywacje efektu w czasie tury nie zapewniają dodatkowego Pancerza, a zamiast tego zwiększają Odporność na Magię o 1 na ten sam okres czasu."
     }
    ]
   },
   {
    "id": "l10-3",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego]:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p77-l10-3-0",
      "name": "Strażnicy Życia [„Cel Życia: Światło”]",
      "text": "Strażnicy Życia [„Cel Życia: Światło”] – zdolności „Święte Światło”, „Obdarowanie Wiarą” i „Oczyszczenie” mogą generować efekty „Uderzenia Aspektu”, jeśli celem jest sojusznik (a nie sam Paladyn). Efekty, które wymagają trafienia krytycznego, aktywują się przy rzuceniu tych zdolności w zakresie krytycznym."
     },
     {
      "id": "p77-l10-3-1",
      "name": "Obrońcy Azeroth [„Cel Życia: Ochrona”]",
      "text": "Obrońcy Azeroth [„Cel Życia: Ochrona”] – efekty „Uderzenia Aspektu” są wywoływane przez aktywację uzdrowienia „Wiernego Obrońcy”. Efekty, które wymagają trafienia krytycznego, aktywują się przy wyrzuceniu na kości wartości uzdrowienia zdolności wartości 2/3 lub większej."
     },
     {
      "id": "p77-l10-3-2",
      "name": "Miecz Smoczych Rodów [„Cel Życia: Pomsta”]",
      "text": "Miecz Smoczych Rodów [„Cel Życia: Pomsta”] – naliczanie bonusu do szansy na trafienie krytyczne z „Mocy Pomsty” zwiększa się do 2% za każde trafienie. Dodatkowo zwiększa limit tego efektu do maksymalnie 8%."
     }
    ]
   },
   {
    "id": "l14-4",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p77-l14-4-0",
      "name": "Świadectwa zeszłych wojen",
      "text": "Świadectwa zeszłych wojen – zwiększa szansę na sukces ataku podstawowego 5, jak również trafienia krytyczne o 3% w walce przeciwko Żywiołakom, Smokom i Demonom."
     },
     {
      "id": "p77-l14-4-1",
      "name": "Pomniejsze Zionięcie",
      "text": "Pomniejsze Zionięcie – wywołujesz podmuch mocy swojego Stada, który zadaje obrażenia wszystkim istotom na obszarze [Typ: pocisk, stożek; Czas rzucania: 0,5 tury; Koszt: 3 Energii; Obrażenia: 2d4+1/15 SPT]. Obrażenia zdolności zwiększają się o 1d4 na poziomie 21-wszym."
     }
    ]
   },
   {
    "id": "l19-5",
    "level": 19,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p77-l19-5-0",
      "name": "Smocze Ołtarze",
      "text": "Smocze Ołtarze – odnajdź i złóż swoją przysięgę przed Aspektem lub innym odpowiednio potężnym smokiem (ocenia Mistrz Gry), by zwiększyć maksymalną Energię i Kondycję o 3, jak również uzyskać jeden z dwóch poniższych bonusów:  Zasłużony Sługa – twoja bliskość do smoczego rodzaju upodobania do niego twoje ciało. Otrzymujesz bonusy rasowe oraz upodabniasz się do jednej wybranej rasy Smoczych Służebników. Jeżeli już nim byłeś, otrzymujesz 3 PU oraz zwiększasz 2 wybrane cechy o 3.  Czempion Porozumienia – spływa na Ciebie część mocy wszystkich Aspektów. Zyskujesz 1 Smocze Błogosławieństwo postaci z każdego ze Smoczych Stad. Kiedy ma aktywować się efekt „Uderzenia Aspektu”, możesz wybrać by aktywować efekt innego Stada niż twoje główne (można aktywować efekt każdego z dodatkowych stad maksymalnie po 1 raz dziennie)."
     }
    ]
   }
  ]
 },
 "Paladyn|Rycerz Śmierci": {
  "name": "Rycerz Śmierci",
  "page": 78,
  "note": "Ścieżka ma szczególne wymagania i może zmieniać poziom początkowy; sprawdź str. 78.",
  "className": "Paladyn",
  "intro": "Rycerz Śmierci to upadły Paladyn, który porzuca łaskę Światłości i wkracza na drogę mroku. Ścieżkę Rycerza Śmierci można wybrać przy tworzeniu postaci (wtedy postać zaczyna od razu na poziomie trzecim). Dodatkowo istnieje możliwość by Paladyn podążający inną ścieżką sprzedał swoją Duszę jakiejś potężnej istocie związanej ze Śmiercią (np. by ta wybawiła go od niechybnej zagłady z rąk wrogów). W takim przypadku, wszystkie bonusy zapewniane przez poprzednią Ścieżkę Paladyna znikają i otrzymuje nowe premie ze Ścieżki poniżej.",
  "milestones": [
   {
    "id": "l3-0",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p78-l3-0-0",
      "name": "Rycerz Śmierci",
      "text": "Rycerz Śmierci – otrzymujesz dostęp do Czarnej Księgi Śmierci. Możesz wykupywać z niej zdolności. Otrzymujesz zdolność „Moc Runiczna” (z tejże księgi) za darmo."
     },
     {
      "id": "p78-l3-0-1",
      "name": "Odrzucenie Światła",
      "text": "Odrzucenie Światła – Rycerz Śmierci traci dostęp do zdolności z księgi Światła. Ewentualne Punkty Umiejętności przeznaczone na zdolności z tego drzewka zostają zwrócone."
     },
     {
      "id": "p78-l3-0-2",
      "name": "Upadły",
      "text": "Upadły – podnosi Siłę (STR) o 3, Żywotność (STA) o 3 i Ducha (SPT) o 3."
     }
    ]
   },
   {
    "id": "l6-1",
    "level": 6,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p78-l6-1-0",
      "name": "Godzina Śmierci",
      "text": "Godzina Śmierci – tracisz jedną zdolność rasową (według tabeli), lecz zyskujesz w zamian zdolność:  „Nieumarły Rycerz” – postać nie żyje. Kiedy obliczasz wartość swojego maksymalnego Życia wybierasz korzystniejszy z poniższych wzorów i podstawiasz nim wartość STA we wzorze na Życie – 2/3 STA + 1/2 SPT lub 2/3 STA + 1/2 STR . Wartość punktów Życia przywracanych Rycerzowi Śmierci przez inne postacie jest obniżona o 1 punkt."
     },
     {
      "id": "p78-l6-1-1",
      "name": "Spaczony Umysł",
      "text": "Spaczony Umysł – twoje punkty Szaleństwa zostają ustawione na 33. Za każdym razem, kiedy wykonujesz od teraz test na Szaleństwo, rzucasz dodatkową kością (d100) i wybierasz korzystniejszy dla siebie wynik."
     },
     {
      "id": "p78-l6-1-2",
      "name": "+3 SPT lub +3 STR",
      "text": "+3 SPT lub +3 STR"
     }
    ]
   },
   {
    "id": "l11-2",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p78-l11-2-0",
      "name": "Moc Krwi",
      "text": "Moc Krwi – zadanie wrogowi obrażeń atakiem podstawowym przywraca Ci 2 punkty Życia (efekt aktywuje się maksymalnie raz na turę). Zwiększa szansę na trafienie krytyczne o 4%."
     },
     {
      "id": "p78-l11-2-1",
      "name": "Moc Mrozu",
      "text": "Moc Mrozu – Rycerz Śmierci może wykupywać zdolności 1 i 2 Kręgu z Księgi Mrozu Maga. Otrzymujesz zdolność „Lodowe Sople”, jak również możesz za darmo wybrać 2 inne zdolności Kręgu 1 z tej księgi. Zdolności z Czarnej Księgi Śmierci mogą generować ładunki „Lodowych Sopli”."
     },
     {
      "id": "p78-l11-2-2",
      "name": "Moc Nieczysta",
      "text": "Moc Nieczysta – Rycerz Śmierci może wykupywać zdolności 1 Kręgu z Ksiąg Zniszczenia i Cierpienia Czarnoksiężnika. Otrzymujesz zdolność „Wyssanie Życia” – jej czas rzucania zostaje skrócony do 0,5 tury, jej obrażenia rosną o 1, lecz jej koszt rośnie o 1 Mocy Runicznej. Otrzymujesz 2 inne zdolności z tych ksiąg za darmo."
     }
    ]
   },
   {
    "id": "l16-3",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p78-l16-3-0",
      "name": "Runa Popielnego Lodowca",
      "text": "Runa Popielnego Lodowca – możesz zużyć 1 punkt Energii, by móc wykonać nadliczbową akcję reakcji. Można użyć 1/20 STA razy na godzinę."
     },
     {
      "id": "p78-l16-3-1",
      "name": "Runa Upadłego Krzyżowca",
      "text": "Runa Upadłego Krzyżowca – po rzuceniu z sukcesem „Ciosu Krzyżowca”, możesz zwiększyć wartość jego bonusu do obrażeń o 1 , jak również swoją Odporność na Magię o 1 (do początku następnej tury). Efekt nie kumuluje się. Można użyć 1/15 STR razy na godzinę."
     },
     {
      "id": "p78-l16-3-2",
      "name": "Runa Antymagiczna",
      "text": "Runa Antymagiczna – kiedy istota w zasięgu do 10 j. rzuci zdolność „natychmiastową” lub „pocisk”, możesz zmienić jej cel na siebie (stać się centrum obszaru dla zdolności obszarowych). Można użyć 1/15 SPT razy na godzinę."
     }
    ]
   },
   {
    "id": "l22-4",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p78-l22-4-0",
      "name": "Ostateczna Moc",
      "text": "Ostateczna Moc – każdą walkę rozpoczynasz z maksymalną ilością punktów Mocy Runicznej. Zwiększa obrażenia twoich zdolności ofensywnych typu „pocisk” i „natychmiastowe” o 1."
     },
     {
      "id": "p78-l22-4-1",
      "name": "Obieg Mocy",
      "text": "Obieg Mocy – kiedy otrzymujesz obrażenia z ręki wroga, generujesz 1 punkt Energii Runicznej (maksymalnie do 2 razy na turę). Zwiększa obrażenia ataków podstawowych o 1."
     }
    ]
   }
  ]
 },
 "Paladyn|Tarczownik": {
  "name": "Tarczownik",
  "page": 79,
  "className": "Paladyn",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p79-l1-0-0",
      "name": "Droga wyrozumiałości",
      "text": "Droga wyrozumiałości – postać traci dostęp do Księgi Pomsty, ale zyskuje dostęp do zdolności z Księgi Tarczownika. Otrzymujesz za darmo zdolność „Niegodziwe narzędzia: Wielka Tarcza Opieki” lub „Niegodziwe narzędzia: Dwie tarcze sprawiedliwości” z tejże księgi. Otrzymujesz również zdolność „Podstawy Obrony” z Księgi Ochrony."
     },
     {
      "id": "p79-l1-0-1",
      "name": "Dotyk światła",
      "text": "Dotyk światła – zasięg wszystkich zdolności z Księgi Światła zmniejsza się do „dotyk”, a ich koszt spada o 1 punkt Energii."
     },
     {
      "id": "p79-l1-0-2",
      "name": "Postawa defensywna",
      "text": "Postawa defensywna – akcja defensywna trwa teraz 0,5 tury."
     }
    ]
   },
   {
    "id": "l6-1",
    "level": 6,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p79-l6-1-0",
      "name": "+3 CHA, +3 SPT",
      "text": "+3 CHA, +3 SPT"
     },
     {
      "id": "p79-l6-1-1",
      "name": "+1 PU, +10 Odwagi",
      "text": "+1 PU, +10 Odwagi"
     }
    ]
   },
   {
    "id": "l11-2",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p79-l11-2-0",
      "name": "Ciało i duch",
      "text": "Ciało i duch – twoja Żywotność (STA) podnosi się o 1/5 twojego Ducha (SPT)."
     },
     {
      "id": "p79-l11-2-1",
      "name": "Zakaz agresji",
      "text": "Zakaz agresji – zwiększa liczbę akcji reakcji otrzymanych za akcję defensywną o 1, ale po użyciu jej nie możesz wykonywać w najbliższej turze akcji ofensywnych. Permanentnie uniemożliwia wykonywanie ataków okazji."
     },
     {
      "id": "p79-l11-2-2",
      "name": "Ciężar Tarcz, Lekkość Serca",
      "text": "Ciężar Tarcz, Lekkość Serca – jeśli korzystasz z 2 tarczy, twoja prędkość ruchu zwiększa się o +1/+1/+2. Akcja Sprint zwiększa szansę na blok o 10 do początku twojej kolejnej tury."
     },
     {
      "id": "p79-l11-2-3",
      "name": "Inspirująca Osłona",
      "text": "Inspirująca Osłona – sukces „bloku” zwiększa szansę na sukces kolejnego ataku podstawowego o 15, a obrażenia jakie zada o 1/15 WS."
     }
    ]
   },
   {
    "id": "l17-3",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p79-l17-3-0",
      "name": "Piękna walka",
      "text": "Piękna walka – zwiększa szansę na zdanie testów na Odwagę wszystkich towarzyszy w zasięgu 10 j. o 30. Efekt działa tylko, jeśli Paladyn jest związany z przeciwnikiem w zwarciu."
     },
     {
      "id": "p79-l17-3-1",
      "name": "Mobilna forteca",
      "text": "Mobilna forteca – jeżeli ruszyłeś się o co najmniej 6 j., twój Pancerz wzrasta o 1 do początku twojej następnej tury."
     }
    ]
   },
   {
    "id": "l23-4",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p79-l23-4-0",
      "name": "Nieugięta wola",
      "text": "Nieugięta wola – Paladyn staje się odporny na Strach. Dystans o jaki Tarczownik zostaje przemieszczony przez wrogów zmniejsza się o połowę."
     },
     {
      "id": "p79-l23-4-1",
      "name": "Taran Tarczy",
      "text": "Taran Tarczy – jeśli szarża Tarczownika trafi w przeciwnika, szansa na trafienie w owego przeciwnika przez Ciebie i twoich sojuszników wzrasta o 15 do początku twojej kolejnej tury."
     }
    ]
   }
  ]
 },
 "Łowca|Wybraniec Dzikich Ostępów": {
  "name": "Wybraniec Dzikich Ostępów",
  "page": 80,
  "className": "Łowca",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p80-l1-0-0",
      "name": "Dar Niebios",
      "text": "Dar Niebios – otrzymujesz dostęp do 1. Kręgu Ksiąg Równowagi i Odnowienia Druida oraz zdolności 2. Kręgu jednej z powyższych ksiąg. Możesz za darmo otrzymać 2 zdolności Kręgu 1. z tych ksiąg."
     },
     {
      "id": "p80-l1-0-1",
      "name": "Otrzymujesz umiejętności „Koncentacja (1)”, jak również „Żegluga & Nawigacja (1 i 2)”.",
      "text": "Otrzymujesz umiejętności „Koncentacja (1)”, jak również „Żegluga & Nawigacja (1 i 2)”."
     },
     {
      "id": "p80-l1-0-2",
      "name": "+2 SPT, +2 WS lub +2 BS",
      "text": "+2 SPT, +2 WS lub +2 BS"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p80-l3-1-0",
      "name": "Gwiazda Przewodnia",
      "text": "Gwiazda Przewodnia – zwiększa współczynnik doświadczenia o 6+1/10 SPT %. Przy awansie na poziomy: 6, 11, 16 i 21 otrzymujesz dodatkowo +1 Punkt Umiejętności i +1 SPT."
     },
     {
      "id": "p80-l3-1-1",
      "name": "+3 SPT, +1 Punkt Przeznaczenia",
      "text": "+3 SPT, +1 Punkt Przeznaczenia"
     }
    ]
   },
   {
    "id": "l6-2",
    "level": 6,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p80-l6-2-0",
      "name": "Znaki na Niebie",
      "text": "Znaki na Niebie – Twoja maksymalna Energia rośnie o 4, a szansa na sukces zdolności o 10."
     },
     {
      "id": "p80-l6-2-1",
      "name": "Błogosławieństwo Bogini",
      "text": "Błogosławieństwo Bogini – za każdy element pancerza typu „tkanina” na wyposażeniu otrzymujesz +1 STA i +1 SPT. Jeśli wszystkie elementy twojego pancerza są typu „tkanina”, twoje ataki i strzały podstawowe zadają dodatkowo +1/15 SPT obrażeń, a na początku każdej tury regenerujesz dodatkowy 1 punkt Energii."
     },
     {
      "id": "p80-l6-2-2",
      "name": "Obrońca Natury",
      "text": "Obrońca Natury – zwiększa maksymalne Życie Twojego Towarzysza o 4+1/15 SPT, jak również zapewnia mu bonus +1 Odporności na Magię. Na poziomie 16-tym bonus do Odporności na Magię wzrasta do +2 (zamiast +1)."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p80-l11-3-0",
      "name": "Księżycowe Ostrze",
      "text": "Księżycowe Ostrze – co 3 skutecze akcje typu atak [wykonano rzut na obrażenia], możesz użyć „Księżycowego Ognia” jako darmowej akcji."
     },
     {
      "id": "p80-l11-3-1",
      "name": "Księżycowe Strzały",
      "text": "Księżycowe Strzały – trafienie krytyczne strzału podstawowego daje możliwość rzucenia na cel „Księżycowego Ognia” jako darmowej akcji."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p80-l16-4-0",
      "name": "Duch-Zwiadowca",
      "text": "Duch-Zwiadowca – możesz przywołać Duchowego Zwiadowcę. Zdolność może być użyta nie częściej niż raz na godzinę. Jest to akcja typu przywołanie, o czasie rzucania 1 minuty, szansie pewnej. Duch utrzymuje się przez okres 10+1/2 SPT minut."
     },
     {
      "id": "p80-l16-4-1",
      "name": "Walący się Nieboskłon",
      "text": "Walący się Nieboskłon – postać zyskuje zdolność „Spadające Gwiazdy” (jeśli ją posiada, refunduje 2 PU). Zdolność zyskuje słowo kluczowe „efekt powtórny (2)” [zamiast „ efekt powtóny (1)”], a jej obrażenia rosną o +1/20 PER. Jeśli twój Zwierzęcy Towarzysz znajduje się w obszarze „Spadających Gwiazd”, zyskuje bonus +1 do zadawanych obrażeń i regeneruje na koniec swojej tury 3+1/10 SPT punktów Życia."
     },
     {
      "id": "p80-l16-4-2",
      "name": "Skąpane w świetle gwiazd ostępy",
      "text": "Skąpane w świetle gwiazd ostępy – postać zyskuje zdolność „Dar Dzikich Ostępów” (jeśli ją posiada, refunduje 2 PU). Efekt zdolności wzmacnia również obrażenia od strzałów podstwowych, a czas działania na celu jest zwiększony do 3 tur [zamioast 2 tury]. Jeśli zdolność ta zostanie użyta na twojego Zwierzęcego Towrzysza, wartość bonusu do obrażeń wzrasta dodatkowo o +1/20 SPT, a wartość osłony o +1d6."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p80-l21-5-0",
      "name": "Potęga Konstelacji",
      "text": "Potęga Konstelacji – szansa na trafienie krytyczne rośnie o 3 %. Twoje skuteczne ataki i strzały podstawowe [wykonano rzut na obrażenia] zapewniają Ci 1 ładunek Konstelacji. Możesz mieć maksymalnie 1+1/20 SPT ładunków. Kiedy wykonasz rzut na sukces zdolności w zakresie trafienia krytycznego, tracisz 1 ładunek, a zdolność ta zada obrażenia krytyczne. Jeśli była to zdolność lecząca, przywróci zamiast tego +1d4 punktów Życia. Ładunki utrzymują się do końca walki."
     },
     {
      "id": "p80-l21-5-1",
      "name": "Hołd Natury",
      "text": "Hołd Natury – możesz wykupywać zdolności 3 Kręgu z jednej z ksiąg Druida [uzależnionej od wyboru danego Kręgu 2 przy „Darze Niebios”]. Otrzymujesz 4 PU."
     }
    ]
   }
  ]
 },
 "Łowca|Łowca Grubego Zwierza": {
  "name": "Łowca Grubego Zwierza",
  "page": 81,
  "className": "Łowca",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p81-l1-0-0",
      "name": "Treser",
      "text": "Treser – podnosi Charyzmę (CHA) o 3. Otrzymujesz zdolność „Trik”."
     },
     {
      "id": "p81-l1-0-1",
      "name": "Myśliwy",
      "text": "Myśliwy – rozpoczynasz z umiejętnością „Przeszukiwanie (1)”. Podnosi Percepcję (PER) o 3."
     },
     {
      "id": "p81-l1-0-2",
      "name": "Poszukiwacz Przygód",
      "text": "Poszukiwacz Przygód – podnosi Zręczność (AGY) o 3. Rozpoczynasz z umiejętnością „Wiedza o świecie (1)”."
     },
     {
      "id": "p81-l1-0-3",
      "name": "Pustelnik",
      "text": "Pustelnik - podnosi Ducha (SPT) o 3. Rozpoczynasz z umiejętnością „Koncentracja (1)”."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p81-l4-1-0",
      "name": "Przewaga liczebna",
      "text": "Przewaga liczebna – jeśli masz przewagę liczebną nad przeciwnikiem, szansa na sukces wszystkich twoich akcji jest większa o 5. Podczas obliczeń nie brane są pod uwagę istoty przywołane."
     },
     {
      "id": "p81-l4-1-1",
      "name": "+3 STA lub +3 CHA",
      "text": "+3 STA lub +3 CHA"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p81-l8-2-0",
      "name": "Trofea Myśliwskie",
      "text": "Trofea Myśliwskie – po zabiciu wroga dużego lub większego, możesz przygotować z jego truchła Trofeum. Stworzenie trofeum zajmuje 10 minut. Trofeum zapewnia Łowcy 1+1/10 najwyżej Cechy celu. Każde Trofeum waży 1 j. Łowca może korzystać na raz z bonusu zapewnianego przez co najwyżej 3 (wybrane) Trofea (ich ilość rośnie o 1 na poziomach 13 i 18). Ustalenie wartości bonusu wymaga „Mistycyzmu (1)”."
     },
     {
      "id": "p81-l8-2-1",
      "name": "+2 STR, +2 STA, +2 PER",
      "text": "+2 STR, +2 STA, +2 PER"
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p81-l12-3-0",
      "name": "Pewna Ręka",
      "text": "Pewna Ręka – maksymalnie 3 razy na dzień masz możliwość przerzucenia rzutu na atak lub strzał podstawowy, który jest wymierzony w cel duży lub większy [rzut na trafienie lub obrażenia]. Zwiększa szansę na trafienie krytyczne wobec celów dużych lub większych o 3%."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p81-l16-4-0",
      "name": "Jak na strzelnicy",
      "text": "Jak na strzelnicy – jeśli w promieniu 4 j. nie ma ani sojuszników ani wrogów, twoje strzały podstawowe z trzema (3) stopniami sukcesu odbijają się w innego (wybranego) wroga w promieniu 3 j. od pierwotnego celu [osobny rzut na trafienie drugiego celu]."
     },
     {
      "id": "p81-l16-4-1",
      "name": "Zabójcza Precyzja",
      "text": "Zabójcza Precyzja – ataki podstawowe zadają obrażenia zwiększone o 1/20 PER. Zwiększa bonus do trafienia krytycznego wobec dużych lub większych celów o dodatkowe 2%."
     },
     {
      "id": "p81-l16-4-2",
      "name": "Pewne Oko",
      "text": "Pewne Oko – trafienie krytyczne strzału lub ataku podstawowego wyprowadzonego powoduje odnowienie 1 użycia „Pewnej Ręki”."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p81-l22-5-0",
      "name": "Prosto w Czachę!",
      "text": "Prosto w Czachę! – trafienia krytyczne twoich ataków i strzałów podstawowych wyprowadzonych z odległości nie większej niż 3+1/20 PER, zadają 200% obrażeń (zamiast 150%). Kiedy zadajesz obrażenia celowi bardzo dużemu lub większemu, wartość twoich obrażeń od ataków i strzałów podstawowych rośnie o 1."
     }
    ]
   }
  ]
 },
 "Łowca|Władca Bestii": {
  "name": "Władca Bestii",
  "page": 82,
  "className": "Łowca",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p82-l1-0-0",
      "name": "Treser",
      "text": "Treser – podnosi Charyzmę (CHA) o 4. Otrzymujesz zdolność „Trik”."
     },
     {
      "id": "p82-l1-0-1",
      "name": "Myśliwy",
      "text": "Myśliwy – rozpoczynasz z umiejętnością „Przeszukiwanie (1)”. Podnosi Percepcję (PER) o 4."
     },
     {
      "id": "p82-l1-0-2",
      "name": "Poszukiwacz Przygód",
      "text": "Poszukiwacz Przygód – podnosi Zręczność (AGY) o 4. Rozpoczynasz z umiejętnością „Wiedza o świecie (1)”."
     },
     {
      "id": "p82-l1-0-3",
      "name": "Pustelnik",
      "text": "Pustelnik - podnosi Ducha (SPT) o 4. Rozpoczynasz z umiejętnością „Koncentracja (1)”."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p82-l3-1-0",
      "name": "Koordynacja",
      "text": "Koordynacja – akcje ofensywne Łowcy mają +5 szansy na sukces, jeśli wyprowadzane są wobec celów, które zranił już w tej turze Towarzysz (wykonano rzut na obrażenia)."
     },
     {
      "id": "p82-l3-1-1",
      "name": "Adept jeździectwa",
      "text": "Adept jeździectwa – zwiększa zasięg ruchu Towarzyszy o +1/+1/+2. Otrzymujesz dostęp do Księgi Manewrów Jeździeckich oraz umiejętność „Jeździectwo (1) i (2)”. Dodatkowo akcje ofensywne twoje i wierzchowca, nie wytrącają was już z równowagi, niwelując karę do waszych ataków w tej samej turze."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p82-l7-2-0",
      "name": "Zwierzęce Zmysły",
      "text": "Zwierzęce Zmysły – Zwierzęcy Towarzysz otrzymuje dodatkową akcję reakcji na turę. Zwiększa szansę na sukces akcji reakcji Towarzysza o 5."
     },
     {
      "id": "p82-l7-2-1",
      "name": "Dobrze wykarmiony",
      "text": "Dobrze wykarmiony – Zwierzęcy Towarzysz zyskuje 1 z bonusów (zależnie od typu): - Ofensywny – odejście od wroga nie generuje już Ataków Okazji. Zwiększa obrażenia z akcji Szarża o 1, a szansę na jej sukces o dodatkowe 7. - Defensywny – zwiększa rozmiar do dużego. Życie zwiększa się jednak o +4 (zamiast +2). Zdolność „Ryk” zajmuje teraz 0,5 tury. - Przebiegły – strzały podstawowe istoty nakładają na wroga spowolnienie (1,1) [nie kumuluje się]. Znosi karę za strzał w zwarciu. Zwiększa zasięg strzału podstawowego Towarzysza o 2."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p82-l12-3-0",
      "name": "Dotyk Przyjaciela",
      "text": "Dotyk Przyjaciela – zyskujesz zdolność leczenia swojego Towarzysza w walce. Jeśli znajdujesz się z nim w zwarciu, możesz użyć 0,5 tury, by przywrócić mu 1d6+1/20 CHA Życia. Akcja liczy się jako typ natychmiastowe i zużywa 3 punkty Energii. Dodatkowo otrzymujesz zdolność „ Wylizanie Ran”."
     },
     {
      "id": "p82-l12-3-1",
      "name": "Taktyka Walki Zaczepnej",
      "text": "Taktyka Walki Zaczepnej – zadajesz dodatkowo 2 obrażeń więcej od ataku i strzału podstawowego przeciwko celom będącym pod wpływem spowolnienia, spętania, ogłuszenia lub strachu."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p82-l16-4-0",
      "name": "Padnij!",
      "text": "Padnij! – kiedy masz otrzymać Atak, Strzał lub Pocisk, a Towarzysz znajduje się w odległości do 3 j. od Ciebie, może on zużyć swoją reakcję, by skoczyć [nie wywołując Ataków Okazji] na jedno z pól na trajektorii akcji ofensywnej [w przypadku Ataku, dowolne wolne pole przyległe zarówno do Ciebie i atakującego] i przyjąć obrażenia na siebie [przed redukcją przez pancerz]."
     },
     {
      "id": "p82-l16-4-1",
      "name": "Nie padaj!",
      "text": "Nie padaj! – raz na godzinę, kiedy twój towarzysz ma spaść do poziomu poniżej 1 Życia [ale nie zginąć], możesz sprawić, by jego Życie zostało ustawione na 1d6."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p82-l22-5-0",
      "name": "Szybcy i krytyczni",
      "text": "Szybcy i krytyczni – w pierwszych trzech (3) turach walki, szansa na trafienie krytyczne Twoja , jak również Zwierzęcego Towarzysza, rośnie o 5."
     },
     {
      "id": "p82-l22-5-1",
      "name": "Wezwanie Władcy",
      "text": "Wezwanie Władcy – wzywasz na pomoc w walce dzikie istoty. Na końcu następnej tury Łowcy na pole bitwy (10 j. od Łowcy) przybywa dwóch dodatkowych Zwierzęcych Towarzyszy (typów nieposiadanych przez Łowcę) [jednak z Życiem mniejszym o 3] . Istoty nie czerpią z wzmocnień zapewnianych przez zdolności pasywne ze Ścieżki, księgi „Władzy nad Zwierzętami” czy Talentów Łowcy. Istoty te pozostają do końca walki. Można użyć 2 razy dziennie (nie częściej niż raz na godzinę), jako pewnej akcji darmowej."
     }
    ]
   }
  ]
 },
 "Łowca|Jazda Partyzancka": {
  "name": "Jazda Partyzancka",
  "page": 83,
  "className": "Łowca",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p83-l1-0-0",
      "name": "Bliskozasięgowiec",
      "text": "Bliskozasięgowiec – tracisz dostęp do Księgi Strzelectwa Łowcy, Otrzymujesz dostęp do 1- wszego i 2-giego Kręgu Księgi Oręża Wojownika. Otrzymujesz zdolność „Triumf” z tej księgi, jak również zdolność „Gniew” z Księgi Furii Wojownika, nie tracisz jednak dostępu do Energii."
     },
     {
      "id": "p83-l1-0-1",
      "name": "Dosiadanie Przyjaciela",
      "text": "Dosiadanie Przyjaciela – zwiększa zasięg ruchu Towarzyszy o +1/+1/+2. Otrzymujesz dostęp do Księgi Manewrów Jeździeckich oraz umiejętność „Jeździectwo” (1) i (2). Szansa na trafienie towarzysza przez ataki i strzały wrogów jest zmniejszona a -15."
     },
     {
      "id": "p83-l1-0-2",
      "name": "+2 STR, +2 CHA",
      "text": "+2 STR, +2 CHA"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p83-l3-1-0",
      "name": "Kulbaka",
      "text": "Kulbaka – usuwa karę do szansy na Unik podczas dosiadania Towarzysza, a szanse na sukces reakcji Towarzysza zwiększają się o +5. Zwiększa Kondycję Towarzysza o 2."
     }
    ]
   },
   {
    "id": "l6-2",
    "level": 6,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p83-l6-2-0",
      "name": "Adept Broni Jednoręcznych",
      "text": "Adept Broni Jednoręcznych – jeśli korzystasz z broni jednoręcznej, możesz powtarzać akcje typu „Atak”. Każda kolejna akcja tego typu ma szanse na sukces zmniejszoną o -15 (kumuluje się, lecz nie dotyczy akcji darmowych)."
     },
     {
      "id": "p83-l6-2-1",
      "name": "Adept Broni Dwuręcznych",
      "text": "Adept Broni Dwuręcznych – jeśli korzystasz z broni dwuręcznej i dosiadasz wierzchowca, twój zasięg ataku podst. zwiększony jest o 1,5 j., a trafienia krytyczne zadają +1/20 STR obrażeń (mnoży się wraz z modyfikatorem)."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p83-l12-3-0",
      "name": "Bolas",
      "text": "Bolas – raz na godzinę, jako darmową akcję typu strzał, możesz spowodować Spętanie przeciwnika w zasięgu do 6 j. Szansa akcji ofensywnych Jeźdźca, jak i Towarzysza wobec spętanych celów rosną o +10."
     },
     {
      "id": "p83-l12-3-1",
      "name": "Przejmowanie Ciosu",
      "text": "Przejmowanie Ciosu – możesz przejąć obrażenia, które otrzymałby twój Towarzysz. Twój Towarzysz może przejąć obrażenia, które otrzymałby Jeździec. Każdy z tych efektów może aktywować się raz na godzinę. Wartości obrażeń liczą się przed redukcją przez Pancerz."
     },
     {
      "id": "p83-l12-3-2",
      "name": "Sidła",
      "text": "Sidła – raz na godzinę możesz umieścić pułapkę jako akcję darmową, o zasięgu zwiększonym o 2 j."
     },
     {
      "id": "p83-l12-3-3",
      "name": "Skok Gniewu",
      "text": "Skok Gniewu – raz na godzinę twój Towarzysz może wykonać skok lądując w maksymalnej odległości 4 j., zadając obrażenia natychmiastowe wrogom na obszarze rozbłysku wokół swojej nowej pozycji o wartości 1d8+1/20 CHA. Jest to pewna akcja typu translokacja, o czasie rzucania 1 tury i koszcie 3 Gniewu, która nie generuje ataków okazji."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p83-l17-4-0",
      "name": "Jeździeckie Trafienia",
      "text": "Jeździeckie Trafienia – podczas „Szarży” lub „Biegu” Towarzysza, możesz wykonać jeden atak podstawowy w cel w zasięgu znajdujący się wzdłuż trasy tych akcji. Dodatkowo, tak wzmocniona „Szarża” lub „Bieg” nie wygeneruje ataków okazji. Efekt może się aktywować raz na godzinę."
     },
     {
      "id": "p83-l17-4-1",
      "name": "Mistrz Pułapek",
      "text": "Mistrz Pułapek – podczas „Szarży” lub „Biegu” Towarzysza, możesz rozstawić 2 pułapki w zasięgu zdolności wzdłuż trasy tych akcji. Dodatkowo, tak wzmocniona „Szarża” lub „Bieg” nie wygeneruje Ataków Okazji. Efekt może się aktywować raz na godzinę."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p83-l23-5-0",
      "name": "Grupowe Łowy",
      "text": "Grupowe Łowy – kiedy dosiadasz Wierzchowca, „Okrzyk bitewny” zapewnia dodatkowo bonus do ruchu +1/+2/+3 na okres 1 tury."
     },
     {
      "id": "p83-l23-5-1",
      "name": "Nawałnica Grozy",
      "text": "Nawałnica Grozy – kiedy dosiadasz Wierzchowca, „Okrzyk bitewny” może wywołać u jednego celu w zasięgu test na Strach (10)."
     }
    ]
   }
  ]
 },
 "Łowca|Szalony Naukowiec": {
  "name": "Szalony Naukowiec",
  "page": 84,
  "className": "Łowca",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p84-l1-0-0",
      "name": "Naukowiec",
      "text": "Naukowiec – Łowca traci dostęp do pancerzy lekkich. Zyskujesz dostęp do Księgi Technologii oraz 3 PU do wydania na projekty tejże księgi."
     },
     {
      "id": "p84-l1-0-1",
      "name": "Nieoczekiwane modyfikacje",
      "text": "Nieoczekiwane modyfikacje – jeśli posiadasz przynajmniej 30 Inteligencji, możesz opracować „Przełomowe Ulepszenie”. Opracowanie go wymaga poświęcenia czterokrotnie 1 Punktu Przygotowania i 1 godziny czasu. Po wykonaniu tego wymagania, wykonujesz rzut 1d20 na to, jakie Ulepszenie opracowała postać i odczytujesz go z tabeli (jeśli już je posiadasz, rzucasz ponownie). Możesz opracować ilość Ulepszeń równą 1/20 INT + 1/2 poziomu. Twój Towarzysz może być wzmocniony ilością Ulepszeń równą 2+1/5 poziomu."
     },
     {
      "id": "p84-l1-0-2",
      "name": "Otrzymujesz umiejętność „Wiedza o Świecie (1)”.",
      "text": "Otrzymujesz umiejętność „Wiedza o Świecie (1)”."
     },
     {
      "id": "p84-l1-0-3",
      "name": "+4 INT",
      "text": "+4 INT"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p84-l3-1-0",
      "name": "Technologiczne Bronie",
      "text": "Technologiczne Bronie – możesz zmodyfikować posiadaną przez Ciebie broń, by jej przeliczniki obrażeń liczone były z INT, zamiast bazowej cechy. Koszt to 1 Punkt Przygotowania, 30 minut czasu i części mechanicznych warte 10 srebra. Tylko Szalony Naukowiec może korzystać z tej broni."
     },
     {
      "id": "p84-l3-1-1",
      "name": "+1 Punkt Przygotowania",
      "text": "+1 Punkt Przygotowania"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p84-l8-2-0",
      "name": "Miotacz Spreju",
      "text": "Miotacz Spreju – możesz zmodyfikować dwuręczną broń palną. Możesz użyć jej w sposób alternatywny, by zadała obrażenia natychmiastowe w stożku. Szansa na sukces tej akcji jest równa BS+MBS+10. Zajmuje ona 1 turę [akcja typu „Strzał”]. Załadowanie specjalnego specyfiku do broni [wystarczającego na 1/10 INT użyć] wymaga użycia 1 Punktu Przygotowania, składników o koszcie 5 srebra i 10 minut czasu."
     },
     {
      "id": "p84-l8-2-1",
      "name": "Tasak oscylacyjny",
      "text": "Tasak oscylacyjny – możesz zmodyfikować swoją broń do walki wręcz, by przechodziła przez wrogą ochronę. Możesz aktywować swoją broń (akcja darmowa), by zapewnić (w tej i 2 kolejnych turach) ignorowanie 2 Pancerza celu przez wyprowadzane w nią akcje typu „Atak”. Po użyciu modyfikację trzeba naładować i naprawić, co wymaga użycia 1 Punktu Przygotowania, składników o koszcie 3 srebra i 10 minut czasu."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p84-l14-3-0",
      "name": "Eksperymenty biologiczne",
      "text": "Eksperymenty biologiczne – poznajesz wszystkie Ulepszenia typu Mutagen. Za każde znane Ci już Ulepszenie tego typu uzyskujesz 1 PU. Dodatkowo, możesz opracować specjalne mutageny, które będą działać na istoty humanoidalne. Za 1 Punkt Przygotowania i składniki warte 20 srebra, możesz przeprowadzić na chętnej lub unieruchomionej istocie rozumnej 20 minutową procedurę, która zapewni wybraną (przez Łowcę) mutację z tabeli (rzut na INT+20, jeśli nie zdasz: mutacja losowa zamiast wyboru)."
     },
     {
      "id": "p84-l14-3-1",
      "name": "Innowacyjne Wzmocnienia",
      "text": "Innowacyjne Wzmocnienia – zyskujesz dostęp do części Wzmocnień. Poznajesz 3 Wzmocnienia. Możesz mieć wzmocnione na raz 4 przedmioty. Możesz znać Wzmocnienia wymagające maksymalnie 7-mego poziomu. Zwiększa szansę na sukces ataków i strzałów podst. Łowcy o +5."
     },
     {
      "id": "p84-l14-3-2",
      "name": "Mechanika doskonała",
      "text": "Mechanika doskonała – jeśli przynajmniej 4 z „Przełomowych Ulepszeń” na twoim Towarzyszu są możliwe do zdjęcia, Towarzysz zyskuje +1 Pancerza, +1 obrażeń ataku i strzału podst., a jego maksymalne Życie rośnie o +3."
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p84-l21-4-0",
      "name": "Wynalazca Doskonały",
      "text": "Wynalazca Doskonały – zwiększa limit znanych „Przełomowych Ulepszeń” o 1, jak również liczbę dostępnych do zastosowania Ulepszeń o 1."
     }
    ]
   }
  ]
 },
 "Łowca|Łowca Głów": {
  "name": "Łowca Głów",
  "page": 85,
  "className": "Łowca",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p85-l1-0-0",
      "name": "Blisko celu",
      "text": "Blisko celu – tracisz dostęp do księgi Strzelectwa. Wszystkie PU z wykupionych zdolności z tej księgi zostają zwrócone."
     },
     {
      "id": "p85-l1-0-1",
      "name": "Zaciekłość",
      "text": "Zaciekłość – otrzymujesz dostęp do zdolności Kręgu 1-wszego Wojownika. Otrzymujesz zdolność „Gniew” z Księgi Furii, nie tracisz jednak dostępu do Energii. Trafiony strzał podstawowy również generuje 1 punkt Gniewu. Możesz używać akcji „wzmocnienie ataku”, by wzmocnić swój kolejny strzał podstawowy wyprowadzany bronią miotaną."
     },
     {
      "id": "p85-l1-0-2",
      "name": "Elastyczna Taktyka",
      "text": "Elastyczna Taktyka – zmiana broni jest akcją darmową, którą możesz wykonać maksymalnie trzy razy na turę. Kiedy wykonujesz w swojej turze strzał podstawowy bronią miotaną, możesz wykonać dodatkowy strzał jako akcję darmową."
     },
     {
      "id": "p85-l1-0-3",
      "name": "Tracisz dostęp do pancerzy lekkich.",
      "text": "Tracisz dostęp do pancerzy lekkich."
     },
     {
      "id": "p85-l1-0-4",
      "name": "+3 do wszystkich Cech",
      "text": "+3 do wszystkich Cech"
     },
     {
      "id": "p85-l1-0-5",
      "name": "+3 maksymalnego Obciążenia",
      "text": "+3 maksymalnego Obciążenia"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p85-l3-1-0",
      "name": "Specjalizacja: Topory Miotane",
      "text": "Specjalizacja: Topory Miotane – kiedy wykonujesz strzał podstawowy toporem, jego obrażenia penetrują dodatkowo 1 Pancerza."
     },
     {
      "id": "p85-l3-1-1",
      "name": "Specjalizacja: Sztylety",
      "text": "Specjalizacja: Sztylety – kiedy wykonujesz strzał podstawowy sztyletem, jego szansa na trafienie krytyczne jest większa o 5%."
     },
     {
      "id": "p85-l3-1-2",
      "name": "Specjalizacja: Oszczepy",
      "text": "Specjalizacja: Oszczepy – kiedy wykonujesz strzał podstawowy oszczepem, możesz zużyć 1 punkt Energii, by zwiększyć jego obrażenia o 1d4."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p85-l8-2-0",
      "name": "Nagły Atak",
      "text": "Nagły Atak – w pierwszych 3 turach walki, obrażenia twoich ataków i strzałów podstawowych rosną o 1."
     },
     {
      "id": "p85-l8-2-1",
      "name": "Mistrz Dwóch Broni",
      "text": "Mistrz Dwóch Broni – jeśli korzystasz z dwóch broni jednoręcznych, możesz zwiększyć koszt „Ciosu Mangusty” o 2 Energii, by objął on ataki podstawowe obiema broniami."
     },
     {
      "id": "p85-l8-2-2",
      "name": "Improwizowanie Pułapek",
      "text": "Improwizowanie Pułapek – znosi koszt Żółtego Pyłu dla twoich pułapek. Zwiększa obrażenia Ognistej i Jadowitej pułapki o 1. Zmniejsza wagę wykonanych przez Ciebie pułapek do 0,3 j."
     },
     {
      "id": "p85-l8-2-3",
      "name": "Podstęp",
      "text": "Podstęp – szansa na sukces akcji ofensywnych Łowcy wymierzonych w cele, które objęte zostały działaniem twojej pułapki rośnie o 5, a obrażenia tych akcji wzrastają o 1 do kolejnej tury."
     },
     {
      "id": "p85-l8-2-4",
      "name": "Zwinne Ruchy",
      "text": "Zwinne Ruchy – zmniejsza karę za strzał w zwarciu do -10."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p85-l13-3-0",
      "name": "Gniewne Rzuty",
      "text": "Gniewne Rzuty – możesz wydać 2 punkt Gniewu, by zwiększyć obrażenia kolejnego strzału podstawowego przy pomocy broni miotanej o d6. Jest to pewna akcja darmowa, którą można wykonać raz na turę."
     },
     {
      "id": "p85-l13-3-1",
      "name": "Prosto w pułapkę!",
      "text": "Prosto w pułapkę! – kiedy wróg wejdzie w jedną z twoich pułapek i zostanie objęty jej efektem, możesz wykonać 1 atak lub strzał podstawowy (bronią miotaną) jako akcję darmową poza swoją turą. Dodatkowo umożliwia wymianę broni."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p85-l16-4-0",
      "name": "Żyję Gniewem!",
      "text": "Żyję Gniewem! – otrzymujesz dostęp do 2-giego Kręgu Protekcji Wojownika. Otrzymujesz zdolność „Ostatni Bastion”. Jeśli twoje aktualne Życie wynosi mniej niż 1, wszystkie zadawane przez Ciebie obrażenia są zwiększone o 1. Zwiększa Próg Śmierci postaci o 5."
     },
     {
      "id": "p85-l16-4-1",
      "name": "Kat",
      "text": "Kat – otrzymujesz dostęp do 2-giego Kręgu Oręża Wojownika. Otrzymujesz zdolność „Stan Bitewny”. Bonus do szansy na sukces reakcji, uderzeń i ataków podstawowych zapewniany przez ten stan wzrasta do +6 i zapewnia on również bonus do strzałów podstawowych bronią miotaną."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p85-l22-5-0",
      "name": "Gilotyna",
      "text": "Gilotyna – wyrzucasz w niebo masywne ostrze. Wybierasz obszar 2x1 j., na który ostrze to spadnie na początku twojej kolejnej tury. Użycie Gilotyny jest akcją typu „Inne” zajmującą 0,5 tury o szansie na sukces BS+MBB+10 i koszcie 4 punktów Energii. Przy trafieniu Gilotyna zadaje 2d8+1/10 STR obrażeń przebijających. [Wymaga: 1x Gilotyna]"
     },
     {
      "id": "p85-l22-5-1",
      "name": "+2 maksymalnego Obciążenia",
      "text": "+2 maksymalnego Obciążenia"
     }
    ]
   }
  ]
 },
 "Łowca|Demoniczny Tropiciel": {
  "name": "Demoniczny Tropiciel",
  "page": 86,
  "className": "Łowca",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p86-l1-0-0",
      "name": "Łowy na demony",
      "text": "Łowy na demony – Łowca zyskuje dostęp do Księgi Magii Chaosu, ale traci dostęp do pancerzy lekkich. Otrzymuje za darmo zdolność „Walka Oburącz” z tej księgi. Obejmuje ona również broń zasięgową, jednak darmowy strzał ma szansę na sukces zmniejszoną o 15. Kara niwelowana jest, gdy celem jest Demon."
     },
     {
      "id": "p86-l1-0-1",
      "name": "Spaczony towarzysz",
      "text": "Spaczony towarzysz – Zwierzęcy Towarzysz zyskuje demoniczne cechy pijąc krew demonów. Wybierz typ demona z tabeli, by towarzysz nabył jego cechy, zaczął liczyć się jako Demon, oraz stracił 4 maksymalnego Życia."
     },
     {
      "id": "p86-l1-0-2",
      "name": "+3 AGY lub +3 STA",
      "text": "+3 AGY lub +3 STA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p86-l4-1-0",
      "name": "Strzały Wyrzeczeń",
      "text": "Strzały Wyrzeczeń – otrzymujesz zdolność \"Ostrza Wyrzeczeń\". Dodatkowe obrażenia z \"Ostrzy Wyrzeczeń\" po użyciu zdolności obejmują również twój następny strzał podstawowy."
     },
     {
      "id": "p86-l4-1-1",
      "name": "Poskromienie Demonicznego Serca",
      "text": "Poskromienie Demonicznego Serca – otrzymujesz zdolność \"Odzyskanie Sił\" z Księgi Przetrwania. Podczas użycia \"Odzyskania Sił\", możesz jako akcję darmową rzucić zdolność z Księgi Magii Chaosu o czasie rzucania 0,5 tury. Dodatkowo, każde użycie zdolności z Księgi Magii Chaosu podnosi leczenie kolejnego \"Odzyskania Sił\" o 1 [kumuluje się do 4 razy]."
     },
     {
      "id": "p86-l4-1-2",
      "name": "Chmara Kruków",
      "text": "Chmara Kruków - przywołujesz Chmarę Kruków, by rozdziobały twoich przeciwników. Utrzymują się one 10 minut i możesz utrzymać z nimi mentalną więź - widząc oczami wybranego z kruków. Na raz przywołana może być tylko jedna chmara. [Typ: przywołanie; Czas rzucania: 1 tura; Zasięg: 6+1/20 PER; Koszt: 4 Energii, 1 Punkt Przygotowania, Szansa: CHA+INT]"
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p86-l9-2-0",
      "name": "Aspekt Piekłodzika",
      "text": "Aspekt Piekłodzika - twoje trafienia krytyczne ataku podstawowego [również zniweczone przez reakcje] stapiają duszę celu, zadając na początku jego tury 1d4+2 obrażeń przebijających [Fel] przez 2 kolejne tury. [typ: stan; czas rzucania: 1 tura; koszt: brak; szansa: pewne]"
     },
     {
      "id": "p86-l9-2-1",
      "name": "Aspekt Ogara Spaczenia",
      "text": "Aspekt Ogara Spaczenia – zapewnia 2 Odporności na Magię tobie i towarzyszowi, a wasze skuteczne ataki i strzały podstawowe [wykonano rzut na obrażenia] spalają 1 Energii celu i zmniejszają szansę na sukces jego kolejnej zdolności o 5 [typ: stan; czas rzucania: 1 tura; koszt: brak; szansa: pewne]"
     },
     {
      "id": "p86-l9-2-2",
      "name": "Aspekt Bestii Spaczenia",
      "text": "Aspekt Bestii Spaczenia – zwiększa obrażenia od zdolności typu “pocisk” o 1. Po wykonaniu takiej zdolności, kolejny atak/strzał podstawowy towarzysza zadaje dodatkowe 1 obrażeń. [typ: stan; czas rzucania: 1 tura; koszt: brak; szansa: pewne]"
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p86-l12-3-0",
      "name": "Demoniczne Oblicze",
      "text": "Demoniczne Oblicze – siła demona w twoim wnętrzu zaczyna manifestować się w twoich cechach. z głowy wyrastają Ci rogi, kopyta zastępują stopy, a skrzydła wyrastają z twoim pleców. Możesz bezpiecznie szybować z wysokości, zasięg twoich skoków zwiększa się o 2, Kondycja o 1, oraz otrzymujesz bonus +10 do „Zastraszania i Przesłuchiwania”."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p86-l16-4-0",
      "name": "Strzały z Piekieł",
      "text": "Strzały z Piekieł – otrzymujesz dostęp do I i II kręgu księgi Zniszczenia Czarnoksiężnika. Wszelkie bonusy do “Duchowego strzału” tyczą się również zdolności ofensywnych z tej księgi, które obejmują wyłącznie jeden cel."
     },
     {
      "id": "p86-l16-4-1",
      "name": "Jazgot zniszczenia",
      "text": "Jazgot zniszczenia – towarzysz wydaje ryk, przerażając wrogów. Można użyć raz na 4 tury. [Typ: natychmiastowe, rozbłysk, strach (20); Szansa: CHA+15; Czas rzucania: 0,5 tury towarzysza]"
     },
     {
      "id": "p86-l16-4-2",
      "name": "Pieczęcie Łowne",
      "text": "Pieczęcie Łowne – zyskujesz możliwość używania twoich pułapek w formie magicznej. Jest to zdolność natychmiastowa o zasięgu 8 j., nie wymagająca wcześniejszego przygotowania, kosztująca jednak 3 Energii. Tak postawiona pułapka pozostanie na polu do początku twojej następnej tury - wtedy samoistnie wybucha, obejmując swoim efektem obszar 3x3, wycentrowany na pułapce."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p86-l22-5-0",
      "name": "Forma Demona",
      "text": "Forma Demona – na 10 tur uwalniasz pełnię mocy swojego Demona. Twój Pancerz rośnie o 1, a koszt Energii twoich zdolności zmniejsza się o 1. Wejście w stan przywraca Ci 1+1/20 STA Życia. Zdolności można użyć raz na dzień. (dzieli czas odnowienia ze „Zwierzęcą Formą Demona”) [Typ: wzmocnienie; Czas rzucania: darmowe; Koszt: 2 Kondycji, 2 Energii; Szansa: pewne]"
     },
     {
      "id": "p86-l22-5-1",
      "name": "Zwierzęca Forma Demona",
      "text": "Zwierzęca Forma Demona - na 10 tur twój towarzysz uwalnia pełnię mocy swojego Demona. Zadawane przez niego obrażenia wzrastają o 1 oraz zasięg ruchów o +1/+2/+2. Podczas wejścia w stan otrzymuje 1d20 Osłony, która na początku jego kolejnej tury wybucha, zadając wszystkim istotom w zasięgu 3j. natychmiastowe obrażenia [Fel] równe pozostałej osłonie. (dzieli czas odnowienia z \"Formą Demona”). [Typ: wzmocnienie; Czas rzucania: darmowe; Koszt: 2 Kondycji (towarzysza), 2 Energii (łowcy); Szansa: pewne]"
     }
    ]
   }
  ]
 },
 "Łowca|Treser Cyrkowy": {
  "name": "Treser Cyrkowy",
  "page": 88,
  "className": "Łowca",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p88-l1-0-0",
      "name": "Bicz tresera",
      "text": "Bicz tresera - rozpoczynasz grę z Biczem Tresera [na potrzeby bonusów: przedmiot magiczny]. Jest on bronią jednoręczną, zadającą 1d6+1/20 CHA i mogącą wyprowadzać ataki na odległość 4 j., o ile między tobą i celem nie znajduje się żadna przeszkoda lub istota. Ataki biczem można używać w jednej turze obok innego ataku podstawowego. Jeśli zaatakujesz swojego towarzysza Biczem, poza obrażeniami, otrzyma on dodatkową turę po zakończeniu pierwszej (będzie mógł więc powtórzyć akcje, gdyż limit nie będzie obowiązywać). Bicz w ekwipunku [nawet jeśli nie jest noszony] zapewnia 3+1/4 poziomu PER."
     },
     {
      "id": "p88-l1-0-1",
      "name": "Profesjonalna tresura",
      "text": "Profesjonalna tresura - otrzymujesz zdolność \"Trik\", oraz umiejętności podstawowe \"Kuglarstwo (1 i 2)\" oraz \"Odgrywanie & Występy (1 i 2)\". Twój towarzysz korzysta z twoich bonusów do tychże Umiejętności Podstawowych."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p88-l3-1-0",
      "name": "Skok przez ogniste koło",
      "text": "Skok przez ogniste koło – możesz wykorzystać 0,5 tury swoje oraz 1 turę towarzysza, by rzucić płonącym kołem w przeciwnika, a towarzysz do niego doskoczył, wykonując Szarżę niemożliwą do zniweczenia reakcją, bez wywoływania Ataków Okazji oraz nie będąc blokowanym przez inne jednostki. Płonące koło wywołuje efekt zdolności \"Ogniokół\" z księgi Ognia Szamana nie wymagający podtrzymywania, zadając obrażenia 1d8+2. Jest to akcja \"inne\", o szansie równej \"Kuglarstwo\" + 10 i zasięgu równemu zasięgowi rzutu postaci. Niepowodzenie w użyciu zdolności nie wywołuje Ogniokołu, a Szarża Towarzysza dalej się odbywa, jednak można ją zniweczyć reakcją. Koło waży 0,1 j., oraz wymaga źródła zapłonu w ekwipunku. Jeśli nie masz koła, znajdujesz je – szczęśliwy zbieg okoliczności!"
     },
     {
      "id": "p88-l3-1-1",
      "name": "Akrobacje strzeleckie",
      "text": "Akrobacje strzeleckie – podczas strzału, możesz wykonać test na \"Akrobatykę\". Jeśli go zdasz, możesz przesunąć się o 1/20 AGY j., nie wywołując Ataku Okazji. Usuwa również karę do strzału podczas bycia Powalonym."
     },
     {
      "id": "p88-l3-1-2",
      "name": "Gwiazda",
      "text": "Gwiazda - otrzymujesz zdolność \"Zaprzestanie Walki\". Możesz dopłacić 1 Kondycji, by szansa tej zdolności liczyła się z \"Akrobatyki\" zamiast \"Uniku\", nie była blokowana przez istoty duże lub mniejsze, oraz wyprowadzała w cele po drodze ataki podstawowe bez broni (1+1/20 STR)."
     },
     {
      "id": "p88-l3-1-3",
      "name": "Trampolina",
      "text": "Trampolina - umieszczasz na polu pułapkę [0,5 tury, pewna akcja typu \"pułapka\", zasięg 1,5 j.] która aktywuje się, powodując przerwanie ruchu i natychmiastowy skok w kierunku ruchu, o długości 4 j. i wysokości 3 j. po czym cel musi zdać darmowy test na \"Akrobatykę\", albo zostanie powalony. Będąc świadomym pułapki, można jej użyć do wykonania akcji Skok, o zasięgach zwiększonych o powyższe wartości. Rzut taką pułapką w pole zajęte przez istotę nie jest możliwy. Wykonanie trampoliny zajmuje 15 minut, a waży ona 0,5 j."
     },
     {
      "id": "p88-l3-1-4",
      "name": "Mistrzostwo Żonglowania",
      "text": "Mistrzostwo Żonglowania – szansa na sukces „Kuglarstwa” w celu żonglowania wzrasta o +10, a pewna porażka zachodzi dopiero na rzutach w przedziale 95-100. Możesz poświęcić 0,5 tury, by wyjąć ze swojego ekwipunku do 5 przedmiotów i zacząć nimi żonglować. W kolejnych turach możesz rzucić tymi przedmiotami, jako szansę na trafienie traktując szansę na „Kuglarstwo” – rzut taki jest akcją darmową, jaką możesz wykonać 2 razy w ciągu tury. Póki żonglujesz, szansa na sukces wszystkich innych akcji (nie licząc reakcji) spada o 25, a zasięg ruchów spada o -1/-2/-2 (jeśli przebywasz na monocyklu, kara do ruchu nie obowiązuje)."
     },
     {
      "id": "p88-l3-1-5",
      "name": "Zwierzak na piłce",
      "text": "Zwierzak na piłce – za 0,5 tury twój Towarzysz może wsiąść na piłkę i móc wykonać do końca obecnej tury darmową akcję „Ruch”. Bycie na piłce wiąże się też z koniecznością wykonania przynajmniej raz w turze akcji „Ruch” lub „Bieg” – jeśli warunek ten nie zostanie spełniony, Towarzysz spada i zostaje powalony. Będąc na piłce Towarzysz zyskuje liczne bonusy: +1/+3/+3 do zasięgu ruchów, jego ruchy nie generują Ataków okazji, +10 Odwagi, oraz może wykonać 1 darmową reakcję „Unik” raz na kolejkę inicjatywy. Wykonanie „Szarży” powoduje skok z piłki (piłka zostaje w miejscu gdzie przed Szarżą był Towarzysz). Jeśli nie masz piłki, znajdujesz jedną – szczęście Cię nie opuszcza!"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p88-l7-2-0",
      "name": "Zawinięcie",
      "text": "Zawinięcie – sukces Parady podczas korzystania z Bicza umożliwia darmowe użycie akcji „Rozbrojenie”. Efekt może aktywować się raz na 4 tury, maksymalnie 1+1/20 CHA razy dziennie."
     },
     {
      "id": "p88-l7-2-1",
      "name": "+2 do dowolnej, wybranej cechy",
      "text": "+2 do dowolnej, wybranej cechy"
     }
    ]
   },
   {
    "id": "l10-3",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego]:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p88-l10-3-0",
      "name": "Jak w jabłko na głowie [“Strzelec Wyborowy”]",
      "text": "Jak w jabłko na głowie [“Strzelec Wyborowy”] - na początku walki wyznaczasz cel. Po wyprowadzeniu w niego pierwszego strzału podstawowego w zakresie krytycznym, otrzymujesz 0,5 tury w tej turze. Możesz wybrać kolejny cel po aktywacji efektu, lub gdy cel zostanie nieprzytomny/martwy. Można wybrać maksymalnie 3+1/10 CHA celów dziennie."
     },
     {
      "id": "p88-l10-3-1",
      "name": "Sprawne Smaganie [“Mistrz Przetrwania”]",
      "text": "Sprawne Smaganie [“Mistrz Przetrwania”] - na początku walki wyznaczasz cel. Po wyprowadzeniu w niego pierwszego strzału podstawowego w zakresie krytycznym, otrzymujesz 0,5 tury w tej turze. Możesz wybrać kolejny cel po aktywacji efektu, lub gdy cel zostanie nieprzytomny/martwy. Można wybrać maksymalnie 3+1/10 CHA celów dziennie."
     },
     {
      "id": "p88-l10-3-2",
      "name": "Zwierzę na pokaz [“Władca Bestii”]",
      "text": "Zwierzę na pokaz [“Władca Bestii”] - otrzymujesz +4 CHA. Wykonanie \"Triku\" lub \"Sztuczki\" przez Towarzysza powoduje utratę 1 reakcji w tej turze (lub kolejnej, jeśli istota nie ma reakcji) u wszystkich wrogów w zasięgu 1+1/20 CHA od towarzysza. Zmniejsza obrażenia od Bicza na Towarzyszu o 1/20 CHA."
     }
    ]
   },
   {
    "id": "l14-4",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p88-l14-4-0",
      "name": "Kolejne Sztuczki",
      "text": "Kolejne Sztuczki – wybierz 1 z bonusów poziomu 3-ciego, którego do tej pory nie wybrałeś."
     },
     {
      "id": "p88-l14-4-1",
      "name": "Uciecha dla tłumu",
      "text": "Uciecha dla tłumu – po wykonaniu akcji z bonusów z poziomu 3-ciego, wszyscy sojusznicy [nie ty i Towarzysz] w zasięgu 7 j. zyskują bonus +5 do wszystkich akcji w turze."
     }
    ]
   },
   {
    "id": "l18-5",
    "level": 18,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p88-l18-5-0",
      "name": "Sztuczki bez Końca",
      "text": "Sztuczki bez Końca - wybierz 1 kolejny z niewybranych bonusów 3-ciego poziomu."
     }
    ]
   },
   {
    "id": "l23-6",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p88-l23-6-0",
      "name": "Przedstawienie musi trwać!",
      "text": "Przedstawienie musi trwać! – jeśli miałbyś stracić przytomność [ale nie umrzeć], możesz zużyć 1 Punkt Przygotowania, by ustawić swoje Życie na 1."
     },
     {
      "id": "p88-l23-6-1",
      "name": "Szczęśliwy Festyn musi trwać!",
      "text": "Szczęśliwy Festyn musi trwać! – zyskujesz +10 bonusu do szansy na „Wytrzymałość” i „Koncentrację”. Zyskujesz odporność na efekty „Strachu”. Nie możesz odczuwać już smutku, jak również zyskujesz +4 do Charyzmy (CHA) i +4 do Inteligencji (INT)."
     }
    ]
   }
  ]
 },
 "Łotr|Zawodowiec": {
  "name": "Zawodowiec",
  "page": 90,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p90-l1-0-0",
      "name": "Wszechstronny",
      "text": "Wszechstronny – otrzymujesz +5 WS, +5 BS. Twoje Umiejętności Magiczne rosną o 5."
     },
     {
      "id": "p90-l1-0-1",
      "name": "Rewolwerowiec",
      "text": "Rewolwerowiec – łotr może używać 2 zasięgowych broni jednoręcznych. Przy strzale podstawowym jedną z nich może wyprowadzić również strzał drugą z broni (akcja darmowa). Darmowy strzał ma szansę na sukces zmniejszoną o 10, ale nie może zostać uniknięty ani zablokowany przy użyciu „bloku”. Może się aktywować raz na turę. Twoje zdolności typu „Wzmocnienie ataku” mogą zamiast tego wzmacniać twój najbliższy strzał."
     },
     {
      "id": "p90-l1-0-2",
      "name": "Siła strzału",
      "text": "Siła strzału – jeśli korzystasz z dwuręcznej broni dystansowej, szansa na trafienie krytyczne twoich strzałów rośnie o 2. Trafienia krytyczne twoich strzałów powodują przesunięcie celu [średniego lub mniejszego] o 1d4 jednostek w tył. Twoje zdolności typu „Wzmocnienie ataku” mogą wzmocnić zamiast tego twój najbliższy strzał."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p90-l4-1-0",
      "name": "Perfekcyjna Metoda",
      "text": "Perfekcyjna Metoda – jeśli wróg zniweczył twoje trafienie krytyczne [blokiem, paradą czy unikiem], możesz wykonać 1 darmowy atak lub strzał podstawowy w ten cel. Można użyć raz na turę."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p90-l9-2-0",
      "name": "Amunicja Cieni",
      "text": "Amunicja Cieni – po użyciu zdolności, twój kolejny strzał podstawowy może zadać magiczne obrażenia przebijające [Cień] i nie zużyć amunicji. Efekt można aktywować 5 razy na godzinę [broń dwuręczna] lub 8 razy [broń jednoręczna]."
     },
     {
      "id": "p90-l9-2-1",
      "name": "Kosa między żebra",
      "text": "Kosa między żebra – kiedy wykonujesz pierwszy atak podstawowy po wyjściu z Ukrycia, rzucasz (na sukces) kostką 3 razy i wybierasz wynik."
     },
     {
      "id": "p90-l9-2-2",
      "name": "Żniwiarz",
      "text": "Żniwiarz – kiedy wychodzisz z Ukrycia, możesz wywołać u wszystkich wrogich celów w zasięgu 7j. które nie są świadome twojej obecności, test na Strach (-10). Efekt może wystąpić maksymalnie raz na 10 minut."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 3 z poniższych:",
    "choose": 3,
    "conditional": false,
    "perks": [
     {
      "id": "p90-l12-3-0",
      "name": "+3 Życia",
      "text": "+3 Życia"
     },
     {
      "id": "p90-l12-3-1",
      "name": "+2 Energii",
      "text": "+2 Energii"
     },
     {
      "id": "p90-l12-3-2",
      "name": "+3 do wybranej Cechy",
      "text": "+3 do wybranej Cechy"
     },
     {
      "id": "p90-l12-3-3",
      "name": "+5 do Umiejętności Magicznych",
      "text": "+5 do Umiejętności Magicznych"
     },
     {
      "id": "p90-l12-3-4",
      "name": "+1 PU",
      "text": "+1 PU"
     },
     {
      "id": "p90-l12-3-5",
      "name": "+1 Punkt Przygotowania",
      "text": "+1 Punkt Przygotowania"
     }
    ]
   },
   {
    "id": "l14-4",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p90-l14-4-0",
      "name": "Uderzenie Śmierci",
      "text": "Uderzenie Śmierci – możesz zużyć 1 Punkt Przygotowania, by zwiększyć obrażanie zadane przez atak lub strzał podstawowy o 1d6 [przed rzutem na obrażenia]. Można użyć maksymalnie raz na turę, jako darmowa akcja typu „Inne”."
     },
     {
      "id": "p90-l14-4-1",
      "name": "Nie tak łatwo!",
      "text": "Nie tak łatwo! – możesz użyć 1 Punkt Przygotowania, by móc wykonać dodatkową akcję reakcji w turze. Szansa na sukces tej akcji jest większa o 15. Można użyć jako darmowej reakcji, raz na turę."
     }
    ]
   },
   {
    "id": "l18-5",
    "level": 18,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p90-l18-5-0",
      "name": "Kontrakt",
      "text": "Kontrakt – na początku walki możesz wybrać swój cel (jako akcja darmowa). Kiedy cel ten straci przytomność lub zginie, regenerujesz 50% swojej Maksymalnej Energii. Można użyć maksymalnie 3 razy na dzień. Możesz wybrać maksymalnie 1 cel na walkę."
     }
    ]
   }
  ]
 },
 "Łotr|Mściciel": {
  "name": "Mściciel",
  "page": 91,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p91-l1-0-0",
      "name": "Uderzenie Cieni",
      "text": "Uderzenie Cieni – możesz dopłacić 2 punkty Energii, by akcje „Szarża” lub „Bieg” spowodowały teleportację na swoją pozycję [nie generując ataków okazji]. Musisz widzieć cel tych akcji."
     },
     {
      "id": "p91-l1-0-1",
      "name": "+3 WS",
      "text": "+3 WS"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p91-l3-1-0",
      "name": "Obrońca Uciśnionych",
      "text": "Obrońca Uciśnionych – za każdym razem, kiedy sprzymierzeniec otrzymuje obrażenia (nie istota przywołana), regenerujesz 1 punkt Energii (maksymalnie 3+1/5 SPT Energii na 10 minut)."
     },
     {
      "id": "p91-l3-1-1",
      "name": "Prywatna Vendetta",
      "text": "Prywatna Vendetta – na początku walki (przed lub po rzucie na Inicjatywę) możesz zużyć 1 Punkt Przygotowania, by zwiększyć swoją Inicjatywę o 4 oraz szansę na trafienie kryt. o 3% (do końca walki)."
     },
     {
      "id": "p91-l3-1-2",
      "name": "Wytrwałość w łowach",
      "text": "Wytrwałość w łowach – za każde 3% szansy na trafienie krytyczne, twoje Maksymalne Życie rośnie o 1 [wzrost w trakcie walki nie wpływa na wartość obecną]. Dodatkowo zwiększa PER o 4."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p91-l8-2-0",
      "name": "Pancerz Sprawiedliwości",
      "text": "Pancerz Sprawiedliwości – daje Mścicielowi możliwość korzystania z pancerzy lekkich i płytowych. Jeśli nosisz jeden z nich (chociaż 1 element), zmniejsza Zręczność (AGY) o 4."
     },
     {
      "id": "p91-l8-2-1",
      "name": "+2 STA lub +2 SPT",
      "text": "+2 STA lub +2 SPT"
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p91-l12-3-0",
      "name": "Spętanie",
      "text": "Spętanie – wyprowadzenie ataku okazji w cel, który został przez Ciebie trafiony atakiem podstawowym w twojej ostatniej turze, jest reakcją darmową."
     },
     {
      "id": "p91-l12-3-1",
      "name": "Deszcz Ostrzy",
      "text": "Deszcz Ostrzy – „Wachlarz Ostrzy” może zadawać obrażenia krytyczne. Dodatkowo zwiększa jego szansę na sukces o 10."
     },
     {
      "id": "p91-l12-3-2",
      "name": "Okaleczające Uderzenia",
      "text": "Okaleczające Uderzenia – ataki podstawowe nakładają na swój cel spowolnienie (1,1). Skuteczność spowolnienia może się kumulować, lecz nie czas."
     },
     {
      "id": "p91-l12-3-3",
      "name": "Ciągła Gotowość",
      "text": "Ciągła Gotowość – atak podstawowy „Kontrataku” zadaje obrażenia zwiększone o 1+1/15 PER."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p91-l17-4-0",
      "name": "„Zemsta!”",
      "text": "„Zemsta!” – zranienie wroga trafieniem krytycznym przywraca Mścicielowi 2 punkty Życia."
     },
     {
      "id": "p91-l17-4-1",
      "name": "Mniejszy ból",
      "text": "Mniejszy ból – otrzymanie obrażeń zwiększa Pancerz Mściciela o 1 do początku jego kolejnej tury [nie kumuluje się]."
     },
     {
      "id": "p91-l17-4-2",
      "name": "Ostrożność",
      "text": "Ostrożność – zwiększa szansę na sukces reakcji „Parada” i „Unik” o 5."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p91-l21-5-0",
      "name": "Awatar Zemsty",
      "text": "Awatar Zemsty – na okres 3 tur przywołujesz swoją kopię. Rzucasz osobno na inicjatywę dla Awatara. Awatar dzieli z tobą Życie i Energię, ale może wykonywać wszystkie akcje co ty [z karą -30 do szans sukcesu] i reakcje [z karą -15]. Przywołanie to akcja o czasie rzucania 0,5 tury, którą można użyć raz na dzień. Awatar ma swoją pierwszą turę w kolejnej kolejce."
     },
     {
      "id": "p91-l21-5-1",
      "name": "Upadły Strażnik",
      "text": "Upadły Strażnik – Mściciel otrzymuje dostęp do zdolności 1. i 2. Kręgu z Księgi Magii Chaosu. Otrzymujesz jednorazowo 4 PU do wydania na zdolności z tejże Księgi."
     }
    ]
   }
  ]
 },
 "Łotr|Truciciel": {
  "name": "Truciciel",
  "page": 92,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p92-l1-0-0",
      "name": "Podstawy Alchemii",
      "text": "Podstawy Alchemii – otrzymujesz dostęp do Księgi Tajemnic Alchemicznych, zdolność pasywną „Herbalizm” z tejże Księgi oraz 2 wybrane mikstury 1-wszego Kręgu z tej Księgi."
     },
     {
      "id": "p92-l1-0-1",
      "name": "Otrzymujesz zdolność „Trucizny na Bronie” z księgi Zabójstwa Łotra.",
      "text": "Otrzymujesz zdolność „Trucizny na Bronie” z księgi Zabójstwa Łotra."
     },
     {
      "id": "p92-l1-0-2",
      "name": "Trwałe Trucizny",
      "text": "Trwałe Trucizny – trucizny wyprodukowane przez „Trucizny na Bronie” nie przestają działać już po okresie 1 minuty, a zamiast tego utrzymują się przez godzinę – limit ataków/strzałów nie zmienia się."
     },
     {
      "id": "p92-l1-0-3",
      "name": "+3 AGY, +4 INT",
      "text": "+3 AGY, +4 INT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p92-l4-1-0",
      "name": "Zestaw Małego Alchemika",
      "text": "Zestaw Małego Alchemika – otrzymujesz dodatkową pulę Punktów Przygotowania o wartości 1+1/20 INT. Pula ta może być wykorzystana jedynie na wytwarzanie trucizn i w ramach „Herbalizmu”."
     },
     {
      "id": "p92-l4-1-1",
      "name": "+2 wybrane mikstury pierwszego poziomu",
      "text": "+2 wybrane mikstury pierwszego poziomu"
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p92-l9-2-0",
      "name": "Wytrzymałe Trucizny",
      "text": "Wytrzymałe Trucizny – od teraz efekt „Trucizny na Bronie” obejmuje 10 ataków podstawowych bronią do walki wręcz lub 10 sztuk amunicji."
     },
     {
      "id": "p92-l9-2-1",
      "name": "Wytrwały Zielarz",
      "text": "Wytrwały Zielarz – otrzymujesz +3 INT. Dodatkowo możesz poznać 1 wybraną miksturę 1-wszego poziomu i 1 miksturę poziomu 2-giego."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p92-l13-3-0",
      "name": "Lepsze Trucizny",
      "text": "Lepsze Trucizny – trucizny jakie wykonujesz są potężniejsze. Ich siła rośnie:  Przeciwkrzepliwa: obniża dodatkowo Odporność na Magię celu o 1/20 INT.  Dezorientacji: szansa na sukces akcji i reakcji celu jest obniżona o 5+1/10 INT (zamiast 5).  Martwicza: obrażenia rosną do 1+1/15 INT.  Niestabilnej Magii: jeśli cel otrzymał w czasie 1 tury 2 ataki/strzały podst. z broni wzmocnionej tą trucizną, cel otrzyma dodatkowo 1d4 obrażeń prawdziwych [Magia Tajemna]."
     },
     {
      "id": "p92-l13-3-1",
      "name": "Prawdziwy Alchemik",
      "text": "Prawdziwy Alchemik – otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych. Otrzymujesz 3 PU do wydania na zawartość tejże księgi."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p92-l16-4-0",
      "name": "Zatruta Precyzja",
      "text": "Zatruta Precyzja – ataki i strzały podstawowe, które objęte są efektem jednej z trucizn, zyskują +2% szansy na trafienie krytyczne."
     },
     {
      "id": "p92-l16-4-1",
      "name": "+2 do trzech wybranych Cech",
      "text": "+2 do trzech wybranych Cech"
     },
     {
      "id": "p92-l16-4-2",
      "name": "+2 wybrane mikstury drugiego poziomu",
      "text": "+2 wybrane mikstury drugiego poziomu"
     },
     {
      "id": "p92-l16-4-3",
      "name": "+1 wybrana mikstura trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”)",
      "text": "+1 wybrana mikstura trzeciego poziomu (nawet jeśli nie wybrano „Prawdziwy Alchemik”)"
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p92-l21-5-0",
      "name": "Przygotowany Truciciel",
      "text": "Przygotowany Truciciel – podwaja pulę Punktów Przygotowania zapewnianą przez „Zestaw Małego Alchemika”. Na początku walki możesz zużyć 1 punkt Przygotowania, by zatruć do 4 broni (swoich lub sojuszników w zasięgu do 10 j.) dowolnymi truciznami. Zdolność ta nie pobiera trucizn z twojego ekwipunku. Zdolności można użyć raz na dzień."
     },
     {
      "id": "p92-l21-5-1",
      "name": "Niesamowity Konsument",
      "text": "Niesamowity Konsument – otrzymujesz talent „Częsty Konsument” (jeśli już go posiadasz, otrzymujesz zamiast tego +2 PU). Bonus 50% do skuteczności przywracania Życia i Energii obejmuje też każdą istotę, która pije stworzone przez Ciebie Mikstury."
     }
    ]
   }
  ]
 },
 "Łotr|Szybkostrzelny": {
  "name": "Szybkostrzelny",
  "page": 93,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p93-l1-0-0",
      "name": "Podwójny ostrzał",
      "text": "Podwójny ostrzał – jeśli korzystasz z 2 broni zasięgowych jednoręcznych, po wykonaniu strzału podstawowego możesz natychmiast wykonać darmowy strzał drugą bronią. Jeśli znajdujesz się więcej niż 2+1/20 PER j. od przeciwnika, szansa na trafienie drugiego strzału jest zmniejszona o 30. Dodatkowy strzał może wystąpić 1 raz na turę."
     },
     {
      "id": "p93-l1-0-1",
      "name": "Otrzymujesz umiejętność „Akrobatyka (1)”.",
      "text": "Otrzymujesz umiejętność „Akrobatyka (1)”."
     },
     {
      "id": "p93-l1-0-2",
      "name": "Pasy z amunicją",
      "text": "Pasy z amunicją – Amunicja w ekwipunku zajmuje 50% mniej obciążenia."
     },
     {
      "id": "p93-l1-0-3",
      "name": "+2 AGY, +2 PER",
      "text": "+2 AGY, +2 PER"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p93-l3-1-0",
      "name": "Zwinny Krok",
      "text": "Zwinny Krok – jeżeli oba strzały „Podwójnego Ostrzału” trafiły w cel [wykonano rzut na obrażenia], możesz do końca tury wykonać darmową akcję „Ruch”."
     },
     {
      "id": "p93-l3-1-1",
      "name": "Motywacja",
      "text": "Motywacja – jeżeli oba strzały „Podwójnego ostrzału” trafiły cel [wykonano rzut na obrażenia], regenerujesz 1/20 SPT Energii."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p93-l7-2-0",
      "name": "Prześlizg",
      "text": "Prześlizg – po udanym „Uniku” akcji „Szarża” wroga (której celem byłeś), możesz wykonać ślizg oddalając się do 3 j. Możesz w takim momencie wykonać (jako darmową reakcję) wycelowany w istotę, której „Szarży” uniknąłeś, niemożliwy do zniweczenia strzał podstawowy, z szansą na trafienie zmniejszoną o -20. Użycie kosztuje 1 kondycji."
     },
     {
      "id": "p93-l7-2-1",
      "name": "Mściwy strzał",
      "text": "Mściwy strzał – po udanym „Uniku”, twoja szansa na trafienie źródła akcji ofensywnej rośnie o +15 do końca twojej najbliższej tury. Efekt nie kumuluje się."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p93-l14-3-0",
      "name": "Strzelecka satysfakcja",
      "text": "Strzelecka satysfakcja - twój każdy oddany strzał podstawowy generuje ładunek ekscytacji. Możesz mieć maksymalnie 5+1/5 PER ładunków na raz. Umiejętności zużywające Ekscytacje nie generują jej ładunków."
     },
     {
      "id": "p93-l14-3-1",
      "name": "Wzmocnione kolby",
      "text": "Wzmocnione kolby – Znosi karę za „Paradę” przy użyciu broni zasięgowej."
     },
     {
      "id": "p93-l14-3-2",
      "name": "Rozstrzelanie",
      "text": "Rozstrzelanie – wykonujesz ślizg na 4j. w prostej linii, nie generując ataków okazji. Na końcu ruchu możesz oddać 3 darmowe strzały podstawowe o maksymalnym zasięgu równym 2+1/20 PER i szansie na trafienie zmniejszonej o 30. [Typ: strzał, translokacja; Czas rzucania: 0,5 tury; Szansa: 91%; Koszt: 4 Energii, 6 ekscytacji [broń jednoręczna] | 6 Energii, 9 ekscytacji [broń dwuręczna]]"
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p93-l17-4-0",
      "name": "Ostrzał na oślep",
      "text": "Ostrzał na oślep – zaczynasz chaotycznie strzelać przed siebie, trafiając wszystkie cele w stożku. Po sukcesie zdolności, można ją podtrzymać do 2 razy za pół kosztu ekscytacji oraz energii. [Typ: strzał, stożek, grad (3), podtrzymywane (2); Obrażenia: 1d8+1/20 PER, Czas rzucania: 1 tura; Szansa: BS+MBS+10; Koszt: 4 Energii, 6 Ekscytacji"
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p93-l22-5-0",
      "name": "Ciągły ostrzał",
      "text": "Ciągły ostrzał – jeśli oba strzały „Podwójnego strzału” trafiły w cel, możesz wykonać kolejny darmowy strzał podstawowy w ten sam cel, z szansą na trafienie zmniejszoną o 30."
     },
     {
      "id": "p93-l22-5-1",
      "name": "Dobry omen",
      "text": "Dobry omen – jeżeli twój pierwszy strzał podstawowy w turze zadał obrażenia, szansa na trafienie krytyczne twoich pozostałych strzałów podstawowych w tej turze zwiększa się o +6%."
     },
     {
      "id": "p93-l22-5-2",
      "name": "Taniec śmierci",
      "text": "Taniec śmierci – obracasz się oddając strzały podstawowe w każdego przeciwnika w zasięgu 4+1/20 PER. Jeżeli zadałeś obrażenia co najmniej 4 celom, możesz wykonać darmową akcję „Ruch” oraz podtrzymać umiejętność za pół kosztu Ekscytacji i Energii. [Typ: Strzał, podtrzymywane (2); Czas rzucania: 1 tura; Szansa: 91%; Koszt: 6 Energii, 9 ekscytacji (broń jednoręczna] | 9 Energii, 12 ekscytacji [broń dwuręczna])"
     }
    ]
   }
  ]
 },
 "Łotr|Błazen": {
  "name": "Błazen",
  "page": 94,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p94-l1-0-0",
      "name": "Sztuczki Kuglarza",
      "text": "Sztuczki Kuglarza – możesz użyć naszykowanych sztuczek, by zwiększyć swoje szanse w walce. Jako akcja darmowa, możesz sprawić, by na szansę kolejnej akcji ofensywnej jaką wykonasz w tej turze móc wykonać 2 rzuty na sukces i wybrać dowolny z nich, jako ten wiążący. Alternatywnie, kiedy możesz wykonać „Unik” lub „Paradę” możesz wybrać, by móc wykonać na tę reakcję 2 rzuty na jej sukces i wybrać korzystniejszy. Ilość możliwych użyć „Sztuczek Kuglarza” nie jest stała. Na początku każdego dnia wykonaj 5 razy rzut na „Kuglarstwo” – za każdy zdany rzut, zyskujesz 1 użycie tego efektu w obecnym dniu."
     },
     {
      "id": "p94-l1-0-1",
      "name": "Cyrkowe Życie",
      "text": "Cyrkowe Życie – postać otrzymuje umiejętności podstawowe: „Kuglarstwo (2)” i „Odgrywanie & Występy (1 i 2)”."
     },
     {
      "id": "p94-l1-0-2",
      "name": "+2 AGY, +4 CHA",
      "text": "+2 AGY, +4 CHA"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 2 z poniższych",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p94-l3-1-0",
      "name": "Połykacz Płomieni",
      "text": "Połykacz Płomieni – możesz połknąć ogień z pochodni (0,5 tury, „Inne”). Przez następne 10 minut, możesz używać zdolności „Kula Ognia” Maga, zastępując jednak modyfikator z INT, stałą wartością +5, a szansa na sukces zdolności równa się szansie na sukces „Kuglarstwa”+10. Po każdym użyciu „Kuli Ognia” pozostały czas „Połykacza Płomieni” skraca się o 1 minutę. Po wykonaniu „Uniku” lub „Parady” w zakresie 01-12 i mając aktywnego „Połykacza Płomieni”, możesz rzucić następną „Kulę Ognia” jako akcję darmową."
     },
     {
      "id": "p94-l3-1-1",
      "name": "Akrobata",
      "text": "Akrobata – zyskujesz umiejętność podstawową „Akrobatyka (od 1 do 5)”. Otrzymujesz zdolność „Turlanie” Mnicha, zdolność ta jednak nie ma interakcji ze zdolnością „Kombinacja”."
     },
     {
      "id": "p94-l3-1-2",
      "name": "Sztuczki Festynowe",
      "text": "Sztuczki Festynowe – otrzymujesz zdolność „Iluzja” Maga, jednak jej szansa na sukces równa jest „Kuglarstwo”+10. Możesz magicznie ukryć w swoich rękawach przedmioty o łącznej masie do 2 j. i wyjąć pojedynczy z nich jako akcję darmową, jednak nie częściej niż 2 razy na turę (schowanie przedmiotu w rękawie zajmuje 1 turę). By inna istota odnalazła przedmioty ukryte w rękawie, musi ona zdać test na „Przeszukiwanie”-30 i posiadać „Wyczucie Aury” (3)."
     },
     {
      "id": "p94-l3-1-3",
      "name": "Mistrzostwo Żonglowania",
      "text": "Mistrzostwo Żonglowania – szansa na sukces „Kuglarstwa” w celu żonglowania wzrasta o +10, a pewna porażka zachodzi dopiero na rzutach w przedziale 95-100. Możesz poświęcić 0,5 tury, by wyjąć ze swojego ekwipunku do 5 przedmiotów i zacząć nimi żonglować. W kolejnych turach możesz rzucić tymi przedmiotami, jako szansę na trafienie traktując szansę na „Kuglarstwo” – rzut taki jest akcją darmową, jaką możesz wykonać 2 razy w ciągu tury. Póki żonglujesz, szansa na sukces wszystkich innych akcji (nie licząc reakcji) spada o 25, a zasięg ruchów spada o -1/-2/-2 (jeśli przebywasz na monocyklu, kara do ruchu nie obowiązuje)."
     },
     {
      "id": "p94-l3-1-4",
      "name": "Jazda na Monocyklu",
      "text": "Jazda na Monocyklu – za 0,5 tury możesz wsiąść na swój Monocykl i móc wykonać do końca obecnej tury darmową akcję „Ruch”. Bycie na monocyklu wiąże się też z koniecznością wykonania przynajmniej raz w turze akcji „Ruch” lub „Bieg” – jeśli warunek ten nie zostanie spełniony, Błazen spada ze swojego Monocyklu i zostaje powalony. Będąc na Monocyklu postać zyskuje liczne bonusy: +1/-/+3 do zasięgu ruchów, jej ruchy nie generują ataków okazji, regeneruje +1 Energii na koniec każdej tury, jak również zyskuje +25% szansy na „blok”. Jeśli nie masz monocyklu, znajdujesz jeden – szczęśliwy zbieg okoliczności!"
     },
     {
      "id": "p94-l3-1-5",
      "name": "Wróżby pod Ciemnym Księżycem",
      "text": "Wróżby pod Ciemnym Księżycem – na początku sesji wykonaj 2 rzuty 1d100, a następnie wybierz jeden z nich. Wybrany rzut może odpowiadać akcji z przyszłości. Gdy istota którą widzisz wykonuje test, którego jesteś świadomy, możesz podmienić wynik rzutu z jedną z wyrzuconych przez Ciebie kości. Możesz zamienić rzuty swoje, sprzymierzeńca lub wroga. Podmiana następuje po ujawnieniu efektu rzutu [np. trafienie, trafienie krytyczne, niepowodzenie itp.]. Rzut sprzed zamiany uważany jest za alternatywną przyszłość, która się nie wydarzyła."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p94-l7-2-0",
      "name": "Zakręcone Koło Wrażeń",
      "text": "Zakręcone Koło Wrażeń – na początku każdej sesji wykonaj rzut 1d6. Jeśli wyrzucony wynik jest parzysty, do końca sesji otrzymujesz 1 dodatkowy Punkt Przeznaczenia, którego nie można wykorzystać w ramach Trybu Heroicznego."
     },
     {
      "id": "p94-l7-2-1",
      "name": "+2 PU do wydania na umiejętności podstawowe",
      "text": "+2 PU do wydania na umiejętności podstawowe"
     }
    ]
   },
   {
    "id": "l10-3",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego].",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p94-l10-3-0",
      "name": "Śmieszne wywary [„Mistrz Zasadzki”]",
      "text": "Śmieszne wywary [„Mistrz Zasadzki”] – kiedy twoja broń do walki wręcz jest objęta jedną z twoich trucizn, trafiony nią wróg (wykonano rzut na obrażenia akcji typu „Atak”) musi zdać test na „Koncentrację” – jeśli nie zda, otrzyma +1 Szaleństwa i +1d4-1 obrażeń. Efekt ten aktywuje się dla celu maksymalnie raz na turę."
     },
     {
      "id": "p94-l10-3-1",
      "name": "Śmiejące się Cienie [„Zabójca Cieni”]",
      "text": "Śmiejące się Cienie [„Zabójca Cieni”] – kiedy wykonujesz akcję ofensywną w zakresie trafienia krytycznego, same cienie zdają się śmiać z twojego oponenta. Cel tej akcji (niezależnie czy zniweczył ją reakcją czy nie) otrzymuje 1d4 punktów obrażeń prawdziwych i -15 na sukces kolejnej akcji ofensywnej (może się kumulować)."
     },
     {
      "id": "p94-l10-3-2",
      "name": "Bonk! [„Największy Szermierz na całym Azeroth”]",
      "text": "Bonk! [„Największy Szermierz na całym Azeroth”] – cel trafiony przez ciebie atakiem podstawowym (wykonano rzut na obrażenia) zostaje spowolniony (1,1), a jego szansa na sukces akcji ofensywnych w kolejnej turze spada o 10 (nie kumuluje się)."
     }
    ]
   },
   {
    "id": "l14-4",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p94-l14-4-0",
      "name": "Kolejne Sztuczki",
      "text": "Kolejne Sztuczki – wybierz 1 z bonusów poziomu 3-ciego, którego do tej pory nie wybrałeś."
     },
     {
      "id": "p94-l14-4-1",
      "name": "Podła Obelga",
      "text": "Podła Obelga – wykonaj rzut na „Odgrywanie & Występy” wobec jednego celu w zasięgu 8+1/10 CHA – jeśli zdasz, cel musi wykonać rzut na „Koncentrację”-5 x ilość twoich stopni sukcesu. Jeśli cel nie zda, otrzymuje 1d4+(1 x ilość stopni sukcesu) obrażeń prawdziwych i będzie wybierał Błazna za cel swoich akcji ofensywnych przez najbliższą turę. Czas rzucania to 0,5 tury, a koszt to 1 Energii."
     }
    ]
   },
   {
    "id": "l18-5",
    "level": 18,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p94-l18-5-0",
      "name": "Sztuczki bez Końca",
      "text": "Sztuczki bez Końca - wybierz 1 kolejny z niewybranych bonusów 3-ciego poziomu."
     }
    ]
   },
   {
    "id": "l23-6",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p94-l23-6-0",
      "name": "Kuglarz doskonały",
      "text": "Kuglarz doskonały – kiedy korzystasz z „Sztuczek Kuglarza”, twoja szansa na trafienie krytyczne do końca obecnej tury rośnie o +10%. Jeśli korzystasz z 2 broni jednoręcznych, zyskujesz 1 dodatkowy rzut na „Sztuczki Kuglarza” na początek każdego dnia. Jeśli korzystasz z 1 broni dwuręcznej, raz na dzień możesz użyć „Sztuczek Kuglarza” by móc wykonać nadliczbową reakcję (również czerpiącą pozostałe bonusy „Sztuczek Kuglarza”)."
     },
     {
      "id": "p94-l23-6-1",
      "name": "Szczęśliwy Festyn musi trwać!",
      "text": "Szczęśliwy Festyn musi trwać! – zyskujesz +10 bonusu do szansy na „Wytrzymałość” i „Koncentrację”. Zyskujesz odporność na efekty „Strachu”. Nie możesz odczuwać już smutku, jak również zyskujesz +4 do Charyzmy (CHA) i +4 do Inteligencji (INT)."
     }
    ]
   }
  ]
 },
 "Łotr|Przedsiębiorca": {
  "name": "Przedsiębiorca",
  "page": 96,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p96-l1-0-0",
      "name": "Przedsiębiorstwo",
      "text": "Przedsiębiorstwo – rozpoczynasz grę posiadając Przedsiębiorstwo. Zyskujesz dodatkowo na start 40 srebrnych monet w Skarbcu Przedsiębiorstwa. Możesz wpłacać i wypłacać gotówkę ze skarbca w dowolnym momencie, kiedy przebywasz w Przedsiębiorstwie. Wybierz jedną ze Specjalności Przedsiębiorstwa."
     },
     {
      "id": "p96-l1-0-1",
      "name": "Znana Twarz",
      "text": "Znana Twarz – Przedsiębiorca traci dostęp do zdolności z Księgi Mistrzostwa Cieni, z wyjątkiem zdolności „Zabójcza Kombinacja”."
     },
     {
      "id": "p96-l1-0-2",
      "name": "Reputacja",
      "text": "Reputacja – twoja firma staje się bardziej prosperująca i zaczyna zwracać na siebie uwagę inwestorów. Równie ważna co obroty, zaczyna stawać się twoja reputacja jako Przedsiębiorcy. Na start posiadasz ją na poziomie +10. Zasady korzystania z reputacji znajdują się w tabeli."
     },
     {
      "id": "p96-l1-0-3",
      "name": "+4 PU do wydania na Umiejętności podstawowe poziomu 1-wszego i 2-giego",
      "text": "+4 PU do wydania na Umiejętności podstawowe poziomu 1-wszego i 2-giego"
     },
     {
      "id": "p96-l1-0-4",
      "name": "Przyszłościowe Umiejętności",
      "text": "Przyszłościowe Umiejętności – za każdą umiejętność podstawową podniesioną na poziom 3-ci, Przedsiębiorca zyskuje +2 INT i +1 CHA [maksymalnie +20 INT / +10 CHA]. Dodatkowo, kiedy posiądziesz co najmniej 7 umiejętności podstawowych na poziomie 3-cim, możesz wybrać by otrzymać +30 lub -30 Reputacji, jak również zyskujesz na stałe +1 Punkt Przygotowania."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p96-l3-1-0",
      "name": "Znawca rynku",
      "text": "Znawca rynku – Przedsiębiorca widział w życiu już niejeden towar. Po ujrzeniu przedmiotu [jeśli jest to przedmiot magiczny, winien znać jego właściwości], może wykonać rzut na „Wiedzę o Świecie” + 15, by określić jego przybliżoną wartość rynkową."
     },
     {
      "id": "p96-l3-1-1",
      "name": "Trzeci",
      "text": "Trzeci – zyskujesz dodatkowego Pracownika – Bohatera Niezależnego. Może on poświęcać swój Punkt Przygotowania, by wykonać akcję Obrotu Dodatkowego, lecz jego akcja wlicza się do limitu 1/10 INT akcji dodatkowych na dzień."
     }
    ]
   },
   {
    "id": "l6-2",
    "level": 6,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p96-l6-2-0",
      "name": "Łeb do Interesów",
      "text": "Łeb do Interesów – kiedy osiągniesz 35 INT, czas potrzebny na przeprowadzenie akcji Obrotu Dodatkowego spada do 30 minut."
     },
     {
      "id": "p96-l6-2-1",
      "name": "Alternatywy biznesowe",
      "text": "Alternatywy biznesowe – kiedy posiadasz 50 INT, otrzymujesz +5% szansy na sukces ataków i strzałów podstawowych."
     }
    ]
   },
   {
    "id": "l9-3",
    "level": 9,
    "intro": "Otrzymujesz „Filia” oraz 1 inny wybrany:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p96-l9-3-0",
      "name": "Filia",
      "text": "Filia – masz możliwość budowy filii firmy w innym mieście. Koszt budowy filii to 40 srebra. Filia staje się aktywna po 5 dniach. Jest to mniejszy budynek, podległy pod główne Przedsiębiorstwo. Jego koszt utrzymania to 1 srebro dziennie. Nie generuje on dodatkowych zysków Obrotu podstawowego, lecz umożliwia Ci wykonywania w nim akcji Obrotu dodatkowego, jak również stanowi miejsce schronienia. Zyskujesz tam 1 Pracownika – Bohatera Niezależnego, który może wykonać za swój Punkt Przygotowania 1 akcję Obrotu dodatkowego. W Filii znajduje się 2 Ochroniarzy. Możesz używać z niej akcji: specjalnych. Na poziomie 15-tym i 20-tym zyskujesz możliwość otwarcia kolejnych Filii."
     },
     {
      "id": "p96-l9-3-1",
      "name": "Handlarz",
      "text": "Handlarz – zwiększa ceny sprzedaży twoich dóbr o 5% [do 55% wartości]. Na poziomie 18-tym bonus ten rośnie do 10% [60% wartości]."
     },
     {
      "id": "p96-l9-3-2",
      "name": "Dobroczyńca",
      "text": "Dobroczyńca – zyskujesz dostęp do dodatkowej akcji specjalnej: „ Działalność Charytatywna”."
     },
     {
      "id": "p96-l9-3-3",
      "name": "Szemrane Interesy",
      "text": "Szemrane Interesy – zyskujesz dostęp do dodatkowej akcji specjalnej: „ Nielegalne Pieniądze”."
     }
    ],
    "fixed": [
     "p96-l9-3-0"
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p96-l17-4-0",
      "name": "Mistrz Zbrodni",
      "text": "Mistrz Zbrodni – jeśli twoja Reputacja jest na poziomie „Filantrop”, akcje „Nielegalne Pieniądze” zapewniają dodatkowo 10 srebra."
     },
     {
      "id": "p96-l17-4-1",
      "name": "Błogosławieństwo Pieniądza",
      "text": "Błogosławieństwo Pieniądza – jeśli twoja Reputacja jest na poziomie od 61 do 100, zyskujesz błogosławieństwo Banku Światowego. Dostajesz dostęp do zdolności z 1-wszego kręgu Księgi Światła Kapłana i 3 PU do wydania na zdolności z tejże Księgi."
     },
     {
      "id": "p96-l17-4-2",
      "name": "Koneksje z siłami porządku",
      "text": "Koneksje z siłami porządku – kiedy twoja Reputacja jest na poziomie między -50 a -80, cały czas liczy się to jako „Najgorsza Kanalia”, jednak zyskujesz możliwość przerzucenia rzutu na „Zastraszanie” raz na dzień. Jeśli twoja reputacja spadnie poniżej -80, zyskujesz 1d4 dni [zamiast godzin] do czasu działania służb państwowych."
     },
     {
      "id": "p96-l17-4-3",
      "name": "Cwany Osobnik",
      "text": "Cwany Osobnik –jeśli twoja reputacja jest na poziomie „Szary Przedsiębiorca” lub niższa, zyskujesz dostęp do zdolności z Księgi Mistrzostwa Cieni [Krąg 1-]. Zyskujesz 2 PU do wydania na zdolności z tej Księgi."
     },
     {
      "id": "p96-l17-4-4",
      "name": "Możliwości się nie kończą",
      "text": "Możliwości się nie kończą – zyskujesz 4 PU do wydania na Umiejętności Podstawowe, Bitewne lub Zaawansowane."
     }
    ]
   }
  ]
 },
 "Łotr|Zwadźca": {
  "name": "Zwadźca",
  "page": 97,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p97-l1-0-0",
      "name": "Dusza Wojownika",
      "text": "Dusza Wojownika – Łotr traci dostęp do Księgi Zabójstwa, ale zyskuje dostęp do Księgi Pojedynków. Otrzymuje zdolność „Temperament” z tejże księgi. Na poziomie 10-tym możesz zamiast talentu wybrać, by móc wykupywać zdolności 3- ciego Kręgu z tejże księgi, a szansa na sukces wszystkich zdolności z tej księgi wzrosła o 5."
     },
     {
      "id": "p97-l1-0-1",
      "name": "Mistrzostwo Broni Białej (MBB) Łotra podnosi się na poziom wyższy, nawet jeśli nie spełnia wymagań poziomu.",
      "text": "Mistrzostwo Broni Białej (MBB) Łotra podnosi się na poziom wyższy, nawet jeśli nie spełnia wymagań poziomu."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p97-l4-1-0",
      "name": "Praca stóp",
      "text": "Praca stóp – jeżeli podczas swojej tury poruszysz się na odległość 2 jednostek lub więcej, zyskujesz Ochronę (10) do początku twojej kolejnej tury."
     },
     {
      "id": "p97-l4-1-1",
      "name": "Mistrz reakcji",
      "text": "Mistrz reakcji – jeżeli w swojej turze dokonałeś nieudanej reakcji wobec akcji ofensywnej, możesz wybrać, aby otrzymać od tej akcji tylko połowę obrażeń [po redukcji przez Pancerz]. Można użyć 2 + 1/20 AGY razy dziennie."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p97-l7-2-0",
      "name": "Specjalizacja: Miecze",
      "text": "Specjalizacja: Miecze – efekt dodatkowy mieczy obejmuje 2 ataki podstawowe (zamiast 1)."
     },
     {
      "id": "p97-l7-2-1",
      "name": "Specjalizacja: Młoty",
      "text": "Specjalizacja: Młoty – atak podstawowy przy użyciu młota w zakresie 01-08, wywoła u trafionego celu rzut na Ogłuszenie (-10)."
     },
     {
      "id": "p97-l7-2-2",
      "name": "Specjalizacja: Topory",
      "text": "Specjalizacja: Topory – trafienie atakiem podstawowym toporem w zakresie 5+1/2 WS, zwiększa szansę na kolejny atak podstawowy o 15."
     },
     {
      "id": "p97-l7-2-3",
      "name": "Specjalizacja: Broń Drzewcowa",
      "text": "Specjalizacja: Broń Drzewcowa – twoje ataki podstawowe wyprowadzone przy pomocy broni drzewcowej mogą być wyprowadzane w cele oddalone o 1,5 j. (o ile pomiędzy tobą a celem nie znajduje się żadna przeszkoda lub istota)."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p97-l14-3-0",
      "name": "Braterskie zgranie",
      "text": "Braterskie zgranie – jako akcja darmowa postać może wybrać jednego sprzymierzeńca. Jeśli w ciągu kolejki inicjatywy zarówno Ty, jak i sprzymierzeniec zadaliście obrażenia temu samemu wrogowi, na jej koniec wasza szansa na trafienie krytyczne wzrasta o 1%. Efekt ten może kumulować się do 10 razy i utrzymuje się do minuty poza walką. Dodatkowo, Zwadźca może jednorazowo w ciągu minuty wykonać w stronę swojego sprzymierzeńca darmową akcję „Ruch”."
     },
     {
      "id": "p97-l14-3-1",
      "name": "Uczciwy Pojedynek",
      "text": "Uczciwy Pojedynek – jako akcja darmowa postać może wyzwać przeciwnika w zasięgu do 20 j. Zwadźca zyskuje +5 szansy na sukces ataku podstawowego, jak również +2% szansy na trafienie krytyczne przeciwko temu celowi. Efektu można użyć raz na minutę. Jeśli w zasięgu 3j. od wroga nie ma twoich sojuszników, bonusy te są podwajane, a ataki okazji wyprowadzane przez Ciebie zadają mu obrażenia zwiększone o 2."
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p97-l21-4-0",
      "name": "Garda",
      "text": "Garda – wyprowadzenie ataku podstawowego w zakresie trafienia krytycznego (niezależnie od sukcesu reakcji celu) skraca czas użycia kolejnej „Akcji Defensywnej” o 0,5 tury (może się kumulować). „Akcja Defensywna” zapewnia również 15% szansy na „Blok” do początku kolejnej tury Zwadźcy."
     },
     {
      "id": "p97-l21-4-1",
      "name": "Idealna kontra",
      "text": "Idealna kontra – możesz sprawić, by trafiony atak podstawowy wyprowadzony dzięki zdolności pasywnej „Kontratak” zadał 150% obrażeń. Efekt może wystąpić maksymalnie 2+1/10 AGY razy dziennie."
     }
    ]
   }
  ]
 },
 "Łotr|Komandos": {
  "name": "Komandos",
  "page": 98,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p98-l1-0-0",
      "name": "Doświadczony Strzelec",
      "text": "Doświadczony Strzelec – Komandos otrzymuje dostęp do Księgi Strzelectwa Łowcy. Na poziomie 10-tym możesz wybrać talent „Strzelec Wyborowy” z drzewka Łowcy, zamiast talentu Łotra. Twoje zdolności typu wzmocnienie ataku mogą wzmocnić zamiast tego twój najbliższy strzał. Otrzymujesz zdolność „Duchowy Strzał” z tejże księgi i 1 PU do wydania na zdolność z tejże księgi."
     },
     {
      "id": "p98-l1-0-1",
      "name": "Tajemna Strzała",
      "text": "Tajemna Strzała – jeśli masz przynajmniej 40 Inteligencji, możesz wzmocnić obrażenia kolejnego strzału podstawowego o 1d4+1/20 INT [magia tajemna]. Jest to darmowa zdolność o pewnym sukcesie. Koszt to 3 Energii. Można wzmocnić jednokrotnie pojedynczy strzał."
     },
     {
      "id": "p98-l1-0-2",
      "name": "+4 INT",
      "text": "+4 INT"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p98-l3-1-0",
      "name": "Tajemny Adept",
      "text": "Tajemny Adept – zyskujesz dostęp do Księgi Magii Uniwersalnej Maga i 2 PU do wydania na zdolności z tej Księgi."
     },
     {
      "id": "p98-l3-1-1",
      "name": "Tajemna Duchowa Strzała",
      "text": "Tajemna Duchowa Strzała - jeśli masz przynajmniej 40 Inteligencji, obrażenia twojej „Duchowej Strzały (aktywna)” są zwiększone o +2d4+1/20 INT. Trafienie krytyczne „Duchowego Strzału” zmniejsza koszt Energii użycia kolejnego „Duchowego Strzału” (w tej lub kolejnej turze) o 3."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p98-l8-2-0",
      "name": "Szkolenie Tajemne",
      "text": "Szkolenie Tajemne – zyskujesz dostęp do zdolności 1-wszego Kręgu Księgi Mocy Tajemnych Maga. Otrzymujesz 2 zdolności z tej księgi."
     },
     {
      "id": "p98-l8-2-1",
      "name": "Mistrzostwo władania łukiem",
      "text": "Mistrzostwo władania łukiem – kiedy wykonujesz strzał łukiem z Ukrycia, obrażenia tego strzału rosną o +1d2. Zwiększa szansę na pozostanie w Ukryciu po oddaniu tego strzału o 1+1/10 INT."
     },
     {
      "id": "p98-l8-2-2",
      "name": "Lodowe strzały",
      "text": "Lodowe strzały – strzały podstawowe Komandosa nakładają przy zadaniu obrażeń na cel spowolnienie [1,1]. Wartość spowolnienia może się kumulować, jednak nie jego czas. Dodatkowo zwiększa zasięg strzału podstawowego o 1."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p98-l13-3-0",
      "name": "Widmowy Prześladowca",
      "text": "Widmowy Prześladowca – otrzymujesz zdolność maga „Błysk”. Jeśli już wykupiłeś zdolność „Błysk”, użycie jej będzie sprawiało, że otrzymasz do początku swojej następnej tury 10% szansy na blok, a twój kolejny strzał podstawowy będzie niemożliwy do zablokowania czy uniknięcia."
     },
     {
      "id": "p98-l13-3-1",
      "name": "Tajemny Celownik",
      "text": "Tajemny Celownik – raz na turę możesz wykonać akcję Celowanie, jako akcję darmową. Celowanie zwiększa dodatkowo zasięg twojego kolejnego strzału podstawowego o 1/10 INT [bonus ten nie kumuluje się]."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p98-l17-4-0",
      "name": "Pełna Skuteczność w walce w zwarciu",
      "text": "Pełna Skuteczność w walce w zwarciu – zwiększa WS Komandosa o +10. Zwiększa obrażenia ataków podst. o 1/15 INT. Jeśli Łotr posiada broń do walki wręcz w swoim ekwipunku (np. przy pasie), nie otrzymuje kary do Parady za brak broni do walki wręcz w dłoni."
     },
     {
      "id": "p98-l17-4-1",
      "name": "Zapasy Mocy Tajemnej",
      "text": "Zapasy Mocy Tajemnej – twoja maksymalna Energia rośnie o 1+1/15 INT."
     },
     {
      "id": "p98-l17-4-2",
      "name": "Chromatyczny Kamuflaż",
      "text": "Chromatyczny Kamuflaż – kiedy jesteś w Ukryciu, otrzymujesz jedynie 50% obrażeń od zdolności obszarowych [odliczane przed Pancerzem]."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p98-l22-5-0",
      "name": "Mistyczna Strzała",
      "text": "Mistyczna Strzała – zwiększa Umiejętności Magiczne Łotra o +5. Raz na dzień możesz sprawić, że twój kolejny „Duchowy Strzał” trafi we wszystkich widocznych przez Ciebie wrogów w zasięgu tej zdolności [istoty te nadal mogą używać swoich reakcji wobec tej akcji ofensywnej]."
     },
     {
      "id": "p98-l22-5-1",
      "name": "Jak Duch",
      "text": "Jak Duch – jeśli Łotr zaczyna walkę przebywając w „Ukryciu”, zyskuje na jej czas +5 Szybkości. „Ukrycie” magiczne ze zdolności Komandosa zapewnia +2 Odporności na Magię, jak również zwiększa zasięgi ruchów o +1/+1/+3 (dopóki jest aktywne)."
     }
    ]
   }
  ]
 },
 "Łotr|Bukanier": {
  "name": "Bukanier",
  "page": 99,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p99-l1-0-0",
      "name": "Walka na otwartym morzu",
      "text": "Walka na otwartym morzu – tracisz dostęp do księgi Mistrzostwa Cieni łotra, z wyjątkiem zdolności „Zabójcza Kombinacja”. Wybierz jedną z poniższych umiejętności, by podczas rzucania na jej sukces rzucać 2 razy i móc wybierać wynik: \"Przeszukiwanie\", \"Pływanie\", \"Zastraszenie & Przesłuchiwanie\" i \"Żegluga & Nawigacja\"."
     },
     {
      "id": "p99-l1-0-1",
      "name": "Życie Portowe",
      "text": "Życie Portowe – otrzymujesz dostęp do Kręgu I jednej z poniższych ksiąg: Powietrza Szamana, Wody Szamana, Gorzelnika Mnicha, Harpunnika oraz 2 PU do wykorzystania na zdolności z tej księgi. Na kolejnych poziomach możesz, zamiast otrzymać bonus ze ścieżki, wybrać kolejną z dostępnych tu ksiąg. Na poziomie 10-tym i 20-tym otrzymujesz dostęp do Kręgu II jednej z tych ksiąg. Za każdą księgę zdolności do której masz dostęp, zwiększa Żywotność (STA) i Współczynnik Doświadczenia postaci o 1."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p99-l3-1-0",
      "name": "Szermierka",
      "text": "Szermierka – dodatkowy atak ze zdolności \"Szybki atak\" zadaje 2 dodatkowych obrażeń, albo daje możliwość odskoczenia na 2 j. po wykonaniu ataku, nie wywołując Ataku Okazji."
     },
     {
      "id": "p99-l3-1-1",
      "name": "Partyzantka",
      "text": "Partyzantka - strzały podstawowe wzmocnione przez \"Cios i strzał\" zadają obrażenia wszystkim wrogom którzy sąsiadują zarówno z celem jak i z Bukanierem. Ataki podstawowe wzmocnione przez \"Cios i strzał\" są trudniejsze do sparowania o 5%."
     },
     {
      "id": "p99-l3-1-2",
      "name": "Dwa miecze",
      "text": "Dwa miecze - jeśli korzystasz z mieczy, dodatkowy atak z \"Walki Oburącz\" może aktywować się dowolną ilość razy na turę."
     }
    ]
   },
   {
    "id": "l6-2",
    "level": 6,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p99-l6-2-0",
      "name": "Beczka prochu",
      "text": "Beczka prochu – możesz postawić Beczkę Prochu, która wybuchnie na początku twojej kolejnej tury zadając 1d8+1/4 poziomu natychmiastowych obrażeń fizycznych w zasięgu 2j. wokół beczki. Do wykonania 2 beczek (0,5 j. wagi każda) potrzeba 1 punktu przygotowania, 1 godziny czasu, dostęp do naczynia i prochu. Postawienie beczki zajmuje 0,5 tury, jest pewną akcją typu \"inne\" o zasięgu 3 j. Beczka jest mała."
     }
    ]
   },
   {
    "id": "l9-3",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p99-l9-3-0",
      "name": "Mistrz abordażu",
      "text": "Mistrz abordażu – jeśli walczysz bronią jednoręczną, a w zasięgu 4j. znajduje się więcej niż 2 wrogów, otrzymujesz +5 do szans na wszystkie akcje i reakcje."
     },
     {
      "id": "p99-l9-3-1",
      "name": "Cień Mgły",
      "text": "Cień Mgły – przywraca dostęp do księgi Mistrzostwa Cieni łotra. Jeśli korzystasz z miecza, atak oddany z Ukrycia nie zawsze powoduje wyjścia z tego stanu. Wykonujesz darmowy test: Ukrycie-10. Jeśli go zdasz, pozostajesz w Ukryciu."
     }
    ]
   },
   {
    "id": "l13-4",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p99-l13-4-0",
      "name": "Marynarz",
      "text": "Marynarz – zwiększa zasięg skoku o 1j. i zasięg ruchów o +1/+1/+2. Bonusy podwajają się w środowisku wodnym (wodzie, na pokładzie statku)."
     },
     {
      "id": "p99-l13-4-1",
      "name": "+1 poziom umiejętności podstawowej „Żegluga & Nawigacja”, +3 PER",
      "text": "+1 poziom umiejętności podstawowej „Żegluga & Nawigacja”, +3 PER"
     }
    ]
   },
   {
    "id": "l18-5",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p99-l18-5-0",
      "name": "Obieżyświat",
      "text": "Obieżyświat – zdolności z innych klas mają wszystkie wartości obrażeń, leczenia oraz osłon zwiększone o 1. Rzucenie tych zdolności w zakresie krytycznym zwiększa ten bonus do +3. Jeśli słyszysz język którego nie znasz, możesz rzucić na „Wiedzę o Świecie”. Jeśli zdasz, rozumiesz ogólny przekaz konwersacji."
     },
     {
      "id": "p99-l18-5-1",
      "name": "Zasięgowy Zapłon",
      "text": "Zasięgowy Zapłon – możesz spowodować wybuch Beczki Prochu strzałem podstawowym z broni palnej. Taki wybuch jest gwałtowniejszy – zwiększa kość obrażeń wybuchu do 1d10."
     }
    ]
   },
   {
    "id": "l23-6",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p99-l23-6-0",
      "name": "Uśmiech losu",
      "text": "Uśmiech losu – jeśli wyrzucisz 11, 22, 33, 44, 55, 66, 77, 88, 99 na reakcji, liczy się ona jako sukces. Taki rzut przywraca również jeden zużyty Punkt Przeznaczenia na sesję."
     },
     {
      "id": "p99-l23-6-1",
      "name": "Postrach Mórz",
      "text": "Postrach Mórz – za każdym razem gdy zadajesz obrażenia, otrzymujesz ładunek \"Postrachu\". Możesz użyć 15 ładunków, by jako akcja darmowa wywołać test na Strach (10) u istoty w zasięgu 12 j."
     }
    ]
   }
  ]
 },
 "Łotr|Szef Kuchni": {
  "name": "Szef Kuchni",
  "page": 100,
  "className": "Łotr",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p100-l1-0-0",
      "name": "Kucharz",
      "text": "Kucharz – otrzymujesz dostęp do Księgi Kucharskiej, zdolność „Podstawy Kuchni” z tejże Księgi oraz 2 wybrane przepisy 1-wszego Kręgu z tej Księgi."
     },
     {
      "id": "p100-l1-0-1",
      "name": "Nóż Szefa Kuchni",
      "text": "Nóż Szefa Kuchni – rozpoczynasz grę z „Nożem Szefa Kuchni” – przedmiotem, który zapewnia +2+1/5 poziomu AGY i PER, jak również +10 do „Kuglarstwa”. Skraca czas „Porcjowania Mięsa” do 10 minut. Nóż może liczyć się jako talizman lub sztylet (dla potrzeby bonusów liczy się jako przedmiot magiczny)."
     },
     {
      "id": "p100-l1-0-2",
      "name": "Otrzymujesz „Sztuka Przetrwania (1 i 2)”.",
      "text": "Otrzymujesz „Sztuka Przetrwania (1 i 2)”."
     }
    ]
   },
   {
    "id": "l5-1",
    "level": 5,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p100-l5-1-0",
      "name": "Podstawy warzenia",
      "text": "Podstawy warzenia – otrzymujesz talent „Częsty Konsument” oraz zdolności „Herbalizm” i „Specyficzne Wywary” z Księgi Tajemnic Alchemicznych. [nie otrzymujesz dostępu do tej Księgi]."
     },
     {
      "id": "p100-l5-1-1",
      "name": "+2 PU do wydania na umiejętności podstawowe",
      "text": "+2 PU do wydania na umiejętności podstawowe"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p100-l8-2-0",
      "name": "Pyszności",
      "text": "Pyszności – efekty twoich przepisów z Księgi Kucharskiej są podwojone. Otrzymujesz 2 wybrane przepisy z tej Księgi."
     },
     {
      "id": "p100-l8-2-1",
      "name": "Ostrożność",
      "text": "Ostrożność – podczas „Porcjowania Mięsa” zwierzęcia posiadającego swoją truciznę lub jad [do konsultacji z GM] wytwarzasz również darmowo 1 dawkę Trucizny [ze zdolności „Trucizny na bronie”]. Ataki i strzały z nałożoną taką trucizną zadają +1 obrażeń."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p100-l12-3-0",
      "name": "Filetowanie",
      "text": "Filetowanie – zdolność „Wypatroszenie” w zakresie trafienia krytycznego zadaje dodatkowe +1/20 PER."
     },
     {
      "id": "p100-l12-3-1",
      "name": "Ciasna kuchnia",
      "text": "Ciasna kuchnia – strzały oddane w zwarciu posiadają +4% do szansy na trafienie krytyczne."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p100-l16-4-0",
      "name": "Garść Przypraw",
      "text": "Garść Przypraw – możesz cisnąć garścią przypraw, by szybko rozproszyć wroga. Nie otrzymujesz w tej turze od niego Ataków Okazji, oraz zmniejszasz jego szanse na akcje do początku twojej kolejnej tury o 10. Nie działa na cele bez oczu i Konstrukty. Można użyć raz na turę na cel. [typ: pocisk; Czas rzucania: darmowe; Koszt: 1x Przyprawa (dowolna), 1 Kondycji, Szansa: pewne]"
     },
     {
      "id": "p100-l16-4-1",
      "name": "Rozprysk Mąki",
      "text": "Rozprysk Mąki – możesz rozbić wór mąki wokół siebie, tworząc potężną chmurę blokującą widok. Po użyciu, liczysz się dla objętych celów jako będący w „Ukryciu” do końca swojej tury. Po wykonaniu akcji ofensywnej wobec celu, możesz rzucasz na „Ukrycie-25” by spróbować pozostać ukrytym. Można użyć raz na 4 tury. [typ: natychmiastowe, rozbłysk; Czas rzucania: darmowe, Koszt: 1x Mąka, 2 Energii, Szansa: „Ukrycie”+10]"
     }
    ]
   },
   {
    "id": "l19-5",
    "level": 19,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p100-l19-5-0",
      "name": "Profesjonalne oprawianie",
      "text": "Profesjonalne oprawianie – otrzymujesz zdolność „Kolekcjoner Kości” [nawet jeśli nie posiadasz odpowiedniego talentu]. Jeśli już ją posiadałeś, przelicznik bonusu kości wzrasta do 1/8."
     },
     {
      "id": "p100-l19-5-1",
      "name": "Musimy gotować!",
      "text": "Musimy gotować! – otrzymujesz dostęp do I i II Kręgu Księgi Tajemnic Alchemicznych i 3 PU do wydania w jej obrębie."
     },
     {
      "id": "p100-l19-5-2",
      "name": "Na ostrzu noża",
      "text": "Na ostrzu noża – ataki podstawowe Noża zapewniają po 2 ładunki na potrzeby zdolności „Skrytobójca” i „Szybki Atak”."
     },
     {
      "id": "p100-l19-5-3",
      "name": "Wypalenie zawodowe",
      "text": "Wypalenie zawodowe – po udanym strzale w połowie zakresu trafienia krytycznego, możesz wykonać darmowy atak podstawowy „Nożem Szefa Kuchni” w tej turze."
     }
    ]
   }
  ]
 },
 "Kapłan|Wyznawca Świętego Światła": {
  "name": "Wyznawca Świętego Światła",
  "page": 101,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p101-l1-0-0",
      "name": "Osądzenie",
      "text": "Osądzenie – ataki podstawowe Kapłana i jego zdolności ofensywne z Księgi Światła zadają dodatkowo 1/20 CHA obrażeń."
     },
     {
      "id": "p101-l1-0-1",
      "name": "Spowiednik",
      "text": "Spowiednik – Kapłan może uwalniać siebie lub innych od ciężaru spoczywającego na duszy. Za 10 punktów Doświadczenia (spowiadanego) może obniżyć Szaleństwo spowiadanego o 4+1d4."
     },
     {
      "id": "p101-l1-0-2",
      "name": "+2 CHA, +2 STA",
      "text": "+2 CHA, +2 STA"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p101-l3-1-0",
      "name": "Nauczyciel Wiary",
      "text": "Nauczyciel Wiary – Kapłan i jego towarzysze mogą jednorazowo (każdy z osobna) zwiększyć swój Duch (SPT) o 4 za 50 punktów Doświadczenia."
     },
     {
      "id": "p101-l3-1-1",
      "name": "+3 SPT",
      "text": "+3 SPT"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p101-l7-2-0",
      "name": "Kapłan Bitewny",
      "text": "Kapłan Bitewny – umożliwia Kapłanowi korzystanie z pancerzy lekkich. Zasięg zdolności, które rzucasz na sojuszników rośnie o 2."
     },
     {
      "id": "p101-l7-2-1",
      "name": "Odrzucenie Mroku",
      "text": "Odrzucenie Mroku – za każdym razem, gdy otrzymujesz punkty Szaleństwa, otrzymujesz ich o 1 mniej [nie mniej niż 1]. Uniemożliwia Ci korzystanie ze zdolności Księgi Cienia. Wszystkie PU wykorzystanie na zdolności z tej księgi zostają zwrócone. Możesz wzmocnić swoje zdolności ofensywne. Za nadliczbową jednostkę (1) Energii możesz wzmocnić obrażenia zadawane przez tą zdolność o 1d4 [maksymalnie do 2 jednostek nadliczbowej Energii na użycie]. Decyzja o wzmocnieniu przed rzutem na obrażenia."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p101-l11-3-0",
      "name": "Służebnik Tyra",
      "text": "Służebnik Tyra – łaska Tytana Światłości spływa na Ciebie. Możesz wykupywać zdolności 1-wszego Kręgu Paladyna oraz zdolności jego wybranego 2- giego kręgu. Możesz za darmo wybrać 1 zdolność kręgu 1-wszego Paladyna."
     },
     {
      "id": "p101-l11-3-1",
      "name": "Światło Naaru",
      "text": "Światło Naaru – za każdą turę (licząc od początku walki) w której nie zadałeś obrażeń, wartości leczenia jakie wyprowadzasz są zwiększone o 2 [maksymalna kumulacja do 4; reset przy zadaniu obrażeń]. Dodatkowo twój Duch (SPT) rośnie o 4."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p101-l16-4-0",
      "name": "Flary",
      "text": "Flary – wokół Ciebie krążyć zaczynają 3 Kule Mocy Światłości. Jeśli masz zostać trafiony atakiem podstawowym, strzałem podstawowym lub zdolnością typu: „Uderzenie”, „Strzał” lub „Pocisk”, możesz zasłonić się jedną z Kul jako darmowa reakcja, by zmniejszyć obrażenia od tej akcji ofensywnej o 1d8+1/20 SPT. Użycie zużywa 1 kulę. Regenerujesz 1 Kulę na 4 godziny."
     },
     {
      "id": "p101-l16-4-1",
      "name": "Święty Ogień",
      "text": "Święty Ogień – otaczasz się aurą Świętego Ognia. Na koniec tury wyzwalasz rozbłysk, który zadaje 1 punkt prawdziwych obrażeń wrogom i przywraca Ci 1 punkt Energii, jeśli zranił przynajmniej 1 cel."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p101-l22-5-0",
      "name": "Ostatnia Nadzieja",
      "text": "Ostatnia Nadzieja – kiedy zostajesz jedynym przytomnym członkiem drużyny, możesz za darmo uzdrowić / wskrzesić 2 wybranych sojuszników (Życie ustawione na 4d4). Dodatkowo zwiększa Charyzmę o 4. [może aktywować się raz dziennie]"
     },
     {
      "id": "p101-l22-5-1",
      "name": "Niebiańska Forma",
      "text": "Niebiańska Forma – możesz przybrać formę z czystego Światła [typ: stan; czas rzucania: 1 tura; koszt: 4 Energii, szansa: pewne]. Będąc w tej formie, twoje „Porażenie” oślepia cel, zmniejszając jego szansę na wszystkie akcje w kolejnej turze o 10. Co czwarta instancja uzdrowienia sojusznika regeneruje Ci 1d4 punkty Energii."
     }
    ]
   }
  ]
 },
 "Kapłan|Kultysta Przedwiecznych Bogów": {
  "name": "Kultysta Przedwiecznych Bogów",
  "page": 102,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p102-l1-0-0",
      "name": "Droga Obłędu",
      "text": "Droga Obłędu – za każdym razem, gdy otrzymujesz punkty Szaleństwa, otrzymujesz dodatkowo 15 punktów doświadczenia [do 45 punktów na sesję]. „Uderzenie Umysłu” i „Macki Pustki” zadają obrażenia zwiększone o 1/50 twoich punktów Szaleństwa. „Pocisk Pustki” zadaje obrażenia zwiększone o 1/25 twoich punktów Szaleństwa."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p102-l3-1-0",
      "name": "Akolita Nowego Świata",
      "text": "Akolita Nowego Świata – jeśli masz przynajmniej 33 punkty Szaleństwa, przy użyciu Punktu Przeznaczenia w celu przerzucenia rzutu, rzucasz 2 razy i wybierasz korzystniejszy wynik."
     },
     {
      "id": "p102-l3-1-1",
      "name": "Pierwsze Wizje",
      "text": "Pierwsze Wizje – +5 SPT, +3 Szaleństwa"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p102-l7-2-0",
      "name": "Powierzchnia świeci jasno, skrywając cienie",
      "text": "Powierzchnia świeci jasno, skrywając cienie – jeśli masz przynajmniej 50 punktów Szaleństwa, twoje zdolności leczące wyprowadzone w zakresie trafienia krytycznego przywrócą 150% Życia. Po osiągnięciu poziomu 16-tego tracisz dostęp do zdolności z księgi Światła Kapłana. PU użyte do wykupienia zdolności z tejże Księgi zostaną zrefundowane. „Uderzenie Umysłu” i „Pocisk Pustki” wyrzucone w zakresie trafienia krytycznego wywołają test na „Ogłuszenie (0)”."
     },
     {
      "id": "p102-l7-2-1",
      "name": "Szepty Cieni",
      "text": "Szepty Cieni – będąc w Ukryciu wywołanym przez „Zanikanie”, na koniec każdej tury możesz zregenerować 1d4 punktów Życia i Energii, ale musisz wykonać Łatwy Test na Szaleństwo."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz Bóstwo, któremu służysz:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p102-l12-3-0",
      "name": "Yogg-Saron, Bóg Śmierci",
      "text": "Yogg-Saron, Bóg Śmierci – zyskujesz dostęp do Zakazanej Księgi Nekromancji. Darmowo wybierasz 2 zdolności 1 Kręgu z tej Księgi."
     },
     {
      "id": "p102-l12-3-1",
      "name": "N’Zoth, Król Szaleństwa",
      "text": "N’Zoth, Król Szaleństwa – twoje Życie rośnie o 1+1/10 twojej Inteligencji; ilość Punktów Przeznaczenia rośnie o 1. Dodatkowo zdolność „Mroczne Wizje” może nakłaniać cel do woli Kapłana. Rzucający i cel wykonują rzut na Duch (SPT) – jeśli Kapłan osiągnie więcej stopni sukcesu, może wywrzeć na celu określoną przez siebie sugestię. Im więcej stopni sukcesu względem celu, tym lepszy skutek."
     },
     {
      "id": "p102-l12-3-2",
      "name": "Y’Shaarj, Bestia o Siedmiu Głowach",
      "text": "Y’Shaarj, Bestia o Siedmiu Głowach – na początku każdego starcia rzucasz d7. Otrzymujesz bonusy jednego z aspektów Sha. Efekty Aury oddziaływają również na Kapłana."
     },
     {
      "id": "p102-l12-3-3",
      "name": "C’Thun, Pan Chaosu",
      "text": "C’Thun, Pan Chaosu – jeśli przy rzucie na sukces zdolności wyrzucisz: 11, 22, 33, 44, 55, 66, 77, 88 lub 99, rzucasz na efekt z tabeli."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p102-l16-4-0",
      "name": "Skraj Poczytalności",
      "text": "Skraj Poczytalności – kiedy poziom Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może się już zwiększyć. Zamiast tego, gdy masz otrzymać kolejne punkty, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt prawdziwych obrażeń za każdy punkt Szaleństwa. Jeśli nie zdasz, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się]."
     },
     {
      "id": "p102-l16-4-1",
      "name": "Erupcja Pustki",
      "text": "Erupcja Pustki – jeśli masz co najmniej 100 punktów Szaleństwa, możesz obniżyć szanse na sukces „Uderzenia Umysłu” i „Pocisku Pustki” o 15, by stały się one zdolnościami Natychmiastowymi ."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p102-l23-5-0",
      "name": "Wrota Ny’Alotha",
      "text": "Wrota Ny’Alotha – otwierasz przejście [3x1 pola] do wymiaru przekraczającego możliwości pojmowania śmiertelników. Z tej niezbadanej przestrzeni nie ma powrotu. Czas rzucania: 3 tury Szansa: UM-15 (3x) Koszt: 3 Energii co turę przywoływania Zasięg rzucania: 6 + 1/10 Szaleństwa [jednostek] Wrota utrzymują się 9 tur i mają szansę (67%) na pochwycenie każdej pobliskiej istoty w zasięgu 15 jednostek (osobny rzut na każdy cel w zasięgu) Obcymi Mackami. Macka ma 10+1/10 STA Życia i będzie przyciągała pochwyconą istotę o 1d4+1 jednostek co turę do momentu jej uwolnienia lub zagłady w odmętach Śniącego Miasta."
     }
    ]
   }
  ]
 },
 "Kapłan|Kapłan Tytanów": {
  "name": "Kapłan Tytanów",
  "page": 103,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p103-l1-0-0",
      "name": "Ścieżka Porządku",
      "text": "Ścieżka Porządku – Kapłan traci dostęp do zdolności z Księgi Cienia. Zamiast tego zyskuje dostęp do 1- wszego i 2-giegu Kręgu zdolności z Księgi Mocy Tajemnych Maga. Na poziomie 10 możesz wybrać talent „Specjalizacja w Magii Tajemnej” (z drzewka talentów Maga)."
     },
     {
      "id": "p103-l1-0-1",
      "name": "Dar Stwórców",
      "text": "Dar Stwórców – zwiększa UM Kapłana o 1/3 INT."
     },
     {
      "id": "p103-l1-0-2",
      "name": "+4 INT",
      "text": "+4 INT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p103-l4-1-0",
      "name": "Wybuch Tajemnego Światła",
      "text": "Wybuch Tajemnego Światła – łączysz Moce Tajemne i Światło. Zadaje obrażenia pojedynczemu celowi i wytwarza obok niego Anomalię. Kiedy ty lub sojusznik wejdziecie w nią (nie liczy się samo przebiegnięcie przez pole przez nią zajmowane), przywróci ona 1d4 Życia i Energii wbiegającemu i zniknie. [Typ: natychmiastowe; Obrażenia: 1d8+1/20INT+1/20SPT; Koszt: 2 Energii; Czas rzucania: 0,5 tury; Zasięg: 8+1/20 PER; Szansa: UM+10]. Można użyć raz na 4 tury."
     },
     {
      "id": "p103-l4-1-1",
      "name": "+2 INT, +2 SPT",
      "text": "+2 INT, +2 SPT"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p103-l7-2-0",
      "name": "Wybierz jeden z poniższych talentów Maga:  „Tajemny Intelekt (pasywna)”  „Mobilność (pasywna)”  „Niewidzialność (aktywna)”",
      "text": "Wybierz jeden z poniższych talentów Maga:  „Tajemny Intelekt (pasywna)”  „Mobilność (pasywna)”  „Niewidzialność (aktywna)”"
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p103-l11-3-0",
      "name": "Nova Światła",
      "text": "Nova Światła – Błysk może przywrócić 1d4 punktów Życia celom obok pierwotnej lokalizacji Kapłana i punktu końcowego. Wartości leczenia z punktu wyjściowego i końcowego nie kumulują się."
     },
     {
      "id": "p103-l11-3-1",
      "name": "Sprzężenie Tajemne",
      "text": "Sprzężenie Tajemne – rzucenie z sukcesem zdolności z Księgi Mocy Tajemnych zwiększa wartość uzdrowienia kolejnej zdolności leczącej z Księgi Światła o 1. Efekt kumuluje się do 5 razy, a wszystkie ładunki są tracone w ciągu 10 minut bez walki."
     },
     {
      "id": "p103-l11-3-2",
      "name": "Przepływ Mocy",
      "text": "Przepływ Mocy – rzucenie z sukcesem zdolności z Księgi Światła lub Dyscypliny zmniejsza koszt kolejnej zdolności z księgi „Mocy Tajemnych” o 1 Energii. Efekt kumuluje się do 4 razy, a wszystkie ładunki są tracone w ciągu 10 minut bez walki."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p103-l16-4-0",
      "name": "Żywiołak Świata",
      "text": "Żywiołak Świata – zyskujesz możliwość przywołania Żywiołaka Świata. Jest to akcja typu „Inne” o czasie rzucania 1 tury, pewna, o koszcie 7 Energii i zasięgu 5 j. Akcję tą możesz wykonać raz na godzinę. Żywiołak po przywołaniu utrzymuje się 1d4+1+1/20 INT tur."
     },
     {
      "id": "p103-l16-4-1",
      "name": "Żywiołak Tajemny",
      "text": "Żywiołak Tajemny – zyskujesz możliwość przywołania Żywiołaka Tajemnego. Jest to akcja typu „Inne” o czasie rzucania 1 tury, pewna, o koszcie 7 Energii i zasięgu 5 jednostek. Akcję tą możesz wykonać raz na godzinę. Żywiołak po przywołaniu utrzymuje się 1d4+1+1/20 INT tur."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p103-l23-5-0",
      "name": "Błogosławieństwo Panteonu",
      "text": "Błogosławieństwo Panteonu – jeśli przy rzucie na sukces zdolności Kapłana wyrzucisz cyfrę w wartościach trafienia krytycznego, będziesz mógł rzucić „Tajemny Wybuch” lub „Tajemną Eksplozję” jako darmową akcje i bez kosztu Energii. Zwiększa szansę na trafienie krytyczne Kapłana o 3%."
     },
     {
      "id": "p103-l23-5-1",
      "name": "Moc Opiekunów",
      "text": "Moc Opiekunów – raz na dzień, masz możliwość wezwania na pomoc najbliższą placówkę Tytanów. Jest to akcja darmowa. Rzucasz (1d3) na efekt: 1. Wsparcie Konstruktów – z portali pojawiają się Tytaniczne Konstrukty (4), które będą Cię wspomagać w walce. Teleportują się do Placówki po upływie 1 minuty. 2. Płomień Mistrzów – na wybrany przez Ciebie obszar (9) spada Ogień z Nieba. Wszystkie istoty na obszarze otrzymują 3d8+1/5 SPT obrażeń [Magia Tajemna] natychmiastowych. 3. Portal Ewakuacyjny – w promieniu 4 jednostek od Kapłana pojawia się portal, który prowadzi w głąb bezpiecznej placówki Tytanów. Utrzymuje się przez 5 tur."
     }
    ]
   }
  ]
 },
 "Kapłan|Kapłan Dzikich Bogów": {
  "name": "Kapłan Dzikich Bogów",
  "page": 104,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p104-l1-0-0",
      "name": "Opieka Bogów",
      "text": "Opieka Bogów – nad losem Kapłana czuwają liczni Bogowie. Kapłan otrzymuje 3 Punkty Opieki [PO]. Użycie ich jest darmową akcją. Zużyte PO regenerują się na początku każdego dnia. Punkty można zużyć na poniższe czynności: o Przerzut (wybranego rzutu)– koszt 2 PO; o Zadanie obrażeń większych o 1d6 (decyzja przed rzutem na obrażenia) – 1 PO; o Regeneracja (sobie; będąc przytomnym) 1d4 punktów Życia i Energii – 1 PO; o Powstanie (będąc nieprzytomnym) na 1d4+2 punktach Życia – 2 PO."
     },
     {
      "id": "p104-l1-0-1",
      "name": "Wysłannik Dzikich Bogów",
      "text": "Wysłannik Dzikich Bogów – Kapłan zyskuje dostęp do 1-wszego Kręgu zdolności Druida. Otrzymujesz za darmo wybrane 2 jego zdolności."
     },
     {
      "id": "p104-l1-0-2",
      "name": "+3 SPT, +3 CHA",
      "text": "+3 SPT, +3 CHA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p104-l4-1-0",
      "name": "Transfer Sił",
      "text": "Transfer Sił – jako akcję darmową możesz zamienić 1 Punkt Przygotowania na 1 brakujący Punkt Opieki. Musisz być przytomny, by wykonać tą akcję. Można użyć raz na turę."
     },
     {
      "id": "p104-l4-1-1",
      "name": "+1 Punkt Przygotowania, +2 STA, +2 SPT",
      "text": "+1 Punkt Przygotowania, +2 STA, +2 SPT"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p104-l8-2-0",
      "name": "Ścieżka Bóstw Nieba",
      "text": "Ścieżka Bóstw Nieba – Kapłan zyskuje dostęp do 1. i 2. Kręgu zdolności Księgi Powietrza Szamana. Otrzymujesz za darmo 2 jego zdolności z jej 1. Kręgu. Zwiększa Ducha (SPT) o 3."
     },
     {
      "id": "p104-l8-2-1",
      "name": "Ścieżka Płomiennych Bóstw",
      "text": "Ścieżka Płomiennych Bóstw – Kapłan zyskuje dostęp do 1. i 2. Kręgu zdolności Księgi Ognia Maga. Otrzymujesz za darmo 2 jego zdolności z jej 1. Kręgu. Zwiększa Inteligencję (INT) o 4."
     },
     {
      "id": "p104-l8-2-2",
      "name": "Ścieżka Dzikich Ostępów",
      "text": "Ścieżka Dzikich Ostępów –Kapłan zyskuje dostęp do zdolności 2-giego Kręgu z Ksiąg Druida. Otrzymujesz 2 PU do wydania w obrębie Ksiąg Druida. Zwiększa Żywotność (STA) o 3."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p104-l13-3-0",
      "name": "Gniew Bogów",
      "text": "Gniew Bogów – wszystkie obrażenia zadawane przez zdolności z ksiąg innych niż Kapłana rosną o 1/20 CHA. Zwiększa maksymalną wartość Punktów Opieki do 5."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p104-l17-4-0",
      "name": "Wysoki Kapłan",
      "text": "Wysoki Kapłan – zwiększa ilość Punktów Przygotowania o +1/20 SPT. Zyskujesz 4 PU do wydania na umiejętności podstawowe."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p104-l21-5-0",
      "name": "Boski Opiekun",
      "text": "Boski Opiekun – otrzymujesz wiernego sługę bóstwa jako swojego opiekuna – wybierz typ Towarzysza (tabelka). Otrzyma on Pancerz, jak również bonus do obrażeń ataku/strzału podstawowego o wartości 1/20 SPT. Jeśli Towarzysz umrze, będziesz mógł go ponownie przyzwać po zakończeniu walki (przygotowanie zaklęcia zajmuje 10 minut i wymaga zużycia 1 Punktu Przygotowania, lecz jest to akcja pewna)."
     },
     {
      "id": "p104-l21-5-1",
      "name": "+3 CHA, +2 STA",
      "text": "+3 CHA, +2 STA"
     }
    ]
   }
  ]
 },
 "Kapłan|Krwawy Apostoł": {
  "name": "Krwawy Apostoł",
  "page": 105,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p105-l1-0-0",
      "name": "Moc z Krwi",
      "text": "Moc z Krwi – zyskujesz dostęp do zdolności z mistycznej Księgi Krwi. Tracisz jednak dostęp do zdolności z księgi Dyscypliny."
     },
     {
      "id": "p105-l1-0-1",
      "name": "Krwawy Pakt",
      "text": "Krwawy Pakt – Kapłan może rzucać swoje zdolności za koszt punktów Życia (zamiast Energii). Koszt rzucania zdolności z Księgi Krwi jest równy kosztowi Energii. W przypadku zdolności z innych ksiąg, koszt jest zwiększony o jedną (1) jednostkę."
     },
     {
      "id": "p105-l1-0-2",
      "name": "Ochronne Mojo",
      "text": "Ochronne Mojo – zyskujesz dostęp do pancerzy skórzanych. Zwiększa Żywotność (STA) o 4."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p105-l4-1-0",
      "name": "Kradzież Życia",
      "text": "Kradzież Życia – zadanie obrażeń zdolnościami z Księgi Krwi może przywrócić Kapłanowi punkty Życia o wartości 20% zadanych obrażeń. Efekt może aktywować się maksymalnie raz na turę. Nadmiar leczenia przekształcany jest w osłonę, która utrzymuje się do początku kolejnej tury."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p105-l8-2-0",
      "name": "Krew to Życie",
      "text": "Krew to Życie – twoje maksymalne Życie zwiększa się o 1+1/10 SPT. Można wybrać tylko, jeśli nie jesteś istotą Nieumarłą. Jeśli zostajesz wskrzeszony jako Nieumarły, tracisz ten bonus i musisz wybrać inny bonus tego poziomu."
     },
     {
      "id": "p105-l8-2-1",
      "name": "Wampiryzm",
      "text": "Wampiryzm – raz na godzinę możesz wyssać energię życiową z istoty w zasięgu do 5 jednostek. Jest to darmowa, pewna akcja typu natychmiastowe. Zadaje 1d4+2 obrażeń prawdziwych i przywraca tę samą ilość Życia rzucającemu."
     },
     {
      "id": "p105-l8-2-2",
      "name": "Skażona Krew",
      "text": "Skażona Krew – istoty zranione przez zdolność „Pocisk Krwi” lub „Nova Krwi” otrzymują klątwę. Klątwa ta zadaje im 1 punkt obrażeń prawdziwych na początku ich kolejnych 2 tur. Nie kumuluje się."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p105-l12-3-0",
      "name": "Kula Krwi",
      "text": "Kula Krwi – masz możliwość przeprowadzenia rytuału, który wyssie z istoty krew i zmagazynuje ją w postaci kuli, lewitującej w odległości do 2 j. od Kapłana i podążającej za jego wolą. Istota musi mieć rozmiar średni lub duży i być żywa [nie Nieumarły, Konstrukt, Demon lub byt Pustki]. Przeprowadzenie rytuału zajmuje 10 minut i ma pewny sukces. Kula znika, kiedy Kapłan straci przytomność, uśnie lub po upływie 24 godzin. Kula ma 7+poziom Kapłana punktów Życia. Istota objęta rytuałem otrzymuje obrażenia prawdziwe o wartości Życia Kuli. Możesz kontrolować jedynie 1 kulę na raz. Kula nie może zostać uleczona. Jako akcję [Inną] zajmującą 0,5 tury o pewnym sukcesie, możesz wyssać z Kuli d8+1/20 SPT Życia i przywrócić je sojusznikowi w zasięgu 10 j od Kapłana. Kula znika po wyczerpaniu zapasów zmagazynowanej krwi."
     },
     {
      "id": "p105-l12-3-1",
      "name": "Krwawy Prałat",
      "text": "Krwawy Prałat – zyskujesz dostęp do pancerzy lekkich. Zwiększa Żywotność (STA) o 3."
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p105-l21-4-0",
      "name": "+4 Życia",
      "text": "+4 Życia"
     },
     {
      "id": "p105-l21-4-1",
      "name": "Krwawy Księżyc",
      "text": "Krwawy Księżyc – na niebie dominować zaczyna ogromny Krwawy Księżyc [niezależnie od pory dnia]. Na 5 kolejnych tur, koszt Energii wszystkich twoich zdolności zostaje zmniejszony o połowę. Zdolności z Księgi Krwi zadają w tym okresie obrażenia przebijające [o ile nie zadają już obrażeń przebijających lub prawdziwych]. Użycie „Krwawego Księżyca” jest akcją natychmiastową o pewnym sukcesie. Koszt wynosi 10 punktów Życia, czas rzucania to 1 tura. Można użyć raz na godzinę."
     }
    ]
   }
  ]
 },
 "Kapłan|Zawierzony Smokom": {
  "name": "Zawierzony Smokom",
  "page": 106,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p106-l1-0-0",
      "name": "Stado",
      "text": "Stado – wybierz Smocze Stado z tabeli, któremu służysz. Wpływa na Smocze Błogosławieństwa postaci i zdolności, jakie otrzymujesz przy dalszych awansach. Otrzymujesz 1 Smocze Błogosławieństwo Postaci teraz, jak również na poziomach 4-tym, 12- tym, i 16-tym."
     },
     {
      "id": "p106-l1-0-1",
      "name": "Smocze Skrzydła",
      "text": "Smocze Skrzydła – jeśli suma twojego Ducha (SPT) i Zręczności (AGY) wynosi co najmniej 70, możesz wezwać moc stada, by użyczyło Ci skrzydeł i zdolności latania na 10 minut. Można użyć 1+1/5 poziomu razy na dzień. W czasie lotu nie możesz wykonywać żadnych skomplikowanych akcji [m.in. bitewnych]. Jeśli już posiadałeś zdolność do lotu, możesz dać „ Smocze Skrzydła” wybranemu sojusznikowi, jednak wówczas efekt ten trwa jedynie 1 minutę."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p106-l4-1-0",
      "name": "„Porażenie”, „Pokuta” i „Uderzenie Umysłu” otrzymują Smocze Błogosławieństwo zdolności.",
      "text": "„Porażenie”, „Pokuta” i „Uderzenie Umysłu” otrzymują Smocze Błogosławieństwo zdolności."
     },
     {
      "id": "p106-l4-1-1",
      "name": "Zionięcie",
      "text": "Zionięcie – wywołujesz podmuch wzmocniony Smoczym Błogosławieństwem [Typ: pocisk, stożek; Czas rzucania: 1 tura; Koszt: 3 Energii; Obrażenia: 2d4+1/15 SPT]. Obrażenia zwiększają się o 1d4 na poziomach 10-tym i 20-tym."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p106-l7-2-0",
      "name": "Lot Wiary",
      "text": "Lot Wiary – „Skok Wiary” zapewnia sojusznikowi możliwość latania na kolejną minutę. Efekt może aktywować się maksymalnie 1 raz dziennie na danym sojuszniku. Czas lotu zwiększa się do 5 minut na poziomie 10-tym i do 15 minut na 20-tym. W czasie lotu nie może wykonywać żadnych skomplikowanych akcji [m.in. bitewnych]."
     },
     {
      "id": "p106-l7-2-1",
      "name": "Płomień Aspektów",
      "text": "Płomień Aspektów – „Krzyż Płomieni” zyskuje rozmiar 5x5."
     },
     {
      "id": "p106-l7-2-2",
      "name": "Ryk Smoka",
      "text": "Ryk Smoka – „Krzyk Umysłów” wywołuje Strach (10) u istot do 3 j. od Ciebie. Jeśli przynajmniej 3 cele nie zdadzą testu na Odwagę, refundujesz 0,5 tury."
     },
     {
      "id": "p106-l7-2-3",
      "name": "Ku chwale Azeroth!",
      "text": "Ku chwale Azeroth! – otrzymujesz MBB (1). Udane trafienie atakiem podstawowym (nawet jeśli został zniweczony reakcją) skraca czas rzucania kolejnej zdolności objętej Smoczym Błogosławieństwem w tej turze o 0,5 tury."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p106-l12-3-0",
      "name": "„Pocisk Pustki”, „Zarzut”, „Krzyż Płomieni” oraz „Święta Nova” otrzymują Smocze Błogosławieństwo zdolności.",
      "text": "„Pocisk Pustki”, „Zarzut”, „Krzyż Płomieni” oraz „Święta Nova” otrzymują Smocze Błogosławieństwo zdolności."
     },
     {
      "id": "p106-l12-3-1",
      "name": "Otrzymujesz bonus zależny od posiadanego Smoczego Stada: - Czerwone",
      "text": "Otrzymujesz bonus zależny od posiadanego Smoczego Stada: - Czerwone – użycie zdolności leczącej lub zapewniającej osłonę, zwiększa obrażenia następnej zdolności wzmocnionej Smoczym Błogosławieństwem o 1 [nie kumuluje się] - Zielone – otrzymujesz dostęp do Księgi Odnowienia Druida oraz zdolność „Orzeźwienie” z tej księgi. Po użyciu „Orzeźwienia”, kolejna zdolność ze Smoczym Błogosławieństwem może chwilowo uśpić przeciwnika – wywołać test na Uśpienie (-10). - Brązowe – otrzymujesz +4 PU oraz „Zaklęcie Spowalniające” (z księgi Mocy Tajemnej Maga) objęte Smoczym Błogosławieństwem zdolności. - Niebieskie – otrzymujesz dostęp do Księgi Magii Uniwersalnej Maga oraz 4 PU do wydania na zdolności z tejże księgi. Jeśli posiadasz przynajmniej 40 INT, otrzymujesz dostęp do Kręgu 1. wszystkich Ksiąg Maga. - Czarne – otrzymujesz dostęp do pancerzy skórzanych i lekkich. Użycie na sobie zdolności leczącej lub zapewniającej osłonę aktywuje efekt Smoczego Błogosławieństwa na obszarze rozbłysku."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p106-l16-4-0",
      "name": "Rytuały Obrońców Azeroth",
      "text": "Rytuały Obrońców Azeroth – dostajesz dostęp do rytuału twojego Smoczego Stada. Każdy kosztuje 2 Punkty przygotowania i 1 godzinę czasu."
     }
    ]
   },
   {
    "id": "l20-5",
    "level": 20,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p106-l20-5-0",
      "name": "Apostoł Aspektu",
      "text": "Apostoł Aspektu – wszystkie zdolności ofensywne z ksiąg Kapłana objęte są Smoczym Błogosławieństwem."
     },
     {
      "id": "p106-l20-5-1",
      "name": "Zasłużony Sługa",
      "text": "Zasłużony Sługa – twoja bliskość do smoków upodobania do niego twoje ciało. Otrzymujesz bonusy rasowe oraz upodabniasz się do jednej wybranej rasy Smoczych Służebników. Jeżeli już nim byłeś, otrzymujesz +3 PU oraz +3 do dwóch wybranych cech."
     }
    ]
   }
  ]
 },
 "Kapłan|Łowca Cieni": {
  "name": "Łowca Cieni",
  "page": 107,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p107-l1-0-0",
      "name": "Łowca Duchów",
      "text": "Łowca Duchów – zyskujesz dostęp do zdolności z księgi Strzelectwa łowcy. Tracisz jednak dostęp do zdolności z księgi Światła. Na poziomie 10-tym możesz wybrać talent „Strzelec Wyborowy” z drzewka talentów Łowcy."
     },
     {
      "id": "p107-l1-0-1",
      "name": "Złe Uroki",
      "text": "Złe Uroki – otrzymujesz dostęp do Księgi Cierpienia Czarnoksiężnika. Wszystkie przeliczniki z Inteligencji [INT] zostają zamienione na przeliczniki z Ducha [SPT]. Otrzymujesz 3 PU do wydania na zdolności aktywne z tej księgi."
     },
     {
      "id": "p107-l1-0-2",
      "name": "Ochronne Mojo",
      "text": "Ochronne Mojo – zyskujesz dostęp do pancerzy skórzanych. Zwiększa Żywotność (STA) o 4."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p107-l4-1-0",
      "name": "Strzały Uroków",
      "text": "Strzały Uroków – możesz wytworzyć wzmocnione magicznie strzały. Wybierasz jedną znaną Ci zdolność 1-wszego Kręgu o czasie rzucania 0,5 tury, która jest typu pocisk lub natychmiastowe, a za koszt 1 Punkt Przygotowania może ona zostać zaklęta w wybrany kawałek amunicji. Kiedy wystrzeliwujesz strzał podstawowy [po sukcesie rzutu na trafienie, ale przed reakcjami celu], możesz zdecydować by użyć Strzały Uroków. Kiedy strzał trafi w cel [musi wystąpić rzut na obrażenia, nie ma znaczenia jednak czy życie celu spadnie], zostanie celem tej zdolności [jej sukces jest pewny, bez kosztu Energii]. Możesz posiadać 4+1/5 poziomu wzmocnionych strzał na raz."
     },
     {
      "id": "p107-l4-1-1",
      "name": "+3 PER",
      "text": "+3 PER"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p107-l7-2-0",
      "name": "Opończa Cieni",
      "text": "Opończa Cieni – Ukrycie zapewniane przez zdolność „Zanikanie” utrzymuje się przez 10 minut. Jeśli posiadasz „Ukrycie (3)”, otrzymujesz bonus +10 do szansy na pozostanie w Ukryciu po strzale z łuku, a strzały wykonane z Ukrycia mają +2% szansy na trafienie krytyczne."
     },
     {
      "id": "p107-l7-2-1",
      "name": "Mojo Szybkości",
      "text": "Mojo Szybkości – zwiększa Szybkość Łowcy Cieni o 1/10 SPT. W turze zaskoczenia, Łowca Cieni zyskuje dodatkowe 0,5 tury."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p107-l13-3-0",
      "name": "Mojo Znachorów",
      "text": "Mojo Znachorów – zyskujesz dostęp do zdolności 1-wszego Kręgu z Ksiąg Powietrza, Ognia, Ziemi i Wody Szamana. Zyskujesz pulę 2 PU do wykorzystania na zdolności z tych Ksiąg. Możesz wzmocnić swoje strzały zdolnościami z tych ksiąg nawet, jeśli zajmują one 1 turę czasu rzucania, jednak możesz posiadać jedynie 2 strzały wzmocnione tymi zdolnościami. Zyskujesz również zdolność „Zły Urok” z Księgi Harmonii Szamana."
     },
     {
      "id": "p107-l13-3-1",
      "name": "Mojo Myśliwych",
      "text": "Mojo Myśliwych – zyskujesz pulę 3 PU do wykorzystania na umiejętności podstawowe. Akcja Celowanie zwiększa również szansę na sukces kolejnej akcji reakcji o 5. Dodatkowo, możesz raz na turę użyć akcji Celowanie jako akcji darmowej, jednak za koszt 1 punktu Kondycji"
     },
     {
      "id": "p107-l13-3-2",
      "name": "Mojo Bestii",
      "text": "Mojo Bestii – zyskujesz dostęp do zdolności 1-wszego i 2-giego z Księgi Dzikości Druida. Przeliczniki ze Zręczności [AGY] dla tych zdolności są zamienione na przeliczniki z Ducha [SPT]. Zyskujesz 3 PU do wydania na zdolności z tej Księgi."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p107-l19-4-0",
      "name": "Strzały Większych Uroków",
      "text": "Strzały Większych Uroków – od teraz możesz wzmacniać swoje strzały znanymi Ci zdolnościami z Kręgu 2-giego i 3-ciego [natychmiastowe lub pocisk]. Możesz posiadać przy sobie do 2 strzał wzmocnionych takimi zdolnościami [wliczają się również do całkowitego limitu 5 Wzmocnionych Strzał]. Wytworzenie strzały z zaklęciem Kręgu 2-giego lub 3-ciego wymaga użycia 2 Punktów Przygotowania."
     },
     {
      "id": "p107-l19-4-1",
      "name": "+2 Punkty Przygotowania",
      "text": "+2 Punkty Przygotowania"
     }
    ]
   }
  ]
 },
 "Kapłan|Prorok": {
  "name": "Prorok",
  "page": 108,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p108-l1-0-0",
      "name": "Jasnowidzenie",
      "text": "Jasnowidzenie – na początku sesji wykonujesz 3 rzuty d100. Rzuty te mogą odpowiadać akcjom z przyszłości. Gdy istota którą widzisz wykonuje test, którego jesteś świadomy, możesz podmienić wynik rzutu z jedną z wyrzuconych przez Ciebie kości. Możesz zamienić rzuty swoje, sojusznika lub wroga. Podmiana następuje po ujawnieniu efektu rzutu [np. trafienie, trafienie kryt., niepowodzenie itp.]. Rzut sprzed zamiany uważany jest za alternatywną przyszłość, która się nie wydarzyła. Zamiany można użyć 1 raz na turę (obecnej istoty)"
     },
     {
      "id": "p108-l1-0-1",
      "name": "Świadek Przeznaczenia",
      "text": "Świadek Przeznaczenia – kiedy osiągniesz 40 SPT, zyskujesz 1 dodatkowy Punkt Przeznaczenia."
     },
     {
      "id": "p108-l1-0-2",
      "name": "Mędrzec",
      "text": "Mędrzec – twoja Inteligencja rośnie o 5+1/5 SPT."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p108-l4-1-0",
      "name": "Zamyślenie Proroka",
      "text": "Zamyślenie Proroka – możesz pogrążyć się w zadumie, by zapytać siły wyższe o odpowiedź na jasno określone przez siebie pytanie. Pytanie nie powinno tyczyć się wyników określonych akcji, a informacji statycznych [lokacja, tożsamość itp.]. Odpowiedź najczęściej pojawi się w formie wizji, nie zawsze łatwej do interpretacji. Nie musi ona zawierać dokładnej odpowiedzi na zadane pytanie. Przeprowadzenie rytuału zajmuje 30 minut. Możesz przeprowadzić 1 rytuał dziennie."
     },
     {
      "id": "p108-l4-1-1",
      "name": "+4 SPT",
      "text": "+4 SPT"
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p108-l9-2-0",
      "name": "Prorok Światłości",
      "text": "Prorok Światłości – użycie Jasnowidzenia umożliwia Prorokowi rzucenie „Szybkiego Uzdrowienia” jako akcji darmowej z bazowym kosztem energii. Jeśli wartość użyta przy podmianie mieście się w zakresie trafienia krytycznego Proroka, może zamiast tego użyć „Uzdrowienia”. Efekt może się aktywować raz na turę."
     },
     {
      "id": "p108-l9-2-1",
      "name": "Prorok Pustki",
      "text": "Prorok Pustki – użycie Jasnowidzenia umożliwia Prorokowi rzucenie „Uderzenia Umysłu” jako akcji darmowej z bazowym kosztem energii. Jeśli wartość użyta przy podmianie mieści się w zakresie trafienia krytycznego Proroka, może zamiast tego użyć „Pocisku Pustki”. Efekt może się aktywować raz na turę."
     },
     {
      "id": "p108-l9-2-2",
      "name": "Prorok Bogów",
      "text": "Prorok Bogów – jeśli nie posiadasz już reakcji, możesz zapłacić 2 punkty Energii, by móc wykonać kolejną reakcję. Twoja szansa na sukces tej reakcji jest większa o 3+1/10 SPT. Efektu tego można użyć nie więcej niż raz na turę."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p108-l13-3-0",
      "name": "Skupienie na Wizji",
      "text": "Skupienie na Wizji – akcja „Skupienie” zajmuje teraz jedynie 0,5 tury. Dodatkowo zapewnia ona zwiększenie wartości obrażeń, leczenia lub osłony będących efektem najbliższej rzuconej z sukcesem zdolności Proroka (w tej lub kolejnej turze) o 1d4."
     },
     {
      "id": "p108-l13-3-1",
      "name": "Prorocze sny",
      "text": "Prorocze sny – na początku sesji wykonujesz dodatkowy rzut na Jasnowidzenie. Użycie Jasnowidzenia regeneruje Ci 2 punkty Energii."
     },
     {
      "id": "p108-l13-3-2",
      "name": "Sprawdzające się wizje",
      "text": "Sprawdzające się wizje – szansa na sukces kolejnej akcji celu Jasnowidzenia rośnie o 20 (sojusznik) lub spada o 20 (wróg)."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p108-l19-4-0",
      "name": "Ten, który zmienia teraźniejszość",
      "text": "Ten, który zmienia teraźniejszość – ilekroć używasz Punktu Przeznaczenia, by przerzucić szansę na sukces jednej z akcji, rzut odbywa się 2 razy i wybierany jest korzystniejszy wynik."
     },
     {
      "id": "p108-l19-4-1",
      "name": "Ten, który odmienia kolej rzeczy",
      "text": "Ten, który odmienia kolej rzeczy – możesz użyć swojego Punktu Przeznaczenia, by móc przerzucić rzut sojuszniczego celu [nie musi być chętny]. Jest to darmowa reakcja, którą możesz użyć raz na turę. Dodatkowo, zyskujesz 1 dodatkowy Punkt Przeznaczenia."
     },
     {
      "id": "p108-l19-4-2",
      "name": "Ten, który łamie przeznaczenie",
      "text": "Ten, który łamie przeznaczenie – raz na dzień, możesz zużyć 2 Punkty Przeznaczenia, by użyć akcji „Trybu Heroicznego” bez niszczenia swojego Punktu Przeznaczenia."
     },
     {
      "id": "p108-l19-4-3",
      "name": "Ten, który widzi przyszłości",
      "text": "Ten, który widzi przyszłości – na początku sesji wykonujesz 1 dodatkowy rzut na „Jasnowidzenie”."
     }
    ]
   }
  ]
 },
 "Kapłan|Strażnik Umarłych": {
  "name": "Strażnik Umarłych",
  "page": 109,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p109-l1-0-0",
      "name": "Moc Cmentarzy",
      "text": "Moc Cmentarzy – Kapłan zyskuje dostęp do Księgi Nekromancji. Zyskuje zdolność „Kolekcjoner Dusz” i 2 PU na inne zdolności z tej księgi. Jeśli Kapłan uwalnia po walce przynajmniej 3 fragmenty dusz, regeneruje on 1 użyty Punkt Przeznaczenia."
     },
     {
      "id": "p109-l1-0-1",
      "name": "Kapłan Śmierci",
      "text": "Kapłan Śmierci – zwiększa obrażenia zadawane przez Kapłana istotom Nieumarłym o +2."
     },
     {
      "id": "p109-l1-0-2",
      "name": "Otrzymujesz umiejętność „Wytrzymałość (1)”.",
      "text": "Otrzymujesz umiejętność „Wytrzymałość (1)”."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p109-l3-1-0",
      "name": "Opiekun Grobów",
      "text": "Opiekun Grobów – Kapłan zyskuje zdolność „Studnia Dusz”. Jeśli zmarły jest traktowany z szacunkiem (Kapłan dba o jego spoczynek, jego motywacje są dyktowane spokojem zmarłego), a dusza nie jest wroga Kapłanowi, zyskuje on +30 bonusu do rzutu na Umiejętności Magiczne potrzebne do przywoływania ducha, a limit jednej próby przywołania duszy na dzień zostaje zamieniony na okres 10 minut."
     },
     {
      "id": "p109-l3-1-1",
      "name": "+2 STR, +2 SPT, +3 STA",
      "text": "+2 STR, +2 SPT, +3 STA"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p109-l8-2-0",
      "name": "Ryty Auchenai’ów",
      "text": "Ryty Auchenai’ów – jeśli w ciągu tury uzdrowiłeś sojusznika, generujesz na jej koniec 1 Fragment Duszy. Kumuluje się maksymalnie 2 razy. Zapewnia postaci +1 Punkt Przygotowania."
     },
     {
      "id": "p109-l8-2-1",
      "name": "Służba Bóstwu Śmierci",
      "text": "Służba Bóstwu Śmierci – obrażenia zadawane przez zdolności z Księgi Nekromancji rosną o 1+1/20 SPT, a Maksymalna Energia o +3."
     },
     {
      "id": "p109-l8-2-2",
      "name": "Aura Grobu",
      "text": "Aura Grobu – Kapłan, jak i wszystkie wybrane przez niego istoty w promieniu do 10 j. otrzymują +5 Odwagi, jak również bonus +1 do wszystkich obrażeń zadawanych Nieumarłym, jak również postaciom posiadającym dostęp do Księgi Nekromancji (z wyłączeniem Kapłana i innych Strażników Umarłych)."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p109-l12-3-0",
      "name": "Łaska Śmierci",
      "text": "Łaska Śmierci – kiedy otrzymujesz obrażenia i masz z tego powodu stracić przytomność, otrzymujesz dodatkową pełną turę (można użyć raz na godzinę). Zdolność nie aktywuje się, jeśli otrzymane obrażenia są wystarczające do zabicia postaci. Tracisz przytomność dopiero, jeśli na jej koniec twoje Życie nadal pozostaje ujemne. Jeśli postać posiada już zdolność z tożsamym efektem, zamiast tego otrzymuje +4 Życia, +2 Energii, jak również +2 PU do wykorzystania na dowolne zdolności."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p109-l16-4-0",
      "name": "Całun Zmarłych",
      "text": "Całun Zmarłych – jeśli suma Energii i Fragmentów Dusz zużyta w ciągu tury przez postać wyniosła 10 lub więcej, na jej koniec Kapłan lub wybrana przez niego postać w zasięgu do 10 j. zyskuje 2d4+2 punktów Osłony, która utrzymuje się do końca kolejnej tury Kapłana."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p109-l21-5-0",
      "name": "Wsparcie Poległych",
      "text": "Wsparcie Poległych – Kapłan wzywa na pomoc sprzymierzone duchy. W zasięgu do 12 j. od Kapłana pojawia się dwóch Wiernych Zmarłych. Istoty pomagają w walce, wykonując prośby Strażnika, utrzymując się przez 10 tur. Jest to pewna akcja typu przywołanie o czasie rzucania 0,5 tury, której koszt wynosi 6 Energii i 1 Punkt Przygotowania. Jeśli wartość życia Kapłana jest obecnie niższa niż 50% wartości maksymalnej, zdolność ta staje się akcją darmową."
     },
     {
      "id": "p109-l21-5-1",
      "name": "+1 Punkt Przygotowania, +2 SPT",
      "text": "+1 Punkt Przygotowania, +2 SPT Dusze przychodzące na pomoc za pomocą „Armii Umarłych” mogą mieć różne pochodzenie, np.: zmarli przodkowie, czy ofiary wroga z którym herosi się mierzą. Mogą być to również polegli Bohaterowie Graczy lub Postacie Niezależne, które mimo swego upadku, przybywają by wspomóc dawnych towarzyszy w trudnej godzinie. Zaleca się, by w takim przypadku Mistrz Gry modyfikował cechy i zdolności Wiernego Zmarłego, by ten odpowiadał bardziej swojej żywej wersji, zachowując jednak podobny poziom mocy, co standardowy duch."
     }
    ]
   }
  ]
 },
 "Kapłan|Dziedzic Starożytnych": {
  "name": "Dziedzic Starożytnych",
  "page": 110,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p110-l1-0-0",
      "name": "Adept Słońca",
      "text": "Adept Słońca – po użyciu „Porażenia” lub „Pokuty”, następna zdolność lecząca z Księgi Światła Kapłana może zostać użyta na wrogu by zadać mu obrażenia zamiast go wyleczyć [przebijające, Ogień]."
     },
     {
      "id": "p110-l1-0-1",
      "name": "Opiekun Kolebki",
      "text": "Opiekun Kolebki – postać zyskuje dostęp do 1- wszego Kręgu Księgi Odnowienia Druida i 3 PU do wydania na zawarte w niej zdolności. Po uzdrowieniu sojusznika zdolnością z Ksiąg Kapłana, czas rzucania następnej zdolności z Księgi Druida spada o 0,5 tury, jednak jej koszt wzrasta o +1 Energii (efekt może nastąpić maksymalnie raz na turę)."
     },
     {
      "id": "p110-l1-0-2",
      "name": "Akolita Starożytnych",
      "text": "Akolita Starożytnych – postać zyskuje „Mistycyzm (2, 3, 4)”, jak również „Wyczucie Aury (2, 3)” (niezależnie od wymagań poziomu). Kiedy postać zużyje w swojej turze przynajmniej 6 punktów Energii, może wyprowadzić w cel w zasięgu do 10 j. pocisk magii, która zada przy trafieniu 1d4+1/20 SPT punktów obrażeń przebijających [Magia Tajemna] (jest to darmowa zdolność o szansie UM-10)."
     },
     {
      "id": "p110-l1-0-3",
      "name": "Strażnik Zniszczenia",
      "text": "Strażnik Zniszczenia – kiedy postać używa zdolności zadającej obrażenia od „Cienia”, może przed wykonaniem rzutu dodać do ich wartości dodatkowo 1d4, jednak generując przy tym 1d4-1 Szaleństwa lub może zmniejszyć ich wartość o 1d4 w celu zmniejszenia poziomu Szaleństwa o 1d4+1."
     }
    ]
   },
   {
    "id": "l6-1",
    "level": 6,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p110-l6-1-0",
      "name": "Plaga Krwi",
      "text": "Plaga Krwi – postać zyskuje dostęp do 1-wszego Kręgu Księgi Krwi, jak również jej Żywotność (STA) wzrasta o +3. Możesz poświęcić 1 godzinę i 3 Punkty Przygotowania, by przemienić wodę w zbiorniku wodnym w niezdatną do picia, zatrutą krew – efekt utrzymuje się w promieniu do 1/5 SPT km od punktu rytuału i trwa do 1/20 CHA dni. W przypadku niewielkich zbiorników wodnych bez stałej wymiany wody (studnie, stawy) efekt utrzymuje się do 10x razy dłużej (ocenia Mistrz Gry)."
     },
     {
      "id": "p110-l6-1-1",
      "name": "Plaga Szarańczy",
      "text": "Plaga Szarańczy – przywołujesz Rój Szarańczy w zasięgu 8 j. na okres 4 tur. Jest to akcja pewna o czasie rzucania 0,5 tury i koszcie 1 Punktu Przygotowania. Jeśli na użycie zdolności poświęcono zamiast tego 1 minutę, czas przywołania zostaje wydłużony do 1 doby. Na raz można kontrolować jedynie jeden Rój Szarańczy."
     },
     {
      "id": "p110-l6-1-2",
      "name": "Plaga Owrzodzeń",
      "text": "Plaga Owrzodzeń – postać zyskuje dostęp do 1- wszego poziomu Księgi Cierpienia Czarnoksiężnika. Współczynniki z Inteligencji (INT) tej księgi zostają zamienione na wartości Ducha (SPT). Akcje ofensywne Kapłana i przywołane przez niego istoty zadają +1 obrażeń celowi objętemu zdolnością „Agonia”."
     },
     {
      "id": "p110-l6-1-3",
      "name": "Plaga Ciemności",
      "text": "Plaga Ciemności – zdolności z Księgi Cieni Kapłana nakładają na cel specjalne efekty do końca kolejnej tury Kapłana. Jeśli cel jest sprzymierzeńcem zyskuje Ochronę (10). Jeśli cel jest wrogiem, zyskuje on klątwę nakładającą karę - 4% na trafienie krytyczne i -15 do testów na Spostrzegawczość. Efekty nie kumulują się."
     },
     {
      "id": "p110-l6-1-4",
      "name": "Plaga Żab",
      "text": "Plaga Żab – zyskujesz zdolność „Zły Urok” Szamana. Zyskujesz możliwość przywołania dwóch Ogromnych Żab w zasięgu 8 j. które będą słuchać twoich poleceń przez 1/10 SPT tur. Koszt przywołania Ogromnych Żab to 1 Punkt Przygotowania i 4 punkty Energii, a jego czas rzucania to 0,5 tury [akcja typu „Inne”, pewna]. Ilość przywołanych żab zwiększa się o +1 na poziomach 14-tym i 22-gim."
     }
    ]
   },
   {
    "id": "l11-2",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p110-l11-2-0",
      "name": "Zmumifikowani Strażnicy",
      "text": "Zmumifikowani Strażnicy – Kapłan wzywa przodków krainy, by stanęli do walki. Przywołujesz 2 Mikro-mumie i 1 Czcigodną Mumię. Pozostają one pod twoją komendą przez maksymalnie 10 tur. Można użyć nie częściej niż raz dziennie, jako pewną akcję o czasie użycia 1 tury."
     },
     {
      "id": "p110-l11-2-1",
      "name": "Straż Obelisku Słońca",
      "text": "Straż Obelisku Słońca – postać zyskuje +4 CHA i +4 STA. Jeśli posiadasz bonus „Adept Słońca”, koszt Energii twoich zdolności leczących spada o -1. Jeśli posiadasz bonus „Opiekun Kolebki”, zyskujesz 1 dodatkowy Punkt Przygotowania."
     },
     {
      "id": "p110-l11-2-2",
      "name": "Kroniki Obelisku Księżyca",
      "text": "Kroniki Obelisku Księżyca – zyskujesz +6 INT i +3 SPT. Jeśli posiadasz bonus „Akolita Starożytnych”, zyskujesz również +10 Maksymalnej Energii. Jeśli posiadasz bonus „Strażnik Zniszczenia”, zyskujesz dostęp do 1-wszego Kręgu Księgi Zniszczenia Czarnoksiężnika, jednak typ obrażeń zdolności w niej zawartych zmienia się na „Cień”."
     }
    ]
   },
   {
    "id": "l17-3",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p110-l17-3-0",
      "name": "Armie Bogów",
      "text": "Armie Bogów – postać zyskuje na koniec tury premie, które zależne są od liczby posiadanych przez siebie istot przywołanych: jeśli postać kontroluje 3 istoty lub więcej, zyskuje do końca następnej tury +1 Odporności na Magię; jeśli kontroluje 6 istot lub więcej, regeneruje na początku najbliższej tury dodatkowo +1 Energii; jeśli kontroluje 9 istot lub więcej, w ciągu najbliższej tury może wykonać darmową akcję „Ruch”; jeśli kontroluje 12 istot lub więcej, zyskuje osłonę o wartości 2d4+1/2 poziomu, która utrzymuje się do końca następnej tury."
     },
     {
      "id": "p110-l17-3-1",
      "name": "Księgi Uldum",
      "text": "Księgi Uldum – kiedy postać używa zdolności aktywnej z jednej z dostępnych sobie Ksiąg, zyskuje premię +1 do obrażeń od zdolności, która może się kumulować (nie obrażenia w czasie, nie obszarowe). Kiedy postać zamierza użyć zdolności z Księgi, która daje już bonus do obrażeń z tego efektu, wszystkie ładunki kumulacji są tracone i zdolność resetuje się. Wszystkie ładunki są tracone po walce."
     }
    ]
   },
   {
    "id": "l22-4",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p110-l22-4-0",
      "name": "Tytaniczny Kolos",
      "text": "Tytaniczny Kolos – postać może poświęcić 10 minut, 2 Punkty Przygotowania i 1 Kryształ Magiczny, by przywołać Tytanicznego Kolosa. Kolos nie jest bezpośrednio kontrolowany, jednak jest skłonny wykonywać komendy tak długo, jak są zgodne z wolą jego Mistrzów. Kolos musi wrócić do swojej Placówki w ciągu 1 doby. Nie można przywołać kolejnego Kolosa, póki obecny jest pod twoimi nakazami. Kolos zyskuje dodatkowy efekt, zależny od wybranego bonusu ze ścieżki z poziomu 11-tego:  „Zmumifikowani Strażnicy” – kiedy Życie Kolosa spadnie do 0, jego Życie zostanie ustawione na 3d8+8. Efekt może nastąpić maksymalnie 1 raz na dobę.  „Straż Obelisku Słońca” – Kapłan otrzymuje efekt „Dar Słońca”, który zapewnia premię +5 do CHA, SPT, STA. Efekt utrzymuje się dopóki Kolos jest w zasięgu do 15 j. od Kapłana.  „Kroniki Obelisku Księżyca” - kiedy Kapłan używa zdolności, Kolos może raz na turę zwiększyć wartość jej obrażeń/leczenia/osłony o 1d4. Efekt może być użyty maksymalnie 2d4 razy na godzinę (rzut wykonywany na początku pierwszej walki w ciągu godziny)."
     }
    ]
   }
  ]
 },
 "Kapłan|Mentalista": {
  "name": "Mentalista",
  "page": 112,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p112-l1-0-0",
      "name": "Naginanie Woli",
      "text": "Naginanie Woli – otrzymujesz dostęp do Księgi Dominacji. Otrzymujesz zdolność „Natarcie Umysłu” z tej księgi. Tracisz dostęp do Księgi Światła Kapłana. Na poziomie 10 zamiast wybrać jeden z talentów, możesz otrzymać dostęp do Kręgu III Księgi Dominacji i bonus +5 na szanse wszystkich zdolności z tej księgi."
     },
     {
      "id": "p112-l1-0-1",
      "name": "+3 INT, +2 SPT",
      "text": "+3 INT, +2 SPT"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p112-l3-1-0",
      "name": "Wymęczona Jaźń",
      "text": "Wymęczona Jaźń – jeśli cel posiada na sobie co najmniej 2 efekty negatywne wywołane przez Mentalistę, jego Odporność na Magię spada o 2. Jeśli nie posiadał Odporności na Magię, otrzymuje obrażenia magiczne zwiększone o 1."
     },
     {
      "id": "p112-l3-1-1",
      "name": "Uleczona Jaźń",
      "text": "Uleczona Jaźń – możesz przeprowadzać rytuał, lecząc umysł sojuszników ze starych ran. Możesz pomóc im wyzbyć się dawnych traum (w tym efektów Fobii i Manii), jak również zmniejszyć w ten sposób Szaleństwo o 1d4. Koszt to 1 godzina czasu oraz 1 j. pyłu magicznego."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p112-l8-2-0",
      "name": "Mentalne Zwierciadło",
      "text": "Mentalne Zwierciadło – jeśli Kapłan lub dowolny sojusznik miałby zostać objęty negatywnym efektem, na którego sukces wykonuje się rzut na Koncentrację lub Odwagę, może zniwelować go i wybrać rzucającego jako cel tego efektu. Efekt może aktywować się raz na godzinę."
     },
     {
      "id": "p112-l8-2-1",
      "name": "Tarcza Umysłu",
      "text": "Tarcza Umysłu – trafienia krytyczne zdolności z Księgi Dominacji i Cienia zwiększają kolejną Osłonę rzuconą na sojusznika o 1/10 INT. Zwiększa szansę na trafienie krytyczne o 1/10 INT."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p112-l12-3-0",
      "name": "Głowa nie od parady",
      "text": "Głowa nie od parady – zamiast użyć „Parady”, możesz użyć dowolnej zdolności ofensywnej typu „Cień” lub „Dominacja” w celu redukcji obrażeń od ataku (przed redukcją przez Pancerz) o wartość obrażeń ze zdolności. Jeśli twoja wartość będzie wyższa, nadmiar przechodzi na atakującego jako obrażenia prawdziwe."
     },
     {
      "id": "p112-l12-3-1",
      "name": "Manipulacja emocji",
      "text": "Manipulacja emocji – umożliwia naginać skruchę i poczucie winy wrogów. Możesz wydać 3 Energii 1 Punkt Przygotowania, by zresetować czasy odnowienia „Pokuty” i „Zarzutu”."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p112-l17-4-0",
      "name": "Natłok myśli",
      "text": "Natłok myśli – „Natarcie Umysłu” staje się darmową reakcją, z szansą na sukces zmniejszoną o 25. Można użyć jej 2 razy na kolejkę inicjatywy."
     },
     {
      "id": "p112-l17-4-1",
      "name": "Złe emocje",
      "text": "Złe emocje – otrzymujesz zdolność „Uderzenie Wizji” z Księgi Cienia. Efekty dodatkowe obejmują również „Natarcie Umysłu” i zwiększają kostkę obrażeń tej zdolności z 1d4 do 1d6."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p112-l23-5-0",
      "name": "Kontrola Umysłu",
      "text": "Kontrola Umysłu – możesz przeprowadzić rytuał na unieruchomionej, przytomnej istocie, by zmienić ją w twojego oddanego sojusznika. Będzie traktował Cię jak bliskiego przyjaciela. Szczegóły rytuału są opisane w tabeli."
     },
     {
      "id": "p112-l23-5-1",
      "name": "Nadanie Świadomości",
      "text": "Nadanie Świadomości – możesz nadać umysł przedmiotowi, który go nie posiada. Może udzielić informacji jakich był świadkiem gdy jeszcze nie był świadomy i służyć u twojego boku, według tabeli. Rytuał trwa godzinę. Możesz nadać świadomość 1 przedmiotowi na raz – po nadaniu świadomości innemu przedmiotowi, poprzedni ją traci."
     }
    ]
   }
  ]
 },
 "Kapłan|Kapłan Banku Światowego": {
  "name": "Kapłan Banku Światowego",
  "page": 113,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p113-l1-0-0",
      "name": "Wyczucie Pieniądza",
      "text": "Wyczucie Pieniądza – zyskujesz „Wyczucie Aury (2)”. Możesz używać umiejętności „Wyczucie Aury”, by wyczuć przybliżoną wartość majątku, jaki posiada dana istota."
     },
     {
      "id": "p113-l1-0-1",
      "name": "Zasięg Pieniądza",
      "text": "Zasięg Pieniądza – jeśli posiadasz przy sobie przynajmniej 10 srebrnych monet, zasięg twoich zdolności wzrasta o +1 j. (jeśli posiadasz co najmniej 1 złotą monetę, bonus ten wzrasta do +2 j.)."
     },
     {
      "id": "p113-l1-0-2",
      "name": "Otrzymujesz umiejętność „Targowanie (1 i 2)”.",
      "text": "Otrzymujesz umiejętność „Targowanie (1 i 2)”."
     },
     {
      "id": "p113-l1-0-3",
      "name": "+2 CHA, +2 AGY",
      "text": "+2 CHA, +2 AGY"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p113-l4-1-0",
      "name": "Słowo Mocy: Inflacja",
      "text": "Słowo Mocy: Inflacja – postać może poświęcić 2 Punkty Przygotowania, by przeprowadzić 10 minutowe nabożeństwo z szansą na sukces 91% - jeśli zda, wytwarza ona ilość monet (według tabeli), która spełnia wszystykie wymogi autentyczności."
     },
     {
      "id": "p113-l4-1-1",
      "name": "Słowo Mocy: Deflacja",
      "text": "Słowo Mocy: Deflacja – postać poświęca 1 monetę, by zyskać bonus do końca obecnego dnia (bonus zależny od jakości poświęconej monety): - moneta miedziana - +1 do wszystkich Cech; - moneta srebra - +3 do wszystkich Cech; - moneta złota - +6 wszystkich Cech, +1 do Pancerza, +3 do Szybkości. Jest to darmowa akcja pewna. Bonusy zapewniane przez „Słowo Mocy: Deflacja” nie kumulują się."
     }
    ]
   },
   {
    "id": "l10-2",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego]:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p113-l10-2-0",
      "name": "Święte Słowo: Zwrot Podatku [„Zawierzenie Światłu”]",
      "text": "Święte Słowo: Zwrot Podatku [„Zawierzenie Światłu”] – postać przywraca wybranemu celowi połowę brakujących punktów Życia, Energii, Kondycji i Punktów Przygotowania. Jest to pewna akcja typu „natychmiastowe” o czasie rzucania 0,5 tury. Można użyć raz na godzinę."
     },
     {
      "id": "p113-l10-2-1",
      "name": "Słowo Mocy: Lokata [„Służba Dyscyplinarna”]",
      "text": "Słowo Mocy: Lokata [„Służba Dyscyplinarna”] – na początku walki możesz zaproponować chętnym istotom (nie sobie) w zasięgu do 10 j. poświęcenie punktów Energii lub Kondycji o wartości 1+1/10 CHA (Kapłana). Począwszy od 8-1/15 CHA tury walki (min. tura 3) wszystkie istoty, które złożyły „lokatę” będą regenerować +1/20 CHA (Kapłana) punktów poświęconego zasobu na początku swojej tury. Efekt utrzymuje się do końca walki."
     },
     {
      "id": "p113-l10-2-2",
      "name": "Słowo Cienia: Wyzysk [„Objęcia Cieni”]",
      "text": "Słowo Cienia: Wyzysk [„Objęcia Cieni”] – kiedy zadajesz obrażenia zdolnością z Księgi Cienia, generujesz 1 ładunek „Wyzysku” (zdolności typu obszarowe i grad mogą nałożyć maksymalnie 1 ładunek). Ładunki resetują się w ciągu 1 ładunek na minutę poza walką. Postać może użyć 4 ładunków, by (jako akcja natychmiastowa, pewna, darmowa, zasięg: 10 j.) zadać celowi 1d4+1/15 SPT obrażeń prawdziwych i przywrócić sobie tyle samo punktów Życia (jeśli postać posiada maksymalną ilość punktów Życia, zamiast tego przywraca punkty Energii). Postać może poświęcić 6 ładunków, by przywrócić sobie 1 Punkt Przygotowania (nie więcej niż 1 na dzień)."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p113-l14-3-0",
      "name": "Deszcz Monet",
      "text": "Deszcz Monet – zsyłasz na cel lawinę duchowych monet. Można użyć 1 raz na 4 tury. Jeśli zdolność zada obrażenia wszystkimi 4 instancjami obrażeń gradu, regenerujesz 1 Punkt Przygotowania sobie lub sojusznikowi w zasięgu do 10 j. – nie więcej niż 1 Punkt Przygotowania na istotę na dzień. [typ: natychmiastowe, grad, przebijające; obrażenia: 1d4+1/15 CHA; czas rzucania: 0,5 tury; zasięg: 10 j.; szansa: UM]."
     },
     {
      "id": "p113-l14-3-1",
      "name": "Słowo Mocy: Ubezpieczenie",
      "text": "Słowo Mocy: Ubezpieczenie – możesz wykonać nabożeństwo o czasie trwania 10 minut, w trakcie którego poświęcasz 10 srebrnych monet. Kiedy masz umrzeć lub stracić przytomność, możesz zamiast tego aktywować efekt nabożeństwa, by otrzymać osłonę o wartości 10+1/5 CHA + 1/10 SPT, która utrzyma się do końca twojej najbliższej tury. Efekt nabożeństwa utrzymuje się do końca dnia lub użycia jego efektu. Jeśli postać nie aktywowała w ciągu dnia efektu osłony, koszt w kolejnym dniu zostaje obniżony o -1/20 CHA srebra."
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p113-l21-4-0",
      "name": "Żywiołak Pieniądza",
      "text": "Żywiołak Pieniądza –możesz przywołać potężnego Żywiołaka Pieniądza, który będzie walczył po twojej stronie przez najbliższą minutę. Moc Żywiołaka będzie zależna od twojej Charyzmy i posiadanego majątku. [typ: przywołanie; koszt: 10 Energii; czas rzucania: 0,5 tury; zasięg: 5 j.; szansa: pewne]. Można użyć raz na godzinę."
     }
    ]
   }
  ]
 },
 "Kapłan|Opiekun Świętych Płomieni": {
  "name": "Opiekun Świętych Płomieni",
  "page": 114,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p114-l1-0-0",
      "name": "Święte Płomienie",
      "text": "Święte Płomienie – Kapłan zyskuje dostęp do Księgi Ognia Maga, ale traci dostęp do zdolności Księgi Cienia Kapłana. Modyfikatory obrażeń z Inteligencji (INT) zostają zamienione na Ducha (SPT)."
     },
     {
      "id": "p114-l1-0-1",
      "name": "Świetliste Uderzenie",
      "text": "Świetliste Uderzenie – postać zyskuje zdolność „Uderzenie Płomieni”. Koszt zdolności jest zwiększony o 2 punkty Energii i 1 Kondycji, a jej obrażenia zostają zmieniona na 1d8+1/15 SPT. „Uderzenie Płomieni” nie zadaje już obrażeń sojusznikom, a zamiast tego uzdrawia ich za połowę wartości zadanych obrażeń [jeśli zdolność została użyta w zakresie trafienia krytycznego, wartość uzdrowienia wynosi 100% obrażeń]."
     },
     {
      "id": "p114-l1-0-2",
      "name": "+2 SPT, +2 PER",
      "text": "+2 SPT, +2 PER"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p114-l4-1-0",
      "name": "Uzdrawiające Płomienie",
      "text": "Uzdrawiające Płomienie – postać otrzymuje zdolność „Podpalenie”. „Podpalenia” można użyć na sojuszniku, by zdolność uzdrawiała cel zamiast zadawać mu obrażenia."
     },
     {
      "id": "p114-l4-1-1",
      "name": "Puryfikacja",
      "text": "Puryfikacja – zwiększa szansę na sukces akcji ofensywnych wymierzonych przeciwko Nieumarłym o 5, oraz zadawane im obrażenia o 1. Jeśli „Uderzenie Płomieni” zada obrażenia przynajmniej 1 istocie Nieumałej, wszyscy sojusznicy w jej zasięgu zostają uzdrowieni o dodatkowe 1d4 punkty Życia."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p114-l9-2-0",
      "name": "Pocisk Złotych Płomieni",
      "text": "Pocisk Złotych Płomieni – postać zyskuje talent „Ognisty Pocisk”. Na poziomie 10-tym może wybrać talent „Specjalizacja w Magii Ognia”. Jeśli postać wybierze talent „Zawierzenie Światłości”, użycie „Ognistego Pocisku” wywołuje również uzdrowienie wybranego rannego sojusznika w zasięgu do 4 j. od celu o 1d4+1. Jeśli postać wybierze talent „Służba Dyscyplinarna”, zyskuje +2 Odporności na Magię."
     },
     {
      "id": "p114-l9-2-1",
      "name": "Kult Ognia",
      "text": "Kult Ognia – postać zyskuje +2% szansy na trafienie krytyczne. Użycie zdolności w zakresie trafienia krytycznego pozwala użyć jako akcji darmowej zdolności „Podpalenie”. Jeśli postać posiada zdolność „Piromania”, czas działania „Podpalenia” na celu zdolności jest wydłużony o 1 turę, ale efekt darmowego użycia „Podpalenia” z tego bonusu nie jest aktywowany. Efekt może aktywować się nie częściej niż raz na turę."
     },
     {
      "id": "p114-l9-2-2",
      "name": "Konsekrowane Uderzenie",
      "text": "Konsekrowane Uderzenie – postać zyskuje zdolność „Konsekracja” Paladyna. Po użyciu „Uderzenia Płomieni” w zakresie podwojonej wartości trafienia krytycznego, postać może użyć zdolności „Konsekracja” jako akcji darmowej (wycentrowana na jednym z celów „Uderzenia Płomieni”), z kosztem obniżonym o 2 Energii – efekt może nastąpić nie częściej niż raz na 3 tury. Począwszy od poziomu 14-tego, obszar objęty „Konsekracją” liczy się dla istot Nieumałych jako trudny teren."
     },
     {
      "id": "p114-l9-2-3",
      "name": "Przybyłem oczyścić tę krainę!",
      "text": "Przybyłem oczyścić tę krainę! – postać zyskuje zdolności „Gwałtowny Wzrost” i „Orzeźwienie” Druida, jak również „Oczyszczenie” Paladyna. Jeśli postać przywróciła w ciągu walki 75 punktów Życia, może użyć jednej z powyższych zdolności jako akcji darmowej, bez kosztu Energii, pomijając ewentualny czas odnowienia. Po aktywacji powyższego efektu, licznik uzdrowienia jest resetowany, jednak potencjalne Życie przywrócone przez tak aktywowane darmowe użycie zdolności, nie jest brane pod uwagę przy określaniu progu kolejnej aktywacji."
     },
     {
      "id": "p114-l9-2-4",
      "name": "Fanatyzm",
      "text": "Fanatyzm – postać zyskuje efekt „Fanatyk”."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p114-l14-3-0",
      "name": "Płomień Nadziei",
      "text": "Płomień Nadziei – kiedy jeden z sojuszników Kapłana (nie istota przywołana, nie Zwierzęcy Towarzysz) zostaje po raz pierwszy w walce pozbawiony przytomności/umiera, Kapłan może jako darmowej reakcji użyć zdolności o czasie rzucania 0,5 tury. Jeśli zdolność miałaby przywrócić sojusznika powyżej 0 Życia, zachowa przytomność, ale wciąż zostanie Powalony. Efekt może aktywować się do 1+1/15 SPT razy na godzinę."
     },
     {
      "id": "p114-l14-3-1",
      "name": "Surowa Pokuta",
      "text": "Surowa Pokuta – „Pokuta” staje się gradem (4) [zamiast gradem (3)]. Każda z instancji „gradu” tej zdolności, która zada obrażenia zwiększa, zwiększa szansę na trafienie krytyczne Kapłana o +2% do końca następnej tury. Jeśli co najmniej 3 instancje gradu „Pokuty” zadadzą obrażenia, czas działania „Podpalenia” na wszystkich celach objętych przez Kapłana tą zdolnością zostaje wydłużony o 1 turę."
     },
     {
      "id": "p114-l14-3-2",
      "name": "Samobiczowanie",
      "text": "Samobiczowanie – jeśli postać posiada efekt „Fanatyk”, może poświęcić 1 Punkt Przygotowania i 1 godzinę swojego czasu, by odpokutować za swoje błędy i oczyścić z grzechów. Postać generuje sobie 1 Punkt Wskaźnika Fanatyzmu, zyskuje na okres 1 dnia bonus +1 do zadawnych wrogom obrażeń od Ognia i Mocy Świętej, jednak jej Maksymalne Życia na ten okres spada o 15%. Można użyć 1 raz na dzień."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p114-l18-4-0",
      "name": "Kapelan",
      "text": "Kapelan – na koniec swojej tury Kapłan zyskuje +1 Odporności na Magię za każde 4 cele, które są objęte rzuconą przez niego zdolnością „Podpalenie” (maksymalnie +2 Odporności na Magię). Bonus utrzymuje się do końca następnej tury."
     },
     {
      "id": "p114-l18-4-1",
      "name": "Inkwizytor",
      "text": "Inkwizytor - na koniec swojej tury Kapłan zyskuje +1 Szybkości za każde 2 cele, które są objęte rzuconą przez niego zdolnością „Podpalenie” (maksymalnie +4 Szybkości). Bonus utrzymuje się do końca następnej tury."
     },
     {
      "id": "p114-l18-4-2",
      "name": "Infułat",
      "text": "Infułat – postać zyskuje bonus +5 do szanys na sukces swoich umiejętności interpersonalnych. Postać zyskuje dodatkową Energię o wartości 1/10 szansy na sukces „Przekonywania & Dyplomacji”."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p114-l23-5-0",
      "name": "Osąd Światłości",
      "text": "Osąd Światłości – kiedy Kapłan pozbawi przytomności/zabije istotę [nie przywołaną], może zadać wybranemu celowi w zasięgu 10 j. natychmiastowe obrażenia przebijające o wartości 2d6+3. Jeśli istota będąca celem tych obrażeń jest objęta „Podpaleniem” rzuconym przez Kapłana, wszyscy sojusznicy objęci „Podpaleniem” zostają uzdrowieni o 1d6+3 punktów Życia. Efekt może wystąpić nie częściej niż raz na 5 tury."
     },
     {
      "id": "p114-l23-5-1",
      "name": "Duch Świętych Płomieni",
      "text": "Duch Świętych Płomieni – postać może przywołać na okres 10 tur Ducha Świętych Płomieni. W momencie przywołania Duch uzdrawia do 1/20 SPT (Kapłana) najbardziej rannych sojuszników w promieniu do 20 j. wokół siebie za 1d6+3 punktów Życia. Jest to akcja pewna, o czasie rzucania 0,5 tury, zasięgu 10 j. i koszcie 12 punktów Energii. Można użyć raz na dzień."
     }
    ]
   }
  ]
 },
 "Kapłan|Kapłan Uczty": {
  "name": "Kapłan Uczty",
  "page": 116,
  "className": "Kapłan",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p116-l1-0-0",
      "name": "Uczta",
      "text": "Uczta – zyskujesz dostęp do Księgi Kucharskiej. Otrzymuje zdolność „Podstawy Kuchni” i 2 przepisy 1-wszego kręgu z tejże księgi."
     },
     {
      "id": "p116-l1-0-1",
      "name": "Błogosławiony posiłek",
      "text": "Błogosławiony posiłek – podczas wspólnego posiłku, możesz wydać 1 Punkt Przygotowania, by zapewnić wszystkim obecnym przy posiłku „Błogosławieństwo Uczty” do końca dnia . Zapewnia ono potrojenie naturalnej regeneracji Życia i Kondycji, jak również zapewnia 1d4+1/5 poziomu Życia, Osłony i Kondycji w 4 turze walki."
     },
     {
      "id": "p116-l1-0-2",
      "name": "+3 STA, +2 SPT",
      "text": "+3 STA, +2 SPT"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p116-l3-1-0",
      "name": "Pełny Brzuch",
      "text": "Pełny Brzuch – uleczenie celu objętego efektem twoich przepisów jest zwiększone o 1."
     },
     {
      "id": "p116-l3-1-1",
      "name": "Cieniste Owoce Morza",
      "text": "Cieniste Owoce Morza – wydłuża czas działania Spowolnienia „Macek Pustki” o 1 turę i zwiększa obrażenia tej zdolności o 1."
     },
     {
      "id": "p116-l3-1-2",
      "name": "Nasycenie",
      "text": "Nasycenie – pierwsze objęcie sojusznika Osłoną w turze generuje mu 1 Energii/Gniewu."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p116-l7-2-0",
      "name": "Spokój",
      "text": "Spokój – pierwsze „Święte Słowo: Ukojenie” staje się darmową reakcją. Jeśli cel tej zdolności jest objęty efektem twoich przepisów, przywraca mu również 1d4 Życia i Energii."
     },
     {
      "id": "p116-l7-2-1",
      "name": "Dieta Oczyszczająca",
      "text": "Dieta Oczyszczająca – sojusznik objęty efektem twoich przepisów może raz na godzinę jako darmowa akcja zdjąć z siebie 1 negatywny efekt."
     },
     {
      "id": "p116-l7-2-2",
      "name": "Modły Najedzonych",
      "text": "Modły Najedzonych – pierwsze w ciągu dnia użycie „Desperackiej Modlitwy” na sojuszniku objętym efektem twoich przepisów nie zużywa Punktu Przygotowania."
     }
    ]
   },
   {
    "id": "l10-3",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego]:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p116-l10-3-0",
      "name": "Święte Słowo: Przejedzenie [„Zawierzenie Światłu”]",
      "text": "Święte Słowo: Przejedzenie [„Zawierzenie Światłu”] – przywraca 2d6+1/10 STA Życia. Zapewnia dodatkowe 1d4 Życia jeśli cel nie jest głodny, oraz kolejne 1d4 jeśli jest objęty efektem z twoich przepisów. Nadmiar leczenia zmienia się w Osłonę, trwającą 2 tury. Można użyć raz na godzinę. [typ: natychmiastowe; Koszt: 5 Energii; Czas rzucania: darmowe; Zasięg: 12 j.; Szansa: UM]"
     },
     {
      "id": "p116-l10-3-1",
      "name": "Słowo Mocy: Dokładka [„Służba Dyscyplinarna”]",
      "text": "Słowo Mocy: Dokładka [„Służba Dyscyplinarna”] – zwiększasz obecne Osłony sojuszników w zasięgu o 1d8+1/10 STA. Jeśli sojusznik w zasięgu nie posiada aktywnej Osłony, zyskuje Osłonę o połowie tej wartości. Można użyć raz na godzinę. [typ: natychmiastowe, obszarowe (6); Koszt: 5 Energii; Czas rzucania: darmowe; Zasięg: 12 j.; Szansa: UM]"
     },
     {
      "id": "p116-l10-3-2",
      "name": "Słowo Cienia: Głód [„Objęcia Cieni”]",
      "text": "Słowo Cienia: Głód [„Objęcia Cieni”] – wrogowie na obszarze muszą zdać test na „Wytrzymałość”. Jeśli go nie zdadzą, otrzymują karę -10 do wszystkich akcji. Jeśli cele były głodne, rzut na „Wytrzymałość” wykonują dwukrotnie i wybierają gorszy wynik. Efekt utrzymuje się do momentu zjedzenia jakiegokolwiek pokarmu. Nie działa na cele nie mogące odczuwać głodu. [typ: natychmiastowe, obszarowe (2); Koszt: 5 Energii; Czas rzucania: darmowe; Zasięg: 12 j.; Szansa: UM]"
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p116-l16-4-0",
      "name": "Święta Uczta",
      "text": "Święta Uczta – „Błogosławieństwo Uczty” zapewnia przy swojej aktywacji dodatkowy bonus z tabeli. Wybór święta uzależniony jest od bliskości jego daty w kalendarzu."
     }
    ]
   },
   {
    "id": "l20-5",
    "level": 20,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p116-l20-5-0",
      "name": "Faworyt Faworków",
      "text": "Faworyt Faworków – po rytualnym uzyskaniu „Błogosławieństwa Uczty”, efekty przepisu jaki spożyłeś stają się Aurą, obejmującą wszystkich sojuszników w zasięgu 20 j. oraz efekty twoich przepisów potrajają się."
     }
    ]
   }
  ]
 },
 "Mnich|Droga Duszy": {
  "name": "Droga Duszy",
  "page": 117,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p117-l1-0-0",
      "name": "Duchowa Manifestacja",
      "text": "Duchowa Manifestacja – zyskujesz możliwość przyzwania do walki swojej formy astralnej. Ty i twoja Manifestacja macie łącznie 1 turę do rozdysponowania na wykonywane akcje. Możecie wykonywać akcje tego samego typu. Manifestacja jest przedłużeniem twojej duszy. W tabeli znajdują się zasady działania Manifestacji i typy Manifestacji dostępne do wyboru (wybór rodzaju jest dokonywany raz i do końca życia Mnicha nie ulegnie ona zmianie). Przywołanie Manifestacji jest akcją darmową, bez Kosztu Energii, o szansie na sukces równiej 91% i zasięgu 3 j., której można użyć raz na turę. Odwołanie raz przywołanej manifestacji zajmuje 0,5 tury, lecz jest akcją o pewnym sukcesie."
     },
     {
      "id": "p117-l1-0-1",
      "name": "Ograniczony Cielesny Potencjał",
      "text": "Ograniczony Cielesny Potencjał – przy awansie na nowy poziom, Mnich otrzymuje tylko 1,5 Punktu Umiejętności."
     }
    ]
   },
   {
    "id": "l5-1",
    "level": 5,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p117-l5-1-0",
      "name": "+2 PU",
      "text": "+2 PU"
     },
     {
      "id": "p117-l5-1-1",
      "name": "+3 SPT lub +3 STA",
      "text": "+3 SPT lub +3 STA"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p117-l8-2-0",
      "name": "Energia Ruchu",
      "text": "Energia Ruchu – akcja „Bieg” i „Szarża” (Manifestacji, jak i twoja) refunduje 1d4 Energii. Twoja maksymalna Energia zwiększa się o zasięg twojego „Ruchu”."
     },
     {
      "id": "p117-l8-2-1",
      "name": "Mobilność",
      "text": "Mobilność – akcja „Bieg” twojej Manifestacji zajmuje teraz tylko 0,5 tury. Jeśli w czasie tego ruchu Manifestacja przebiegnie na polu przyległym do twojego, możesz wykonać darmową akcję „Ruch”. Może się aktywować maksymalnie raz na turę."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p117-l11-3-0",
      "name": "Uwolnienie Mocy",
      "text": "Uwolnienie Mocy – po turze przywołania swojej Manifestacji, możesz zyskać nadliczbową turę (w jej trakcie akcje może wykonywać jedynie Manifestacja). Możesz zdecydować czy chcesz ją wykonać od razu po swojej poprzedniej turze, czy na koniec kolejki. Efekt można użyć raz na godzinę."
     },
     {
      "id": "p117-l11-3-1",
      "name": "Kooperacja",
      "text": "Kooperacja – jeśli ty i Manifestacja znajdujecie się w odległości do 3 j., szansa na sukces wszystkich waszych akcji rośnie o 5. Jeśli zarówno Mnich, jak i Manifestacja zranili w turze ten sam cel, na koniec tury cel ten otrzymuje 1d4+1 prawdziwych obrażeń natychmiastowych."
     },
     {
      "id": "p117-l11-3-2",
      "name": "Emanująca Energia",
      "text": "Emanująca Energia – wyzwalasz ze swojej Manifestacji rozbłysk Energii. Wszyscy sojusznicy wokół niej odzyskują 1d4+2 Energii. Jest to akcja darmowa, którą możesz wykonać raz na 4 tury. Szansa na sukces tej akcji jest pewna."
     }
    ]
   },
   {
    "id": "l15-4",
    "level": 15,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p117-l15-4-0",
      "name": "Ogień zaporowy",
      "text": "Ogień zaporowy – jeśli twoja Manifestacja znajduje się obok Ciebie lub na trajektorii pocisku/strzału skierowanego w Ciebie, możesz poświęcić 0,5 tury z twojej najbliższej tury, by móc wyprowadzić przeciwstawny atak przy pomocy Manifestacji. Wybierasz atak lub zdolność ofensywną Manifestacji, po czym rzucasz na sukces akcji, a następnie na jej obrażenia. Musi być to akcja, którą da się wykonać w 0,5 tury. Odejmujesz obrażenia ciosu od obrażeń wyprowadzonego w Ciebie ciosu. Nie można wyprowadzić przeciwko atakom obszarowym. Można użyć po niepowodzeniu akcji „Unik”."
     },
     {
      "id": "p117-l15-4-1",
      "name": "Wykluczenie Słabości",
      "text": "Wykluczenie Słabości – jeśli zarówno Mnich, jak i Manifestacja zostaną objęci działaniem tej samej zdolności obszarowej, Manifestacja nie otrzyma obrażeń od tej zdolności."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p117-l22-5-0",
      "name": "Perfekcja",
      "text": "Perfekcja – w każdej turze otrzymujesz dodatkowo 0,5 tury."
     }
    ]
   }
  ]
 },
 "Mnich|Droga Ostrza": {
  "name": "Droga Ostrza",
  "page": 118,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p118-l1-0-0",
      "name": "Szybkość Ostrza",
      "text": "Szybkość Ostrza – jeśli korzystasz jedynie z mieczy, toporów lub broni drzewcowych, zasięg twoich ruchów wzrasta o +1/+1/+2."
     },
     {
      "id": "p118-l1-0-1",
      "name": "Mistrzostwo Oręża",
      "text": "Mistrzostwo Oręża – otrzymujesz zdolność „Gniew” z Księgi Furii, nie tracisz jednak dostępu do Energii. Maksymalna wartość Gniewu, jaką możesz zebrać to 6. Otrzymujesz dostęp do zdolności z 1. i 2. Kręgu księgi Oręża Wojownika."
     },
     {
      "id": "p118-l1-0-2",
      "name": "+4 WS, +4 STR",
      "text": "+4 WS, +4 STR"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p118-l4-1-0",
      "name": "Wyważone Ostrze",
      "text": "Wyważone Ostrze – jeśli korzystasz z dwuręcznej broni drzewcowej, miecza lub topora, nadal możesz używasz zdolności, które wymagają posiadania przynajmniej 1 wolnej ręki. Obrażenia ataków podstawowych twojej broni dwuręcznej do walki w zwarciu wzrastają do 1d12+1/10 STR."
     },
     {
      "id": "p118-l4-1-1",
      "name": "Dwa ostrza",
      "text": "Dwa ostrza – możesz korzystać z dwóch broni jednoręcznych. Kiedy wykonujesz akcję „atak podstawowy” bronią jednoręczną, w jego ramach możesz wykonać dwa ataki [zamiast jednego] skierowane w ten sam cel. W przypadku „Szarży”, oba ataki zyskują zapewniany przez nią bonus do obrażeń. Dodatkowy atak może być wykonany 2 razy w ciągu jednej tury."
     }
    ]
   },
   {
    "id": "l11-2",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p118-l11-2-0",
      "name": "Goła Doskonałość",
      "text": "Goła Doskonałość – jeśli nie nosisz elementu ekwipunku na tułowiu, otrzymujesz +1 Pancerza oraz 2+1/5 Poziomu do wszystkich Cech. Kiedy zadajesz wrogowi obrażenia krytyczne, możesz przywrócić sojusznikowi w promieniu do 4j. od Ciebie 1d4 punktów Energii [maks. 1x na turę]."
     },
     {
      "id": "p118-l11-2-1",
      "name": "Szkolenie w pancerzach lekkich",
      "text": "Szkolenie w pancerzach lekkich – daje Ci możliwość korzystania z pancerzy lekkich. Zwiększa Siłę (STR) i Zręczność (AGY) o 2."
     }
    ]
   },
   {
    "id": "l15-3",
    "level": 15,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p118-l15-3-0",
      "name": "Lustrzane Odbicia",
      "text": "Lustrzane Odbicia – Przemieszczasz się o 2j. (nie generuje ataków okazji) tworząc w nowej lokacji 3 Lustrzane Odbicia swojej postaci, w promieniu 2j. od siebie. Powidoki są dla wrogów niemożliwe do odróżnienia i poruszają się w tym samym czasie co mnich, sojusznicy są jednak w stanie rozpoznać właściwą wersję. Odbicia zawsze pozostają w zasięgu 2j. od ciebie, odwzorowując akcje i obierając te same cele ataków. Wróg jest w stanie wykryć, która wersja jest prawdziwa, o ile ma „Wyczucie Aury (3)” i zda test z modyfikatorem -10 (automatyczny). Odbicia utrzymują się przez okres 3 tur (począwszy od tury kolejnej). Można użyć raz na 5 tur. [Typ: translokacja; Czas rzucania: 1 tura; Koszt: 5 Energii; Szansa: 91%]"
     }
    ]
   },
   {
    "id": "l22-4",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p118-l22-4-0",
      "name": "Powidok",
      "text": "Powidok – po wykonaniu akcji „Szarża” zyskujesz do początku kolejnej tury dodatkową akcję reakcji i bonus +5 na sukces wszystkich akcji reakcji. Dodatkowo po wykonaniu „Szarży” możesz wytworzyć jedno (1) Lustrzane Odbicie [patrz wyżej]."
     },
     {
      "id": "p118-l22-4-1",
      "name": "Przedłużenie istnienia",
      "text": "Przedłużenie istnienia – łączysz swoją duszę ze swoją bronią. Stanowi ona teraz przedłużenie twojej istoty. Kiedy trafisz krytycznie swoim atakiem podstawowym, możesz [za koszt 2 punktu Energii] wysłać w ten cel Falę Energii Duchowej. Fala ta zadaje 1d6+1/15 SPT obrażeń przebijających celowi i wszystkim wrogom w linii za nim [zasięg do 10 j.]. Można wysłać maksymalnie 1 Falę na turę."
     }
    ]
   }
  ]
 },
 "Mnich|Droga Równowagi": {
  "name": "Droga Równowagi",
  "page": 119,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p119-l1-0-0",
      "name": "Pustelnik",
      "text": "Pustelnik – Otrzymujesz umiejętność „Sztuka Przetrwania (1)”. Podnosi Żywotność (STA) o 5."
     },
     {
      "id": "p119-l1-0-1",
      "name": "Pielgrzym",
      "text": "Pielgrzym – Otrzymujesz umiejętność „Wiedza o Świecie (1)”. Podnosi Zręczność (AGY) o 5."
     },
     {
      "id": "p119-l1-0-2",
      "name": "Zakonnik",
      "text": "Zakonnik – Otrzymujesz umiejętność „Koncentracja (1)”. Podnosi Ducha (SPT) o 5."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p119-l3-1-0",
      "name": "Równowaga",
      "text": "Równowaga – możesz przywrócić sobie trochę brakującej siły. Jeśli twoja Energia jest poniżej połowy, możesz przywrócić sobie 1d4+1 Energii i zyskać +10% szansy na kolejną akcję ofensywną. Jeśli twoje Życie jest poniżej połowy, możesz przywrócić sobie 1d4+1 Życia i otrzymać +10% szansy na kolejną reakcję. Można użyć efektu 1+1/5 poziomu razy na godzinę."
     },
     {
      "id": "p119-l3-1-1",
      "name": "+2 STA, +2 SPT",
      "text": "+2 STA, +2 SPT"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p119-l7-2-0",
      "name": "Księgi Błyskawic",
      "text": "Księgi Błyskawic – otrzymujesz dostęp do 1. i 2. Kręgu zdolności księgi Powietrza Szamana. Za darmo otrzymujesz 2 zdolności z jej 1. Kręgu."
     },
     {
      "id": "p119-l7-2-1",
      "name": "Mistrzostwo we władaniu bronią dwuręczną",
      "text": "Mistrzostwo we władaniu bronią dwuręczną – kiedy używasz broni dwuręcznej do walki w zwarciu, twoja szansa na sukces Ataku Podstawowego i Szarży rośnie o 5. Dodatkowo, nadal możesz używasz zdolności, które wymagają posiadania przynajmniej 1 wolnej ręki."
     },
     {
      "id": "p119-l7-2-2",
      "name": "Dobrze wyważony kij",
      "text": "Dobrze wyważony kij – zwiększa obrażenia ataku dwuręcznego kosturem do 1d10. Możesz (jako akcja darmowa) wydać 1 Energii, by zwiększyć obrażenia ataku podstawowego lub szarży przy użyciu kostura o 1d4 [przed rzutem na obrażenia, po potwierdzeniu trafienia celu]. Kostur zwiększa od teraz twoje UM o +10 [zamiast +5]."
     }
    ]
   },
   {
    "id": "l10-3",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego].",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p119-l10-3-0",
      "name": "Wiatr [„Wiatr jak podłoga”]",
      "text": "Wiatr [„Wiatr jak podłoga”] – otrzymujesz „blok” o wartości 15% przeciwko strzałom i pociskom. Raz na 10 tur możesz wywołać porywisty wiatr, który odepchnie widoczną istotę [duża lub mniejsza] o 1 j. w wybranym kierunku. Jest to darmowa akcja pewna."
     },
     {
      "id": "p119-l10-3-1",
      "name": "Woda [„Medycyna Południa”]",
      "text": "Woda [„Medycyna Południa”] – zyskujesz zdolność oczyszczenia wybranego celu w zasięgu 12 j. z wszystkich negatywnych efektów. Jest to akcja darmowa, którą możesz wykonać 3 razy na godzinę. Szansa na sukces akcji wynosi 91%. Dodatkowo zwiększa zasięg wszystkich innych zdolności zasięgowych Mnicha o 2."
     },
     {
      "id": "p119-l10-3-2",
      "name": "Ziemia [„Zawodowy alkoholik”]",
      "text": "Ziemia [„Zawodowy alkoholik”] – otrzymujesz dostęp do pancerzy lekkich. Ilekroć wykonujesz akcję „Szarża”, możesz wskoczyć na swój antałek i uderzyć razem z nim we wroga. Akcja ta kosztuje 1 Energii i 1 dodatkowy punkt Kondycji, zwiększa zasięg Szarży o 3, sprawia, że Szarża zadaje obrażenia dodatkowo zwiększone o 1/20 STA, przy trafieniu wywołuje u wroga test na Ogłuszenie (0), jak również staje się o 20 trudniejsza do skontrowania akcjami reakcji."
     }
    ]
   },
   {
    "id": "l15-4",
    "level": 15,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p119-l15-4-0",
      "name": "„Strefa Zakazana”",
      "text": "„Strefa Zakazana” – tworzy na obszarze rozbłysku strefę, której nie mogą przekroczyć wrogowie. Wrogowie aktualnie znajdujący się w strefie zostają poza nią odepchnięci. Strefa utrzymuje się przez 3 tury. Można użyć z sukcesem raz na godzinę. [Koszt: 3 Energii; Czas rzucania: darmowa; Szansa: UM + 15]"
     },
     {
      "id": "p119-l15-4-1",
      "name": "„Strefa bez wyjścia”",
      "text": "„Strefa bez wyjścia” – tworzy w promieniu 4,5 jednostki od Mnicha strefę, której wrogowie nie mogą opuścić. Strefa utrzymuje się przez 3 tury lub do momentu, kiedy sam Mnich ją opuści. Nowi wrogowie mogą wejść do strefy. Można użyć z sukcesem raz na godzinę. [Koszt: 3 Energii; Czas rzucania: darmowa; Szansa: UM + 10]"
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p119-l21-5-0",
      "name": "Żelazny Umysł",
      "text": "Żelazny Umysł – kiedy masz wykonać test na Koncentrację lub Wytrzymałość [własny lub darmowy], rzucasz 2 razy i wybierasz korzystniejszy wynik."
     },
     {
      "id": "p119-l21-5-1",
      "name": "Energiczny Pacyfista",
      "text": "Energiczny Pacyfista – jeśli w ciągu 2 ostatnich tur nie wykonałeś ataku podstawowego, szarży, uderzenia lub strzału podstawowego, na koniec tury regenerujesz dodatkowo 1 punkt Energii."
     }
    ]
   }
  ]
 },
 "Mnich|Droga Cieni": {
  "name": "Droga Cieni",
  "page": 120,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p120-l1-0-0",
      "name": "Wojownik Shado-Pan",
      "text": "Wojownik Shado-Pan – Mnich zyskuje dostęp do zdolności 1-wszego i 2-giego Kręgu Księgi Mistrzostwa Cieni Łotra. Otrzymujesz zdolność „Szpon Ciemności” z tej Księgi."
     },
     {
      "id": "p120-l1-0-1",
      "name": "Morderczy Trening",
      "text": "Morderczy Trening– jeśli suma twojej Zręczności (AGY) i Żywotności (STA) wynosi co najmniej 70, możesz wykonywać w ciągu tury wiele akcji tego samego typu."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p120-l4-1-0",
      "name": "Wyważona Broń",
      "text": "Wyważona Broń – jeśli korzystasz z broni dwuręcznej, nadal możesz używasz zdolności, które wymagają posiadania przynajmniej 1 wolnej ręki. Kiedy spełnisz wymagania „Morderczego Treningu”, sukces akcji reakcji w zakresie 01-07 powoduje refundację akcji reakcji."
     },
     {
      "id": "p120-l4-1-1",
      "name": "Szkolenie w walce zasięgowej",
      "text": "Szkolenie w walce zasięgowej – Mnich zyskuje Mistrzostwo Broni Strzeleckiej (1 i 2). Zyskuje możliwość dokonania wymiany broni jako akcji darmowej [maksymalnie 3+1/5 poziomu razy dziennie]. Kiedy spełniasz wymagania „Morderczego Treningu”, możesz wykonać akcję „ Celowanie” jako akcję darmową raz na turę."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p120-l7-2-0",
      "name": "Przyczajony Tygrys",
      "text": "Przyczajony Tygrys – kiedy rozpoczynasz turę w ukryciu, zyskujesz bonus na sukces wszystkich akcji o wartości +5 do końca tury, a wszystkie obrażenia zadawane w tej turze rosną o 1."
     },
     {
      "id": "p120-l7-2-1",
      "name": "Mistrzostwo w zabijaniu",
      "text": "Mistrzostwo w zabijaniu - otrzymujesz dostęp do zdolności 1-wszego Kręgu z Księgi Zabójstwa Łotra. Otrzymujesz 2 PU do wydania na zdolności z tej Księgi."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p120-l11-3-0",
      "name": "Ruch Cieni",
      "text": "Ruch Cieni – zwiększa zasięg ruchów o +1/+1/+3. Możesz użyć 1 Punktu Przygotowania, by sprawić, że twój kolejny trafiony atak podstawowy lub strzał podstawowy zadał obrażenia przebijające, jak również zyskać dodatkową 1 reakcję do początku kolejnej tury."
     },
     {
      "id": "p120-l11-3-1",
      "name": "+1 Punkt Przygotowania",
      "text": "+1 Punkt Przygotowania"
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p120-l16-4-0",
      "name": "Zasłona Cieni",
      "text": "Zasłona Cieni – możesz użyć swojej bliskości z Cieniami, by wytworzyć na obszarze (3) z środkiem na twoim polu [jeśli jesteś istotą dużą, jest to obszar (4)] Strefę Mroku, która utrzymuje się 5 tur. Każda istota rozpoczynająca na niej turę, nie może wykonywać ataków okazji i zyskuje karę na sukces wszystkich akcji ofensywnych o wartości -15 [efekty utrzymują się do kolejnego początku jej tury]. Efekt to akcja darmowa o szansie na sukces równej UM+20 i koszcie 3 Energii. Można użyć zdolności raz na 5 tur [jeśli rzut na sukces zakończył się niepowodzeniem, możesz spróbować ponownie w następnej turze]."
     },
     {
      "id": "p120-l16-4-1",
      "name": "Skoczek",
      "text": "Skoczek – zyskujesz bonus do rzutów na „Akrobatykę” o wartości +10. Jeśli w czasie akcji „Szarża” przemieściłeś się przynajmniej 4 jednostki w linii prostej, zadaje ona dodatkowo 1d4+1 natychmiastowych obrażeń prawdziwych [nie mnożą się przy trafieniu krytycznym]."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p120-l21-5-0",
      "name": "Jedność z Cieniami",
      "text": "Jedność z Cieniami – zwiększa szansę na sukces „Ukrycia” o 10. Jeśli posiadasz „Ukrycie (3)”, szansa na wykrycie Cię przy pomocy „Wyczucia Aury” spada do -50 [zamiast -20]. Wróg, który aktywnie próbuje Cię dostrzec „Spostrzegawczością”, otrzymuje karę o wartości -20."
     },
     {
      "id": "p120-l21-5-1",
      "name": "+1 Punkt Przygotowania",
      "text": "+1 Punkt Przygotowania"
     }
    ]
   }
  ]
 },
 "Mnich|Droga Niebian": {
  "name": "Droga Niebian",
  "page": 121,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p121-l1-0-0",
      "name": "Niebiańskie Style",
      "text": "Niebiańskie Style – Mnich uczy się naśladować swoim stylem walki i kontrolą Chi boskich Opiekunów Pandarii. Poświęcając 0,5 tury, może wejść w jeden z poniższych stanów. o Styl Węża – co druga akcja, która zadaje obrażenia przynajmniej 1 wrogowi, regeneruje 1 punkt Energii dwóm wybranym istotom w zasięgu do 6 j. (może objąć Mnicha). o Styl Żurawia – za każdym razem, kiedy twoja zdolność przywraca punkty Życia sojusznikowi (lecz nie samemu Mnichowi), Mnich regeneruje 1d4 punkt Życia sobie lub wybranemu sojusznikowi w zasięgu do 6 j., który nie został uzdrowiony przez tą zdolność. o Styl Tygrysa – zwiększa obrażenia od ataków podstawowych i zdolności typu „Uderzenie” o +1, jak również zapewnia bonus +3 do Uniku i Parady. o Styl Wołu – zapewnia +1 Pancerza, jak również +10 do „Wytrzymałości” i „Koncentracji”."
     },
     {
      "id": "p121-l1-0-1",
      "name": "Otrzymujesz umiejętność Mistycyzm (1).",
      "text": "Otrzymujesz umiejętność Mistycyzm (1)."
     },
     {
      "id": "p121-l1-0-2",
      "name": "+1 AGY, +1 STA, +1 INT, +1 SPT,",
      "text": "+1 AGY, +1 STA, +1 INT, +1 SPT,"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p121-l4-1-0",
      "name": "Płynne Przejścia",
      "text": "Płynne Przejścia – możesz zmienić/wejść w jeden ze stanów jako akcję darmową, jednak za koszt 2 punktów Kondycji. Można użyć raz na turę."
     },
     {
      "id": "p121-l4-1-1",
      "name": "+2 Kondycji, +2 do wybranej Cechy",
      "text": "+2 Kondycji, +2 do wybranej Cechy"
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p121-l9-2-0",
      "name": "Pielgrzym Czterech Świątyń",
      "text": "Pielgrzym Czterech Świątyń – zyskujesz +3 PU do wydania na umiejętności podstawowe. Za każdy posiadany poziom umiejętności „Mistycyzm”, otrzymujesz +1 maksymalnej Energii. Za każdy poziom umiejętności „Wiedza o Świecie” posiadany przez postać, otrzymuje ona +1 Kondycji."
     },
     {
      "id": "p121-l9-2-1",
      "name": "Dar Wszystkich Niebian",
      "text": "Dar Wszystkich Niebian – otrzymujesz wszystkie pozostałe talenty 5-tego poziomu Mnicha."
     },
     {
      "id": "p121-l9-2-2",
      "name": "Wojownik Złotego Lotosu",
      "text": "Wojownik Złotego Lotosu – zapewnia dostęp do zdolności pierwszego Kręgu z ksiąg Paladyna. Zapewnia +2 PU do wydania na zdolności aktywne z tych ksiąg. Zwiększa Charyzmę (CHA) postaci o +1 za każdą wykupioną zdolność z ksiąg Paladyna (maksymalnie do +10)."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p121-l14-3-0",
      "name": "Dotyk Niebios",
      "text": "Dotyk Niebios – pierwszy atak podstawowy wyprowadzony przez Mnicha po wejściu w jeden ze stanów (w tej lub kolejnej turze) wywoła dodatkowy efekt, zależny od stanu: o Oddech Węża – niezależnie czy atak został zniweczony czy nie, po jego ukończeniu Mnich zadaje celowi dodatkowo 1d4 punkty obrażeń prawdziwych i przywraca sobie tyle samo Energii. Efekt liczy się jako zdolność natychmiastowa. o Skrzydło Żurawia – niezależnie czy atak został zniweczony czy nie, po jego ukończeniu Mnich wyzwala falę światła, która na rozbłysku wokół Mnicha zadaje 1d6+1 obrażeń przebijających wrogom i przywraca tyle samo punktów Życia sojusznikom. Efekt liczy się jako zdolność natychmiastowa. o Pazur Tygrysa – atak podstawowy wzmocniony tym efektem ma +10% szansy na trafienie krytyczne. Jeśli zada obrażenia, Mnich może wykonać następną akcję „Ruch” w tej turze jako akcję darmową. o Wola Wołu – niezależnie czy atak został zniweczony czy nie, po jego ukończeniu Mnich zostaje objęty efektem wzmocnienia, który utrzymuje się maksymalnie do końca kolejnej tury Mnicha – jeśli w jego czasie Mnich otrzyma obrażenia, efekt zniknie i przywróci mu 1d8+2 punktów Życia."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p121-l19-4-0",
      "name": "Cykl Niebios",
      "text": "Cykl Niebios – kiedy wykonujesz atak wzmocniony „Dotykiem Niebios”, kolejny atak wzmocniony „Dotykiem Niebios” (maksymalnie w ciągu minuty) ma podwojone wartości liczbowe tego efektu (np. bonus do traf. kryt. rośnie do +20%, a fala ze „Skrzydła Żurawia” ma wartość 2d6+2). Kolejne efekty stanowią trzykrotność, a następnie czterokrotność wartości bazowych. Powtórzenie jakiegokolwiek ze stanów resetuje efekt tej zdolności."
     },
     {
      "id": "p121-l19-4-1",
      "name": "Mistrzostwo wszystkich ścieżek",
      "text": "Mistrzostwo wszystkich ścieżek – jeśli Mnich rozwinął przynajmniej dwukrotnie wartości każdej z tych Cech: AGY, STA, INT SPT, zyskuje dostęp do wszystkich talentów 10-tego poziomu Mnicha i +4 PU do wydania na zdolności aktywne."
     }
    ]
   }
  ]
 },
 "Mnich|Droga Pięści": {
  "name": "Droga Pięści",
  "page": 122,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p122-l1-0-0",
      "name": "Żelazne Pięści",
      "text": "Żelazne Pięści – atak podstawowy wykonany nieuzbrojoną pięścią zadaje obrażenia równe 1d8+1/20 AGY. Szansa na trafienie atakiem pięścią to szansa na sukces umiejętności „Sztuki Walki”."
     },
     {
      "id": "p122-l1-0-1",
      "name": "Niesamowity Refleks",
      "text": "Niesamowity Refleks – możesz używać reakcji „Unik” przeciwko akcjom typu „atak”. Twoja szansa na unik nie może wzrosnąć powyżej 65."
     },
     {
      "id": "p122-l1-0-2",
      "name": "Ciało i Duch",
      "text": "Ciało i Duch – jeśli masz przynajmniej 35 Ducha (SPT), możesz wykonywać w ciągu tury wiele akcji tego samego typu, a twoja szansa na sukces ataków podstawowych rośnie o 10."
     },
     {
      "id": "p122-l1-0-3",
      "name": "Pokora",
      "text": "Pokora – tracisz dostęp do pancerzy skórzanych."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p122-l4-1-0",
      "name": "Fala",
      "text": "Fala – jeśli w ciągu tury zużyłeś przynajmniej 3 Energii, na jej koniec generujesz 1 ładunek Fali. Możesz posiadać maksymalnie 6 ładunków Fali. Punkty Fali zanikają w ciągu minuty po walce. Możesz zużyć Fali, by uzyskać poniższe efekty: o „Regeneracja” – przywracasz sobie 1d6+1/15 STA punktów Życia. Koszt: 3 ładunki Fali o „Uderzenie” – wykonujesz dodatkowy darmowy atak podstawowy. Koszt: 3 ładunki Fali o „Olśnienie” – przywracasz sobie 1d4+1/20 SPT punktów Energii. Koszt: 3 ładunki Fali"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p122-l8-2-0",
      "name": "Pięść Tygrysa",
      "text": "Pięść Tygrysa – wzmacniasz swój kolejny atak pięścią. Zada on obrażenia zwiększone o 1d6+1/10 SPT. Jeśli cios ten zostanie zniweczony „blokiem” lub reakcją, cel otrzyma mimo tego połowę wartości obrażeń. Nie można użyć by wzmocnić „Szarżę”. Czas rzucania: darmowe, koszt: 4 Energii, Szansa: UM+10. Można użyć raz na 3 tury."
     },
     {
      "id": "p122-l8-2-1",
      "name": "Doskonałe Skupienie",
      "text": "Doskonałe Skupienie - jeśli od końca poprzedniej tury nie otrzymałeś obrażeń, możesz użyć akcji „Skupienie” jako akcji darmowej [raz na turę]."
     },
     {
      "id": "p122-l8-2-2",
      "name": "Obrońca Świata",
      "text": "Obrońca Świata – kiedy otrzymujesz Osłonę, regenerujesz 1 punkt Energii. Może się aktywować raz na turę."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p122-l14-3-0",
      "name": "Furia Grzmotu",
      "text": "Furia Grzmotu – zmniejsza szansę na trafienie krytyczne o 3. Zadanie wrogowi obrażeń krytycznych przy pomocy ataku podstawowego lub zdolności powoduje, że musi on zdać test na Ogłuszenie (-10)."
     },
     {
      "id": "p122-l14-3-1",
      "name": "Rozerwanie",
      "text": "Rozerwanie – trafienie krytyczne atakiem podstawowym lub zdolnością pozwala na wykonanie 1 darmowego ataku podstawowego w inny cel w zasięgu."
     },
     {
      "id": "p122-l14-3-2",
      "name": "Uzdrawiająca Fala",
      "text": "Uzdrawiająca Fala – twoje zdolności leczące wyprowadzone w zakresie trafienia krytycznego przywracają 150% Życia swojemu celowi, a także przywracają Ci 2 punkty Energii."
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p122-l21-4-0",
      "name": "Ciosy Grzmotu",
      "text": "Ciosy Grzmotu – jeśli przynajmniej raz w przeciągu tury trafiłeś wroga atakiem podstawowym lub uderzeniem, na koniec tury możesz zapłacić 1 Energii, by wyprowadzić w niego 1 darmowy atak podstawowy. Szansa na sukces tego ataku jest zmniejszona o 20."
     },
     {
      "id": "p122-l21-4-1",
      "name": "Wewnętrzny Smok",
      "text": "Wewnętrzny Smok – posyłasz w wybranym kierunku pocisk swojej wewnętrznej Energii. Zadaje on wszystkim wrogom w linii (o szerokości 3 j. i długości 10 jednostek) obrażenia przebijające o wysokości 1d8+1/15 SPT oraz przywraca wszystkim sojusznikom w tym obszarze 1d8+1/15 SPT punktów Życia. Można użyć raz na godzinę. Akcja zajmuje 1 turę, a jej sukces jest pewny. Koszt zdolności równy 3 punkty Energii."
     }
    ]
   }
  ]
 },
 "Mnich|Droga Ziół": {
  "name": "Droga Ziół",
  "page": 123,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p123-l1-0-0",
      "name": "Znawca roślin",
      "text": "Znawca roślin – otrzymujesz umiejętność „Pierwsza pomoc & Medycyna (2)” oraz „Sztuka Przetrwania (1)”. Otrzymujesz dostęp do Księgi Tajemnic Alchemicznych, zdolność pasywną „Herbalizm” jak i 4 PU do wydania na zawartość tejże księgi. Wszystkie przeliczniki w tej księdze liczone są z SPT zamiast INT."
     },
     {
      "id": "p123-l1-0-1",
      "name": "Rytualny napar",
      "text": "Rytualny napar – otrzymujesz zdolność „Medytacja”, nawet jeśli nie spełniasz warunków. Sojusznicy mnicha również mogą korzystać z efektu zdolności „Medytacja”, poświęcając wraz z nim czas, kosztem jednego dowolnego zioła, lecz bez kosztu Punktów Przygotowania."
     },
     {
      "id": "p123-l1-0-2",
      "name": "Dobrze nawodniony",
      "text": "Dobrze nawodniony – spożycie dowolnego płynu w trakcie walki daje ci bonus +5 do kolejnej reakcji i +5 do kolejnej akcji ofensywnej do końca kolejnej tury."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p123-l4-1-0",
      "name": "Przerwa",
      "text": "Przerwa – przy użyciu zdolności „Medytacja” możesz wybrać 1 poniższy dodatkowy efekt: o „Dla Zdrowia” – zapewniasz dodatkowe 3 maksymalne punkty Życia do końca dnia. o „Dla Umysłu” – zapewniasz 2 dodatkowe maksymalne punkty Energii o wartości do końca dnia. o „Dla Siły” – zapewniasz +1 do pierwszych obrażeń zadawanych w walce do końca dnia. Przy awansie na poziom 13 bonusy podwajają się a na poziomie 19 potrajają się."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p123-l8-2-0",
      "name": "Infuzowany alkohol",
      "text": "Infuzowany alkohol – możesz sprawić, że zdolność „Antałek” będzie zapewniać dodatkowo efekt mikstury (nie miotanej). „Szybki Łyk” również korzysta z efektu, jednak wszelkie wartości liczbowe są przepołowione (min. 1). Koszt to 1 Punkt Przygotowania, 1h czasu i ilość ziół potrzebna do stworzenia mikstury. Taka zdolność „Antałek” liczy się jako 1 mikstura, a „Szybki Łyk” jako 0,5 mikstury do limitu bezpiecznie wypitych mikstur. Efekt utrzymuje się 48 godzin lub do opróżnienia infuzowanej zawartości antałka."
     },
     {
      "id": "p123-l8-2-1",
      "name": "Łyk na szczęście",
      "text": "Łyk na szczęście – wypicie mikstury zwiększa szansę na trafienie krytyczne Mnicha o 4% na kolejne 2 tury."
     },
     {
      "id": "p123-l8-2-2",
      "name": "Prawdziwy detoks",
      "text": "Prawdziwy detoks – zdolność „Detoks” może zresetować limit bezpiecznie wypitych mikstur. Za każdy przywrócony w ten sposób ładunek, Mnich regeneruje 1 Energii celowi „Detoksu” i sobie (nie kumuluje się gdy użyte na sobie). Efekt może wystąpić na danym celu raz na dzień."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p123-l13-3-0",
      "name": "Słaby punkt",
      "text": "Słaby punkt – twoje ataki podstawowe i zdolności typu „Uderzenie” zadają 1 obrażeń więcej, jeśli są wyprowadzone w istotę, która była celem mikstury miotanej w przeciągu maksymalnie 3 ostatnich tur."
     },
     {
      "id": "p123-l13-3-1",
      "name": "Naturalny herbalista",
      "text": "Naturalny herbalista – otrzymujesz dostęp do I i II kręgu Księgi Odnowienia Druida oraz 4 PU do wydania na zdolności z tej księgi."
     },
     {
      "id": "p123-l13-3-2",
      "name": "Herbatka z prądem",
      "text": "Herbatka z prądem – zawartość antałka może być równoważną mieszanką gorzałki i herbaty – przygotowaną z jednego dowolnego zioła i wrzącej wody. Wówczas „Antałek” oraz „Szybki Łyk” zapewniają +2 Osłony, zdolności spowalniające gorzałką zadają dodatkowo 1d4+1 obrażeń prawdziwych, a „Ognisty oddech” zadaje obrażenia prawdziwe. Testy na „Mocną głowę” z użyciem mieszanki są łatwiejsze do zdania o 20."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p123-l19-4-0",
      "name": "Udoskonalone receptury",
      "text": "Udoskonalone receptury – otrzymujesz dostęp do 3-ciego Kręgu Księgi Tajemnic Alchemicznych. Otrzymujesz 3 PU do wydania na zawartość tejże księgi."
     },
     {
      "id": "p123-l19-4-1",
      "name": "Efektywny odpoczynek",
      "text": "Efektywny odpoczynek – zdolność „Medytacja” zajmuje teraz 30 minut, usuwa dodatkowe 1d4 szaleństwa i liczy się jako 3 godziny snu."
     },
     {
      "id": "p123-l19-4-2",
      "name": "Kolekcjoner panaceum",
      "text": "Kolekcjoner panaceum – za każde 5 wykupionych mikstur, otrzymujesz +1 do wszystkich cech [kumuluje się max. 5 razy]. Jeśli masz wykupione >20 mikstur, otrzymujesz 1 Punkt Przeznaczenia oraz przy rzucie na efekt mikstury rzucasz dwukrotnie i wybierasz lepszy wynik."
     }
    ]
   }
  ]
 },
 "Mnich|Droga Pokoju": {
  "name": "Droga Pokoju",
  "page": 124,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p124-l1-0-0",
      "name": "Niegroźne pchnięcie",
      "text": "Niegroźne pchnięcie – masz możliwość wykonania ataków podstawowych z użyciem gołej pięści lub broni drzewcowej, bez zadania obrażeń (jednak z nałożeniem wszelkich efektów z ewentualnych wzmocnień ataku). Po użyciu takiego ataku podstawowego, zyskujesz dodatkową reakcję do początku kolejnej tury."
     },
     {
      "id": "p124-l1-0-1",
      "name": "Pacyfizm",
      "text": "Pacyfizm – jeśli w walce postać nie wykonała jeszcze żadnej akcji wywołującej obrażenia, posiada +10 do szans na wszystkie akcje i reakcje."
     },
     {
      "id": "p124-l1-0-2",
      "name": "+2 WS, +2 SPT, +2 PU na Um. Podstawowe",
      "text": "+2 WS, +2 SPT, +2 PU na Um. Podstawowe"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p124-l4-1-0",
      "name": "Poczęstunek",
      "text": "Poczęstunek – wręczasz wybranemu wrogowi prowiant na 0,25 dnia, by nie wywoływać dla niego Ataków Okazji w tej turze. Możesz wykonać darmowy rzut na „Przekonywanie & Dyplomację”. Jeśli zdasz z 3 stopniami sukcesu, szanse na sukces akcji i reakcji wroga zmniejszają się o 5+1/5 poziomu, do czasu pozbycia się prowiantu. Wróg może upuścić prowiant jako darmową akcję. Akcja nie działa na Konstrukty. [typ: inne; zasięg: dotyk; koszt: 2 Energii; czas rzucania: 0,5 tury]"
     },
     {
      "id": "p124-l4-1-1",
      "name": "Wytrącenie",
      "text": "Wytrącenie – zwiększa szansę na sukces akcji „Rozbrojenie” o 10. Od teraz zajmuje ona 0,5 tury. Po sukcesie tej akcji, możesz wykonać darmowy rzut na „Kuglarstwo”. Jeśli zdasz z przynajmniej 3 stopniami sukcesu, wytrącasz broń na 1d4 j. w wybranym kierunku. Ten rzut na Kuglarstwo może odbyć się raz na 4 tury."
     },
     {
      "id": "p124-l4-1-2",
      "name": "Natchnienie Niebian",
      "text": "Natchnienie Niebian – jeśli korzystasz z instrumentu podczas użycia „Pieśni Chi-Ji”, koszt użycia zmniejsza się o 1, a obszar zwiększa się do obszarowe (4). Przy użyciu tej zdolności możesz wykonać darmowy rzut na „Odgrywanie i Występy” – jeśli zdasz z przynajmniej 3 stopniami sukcesu, zwiększasz próg reakcji i leczenie z efektu „Pieśni Nadziei” oraz kary do szans z efektu „Uspokojającej Pieśni” o 3."
     },
     {
      "id": "p124-l4-1-3",
      "name": "Oniemiające rzeźby",
      "text": "Oniemiające rzeźby – jeśli przywołujesz dowolną Statuetkę ze zdolności Mnicha, możesz wykonać darmowy rzut na „Rękodzielnictwo”. Jeśli zdasz z 3 stopniami sukcesu lub więcej, Statuetka otrzymuje +5 Życia, a zasięg jej efektu zwiększa się o 1."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p124-l8-2-0",
      "name": "Przytroczony antałek",
      "text": "Przytroczony antałek – możesz przywiązać swój antałek do broni drzewcowej, by spowalniała gorzałką (1,1). Jeśli „Pacyfizm” jest aktywny, trafienie krytyczne „Niegroźnym pchnięciem” zapewnia 1d4+2/ +3 Osłony oraz kolejną, dodatkową reakcję do początku kolejnej tury."
     },
     {
      "id": "p124-l8-2-1",
      "name": "Pełny brzuch",
      "text": "Pełny brzuch – otrzymujesz dostęp do Księgi Kucharskiej i zdolność „Podstawy Kuchni\". Jeśli do „Poczęstunku” użyjesz dania stworzonego z Księgu Kucharskiej, otrzymujesz bonus +10 do rzutu na „Przekonywanie & Dyplomację” z tego efektu."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p124-l13-3-0",
      "name": "Cios i rzut",
      "text": "Cios i rzut – możesz używać standardowych chwytów rozpisanych w opisie „Sztuk Walki” w jednej turze obok innych akcji typu „Atak”."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p124-l18-4-0",
      "name": "Rozwijająca Sztuka",
      "text": "Rozwijająca Sztuka – otrzymujesz dwa niewybrane bonusy z poziomu 4. Dodatkowo, wybierz jeden z poniższych efektów: o Jeśli posiadasz 5 Um. Podstawowych na Poziomie 5, otrzymujesz +5 WS. o Jeśli posiadasz 5 Um. Podstawowych na Poziomie 5, otrzymujesz 1 Punkt Przygotowania i +5 SPT."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz jedno z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p124-l22-5-0",
      "name": "Wezwanie Podniebnego Węża",
      "text": "Wezwanie Podniebnego Węża – postać może poświęcić 10 minut i 2 punkty przygotowania, by przyzwać Podniebnego Węża, który będzie jej służył przez kolejne 9 godzin - po tym czasie traci nad nim kontrolę. Za każdą akcję ofensywną wykonaną w zasięgu 25 j. od Węża (przez dowolną istotę), czas ten skraca się o 15 minut."
     },
     {
      "id": "p124-l22-5-1",
      "name": "Strefa Zen",
      "text": "Strefa Zen – tworzysz magiczną strefę na 2 tury, która przytłacza agresywne jednostki. Jeśli istota znajdzie się w strefie, przed pierwszą wykonaną akcją zadającą obrażenia musi wykonać test na Ogłuszenie (20). Następnie staje się odporna na ten efekt. W strefie nie można zadać obrażeń krytycznych. Można użyć raz na dzień. [typ: natychmiastowe, obszarowe (40) – postać musi znajdować się w centrum obszaru; czas rzucania: 1 tura; koszt: 5 Energii, 2 Punkty Przygotowania]"
     }
    ]
   }
  ]
 },
 "Mnich|Droga Burzy, Ziemi i Ognia": {
  "name": "Droga Burzy, Ziemi i Ognia",
  "page": 125,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p125-l1-0-0",
      "name": "Siła Żywiołów",
      "text": "Siła Żywiołów – otrzymujesz dostęp do ksiąg Powietrza, Ziemi i Ognia Szamana. Otrzymujesz po 2 PU (sumarycznie 6) do wydania na zdolności z każdej z tych Ksiąg."
     },
     {
      "id": "p125-l1-0-1",
      "name": "Burza, Ziemia i Ogień",
      "text": "Burza, Ziemia i Ogień – możesz podzielić się na 3 części – esencję Burzy, Ziemi i Ognia, które będą liczyć się jako osobne istoty, według spisanych zasad. Podczas użycia zdolności, wybierz jedną z esencji, która będzię główną. Esencje poboczne są twoimi kopiami poza posiadaniem: 10 Życia, 4 Energii i brakiem Pancerza. Życie i Energia esencji wzrastają z poziomem. Obrażenia, leczenie i osłony wszystkich Esencji są zmniejszone o połowę. Rozdzielenie trwa maksymalnie 10 tur. Esencja główna może wchłonąć esencje poboczne [0,5 tury, pewne] i się scalić. [typ: przywołanie; czas rzucania: 1 tura; koszt: 3 Energii; Szansa: pewne]"
     },
     {
      "id": "p125-l1-0-2",
      "name": "+2 do 3 wybranych cech",
      "text": "+2 do 3 wybranych cech"
     }
    ]
   },
   {
    "id": "l5-1",
    "level": 5,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p125-l5-1-0",
      "name": "Wstrząsy",
      "text": "Wstrząsy – otrzymujesz następujące talenty 5-tego poziomu szamana: Wstrząs Lawy, Ziemi lub Burzy. Dzielą one czas odnowienia. Esencje mogą korzystać tylko ze wstrząsów swojego żywiołu [ich czas odnowienia jest odrębny]."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p125-l9-2-0",
      "name": "Twardy jak skała",
      "text": "Twardy jak skała – esencja Ziemi zyskuje +1 Pancerza. Jeśli jest to poboczna esencja, bonus podwaja się. Na poziomie 17-tym, esencja Ziemi objęta jest zdolnością „Dar Deepholm”."
     },
     {
      "id": "p125-l9-2-1",
      "name": "Nagły jak piorun",
      "text": "Nagły jak piorun – esencja Burzy posiada bonus +1+1/+2 do zasięgu ruchów. Jeśli jest to poboczna esencja, bonusy podwajają się. Na poziomie 17-tym, esencja Burzy objęta jest zdolnością „Dar Czterech Wiatrów” – dodatkowy atak z tej zdolności jest atakiem bez broni, aktywowanym bez wymagania."
     },
     {
      "id": "p125-l9-2-2",
      "name": "Potężny jak ogień",
      "text": "Potężny jak ogień – esencja Ognia zadaje obrażenia od Ognia zwiększone o 1. Jeśli jest to poboczna esencja, obrażenia od zdolności zadają 100% wartości [a nie połowę]. Na poziomie 17-tym, esencja Ognia objęta jest zdolnością „Dar Sulfurona”."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p125-l13-3-0",
      "name": "Rozsądek mędrca",
      "text": "Rozsądek mędrca – zyskujesz +10 INT. Po użyciu zdolności w turze, na jej koniec regenerujesz 1 Energii wybranemu sojusznikowi w zasięgu 5 j."
     },
     {
      "id": "p125-l13-3-1",
      "name": "Przesył Życia",
      "text": "Przesył Życia – Esencje Poboczne otrzymują +5 Życia. Leczenie Mnicha przywraca 1 Życia sojusznikowi w zasięgu 5 j."
     },
     {
      "id": "p125-l13-3-2",
      "name": "Przypływ esencji",
      "text": "Przypływ esencji – Scalenie esencji staje się akcją darmową. Wchłonięcie esencji pobocznych regeneruje za każdą 1d6+2 Życia."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p125-l17-4-0",
      "name": "Jadeitowy Piorun",
      "text": "Jadeitowy Piorun – otrzymujesz zdolność „Błyskawica” z księgi Powietrza szamana. Zmniejsza jej koszt o 1 Energii [o 2 dla Esencji Burzy]. Użycie „Błyskawicy” w cel w zwarciu, powoduje jego odrzucenie w wybranym kierunku o 1d4 jednostki."
     },
     {
      "id": "p125-l17-4-1",
      "name": "Oddech Czystego Ognia",
      "text": "Oddech Czystego Ognia – „Ognisty Oddech” liczy się również jako zdolność z księgi Ognia szamana. Za każdy wydany 1 litr alkoholu w walce, obszar zdolności (stożek) wydłuża się o 1 j"
     },
     {
      "id": "p125-l17-4-2",
      "name": "Jedność z ziemią",
      "text": "Jedność z ziemią – otrzymanie Osłony powoduje poniższe efekty, w zależności od środowiska w jakim się znajdujesz (lub jakie jest najbliższe): o Las/teren trawiasty – jeśli Osłona utrzyma się do kolejnego początku twojej tury, przywracasz 1d4 Życia. o Góry – Osłona zwiększa się o 1d4. o Woda – jeśli Osłona utrzyma się do kolejnego początku twojej tury, przywracasz 1d4 Energii. Powyższe efekty są podwojone na Esencji Ziemi."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p125-l22-5-0",
      "name": "Mistrzostwie zgranie",
      "text": "Mistrzostwie zgranie – esencje poboczne mogą korzystać ze zdolności z ksiąg Mnicha. Otrzymujesz zdolność „Połączenie Duszy”, mogąc wybrać Ogień, Błyskawicę lub Ziemię [jeśli już posiadałeś tę zdolność i/lub inną wybraną moc, zamieniona jest na te 3 moce połączone]. Po rozdzieleniu, każda z esencji posiada odpowiadającą jej moc."
     },
     {
      "id": "p125-l22-5-1",
      "name": "Ostateczna Fala Żywiołów",
      "text": "Ostateczna Fala Żywiołów – otrzymujesz zdolność „Pocisk Żywiołów”. Dostępne dla nierozdzielonej postaci efekty pocisku, to dowolne Efekty Łączone Ognia, Ziemi i Powietrza. Po rozdzieleniu, esencje mogą użyć jedynie pojedyncze efekty odpowiadającego żywiołu, jednak nie dzielą one czasu odnowienia z połączonymi efektami."
     }
    ]
   }
  ]
 },
 "Mnich|Droga Płomienia": {
  "name": "Droga Płomienia",
  "page": 126,
  "className": "Mnich",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p126-l1-0-0",
      "name": "Pokaz Ognia",
      "text": "Pokaz Ognia – otrzymujesz dostęp do I kręgu Księgi Ognia Maga i zdolność „Kula Ognia” z tej księgi. Wszystkie przeliczniki zmieniają się na SPT, ale zdolności z tej księgi kosztują dodatkowo po 0,1 litra gorzałki za każde 1 Energii zdolności."
     },
     {
      "id": "p126-l1-0-1",
      "name": "Płonąca dusza",
      "text": "Płonąca dusza – wszystkie obrażenia typu „Ogień” zwiększone są o 1."
     },
     {
      "id": "p126-l1-0-2",
      "name": "+3 WS lub +3 SPT",
      "text": "+3 WS lub +3 SPT"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p126-l3-1-0",
      "name": "Rozgrzewka",
      "text": "Rozgrzewka – jeśli wykonałeś w 2 ostatnich turach akcję typu „Ruch”, na koniec tury regenerujesz 1 Kondycji i Energii. Efekt może aktywować się 1+1/20 AGY razy na godzinę."
     },
     {
      "id": "p126-l3-1-1",
      "name": "Rozgrzewający alkohol",
      "text": "Rozgrzewający alkohol – jeśli w 2 ostatnich turach wykonywałeś zdolności „Szybki Łyk” lub „Antałek”, na koniec tury przywracasz sobie 1d4+2 Życia."
     }
    ]
   },
   {
    "id": "l6-2",
    "level": 6,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p126-l6-2-0",
      "name": "Prawdziwy ogień",
      "text": "Prawdziwy ogień – zdolności „Ognista Pięść”, „Pocisk Fali” i „Kopnięcie Wschodzącego Słońca” na potrzeby synergii liczą się jako zadające obrażenia typu „Ogień” [ich typ obrażeń pozostaje taki sam]."
     },
     {
      "id": "p126-l6-2-1",
      "name": "+1 do wszystkich cech",
      "text": "+1 do wszystkich cech"
     }
    ]
   },
   {
    "id": "l10-3",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego].",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p126-l10-3-0",
      "name": "Rozpalenie [„Wiatr jak podłoga”]",
      "text": "Rozpalenie [„Wiatr jak podłoga”] – po zadaniu obrażeń krytycznych, zwiększasz kolejne obrażenia typu „Ogień” o 1d4 i skraca czas rzucania kolejnej zdolności z Księgi Ognia maga o czasie rzucania 1 tury o 0,5 tury. Efekt nie kumuluje się."
     },
     {
      "id": "p126-l10-3-1",
      "name": "Płomień Życia [„Medycyna Południa”]",
      "text": "Płomień Życia [„Medycyna Południa”] – po zadaniu obrażeń typu „Ogień”, twoja kolejna zdolność lecząca przywróci 1 Życia więcej i kosztować będzie 1 Energii mniej. Efekt kumuluje się do 2 razy."
     },
     {
      "id": "p126-l10-3-2",
      "name": "Łatwopalny alkohol [„Zawodowy Alkoholik”]",
      "text": "Łatwopalny alkohol [„Zawodowy Alkoholik”] – istoty spowolnione gorzałką otrzymują 150% obrażeń od Ognia [nie kumuluje się z podwojeniem obrażeń „Ognistego Oddechu]. Zdolność „Oplucie Gorzałką” może liczyć się jako akcja typu „Inne” [można więc użyć innego typu zdolności obok niej w turze]."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p126-l17-4-0",
      "name": "Ogień zwalczaj ogniem",
      "text": "Ogień zwalczaj ogniem – otrzymujesz zdolność „Ognista Tarcza” maga. Jeśli Ognisty Pocisk miałby być wystrzelony w przeciwnika w zwarciu, możesz użyć zamiast tego darmowego „Ognistego Ciosu” [jeśli się odnawia, zamiast tego możesz skrócić czas odnowienia o 1 turę] lub „Ognistego Oddechu” wobec niego, bez kosztów."
     },
     {
      "id": "p126-l17-4-1",
      "name": "Płonące statuetki",
      "text": "Płonące statuetki – „Statuetki” przywołane przez zdolności Mnicha zadają wrogom w swoim zasięgu na koniec tury 1d4 obrażeń natychmiastowych przebijających [Ogień]. Zadanie obrażeń wręcz statuetce i aktywacja jej efektu wywołuje ponowne zadanie tych obrażeń."
     },
     {
      "id": "p126-l17-4-2",
      "name": "Wewnętrzny Żar",
      "text": "Wewnętrzny Żar – oczyszczasz do 2 negatywnych efektów jakimi jesteś objęty. Za każdy oczyszczony efekt, odzyskujesz 1 Energii, 1 Kondycji i zwiększasz kolejne zadawane obrażenia od Ognia o 1. Można użyć raz na 4 tury, jako darmowej akcji. Dodatkowo, stajesz się odporny na negatywne efekty zimnego klimatu. Postać jest zawsze ciepła w dotyku i stanowi delikatne źródło światła [do 5 j. w całkowitej ciemności, otrzymuje wówczas karę -5 na „Ukrycie”]"
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p126-l21-5-0",
      "name": "Beknięcie Smoka",
      "text": "Beknięcie Smoka – możesz zionąć wielkim płomieniem, raniąc wszystkie cele w linii. Obrażenia i zasięg tej zdolności zwiększają się o 1 za każdy 1 litr gorzałki wykorzystany na zdolności w tej walce. Każde użycie „Antałka” i „Szybkiego Łyku” zmniejsza koszt użycia o 1 Energii. [typ: pocisk, przeszycie; Obrażenia: 1d12+1/10 STA [Ogień]; Czas rzucania: 1 tura; Koszt: 8 Energii, 0,2 litra gorzałki; Zasięg: 6 j.]"
     },
     {
      "id": "p126-l21-5-1",
      "name": "Furia Ognistych Kopnięć",
      "text": "Furia Ognistych Kopnięć – zwiększa zasięg odskoku z „Kopnięcia Wschodzącego Słońca” do 5j. Po wykonaniu zdolności możesz odskoczyć w dowolną stronę i odległość [nie tylko na maksymalną], oraz jeśli wylądujesz na innej istocie, możesz powtórzyć tę zdolność jako akcję darmową, o standardowym koszcie Energii. Darmowe użycia „Kopnięcia Wschodzącego Słońca” z efektu „Nauk Klasztornych” mogą się kumulować."
     }
    ]
   }
  ]
 },
 "Druid|Nauki Cenariusa": {
  "name": "Nauki Cenariusa",
  "page": 127,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p127-l1-0-0",
      "name": "Druid Pazura",
      "text": "Druid Pazura – zwiększa Żywotność (STA) o 4. Rozpoczyna ze zdolnością „ Forma Niedźwiedzia”."
     },
     {
      "id": "p127-l1-0-1",
      "name": "Druid Szponu",
      "text": "Druid Szponu – podnosi Percepcję (PER) o 5. Rozpoczyna ze zdolnością „ Forma Wrony”."
     },
     {
      "id": "p127-l1-0-2",
      "name": "Druid Księżyca",
      "text": "Druid Księżyca – podnosi Ducha (SPT) o 4. Rozpoczyna ze zdolnością „Księżycowy Ogień”."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p127-l3-1-0",
      "name": "Bliskość Natury",
      "text": "Bliskość Natury – otrzymujesz +3 SPT za każdą posiadaną przez siebie unikatową „Formę”."
     },
     {
      "id": "p127-l3-1-1",
      "name": "+2 AGY, +2 STA",
      "text": "+2 AGY, +2 STA"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p127-l7-2-0",
      "name": "Dar Lunozwierza",
      "text": "Dar Lunozwierza –twoje Maksymalne Życie rośnie o 1+1/15 SPT. Kiedy przemieniasz się w formę Niedźwiedzia, możesz użyć 1 Punkt Przygotowania, by przemienić się w Lunozwierza. Posiada on bonusy do statystyk z formy Niedźwiedzia, może jednak używać zdolności z innych Ksiąg niż Dzikość, a zasięg tych zdolności rośnie o 2 j."
     },
     {
      "id": "p127-l7-2-1",
      "name": "Szmaragdowy Całun",
      "text": "Szmaragdowy Całun – zwiększa Maksymalną Energię o 1+1/20 STA. Po wejściu w jedną ze zwierzęcych form otrzymujesz do początku swojej następnej tury +1 Pancerza i 15% szansy na blok."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p127-l13-3-0",
      "name": "Baśniowy Ogień",
      "text": "Baśniowy Ogień – zmniejszasz Pancerz wybranego celu o 3 na 1+1/20 SPT tur (celu). Można użyć raz na 4 tury [Typ: natychmiastowe; Koszt: 3 Energii; Czas rzucania: 1 tura; Zasięg: 8+1/20 PER ; Szansa: UM+15]."
     },
     {
      "id": "p127-l13-3-1",
      "name": "Opiekun Kniei",
      "text": "Opiekun Kniei – jeśli kontrolujesz przynajmniej 3 Sadzonki lub Drzewce, jako darmową akcję raz na turę możesz przywrócić wybranej istocie przywołanej [swojej] d6+1/20 SPT punktów Życia."
     },
     {
      "id": "p127-l13-3-2",
      "name": "Równowaga w Naturze",
      "text": "Równowaga w Naturze – atak podstawowy w formie zwierzęcej zwiększa obrażenia kolejnego „Księżycowego Ognia” o 1+1/20 SPT [może się kumulować maksymalnie 3 razy]."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "[zadanie]:",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p127-l17-4-0",
      "name": "Rytuał Arcydruida (zadanie)",
      "text": "Rytuał Arcydruida (zadanie) Zadanie (!): Umocnij swój związek z naturą przy jednym z Drzew Świata. Nagroda(?): Wybierz 1 z poniższych:  Nordrassil, Korona Niebios – twoje ciało przestaje się starzeć. Nie musisz jeść, pić ani spać, lecz możesz czerpać z nich korzyści. Jeśli w turze wydałeś co najmniej 4 punkty Energii, przywracasz sobie 1d4 punkty Życia. Jeśli w turze utraciłeś przynajmniej 4 punkty Życia, regenerujesz na jej koniec 1d4 Energii.  Shaladrassil, Korona Snów – otrzymujesz dostęp do wszystkich zdolności 3. Kręgu Druida. Dodatkowo zyskujesz 3 PU.  Teldrassil, Korona Ziemi – twoje Maksymalne Życie rośnie o 1+1/15 SPT. Twoja Maksymalna Energia rośnie o 1+1/15 STA."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p127-l21-5-0",
      "name": "Cyklon",
      "text": "Cyklon – przyzywasz na lokalizację potężną Trąbę Powietrzną (2x2 pola). Przesuwa się powoli, zadając przylegającym do siebie celom obrażenia [przebijające] na koniec każdej swojej tury. Jeśli cel jest średni lub mniejszy, trąba odrzuca go o 1d4+1 j. Nie można jej zniszczyć, można za to odczarować. Utrzymuje się 3+1/20 INT tur. [Typ: przywołanie, koszt: 8 Energii, Czas Rzucania: 1 tura, Zasięg: 10 + 1/20 PER, Szansa: UM+10] Życie: niezniszczalny Ruch: 2/-/- Efekty:"
     },
     {
      "id": "p127-l21-5-1",
      "name": "Wiatry",
      "text": "Wiatry – na koniec tury ma 91% szansy na zadanie w rozbłysku 1d8+1/20 SPT przebijających, natychmiastowych obrażeń."
     }
    ]
   }
  ]
 },
 "Druid|Dinomanta": {
  "name": "Dinomanta",
  "page": 128,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p128-l1-0-0",
      "name": "Akolita Loa",
      "text": "Akolita Loa – zwiększa Charyzmę (CHA), Ducha (SPT) i Inteligencję (INT) o 4. Zyskujesz umiejętność podstawową „Mistycyzm (1)”."
     },
     {
      "id": "p128-l1-0-1",
      "name": "Dziki Myśliwy",
      "text": "Dziki Myśliwy – pierwsza akcja „Szarża” po rzucie na Inicjatywę zyskuje +20% szansy na trafienie krytyczne, jak również szansa na jej zniweczenie reakcją (włączając Blok) spada o 20."
     }
    ]
   },
   {
    "id": "l2-1",
    "level": 2,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p128-l2-1-0",
      "name": "Prastare Formy",
      "text": "Prastare Formy – twoje formy zmieniają się: o Forma Raptora (zamiast Formy Kota) – możesz podnieść obrażenia od Szarży o +1d6+1, zwiększając też koszt tej akcji o 2 Kondycji. o Forma Ankylodona (zamiast Formy Niedźwiedzia) – otrzymanie obrażeń zmniejsza wszystkie kolejne obrażenia, jakie otrzymasz do początku twojej najbliższej tury o 1. Zdolność może redukować obrażenia prawdziwe i przebijające. Nie kumuluje się. o Forma Młockadona (zamiast Formy Morsa) – w formie Młockadona możesz atakować wrogów: obrażenia równe 1d8+1/10 STA. o Forma Pterrodaxa (zamiast Formy Wrony) – jeśli przez 2 tury lotu nie wykonałeś skrętów lub zmiany wysokości, kontynuacja lotu zużywa tylko połowę kosztu punktów Kondycji. Zwiększa szansę na Unik w tej formie o 10. o Forma Złorożca (zamiast Formy Jelenia) – bonus do obrażeń Szarży zwiększa się do 1d6+1/10 AGY, a bonus do Udźwigu zwiększa się do +6 j."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p128-l8-2-0",
      "name": "Dzikie Ścieżki",
      "text": "Dzikie Ścieżki – wybierasz 1 ze swoich form. Za każdym razem, kiedy w nią wejdziesz lub z niej wyjdziesz, otrzymasz dodatkową akcję reakcji do końca twojej następnej tury, jak również 2d4+4 punktów Osłony do początku następnej tury."
     },
     {
      "id": "p128-l8-2-1",
      "name": "+4 STA",
      "text": "+4 STA"
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p128-l14-3-0",
      "name": "Żywotność Gonka",
      "text": "Żywotność Gonka –raz na godzinę możesz przywrócić sobie natychmiastowo 1d4+1 Życia i 1d4 Energii [akcja darmowa, bez kosztu Energii]."
     },
     {
      "id": "p128-l14-3-1",
      "name": "Dar Gonka",
      "text": "Dar Gonka – na początku walki regenerujesz 1 Punkt Przeznaczenia. [1 raz na godzinę]."
     },
     {
      "id": "p128-l14-3-2",
      "name": "Błogosławieństwo Gonka",
      "text": "Błogosławieństwo Gonka – w pierwszych 5 turach walki zyskujesz +5 bonusu do szansy na sukces wszystkich akcji i +3 do szansy na trafienie krytyczne. [1 raz na godzinę]"
     }
    ]
   },
   {
    "id": "l22-4",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p128-l22-4-0",
      "name": "Forma Diabłozaura",
      "text": "Forma Diabłozaura – przemieniasz się w potężnego Diabłozaura. Zajmujesz 3x3 pola, masz karę -15 do sukcesu wszystkich akcji reakcji (nie licząc potencjalnego „bloku”). Będąc w tej formie możesz używać tylko zdolności typu „Dzikość”. Typ: transformacja Czas rzucania: 1 tura Koszt: 3 Kondycji + 1 Energii na początku każdej tury Szansa: pewne Życie: forma bazowa + 30 Dodatkowy pancerz: +4 Obrażenia: 1d12+1d4+1/15 STR+1/10 STA [fizyczne] Zasięg ruchów: -1/-2/-2"
     }
    ]
   }
  ]
 },
 "Druid|Mówca Lasu": {
  "name": "Mówca Lasu",
  "page": 129,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p129-l1-0-0",
      "name": "Wyparcie Dzikości",
      "text": "Wyparcie Dzikości – tracisz dostęp do zdolności z Księgi Dzikości Druida."
     },
     {
      "id": "p129-l1-0-1",
      "name": "Forma Drzewca",
      "text": "Forma Drzewca – możesz przemienić się w formę Drzewca. Powrót do postaci bazowej podstawowej zabiera 1 turę. [Typ: transformacja; Czas rzucania: 1 tura; Szansa: pewne]"
     },
     {
      "id": "p129-l1-0-2",
      "name": "Jedność z Lasem",
      "text": "Jedność z Lasem – twoje Sadzonki mają +15 do szansy na obudzenie się."
     },
     {
      "id": "p129-l1-0-3",
      "name": "+3 SPT, +2 STA",
      "text": "+3 SPT, +2 STA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p129-l4-1-0",
      "name": "Tarcza cierni",
      "text": "Tarcza cierni – Osłona zapewniana przez „Gniew” obejmuje dodatkowo do 3 twoich Sadzonek lub Drzewców w zasięgu. Jeśli osłona zapewniana przez „Gniew” zostanie zniszczona przez wroga, wystrzeliwuje pocisk zadający 1d4+1 obrażeń prawdziwych najbliższemu wrogowi (do 3 j.)."
     },
     {
      "id": "p129-l4-1-1",
      "name": "Kora z Żelaza",
      "text": "Kora z Żelaza – zyskujesz zdolności „Żelaznokora Skóra” z księgi Dzikości. Obejmuje ona formę Drzewca. Zwiększa ona wraz z pancerzem również Odporność na Magię, o tę samą wartość."
     },
     {
      "id": "p129-l4-1-2",
      "name": "Pobudzenie do życia",
      "text": "Pobudzenie do życia – rzut na sukces zdolności lub ataku podstawowego w zakresie krytycznym skróci czas rzucania kolejnego „Gwałtownego Wzrostu” o 0,5 tury. Zwiększa szansę na trafienie krytyczne o 3%."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p129-l8-2-0",
      "name": "Zalesianie",
      "text": "Zalesianie – na początku każdej tury na wybranym polu w zasięgu do 3 j. od Druida może wyrosnąć nieaktywna Sadzonka. Efekt ten trwa 5 tur. Można użyć go raz na godzinę jako darmowej akcji typu „Inne”. Rzut na obudzenie Sadzonki w zakresie trafienia krytycznego daje jej dodatkowo 0,5 tury w najbliższej turze."
     },
     {
      "id": "p129-l8-2-1",
      "name": "Szybkie ukorzenienie",
      "text": "Szybkie ukorzenienie – usuwa karę do zasięgu ruchów formy Drzewca. Przejście w formę Drzewca oraz powrót do postaci bazowej zajmują jedynie 0,5 tury."
     },
     {
      "id": "p129-l8-2-2",
      "name": "Władca Drzew",
      "text": "Władca Drzew – możesz zwiększyć koszt „Rzutu Sadzonką” do 3 Energii, by mogła ona objąć dodatkowo 1 cel w zasięgu. Rzut na sukces odbywa się osobno dla każdego celu."
     },
     {
      "id": "p129-l8-2-3",
      "name": "Rozkwit",
      "text": "Rozkwit – jeśli posiadasz co najmniej 5 Sadzonek (obudzonych lub nie), twoje zdolności leczące leczą o 1 punkt Życia więcej, a ich koszt Energii jest zmniejszony o 1."
     }
    ]
   },
   {
    "id": "l15-3",
    "level": 15,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p129-l15-3-0",
      "name": "Przyjaciel Zieleni",
      "text": "Przyjaciel Zieleni - zyskujesz talent „Drzewiec” 15- tego poziomu Druida. Możesz zamienić jedną obudzoną Sadzonkę w Drzewca (zamiast używać okolicznego drzewa)."
     },
     {
      "id": "p129-l15-3-1",
      "name": "Leśna Armia",
      "text": "Leśna Armia – twoje Sadzonki i Drzewce trwają 1 turę dłużej, mają +10 szansy na trafienie oraz ich obrażenia od ataku podstawowego zwiększają się o 2. Bonusy te są podwajane, jeśli walczysz w środowisku roślinnym."
     },
     {
      "id": "p129-l15-3-2",
      "name": "+2 SPT, +2 STA",
      "text": "+2 SPT, +2 STA"
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p129-l19-4-0",
      "name": "Rozsiewanie",
      "text": "Rozsiewanie – otrzymujesz zdolność „Nasionka”. „Rzut Sadzonką”, ataki podstawowe Sadzonek i Drzewców nakładają na cel ładunek „Nasionek”. Ataki podstawowe Druida nakładają 2 ładunki „Nasionek” przy zadaniu obrażeń celowi (wykonano rzut na obrażenia). Raz na 4 tury, jako akcje darmową, możesz zniszczyć obudzoną Sadzonkę (która nie wykonała jeszcze akcji w tej turze), by nałożyć po 4 ładunki „Nasionek” na wszystkie istoty na obszarze rozbłysku wokół niej."
     },
     {
      "id": "p129-l19-4-1",
      "name": "Namaszczenie Matecznika",
      "text": "Namaszczenie Matecznika – przy użyciu „Daru Dzikich Ostępów”, jego efekt obejmuje również Druida. W czasie trwania tej zdolności, obrażenia „Drewnianego Młota” zwiększają się do 3+1/10 SPT, jak również przy zadaniu obrażeń (wykonano rzut na obrażenia) przywołują 1 Sadzonkę w zasięgu do 5j. Raz na 4 tury, możesz zniszczyć obudzoną Sadzonkę (która nie wykonała jeszcze akcji w tej turze), by móc wykonać nadliczbową akcję reakcji w tej turze."
     },
     {
      "id": "p129-l19-4-2",
      "name": "Forma Pradrzewca",
      "text": "Forma Pradrzewca – w formie Drzewca przyjmujesz rozmiar duży, zwiększa bonus do Życia do +12, a zasięg ruchów wynosi stałe, niemodyfikowalne 2/4/6. Obrażenia zwiększają się do 1d8+1/15 SPT, a „Drewniany Młot” sprawia, że atak nim wzmocniony w zakresie trafienia krytycznego powoduje Ogłuszenie (0). Ponadto, raz na 4 tury (jako akcja darmowa) możesz zniszczyć obudzoną Sadzonkę (która nie wykonała jeszcze akcji w tej turze), by odzyskać 2d4+1/10 STA Życia."
     }
    ]
   }
  ]
 },
 "Druid|Mieszkaniec Moczarów": {
  "name": "Mieszkaniec Moczarów",
  "page": 130,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p130-l1-0-0",
      "name": "Bagno, nie niebo",
      "text": "Bagno, nie niebo – tracisz dostęp do zdolności z Księgi Równowagi Druida. Otrzymujesz dostęp do Księgi Moczarów. Otrzymujesz zdolność „Totemy Duchów Natury”."
     },
     {
      "id": "p130-l1-0-1",
      "name": "Żywiołak Moczarów",
      "text": "Żywiołak Moczarów – zyskujesz możliwość przywołania „Żywiołaka Moczarów”, by Ci służył. Możesz kontrolować na raz jedynie jednego Żywiołaka. Kiedy kontrolujesz Żywiołaka, twoja maksymalna Energia zmniejsza się o 5. Przywołanie to akcja typu „Inne” o czasie rzucania 1 tury i szansie na sukces UM+5."
     },
     {
      "id": "p130-l1-0-2",
      "name": "Bagienne Życie",
      "text": "Bagienne Życie – zwiększa o +5 szansę na sukces „Atletyki”, „Akrobatyki”, „Sztuki Przetrwania”, „Pływania”, „Przeszukiwania” i „Żeglugi & Nawigacji”. Zmniejsza o -5 szanse na sukces wszystkich innych umiejętności podstawowych."
     },
     {
      "id": "p130-l1-0-3",
      "name": "+2 STR, +3 STA",
      "text": "+2 STR, +3 STA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p130-l4-1-0",
      "name": "Bagienne Zasoby",
      "text": "Bagienne Zasoby – zyskujesz dodatkową pulę Punktów Przygotowania o wartości twojego poziomu umiejętności „Sztuka Przetrwania”. Pula ta może zostać wykorzystana jedynie na zdolności z Księgi Moczarów."
     },
     {
      "id": "p130-l4-1-1",
      "name": "+2 SPT",
      "text": "+2 SPT"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p130-l8-2-0",
      "name": "Magia z Bagna",
      "text": "Magia z Bagna – Żywiołak Moczarów zyskuje osobną pulę Energii o wartości 4+1/10 STA + 1/5 SPT. Żywiołak poznaje 2 zdolności aktywne 1-wszego kręgu z Księgi Wody Szamana i 2 zdolności 1-wszego kręgu z Księgi Odnowienia Druida. Na początku każdej tury, Żywiołak regeneruje standardowo 1 punkt Energii."
     },
     {
      "id": "p130-l8-2-1",
      "name": "Bagienny Osiłek",
      "text": "Bagienny Osiłek – zwiększa Pancerz Żywiołaka Moczarów o +1. Żywiołak może od teraz powtarzać akcje jednego typu, jednak każde kolejne powtórzenie ma szansę mniejszą o -10. Zwiększa szansę na sukces ataku podst. o +10."
     },
     {
      "id": "p130-l8-2-2",
      "name": "Życie Moczarów",
      "text": "Życie Moczarów – dopóki jesteś w jednej z form i jesteś przytomny, na początek każdej tury regenerujesz 1 brakujący punkt Życia."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p130-l13-3-0",
      "name": "Jestem wcieleniem Bagna!",
      "text": "Jestem wcieleniem Bagna! - zyskujesz dostęp do zdolności 3-ciego Kręgu Księgi Moczarów. Zyskujesz +2 PU, jak również +3 SPT."
     },
     {
      "id": "p130-l13-3-1",
      "name": "Ale bagienna ta istota!",
      "text": "Ale bagienna ta istota! – otrzymujesz 1 bonus poziomu 8 ścieżki, który nie został wybrany. Zwiększa Życie i Energię Żywiołaka Moczarów o +6, a jego zasięg ruchów o +1/+1/+3."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p130-l17-4-0",
      "name": "Mulista Esencja",
      "text": "Mulista Esencja– twój Żywiołak Moczarów ma możliwość raz na godzinę (jako akcję pewną o czasie rzucania 0,5 tury) wywołać na obszarze (5) w zasięgu do 10 j. wybuch energii moczarów. Wrogie istoty otrzymują 1d6+2 natychmiastowych obrażeń prawdziwych [Natura], a sojusznicy zostają uzdrowieni za taką samą wartość. Na obszarze zdolności wytwarza się wilgotny, mulisty teren, który sprawia, że każda istota, która na niego wchodzi lub zaczyna na nim turę otrzymuje spowolnienie (2,1), ale regeneruje też dodatkowo +1 Energii na początku każdej tury [efekt spowolnienia nie obejmuje Żywiołaka ani samego Druida]. Teren utrzymuje się 10 minut."
     },
     {
      "id": "p130-l17-4-1",
      "name": "Drapieżnik pośród mokradeł",
      "text": "Drapieżnik pośród mokradeł – po użyciu jednego ze swoich totemów do przemiany, zyskujesz 20% (lub +10%) szansy na blok do początku swojej najbliższej tury. W twojej najbliższej turze, twoje akcje ofensywne zadają +1 obrażeń."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p130-l22-5-0",
      "name": "Żywotność Moczarów",
      "text": "Żywotność Moczarów – zwiększa dwie wybrane cechy o +3. Raz na godzinę możesz (jako darmowa akcja pewna o zasięgu dotyk) przywrócić +4d6 brakujących punktów Życia i zapewnić na początku 4 kolejnych tur celu regenerację po 1d6 dodatkowych punktów Życia."
     }
    ]
   }
  ]
 },
 "Druid|Grzybomanta": {
  "name": "Grzybomanta",
  "page": 131,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p131-l1-0-0",
      "name": "Grzybomancja",
      "text": "Grzybomancja – Druid zyskuje dostęp do Wielkiej Księgi Grzybów, traci jednak dostęp do Księgi Równowagi. Otrzymuje 2 PU do wydania na zawartość tej księgi."
     },
     {
      "id": "p131-l1-0-1",
      "name": "Grzyby zawsze gotowe",
      "text": "Grzyby zawsze gotowe – zwiększa pulę Punktów Przygotowania o 1+1/5 poziomu."
     },
     {
      "id": "p131-l1-0-2",
      "name": "+3 STA, +2 SPT",
      "text": "+3 STA, +2 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p131-l4-1-0",
      "name": "Magiczne Spory",
      "text": "Magiczne Spory – kiedy Grzybomanta używa swojej magii, może wytworzyć przepełnione mocą zarodniki. Po użyciu zdolności, może wybrać by zużyć dodatkowo 1 Energii, by zapewnić istocie w zasięgu do 4+1/10 SPT j. +5% szansy na sukces jej następnej zdolności (nie pewnej), jak również Osłonę o wartości 1d4 punktów Życia (wartość osłony rośnie o dodatkowe 1d4 na poziomach 11- tym i 18-tym). Efekt utrzymuje się 2 tury celu. Efektu można użyć na sobie. Nie kumuluje się."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p131-l8-2-0",
      "name": "Fluorescencyjne Spory",
      "text": "Fluorescencyjne Spory – „Magiczne Spory” pobłyskują magiczną energią . Kiedy obejmujesz cel tym efektem możesz wybrać, by istota otrzymała karę -20 na Ukrycie, a w zamian zyskała Ochronę (5) do końca działania efektu."
     },
     {
      "id": "p131-l8-2-1",
      "name": "Grzyby otwierają zmysły",
      "text": "Grzyby otwierają zmysły – zjedzenie jednego z twoich Grzybów zapewnia istocie bonus +10 do Spostrzegawczości i +2% do szansy na trafienie krytyczne na okres 1 minuty."
     },
     {
      "id": "p131-l8-2-2",
      "name": "Zapasy zarodników",
      "text": "Zapasy zarodników – jako akcję darmową możesz objąć do 1/10 SPT sojuszników w zasięgu efektem „Magicznych Spor”, jednak bez kosztu Energii. Akcja ta jest pewna, a jej koszt wynosi 3 Kondycji."
     },
     {
      "id": "p131-l8-2-3",
      "name": "Agresywne Grzyby",
      "text": "Agresywne Grzyby – możesz wybrać, by to twój wróg stał się celem „Magicznych Spor”. W tym wariancie efekt zada obrażenia przebijające równe wartości osłony, a bonus do szansy na sukces zdolności zamienia się w karę na sukces pierwszej akcji ofensywnej o wartości -15. Tego efektu można użyć maksymalnie raz na cel na godzinę, a jego koszt Energii jest zwiększony do 2 punktów."
     },
     {
      "id": "p131-l8-2-4",
      "name": "Szybki Rozklad",
      "text": "Szybki Rozklad – Zwiększa Szybkość Druida o +3. Użycie „Magicznych Spor” zwiększa Inicjatywę Druida do końca obecnej walki o +1. Efekt kumuluje się do maksymalnie 10 razy."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p131-l12-3-0",
      "name": "Żywienie Grzyba",
      "text": "Żywienie Grzyba – jeśli Druid zużył w ciągu swojej tury co najmniej 7 punktów Energii, może na jej koniec wybrać by zwiększyć wartość obrażeń ze swoich akcji ofensywnych, jakie wykona w swojej następnej turze o +2."
     },
     {
      "id": "p131-l12-3-1",
      "name": "Grzybicza Opatrzność",
      "text": "Grzybicza Opatrzność – kiedy poziom Energii Druida jest poniżej 50% wartości maksymalnej, może on użyć „Grzybiczego Losu” jako akcji darmowej (maksymalnie raz na turę)."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p131-l16-4-0",
      "name": "Nakarmienie Grzybni",
      "text": "Nakarmienie Grzybni – po zużyciu w ciągu pojedynczej tury co najmniej 7 Punktów Energii, Druid może na jej koniec użyć pojedynczego „Grzybiczego Promienia” jako akcji darmowej."
     },
     {
      "id": "p131-l16-4-1",
      "name": "Grzybicze Przywołania",
      "text": "Grzybicze Przywołania – kiedy Druid ma przyzwać istoty, może wydać 1 punkt Energii, by zapewnić im zwiększenie Maksymalnego Życia o +1+1/20 SPT (Druida), jak również wzrost szansy na sukces akcji ofensywnych o +5, a obrażeń o +1."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p131-l21-5-0",
      "name": "Arcygrzybnia",
      "text": "Arcygrzybnia – zwiększa STA postaci o +4 i jego Odporność na Magię o +2. Jeśli wartość Życia postaci jest równa lub mniejsza 0 przez dwie tury pod rząd, Grzyby porastają postać i ustawiają jej aktualne Życie na 5+1/5 SPT . Jeśli postać była martwa podczas aktywacji efektu, wraca do życia. Efekt może aktywować się raz na dzień."
     }
    ]
   }
  ]
 },
 "Druid|Druid Koszmaru": {
  "name": "Druid Koszmaru",
  "page": 132,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p132-l1-0-0",
      "name": "Poseł Koszmaru",
      "text": "Poseł Koszmaru – wszystkie obrażenia jakie zadajesz są zwiększone o 1/33 Szaleństwa. Na poziomach 10 i 20 wybierasz efekt Ewolucji z tabeli."
     },
     {
      "id": "p132-l1-0-1",
      "name": "Koszmarne Odbicie",
      "text": "Koszmarne Odbicie – możesz wykonać nadliczbową akcję reakcji. Skorzystanie z tego efektu generuje jednak Druidowi 1d6 punktów Szaleństwa. Można użyć maksymalnie raz na turę."
     },
     {
      "id": "p132-l1-0-2",
      "name": "Wykrzywienie Natury",
      "text": "Wykrzywienie Natury – jeśli postać posiada przynajmniej 50 punktów Szaleństwa, może skażać otaczającą naturę. W miejscach, gdzie używasz wiele magii, rośliny zaczynają chorować, przybierać nienaturalne kształty, a zwierzęta szaleją – wszystkie istoty nie będące sojusznikami Druida zyskują na takim obszarze karę -10 do UM, jak również wartość ich uzdrowień maleje o 1. Czas wymagany do skażenia zależy od obszaru i jest określany przez Mistrza Gry, jednak najczęściej jest bliski 1 godziny."
     },
     {
      "id": "p132-l1-0-3",
      "name": "+3 STA, +1 Odporności na Magię",
      "text": "+3 STA, +1 Odporności na Magię"
     }
    ]
   },
   {
    "id": "l6-1",
    "level": 6,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p132-l6-1-0",
      "name": "Mroczna Strona Cyklu",
      "text": "Mroczna Strona Cyklu – daje Druidowi dostęp do zdolności 1. i 2. Kręgu z księgi Cieni Kapłana. Możesz za darmo wykupić 2 zdolności pierwszego Kręgu z tej księgi. Na poziomie 15-tym zyskujesz dostęp do kręgu trzeciego tej księgi."
     },
     {
      "id": "p132-l6-1-1",
      "name": "Druga Strona",
      "text": "Druga Strona – daje Druidowi możliwość wykupywania zdolności zawartych w Zakazanej Księdze Nekromancji. Otrzymujesz zdolność „ Kolekcjoner Dusz” z tejże księgi."
     }
    ]
   },
   {
    "id": "l11-2",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p132-l11-2-0",
      "name": "Tarcza Zgnilizny",
      "text": "Tarcza Zgnilizny – otacza Cię rój plugawego robactwa. Zyskujesz 15% szansy na blok wszystkich przychodzących obrażeń. Można zablokować [z sukcesem] 3 akcje na godzinę."
     },
     {
      "id": "p132-l11-2-1",
      "name": "Korzenie Koszmarów",
      "text": "Korzenie Koszmarów – za każdym razem, kiedy ograniczasz kontrolę wroga, twoja kolejna zdolność będzie mogła zadać obrażenia krytyczne. Zwiększa szansę na trafienie krytyczne o 3%."
     },
     {
      "id": "p132-l11-2-2",
      "name": "Kosa Spaczonego Snu",
      "text": "Kosa Spaczonego Snu – kiedy wykonasz rzut na szansę ataku podst. o wartości 11, 22, 33, 44, 55, 66, 77, 88 lub 99, trafienie liczy się jako krytyczne – jeśli atak normalnie mieściłby się w zakresie traf. kryt., wtedy akcja zadaje 200% obrażeń [zamiast 150%]. Atak w zakresie 99% nie liczy się jako pewna porażka ani nie generuje efektów pecha."
     }
    ]
   },
   {
    "id": "l15-3",
    "level": 15,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p132-l15-3-0",
      "name": "Ciało Koszmarów",
      "text": "Ciało Koszmarów– ciało Druida może stać się amalgamatem posiadanych form, co pozwala mu korzystać z części ich bonusów w bazowej formie. Możesz korzystać z 1 bonusu na raz [wymaga posiadania danej formy jako wykupionej]. o Forma Niedźwiedzia: +4 Życia, +1 Pancerza o Forma Kota: obrażenia ataków podstawowych o rosną o +1/20 AGY, +5 szansy na „Unik” o Forma Morsa: +6 Życia, +2/+3/+5 do ruchu w wodzie, -1/-2/-3 do ruchu na lądzie o Forma Wrony: zwiększa UM o 5, a obrażenia zdolności o 1. Zwiększa zasięg skoków (w dal o 3, a wzwyż o 2). o Forma Jelenia: +1/+2/+3 do ruchów (na lądzie), zwiększa obrażenia szarży o 1d4 Aktywacja „Ciała Koszmarów” jest akcją darmową o koszcie 1 Punku Przygotowania i trwa do godziny. Użycie zwierzęcej formy przerywa bonus (poza wejściem w formę odpowiadającą bonusowi – wtedy po wyjściu z niej, bonus pozostaje). Podczas gdy bonus jest aktywny, postać zyskuje +10 do testów na „Zastraszanie & Przesłuchiwanie”. Zapewnia postaci +1 Punkt Przygotowania."
     },
     {
      "id": "p132-l15-3-1",
      "name": "Oszalały Drzewiec",
      "text": "Oszalały Drzewiec – otrzymujesz talent „Drzewiec”. Jeśli dodatkowo wybierasz ten talent, twoje Drzewce zostają wzmocnione: ich czas przywołania rośnie o 2 tury; zasięg szarży rośnie o 2, a jej obrażenia o 1d4; a trafienia w zakresie 01-10 wywołują Spętanie celu przy zadaniu obrażeń."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p132-l18-4-0",
      "name": "Oko Koszmaru",
      "text": "Oko Koszmaru – jeśli posiadasz ponad 90 punktów Szaleństwa, możesz wywołać u wszystkich istot w promieniu 10+1/20 SPT test na Strach (10). Można użyć 2 razy na dzień, jako darmowej akcji. Dodatkowo twoja Energia rośnie o 1/25 Szaleństwa."
     },
     {
      "id": "p132-l18-4-1",
      "name": "Skraj Poczytalności",
      "text": "Skraj Poczytalności – kiedy poziom Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu. Zamiast tego, za każdym razem, kiedy masz otrzymać punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt prawdziwych obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się]."
     }
    ]
   }
  ]
 },
 "Druid|Druid Płomieni": {
  "name": "Druid Płomieni",
  "page": 133,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p133-l1-0-0",
      "name": "Wysłannik Krainy Ognia",
      "text": "Wysłannik Krainy Ognia – Druid zyskuje dostęp do Księgi Ognia Maga, ale traci dostęp do zdolności Księgi Odnowienia Druida. Druid nie traci dostępu do zdolności „Orzeźwienie”. Na poziomie 10-tym może wybrać talent „Specjalizacja w Magii Ognia” z drzewka Maga."
     },
     {
      "id": "p133-l1-0-1",
      "name": "Płomienne Formy",
      "text": "Płomienne Formy – kiedy przebywasz w zwierzęcej formie, zadajesz wszystkich istotom wokół siebie 1 punkt prawdziwych obrażeń na koniec każdej twojej tury."
     },
     {
      "id": "p133-l1-0-2",
      "name": "+2 INT, +2 AGY",
      "text": "+2 INT, +2 AGY"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p133-l3-1-0",
      "name": "Tygiel Płomieni",
      "text": "Tygiel Płomieni – zwiększa UM Druida o 1/3 INT. Zyskujesz odporność na spowolnienie."
     },
     {
      "id": "p133-l3-1-1",
      "name": "Chroniąca Aura",
      "text": "Chroniąca Aura – będąc w zwierzęcej formie, na początku każdej tury otrzymujesz osłonę o wartości 1+1/20 INT punktów. Osłona utrzymuje się do początku kolejnej tury."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p133-l7-2-0",
      "name": "Zasklepienie ran",
      "text": "Zasklepienie ran – „Orzeźwienie” przywraca swojemu celowi 1d4+1/20 INT Życia."
     },
     {
      "id": "p133-l7-2-1",
      "name": "Natchnienie",
      "text": "Natchnienie – „Orzeźwienie” zwiększa szansę na sukces kolejnej akcji celu o 15."
     },
     {
      "id": "p133-l7-2-2",
      "name": "Spalenie dla mocy",
      "text": "Spalenie dla mocy – tracisz dostęp do zdolności „Orzeźwienie”. Zyskujesz 1 PU. Możesz wybrać 1 z talentów 5-tego poziomu z drzewka Maga."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p133-l13-3-0",
      "name": "Dziki Duch",
      "text": "Dziki Duch – będąc w zwierzęcej formie możesz używać zdolności z Księgi Ognia Maga. Zwiększa WS o 4 i INT o 4."
     },
     {
      "id": "p133-l13-3-1",
      "name": "Lot Feniksa",
      "text": "Lot Feniksa – wyskakujesz wysoko i opadasz w wybrane miejsce, zadając wszystkim w rozbłysku wokół ciebie 1d4+1/20 INT natychmiastowych obrażeń prawdziwych. By można było użyć akcji, wymagana jest niezajęta przestrzeń przynajmniej 4 m wzwyż. [typ: translokacja; czas rzucania: 0,5 tury; koszt: 4 Energii; Zasięg: 8 j. Szansa: pewne]"
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "[zadanie]:",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p133-l16-4-0",
      "name": "Portal Krainy Ognia",
      "text": "Portal Krainy Ognia – zyskujesz możliwość otwarcia portalu do Krainy Ognia. Ty i do 9 chętnych istot, które łączą swe ręce w kręgu, możecie przenieść się do Ognistego Wyłomu – bramy tej domeny. Rzucanie zdolności trwa 10 minut i wymaga zużycia 7 Kryształów Magicznych."
     },
     {
      "id": "p133-l16-4-1",
      "name": "Przysięga Władcy Płomieni (zadanie)",
      "text": "Przysięga Władcy Płomieni (zadanie) Zadanie (!): Ostatecznie przypieczętuj swój związek z Płaszczyzną Żywiołu Ognia, udając się do niej i składając przysięgę oddania jej władcom. Nagrody(?): o Przywołanie Żywiołaka Ognia – przywołujesz Żywiołaka Ognia. Utrzymuje się 4+1/20 INT tur. [typ: przywołanie; szansa: UM; koszt: 4 Energii; czas rzucania: 1 tura] o Dar Ragnarosa – rzuty na ataki podstawowe, strzały podstawowe, zdolności i umiejętności bitewne, o wartościach 11, 22, 33, 44, 55, 66, 77, 88 i 99 przywracają Ci 3 punkty Energii, ale zadają Ci 2 punkty prawdziwych obrażeń. o Wygnanie – dotykasz istotę i wrzucasz ją do Krainy Ognia. Musi zdać przeciwstawny test na UM z rzucającym. Jeśli rzucający wygrywa, istota zostaje wygnana na 10 tur. Za każdą turę w obcej krainie otrzymuje 1d4 obrażeń prawdziwych. Jeśli istota nie teleportuje się z powrotem do materialnego świata, powróci sama po 10 turach. Jeśli istota umrze w Krainie Ognia, nigdy z niej nie powróci, a rzucający Druid jest świadomy jej zgonu [typ: dotyk; szansa: WS+MBB; koszt: 8 Energii; czas rzucania: 1 tura]"
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p133-l21-5-0",
      "name": "Siarkowe Płomienie",
      "text": "Siarkowe Płomienie – obrażenia od pocisków i zdolności natychmiastowych, jakie zadajesz, są zwiększone o 2. Zdolności w zakresie obrażeń krytycznych zadają 150% obrażeń."
     },
     {
      "id": "p133-l21-5-1",
      "name": "Forma Ognistej Wiwerny",
      "text": "Forma Ognistej Wiwerny – możesz przemienić się w formę Ognistej Wiwerny. [Typ: transformacja; Czas rzucania: 1 tura; Koszt: 1 Energii na koniec każdej tury w tej formie; Szansa: pewne]"
     }
    ]
   }
  ]
 },
 "Druid|Adept Astromancji": {
  "name": "Adept Astromancji",
  "page": 134,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p134-l1-0-0",
      "name": "Moce niebios",
      "text": "Moce niebios – zyskujesz dostęp do Księgi Mocy Tajemnych Maga. Otrzymujesz 2 PU do wydania na zdolności z tejże księgi. Każda wykupiona zdolność aktywna z Ksiąg Druida zapewnia postaci 1 INT [maksymalnie 10 INT]."
     },
     {
      "id": "p134-l1-0-1",
      "name": "Materia międzygwiezdna",
      "text": "Materia międzygwiezdna – gdy podczas walki użyjesz zdolności aktywnej z Księgi Równowagi, Mocy Tajemnych Maga lub pod koniec tury będąc w formie zwierzęcej, otrzymujesz 1 ładunek Gwiezdnego Pyłu (GP). Możesz posiadać maksymalnie 5+1/5 poziomu GP na raz. GP znika po 10 minutach bez walki. Możesz je wykorzystać na następujące sposoby (akcja darmowa typu „Inne”, raz na turę): o Twoja kolejna zdolność lecząca przywróci dodatkowe 1d4+1 Życia – 2 GP o Kolejny „Księżycowy Ogień”, „Słoneczny Blask” lub atak podstawowy zada obrażenia prawdziwe – 2 GP o Przywracasz sobie 1d4+1 Życia – 2 GP o Odzyskujesz Punkt Przeznaczenia – 4 GP."
     },
     {
      "id": "p134-l1-0-2",
      "name": "Astromancja",
      "text": "Astromancja – Otrzymujesz zdolność „Astrologia”, nawet jeśli nie spełniasz wymagań. Wykonując rzut na sukces „Astrologii” rzucasz 2 razy i wybierasz lepszy wynik."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p134-l3-1-0",
      "name": "Światło poranka",
      "text": "Światło poranka – sojusznicy objęci „Filarem Słonecznym” otrzymują bonus +1 do wszystkich efektów leczących na okres 3 kolejnych tur. Koszt tej zdolności obniża się o 1."
     },
     {
      "id": "p134-l3-1-1",
      "name": "Ulotna materia",
      "text": "Ulotna materia – zadawanie obrażeń atakiem podstawowym w formie zwierzęcej zapewnia 1 GP."
     },
     {
      "id": "p134-l3-1-2",
      "name": "Duch nieba",
      "text": "Duch nieba – „Księżycowy Ogień” i „Słoneczny Blask” tracą karę za użycie w zadaszonym miejscu, a bonusy za porę dnia podwajają się."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p134-l8-2-0",
      "name": "Energia astralna",
      "text": "Energia astralna – po użyciu zdolności z Księgi Mocy Tajemnych maga, czas odnowienia „Orzeźwienia” skraca się o 1 turę. Efekt może wystąpić raz na turę."
     },
     {
      "id": "p134-l8-2-1",
      "name": "Migoczący na horyzoncie",
      "text": "Migoczący na horyzoncie – będąc w formie zwierzęcej możesz używać „Błysku”. Użycie „Błysku” daje Ochronę (5) do twojej kolejnej tury."
     },
     {
      "id": "p134-l8-2-2",
      "name": "Leczące gwiazdy",
      "text": "Leczące gwiazdy – możesz wzmocnić „Spadające Gwiazdy” by dodatkowo leczyły sojuszników na obszarze za 50% wartości. [koszt: 2 GP]"
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p134-l12-3-0",
      "name": "Gwiazda północna",
      "text": "Gwiazda północna – zwiększa zasięg wszystkich zdolności z Księgi Równowagi druida oraz Mocy Tajemnych maga o 1/10 PER."
     }
    ]
   },
   {
    "id": "l15-4",
    "level": 15,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p134-l15-4-0",
      "name": "Poszerzenie firmamentu",
      "text": "Poszerzenie firmamentu – możesz zwiększyć obszar „Spadających Gwiazd” lub „Furii Nocy” do (8) i zwiększyć ich obrażenia o 1. [koszt: 2 GP] Limit GP zwiększa się o 2."
     },
     {
      "id": "p134-l15-4-1",
      "name": "Wyładowanie",
      "text": "Wyładowanie – możesz zużyć wszystkie posiadane GP, by za każdy z nich na obszarze rozbłysku zadać 1d4-1 obrażeń [Magia Tajemna] i przywrócić tyle samo Życia sojusznikom. Efekt liczy się jako zdolność natychmiastowa typu „Inne” i zajmuje 0,5 tury."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p134-l21-5-0",
      "name": "Objęcia Kosmosu",
      "text": "Objęcia Kosmosu – Zyskujesz dostęp do III kręgu Księgi Mocy Tajemnych oraz Księgi Kosmosu, jak również zyskujesz 5 PU do wykorzystania na ich zawartości. Zyskujesz zdolność „Wywyższenie Konstelara” z Księgi Kosmosu."
     },
     {
      "id": "p134-l21-5-1",
      "name": "Wybraniec Sklepienia Niebieskiego",
      "text": "Wybraniec Sklepienia Niebieskiego – święte moce Bliźniaczych Księżyców, Słońca i Gwiazd są zawsze przy Tobie. Na początku każdej tury walki, rzuć 1d4 aby określić które z nich będzie Cię wspierać: o Gwiazdy – „Księżycowy Ogień”, „Spadające Gwiazdy” i „Furia Nocy” generują w tej turze 3 GP. Obrażenia tych zdolności są zwiększone o 1d4. o Słońce – „Słoneczny Blask” oraz „Gniew” są w tej turze akcjami darmowymi, których można użyć raz na turę. o Niebieskie Dziecko – żądne przygody dziecko daje ci odporność na efekty kontroli tłumu do twojej następnej tury oraz pozwala użyć darmowej 1 akcji typu „Ruch” w tej turze. o Elune, Biała Pani – księżyc otacza Cię swoją opieką. Otrzymujesz osłonę o wartości 2d4. Jeśli już posiadałeś osłonę, dodajesz tę wartość do pierwotnej osłony."
     }
    ]
   }
  ]
 },
 "Druid|Druid Kła": {
  "name": "Druid Kła",
  "page": 135,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p135-l1-0-0",
      "name": "Wężowe Formy",
      "text": "Wężowe Formy – „Forma Kota” zmienia się w Formę Kobry. W tej formie trafienia krytyczne nakładają Jad Węża, która zada celowi na początku jego tury 1d4 prawdziwych obrażeń (utrzymuje się przez 2 kolejne tury celu). \"Forma Niedźwiedzia\" zmienia się w \"Formę Żmiji\", zwiększając szansę na Unik o 5 i zapewniając Ochronę (10). Każda z form zapewnia również podstawowe efekty Formy Kota i Niedźwiedzia, oraz umożliwia użycie talentu \"Strzał Kobry\" łowcy jako strzał bronią miotaną (szansa BS+MBB+5) podczas przebywania w obu formach. Obrażenia w czasie „Strzału Kobry” równe są wartości Jadu Węża, oraz liczą się jako objęcie istoty tym jadem (na potrzeby synergii)."
     },
     {
      "id": "p135-l1-0-1",
      "name": "Moc natury",
      "text": "Moc natury – zyskujesz dostęp do 1-wszego i 2- giego kręgu Księgi Wiatru Szamana. Otrzymujesz zdolność „Pocisk Błyskawic” z tej księgi."
     },
     {
      "id": "p135-l1-0-2",
      "name": "+5 INT, +2 AGY, -2 SPT",
      "text": "+5 INT, +2 AGY, -2 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p135-l4-1-0",
      "name": "Plączące węże",
      "text": "Plączące węże – zdolności „Żywe Korzenie”, „Oplątujące Korzenie” i „Strefa Korzeni” oplątują wrogów wężami zamiast korzeni, nakładając Jad Węża przy trafieniu. Obrażenia te nie powodują przerwania Spętania."
     },
     {
      "id": "p135-l4-1-1",
      "name": "Grom z jasnego nieba",
      "text": "Grom z jasnego nieba – po użyciu zdolności „Słoneczny Blask” lub „Księżycowy Ogień”, możesz rzucić „Pocisk Błyskawic” w tej turze za 0,5 tury. Na poziomie 10-tym można użyć Rozwidlonej Błyskawicy zamiast Pocisku Błyskawic."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p135-l9-2-0",
      "name": "Druidyczny Sen",
      "text": "Druidyczny Sen – wywołujesz Uśpienie (10) u wybranej istoty. Można użyć raz na 5 tur na celu. [typ: natychmiastowe; Czas rzucania: 0,5 tury, Koszt: 2 Energii, Szansa: UM+10, Zasięg: 12 j.]"
     },
     {
      "id": "p135-l9-2-1",
      "name": "Dusiciel",
      "text": "Dusiciel – gdy znajdujesz się w Formie Kobry lub Żmiji, po skutecznym ataku możesz wykonać darmowy rzut na „Sztuki Walki”, by owinąć się wokół swojej ofiary, powodując Spętanie jej oraz siebie (do czasu wyswobodzenia się ofiary, lub gdy puścisz ją za 0,5 tury). Zadanie obrażeń nie przerywa tego Spętania."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p135-l12-3-0",
      "name": "Węże, to muszą być węże",
      "text": "Węże, to muszą być węże – otrzymujesz zdolność „Sadzonka”. Zamiast Sadzonek, zdolność przyzywa śpiące Węże o tych samych statystykach, których zasięg ruchu wynosi 4/7/-, a po zadaniu obrażeń, nakładają Jad Węża."
     },
     {
      "id": "p135-l12-3-1",
      "name": "Zwinne wicie",
      "text": "Zwinne wicie – gdy znajdujesz się w Formie Kobry lub Żmiji, twój zasięg ruchów zwiększa się o +1/+1/+1, jak również nie wywołujesz Ataków Okazji."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p135-l17-4-0",
      "name": "Paraliż",
      "text": "Paraliż – zadanie obrażeń zdolnością z księgi Wiatru Szamana istocie objętą Jadem Węża przedłuży czas działania Jadu o 1 turę oraz nałoży Spętanie."
     },
     {
      "id": "p135-l17-4-1",
      "name": "Gruczoły Jadowe",
      "text": "Gruczoły Jadowe – zwiększa obrażenia Jadu Węża do 1d6."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p135-l22-5-0",
      "name": "Objęcia Koszmaru",
      "text": "Objęcia Koszmaru – wyzwalasz potężną Energię wypaczonego Szmaragdowego Koszmaru, wykrzywiając okoliczną naturę i mutując zwierzęta. Obejmujesz Uśpieniem (10) wszystkie istoty w zasięgu 10 j., nie licząc siebie i twoich istot przywołanych. Istoty śniące otrzymują 1d8+2 prawdziwych obrażeń i 1 Szaleństwa na początku swojej tury. Można użyć raz na dzień. [typ: natychmiastowe, Czas rzucania: 1 tura, Szansa UM- 10, Koszt: 10 Energii]."
     },
     {
      "id": "p135-l22-5-1",
      "name": "Oczyszczony Druid Kła",
      "text": "Oczyszczony Druid Kła – wypierasz moce Koszmaru, skupiając się na swoim przeznaczeniu – przywracaniu natury do swojej świetności. Wokół Ciebie (10 j.) wyrastają kwiaty, krzewy, ziemia staje się żyzna, a źródła czyste. Wszystkie istoty na obszarze odzyskują 2d4 Życia i 1d4 Energii przez kolejne 3 tury. Przywołujesz 2d4 uśpionych Sadzonek oraz 1d4 Drzewców na okres 10 tur. Można użyć raz na dzień. [typ: natychmiastowe, Czas rzucania: 1 tura, Szansa UM-10, Koszt: 10 Energii]."
     }
    ]
   }
  ]
 },
 "Druid|Kaznodzieja Xaviusa": {
  "name": "Kaznodzieja Xaviusa",
  "page": 136,
  "className": "Druid",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p136-l1-0-0",
      "name": "Znamię Sargerasa",
      "text": "Znamię Sargerasa – tracisz dostęp do zdolności z Księgi Równowagi Druida. Zdolności leczące z Księgi Odnowienia zamiast uzdrawiać, zadają obrażenia, a użycia niebitewne zdolności z tej księgi przynoszą odwrotny skutek. Za każdym razem gdy użyjesz Punktu Przeznaczenia, otrzymujesz 1 Szaleństwa. Otrzymujesz dostęp do księgi Demonologii Czarnoksiężnika. Otrzymujesz 2 PU do wydania na zdolności z tej księgi."
     },
     {
      "id": "p136-l1-0-1",
      "name": "Chaotyczne Duchy Natury",
      "text": "Chaotyczne Duchy Natury – za każdym razem gdy masz przyzwać Żałosnego Impa, możesz wybrać, by przyzwać Grella."
     },
     {
      "id": "p136-l1-0-2",
      "name": "+4 INT",
      "text": "+4 INT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p136-l4-1-0",
      "name": "Nieczysty dotyk",
      "text": "Nieczysty dotyk – otrzymujesz zdolność „Dar Natury”. Możesz objąć wrogów twoimi efektami Oczyszczenia, by usunąć pozytywne efekty zamiast negatywnych."
     },
     {
      "id": "p136-l4-1-1",
      "name": "Demoniczne pazury",
      "text": "Demoniczne pazury – po skutecznym ataku podstawowym [po reakcjach celu] możesz zwiększyć obrażenia tego ataku o 1d4 i wygenerować tyle samo Szaleństwa."
     },
     {
      "id": "p136-l4-1-2",
      "name": "Szalone Sługusy",
      "text": "Szalone Sługusy – zwiększa Życie twoich istot przywołanych o 1+1/33 Szaleństwa."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p136-l7-2-0",
      "name": "Klątwa Satyra",
      "text": "Klątwa Satyra – twoje nauki u Xaviusa bądź jego naśladownictwo, wykrzywiają twój wizerunek według wizji Sargerasa. Zmieniasz się w Satyra – tracisz zdolność rasową [według tabeli, pozostajesz jednak żywy i stajesz się Demonem]. Zyskujesz +2 Kondycji, +10 do „Zastraszania & Przesłuchiwania” i 1 Punkt Przeznaczenia. Twoje ataki bez broni liczą się jako broń jednoręczna zadająca 1d6 + 1/20 AGY + 1/50 Szaleństwa. Możesz przeprowadzić 6 godzinny rytuał na unieruchomionej, przytomnej istocie rozumnej, który zmieni ją w Satyra i zapewni efekty „Klątwy Satyra”."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "Wybierz 1 poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p136-l11-3-0",
      "name": "Sługa Legionu",
      "text": "Sługa Legionu – otrzymujesz dostęp do zdolności z pozostałych ksiąg Czarnoksiężnika i 3 PU do wydania w ich obrębie. Twoja Inteligencja (INT) wzrasta o 5."
     },
     {
      "id": "p136-l11-3-1",
      "name": "Sługa Pustki",
      "text": "Sługa Pustki – otrzymujesz dostęp do Księgi Cienia kapłana i 3 PU do wydania w jej obrębie. Twoja Charyzma (CHA) wzrasta o 5."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p136-l16-4-0",
      "name": "Demoniczny rozsiew",
      "text": "Demoniczny rozsiew – twoje Sadzonki i Drzewce na potrzeby bonusów liczą się jako Demony. Każdy przywołany Grell zwiększa szansę na obudzenie Sadzonek o 5%. Każda obudzona Sadzonka zwiększe szansę na trafienie Grelli o 3%."
     },
     {
      "id": "p136-l16-4-1",
      "name": "Nienaturalny rozrost",
      "text": "Nienaturalny rozrost – zwiększa obrażenia „Gwałtownego Wzrostu” do 1d10+1/10 SPT. Przy każdym kolejnym użyciu „Gwałtownego Wzrostu” możesz wybrać czy objąć cel wybranym efektem Ewolucji, czy zadać mu dodatkowo 1+1/50 Szaleństwa obrażeń."
     },
     {
      "id": "p136-l16-4-2",
      "name": "Samotny drapieżnik",
      "text": "Samotny drapieżnik – otrzymujesz talent „Potęga Samotności” Czarnoksiężnika."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p136-l22-5-0",
      "name": "Szczyt zła",
      "text": "Szczyt zła – podnosi Próg Obłędu o 25. Na początku dnia możesz zmniejszyć swoją Energię lub Kondycję do końca dnia i za każdy zmniejszony punkt zmniejszyć Szaleństwo o 1. Otrzymujesz poniższy efekt w zależności od wybranego bonusu na poziomie 11-tym: o „Sługa Legionu” – otrzymujesz talenty Czarnoksiężnika: „Inwazja”, „Demoniczne Wyniesienie”, „Demoniczne Opętanie” oraz zdolność „Mroczny Portal”. o „Sługa Pustki” – otrzymujesz 2 wybrane efekty Ewolucji. „Macki Pustki” mogą przeskoczyć do 10 tur po ich użyciu [mimo zakończenia działania spętania i spowolnienia]. Po przeskoku Macki, możesz przywołać Cienistego Stwora [jeśli go nie kontrolujesz] lub Żałosnego Impa."
     }
    ]
   }
  ]
 },
 "Szaman|Szaman Bitewny": {
  "name": "Szaman Bitewny",
  "page": 137,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p137-l1-0-0",
      "name": "Bitewny Rytm",
      "text": "Bitewny Rytm – użycie zdolności zwiększa szansę na sukces ataku podstawowego lub szarży o 5 do końca tury. Atak podstawowy [wyprowadzony, niezależnie od wyniku rzutu lub reakcji wroga] zmniejsza koszt użycia kolejnej zdolności do końca tury o 1 Energii. Efekty mogą się kumulować."
     },
     {
      "id": "p137-l1-0-1",
      "name": "Otrzymujesz zdolność pasywną „ Podstawy obrony” z Księgi Ziemi Szamana.",
      "text": "Otrzymujesz zdolność pasywną „ Podstawy obrony” z Księgi Ziemi Szamana."
     },
     {
      "id": "p137-l1-0-2",
      "name": "+2 WS, +2 STR",
      "text": "+2 WS, +2 STR"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p137-l3-1-0",
      "name": "Furia Przodków",
      "text": "Furia Przodków – Szaman zyskuje dodatkowy zasób – Furia. Maksymalna wartość tego zasobu to 6. Generujesz 1 punkt Furii za każdy trafiony atak podstawowy [wykonany był rzut na obrażenia]. Tracisz zasoby Furii po 10 minutach bez walki. Furię można wykorzystać na poniższe sposoby:  Przelanie – regenerujesz 4 punkty Energii [akcja darmowa, koszt: 4 Furii].  Przyspieszenie – zyskujesz dodatkowe 0,5 tury [akcja darmowa, koszt: 4 Furii].  Naładowanie – do końca twojej tury, ataki podstawowe zadają dodatkowo 1d4 obrażeń. [akcja darmowa, koszt: 6 Furii]."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p137-l9-2-0",
      "name": "Kontratak",
      "text": "Kontratak – kiedy z sukcesem użyjesz „Parady”, możesz wyprowadzić w atakujący Cię cel 1 atak podstawowy. Atak ten ma szansę na sukces zmniejszoną o 20, oraz nie może zadawać obrażeń krytycznych, ale jest niemożliwy do zniweczenia „blokiem” czy reakcją."
     },
     {
      "id": "p137-l9-2-1",
      "name": "Wyładowanie",
      "text": "Wyładowanie – po udanym „Bloku” lub „Paradzie”, możesz posłać w cel Cię atakujący „Pocisk Błyskawic” jako darmową akcję. Pocisk ma szansę na sukces zmniejszoną o 20, ale nie da się go „Uniknąć” lub zablokować przy użyciu „Bloku”. Efekt może aktywować się raz na turę."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p137-l12-3-0",
      "name": "Specjalizacja w broniach dwuręcznych",
      "text": "Specjalizacja w broniach dwuręcznych – kiedy używasz broni dwuręcznej, zyskujesz 1 dodatkową reakcję typu „Parada” na turę. Kiedy na kostce obrażeń broni wyrzucisz 1 lub 2, wartości te liczą się jako 3."
     },
     {
      "id": "p137-l12-3-1",
      "name": "Specjalizacja w broniach jednoręcznych",
      "text": "Specjalizacja w broniach jednoręcznych - kiedy używasz broni jednoręcznych, zyskujesz 1 dodatkową reakcję typu „Unik” na turę. Zwiększa obrażenia ataków bronią jednoręczną o +1."
     },
     {
      "id": "p137-l12-3-2",
      "name": "Specjalizacja w tarczach",
      "text": "Specjalizacja w tarczach – kiedy korzystasz z tarczy, możesz użyć swojej reakcji, by zmniejszyć obrażenia od ataku, strzału lub pocisku wobec celu znajdującego się na przyległym polu o 1d6+2. Zwiększa szansę na „blok” tarczy o 1/15 SPT."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p137-l18-4-0",
      "name": "Reinkarnacja",
      "text": "Reinkarnacja – kiedy tracisz przytomność, możesz użyć 1 Punktu Przeznaczenia by móc powrócić z 1d8+1/10 STA Życia. Jest to akcja darmowa."
     },
     {
      "id": "p137-l18-4-1",
      "name": "Przeładowana ofensywa",
      "text": "Przeładowana ofensywa – pierwsza zdolność ofensywna lub atak podstawowy, który zada obrażenia w turze, zada dodatkowo 1d4 obrażeń prawdziwych celowi [nie mnoży się w przypadku trafień krytycznych]. Jeśli zdolność zadała obrażenia więcej niż 1 celowi, Szaman wybiera, który cel otrzyma obrażenia."
     }
    ]
   }
  ]
 },
 "Szaman|Prorok": {
  "name": "Prorok",
  "page": 138,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p138-l1-0-0",
      "name": "Jasnowidzenie",
      "text": "Jasnowidzenie – na początku sesji wykonujesz 3 rzuty d100. Rzuty te mogą odpowiadać akcjom z przyszłości. Gdy istota którą widzisz wykonuje test, którego jesteś świadomy, możesz podmienić wynik rzutu z jedną z wyrzuconych przez Ciebie kości. Możesz zamienić rzuty swoje, sojusznika lub wroga. Podmiana następuje po ujawnieniu efektu rzutu [np. trafienie, trafienie kryt., niepowodzenie itp.]. Rzut sprzed zamiany uważany jest za alternatywną przyszłość, która się nie wydarzyła. Zamiany można użyć 1 raz na turę (obecnej istoty)"
     },
     {
      "id": "p138-l1-0-1",
      "name": "Świadek Przeznaczenia",
      "text": "Świadek Przeznaczenia – kiedy osiągniesz 40 SPT, zyskujesz 1 dodatkowy Punkt Przeznaczenia."
     },
     {
      "id": "p138-l1-0-2",
      "name": "Zaufany",
      "text": "Zaufany – twoja Charyzma rośnie o 5+1/5 SPT."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p138-l4-1-0",
      "name": "Pytanie do Duchów",
      "text": "Pytanie do Duchów – możesz pogrążyć się w rytuale, by zapytać siły wyższe o odpowiedź na jasno określone przez siebie pytanie. Pytanie nie powinno tyczyć się wyników określonych akcji, a informacji statycznych [lokacja, tożsamość itp.]. Odpowiedź najczęściej pojawi się w formie wizji, nie zawsze łatwej do interpretacji. Duchy nie są wszechwiedzące, są tajemnice ukryte nawet przed nimi. Przeprowadzenie rytuału zajmuje 30 minut. Możesz przeprowadzić 1 rytuał dziennie."
     },
     {
      "id": "p138-l4-1-1",
      "name": "+4 SPT",
      "text": "+4 SPT"
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p138-l9-2-0",
      "name": "Prorocze sny",
      "text": "Prorocze sny – na początku sesji wykonujesz dodatkowy rzut na Jasnowidzenie. Użycie Jasnowidzenia regeneruje Ci 2 punkty Energii."
     },
     {
      "id": "p138-l9-2-1",
      "name": "Sprawdzające się wizje",
      "text": "Sprawdzające się wizje – szansa na sukces kolejnej akcji celu Jasnowidzenia rośnie o 20 (sojusznik) lub spada o 20 (wróg)."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p138-l13-3-0",
      "name": "Przewidywanie ruchów",
      "text": "Przewidywanie ruchów – jeśli nie posiadasz już reakcji, możesz zapłacić 2 punkty Energii, by móc wykonać kolejną reakcję. Twoja szansa na sukces tej reakcji jest większa o 3+1/10 SPT. Efektu tego można użyć nie więcej niż raz na turę."
     },
     {
      "id": "p138-l13-3-1",
      "name": "Skupienie na Wizji",
      "text": "Skupienie na Wizji – akcja „Skupienie” zajmuje teraz jedynie 0,5 tury. Dodatkowo zapewnia ona +4% szansy na trafienie krytyczne na 3 kolejne ataki podstawowe [lub zdolności, jeśli mogą one skorzystać z trafień krytycznych]."
     },
     {
      "id": "p138-l13-3-2",
      "name": "Wykorzystanie zmian",
      "text": "Wykorzystanie zmian – użycie Jasnowidzenia umożliwia Prorokowi wyprowadzić 1 darmowy atak podstawowy lub użyć darmowego „Pocisku Błyskawic” ze standardowym kosztem energii. Efekt może się aktywować raz na turę."
     },
     {
      "id": "p138-l13-3-3",
      "name": "Wstrząsające Uniżenie",
      "text": "Wstrząsające Uniżenie – kiedy użyjesz zdolności „Wstrząs” [talent poziomu 5-tego], zyskujesz dodatkowe 0,5 tury w swojej kolejnej turze."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p138-l19-4-0",
      "name": "Ten, który zmienia teraźniejszość",
      "text": "Ten, który zmienia teraźniejszość – ilekroć używasz Punktu Przeznaczenia, by przerzucić szansę na sukces jednej z akcji, rzut odbywa się 2 razy i wybierany jest korzystniejszy wynik."
     },
     {
      "id": "p138-l19-4-1",
      "name": "Ten, który odmienia kolej rzeczy",
      "text": "Ten, który odmienia kolej rzeczy – możesz użyć swojego Punktu Przeznaczenia, by móc przerzucić rzut sojuszniczego celu [nie musi być chętny]. Jest to darmowa reakcja, którą możesz użyć raz na turę. Dodatkowo, zyskujesz 1 dodatkowy Punkt Przeznaczenia."
     },
     {
      "id": "p138-l19-4-2",
      "name": "Ten, który łamie przeznaczenie",
      "text": "Ten, który łamie przeznaczenie – raz na dzień, możesz zużyć 2 Punkty Przeznaczenia, by użyć akcji „Trybu Heroicznego” bez niszczenia swojego Punktu Przeznaczenia."
     },
     {
      "id": "p138-l19-4-3",
      "name": "Ten, który widzi przyszłości",
      "text": "Ten, który widzi przyszłości – na początku sesji wykonujesz 1 dodatkowy rzut na „Jasnowidzenie”."
     }
    ]
   }
  ]
 },
 "Szaman|Elementalista Kręgu Ziemi": {
  "name": "Elementalista Kręgu Ziemi",
  "page": 139,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p139-l1-0-0",
      "name": "Stróż Równowagi Zadanie (!): Złóż 4 rytualne pokłony wszystkim żywiołowym władcom w 4 różnych miejscach bliskich żywiołom.",
      "text": "Stróż Równowagi Zadanie (!): Złóż 4 rytualne pokłony wszystkim żywiołowym władcom w 4 różnych miejscach bliskich żywiołom."
     },
     {
      "id": "p139-l1-0-1",
      "name": "Nagroda (?): „Moc Duchów” pozwala Ci korzystać z każdej zdolności aktywnej z ksiąg Szamana.",
      "text": "Nagroda (?): „Moc Duchów” pozwala Ci korzystać z każdej zdolności aktywnej z ksiąg Szamana."
     },
     {
      "id": "p139-l1-0-2",
      "name": "Harmonia Czterech Żywiołów",
      "text": "Harmonia Czterech Żywiołów – możesz powtarzać akcję typu „Zdolność” w turze, o ile te zdolności będą z innych ksiąg."
     },
     {
      "id": "p139-l1-0-3",
      "name": "+4 SPT, +2 INT",
      "text": "+4 SPT, +2 INT"
     }
    ]
   },
   {
    "id": "l5-1",
    "level": 5,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p139-l5-1-0",
      "name": "Fuzja Wstrząsów",
      "text": "Fuzja Wstrząsów – otrzymujesz wszystkie talenty poziomu 5-ego. Dzielą one czas odnowienia. Używając wstrząsu, możesz wybrać efekty 2 z nich i połączyć je w jedno. (obrażenia się nie sumują, lecz wybierany jest wyższy przelicznik)."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p139-l9-2-0",
      "name": "Widzący",
      "text": "Widzący – otrzymujesz 1 Punkt Przeznaczenia. Użycie Punktu Przeznaczenia zapewnia 1d4+2/+2 Osłony i odnawia 1 Energii."
     },
     {
      "id": "p139-l9-2-1",
      "name": "Sługa Sił Natury",
      "text": "Sługa Sił Natury – po użyciu zdolności z każdej Księgi żywiołów (Powietrze, Woda, Ogień, Ziemia, o czasie rzucania co najmniej 0,5 tury), wrogowie w zasięgu 7j. od szamana otrzymują 1d4+1 obrażeń prawdziwych natychmiastowych, a sojusznicy zostają uzdrowieni o tę wartość."
     },
     {
      "id": "p139-l9-2-2",
      "name": "Echo Świata",
      "text": "Echo Świata – po użyciu zdolności z każdej Księgi żywiołów dwukrotnie (o czasie rzucania co najmniej 0,5 tury), przywołujesz Żywiołaka podstawowych żywiołów (według „Przywołania Żywiołaka”). Możesz posiadać jednocześnie maksymalnie 1 Żywiołaka danego typu."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p139-l13-3-0",
      "name": "Wchłonięcie Elementu",
      "text": "Wchłonięcie Elementu – gdy szaman otrzyma obrażenia typu Ogień, Błyskawica, fizyczne lub Natura, może wchłonąć 1d4 obrażeń i wzmocnić o tę samą wartość kolejną zdolność zadającą obrażenia tego typu. Jest to darmowa, pewna reakcja o koszcie 3 Energii."
     },
     {
      "id": "p139-l13-3-1",
      "name": "Opanowane Żywiołaki",
      "text": "Opanowane Żywiołaki – twoje Żywiołaki stają się odporne na Strach, Spętanie, Ogłuszenie i Spowolnienie. Otrzymują również +1 Odporności na Magię."
     },
     {
      "id": "p139-l13-3-2",
      "name": "Żywiołowy Zryw",
      "text": "Żywiołowy Zryw – przyjazne żywiołaki otrzymują 1 dodatkową turę w turze. [Typ: inne, Koszt: 4 Energii, Czas rzucania: 0,5 tury]"
     },
     {
      "id": "p139-l13-3-3",
      "name": "Porządkowanie",
      "text": "Porządkowanie – zwiększa szansę na akcje ofensywne o 5 oraz ich obrażenia o 1, jeśli celem jest istota pustki, demon, lub ich czciciel."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p139-l19-4-0",
      "name": "Natchnienie Żywiołu",
      "text": "Natchnienie Żywiołu – ilekroć użyjesz zdolności z Księgi żywiołów [o czasie rzucania co najmniej 0,5 tury] po raz pierwszy w walce, kolejny atak zostaje wzmocniony. Różne wzmocnienia kumulują się.  Powietrze – staje się trudniejszy do zniweczenia reakcją o 15 i może zostać wyprowadzony z odległości 2,5 j.  Ogień – zada dodatkowe 1d4 obrażeń. Jeśli rzucisz maksymalną wartość na dowolnej kości obrażeń, możesz dorzucić dodatkową, taką samą kość [raz na daną kość].  Woda – uzdrowi Cię za 1/4 zadanych obrażeń.  Ziemia – atak zada połowę obrażeń wrogom w rozbłysku wokół celu."
     },
     {
      "id": "p139-l19-4-1",
      "name": "Piąty Żywioł",
      "text": "Piąty Żywioł – otrzymujesz dostęp do Księgi Tkania Mgieł Mnicha i zdolność „Statuetka Jadeitowego Smoka” z tejże księgi. Statuetka liczy się jako totem."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p139-l23-5-0",
      "name": "Duchy Ziemi",
      "text": "Duchy Ziemi – wzywasz wszystkie 4 żywiołaki podstawowych żywiołów. Można użyć raz na godzinę. [Typ: przywołanie, Czas rzucania: 1 tura, Koszt: 10 Energii, Szansa: UM-10]"
     }
    ]
   }
  ]
 },
 "Szaman|Mroczny Szaman": {
  "name": "Mroczny Szaman",
  "page": 140,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p140-l1-0-0",
      "name": "Szaman Rozkładu",
      "text": "Szaman Rozkładu – daje Szamanowi możliwość wykupywania zdolności zawartych w Zakazanej Księdze Nekromancji. Zyskujesz zdolność „Kolekcjoner Dusz”, jak również możesz za darmo wykupić 1 inną zdolność pierwszego Kręgu z tej księgi. Zdolności aktywne z tej księgi mogą być wybierane z puli PU „Mocy Duchów”."
     },
     {
      "id": "p140-l1-0-1",
      "name": "Mistrz Ewolucji",
      "text": "Mistrz Ewolucji – na początku sesji otrzymujesz 1 Punkt Ewolucji [PE]. Za każdy nie wykorzystany w czasie sesji Punkt Przeznaczenia, Szaman otrzymuje na koniec sesji 1 dodatkowy PE. Limit PE to 25 punktów. Możesz zużyć zdobyte punkty PE, by wykupić „Ewolucję” z tabelki (dla siebie lub dla innego wybranego celu w zasięgu 10 jednostek). Możesz też zużyć 6 PE by wylosować Ewolucję z tej samej tabelki dla wskazanego celu. Używanie punktów ewolucji to akcja bez kosztu energii, pewna, a czasie rzucania 1 tury. Musisz widzieć cel rzucania. Efekt Ewolucji może zostać oczyszczony przez efekty większego oczyszczenia."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p140-l3-1-0",
      "name": "Szaleńcze Starania",
      "text": "Szaleńcze Starania – możesz przerzucić jeden z wykonanych przez siebie rzutów w zamian za koszt zyskania 6 punktów Szaleństwa (nie częściej niż 2 razy na sesję)."
     },
     {
      "id": "p140-l3-1-1",
      "name": "+2 SPT, +2 STA, -2 CHA",
      "text": "+2 SPT, +2 STA, -2 CHA"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p140-l7-2-0",
      "name": "Terapia Wstrząsowa",
      "text": "Terapia Wstrząsowa – możesz wybrać 1 dodatkowy talent poziomu 5. Jeśli cel twojego Wstrząsu umarł w ciągu 3 tur od otrzymania od niego obrażeń, zyskujesz na koniec sesji dodatkowo 1 PE (efekt nie kumuluje się)."
     },
     {
      "id": "p140-l7-2-1",
      "name": "Ewolucyjny Odrzut",
      "text": "Ewolucyjny Odrzut – jeśli w ciągu tury zużyłeś 5 punktów Energii, przywołujesz na jej koniec w zasięgu 3 j. Aberrację. Istota ta utrzymywać się będzie 3 tury. Maksymalne Życie Aberracji wzrasta o +2 za każdą Mutację, jakąś jesteś objęty."
     },
     {
      "id": "p140-l7-2-2",
      "name": "Groteskowa Persona",
      "text": "Groteskowa Persona – jeśli Charyzma postaci jest mniejsza niż 10, postać zyskuje +1 Punkt Przygotowania i +1 PE na koniec każdej sesji. Kiedy obejmujesz cel „Licznymi Mackami”, możesz zapewnić mu +2 STA i do innej (wybranej) Cechy."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p140-l13-3-0",
      "name": "Dziwna Poczytalność",
      "text": "Dziwna Poczytalność – kiedy poziom Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu, ale nie możesz używać akcji generujących Szaleństwo."
     },
     {
      "id": "p140-l13-3-1",
      "name": "Degenerujący Cień",
      "text": "Degenerujący Cień –jeśli posiadasz 100 punktów Szaleństwa, zyskujesz możliwość wzmocnienia swoich zdolności typu pocisk i natychmiastowe mocą Mroku – za koszt 3 Energii i 2 Kondycji zwiększasz obrażenia tej zdolności o 2d4 (1d4 w przypadku zdolności obszarowych i grad) [decyzja przed wykonaniem rzutu na obrażenia]."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p140-l19-4-0",
      "name": "Koszmarny Szlam",
      "text": "Koszmarny Szlam – tworzysz potworną aberrację, która będzie utrzymywała się przez okres 10 minut. Przywołanie tego Koszmarnego Szlamu jest akcją pewną, o koszcie 5 Energii i 2 PE, która zajmuje 0,5 tury."
     },
     {
      "id": "p140-l19-4-1",
      "name": "Nova Pustki i Zepsucia",
      "text": "Nova Pustki i Zepsucia –wywołujesz wybuch negatywnych energii, który obejmuje wszystkie cele na obszarze (9, 18 lub 27) w zasięgu do 10+1/5 INT j. Nova zadaje natychmiastowo obrażenia o wartości 1/15 INT(1d4+1) obrażeń prawdziwych [Cień], jak również nakłada klątwę, która zadaje na początku każdej tury celu dodatkowe 1d4+1 obrażeń prawdziwych [Śmierć] – klątwa utrzymuje się do 10 tur. Istoty, które otrzymały od zdolności co najmniej 30 punktów obrażeń, zostają objęte losową Mutacją [jeśli istota jest śmiertelna – ostateczną decyzję co do statusu podejmuje Mistrz Gry]. W chwili przemiany istota musi zdać test na Odwagę – jeśli nie zda, zostaje Ogłuszona na 1d4 tur, jak również spowolnienie (2,10) [Czas rzucania: 1 tura; Koszt: 10 Energii; Szansa: UM]."
     }
    ]
   }
  ]
 },
 "Szaman|Wiedźma": {
  "name": "Wiedźma",
  "page": 141,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p141-l1-0-0",
      "name": "Kocioł Wiedźmy",
      "text": "Kocioł Wiedźmy – Szaman zyskuje potężny przedmiot – Zaklęty Kocioł, który zapewnia mu bonusy. Szczegóły dotyczące jego działania znajdują się w suplemencie."
     },
     {
      "id": "p141-l1-0-1",
      "name": "Szaty Obrządków",
      "text": "Szaty Obrządków – za każdy element pancerza typu skóra na wyposażeniu otrzymujesz +1 AGY, +1 STA. Za każdy element pancerza typu tkanina na wyposażeniu otrzymujesz +2 INT, +1 SPT."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p141-l3-1-0",
      "name": "Leśne Przywołańce",
      "text": "Leśne Przywołańce – każda istota przyzwana przez Wiedźmę otrzymuje +1 Odporności na Magię, +5 szansy na sukces akcji ofensywnych i zadaje +1 obrażeń."
     },
     {
      "id": "p141-l3-1-1",
      "name": "+2 STA, +2 SPT",
      "text": "+2 STA, +2 SPT"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p141-l8-2-0",
      "name": "Soki Wrogów",
      "text": "Soki Wrogów – możesz uwarzyć dawkę eliksiru z pozostałości pokonanego wroga. Za 1 Punkt Przygotowania i 15 minut wytwarzasz miksturę, która daje na 1 dobę bonus równy 1/10 najwyższej Cechy przeciwnika. Wypicie innego eliksiru z tej zdolności usuwa efekty poprzedniego. Z jednego wroga może powstać więcej niż 1 Eliksir. Eliksir jest stabilny przez 3 dni, potem ulega zniszczeniu."
     },
     {
      "id": "p141-l8-2-1",
      "name": "Soki Przyjaciela",
      "text": "Soki Przyjaciela - możesz uwarzyć dawkę eliksiru z krwi sojusznika, którą możesz wypić jedynie ty. Za 1 Punkt Przygotowania i 15 minut wytwarzasz miksturę, która na 1 dobę zmniejsza Maksymalne Życie sojusznika o 1d4, ale w zamian otrzymujesz 1 z jego zdolności rasowych. Można użyć raz na dobę. Eliksir jest stabilny przez 1 dobę."
     },
     {
      "id": "p141-l8-2-2",
      "name": "Kocioł Kolizyjny",
      "text": "Kocioł Kolizyjny – posyłasz Zaklęty Kocioł w linii (zasięg do 5 j.). Kocioł uderza w pierwszy cel, zadaje mu 3d4+6 obrażeń fizycznych i wywołuje test na Ogłuszenie (10). Kocioł otrzymuje przy zderzeniu 1d4+1 obrażeń prawdziwych. Jest to akcja pewna typu („Inne”), o czasie rzucania: 0,5 tury. Można jej użyć raz na 4 tury."
     },
     {
      "id": "p141-l8-2-3",
      "name": "Tele-kotłacja",
      "text": "Tele-kotłacja – wskakujesz do kotła (oddalonego o max. 3 jednostki od Ciebie) i teleportujesz się z nim na widoczne pole w zasięgu 15 j. Po efekcie znajdujesz się na polu przyległym do Kotła, jak również odzyskujesz 1d4+1 Życia i Energii. Jest to akcja darmowa, do użycia raz na godzinę."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p141-l14-3-0",
      "name": "Dziki Kocioł",
      "text": "Dziki Kocioł – jako akcję darmową możesz przelać wiele mocy w swój Kocioł. Kocioł wystrzeli w 3 wybranych wrogów w zasięgu do 10 j. od siebie pociski zadające 1d4+1 obrażeń przebijających [Natura], jak również przyzwie na polach w promieniu do 3 j. 2 Żałosne Impy. Efektu można użyć 3 razy dziennie, maksymalnie 1 raz na turę."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p141-l19-4-0",
      "name": "Rytuał Plag",
      "text": "Rytuał Plag – możesz przeprowadzić 4 godzinny rytuał o koszcie 6 Punktów Przygotowania. Przed jego rozpoczęciem, wybierz jeden z jego możliwych efektów:  Klątwa Choroby – istota zapada na ciężką chorobę. Każdej Północy jej maksymalne Życie spada o 3, a kiedy sięgnie 0 istota umiera. Dodatkowo, począwszy od momentu w którym istota straciła w ten sposób co najmniej 15 Maksymalnych Punktów Życia, szansę na sukces jej wszystkich akcji spadają o 20. Klątwę można oczyścić tylko przy użyciu Serca Magii jako źródła mocy, które pochłonie rytuał oczyszczający (lub innego Reliktu lub miejsca wielkiej Mocy). By rzucić zaklęcie, musiałeś widzieć istotę w ciągu ostatniej doby.  Spaczenie Ziemi – ziemie w promieniu do 5 kilometrów od miejsca rzucania Rytuału stają się jałowe. Roślinność staje się trująca, a zwierzęta wrogie wszelkiemu innemu życiu. Efekt narasta stopniowo, a pełną siłę osiąga po miesiącu. Po tym czasie Rytuał można powtórzyć, by zwiększyć promień Klątwy o kolejne 5 km. Ziemia pozostaje przeklęta na wieki, chyba że wszelkie życie na jej obszarze zostanie wytępione.  Rytuał Życia – rytualnie składasz w ofierze Humanoida. Ty lub inna istota przez Ciebie wybrana (obecna w miejscu rytuału) staje się biologicznie młodsza o 10 lat (o ile zabijany Humanoida nie był w wieku podeszłym)."
     }
    ]
   }
  ]
 },
 "Szaman|Stróż Duchów Dziczy": {
  "name": "Stróż Duchów Dziczy",
  "page": 142,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p142-l1-0-0",
      "name": "Zwierzęce Duchy",
      "text": "Zwierzęce Duchy – postać zyskuje dostęp do Księgi Dzikości Druida, jak również 2 PU do wykorzystania na zdolności Zwierzęcych Form. Zwierzęce Formy zamieniają postać nie w zwierzęta z krwi i kości, a w duchy tychże, co zapewnia im bonus w postaci Ochrony (5). Będąc w formach Niedźwiedzia i Kota zyskujesz możliwość używania akcji typu „uderzenie”, „wzmocnienie ataku” i „wzmocnienie” z Ksiąg Żywiołów Szamana."
     },
     {
      "id": "p142-l1-0-1",
      "name": "Błogosławieństwo Wilka",
      "text": "Błogosławieństwo Wilka – postać otrzymuje zdolność „Duch Wilka”. Transformacja ze zdolności „Duch Wilka” zaczyna liczyć się jako jedna ze Zwierzęcych Form."
     },
     {
      "id": "p142-l1-0-2",
      "name": "+2 WS, +4 AGY, -2 CHA",
      "text": "+2 WS, +4 AGY, -2 CHA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p142-l4-1-0",
      "name": "Duchy Dzikich Ostępów",
      "text": "Duchy Dzikich Ostępów – Zwierzęce Formy w które wchodzi Szaman zyskują specjalne dla siebie bonusy (tabela). Po osiągnięciu poziomu 10-tego, postać może zyskać przy wejściu w jedną ze Zwierzęcych Form jeden z bonusów (zależnie od wybranych talentów poziomu 10-tego) – koszt pozyskania bonusu to 1 Punkt Przygotowania."
     },
     {
      "id": "p142-l4-1-1",
      "name": "+1 Punkt Przygotowania",
      "text": "+1 Punkt Przygotowania"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p142-l7-2-0",
      "name": "Totemiczna Wola",
      "text": "Totemiczna Wola – postać może używać zdolności przywołania totemów będąc w jednej ze swoich Zwierzęcych Form. Kiedy postać wchodzi w jedną ze swoich zwierzęcych form, skraca czas rzucania kolejnej zdolności przywołującej totem (w tej lub kolejnej turze) o 0,5 tury."
     },
     {
      "id": "p142-l7-2-1",
      "name": "Pieśń Duchów",
      "text": "Pieśń Duchów – postać zyskuje zdolność „Pieśń Żywiołów” z Księgi Harmonii Żywiołów. Postać zyskuje dodatkowo +1 Punkt Przygotowania."
     },
     {
      "id": "p142-l7-2-2",
      "name": "Esencja przyjaznych duchów",
      "text": "Esencja przyjaznych duchów – kiedy postać używała zdolności leczącej, która uzdrowiła przynajmniej 1 sojusznika (innego niż sam Szaman), może dopłacić 2 punkty Energii, by uzdrowić sojusznika dodatkowo o 1d4+1/20 SPT i zapewnić mu Ochronę (10/+5) na okres 3 tur. Jeśli zdolność uzdrowiła więcej niż 1 cel, koszt użycia efektu rośnie o +1 Energii za każdy dodatkowy cel. Efektu można użyć nie częściej niż raz na 3 tury."
     },
     {
      "id": "p142-l7-2-3",
      "name": "Duchowe Orzeźwienie",
      "text": "Duchowe Orzeźwienie – postać zyskuje zdolność „Orzeźwienie” Druida. Użycie zdolności na zapewnia celowi dodatkowo Zdolności tej można użyć będąc w jednej ze Zwierzęcych Form. Postać zyskuje dodatkowo +4 SPT."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p142-l13-3-0",
      "name": "Ryty Dzikich Duchów",
      "text": "Ryty Dzikich Duchów – postać zyskuje pulę Punktów Przygotowania o wartości 1+1/20 SPT. Punkty z tej puli mogą być wykorzystywane jedynie dla pozyskiwania bonusów żywiołów przy wchodzeniu w Zwierzęce Formy."
     },
     {
      "id": "p142-l13-3-1",
      "name": "Szybkie przemiany",
      "text": "Szybkie przemiany – postać może dopłacić 2 punkty Kondycji i 4 Energii, by kolejna akcja typu transformacja stała się akcją darmową. Efekt może nastąpić nie częściej niż raz na 3 tury."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p142-l17-4-0",
      "name": "Potęga Dzikich Duchów",
      "text": "Potęga Dzikich Duchów –postać zyskuje talent „Druid Pazura” z drzewka talentów Druida. Postać zyskuje 3 PU do wydania na zdolności zawarte w Księdze Dzikości Druida."
     },
     {
      "id": "p142-l17-4-1",
      "name": "+2 AGY, +2 STA",
      "text": "+2 AGY, +2 STA"
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p142-l22-5-0",
      "name": "Harmoniczne Duchy",
      "text": "Harmoniczne Duchy – jeśli postać posiada więcej niż jeden talent 10-tego poziomu Szamana, zyskuje ona możliwość połączenia tych mocy. Kiedy postać wchodzi w jedną ze swoich Zwierzęcych Form, może wybrać by zapłacić sumarycznie 2 Punkty Przygotowania (zamiast 1 Punktu), by wybrać bonusy zapewniane przez 2 różne żywioły."
     },
     {
      "id": "p142-l22-5-1",
      "name": "Synergia Życia i Ducha",
      "text": "Synergia Życia i Ducha – użycie z sukcesem zdolności z Księgi Druida (o czasie rzucania równym lub większym 0,5 tury) zwiększa obrażenia/leczenie kolejnej zdolności z Ksiąg Szamana o +2 (+1 jeśli zdolność wpływa na więcej niż jeden cel; efekt kumuluje się do 4 razy)."
     }
    ]
   }
  ]
 },
 "Szaman|Mędrzec Głębin": {
  "name": "Mędrzec Głębin",
  "page": 143,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p143-l1-0-0",
      "name": "Moc Zmarzniętych Mórz",
      "text": "Moc Zmarzniętych Mórz – zyskujesz dostęp do Księgi Mrozu Maga [1-wszy i 2-gi Krąg]. Zdolności aktywne z tej księgi mogą być wybierane do puli „Mocy Duchów”. Dodatkowo, kiedy otrzymujesz dostęp do 3-ciego Kręgu Księgi Wody, zyskujesz też dostęp do 3-ciego Kręgu Księgi Lodu Maga."
     },
     {
      "id": "p143-l1-0-1",
      "name": "Śluby Ubóstwa",
      "text": "Śluby Ubóstwa – tracisz dostęp do pancerzy skórzanych i lekkich. Tracisz również dostęp do zdolności z księgi Ognia Szamana."
     },
     {
      "id": "p143-l1-0-2",
      "name": "Ukajające Wody",
      "text": "Ukajające Wody – kiedy masz otrzymać punkty Szaleństwa, otrzymujesz ich o 1 mniej [nie mniej niż 1]. Dodatkowo może uwalniać siebie lub innych od ciężaru spoczywającego na duszy. Za 25 punktów Doświadczenia (spowiadanego) może obniżyć jego Szaleństwo o 4+1d4."
     },
     {
      "id": "p143-l1-0-3",
      "name": "+4 INT, +4 SPT",
      "text": "+4 INT, +4 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p143-l4-1-0",
      "name": "Kapłani Morza",
      "text": "Kapłani Morza – otrzymujesz dostęp do zdolności 1-wszego Kręgu z ksiąg Światła i Dyscypliny Kapłana. Otrzymujesz za darmo zdolności „Słowo Mocy: Tarcza” i „Uzdrowienie”. Zdolności aktywne z tych ksiąg mogą być wybierane za PU z puli zapewnianej przez „Moc Duchów”."
     },
     {
      "id": "p143-l4-1-1",
      "name": "+1 Odporności na Magię",
      "text": "+1 Odporności na Magię"
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p143-l9-2-0",
      "name": "Zamarzające nurty",
      "text": "Zamarzające nurty – użycie zdolności z Księgi Wody Szamana zapewnia ładunek „Lodowych Sopli”."
     },
     {
      "id": "p143-l9-2-1",
      "name": "Trzaskające Zimno",
      "text": "Trzaskające Zimno – kiedy wróg otrzyma obrażenia przy pomocy zdolności z Księgi Wody lub Mrozu, zyskuje status „Przemoczony” do końca kolejnej tury Szamana. Kiedy cel z tym efektem otrzyma obrażenia od zdolności z Księgi Powietrza, zdolność ta zada 150% obrażeń, a status „Przemoczony” zostanie usunięty."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p143-l14-3-0",
      "name": "Kapelan",
      "text": "Kapelan – otrzymujesz 1 wybrany talent 5-tego poziomu z drzewka Kapłana. Dodatkowo otrzymujesz dostęp do zdolności 2-giego Kręgu z księgi Światła lub Dyscypliny Kapłana."
     },
     {
      "id": "p143-l14-3-1",
      "name": "Burzowe Wichry",
      "text": "Burzowe Wichry – kiedy wykonasz z sukcesem rzut celem użycia lub podtrzymania zdolności „Burza z Piorunami”, możesz dopłacić 3 punkty Energii, żeby przywrócić sobie 0,5 tury. Mędrzec i jego sojusznicy na obszarze działania tej zdolności otrzymują bonus +1/+1/+3 do zasięgu ruchów."
     }
    ]
   },
   {
    "id": "l19-4",
    "level": 19,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p143-l19-4-0",
      "name": "Rytuał Błogosławieństwa Wód",
      "text": "Rytuał Błogosławieństwa Wód – możesz przeprowadzić 4 godzinny rytuał o koszcie 6 Punktów Przygotowania. Przed jego rozpoczęciem, wybierz jeden z jego możliwych efektów:  Rytuał Dobrych Rejsów – zwiększa szybkość danego statku o 25% na kolejny miesiąc. Zmniejsza szansę na wystąpienie niebezpiecznego „losowego spotkania” na morzu dwukrotnie.  Uświęcenie wód – uświęca wodę w wybranych zbiornikach w promieniu do 20 jednostek [metrów]. Uświęcona woda powoduje uleczenie tego, kto ją wypije o 3d4 Życia [za 250 ml, 0,5 tury]. Nieumarli, którzy wejdą w kontakt z tą wodą, otrzymają 3d4 obrażeń prawdziwych. Woda pozostaje uświęcona przez tydzień.  Namaszczenie – błogosławisz 250 ml wody. Ten, kto ją wypije zostaje uzdrowiony ze wszystkich chorób, odzyska 100% swoich punktów Życia i zostanie oczyszczona ze wszystkich negatywnych efektów. Jeśli zostanie wlana do ust istoty, która zmarła do 3 dni temu [do 7, jeśli ciało było chłodzone lub objęte modlitwami], istota ta będzie mogła powrócić do ciała i zostać wskrzeszona."
     }
    ]
   }
  ]
 },
 "Szaman|Kultysta Młota Zmierzchu": {
  "name": "Kultysta Młota Zmierzchu",
  "page": 144,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p144-l1-0-0",
      "name": "Dominacja Żywiołów",
      "text": "Dominacja Żywiołów – Szaman traci dostęp do Księgi Harmonii Żywiołów, nie otrzymuje zdolności „Moc Duchów”. Kultysta zyskuje dostęp do Księgi Zmierzchu i otrzymuje zawartą w niej zdolność „Dziedzictwo Czarnego Imperium”."
     },
     {
      "id": "p144-l1-0-1",
      "name": "+3 SPT, +2 STA, -2 INT, +10 Szaleństwa",
      "text": "+3 SPT, +2 STA, -2 INT, +10 Szaleństwa"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p144-l4-1-0",
      "name": "Bastion Szaleństwa",
      "text": "Bastion Szaleństwa – Maksymalne Życie Kultysty rośnie o +2 za każde 15 posiadanych przez niego Punktów Szaleństwa. Jeśli punkty Szaleństwa osiągną wartość 80, postać zyskuje +1 Odporności na Magię."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p144-l9-2-0",
      "name": "Moc Niszczyciela",
      "text": "Moc Niszczyciela – obrażenia od zdolności w przedziale trafienia krytycznego stają się obrażeniami prawdziwymi. Jeśli postać zadaje obrażenia prawdziwe, ich wartość rośnie o +1/5 poziomu postaci. Zwiększa szansę na trafienie krytyczne o +2%."
     },
     {
      "id": "p144-l9-2-1",
      "name": "Tysiąclecia zniewolenia",
      "text": "Tysiąclecia zniewolenia – zwiększa obrażenia Żywiołaków przyzwanych przez Szamana o +1, a ich szansę na sukces akcji ofensywnych o +5. Efekty podwajają się na poziomie 16-tym. Przywołani przez Kultystę Furiaci zyskują +5 punktów Maksymalnego Życia. Zwiększa obrażenia Szamana i jego Żywiołaków przeciwko istotom tytanicznym i ich sługom o +2."
     },
     {
      "id": "p144-l9-2-2",
      "name": "Niejasne Wizje",
      "text": "Niejasne Wizje – w czasie Snu (co najmniej 4 godziny) Kultysta może pogrążyć się w wizjach. Musi wykonać test na Szaleństwo (średni) – jeśli nie zda, otrzymuje punkty Szaleństwa. Jeśli zaś zda, zyskuje 1 Punkt Szaleństwa, a wszystkie akcje i reakcje (poza darmowymi) w ciągu kolejnego dnia jakie wykona mają +1/10 SPT szansy na sukces."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p144-l14-3-0",
      "name": "Dziedzictwo Cho’Galla",
      "text": "Dziedzictwo Cho’Galla – zapewnia +5 WS. Po sukcesie ataku podstawowego (wykonano rzut na obrażenia), twoja następna zdolność w tej turze zyskuje bonus +2 do obrażeń / uzdrowienia / osłony (+1 jeśli grad lub obszarowe)."
     },
     {
      "id": "p144-l14-3-1",
      "name": "Dziedzictwo Benedictusa",
      "text": "Dziedzictwo Benedictusa – postać zyskuje +3 CHA za każdy posiadany poziom „Ukrycia”, jak również +1 do Energii za każdy posiadany poziom „Blefowania”. Jeśli postać ma przynajmniej 40 CHA, zyskuje +1 Odporności na Magię."
     },
     {
      "id": "p144-l14-3-2",
      "name": "Moc Elementium",
      "text": "Moc Elementium – Szaman ma możliwość nasycenia pancerza lub broni do walki wręcz mocą żywiołów. Proces zajmuje 30 minut i wymaga 1 Punktu Przygotowania. Daje elementowi pancerza +0,25 Pancerza, a w przypadku broni zwiększa jej obrażenia o +1, ale zmniejsza szansę na trafienie o -5. Kultysta może mieć wzmocnionych na raz do 1/10 SPT przedmiotów. Zdjęcie wzmocnienia trwa 10 minut i nie wymaga obecności przedmiotu."
     }
    ]
   },
   {
    "id": "l22-4",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p144-l22-4-0",
      "name": "Dary C’Thuna",
      "text": "Dary C’Thuna – postać zyskuje 1 wybraną Mutację. Jeśli przy rzucie na sukces zdolności wyrzucisz 11, 22, 33, 44, 55 ,66, 77, 88 lub 99, rzucasz na efekt z tabeli. Postać zyskuje dostęp do 1. i 2. Kręgu Księgi Cienia Kapłana i 8 PU do wykupienia na zdolności z tej Księgi."
     },
     {
      "id": "p144-l22-4-1",
      "name": "Żywiołowe Wywyższenie",
      "text": "Żywiołowe Wywyższenie – postać przełamuje ograniczenia śmiertelności i staje się Żywiołakiem. Zyskuje +10 Maksymalnego Życia i Energii. Wybierz jeden z Żywiołów, a otrzymasz dodatkowe bonusy:  Powietrze – zwiększa szansę na trafienie krytyczne o +2% i zapewnia dodatkową reakcję na turę.  Ogień – zwiększa obrażenia od zdolności o +1. Jeśli zdolność pozwala Ci dorzucić dodatkową kostkę obrażeń przy wyrzuceniu wartości X, efekt aktywuje się już przy X-1.  Ziemia – postać zyskuje dodatkowo +20 do Maksymalnego Życia.  Woda – na początku każdej tury regenerujesz dodatkowo 1 punkt Energii. Wybranie danego Żywiołu wymaga dostępu do zdolności jego 3-ciego Kręgu."
     }
    ]
   }
  ]
 },
 "Szaman|Mówca Duchów": {
  "name": "Mówca Duchów",
  "page": 145,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p145-l1-0-0",
      "name": "Bliskość Duchów",
      "text": "Bliskość Duchów – pula Punktów Umiejętności zapewniana przez „Moc Duchów” jest zwiększona o 3 PU. Tracisz dostęp do pancerzy lekkich."
     },
     {
      "id": "p145-l1-0-1",
      "name": "Duchowy Wir",
      "text": "Duchowy Wir – Szaman posiada do 10 ładunków Wiru Duchów [WD]. Symbolizują jego wyjątkową bliskość z Duchami Żywiołów. O świcie każdego dnia Szaman regeneruje 2d4 WD. Możesz przeznaczać swoje WD na poniższe czynności:  Kiedy rzucisz z sukcesem zdolność leczącą, możesz zwiększyć wartość życia jakie przywróci o d4 [przed rzutem na wartość leczenia] – 2 WD  Kiedy rzucisz z sukcesem zdolność zadającą obrażenia, możesz zwiększyć wartość obrażeń jakie zada o d4 [przed rzutem na wartość obrażeń, kiedy wiesz, że zdolność sięgnęła celu] – 2 WD  Możesz wykonać dodatkowy darmowy atak lub strzał podstawowy [max. 1x na turę] – 4 WD  Regenerujesz 1 Punkt Przeznaczenia – 3 WD  Kiedy otrzymujesz obrażenia, możesz zmniejszyć ich wartość o 2d6+2 – 4 WD"
     },
     {
      "id": "p145-l1-0-2",
      "name": "+2 STA, +2 SPT",
      "text": "+2 STA, +2 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p145-l4-1-0",
      "name": "Pierwotny Szaman",
      "text": "Pierwotny Szaman – otrzymujesz dostęp do zdolności 1-wszego i 2-giego Kręgu z Księgi Odnowienia Druida. Możesz za darmo wybrać zdolności o wartości 2 PU z tych ksiąg. Możesz wybierać zdolności aktywne z tych ksiąg korzystając z puli PU „Mocy Duchów”."
     },
     {
      "id": "p145-l4-1-1",
      "name": "+2 AGY, +2 SPT",
      "text": "+2 AGY, +2 SPT"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p145-l8-2-0",
      "name": "Rytualista",
      "text": "Rytualista – zyskujesz zdolność pasywną „Zasoby Rytualne”. O świecie każdego dnia generujesz 1 Punkt Przygotowania w Puli Rytualnej."
     },
     {
      "id": "p145-l8-2-1",
      "name": "Wierzchowiec Duchów",
      "text": "Wierzchowiec Duchów – możesz przeprowadzić Rytuał o czasie trwania 6 godzin i wymagający 4 Punktów Przygotowania, by zwiększyć Pancerz Wierzchowca o +3, jego maksymalne Życie o 5. Podczas twojej tury, wierzchowiec może wykonać jako darmową akcję 1 atak podstawowy w cel znajdujący się w zwarciu, o szansie równej 55%, o obrażeniach 1d4+1. Dodatkowo, szansa na reakcje wierzchowca rośnie o 5. Tylko jeden wierzchowiec może być na raz wzmocniony."
     },
     {
      "id": "p145-l8-2-2",
      "name": "Totemista",
      "text": "Totemista – zwiększa punkty Życia twoich Totemów o 5, a ich Pancerz o 1. Przywołanie Totemu kosztuje o 1 punkt Energii mniej."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p145-l12-3-0",
      "name": "Szybsze Rytuały",
      "text": "Szybsze Rytuały – skraca czas rzucania zdolności wykorzystujących Punkty Przygotowania z Puli Rytualnej o połowę, jak również obniża koszt tych zdolności o 1 Punkt przygotowania."
     },
     {
      "id": "p145-l12-3-1",
      "name": "To ten totem",
      "text": "To ten totem – jeśli posiadasz przywołane przynajmniej dwa totemy, na koniec tury możesz zregenerować ładunek Wiru Duchów. Efekt może wystąpić maksymalnie 3 razy na dzień."
     },
     {
      "id": "p145-l12-3-2",
      "name": "+ 3 SPT",
      "text": "+ 3 SPT"
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p145-l18-4-0",
      "name": "Komunia z Żywiołami",
      "text": "Komunia z Żywiołami – zwiększa pulę Wiru Duchów do 15. O świcie każdego dnia regenerujesz dodatkowe 1d4 WD."
     },
     {
      "id": "p145-l18-4-1",
      "name": "Harmonia Drewna i Magii",
      "text": "Harmonia Drewna i Magii – możesz zużyć 1 Punkt Przygotowania, by wydłużyć czas działania twoich przywołanych totemów o 1 turę. Jest to pewna akcja darmowa [można użyć raz na godzinę]."
     },
     {
      "id": "p145-l18-4-2",
      "name": "Totemiczne obrzędy",
      "text": "Totemiczne obrzędy – jeśli kontrolujesz 3 totemy (lub więcej), możesz zużyć 1 Punkt Przygotowania, by aktywować efekt każdego z nich [maks. 1x/turę]."
     },
     {
      "id": "p145-l18-4-3",
      "name": "Duch Życia",
      "text": "Duch Życia – ilekroć uzdrawiasz sprzymierzoną istotę, możesz przywrócić sobie 1 Punkt Wiru Duchów. Efekt może wystąpić maksymalnie 3 razy na dzień."
     }
    ]
   }
  ]
 },
 "Szaman|Zaklinacz Bojowy": {
  "name": "Zaklinacz Bojowy",
  "page": 146,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p146-l1-0-0",
      "name": "Zaklinanie Bojowe",
      "text": "Zaklinanie Bojowe – na początku walki, możesz objąć elementy pancerza jednego sojusznika (nie siebie) jednym typem poznanego Zaklęcia z Księgi Zaklinania. Użycie Zaklęcia Kręgu II i III zawiera w sobie również ulepszenia wcześniejszych kręgów danego rodzaju. Zaklinanie Bojowe kosztuje 4 Energii i 1 Punkt Przygotowania, nie posiada standardowego kosztu, czasu nakładania ani wymagań, ale znika po minucie poza walką. Można użyć Zaklinania Bojowego na standardowo zaklętym ekwipunku bez utraty pierwotnych wzmocnień."
     },
     {
      "id": "p146-l1-0-1",
      "name": "Rozpoczynasz grę ze zdolnością „Zaklinanie” z Księgi Harmonii Żywiołów.",
      "text": "Rozpoczynasz grę ze zdolnością „Zaklinanie” z Księgi Harmonii Żywiołów."
     },
     {
      "id": "p146-l1-0-2",
      "name": "Mistyk",
      "text": "Mistyk – za każdy wykupiony poziom „Mistycyzmu” otrzymujesz 1 PU do wydania na zdolności z Księgi Zaklinania, +1 INT oraz +1 PU do puli PU w ramach „Mocy Duchów”."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p146-l4-1-0",
      "name": "Więź Żywiołów",
      "text": "Więź Żywiołów – „Tarcze” Szamana („Tarcza Wichrów”, „Tarcza Błyskawic”, „Tarcza Ziemi”, „Tarcza Orzeźwiających Wód) rzucone na siebie, obejmują również cel Zaklinania Bojowego."
     },
     {
      "id": "p146-l4-1-1",
      "name": "Runiczne Gniazda",
      "text": "Runiczne Gniazda – możesz zaklinać pancerz na tułów dwoma różnymi rodzajami Zaklęć, bez niszczenia pierwotnego efektu. Drugie Zaklęcie nie może być ulepszane zaklęciami z wyższych kręgów, nie liczy się również do limitu Zaklęć z Zaklinania Bojowego."
     },
     {
      "id": "p146-l4-1-2",
      "name": "Splot Ducha",
      "text": "Splot Ducha – na początku każdej swojej tury, możesz zmniejszyć swoje szanse na sukces akcji o -30, aby cel twojego Zaklinania Bojowego otrzymał bonus +10 do sukcesu akcji, +3% szansy na trafienie krytyczne, oraz 2d4/+1d4 Osłony do końca kolejnej tury Szamana."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p146-l9-2-0",
      "name": "Pieczęć Ognia",
      "text": "Pieczęć Ognia – po użyciu zdolności z Księgi Ognia, otrzymujesz ładunek Pieczęci. Możesz zużyć 5 Pieczęci jako akcja darmowa, by zadać wszystkim wrogom w rozbłysku wokół celu twojego Zaklinania Bojowego 1d4+2 obrażeń natychmiastowych przebijających."
     },
     {
      "id": "p146-l9-2-1",
      "name": "Pieczęć Wody",
      "text": "Pieczęć Wody – po użyciu zdolności z Księgi Wody, otrzymujesz ładunek Pieczęci. Możesz zużyć 5 Pieczęci jako akcja darmowa, by przywrócić celowi twojego Zaklinania Bojowego 2d4 Życia i 1d4 Energii."
     },
     {
      "id": "p146-l9-2-2",
      "name": "Pieczęć Wiatru",
      "text": "Pieczęć Wiatru - po użyciu zdolności z Księgi Wiatru, otrzymujesz ładunek Pieczęci. Możesz zużyć 5 Pieczęci jako akcja darmowa, by zwiększyć następne obrażenia celu Zaklinania Bojowego o 1d4+1, oraz dać mu +1/+1/+2 do Zasięgu Ruchów w następnej turze."
     },
     {
      "id": "p146-l9-2-3",
      "name": "Pieczęć Ziemi",
      "text": "Pieczęć Ziemi - po użyciu zdolności z Księgi Ziemi, otrzymujesz ładunek Pieczęci. Możesz zużyć 5 Pieczęci jako akcja darmowa, by zwiększyć Pancerz celu Zaklinania Bojowego o 1d4 oraz zapewnić mu dwa razy tyle Osłony. Oba efekty trwają do końca jego następnej tury."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p146-l12-3-0",
      "name": "Zaklęcie ofensywne",
      "text": "Zaklęcie ofensywne – możesz dopłacić 3 Energii, by Zaklinanie Bojowe nałożyło na cel efekt, który będzie zwiększał obrażenia celu o 1."
     },
     {
      "id": "p146-l12-3-1",
      "name": "Zaklęcie defensywne",
      "text": "Zaklęcie defensywne – możesz dopłacić 3 Energii, by Zaklinanie Bojowe zwiększyło Pancerz celu o 1."
     },
     {
      "id": "p146-l12-3-2",
      "name": "Zaklęcie leczące",
      "text": "Zaklęcie leczące – możesz dopłacić 3 Energii, by Zaklinanie Bojowe nałożyło na cel efekt, który będzie przywracał mu na koniec każdej tury 1d4-1 Życia."
     },
     {
      "id": "p146-l12-3-3",
      "name": "Zaklęcie rozszerzone",
      "text": "Zaklęcie rozszerzone - możesz dopłacić 3 Energii, by Zaklinanie Bojowe objęło również bronie celu ."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p146-l16-4-0",
      "name": "Transmogryfikacja",
      "text": "Transmogryfikacja – zyskujesz dostęp do potężnej magii, mogącej drastycznie zmieniać wygląd przedmiotów, za koszt pyłu lub kryształów magicznych, według tabeli."
     },
     {
      "id": "p146-l16-4-1",
      "name": "Przekuwanie",
      "text": "Przekuwanie – możesz zmieniać bonus przedmiotu do wybranej statystyki na wybraną dowolną statystykę (poza WS i BS), o wartości zmniejszonej o 1. Zmiana jednej statystyki wymaga 30 minut pracy i 1 j. Pyłu Magicznego."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p146-l21-5-0",
      "name": "Wchłonięcie Zaklęć",
      "text": "Wchłonięcie Zaklęć – jeśli Życie celu Zaklinania Bojowego miałoby spaść do 0, może rozproszyć Zaklinanie Bitewne, tracąc jego bonusy, jednak odzyskując 1d4+1 za każdy zaklęty przedmiot."
     },
     {
      "id": "p146-l21-5-1",
      "name": "Symulakrum",
      "text": "Symulakrum – cel twojego Zaklinania Bojowego może korzystać z dwóch wybranych, wykupionych przez Ciebie zdolności pasywnych."
     },
     {
      "id": "p146-l21-5-2",
      "name": "Ulepszone Zaklinanie Bojowe",
      "text": "Ulepszone Zaklinanie Bojowe – możesz wybrać dodatkowy cel Zaklinania Bojowego na początku walki, za dopłatą 3 Energii."
     }
    ]
   }
  ]
 },
 "Szaman|Bagienny Pustelnik": {
  "name": "Bagienny Pustelnik",
  "page": 147,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p147-l1-0-0",
      "name": "Magia mokradeł",
      "text": "Magia mokradeł – tracisz dostęp do zdolności z Księgi Ognia Szamana. Otrzymujesz dostęp do Księgi Moczarów. Otrzymujesz zdolność „Totemy Duchów Natury”."
     },
     {
      "id": "p147-l1-0-1",
      "name": "Żywiołak Moczarów",
      "text": "Żywiołak Moczarów – zyskujesz możliwość przywołania „Żywiołaka Moczarów”, by Ci służył. Możesz kontrolować na raz jedynie jednego takiego Żywiołaka. Kiedy kontrolujesz tego Żywiołaka, twoja maksymalna Energia zmniejsza się o 5. Przywołanie to akcja typu „Inne” o czasie rzucania 1 tury i szansie na sukces UM+5."
     },
     {
      "id": "p147-l1-0-2",
      "name": "Bagienne Życie",
      "text": "Bagienne Życie – zwiększa o +5 szansę na sukces „Atletyki”, „Akrobatyki”, „Sztuki Przetrwania”, „Pływania”, „Przeszukiwania” i „Żeglugi & Nawigacji”. Zmniejsza o -5 szanse na sukces wszystkich innych umiejętności podstawowych."
     },
     {
      "id": "p147-l1-0-3",
      "name": "+3 STA",
      "text": "+3 STA"
     }
    ]
   },
   {
    "id": "l6-1",
    "level": 6,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p147-l6-1-0",
      "name": "Łącznik",
      "text": "Łącznik – możesz rzucać twoje zdolności z punktu położenia Żywiołaka Moczarów. Takie użycie zdolności kosztuje dodatkowo 1d4 Życia Żywiołaka, taka zdolność liczy się jako wykonana przez Szamana, jak i Żywiołaka. Otrzymujesz +3 SPT."
     },
     {
      "id": "p147-l6-1-1",
      "name": "Symbioza",
      "text": "Symbioza – przy użyciu „Kruszyskalnego Oręża” i „Oręża Fal Oceanów” możesz objąć efektem również Żywiołaka Moczarów. Takie użycie zdolności kosztuje dodatkowo 1d4 Życia Żywiołaka. Otrzymujesz +3 STR."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p147-l9-2-0",
      "name": "Bagienny Posiłek",
      "text": "Bagienny Posiłek – Żywiołak Moczarów może rzucić raz na turę zdolność „Zły Urok” jako akcję darmową na istotę małą lub bardzo małą. Żywiołak może za 0,5 tury pochłonąć istotę zmienioną w Żabę znajdującą się obok niego, natychmiast ją uśmiercając i przywracając sobie 1d8+3 Życia."
     },
     {
      "id": "p147-l9-2-1",
      "name": "Bagienny Osiłek",
      "text": "Bagienny Osiłek – zwiększa Pancerz Żywiołaka Moczarów o +1. Żywiołak może od teraz powtarzać akcje jednego typu, jednak każde kolejne powtórzenie ma szansę mniejszą o -10. Zwiększa szansę na sukces ataku podst. o +10."
     },
     {
      "id": "p147-l9-2-2",
      "name": "Bagienny Wysiłek",
      "text": "Bagienny Wysiłek – Zasięg ruchów Żywiołaka Moczarów zwiększa się o +1/+1/+2, a bonus do obrażeń z Szarży zwiększa się o 1d4+2. Możesz wydać 2 Kondycji na początku swojej tury, by podwoić wartości tych bonusów."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p147-l13-3-0",
      "name": "Jestem wcieleniem Bagna!",
      "text": "Jestem wcieleniem Bagna! - zyskujesz dostęp do zdolności 3-ciego Kręgu Księgi Moczarów. Zyskujesz +2 PU, jak również +3 SPT."
     },
     {
      "id": "p147-l13-3-1",
      "name": "Ale bagienna ta istota!",
      "text": "Ale bagienna ta istota! – otrzymujesz 1 bonus poziomu 9 ścieżki, który nie został wybrany. Zwiększa Życie Żywiołaka Moczarów o +9, a jego Odporność na Magię o +2."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p147-l17-4-0",
      "name": "Totem z błotem",
      "text": "Totem z błotem – po zniszczeniu/zużyciu dowolnego totemu, wybucha on magicznym błotem. Wrogie istoty w zasięgu 3 j. od totemu otrzymują 1d4+2 obrażeń przebijających i zostają Spowolnione [2,1], a sojusznicy zostają uzdrowieni oraz otrzymują Osłonę, za tę samą wartość."
     },
     {
      "id": "p147-l17-4-1",
      "name": "To moje bagno!",
      "text": "To moje bagno! – sprawiasz, że obszar 7 j. wokół Ciebie staje się Trudnym Terenem, na którym sojusznicy posiadają +2 Pancerza. Efekt trwa 2 tury. Koszt tej zdolności zmniejsza się o 1 za każdą spowolnioną przez Ciebie istotę w ciągu ostatniej minuty. [typ: natychmiastowe, koszt: 12 Energii, szansa: UM-5, czas rzucania: darmowe]."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p147-l22-5-0",
      "name": "Nasycone trzęsawisko",
      "text": "Nasycone trzęsawisko – po użyciu zdolności aktywnej o czasie rzucania ponad 0,5 tury, Żywiołak Moczarów zostaje objęty efektami zależnymi od Księgi użytej zdolności:"
     },
     {
      "id": "p147-l22-5-1",
      "name": "Harmonia Żywiołów: wybierasz jeden z poniższych efektów.",
      "text": "Harmonia Żywiołów: wybierasz jeden z poniższych efektów."
     },
     {
      "id": "p147-l22-5-2",
      "name": "Wiatr: może wykonać 1 darmową akcję „Ruch”",
      "text": "Wiatr: może wykonać 1 darmową akcję „Ruch”"
     },
     {
      "id": "p147-l22-5-3",
      "name": "Woda: przywraca sobie 1d6+1 Życia",
      "text": "Woda: przywraca sobie 1d6+1 Życia"
     },
     {
      "id": "p147-l22-5-4",
      "name": "Ziemia: otrzymuje 2 Pancerza do początku kolejnej tury",
      "text": "Ziemia: otrzymuje 2 Pancerza do początku kolejnej tury"
     },
     {
      "id": "p147-l22-5-5",
      "name": "Moczary: kolejny atak podstawowy zada dodatkowe 1d4+1 obrażeń i nałoży Spowolnienie [1,1]",
      "text": "Moczary: kolejny atak podstawowy zada dodatkowe 1d4+1 obrażeń i nałoży Spowolnienie [1,1]"
     }
    ]
   }
  ]
 },
 "Szaman|Goblińska Szkoła Szamanizmu": {
  "name": "Goblińska Szkoła Szamanizmu",
  "page": 148,
  "className": "Szaman",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p148-l1-0-0",
      "name": "Lukratywny Kontrakt",
      "text": "Lukratywny Kontrakt – postać włada mocami żywiołów dzięki kontraktom jakie zawiera z potężnymi żywiołakami. Możesz wykonać „Rytuał Komunikacji” by połączyć się ze swoim mocodawcą w dowolnym miejscu, bez wykorzystania Punktów Przygotowania, o czasie rzucania jedynie 1 minuty."
     },
     {
      "id": "p148-l1-0-1",
      "name": "Żywiołowy Technik",
      "text": "Żywiołowy Technik – zyskujesz dostęp do I kręgu ksiąg Majstra, i do jednego wybranego II kręgu. Otrzymujesz zdolność „Złom” z księgi Inżynierii Ogólnej oraz 2 PU na zdolności z ksiąg Majstra."
     },
     {
      "id": "p148-l1-0-2",
      "name": "Wihajstry",
      "text": "Wihajstry – szaman nosi swoje totemy w formie miniaturowych urządzeń-breloków, które aktywuje mocą żywiołów. Totemy liczą się jako „Mechanizmy: Stacje” i odwrotnie [podczas tworzenia Totemicznego Golema, wykorzystuje się jedynie 25% Życia Stacji]. Totemy Szaman posiadają bazowo 3 Pancerza."
     },
     {
      "id": "p148-l1-0-3",
      "name": "Otrzymujesz umiejętność „Majsterkowanie (1 i 2)”.",
      "text": "Otrzymujesz umiejętność „Majsterkowanie (1 i 2)”."
     },
     {
      "id": "p148-l1-0-4",
      "name": "+2 INT, +2 CHA",
      "text": "+2 INT, +2 CHA"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p148-l3-1-0",
      "name": "Aneks do umowy",
      "text": "Aneks do umowy – otrzymujesz dostęp do I kręgu Księgi Paktów, zdolność „Duchowe Transakcje” i 2 PU do wydania na inne zdolności tejże Księgi."
     },
     {
      "id": "p148-l3-1-1",
      "name": "Żywiołaki wspomagane",
      "text": "Żywiołaki wspomagane – podczas przywoływania Żywiołaka, możesz wydać 2 Złomu, by zwiększyć jego Pancerz i zadawane obrażenia o 1."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p148-l7-2-0",
      "name": "Harmonijna Technika",
      "text": "Harmonijna Technika – wzmocnienia ataku z ksiąg szamana mogą obejmować „Cios Techniczny” oraz „Genialny Strzał”."
     },
     {
      "id": "p148-l7-2-1",
      "name": "„Czas to pieniądz!”",
      "text": "„Czas to pieniądz!” – zdolności „Pęd Wiatru” albo „Doczepy Rakietowe” można użyć w pierwszej turze walki jako akcji darmowej, bez kosztu Energii. Jeśli akcja była już darmowa, zapewnia +0,5 tury w obecnej turze."
     },
     {
      "id": "p148-l7-2-2",
      "name": "Mechanizm: Stacja Meteorologiczna",
      "text": "Mechanizm: Stacja Meteorologiczna – możesz przyzwać stację, która może lokalnie kontrolować pogodę (w obrębie ok. 500 metrów) – na końcu tury wybierz przejrzyste niebo, zachmurzenie, opady lub burzę. Jeśli w ciągu walki nie została zniszczona, Majster odzyskuje 1 Złom. Stacja ma 20 Życia i 4 Pancerza. [typ: przywołanie; koszt: 3 Energii, 1 Złomu; czas rzucania: 0,5 tury, szansa: „Majsterkowanie” + 15, zasięg: 3 j., szansa (aktywacja efektu): 67%, czas trwania: 4 tury]"
     }
    ]
   },
   {
    "id": "l10-3",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [otrzymujesz kolejne podczas zdobycia odpowiedniego „Mistrzostwa Żywiołów”]:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p148-l10-3-0",
      "name": "Totemy Faradaya [Mistrzostwo Żywiołu: Powietrze]",
      "text": "Totemy Faradaya [Mistrzostwo Żywiołu: Powietrze] – twoje totemy mogą odbijać zdolności „Pocisk Błyskawic”, „Błyskawica”, oraz pojedyncze instancje „Rozwidlonej Błyskawicy”, „Łańcucha Błyskawic” i „Burzy z Piorunami”, bez otrzymania obrażeń. Odbita zdolność liczy zasięg od miejsca położenia totemu. Szansa na odbicie wynosi 91%."
     },
     {
      "id": "p148-l10-3-1",
      "name": "Totem wydobycia ropy [Mistrzostwo Żywiołu: Ziemia]",
      "text": "Totem wydobycia ropy [Mistrzostwo Żywiołu: Ziemia] – aktywacja „Totemu Ziemnochwytnego”, poza nałożeniem spowolnienia, powoduje wylanie ropy w obszarze rozbłysku – każda istota która przez nią przejdzie otrzyma spowolnienie totemu. Ropa utrzymuje się na ziemi przez 2 tury, a następnie znika, choć może zostać odnowiona. Jeśli istoty spowolnione tym totemem otrzymają obrażenia od Ognia lub materiału wybuchowego, otrzymują dodatkowo 1d4 obrażeń prawdziwych, a spowolnienie zostaje oczyszczone."
     },
     {
      "id": "p148-l10-3-2",
      "name": "Totem hydrologiczny [Mistrzostwo Żywiołu: Woda]",
      "text": "Totem hydrologiczny [Mistrzostwo Żywiołu: Woda] – za każde 2 nadmiarowe stopnie sukcesu w rzucie na efekt „Totemu Życiodajnego”, możesz obrać kolejny cel uzdrowienia w zasięgu. Skuteczna aktywacja tego totemu zapewnia 1 ładunek „Przypływu” [na poczet zdolności pasywnej „Przypływ” z Księgi Wody]"
     },
     {
      "id": "p148-l10-3-3",
      "name": "Totem pieca hutniczego [Mistrzostwo Żywiołu: Ogień]",
      "text": "Totem pieca hutniczego [Mistrzostwo Żywiołu: Ogień] – „Totem Ognistego Języka” na koniec tury zadaje 1 obrażeń przebijających [Ogień] na obszarze rozbłysku. Jeśli jesteś w zasięgu 3 j. od totemu w trakcie jego aktywacji, możesz wydać 1 Złomu by spowodować ponowną próbę aktywacji."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p148-l16-4-0",
      "name": "Układ Scalonych Żywiołów",
      "text": "Układ Scalonych Żywiołów – możesz natychmiast wyzerować Czas Odnowienia zdolności „Pocisk Żywiołów”, kosztem 1 Złomu za każdą pozostałą turę odnowienia, oraz dodatkowo 1 Punkt Przygotowania. Dodatkowo, akcja ta zwiększa zasięg kolejnego „Pocisku Żywiołów” o 1 za każdy wydany punkt Złomu. Jest to pewna akcja darmowa."
     },
     {
      "id": "p148-l16-4-1",
      "name": "Doładowanie",
      "text": "Doładowanie – możesz obrać sojusznika za cel „Pocisku Błyskawic”, „Błyskawicy”, oraz pojedynczej instancji „Rozwidlonej Błyskawicy”. „Łańcucha Błyskawic” i „Burzy z Piorunami”, by zamiast zadania obrażeń, przywrócić mu zdrowie o wartości obrażeń. Takie użycie liczy się jak użycie zdolności „Defibrylacja” [na potrzeby synergii, oraz kar do ponownego leczenia]. Zwiększa liczbę celów jakie możesz objąć „Burzą z Piorunami” o 1."
     },
     {
      "id": "p148-l16-4-2",
      "name": "Skalne Fortyfikacje",
      "text": "Skalne Fortyfikacje – przeszkody terenowe wytworzone przez zdolności z Księgi Ziemi Szamana liczą się na potrzeby synergii, jako „Projekt: Rozkładana Barykada”, nie zapewniając jednak efektów samej barykady. Podczas użycia zdolności tworzących takie przeszkody, możesz dopłacić 1 Złomu, by przeszkody zapewniały efekt „Projektu: Rozkładana Barykada”."
     },
     {
      "id": "p148-l16-4-3",
      "name": "Fuzja i Dekonstrukcja Materii",
      "text": "Fuzja i Dekonstrukcja Materii – otrzymujesz zdolność „Naprawa” z księgi Magii Uniwersalnej Maga. Jeśli do użycia zdolności brakuje Ci Złomu, możesz dopłacić 1 Energii za każdą brakującą sztukę, formując mechanizmy z materiałów zbudowanych z okolicznych żywiołów. Możesz też wymienić zasób w drugą stronę - dopłacić 1 Złomu za każde 1 brakującej Energii na zdolność. Możesz wymienić w ten sposób sumarycznie 1/15 SPT zasobów [Złomu/Energii] dziennie."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p148-l21-5-0",
      "name": "Poszerzenie kompetencji",
      "text": "Poszerzenie kompetencji – otrzymujesz II Kręgi pozostałych ksiąg Majstra. Otrzymujesz 2 PU do wydania w ich obrębie."
     },
     {
      "id": "p148-l21-5-1",
      "name": "Specjalizacja",
      "text": "Specjalizacja – otrzymujesz dostęp do zdolności III Kręgu jednej z ksiąg Majstra [uzależnionej od wyboru danego Kręgu I przy „Zywiołowym Techniku”]. Otrzymujesz 1 zdolność z tej Księgi za darmo."
     }
    ]
   }
  ]
 },
 "Czarnoksiężnik|Czarnoksiężnik Czarnego Żniwa": {
  "name": "Czarnoksiężnik Czarnego Żniwa",
  "page": 150,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p150-l1-0-0",
      "name": "Chciwy Mag na ścieżce Upadku",
      "text": "Chciwy Mag na ścieżce Upadku – zapewnia dostęp do zdolności 1-wszego Kręgu z wszystkich Ksiąg Maga. Rozpoczynasz z 4 PU do wydania na zdolności z tych ksiąg."
     },
     {
      "id": "p150-l1-0-1",
      "name": "Kontrola Spaczenia",
      "text": "Kontrola Spaczenia – zmniejsza otrzymywane obrażenia własne o 1."
     },
     {
      "id": "p150-l1-0-2",
      "name": "+6 SPT, -2 INT",
      "text": "+6 SPT, -2 INT"
     }
    ]
   },
   {
    "id": "l5-1",
    "level": 5,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p150-l5-1-0",
      "name": "Magia Rytualna",
      "text": "Magia Rytualna – zyskujesz dostęp do specjalnych zaklęć Magii Rytualnej. Przygotowanie Rytuału wymaga 1 Punktu Przygotowania oraz 30 minut. Przygotowane rytuały mogą być użyte przez Czarnoksiężnika przez dobę [wyjątkiem jest „Rytuał Kręgu Magicznego”, który można aktywować w przeciągu tygodnia]."
     },
     {
      "id": "p150-l5-1-1",
      "name": "+1 Punkt Przygotowania, +2 STA",
      "text": "+1 Punkt Przygotowania, +2 STA"
     }
    ]
   },
   {
    "id": "l12-2",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p150-l12-2-0",
      "name": "Magia prawem odważnych",
      "text": "Magia prawem odważnych – zwiększa Odwagę o 10. Zyskujesz dostęp do zdolności 2-giego Kręgu wybranej z Ksiąg Maga: Ognia, Lodu lub Mocy Tajemnej i 2 PU do wykorzystania w jej zakresie."
     },
     {
      "id": "p150-l12-2-1",
      "name": "Lepsze Rytuały",
      "text": "Lepsze Rytuały – skraca czas przygotowania Rytuałów do 10 minut. Zapewnia +1/20 INT Punktów Przygotowania."
     },
     {
      "id": "p150-l12-2-2",
      "name": "Porządkowanie Chaosu",
      "text": "Porządkowanie Chaosu – użycie zdolności z jednej z ksiąg Maga zmniejsza następne obrażenia własne zadane przez zdolność z księgi Czarnoksiężnika o 1 [efekt może się kumulować i utrzymuje się do końca dnia]. Użycie zdolności z jednej z ksiąg Czarnoksiężnika zwiększa szansę na sukces o +5 i zmniejsza koszt Energii o 1 następnej zdolności z księgi Maga, jaka zostanie rzucona przez postać [efekt może się kumulować maksymalnie 4 razy i utrzymuje się do końca dnia]."
     }
    ]
   },
   {
    "id": "l16-3",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p150-l16-3-0",
      "name": "Bezpiecznie kroczący w mrok",
      "text": "Bezpiecznie kroczący w mrok – postać zyskuje 2 Odporności na Magię, jak również +10 do Koncentracji. Zwiększa obrażenia zadawane przez ataki, strzały i zdolności Czarnoksiężnika wobec Demonów i innych niż sam Czarnoksiężnik istot z dostępem do Księgi Demonologii o 1d4-1."
     },
     {
      "id": "p150-l16-3-1",
      "name": "Oszukiwanie Śmierci",
      "text": "Oszukiwanie Śmierci – Z „Rytuału Reanimacji” mogą korzystać osoby inne niż Czarnoksiężnik. Pierwszy „Rytuał Reanimacji” wykonany w ciągu dnia nie zabiera Punktu Przygotowania. Zwiększa wartość uzdrawiania tego rytuału o 1d6+3."
     },
     {
      "id": "p150-l16-3-2",
      "name": "Loża Mrocznych Magów",
      "text": "Loża Mrocznych Magów - jeśli w zasięgu do 10 j. są przynajmniej 2 sprzymierzone istoty ze Sztuką Magiczną (3), możecie poświęcić 1 h i 2 Punkty Przygotowania, by studiować razem sekrety magii i lepiej uzupełniać się, przy rzucaniu zaklęć. Efekt zapewnia członkom na stałe +1 INT (może kumulować się do +5), jak również zwiększa maksymalną Energię uczestników w następnym dniu o +3. Spotkanie Loży można wykonać maksymalnie raz dziennie. Zadanie (!): Poprowadź łącznie 5 Spotkań Loży. Nagroda (?): Jeśli jesteś przynajmniej 10 j. od innego członka loży, wasze UM rośnie o +10, a obrażenia waszych zdolności rosną o +1 [nie kumuluje się]."
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "Wybierz 3 z poniższych:",
    "choose": 3,
    "conditional": false,
    "perks": [
     {
      "id": "p150-l21-4-0",
      "name": "Kontrola mocy",
      "text": "Kontrola mocy – rzuty w zakresie 92-94 nie kończą się już pewną porażką. Znosi negatywne efekty za rzuty 95-98, ale nadal kończą się one pewną porażką."
     },
     {
      "id": "p150-l21-4-1",
      "name": "Dusza wzmacniająca ciało",
      "text": "Dusza wzmacniająca ciało – Żywotność (STA) rośnie o 1+1/10 Ducha (SPT)."
     },
     {
      "id": "p150-l21-4-2",
      "name": "Perfekcyjne Przygotowanie",
      "text": "Perfekcyjne Przygotowanie – podnosi Charyzmę (CHA) o +5. Zapewnia +1 Punkt Przygotowania."
     },
     {
      "id": "p150-l21-4-3",
      "name": "Plan awaryjny",
      "text": "Plan awaryjny – możesz zużyć 1 Punkt Przygotowania (jako akcję darmową), by przenieść się na wybraną niezajętą pozycję w odległości do 8 j. Akcja nie generuje ataków okazji."
     },
     {
      "id": "p150-l21-4-4",
      "name": "Wytrwałość",
      "text": "Wytrwałość – Wytrzymałość i Koncentracja postaci rosną o +10. Zapewnia +1 Odporności na Magię."
     }
    ]
   }
  ]
 },
 "Czarnoksiężnik|Łowca Demonów": {
  "name": "Łowca Demonów",
  "page": 151,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p151-l1-0-0",
      "name": "Ścieżka Illidari",
      "text": "Ścieżka Illidari – Łowca Demonów traci dostęp do zdolności z księgi Demonologii, ale zyskuje dostęp do Księgi Magii Chaosu. Rozpoczyna ze zdolnością „Wypalone Oczy” z tejże księgi. Otrzymuje dostęp do pancerzy skórzanych."
     },
     {
      "id": "p151-l1-0-1",
      "name": "Zwinny Myśliwy",
      "text": "Zwinny Myśliwy – zwiększa zasięg ruchów o +0/+1/+2. Przy wykonaniu akcji „Bieg”, postać otrzymuje do początku swojej następnej tury Ochronę (10)."
     },
     {
      "id": "p151-l1-0-2",
      "name": "+5 WS, +2 STA",
      "text": "+5 WS, +2 STA"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p151-l4-1-0",
      "name": "Zwierzyna",
      "text": "Zwierzyna – zwiększa szansę na sukces akcji ofensywnych wymierzonych przeciw Demonom o 5, oraz wszystkie zadawane im obrażenia o 1."
     },
     {
      "id": "p151-l4-1-1",
      "name": "+3 STA lub +3 SPT",
      "text": "+3 STA lub +3 SPT"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p151-l8-2-0",
      "name": "Goła Doskonałość",
      "text": "Goła Doskonałość – jeśli nie nosisz elementu ekwipunku na tułowiu, otrzymujesz +0.5 Pancerza oraz 2+1/5 Poziomu do wszystkich Cech."
     },
     {
      "id": "p151-l8-2-1",
      "name": "Łowca Czarnoksiężników",
      "text": "Łowca Czarnoksiężników – zwiększa Odporność na Magię o 2. Twoje ataki podstawowe niszczą 1 punkt Energii trafionego celu."
     },
     {
      "id": "p151-l8-2-2",
      "name": "Kopyta",
      "text": "Kopyta – twoje stopy zmieniają się w demoniczne kopyta. Zwiększa zasięg ruchów o +0/+1/+/1. Możesz wzmocnić akcję „Szarża” kosztem 1 dodatkowego punktu Kondycji, by zadała ona obrażenia zwiększone o +1d4 [fizyczne]."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p151-l12-3-0",
      "name": "Wyrzeczenia",
      "text": "Wyrzeczenia – możesz wybrać 1 dodatkowy talent poziomu 5."
     },
     {
      "id": "p151-l12-3-1",
      "name": "Rogi",
      "text": "Rogi – na twojej głowie rośnie para rogów. Twoja szansa na „Zastraszanie & Przesłuchiwanie” rośnie o +10, a pierwszy przerzut tej umiejętności podczas dnia nie wymaga użycia Punktu Przeznaczenia."
     },
     {
      "id": "p151-l12-3-2",
      "name": "+3 STA lub +3 SPT",
      "text": "+3 STA lub +3 SPT"
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p151-l17-4-0",
      "name": "Cienisty całun",
      "text": "Cienisty całun – otrzymujesz szansę na „Blok” równą 5 + 1/10 STA + 1/10 AGY. Zniweczenie obrażeń za pomocą „bloku” przywraca 1d4 punktów Życia [jeśli postać nie jest ranna, może zyskać ona zamiast tego osłonę o tej samej wartości lub +1 do obrażeń następnego ataku podstawowego – oba efekty utrzymują się maksymalnie 2 tury]."
     },
     {
      "id": "p151-l17-4-1",
      "name": "Władza nad swoim przeznaczeniem",
      "text": "Władza nad swoim przeznaczeniem – kiedy postać chce użyć akcji trybu Heroicznego, wykonuje rzut d100 (tego rzutu nie można przerzucić). Przy wartościach nieparzystych, Punkt Przeznaczenia nie jest niszczony (nie możesz ponownie go jednak wykorzystać do końca sesji). Jeśli wszystkie twoje Punkty Przeznaczenia są zniszczone, na początku kolejnej sesji regenerujesz 1 z nich."
     },
     {
      "id": "p151-l17-4-2",
      "name": "Skrzydła",
      "text": "Skrzydła – na plecach rosną Ci skrzydła, które nie są w stanie umożliwić Ci latać, lecz pozwalają szybować (jeśli jesteś w trakcie nieplanowanego upadku musisz zdać test na Koncentrację). Gdy używasz „Szarży” i „Biegu”, istoty duże lub mniejsze nie blokują twojego ruchu, jednak możesz wciąż otrzymać ataki okazji. Jeśli masz wykupioną „Akrobatykę (4)”, zwiększa zasięg skoku w dal o +3, skoku wzwyż o +2, a obrażenia „Szarży” rosną o 1/20 PER."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p151-l22-5-0",
      "name": "Forma Demona",
      "text": "Forma Demona – na 10 tur uwalniasz pełnię mocy swojego Demona. Twój Pancerz rośnie o 1, a koszt Energii twoich zdolności zmniejsza się o 1. Wejście w stan przywraca Ci 1+1/10 STA Życia. Zdolności można użyć raz na dzień. Możesz przebywać w tym stanie maksymalnie 1 minutę. [Typ: stan; Czas rzucania: darmowe; Koszt: 2 Kondycji, 2 Energii; Szansa: pewne]"
     }
    ]
   }
  ]
 },
 "Czarnoksiężnik|Imp-onujący Czarownik": {
  "name": "Imp-onujący Czarownik",
  "page": 152,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p152-l1-0-0",
      "name": "Imp Chowaniec",
      "text": "Imp Chowaniec – Czarnoksiężnik otrzymuje Impa Chowańca (wybór z tabelki). Kiedy Imp ten jest przywołany, zmniejsza maksymalną Energię postaci o 1. Imp ten nie znika, kiedy Czarnoksiężnik traci przytomność czy usypia, lecz jedynie w przypadku śmierci swego Pana lub gdy sam zostaje odwołany [1 tura, akcja „Inne”]. Jeśli Imp polegnie w walce, można go przyzwać ponownie [tego samego Demona] rzucając czar przez okres 5 minut. Imp Chowaniec może oddalić się od Czarnoksiężnika na odległość do 1 kilometra."
     },
     {
      "id": "p152-l1-0-1",
      "name": "+2 INT, +2 SPT",
      "text": "+2 INT, +2 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p152-l4-1-0",
      "name": "Prawdziwi Przyjaciele",
      "text": "Prawdziwi Przyjaciele – jeśli kontrolujesz przynajmniej 5 Impów, twoja Odwaga rośnie o 10, a szansa na sukces akcji ofensywnych wzrasta o 5."
     },
     {
      "id": "p152-l4-1-1",
      "name": "+3 STA lub +3 SPT",
      "text": "+3 STA lub +3 SPT"
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p152-l9-2-0",
      "name": "Nieprzewidziane Imp-likacje",
      "text": "Nieprzewidziane Imp-likacje – jeśli jeden z twoich Żałosnych Impów zada obrażenia wrogowi [wykonany zostanie rzut na obrażenia], zwiększy szansę na sukces kolejnej akcji ofensywnej wszystkich innych przywołanych przez Ciebie Impów o 5 [efekt nie kumuluje się]."
     },
     {
      "id": "p152-l9-2-1",
      "name": "Diabelska imp-rowizacja",
      "text": "Diabelska imp-rowizacja– jeśli przynajmniej 2 Impy znajdują się w promieniu 3 j. od ciebie, twoja szansa na sukces umiejętności podstawowych rośnie o 10."
     },
     {
      "id": "p152-l9-2-2",
      "name": "Dobrze odżywione Impy",
      "text": "Dobrze odżywione Impy – zwiększasz Życie swoich Impów o 2, a ich Pancerz o 1."
     },
     {
      "id": "p152-l9-2-3",
      "name": "A jakie szybkie !",
      "text": "A jakie szybkie ! – każdy z twoich Impów może wykonać raz na turę darmowo akcję „Ruch”."
     }
    ]
   },
   {
    "id": "l15-3",
    "level": 15,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p152-l15-3-0",
      "name": "Mistrz Impów",
      "text": "Mistrz Impów – otrzymujesz jeden z poniższych talentów Czarnoksiężnika:  „Imp-onujący Ochroniarze (pasywna/zadanie)”  „Diabelski Krąg (aktywna)”  „Równo-Imp-rawnienie! (pasywna)”  „Impy, to muszą być Impy. (pasywna)”"
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p152-l21-4-0",
      "name": "Imp-onująca Zamiana",
      "text": "Imp-onująca Zamiana – kiedy masz przywołać Żałosnego Impa, możesz wybrać, by spróbować wezwać na jego miejsce innego przedstawiciela Impiego Rodzaju. Wykonujesz rzut d100 – w zależności od wyniku, masz szansę, by pojawił się potężniejszy Imp:  01-06: Imp-ulsywna Matka  07-12: Imp-erator  13-40: Szef Impów  41-70: Imp Kawalerzysta  71-100: Żałosny Imp Czas przywołania tego Impa jest równy czasowi przywołania Żałosnego Impa, który miał się pojawić. Efektu możesz użyć jako akcji darmowej raz na 4 tury."
     }
    ]
   }
  ]
 },
 "Czarnoksiężnik|Służebnik Legionu": {
  "name": "Służebnik Legionu",
  "page": 153,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p153-l1-0-0",
      "name": "Dary Otchłani",
      "text": "Dary Otchłani – podnosi Inteligencję (INT) o 4, jak również Maksymalne Życie o 2. Postać rozpoczyna ze zdolnościami „Inkantacja do Chaosu”, „Zaczerpnięcie Życia” i „Kamień Życia”."
     }
    ]
   },
   {
    "id": "l5-1",
    "level": 5,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p153-l5-1-0",
      "name": "Układ z Legionem",
      "text": "Układ z Legionem – Demony nie znikają automatycznie po utracie przez Czarnoksiężnika przytomności. Twoje Impy zyskują 3% szansy na trafienie krytyczne, a Pomniejsze Demony 10% / +5%. Jeśli nie kontrolujesz żadnego Demona, wszystkie obrażenia jakie zadajesz [nie własne] rosną o 1d4."
     },
     {
      "id": "p153-l5-1-1",
      "name": "Rytuał Ofiarny",
      "text": "Rytuał Ofiarny – możesz złożyć Legionowi w ofierze rozumną istotę żywą. Istota musi być przytomna w czasie rytuału. Przeprowadzenie rytuału kosztuje 1 Punkt Przygotowania i wymaga 15 minut, na końcu których [po uprzednich modłach i inkantacjach] zabijasz cel. W zamian otrzymujesz efekt: „Dar Legionu” – zwiększa wszystkie Cechy Czarnoksiężnika o +5 na kolejną dobę."
     }
    ]
   },
   {
    "id": "l11-2",
    "level": 11,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p153-l11-2-0",
      "name": "Wsparcie Legionu",
      "text": "Wsparcie Legionu – kiedy Czarnoksiężnik traci przytomność, koło niego pojawia się też 1 Pomniejszy Demon, który będzie próbował bronić Czarnoksiężnika. Począwszy od poziomu 16-tego, pojawiają się również 3 Impy. Demony utrzymują się 5 tur. Efekt może wystąpić maksymalnie raz na dzień."
     }
    ]
   },
   {
    "id": "l16-3",
    "level": 16,
    "intro": "Droga się rozgałęzia. Wybierz jedną z poniższych „ podścieżek”: Potęga Archimonda",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p153-l16-3-0",
      "name": "Wszechogarniająca Moc",
      "text": "Wszechogarniająca Moc – zwiększasz obrażenia zadawane przez wybrany cel o 1/20 INT [Czarnoksiężnika] na okres 3 tur. Po upływie czasu, cel otrzymuje 1d6+2 prawdziwych obrażeń. Można użyć raz na godzinę jako darmowej akcji."
     },
     {
      "id": "p153-l16-3-1",
      "name": "+3 INT, +3 STA",
      "text": "+3 INT, +3 STA"
     }
    ],
    "branch": "Potęga Archimonda"
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p153-l21-4-0",
      "name": "Drżyj przed mym Legionem!",
      "text": "Drżyj przed mym Legionem! – jeśli na koniec tury władasz 6 demonami lub więcej, wszyscy wrogowie w promieniu 10 j. muszą wykonać test na Strach (10). Jeśli zawiodą, szansa na sukces wszystkich ich akcji zmniejszy się o 20 na 3 tury. Efekt nie kumuluje się."
     },
     {
      "id": "p153-l21-4-1",
      "name": "+1 Odporności na Magię",
      "text": "+1 Odporności na Magię"
     }
    ],
    "branch": "Potęga Archimonda"
   },
   {
    "id": "l16-5",
    "level": 16,
    "intro": "Przewrotność Kil’jaedena",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p153-l16-5-0",
      "name": "Mroczne Knowania",
      "text": "Mroczne Knowania – możesz dokonać przerzutu jednego ze swoich rzutów za koszt 1d6+1 Szaleństwa. Efekt można użyć 2 razy na dzień. Jeśli nie możesz już otrzymać Szaleństwa, otrzymujesz tę samą wartość obrażeń prawdziwych."
     },
     {
      "id": "p153-l16-5-1",
      "name": "Metoda w Szaleństwie",
      "text": "Metoda w Szaleństwie – twoje Szaleństwo nie może przekroczyć 99 punktów. Za każde 33 punktów Szaleństwa zyskujesz 1 Punkt Przygotowania i +2 Energii."
     },
     {
      "id": "p153-l16-5-2",
      "name": "+2 INT, +4 CHA",
      "text": "+2 INT, +4 CHA"
     }
    ],
    "branch": "Przewrotność Kil’jaedena"
   },
   {
    "id": "l21-6",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p153-l21-6-0",
      "name": "Mroczny Mistrz",
      "text": "Mroczny Mistrz – zyskujesz dostęp do wszystkich zdolności 3. Kręgu Czarnoksiężnika. Dodatkowo otrzymujesz 3 PU."
     }
    ],
    "branch": "Przewrotność Kil’jaedena"
   }
  ],
  "branches": [
   "Potęga Archimonda",
   "Przewrotność Kil’jaedena"
  ]
 },
 "Czarnoksiężnik|Nekrolita": {
  "name": "Nekrolita",
  "page": 154,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p154-l1-0-0",
      "name": "Nekromanta Legionu",
      "text": "Nekromanta Legionu – postać zyskuje dostęp do Zakazanej Księgi Nekromancji. Otrzymuje zdolność „Kolekcjoner Dusz” z tejże księgi, jak również bonusy do Cech: +2 STA, +3 INT, +3 SPT. Postać traci dostęp do Księgi Zniszczenia."
     },
     {
      "id": "p154-l1-0-1",
      "name": "Rycerz Zagłady",
      "text": "Rycerz Zagłady – postać zyskuje dostęp do Czarnej Księgi Śmierci, jak również otrzymuje zdolność „Moc Runiczna”. Postać zyskuje dostęp do pancerzy lekkich, jak również bonusy do Cech: +4 WS, +4 STR, +4 STA. Postać traci dostęp do Księgi Zniszczenia."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p154-l4-1-0",
      "name": "Ostatni Rozkaz",
      "text": "Ostatni Rozkaz – Demony przywołane przez postać są przepełnione mocą nekromancji. Kiedy przywołany demon umiera, na początku najbliższej tury Nekrolity powstaje w miejscu swojego upadku (lub najbliższym wolnym miejscu) mając 1 punkt Życia i może wykonać standardowo swoją turę, bo czym upada ponownie. Efekt może wystąpić jednorazowo na przyzwanie Demona."
     },
     {
      "id": "p154-l4-1-1",
      "name": "+2 INT lub +2 STA",
      "text": "+2 INT lub +2 STA"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p154-l8-2-0",
      "name": "Plugawa Przemiana",
      "text": "Plugawa Przemiana – postać staje się Nieumarła: nie musi już oddychać, jeść, spać ani pić. Nieumarły może jednak spożywać przygotowane potrawy i napoje, czerpiąc z nich normalne korzyści. Nekrolita zyskuje dodatkowe zdolności rasowe „Wola Nieumarłego” i „Przegniły Umysł”, jak również bonusy do Cech: +2 PER, +3 SPT, -2 CHA."
     },
     {
      "id": "p154-l8-2-1",
      "name": "Ofiara z Dusz",
      "text": "Ofiara z Dusz – Nekrolita może zużyć 1 punkt Mocy Runicznej albo 2 Fragmenty Duszy, by jako akcja darmowa zwiększyć do końca tury szansę na sukces akcji ofensywnych wszystkich swoich istot przywołanych o +5, jak również przywrócić im sumarycznie 1/5 poziomu (d4+1) punktów Życia (Czarnoksiężnik dzieli pulę w dowolny wybrany przez siebie sposób). Można użyć raz na turę."
     },
     {
      "id": "p154-l8-2-2",
      "name": "Nekrotyczna Agonia",
      "text": "Nekrotyczna Agonia – na początku walki (jako akcja darmowa) lub w dowolnym jej momencie (akcja typu „Inne” za 0,5 tury) możesz wybrać istotę w zasięgu do 15 j. i objąć ją wersją zdolności „Agonia”, która jest większą klątwą i, utrzymuje się aż 10 tur. Efektu można użyć nie częściej niż raz na godzinę."
     },
     {
      "id": "p154-l8-2-3",
      "name": "Pożywka z dusz",
      "text": "Pożywka z dusz – za każdym razem, gdy upada przyjazna istota nieumarła (zostaje zniszczona lub kończy się jej czas przywołania), Nekrolita może przekierować jej esencję do wybranego przez siebie Demona. Demon ten otrzyma w swojej najbliższej turze bonus +1 do obrażeń, +5 do szansy na sukces akcji ofensywnych, jak również będzie mógł wykonać jedną darmową akcję „Ruch”. Ten efekt nie kumuluje się."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Otrzymujesz 1 z poniższych:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p154-l13-3-0",
      "name": "Spaczone Fragmenty [Nekromanta Legionu]",
      "text": "Spaczone Fragmenty [Nekromanta Legionu] – jeśli w ciągu tury zużyłeś co najmniej 3 Fragmenty Duszy, koszt użycia wszystkich zdolności z Księgi Demonologii lub Cierpienia w twojej kolejnej turze jest zredukowany o 1 punkt Energii. Twoje istoty przywołane zyskują 1 punkt Odporności na Magię. Kiedy staniesz się Liszem, zyskujesz zdolności „Zaczerpnięcie Życia” i „Niestabilna Teleportacja” z Księgi Zniszczenia (mimo braku dostępu do jej pozostałych zdolności)."
     },
     {
      "id": "p154-l13-3-1",
      "name": "Runy z Argus [Rycerz Zagłady]",
      "text": "Runy z Argus [Rycerz Zagłady] – możesz wybrać 1 dodatkowy talent poziomu 5-tego. Jeśli posiadasz talent „Władca Śmierci”, zyskujesz zdolności „Cios Krzyżowca”, „Święte Porażenie” i „Konsekracja” z księgi Pomsty Paladyna. Możesz zyskać te bonusy do zdolności Rycerza Śmierci, które pochodzą z wyboru Mocy Nieczystej. Jeśli posiadasz inny talent poziomu 10., a w ciągu tury zużyłeś przynajmniej 2 punkty Mocy Runicznej, na jej koniec możesz jako akcja natychmiastowa (darmowa) zadać celowi w zasięgu 10 j. 1d6+1 punktów obrażeń prawdziwych lub przywrócić dwukrotność tej wartości punktów Życia jednej ze swoich istot przywołanych."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych [możesz wydać 3 PU, by zamiast tego wybrać 2 z poniższych]:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p154-l17-4-0",
      "name": "Pomór",
      "text": "Pomór – zwiększa obrażenia zdolności „Agonia” o +1. Kiedy cel objęty zdolnością traci przytomność, czas działania „Agonii” zostaje wydłużony o 3 tury. Zdolność ta zadaje 200% obrażeń nieprzytomnym celom. Jeśli cel objęty „Agonią” umrze po otrzymaniu obrażeń od tej zdolności przynajmniej raz w czasie okresu braku przytomności, Nekrolita zregeneruje 1 punkt Energii, jak również będzie mógł użyć na nim zdolności „Ożywione Zwłok” jako akcji darmowej."
     },
     {
      "id": "p154-l17-4-1",
      "name": "Umysł Spaczenia i Śmierci",
      "text": "Umysł Spaczenia i Śmierci – postać może wygenerować sobie 4 punkty Szaleństwa, by jako akcja darmowa uzyskać 1 punkt Mocy Runicznej lub 2 Fragmenty Duszy. Zwiększa zasięg zdolności Nekrolity o 1/25 Szaleństwa. Jeśli postać posiada 90 Szaleństwa lub więcej, zyskuje dodatkowo 2 punkty Odporności na Magię."
     },
     {
      "id": "p154-l17-4-2",
      "name": "Infuzja",
      "text": "Infuzja – korzystając z energii poległych sług możesz wzmacniać nowo przywołane istoty. Za każdym razem, gdy upada istota przywołana (ginie lub jej czas przywołania kończy się), zyskujesz 1 ładunek tej zdolności – możesz posiadać maksymalnie 10 ładunków Infuzji, które są tracone w tempie 1 na godzinę poza walką. Kiedy przywołujesz istotę, możesz wydać odpowiednią ilość ładunków (wedle tabeli), by przywoływana istota otrzymała wskazany bonus."
     },
     {
      "id": "p154-l17-4-3",
      "name": "Spaczony Żniwiarz",
      "text": "Spaczony Żniwiarz – kiedy trafiasz we wroga atakiem podstawowym (wykonano rzut na obrażenia), możesz rzucić na niego zdolność „Agonia” jako akcję darmową. Zapewnia bonus +4 do Walki Wręcz (WS), jak i +2 do Ducha (SPT)."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p154-l22-5-0",
      "name": "Szczyt Nekromancji Otchłani",
      "text": "Szczyt Nekromancji Otchłani – możesz przywołać z głębi Otchłani straszliwego Ur’zula. Istota pojawia się na 1 minutę. Akcja zajmuje 1 turę, jest pewna i może być wykonana jedynie raz na dzień. Jej koszt to 4 punkty Życia, 4 Energii jak również 4 Fragmenty Duszy / 2 punkty Mocy Runicznej."
     }
    ]
   }
  ]
 },
 "Czarnoksiężnik|Prawnik z Piekła Rodem": {
  "name": "Prawnik z Piekła Rodem",
  "page": 156,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p156-l1-0-0",
      "name": "Magiczne Pakty",
      "text": "Magiczne Pakty – Prawnik jest przedstawicielem potężnej istoty zajmującej się zawieraniem umów i paktów – może być to np. Demon, Przedwieczna Istota. Prawnik otrzymuje dostęp do 1-wszego Kręgu Księgi Paktów, otrzymuje zdolność „Duchowe Transakcje” i 2 PU do wydania na inne zdolności tejże Księgi."
     },
     {
      "id": "p156-l1-0-1",
      "name": "Umowa Współpracy",
      "text": "Umowa Współpracy – możesz podpisać z chętną istotą umowę, o współpracy we wspólnym interesie. Istota zobowiązuje się działać na korzyść mocodawcy Prawnika i pomagać jego przedstawicielom (można dostosować dodatkowe warunki). W zamian, Prawnik może podpisywać z istotą Umowy z księgi Paktów bez konieczności zapłaty przez tą istotę. Można podpisać umowę z maksymalnie 1/10 INT istotami na raz. Podpisanie umowy z kolejną istotą, zniesie efekt umowy z pierwszej. Umowa samoczynnie przestaje działać, jeśli istota wykona działanie sprzeczne z jej postanowieniem."
     },
     {
      "id": "p156-l1-0-2",
      "name": "Prawnik",
      "text": "Prawnik – kiedy wykonujesz rzut na „Wiedzę o Świecie” dotyczący znajomości prawa, rzucasz dwa razy i wybierasz korzystniejszy wynik."
     },
     {
      "id": "p156-l1-0-3",
      "name": "+2 INT, +4 PER",
      "text": "+2 INT, +4 PER"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p156-l4-1-0",
      "name": "Adwokat",
      "text": "Adwokat – kiedy jeden z twoich sojuszników (którego widzisz i znajduje się w zasięgu do 10 j.) odnosi krytyczną porażkę na jednym z rzutów na sukces, możesz anulować efekty jego krytycznej porażki. Efektu możesz użyć raz na godzinę."
     },
     {
      "id": "p156-l4-1-1",
      "name": "Prokurator",
      "text": "Prokurator – kiedy wróg (widziany przez Prawnika, w zasięgu do 10 j.) odnosi porażkę na rzucie na sukces zdolności (o którym Prawnik wiedział), może nałożyć na niego karę, którą otrzymałby w razie rzutu o wartości 99. Efektu można użyć raz na godzinę."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p156-l7-2-0",
      "name": "Złotousty",
      "text": "Złotousty – zwiększa twoją Charyzmę (CHA) o 1/5 Inteligencji (INT). Jeśli posiadasz co najmniej 40 bazowej Charyzmy, otrzymujesz +3 PU do wydania na zdolności z Księgi Paktów."
     },
     {
      "id": "p156-l7-2-1",
      "name": "Jeden świadek, żaden świadek",
      "text": "Jeden świadek, żaden świadek – jeśli w zasięgu 7 j. od Prawnika znajduje się maksymalnie 1 przeciwnik, możesz jako darmową akcję o koszcie 2 Energii zadać mu 1d4+1/20 PER obrażeń prawdziwych. Można użyć maksymalnie raz na turę."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p156-l13-3-0",
      "name": "Twarde Prawo, ale prawo",
      "text": "Twarde Prawo, ale prawo – za każdy aktywny Pakt, Prawnik otrzymuje +1 maksymalnego Życia. Jeśli aktywne są przynajmniej 3 pakty, otrzymujesz +1 Pancerza."
     },
     {
      "id": "p156-l13-3-1",
      "name": "Osobisty Sekretarz",
      "text": "Osobisty Sekretarz – możesz przyzywać Impa Biurkowego. Kiedy Imp ten jest przywołany, zmniejsza maksymalną Energię postaci o 1, ale zwiększa współczynnik doświadczenia o 3% i Percepcję (PER) o 3. Imp znika dopiero gdy zostanie celowo odwołany [0,5 tury, akcja typu inne] lub Prawnik utraci przytomność lub zginie."
     },
     {
      "id": "p156-l13-3-2",
      "name": "Cieniste umowy",
      "text": "Cieniste umowy – możesz używać „Ponurego Paktu” nawet jeśli demon wykonywał akcje w tej turze. Użycie „Ponurego Paktu” daje również połowę wartości osłony wszystkim istotom, które objęte są dowolnym paktem z Czarnoksiężnikiem."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p156-l17-4-0",
      "name": "In dubio, pro reo",
      "text": "In dubio, pro reo – sojusznik [nie Prawnik] objęty Paktem może raz dziennie wybrać, by dowolny wykonany rzut wykonać dwa razy i wybrać lepszy wynik. Decyzja musi zostać podjęta przed rzutem."
     },
     {
      "id": "p156-l17-4-1",
      "name": "+2 INT, +1 PER, +1 CHA",
      "text": "+2 INT, +1 PER, +1 CHA"
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p156-l21-5-0",
      "name": "Aut dedere, aut iudicare",
      "text": "Aut dedere, aut iudicare – gdy w zasięgu do 10 j. istota traci przytomność, możesz jako reakcję zadać jej 1d10+4 punktów obrażeń, lub uleczyć za tę wartość. Efektu można użyć raz na godzinę."
     },
     {
      "id": "p156-l21-5-1",
      "name": "Periculum es emptoris",
      "text": "Periculum es emptoris – zmniejsza koszt wszystkich Paktów o 1 SP (żaden pakt nie może kosztować jednak mniej niż 1 SP)."
     }
    ]
   }
  ]
 },
 "Czarnoksiężnik|Czarownik Pustki": {
  "name": "Czarownik Pustki",
  "page": 157,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p157-l1-0-0",
      "name": "Pomioty Pustki",
      "text": "Pomioty Pustki – kiedy miałbyś przywołać Impa, przywołujesz Pomiota Pustki. Wszystkie efekty, zdolności, talenty wzmacniające Impy będą wzmacniać Pomioty Pustki."
     },
     {
      "id": "p157-l1-0-1",
      "name": "Pustka w Umyśle",
      "text": "Pustka w Umyśle – na poziomie 10-tym, Czarownik nie może wybrać żadnego talentu."
     },
     {
      "id": "p157-l1-0-2",
      "name": "Księga Cienia",
      "text": "Księga Cienia – zyskujesz dostęp do zdolności 1-wszego i 2-giego Kręgu księgi Cienia Kapłana."
     },
     {
      "id": "p157-l1-0-3",
      "name": "Niespętany Wędrowiec",
      "text": "Niespętany Wędrowiec – Czarownik otrzymuje zdolność „Przywołanie Pomniejszego Demona”. Zdolność ta zawsze przyzwie Wędrowca Pustki. Zwiększa szansę na blok tej istoty o dodatkowe 5."
     },
     {
      "id": "p157-l1-0-4",
      "name": "+4 SPT",
      "text": "+4 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p157-l4-1-0",
      "name": "Energia z pustki",
      "text": "Energia z pustki – możesz używać zdolności bez kosztu Energii. Zamiast tego generujesz ilość punktów Szaleństwa o wartości kosztu Energii zdolności."
     },
     {
      "id": "p157-l4-1-1",
      "name": "Szaleństwo Duchów",
      "text": "Szaleństwo Duchów – zwiększa Życie twoich istot przywołanych się o 1/20 twojego Szaleństwa. Zwiększa szansę na atak Wędrowca Pustki o 10."
     }
    ]
   },
   {
    "id": "l10-2",
    "level": 10,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p157-l10-2-0",
      "name": "Wyssanie Umysłu",
      "text": "Wyssanie Umysłu – przy użyciu zdolności „Wyssanie Życia” darmowy test odbywa się na Wytrzymałość lub Koncentrację (wybierany jest niższy próg). Jeśli cel nie zda, poza dodatkowymi obrażeniami, zostanie Wyciszony. Dodatkowo zwiększa obrażenia tej zdolności do 1d8+1/15 INT, a jej zasięg o 3."
     },
     {
      "id": "p157-l10-2-1",
      "name": "Zaczerpnięcie Obłędu",
      "text": "Zaczerpnięcie Obłędu – zdolność „Zaczerpnięcie Życia” przywraca dodatkową Energię o wartości 1/25 twojego Szaleństwa."
     },
     {
      "id": "p157-l10-2-2",
      "name": "Władca Pustki",
      "text": "Władca Pustki – pasywnie zwiększa szansę na sukces ataków Pomiotów Pustki o 5. Raz na godzinę możesz wzmocnić swojego Wędrowca Pustki. Urośnie on do dużego rozmiaru, obrażenia ataku podstawowego wzrosną o 2, a jego życie wzrośnie o 5. Będzie zadawał wszystkim istotom wokół siebie 1 punkt prawdziwych obrażeń i uzdrawiał się za wartość zadanych obrażeń. Szansa na sukces akcji wszystkich Pomiotów Pustki w promieniu 5 j. od Władcy Pustki wzrośnie o 5. Przemiana jest akcją darmową o pewnym sukcesie i trwa 10 tur."
     }
    ]
   },
   {
    "id": "l14-3",
    "level": 14,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p157-l14-3-0",
      "name": "Skraj Poczytalności",
      "text": "Skraj Poczytalności – kiedy poziom Szaleństwa osiągnie Próg Obłędu, nie zyskujesz już efektu „Obłęd”. Twoje Szaleństwo nie może zwiększyć się powyżej tego poziomu. Zamiast tego, za każdym razem, kiedy masz otrzymać kolejne punkty Szaleństwa, wykonujesz Trudny Test na Szaleństwo. Jeśli go zdasz, otrzymasz 1 punkt prawdziwych obrażeń za każdy nadliczbowy punkt Szaleństwa. Jeśli nie zdasz natomiast tego testu, szansa na sukces wszystkich akcji do końca dnia spada o 5 [kumuluje się]."
     },
     {
      "id": "p157-l14-3-1",
      "name": "Wzmocnienie Pustki",
      "text": "Wzmocnienie Pustki – obrażenia Wędrowca Pustki wzrastają o 1/20 twojego Szaleństwa. Obrażenia Pomiotów Pustki wzrastają o 1/33 twojego szaleństwa."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p157-l18-4-0",
      "name": "Koszmary z Pustki",
      "text": "Koszmary z Pustki – wydłuża czas przywołania Pomiotów Pustki o 1 turę. Raz na dzień zyskujesz możliwość przywołania potężnego Ogara Pustki. Jest to pewna akcja o czasie rzucania 1 tury. Utrzymuje się maksymalnie 10 tur."
     },
     {
      "id": "p157-l18-4-1",
      "name": "Świadek Nienazwanego",
      "text": "Świadek Nienazwanego – zyskujesz dostęp do zdolności 3-ciego Kręgu z Księgi Cienia Kapłana. Zyskujesz zdolność „Forma Cieni” wraz z efektami wszystkich „Awansów”."
     }
    ]
   }
  ]
 },
 "Czarnoksiężnik|Łamacz Umysłów": {
  "name": "Łamacz Umysłów",
  "page": 158,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p158-l1-0-0",
      "name": "Ciemiężyciel",
      "text": "Ciemiężyciel – tracisz dostęp do księgi Demonologii. Otrzymujesz dostęp do Księgi Dominacji. Otrzymujesz 2 PU na zdolności z tej Księgi. Na poziomie 10tym zamiast wybrać jeden z talentów, możesz otrzymać dostęp do Kręgu III Księgi Dominacji i bonus +5 do wszystkich zdolności z tej księgi."
     },
     {
      "id": "p158-l1-0-1",
      "name": "Wyssanie Myśli",
      "text": "Wyssanie Myśli – przy użyciu zdolności „Wyssanie Życia” darmowy test odbywa się na Koncentrację i zadaje obrażenia zwiększone o 1/10 INT celu. Zdolności można użyć bez zadawania obrażeń, w celu poznania myśli celu."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p158-l4-1-0",
      "name": "Ekstrakcja Pamięci",
      "text": "Ekstrakcja Pamięci – otrzymujesz zdolność „Kamień Duszy”. Użycie tej zdolności powoduje wchłonięcie wspomnień istoty, leczy o 1/20 INT celu więcej i generuje 1d4 Szaleństwa."
     },
     {
      "id": "p158-l4-1-1",
      "name": "+3 SPT, +2 INT",
      "text": "+3 SPT, +2 INT"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p158-l8-2-0",
      "name": "Opanowanie Bólu",
      "text": "Opanowanie Bólu – użycie zdolności z Księgi Dominacji zmniejsza kolejne obrażenia własne o 2 [kumuluje się do 2 razy]"
     },
     {
      "id": "p158-l8-2-1",
      "name": "Wzmożenie Bólu",
      "text": "Wzmożenie Bólu – użycie zdolności z Księgi Dominacji na celu objętym twoją zdolnością zadającą obrażenia w czasie przedłuża jej efekt o 1 turę [raz na cel na 10 tur]."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p158-l12-3-0",
      "name": "Krytyczne Szaleństwo",
      "text": "Krytyczne Szaleństwo – otrzymujesz zdolności „Kryzys Egzystencjalny” i „Krytyk Wewnętrzny”. „Kryzys Egzystencjalny” działa teraz również na obrażenia typu „Fel”, a „Krytyk Wewnętrzny” aktywuje się przy rzucie na zdolności zadające obrażenia własne. Zwiększa szansę na trafienie krytyczne o 1/20 Szaleństwa."
     },
     {
      "id": "p158-l12-3-1",
      "name": "Wypaczenie Mentalne",
      "text": "Wypaczenie Mentalne – przedłużasz wszystkie nałożone przez Ciebie efekty negatywne o 1 turę. Można użyć raz na turę. Koszt to 3 Energii, 1 Punkt Przygotowania i generacja 1d4 Szaleństwa."
     }
    ]
   },
   {
    "id": "l15-4",
    "level": 15,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p158-l15-4-0",
      "name": "Demoniczne Podszepty",
      "text": "Demoniczne Podszepty – otrzymujesz talent „Demoniczne Opętanie”. Możesz użyć go w walce, wywołując rzut na „Koncentrację”. Jeśli wróg nie zda, demon przejmie kontrolę nad wybranym wrogiem w walce na 0,5 tury, po czym opuści ciało. Można użyć raz na cel na godzinę. [typ: natychmiastowe, klątwa (1), koszt: 3 Energii, czas rzucania: 1 tura]"
     },
     {
      "id": "p158-l15-4-1",
      "name": "Chaos i Panika",
      "text": "Chaos i Panika – utrata przytomności wroga z rąk Czarnoksiężnika wywołuje rzut na Strach (-10) u wrogów w zasięgu 6 j. od upadającego. Efekt może aktywować się raz na godzinę. Śmierć dowolnego wroga resetuje efekt i generuje 1d4 Szaleństwa."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p158-l22-5-0",
      "name": "Mroczna Triada",
      "text": "Mroczna Triada Zadanie (!): Posiadaj co najmniej 99 Szaleństwa. Nagroda (?): Twoja wypaczona moralność ułatwia magię opartą na manipulacji i krzywdzie. Otrzymujesz następujące efekty: o Psychopatia - Twoje Szaleństwo wynosi zawsze 99. Teraz zamiast generować Szaleństwo, odzyskujesz równowartość Życia. o Narcyzm – zwiększa efekty leczące obejmujące Ciebie o 1. o Makiawelizm – zmniejsza szansę na „Koncentrację” o 10 u wszystkich istot w zasięgu 15 j. od Czarnoksiężnika."
     }
    ]
   }
  ]
 },
 "Czarnoksiężnik|Plugawiciel Krwi": {
  "name": "Plugawiciel Krwi",
  "page": 159,
  "className": "Czarnoksiężnik",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p159-l1-0-0",
      "name": "Obłąkana Magia Krwi",
      "text": "Obłąkana Magia Krwi - zyskujesz dostęp do zdolności z mistycznej Księgi Krwi. Przeliczniki z SPT z księgi zamienione są na INT."
     },
     {
      "id": "p159-l1-0-1",
      "name": "Zasilenie Życiem",
      "text": "Zasilenie Życiem – za każdym razem gdy zadajesz obrażenia własne lub płacisz Życiem za zdolność, zyskujesz ładunek Zasilenia. Możesz posiadać maksymalnie 10 ładunków. Utrzymują się przez godzinę. Możesz użyć ładunków [akcja darmowa] by wywołać jeden z poniższych efektów:  Zwiększasz swój zasięg ruchów o +1/+2/+3 do końca swojej tury – koszt: 2 ładunki  Kolejna istota przywołana przez Ciebie zyskuje +(3+1/5 poziomu) Życia – koszt: 3 ładunki  Twoja kolejna zdolność przywróci ci 50% zadanych obrażeń – koszt: 5 ładunków  Zadajesz wszystkim istotom w zasięgu 6j. 1d10 obrażeń prawdziwych – koszt: 7 ładunków  Do początku kolejnej tury, wszystkie rzuty kością wykonujesz 2 razy i wybierasz lepszy wynik – koszt: 10 ładunków"
     },
     {
      "id": "p159-l1-0-2",
      "name": "-4 SPT, -2 STA, +10 Szaleństwa",
      "text": "-4 SPT, -2 STA, +10 Szaleństwa"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p159-l3-1-0",
      "name": "Wyssanie Krwi",
      "text": "Wyssanie Krwi – „Wyssanie Życia” przywraca teraz 100% zadanych obrażeń. Alternatywnie, zamiast leczyć się, możesz objąć cel efektem obrażeń w czasie „Słowa Krwi: Karmazynowa Zaraza”."
     },
     {
      "id": "p159-l3-1-1",
      "name": "Demony z krwi",
      "text": "Demony z krwi – po zadaniu obrażeń w czasie, w zasięgu 3j. od celu możesz przywołać Żałosnego Impa. Efekt może wystąpić (1+1/33 Szaleństwa) razy na turę."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p159-l9-2-0",
      "name": "Rozbryzg",
      "text": "Rozbryzg – gdy unieprzytomnisz wroga [istotę organiczną], którego zraniłeś w walce zdolnością z Księgi Krwi, możesz spowodować wybuch jego tkanek, zadając mu 2d4+1/5 INT obrażeń prawdziwych, oraz połowę obrażeń na obszarze rozbłysku wokół celu. Rozbryzg można aktywować raz na turę, maksymalnie 1/10 Szaleństwa razy na dobę."
     },
     {
      "id": "p159-l9-2-1",
      "name": "Skaziciel",
      "text": "Skaziciel – zadanie obrażeń atakiem podstawowym istocie objętą negatywnym efektem wywołanym przez Ciebie, zadaje dodatkowe +1/20 SPT obrażeń, oraz ma szansę na trafienie krytyczne zwiększoną o 2% za każdy negatywny efekt, którym jest objęta. Zyskujesz dostęp do pancerzy skórzanych, a efekt „Oręża Rytualnego Prałata” obejmuje również gdy nosisz pancerze skórzane."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p159-l12-3-0",
      "name": "Kula Krwi",
      "text": "Kula Krwi – masz możliwość przeprowadzenia rytuału, który wyssie z istoty krew i zmagazynuje ją w postaci kuli, lewitującej w odległości do 2 j. od postaci i podążającej za jej wolą. Cel musi mieć rozmiar średni lub duży i być żywy [nie Nieumarły, Konstrukt, Demon lub byt Pustki]. Przeprowadzenie rytuału zajmuje 10 minut i ma pewny sukces. Kula znika, kiedy stracisz przytomność, uśniesz lub po upływie 24 godzin. Kula ma 7+poziom postaci punktów Życia. Istota objęta rytuałem otrzymuje obrażenia prawdziwe o wartości Życia Kuli. Możesz kontrolować jedynie 1 kulę na raz. Kula nie może zostać uleczona. Jako akcję [Inną] zajmującą 0,5 tury o pewnym sukcesie, możesz wyssać z Kuli 1d8+1/20 SPT Życia i zadać tyle samo obrażeń natychmiastowych, przebijających istocie w zasięgu 10 j. od postaci. Kula znika po wyczerpaniu zapasów zmagazynowanej krwi."
     },
     {
      "id": "p159-l12-3-1",
      "name": "Demoniczna Krew",
      "text": "Demoniczna Krew – możesz przeprowadzić rytuał pozbawiający chętnego, lub unieruchomionego demona jego przesyconej mocą Fel krwi. Zasady jej wykorzystania są spisane w tabeli."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p159-l17-4-0",
      "name": "Wypalenie krwi",
      "text": "Wypalenie krwi – zadanie w jednej turze obrażeń atakiem podstawowym lub zdolnością z Księgi Krwi, a następnie z Księgi Zniszczenia, powoduje dodatkowe 1/20 INT prawdziwych obrażeń."
     }
    ]
   },
   {
    "id": "l23-5",
    "level": 23,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p159-l23-5-0",
      "name": "Fel w żyłach",
      "text": "Fel w żyłach – zmieniasz całą swoją krew w żyłach w płonący Fel. Przez 1/20 INT tur, wszystkie zadawane oraz otrzymywane przez Ciebie obrażenia wzrastają o 2 i otrzymujesz +10% do szansy na trafienie krytyczne. Na koniec tury twoja gorejąca krew zadaje tobie oraz istotom w zasięgu 4 j. od Ciebie 1d6+1/10 INT obrażeń, Można użyć jako darmowej akcji, raz na dobę."
     }
    ]
   }
  ]
 },
 "Mag|Mag Dalaranu": {
  "name": "Mag Dalaranu",
  "page": 160,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p160-l1-0-0",
      "name": "Autorytet Kirin Tor",
      "text": "Autorytet Kirin Tor – Twoja Maksymalna Energia zwiększa się o 1+1/10 CHA. Zwiększa Współczynnik Doświadczenia o 1/5 CHA %."
     },
     {
      "id": "p160-l1-0-1",
      "name": "Księga Zaklęć",
      "text": "Księga Zaklęć – zaczynasz grę z Księgą, którą możesz używać trzymając w drugiej dłoni. Księga zapewnia 1+1/5 poziomu INT oraz CHA. Dodatkowo, daje Ci możliwość korzystania z wybranych zdolności aktywnych z ksiąg Maga, które zapisane są w księdze, bez potrzeby ich wykupywania. Zdolności z księgi mogą być warte 4+1/5 poziomu PU. Możesz zmienić zaklęcie zapisane w księdze za koszt 1 Punktu Przygotowania za każdy PU wartości zdolności."
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p160-l3-1-0",
      "name": "Nauczyciel",
      "text": "Nauczyciel – Mag i jego towarzysze mogą jednorazowo (każdy z osobna) zwiększyć swoją Inteligencję o 3 za 50 punktów Doświadczenia. Podnosi „Wiedzę o Świecie” na poziom wyżej. Zapewnia +3 STA."
     },
     {
      "id": "p160-l3-1-1",
      "name": "Pycha Magów",
      "text": "Pycha Magów – Mag i jego towarzysze mogą jednorazowo (każdy z osobna) zwiększyć swoją Charyzmę o 3 za 50 punktów Doświadczenia. Podnosi „Zastraszanie” na poziom wyżej. Zapewnia +3 CHA."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p160-l8-2-0",
      "name": "Mistrzostwo Pocisków",
      "text": "Mistrzostwo Pocisków – obrażenia zdolności typu „Pocisk” rzucanych przez Maga rosną o 1/15 CHA. Stają się one dodatkowo trudniejsze do uniknięcia za pomocą „Bloku” oraz „Uniku ”o 10."
     },
     {
      "id": "p160-l8-2-1",
      "name": "Przewaga",
      "text": "Przewaga – zwiększa zasięg zdolności ofensywnych Maga o 1/10 CHA. Zwiększa zasięg strzału podstawowego o 1+1/10 CHA."
     },
     {
      "id": "p160-l8-2-2",
      "name": "Księga Większej Magii",
      "text": "Księga Większej Magii – możesz zapisać w Księdze więcej zaklęć – o wartości dodatkowych 2 PU. Zwiększa szansę na sukces zdolności zapisanych w Księdze o +5."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p160-l11-3-0",
      "name": "Dekonstrukcja",
      "text": "Dekonstrukcja – skraca czas rzucania Kuli Ognia, Lodowego Pocisku i Tajemnego Wybuchu do 0,5 tury. Możesz zużyć 1 Punkt Przygotowania, by skrócić czas rzucania dowolnej zdolności o 0,5 tury (można użyć raz na turę). Jeśli czas rzucania zostaje skrócony do 0, akcja liczy się jako darmowa i nie zużywa limitu akcji danego typu."
     },
     {
      "id": "p160-l11-3-1",
      "name": "Wirtuoz Magii",
      "text": "Wirtuoz Magii – zwiększa Odporność na Magię Maga o 1. Jeśli w promieniu 3 j. od Maga nie ma innej istoty [poza istotami przywołanymi przez Maga], może on użyć reakcji, by zmniejszyć obrażenia dowolnego ataku magicznego [typu: Pocisk lub Natychmiastowe] o 1d6+1/10 INT."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p160-l16-4-0",
      "name": "Aura Wiedzy",
      "text": "Aura Wiedzy – zwiększasz szansę na sukces akcji ofensywnych sojuszników (nie swoich) w zasięgu 5 j. o 1+1/10 CHA oraz ich szansę na trafienie krytyczne o 3."
     },
     {
      "id": "p160-l16-4-1",
      "name": "Magister Cytadeli",
      "text": "Magister Cytadeli – podnosisz swój maksymalny poziom do 27, jak również podnosi twój Współczynnik Doświadczenia o 7%. Możesz poświęcić 2 Punkty Przygotowania i 4 godziny czasu, by wyedukować chętną istotę, co zwiększa trwale jej Współczynnik Doświadczenia o 5%. Efektu można użyć raz na danej istocie."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p160-l21-5-0",
      "name": "Arcymag",
      "text": "Arcymag Zadanie (!): Posiadaj 40 punktów Inteligencji i Charyzmy (nie licząc ekwipunku). Nagroda (?): Zyskujesz dostęp do zdolności Kręgu 3-ciego ze wszystkich Ksiąg Maga. Możesz zapisać w swojej Księdze zaklęcia o dodatkowej wartości 4 PU."
     }
    ]
   }
  ]
 },
 "Mag|Mag Starszej Drogi": {
  "name": "Mag Starszej Drogi",
  "page": 161,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p161-l1-0-0",
      "name": "Wyładowanie",
      "text": "Wyładowanie – rzuty na sukces zaklęć w zakresie trafienia krytyczne powodują wyzwolenie dodatkowego efektu. Rzut na efekt z tabeli."
     },
     {
      "id": "p161-l1-0-1",
      "name": "+3 INT, +4 PER, +2 Maksymalnej Energii",
      "text": "+3 INT, +4 PER, +2 Maksymalnej Energii"
     }
    ]
   },
   {
    "id": "l5-1",
    "level": 5,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p161-l5-1-0",
      "name": "Wzmocnione Pociski",
      "text": "Wzmocnione Pociski – gdy rzuciłeś z sukcesem zdolność typu pocisk (nie „obszarowe” lub „grad”), możesz dopłacić 1 Energii, by zwiększyć zadane obrażenia o 1d4. Decyzja podejmowana po akcjach reakcji celu."
     },
     {
      "id": "p161-l5-1-1",
      "name": "Tajemne Błyskawice",
      "text": "Tajemne Błyskawice – daje Magowi dostęp do zdolności 1. i 2. Kręgu z księgi Powietrza Szamana. Otrzymujesz 4 PU do wydania na zdolności z tej księgi."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p161-l9-2-0",
      "name": "Krystalizacja",
      "text": "Krystalizacja – Mag zmienia strukturę ciała celu. Maksymalne Życie celu spada o 4, jego zasięg ruchów o -1/-2/-2, a jego Pancerz będzie wzrastał o 2. Efekt powtarza się co dobę. Kiedy ktoś próbuje oczyścić efekt, Mag i oczyszczający wykonują przeciwstawny rzut na 1d100+UM. Możesz rzucić na cel, który widziałeś w przeciągu ostatniej doby. [Typ: natychmiastowe, klątwa; Czas rzucania: 1 tura; Koszt: 3 Energii; Szansa: UM+10]"
     },
     {
      "id": "p161-l9-2-1",
      "name": "Mana w powietrzu",
      "text": "Mana w powietrzu – kiedy używasz Punktu Przeznaczenia, koszt rzucenia twojej kolejnej zdolności zmniejsza się o 3 Energii. Wejście w Tryb Heroiczny przywraca całą Energię."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p161-l13-3-0",
      "name": "Wygnanie",
      "text": "Wygnanie – możesz wygnać wybrany cel ze świata materialnego na okres 1 tury. Cel pojawia się z powrotem na koniec kolejnej tury Maga. W tym czasie cel nie może otrzymywać, ani zadawać obrażeń, ale może się przemieszczać. Można użyć na celu nie częściej niż 1 raz na 10 tur. Cel może zdać test na swoje UM-30, by wyjść z tego stanu (akcja ta wymaga 0,5 tury). [Typ: „Inne”, klątwa; Czas rzucania: 0,5 tury Koszt: 4 Energii; Szansa: UM+5]"
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p161-l17-4-0",
      "name": "Tarcza Many",
      "text": "Tarcza Many – otrzymujesz zdolność „Osłonę Mocy Tajemnych” z księgi Mocy Tajemnych Maga (jeśli już ją posiadasz, odzyskujesz 2 PU). Możesz użyć jej na sobie. Przelicznik wchłoniętych obrażeń na koszt Energii maga wzrasta z 3 do 4."
     },
     {
      "id": "p161-l17-4-1",
      "name": "Pierścienie Mocy",
      "text": "Pierścienie Mocy – otaczają Cię magiczne znaki (liczba Punktów Przygotowania). Po zostaniu zaatakowanym (nawet jeśli atak nie trafił lub został zniwelowany reakcją), możesz aktywować pierścień (darmowa reakcja), by rzucić wybrane zaklęcie o czasie rzucania do 0,5 tury. Zdolność ta nie zużyje kosztu Energii, ale jej szansa na sukces jest zmniejszona o 15. Znaki odnawiają się wraz z Punktami Przygotowania."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Otrzymujesz 1 z poniższych (w zależności od talentu specjalizacji z poziomu 10.):",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p161-l22-5-0",
      "name": "Osobliwość [Magia Tajemna]",
      "text": "Osobliwość [Magia Tajemna] – zakrzywiasz materię rzeczywistości w swojej dłoni, a następnie wysyłasz tą anomalię w wybranym kierunku (w linii prostej). Osobliwość przebija się przez wszystkie cele w linii i zadaje im obrażenia prawdziwe. Mag może dokonać drugi rzut, który dokona detonacji Osobliwości w wybranym punkcie jej trasy [zadając obrażenia obszarowe (3)]. Jeśli Mag sam nie zdetonuje Osobliwości, wybuchnie ona na maksymalnym zasięgu zdolności. Energia wpływa też na Maga. Musi zdać darmowy test na Koncentrację – jeśli zawiedzie zostaje Ogłuszony. Typ: pocisk, prawdziwe, obszarowe (3) Czas rzucania: 1 tura Obrażenia: 1d12+1/10 INT (prawdziwe) [osobliwość], 1d20+1/20 INT [detonacja] Koszt: 12 Energii Zasięg: 20+1/5 INT Szansa: UM-15 (1. rzut na sukces, 2. na detonację)"
     },
     {
      "id": "p161-l22-5-1",
      "name": "Meteor [Ogień]",
      "text": "Meteor [Ogień] – zsyłasz z Niebios ognisty głaz. Z opóźnieniem spada on na obszar, zadając olbrzymie obrażenia. Meteor spada z opóźnieniem. Typ: pocisk, obszarowe (5), obszarowe (33) Czas rzucania: 3 tury Obrażenia: 5d10+1/2 INT [epicentrum], 2d10+1/5 INT [obszar zewnętrzny] Koszt: 30 Energii (10 na początek każdej tury) Opóźnienie: 1+1d4 tur (od zakończenia rzucania) Zasięg: 50+1/2 INT Szansa: UM-20 (3x)"
     },
     {
      "id": "p161-l22-5-2",
      "name": "Fala Głębi [Mróz]",
      "text": "Fala Głębi [Mróz] – przywołujesz falę z Wodnych Żywiołaków. Fala przesuwa się z prędkością do 3 jednostek na turę. Cel, który wejdzie w kontakt z falą otrzyma 1d20+1/10 INT obrażeń i zostanie spowolniony (1,1). Za początek każdej tury przebywania w obszarze fali, cel będzie musiał zdać test na Pływanie - 30 (za własne pół tury) – jeśli zawiedzie, otrzyma (1d4+liczba stopni porażki w teście) prawdziwych obrażeń. Typ: przywołanie (okres 4+1/10 INT tur) Wymiary Fali: 3 x 10+1/10 INT Czas rzucania: 2 tury Koszt: 15 Energii Zasięg: 3+1/10 INT j. (najkrótsza odległość) Szansa: UM-20 (2x)"
     }
    ]
   }
  ]
 },
 "Mag|Akolita Kultu Potępionych": {
  "name": "Akolita Kultu Potępionych",
  "page": 163,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p163-l1-0-0",
      "name": "Ścieżka Potępionych",
      "text": "Ścieżka Potępionych – daje Magowi możliwość wykupywania zdolności zawartych w Zakazanej Księdze Nekromancji. Otrzymujesz zdolność „ Kolekcjoner Dusz” z tejże księgi. Tracisz dostęp do zdolności z Księgi Mocy Tajemnych."
     },
     {
      "id": "p163-l1-0-1",
      "name": "Wola umarłych",
      "text": "Wola umarłych – na poziomach 5, 10, 15, 20 i 25 otrzymujesz +2 Ducha (SPT)."
     },
     {
      "id": "p163-l1-0-2",
      "name": "+ 10 Szaleństwa",
      "text": "+ 10 Szaleństwa"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p163-l4-1-0",
      "name": "Ożywienie Nieumarłego [ranga I]",
      "text": "Ożywienie Nieumarłego [ranga I] – możesz powołać do życia Nieumarłą Istotę poziomu pospolitego. Na raz możesz mieć przywołaną jedną taką istotę. Możesz wydawać istocie polecenia myślami o ile znajduje się w odległości do 100 metrów, jednak nie widzisz oczami istoty. Jeśli dystans dzielący Cię od istoty jest większy niż 100 metrów, tracisz przytomność lub umierasz, Nieumarły staje się dziki i wykazuje agresję do wszystkich istot. Jeśli odzyskasz przytomność lub wejdziesz z powrotem w zasięg kontroli (i posiadasz kontakt wzrokowy z Nieumarłym), wykonaj rzut na SPT – jeśli zdasz, przejmujesz kontrolę nad istotą. Możesz pozbawić życia kontrolowanego nieumarłego [1 tura, pewna]. [Typ: przywołanie; Czas rzucania: 1 tura; Koszt: 4 Energii + 1 Punkt Przygotowania + 1 ciało; Zasięg: 5+1/20 SPT; Szansa: pewne]"
     },
     {
      "id": "p163-l4-1-1",
      "name": "Istota Nocy",
      "text": "Istota Nocy – Nekromanta nie musi spać. Dodatkowo zapewnia +1 Punkt Przygotowania."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p163-l9-2-0",
      "name": "Pochłonięcie Dusz",
      "text": "Pochłonięcie Dusz – możesz zużyć część Fragmentów Duszy, by przywrócić sobie brakujące Życie. [Typ: natychmiastowe; Wartość Leczenia: 1d6+1/20 SPT; Czas rzucania: darmowe; Koszt: 2 Fragmenty Duszy; Szansa: UM+15]"
     },
     {
      "id": "p163-l9-2-1",
      "name": "Kosa Śmierci",
      "text": "Kosa Śmierci – jeśli posiadasz co najmniej 6 Fragmentów Dusz, twoje ataki podstawowe zadają obrażenia zwiększone o 1/20 SPT. Zwiększa Walkę Wręcz (WS) o 5."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p163-l13-3-0",
      "name": "Ożywienie nieumarłego [ranga II]",
      "text": "Ożywienie nieumarłego [ranga II] – możesz od teraz kontrolować 2 Nieumarłych poziomu pospolitego zapewnianych przez Ożywienie nieumarłego. Dodatkowo, masz możliwość ożywienia istot nieumarłych poziomu awanturniczego, jednak w tym przypadku istota taka liczy się jako dwie istoty poziomu pospolitego, jeśli chodzi o limit kontroli. Przywołanie istoty poziomu awanturniczego wymaga 2 ciał [lub jednego rozmiaru dużego], jak również 2 Punktów Przygotowania."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p163-l18-4-0",
      "name": "Sługa Chłodu i Ciemności",
      "text": "Sługa Chłodu i Ciemności – co trzeci raz kiedy spowalniasz jakiegoś wroga, generujesz dodatkowo 2 Fragmenty Duszy."
     },
     {
      "id": "p163-l18-4-1",
      "name": "Armia Umarłych",
      "text": "Armia Umarłych – jeśli rozpoczynasz turę kontrolując co najmniej 5 istot przywołanych, generujesz 1 punkt Energii."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p163-l22-5-0",
      "name": "Nekrolord",
      "text": "Nekrolord – jeśli posiadasz co najmniej 6 Fragmentów Duszy, stajesz się ciągle objęty zdolnością „Tarcza Dusz”. Zdolność „Udręczone Dusze” (jeśli aktywna) przywraca na koniec tury zarówno 1 punkt Życia, jak i Energii."
     },
     {
      "id": "p163-l22-5-1",
      "name": "Ożywienie nieumarłego [ranga III]",
      "text": "Ożywienie nieumarłego [ranga III] – możesz kontrolować 3 nieumarłych poziomu pospolitego. Zyskujesz również możliwość przywołania istot nieumarłych poziomu rycerskiego. Do ich utworzenia potrzebne są 6 pobliskich zwłok [zwłoki istoty dużej liczą się za 2 średnie lub mniejsze], jak również 3 Punkty Przygotowania. Istota taka liczy się za 3 istoty poziomu pospolitego."
     }
    ]
   }
  ]
 },
 "Mag|Spaczony Mag": {
  "name": "Spaczony Mag",
  "page": 164,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p164-l1-0-0",
      "name": "Zakazana Magia",
      "text": "Zakazana Magia – daje Magowi możliwość wykupywania zdolności z księgi Cierpienia Czarnoksiężnika, traci jednak dostęp do zdolności z Księgi Mrozu. Otrzymujesz 3 PU do wydania na zdolności z księgi Cierpienia. Na poziomie 10-tym możesz wybrać „Mistrzostwo Cierpienia” z drzewka talentów Czarnoksiężnika."
     },
     {
      "id": "p164-l1-0-1",
      "name": "Zielone Sfery",
      "text": "Zielone Sfery – zyskujesz możliwość wzmocnienia kolejnej zdolności z księgi Ognia (akcja darmowa). Można użyć do 3 razy na godzinę, nie częściej niż raz na turę. Wybierz jeden z efektów:  Zwiększasz obrażenia zdolności o 2+1/10 INT (1+1/20 INT w przypadku obrażeń w czasie, obrażeń obszarowych i gradu)  Podwajasz zasięg rzucenia zdolności  Zwiększasz obszar zdolności obszarowych (z X do X+4)"
     },
     {
      "id": "p164-l1-0-2",
      "name": "+4 INT, +2 STA, -2 SPT",
      "text": "+4 INT, +2 STA, -2 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p164-l4-1-0",
      "name": "Magia Zasilana Życiem",
      "text": "Magia Zasilana Życiem – zwiększa twoje UM o wartość równą 10+1/5 STA. Kiedy chcesz rzucić zdolność możesz wybrać, by zadała ona dodatkowo +1/10 STA obrażeń (+1/20 STA w przypadku obrażeń w czasie, obszarowych, gradu), jednak zadała również tobie obrażenia o wartości 2 punktów życia (obrażenia własne prawdziwe otrzymywane niezależnie od wyniku testu na sukces zdolności). Koszt akcji to 1 punkt Kondycji."
     },
     {
      "id": "p164-l4-1-1",
      "name": "+4 Maksymalne Punkty Życia",
      "text": "+4 Maksymalne Punkty Życia"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p164-l8-2-0",
      "name": "Spaczone Płomienie",
      "text": "Spaczone Płomienie – jeśli 1 cel objęty jest zarówno efektem obrażeń w czasie z Księgi Ognia, jak również efektem negatywnym z księgi Cierpienia, na początek swojej tury będzie otrzymywał 1d4+1/20 INT obrażeń prawdziwych."
     },
     {
      "id": "p164-l8-2-1",
      "name": "Zgłębianie Demonologii",
      "text": "Zgłębianie Demonologii – otrzymujesz dostęp do 1-wszego i 2-giego poziomu Księgi Demonologii Czarnoksiężnika, jak również 3 PU do wydania na zdolności zawarte w tej księdze."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p164-l12-3-0",
      "name": "Płomień i Ból",
      "text": "Płomień i Ból – możesz zużyć 1 Punkt Przygotowania by sprawić, że czas rzucania kolejnej zdolności typu „obrażenia w czasie” lub „klątwa” będzie skrócony o 0,5 tury. Otrzymujesz +1 Punkt Przygotowania."
     },
     {
      "id": "p164-l12-3-1",
      "name": "Tarcza Życia",
      "text": "Tarcza Życia – możesz zużyć 1 Punkt Przygotowania, by otrzymać Osłonę o mocy 2d6+1/20 STA, jednak otrzymać również 1d4 własnych obrażeń prawdziwych. Osłona otrzymuje się przez maksymalnie 4 godziny."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p164-l16-4-0",
      "name": "Ręka Wirującej Otchłani",
      "text": "Ręka Wirującej Otchłani – zwiększa zasięg wszystkich twoich zdolności o 2+1/8 STA."
     },
     {
      "id": "p164-l16-4-1",
      "name": "+3 STA, +1 Punkt Przygotowania",
      "text": "+3 STA, +1 Punkt Przygotowania"
     }
    ]
   },
   {
    "id": "l20-5",
    "level": 20,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p164-l20-5-0",
      "name": "Piromanta",
      "text": "Piromanta – za każdym razem kiedy wróg otrzymuje obrażenia w czasie (zadane przez jedną z twoich zdolności z księgi Ognia lub Cierpienia), otrzymujesz ładunek 1 ładunek „Piromanty”. Możesz mieć maksymalnie 10 ładunków. Tracisz 1 ładunek na koniec każdej tury, w której nie użyłeś żadnej zdolności ofensywnej. Jako akcję darmową możesz zużywać ładunki, by otrzymać wybrany z poniższych efektów:  Regenerujesz 1d4 Energii – koszt: 3 ładunki  Regenerujesz 2d4 Życia – koszt: 3 ładunki  Zwiększasz zasięg swoich ruchów do końca obecnej tury o +1/+2/+3 – koszt: 3 ładunki  Regenerujesz 1 Punkt Przygotowania – koszt: 8 ładunków"
     },
     {
      "id": "p164-l20-5-1",
      "name": "Moc Otchłani",
      "text": "Moc Otchłani – zwiększa twoją Maksymalną Wartość Życia o 2+1/5 INT. Możesz użyć „Zielonych Sfer” dodatkowo 2 razy na godzinę."
     }
    ]
   }
  ]
 },
 "Mag|Dziedzic Tytanów": {
  "name": "Dziedzic Tytanów",
  "page": 165,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p165-l1-0-0",
      "name": "Dziedzictwo Magii Tajemnej",
      "text": "Dziedzictwo Magii Tajemnej – Mag zyskuje 4 PU do wykorzystania na zdolności z księgi Mocy Tajemnych. Zwiększa szansę na sukces zdolności z Księgi Mocy Tajemnych o 5%."
     },
     {
      "id": "p165-l1-0-1",
      "name": "Forma Wykuta przez Tytanów",
      "text": "Forma Wykuta przez Tytanów – zyskujesz możliwość chwilowego przezwyciężenia Klątwy Ciała i przybrania formy z kamienia, metalu i magii. Jako akcję darmową (pewną) możesz przybrać te formę. Kiedy w niej jesteś, zyskujesz +1 Pancerza, odporność na Strach, +10% szansy na sukces „Koncentracji” i „Wytrzymałości”, jak również odporność na efekty czytania w myślach. W tej formie możesz przebywać łącznie 2+poziom tur dziennie (minione tury nalicza się na początku każdej kolejnej tury Maga). Na początku swojej tury Mag może zdecydować czy wychodzi z formy (akcja pewna, darmowa) czy pozostaje w niej na kolejną turę."
     },
     {
      "id": "p165-l1-0-2",
      "name": "+2 INT, +2 STA, +2 STR",
      "text": "+2 INT, +2 STA, +2 STR"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p165-l4-1-0",
      "name": "Porządkowanie Świata",
      "text": "Porządkowanie Świata – zwiększa szansę na sukces akcji ofensywnych wymierzonych przeciw Istotom Pustki o 5, oraz zadawane im obrażenia o 1."
     },
     {
      "id": "p165-l4-1-1",
      "name": "+3 SPT lub +3 STA",
      "text": "+3 SPT lub +3 STA"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 3 z poniższych:",
    "choose": 3,
    "conditional": false,
    "perks": [
     {
      "id": "p165-l8-2-0",
      "name": "Ciało z Elementium",
      "text": "Ciało z Elementium – w „Formie Wykutej przez Tytanów” zyskujesz +1 Odporności na Magię."
     },
     {
      "id": "p165-l8-2-1",
      "name": "Mechanizmy Mimirona",
      "text": "Mechanizmy Mimirona – w „Formie Wykutej przez Tytanów” zyskujesz odporność na „Wyciszenie”."
     },
     {
      "id": "p165-l8-2-2",
      "name": "Ciało z Titanium",
      "text": "Ciało z Titanium – w „Formie Wykutej przez Tytanów” zyskujesz odporność na „Spowolnienie” i „Spętanie”."
     },
     {
      "id": "p165-l8-2-3",
      "name": "Ciało z Thorium",
      "text": "Ciało z Thorium – w „Formie Wykutej przez Tytanów” zyskujesz odporność na „Ogłuszenie”."
     },
     {
      "id": "p165-l8-2-4",
      "name": "Ciało z Mithrilu",
      "text": "Ciało z Mithrilu – w „Formie Wykutej przez Tytanów” zyskujesz +1/+2/+3 do ruchu."
     },
     {
      "id": "p165-l8-2-5",
      "name": "Ciało z Platyny",
      "text": "Ciało z Platyny – kiedy wykonujesz rzut na umiejętność interpersonalną, możesz zużyć 1 turę „Formy Wykutej przez Tytanów”, by rzucić 2 kośćmi d100 i wybrać korzystniejszy wynik."
     },
     {
      "id": "p165-l8-2-6",
      "name": "Ciało z Prawdziwego Srebra",
      "text": "Ciało z Prawdziwego Srebra – w „Formie Wykutej przez Tytanów” dajesz odporność na Strach wszystkim sojusznikom w zasięgu 5 j., jak również +20 bonusu do testów przeciwko Strachowi wszystkim sojusznikom w zasięgu 10 j."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p165-l13-3-0",
      "name": "Błogosławiony przez Panteon",
      "text": "Błogosławiony przez Panteon – możesz wybrać jednego z Tytanów, a otrzymasz jego Dar."
     },
     {
      "id": "p165-l13-3-1",
      "name": "+2 PU do wydania na umiejętności podstawowe",
      "text": "+2 PU do wydania na umiejętności podstawowe"
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p165-l16-4-0",
      "name": "Ręka Panteonu",
      "text": "Ręka Panteonu – zwiększa zasięg wszystkich twoich zdolności o 4. Zwiększa obrażenia wszystkich twoich zdolności o 1."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p165-l22-5-0",
      "name": "Złamanie Klątwy Ciała",
      "text": "Złamanie Klątwy Ciała – na zawsze łamiesz Klątwę Ciała i na stałe przyjmujesz „Formę Wykutą przez Tytanów”, wraz ze wszystkimi jej bonusami. Bonusy, jakie zapewnia ona do „Koncentracji” i „Wytrzymałości” rosną do +15%, a zapewniana wartość bonusu do pancerza zwiększa się do +2. Wszystkie efekty, które przy wykorzystaniu pobierają 1 turę z dostępnego czasu „Formy Wykutej przez Tytanów” stają się od tej pory pozbawione kosztu. Od tej pory nie musisz jeść, spać, pić, ani oddychać."
     },
     {
      "id": "p165-l22-5-1",
      "name": "Wywyższenie Konstelara",
      "text": "Wywyższenie Konstelara – od tej pory, twoje ciało staje się złożone jedynie z magii tajemnej. Zyskujesz dostęp do Księgi Kosmosu, jak również zyskujesz 5 PU do wykorzystania na jej zawartość. Zyskujesz zdolność „Wywyższenie Konstelara (pasywna)” z tej Księgi. Kiedy wchodzisz w „Formę Wykutą przez Tytanów” nie wpływa ona na wygląd, lecz zapewnia bonusy."
     }
    ]
   }
  ]
 },
 "Mag|Magiczne Ostrze": {
  "name": "Magiczne Ostrze",
  "page": 166,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p166-l1-0-0",
      "name": "Szermierz",
      "text": "Szermierz – otrzymujesz dostęp do księgi Walki Łotra. Zyskujesz zdolność „Szybki atak” z tejże księgi. Zyskujesz również zdolność „Nieczyste Zagrywki”, jednak nie możesz jej używać by powtarzać w turze akcji typu „zdolność”. Na poziomie 10-tym możesz wybrać talent „Największy Szermierz na całym Azeroth”, zamiast jednego z talentów z drzewka Maga. Jeśli go wybierzesz, możesz wykupić również zdolność „Zabójcza Kombinacja” z księgi Mistrzostwa Cienia łotra."
     },
     {
      "id": "p166-l1-0-1",
      "name": "Jednoręczność",
      "text": "Jednoręczność – jeśli nie używasz w drugiej dłoni żadnego przedmiotu w czasie walki, zyskujesz dodatkową akcję reakcji na turę, jednak szansa na jej sukces jest obniżona o 15."
     },
     {
      "id": "p166-l1-0-2",
      "name": "+2 WS, +2 AGY, +2 INT",
      "text": "+2 WS, +2 AGY, +2 INT"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p166-l3-1-0",
      "name": "Glify Magiczne",
      "text": "Glify Magiczne – kiedy możesz wykonać darmowy atak podstawowy zapewniany przez „Szybki atak”, zamiast tego możesz użyć Glifu."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p166-l7-2-0",
      "name": "Pancerze Lekkie",
      "text": "Pancerze Lekkie – dodaje klasę pancerza: lekkie. Zmniejsza maksymalną Energię o 4."
     },
     {
      "id": "p166-l7-2-1",
      "name": "Reakcja tajemna",
      "text": "Reakcja tajemna – zyskujesz kolejną akcję reakcji, jednak szansa na jej sukces jest zmniejszona o 25."
     },
     {
      "id": "p166-l7-2-2",
      "name": "Tajemna Mobilność",
      "text": "Tajemna Mobilność – zdolność „Błysk” może być użyta raz na turę jako akcja darmowa, jednak jej koszt przy takim zastosowaniu jest zwiększony o 2 Energii. Jeśli „Błysk” staje się akcją darmową z innego źródła, koszt Energii tej zdolności jest zniesiony."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p166-l12-3-0",
      "name": "Gotowe znaki",
      "text": "Gotowe znaki – możesz zużyć 1 Punkt Przygotowania, by jako darmową akcję móc użyć jednego ze swoich Glifów [można użyć raz na 4 tury] . Zyskujesz również 1 Punkt Przygotowania."
     },
     {
      "id": "p166-l12-3-1",
      "name": "Łańcuch Znaków Magicznych",
      "text": "Łańcuch Znaków Magicznych – użycie Glifu regeneruje Magowi 3 punkty Energii."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p166-l16-4-0",
      "name": "Skumulowana Moc",
      "text": "Skumulowana Moc – użycie zdolności lub Glifu zwiększa obrażenia od kolejnego wyprowadzonego ataku podstawowego o 1d4. Jeśli atak ten zada obrażenia, zyskujesz +2 Odporności na Magię do początku kolejnej tury."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p166-l22-5-0",
      "name": "Wachlarz Mieczy",
      "text": "Wachlarz Mieczy – za 0,5 tury [akcja typu „Inne”] masz możliwość przywołania 6 mieczy z czystej magii, które tworzą wachlarz za twoimi plecami. Koszt tej akcji to 6 Energii. Miecze dają Ci 24% szansy na „blok”. Raz na turę, jako akcję darmową, możesz chwycić jedno z ostrzy w swoją wolną rękę i wykonać nią atak podstawowy. Obrażenia tego ataku to 1d8+ 1/20 INT + 1/20 AGY. Niezależnie czy atak zadał obrażenia czy nie, miecz znika po jego wyprowadzeniu, a szansa na „blok” tej zdolności zmniejsza się o 4%. Skuteczny „blok” również powoduje utratę 1 miecza i spadek szansy na blok o 4%. Wszystkie miecze znikają po upływie 10 tur. Można użyć raz na dzień."
     },
     {
      "id": "p166-l22-5-1",
      "name": "Mur Ostrzy",
      "text": "Mur Ostrzy – wytwarzasz mur wirujących ostrzy na wybranej pozycji. Mur obejmuje 3x1 j., a jego środek musi znajdować się w czasie rzucania w zasięgu 6+1/20 INT. Powstający mur odrzuca cele na swoim obszarze o 1d4 j. do tyłu względem Maga i zadaje im 2d8+1/10 INT obrażeń natychmiastowych. W każdą istotę, która przechodzi przez pola zajęte przez mur, wyprowadzone zostaje uderzenie o pewnym sukcesie, a którego obrażenia to 2d6+1/15 INT. Istoty, które otrzymały te obrażenia, zostają spowolnione (3,1). Jest to zdolność o czasie rzucania 1 tury i szansie pewnej, koszcie Energii równym 6. Można użyć raz na 4 tury. Mur utrzymuje się przez 3 tury."
     }
    ]
   }
  ]
 },
 "Mag|Alchemik": {
  "name": "Alchemik",
  "page": 167,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p167-l1-0-0",
      "name": "Początek drogi ku poznaniu",
      "text": "Początek drogi ku poznaniu – zyskujesz dostęp do Księgi Tajemnic Alchemicznych. Otrzymujesz zdolność pasywną Herbalizm oraz 3 wybrane mikstury pierwszego poziomu z tejże księgi."
     },
     {
      "id": "p167-l1-0-1",
      "name": "Kunsztowne mikstury (!)",
      "text": "Kunsztowne mikstury (!) – wykonaj 20 mikstur alchemicznych. Nagroda (?) –mikstury stają się bezpieczniejsze. Można wypić 5 stworzonych przez Ciebie mikstur bez efektów ubocznych. Nie tyczy się mikstur kupionych. Dodatkowo zwiększa twój INT o 4."
     },
     {
      "id": "p167-l1-0-2",
      "name": "+3 STA, +3 AGY",
      "text": "+3 STA, +3 AGY"
     },
     {
      "id": "p167-l1-0-3",
      "name": "+2 Punkty Przygotowania",
      "text": "+2 Punkty Przygotowania"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p167-l4-1-0",
      "name": "Obce Księgi",
      "text": "Obce Księgi – zyskujesz dostęp do zaklęć pierwszego poziomu z ksiąg „Równowagi” Druida, „Ognia”, „Ziemi”, „Powietrza” i „Wody” Szamana oraz „Cieni” Kapłana. Zyskujesz 3 PU do wydania w ramach zdolności tych ksiąg."
     },
     {
      "id": "p167-l4-1-1",
      "name": "Magiczne przedawkowanie (!)",
      "text": "Magiczne przedawkowanie (!) – uzyskaj 3 efekty niepożądane po wypiciu mikstury. Nagroda (?) – wybierz jedną z ewolucji. Zapewnia +4 STA i +2 do wybranej innej Cechy. Zyskujesz zdolność „Zaczerpnięcie Życia” z Księgi Zniszczenia Czarnoksiężnika, a jej koszt Życia jest obniżony do 2 punktów."
     }
    ]
   },
   {
    "id": "l6-2",
    "level": 6,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p167-l6-2-0",
      "name": "Postać otrzymuje pulę 2 PU do wydania w zakresie „Księgi Tajemnic Alchemicznych”. Otrzymuje kolejne +1 PU na poziomach 12-tym i 18-tym.",
      "text": "Postać otrzymuje pulę 2 PU do wydania w zakresie „Księgi Tajemnic Alchemicznych”. Otrzymuje kolejne +1 PU na poziomach 12-tym i 18-tym."
     }
    ]
   },
   {
    "id": "l9-3",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p167-l9-3-0",
      "name": "Energetyczne Lekarstwa",
      "text": "Energetyczne Lekarstwa – jeśli ty lub sojusznik wypijecie w ciągu dnia 2 mikstury przywracające życie/energię (mniejsze, zwykłe czy większe), trzecia mikstura lecząca przywróci dwukrotność zasobu. Efekt resetuje się po co 3-ciej miksturze."
     },
     {
      "id": "p167-l9-3-1",
      "name": "„Mikstury balistyczne”",
      "text": "„Mikstury balistyczne” – zwiększa zasięg rzutu i strzału miksturą o +2 j. Zwiększa szasnę na sukces trafienia miksturą w cel (zarówno rzutu, jak i strzału) o +10. Jeśli postać posiada co najmniej 80 Percepcji + Inteligencji, szansa na trafienie krytyczne może oddziaływać na mikstury zadające obrażenia (jednak zamiast zadawać 150% obrażeń, zadają one obrażenia zwiększone o +1/10 PER)."
     }
    ]
   },
   {
    "id": "l12-4",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p167-l12-4-0",
      "name": "Zielarz doskonały",
      "text": "Zielarz doskonały – otrzymujesz za darmo zdolność „Ekspert Herbalizmu” z Księgi Tajemnic Alchemicznych. Skraca czas użycia „Herbalizmu” do 30 minut. Otrzymujesz dodatkowo 1 Punkt Przygotowania."
     },
     {
      "id": "p167-l12-4-1",
      "name": "Poznanie szerszej prawdy",
      "text": "Poznanie szerszej prawdy – kiedy Alchemik użyje zdolności z innej klasy, zyskuje bonus +5 szansy na sukces i +1 do obrażeń kolejnej zdolności z księgi Maga [efekt kumuluje się i utrzymuje maksymalnie do 1 minuty poza walką]. Zapewnia +2 PU na zdolności spoza ksiąg Maga."
     }
    ]
   },
   {
    "id": "l15-5",
    "level": 15,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p167-l15-5-0",
      "name": "Wielkie Dzieło",
      "text": "Wielkie Dzieło – zyskujesz dostęp do III kręgu Księgi Tajemnic Alchemicznych. Zapewnia +4 PU do wydania w zakresie tej księgi, jak również bonus +2 do wszystkich Cech. Zapewnia dodatkowe +2 do wszystkich Cech i +2 PU na poziomie 25-tym."
     }
    ]
   },
   {
    "id": "l21-6",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p167-l21-6-0",
      "name": "Niestabilne Wzmocnienie",
      "text": "Niestabilne Wzmocnienie – kiedy wytwarzasz miksturę, możesz wzmocnić ją kosztem jej trwałości – po 1 dniu od wytworzenia przestaje być efektywna. Przy użyciu wzmocnionej mikstury (zadającej obrażenia lub przywracającej zasób) rzuć na „Majsterkowanie” – jeśli zdasz wartość efektu owej mikstury wzrośnie o +3d4, jeśli nie zdasz zaś mikstura traci swoje właściwości i nie daje efektu"
     },
     {
      "id": "p167-l21-6-1",
      "name": "Iskra Oświecenia",
      "text": "Iskra Oświecenia – za każdą poznaną zdolność spoza ksiąg Maga lub Księgi Tajemnic Alchemicznych, Alchemik zyskuje +1 INT (maksymalnie +15 INT). Za każdą umiejętność podstawową rozwiniętą na poziom 5-ty, postać zyskuje +1 STA (maksymalnie +10 STA)."
     },
     {
      "id": "p167-l21-6-2",
      "name": "Panaceum",
      "text": "Panaceum – mikstury przywracające istocie życie lub energię liczą się dla niej jedynie jako 0,5 mikstury dla progu wystąpienia efektów niepożądanych. Zwiększa skuteczność efektu mikstur leczących o +4, a mikstur przywracających energię o +2. Jeśli Alchemik posiada zdolność „Pierwsza Pomoc & Medycyna (5)”, jego Odwaga rośnie o +10."
     }
    ]
   }
  ]
 },
 "Mag|Technomag": {
  "name": "Technomag",
  "page": 168,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p168-l1-0-0",
      "name": "Majsterkowicz",
      "text": "Majsterkowicz - zyskujesz dostęp do Księgi Inżynierii Ogólnej i Rozbiórki majstra. Otrzymujesz za darmo zdolność „Zawodowy Inżynier”, „Złom” oraz 2 PU do wydania na zdolności z tych Ksiąg."
     },
     {
      "id": "p168-l1-0-1",
      "name": "Wynalazca",
      "text": "Wynalazca – zyskujesz dostęp do projektów z Suplementu Magicznych Wynalazków. Wytworzenie każdego wynalazku zajmuje 6 godzin oraz kosztuje 1 Punkt Przygotowania. Zaczynasz grę z 1 wybranym wynalazkiem [z wynalazków tych może korzystać tylko Technomag]."
     },
     {
      "id": "p168-l1-0-2",
      "name": "Podręczny warsztat",
      "text": "Podręczny warsztat – zwiększa maksymalne Obciążenie o 2 j. Otrzymujesz 1 Punkt Przygotowania oraz „Majsterkowanie (1 i 2)”."
     },
     {
      "id": "p168-l1-0-3",
      "name": "+2 AGY, +2 INT",
      "text": "+2 AGY, +2 INT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p168-l4-1-0",
      "name": "Wzmocniony łańcuch",
      "text": "Wzmocniony łańcuch – zwiększa obrażenia „Ostrza Łańcuchowego” o 1+1/10 Poziomu Technomaga. Może być używane jako broń dwuręczna, zadająca 1d10+5, o koszcie Energii zwiększonym do 3."
     },
     {
      "id": "p168-l4-1-1",
      "name": "Wzmocniona lufa",
      "text": "Wzmocniona lufa – zasięg strzału „Strzelbą Ognia” zwiększa się o +1/15 INT. Zadanie obrażeń krytycznych tą bronią, obejmuje dodatkowo cel zdolnością „Podpalenie” maga [bez kosztów, przeliczniki z INT Technomaga]."
     },
     {
      "id": "p168-l4-1-2",
      "name": "Wzmocnione rękawice",
      "text": "Wzmocnione rękawice – usuwa karę do umiejętności podstawowych Mechanicznej Ręki. Użytkownik może wydać 1 Energii, by obrażenia nią zadawane w tej turze wynosiły 1d6+1/20 STR (użytkownika) +1/15 INT (Technomaga)."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p168-l7-2-0",
      "name": "Magiczne prądnice",
      "text": "Magiczne prądnice – po wydaniu 10 Energii w trakcie walki, możesz raz użyć „Mechanizm: Stacja z Uzbrojeniem” lub „Podkręcenie Stacji” jako akcję darmową bez kosztu Energii."
     },
     {
      "id": "p168-l7-2-1",
      "name": "Przegrzanie",
      "text": "Przegrzanie – po wydaniu 10 Energii w trakcie walki, w następnej turze zostajesz Wyciszony, zadawane przez ciebie obrażenia wzrastają o +3, oraz kolejna akcja „Ruch” będzie darmowa."
     },
     {
      "id": "p168-l7-2-2",
      "name": "Chmura dymu",
      "text": "Chmura dymu – po wydaniu 10 Energii w trakcie walki, możesz otoczyć się dymem, by wejść w „Ukrycie” [niemagiczne, choć możesz zniknąć nawet na otwartej przestrzeni]."
     }
    ]
   },
   {
    "id": "l11-3",
    "level": 11,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p168-l11-3-0",
      "name": "Mana-bomby",
      "text": "Mana-bomby – twoje materiały wybuchowe zyskują następujące efekty (w zależności od wybranego talentu na poziomie 10-tym):  „Specjalizacja w Magii Ognia”: cele zostają objęte zdolnością „Podpalenie” [bez kosztów, przeliczniki z INT Technomaga]. Otrzymujesz zdolność „Niszczycielskie Eksplozje”.  „Specjalizacja w Magii Mrozu”: cele zostają Spowolnione (2,1). Za każdy cel, który otrzymał obrażenia, generujesz ładunek „Lodowych Sopli”.  „Specjalizacja w Magii Tajemnej”: obrażenia wybuchów stają się natychmiastowe, a obszar wybuchu (lub rozstawionego Pola Minowego) zwiększa się do (X+1). Jeśli co najmniej 5 istot otrzymało obrażenia, regenerujesz 1d4+1 Energii."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p168-l16-4-0",
      "name": "Cyber-zaplecze",
      "text": "Cyber-zaplecze – otrzymujesz zdolność „Mech- Plecak”. Waga „Mech-Plecaka” jest niwelowana, jeśli nosisz jeden z Magicznych Wynalazków („Mech Plecak” staje się ich modyfikacją). Zniszczenie „Mech Plecaka” nie niszczy Magicznego Wynalazku."
     },
     {
      "id": "p168-l16-4-1",
      "name": "+2 PU do wydania na zdolności z Księgi Technologii lub Inżynierii Ogólnej",
      "text": "+2 PU do wydania na zdolności z Księgi Technologii lub Inżynierii Ogólnej"
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p168-l21-5-0",
      "name": "Cudo Techniki",
      "text": "Cudo Techniki – możesz skonstruować Mecha, do którego jesteś w stanie wsiadać. Koszt to 15 żelaza, części o wartości 10 złota, 3 Kryształy Magiczne oraz 3 Punkty Przygotowania. Konstrukcja Mecha zajmuje 24h (można podzielić na max. 3 razy)."
     }
    ]
   }
  ]
 },
 "Mag|Arkaniczny Animator": {
  "name": "Arkaniczny Animator",
  "page": 169,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p169-l1-0-0",
      "name": "Ożywienie przedmiotu",
      "text": "Ożywienie przedmiotu – możesz nadać umysł przedmiotowi, który go nie posiada. Może Ci służyć według tabeli, jednak przedmiot nie posiada i nie zachowuje wspomnień. Możesz ożywić przedmiot Bardzo Mały, od poziomu 5 – Mały, poziomu 10 – Średni, poziomu 15 – Duży, poziomu 20 – Bardzo Duży. Rytuał trwa godzinę. Możesz nadać świadomość 1 przedmiotowi na raz – po nadaniu świadomości innemu przedmiotowi, poprzedni ją traci."
     },
     {
      "id": "p169-l1-0-1",
      "name": "Mag materii",
      "text": "Mag materii – Rozpoczynasz grę ze zdolnościami „Zaklinanie”, „Telekineza”, „Lewitacja” i „Naprawa”."
     }
    ]
   },
   {
    "id": "l6-1",
    "level": 6,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p169-l6-1-0",
      "name": "W mnogości siła",
      "text": "W mnogości siła – możesz użyć „Ożywienia Przedmiotu” na 2 przedmiotach jednocześnie, jednak ich szanse na wszystkie akcje są przepołowione."
     },
     {
      "id": "p169-l6-1-1",
      "name": "Telekinetyczny Rzut",
      "text": "Telekinetyczny Rzut – magicznie rzucasz luźnym, lub ożywionym przez Ciebie przedmiotem w okolicy z ogromną prędkością. Przy trafieniu krytycznym luźnym przedmiotem, staje się ożywiony [na 4 tury, niezależnie od ograniczenia Ożywionych Przedmiotów]. Przy trafieniu krytycznym ożywionym przedmiotem, wywołuje Ogłuszenie (0) celu. [Typ: pocisk; Koszt: 2 Energii; Obrażenia: 1d10+1/10 INT; Czas rzucania: 1 tura; Szansa: UM+10]"
     }
    ]
   },
   {
    "id": "l12-2",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p169-l12-2-0",
      "name": "Ożywiona zbroja",
      "text": "Ożywiona zbroja – możesz ożywić dowolny zestaw zbroi (głowa, tułów, ręce, nogi; dowolny typ) w Ożywioną Zbroję, która będzie walczyć u twojego boku."
     },
     {
      "id": "p169-l12-2-1",
      "name": "Telekinetyczne Ostrza",
      "text": "Telekinetyczne Ostrza – umożliwia korzystanie z 2 broni jednoręcznych do walki wręcz, bez użycia rąk. Szansa na taki atak równa jest (WS+INT/2)+MBB, a obrażenia to 1d6+1/20 INT. Po skutecznym ataku taką bronią, możesz wyprowadzić kolejny, darmowy atak. [raz na turę]. Mag korzysta z efektów Zaklęć obecnych na broniach."
     }
    ]
   },
   {
    "id": "l17-3",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p169-l17-3-0",
      "name": "Bełkoczące Księgi",
      "text": "Bełkoczące Księgi – otrzymujesz zdolność „Zwój Ochrony Lokacji” z Księgi Inskrypcji. Możesz zakląć Zwoje zdolnościami Kręgu II. Możesz połączyć 4 zwoje w Bełkoczącą Księgę, która zna wszystkie zdolności Zwojów i może używać ich wymiennie. Dodatkowo potrafi poruszać się i mówić… najczęściej w najmniej odpowiednim momencie."
     }
    ]
   },
   {
    "id": "l21-4",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p169-l21-4-0",
      "name": "Burza materii",
      "text": "Burza materii – mag wzbudza wszystkie przedmioty na obszarze, rozpętując chaos. Istoty znajdujące się w burzy dostają karę -10 do wszystkich akcji, a na koniec tury otrzymują obrażenia. Burza liczy się jako trudny teren. Każdy przedmiot ożywiony przez Maga jest odporny na te efekty, ponadto w obrębie burzy otrzymuje bonus +10 do wszystkich akcji, może wykonać darmową akcję „Ruch” raz na turę, oraz zwiększa obrażenia burzy o 1 [max 4]. Można użyć raz na godzinę. [typ: natychmiastowe, obszarowe (5), efekt powtórny (3); obrażenia: 1d12+1/10 INT; Koszt: 6 Energii, Zasięg: 10j.; Czas rzucania: 1 tura]"
     }
    ]
   }
  ]
 },
 "Mag|Zaklinacz Bojowy": {
  "name": "Zaklinacz Bojowy",
  "page": 170,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p170-l1-0-0",
      "name": "Zaklinanie Bojowe",
      "text": "Zaklinanie Bojowe – na początku walki, możesz objąć elementy pancerza jednego sojusznika (nie siebie) jednym typem poznanego Zaklęcia z Księgi Zaklinania. Użycie Zaklęcia Kręgu II i III zawiera w sobie również ulepszenia wcześniejszych kręgów danego rodzaju. Zaklinanie Bojowe kosztuje 4 Energii i 1 Punkt Przygotowania, nie posiada standardowego kosztu, czasu nakładania ani wymagań, ale znika po minucie poza walką. Można użyć Zaklinania Bojowego na standardowo zaklętym ekwipunku bez utraty pierwotnych wzmocnień."
     },
     {
      "id": "p170-l1-0-1",
      "name": "Rozpoczynasz grę ze zdolnością „Zaklinanie” z Księgi Magii Uniwersalnej.",
      "text": "Rozpoczynasz grę ze zdolnością „Zaklinanie” z Księgi Magii Uniwersalnej."
     },
     {
      "id": "p170-l1-0-2",
      "name": "Mistyk",
      "text": "Mistyk – za każdy wykupiony poziom „Mistycyzmu” otrzymujesz 1 PU do wydania na zdolności z Księgi Zaklinania, +1 INT oraz +2 UM."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p170-l4-1-0",
      "name": "Tajemna Doskonałość",
      "text": "Tajemna Doskonałość – roztaczasz wokół siebie magiczną aurę. Wszyscy sojusznicy Zaklinacza w promieniu 5j. od niego otrzymują +5 INT."
     },
     {
      "id": "p170-l4-1-1",
      "name": "Runiczne Gniazda",
      "text": "Runiczne Gniazda – możesz zaklinać pancerz na tułów dwoma różnymi rodzajami Zaklęć, bez niszczenia pierwotnego efektu. Drugie Zaklęcie nie może być ulepszane zaklęciami z wyższych kręgów, nie liczy się również do limitu Zaklęć z Zaklinania Bojowego."
     },
     {
      "id": "p170-l4-1-2",
      "name": "Magiczny Splot",
      "text": "Magiczny Splot – po użyciu Zaklinania Bojowego, możesz dodatkowo użyć 4 Energii i uwspólnić zasoby Energii twoje i celu. Oboje korzystacie ze wspólnej puli sumy waszych Energii. Nie można użyć na celu, który nie korzysta z Energii."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p170-l9-2-0",
      "name": "Pieczęć Ognia",
      "text": "Pieczęć Ognia – po użyciu zdolności z Księgi Ognia, otrzymujesz ładunek Pieczęci. Możesz zużyć 5 Pieczęci jako akcja darmowa, by zadać wszystkim wrogom w rozbłysku wokół celu twojego Zaklinania Bojowego 1d4+2 obrażeń natychmiastowych przebijających."
     },
     {
      "id": "p170-l9-2-1",
      "name": "Pieczęć Lodu",
      "text": "Pieczęć Lodu – po użyciu zdolności z Księgi Lodu, otrzymujesz ładunek Pieczęci. Możesz zużyć 5 Pieczęci jako akcja darmowa, by spowolnić [2,1] wszystkich wrogów w zasięgu 4j. wokół celu Zaklinania Bojowego."
     },
     {
      "id": "p170-l9-2-2",
      "name": "Pieczęć Tajemna",
      "text": "Pieczęć Tajemna – po użyciu zdolności z Księgi Mocy Tajemnych, otrzymujesz ładunek Pieczęci. Możesz zużyć 5 Pieczęci jako akcja darmowa, by przywrócić sobie oraz celowi twojego Zaklinania Bojowego 1d4 Energii."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p170-l12-3-0",
      "name": "Zaklęcie ofensywne",
      "text": "Zaklęcie ofensywne – możesz dopłacić 3 Energii, by Zaklinanie Bojowe nałożyło na cel efekt, który będzie zwiększał obrażenia celu o 1."
     },
     {
      "id": "p170-l12-3-1",
      "name": "Zaklęcie defensywne",
      "text": "Zaklęcie defensywne – możesz dopłacić 3 Energii, by Zaklinanie Bojowe zwiększyło Pancerz celu o 1."
     },
     {
      "id": "p170-l12-3-2",
      "name": "Zaklęcie leczące",
      "text": "Zaklęcie leczące – możesz dopłacić 3 Energii, by Zaklinanie Bojowe nałożyło na cel efekt, który będzie przywracał mu na koniec każdej tury 1d4-1 Życia."
     },
     {
      "id": "p170-l12-3-3",
      "name": "Zaklęcie rozszerzone",
      "text": "Zaklęcie rozszerzone - możesz dopłacić 3 Energii, by Zaklinanie Bojowe objęło również bronie celu ."
     }
    ]
   },
   {
    "id": "l16-4",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p170-l16-4-0",
      "name": "Transmogryfikacja",
      "text": "Transmogryfikacja – zyskujesz dostęp do potężnej magii, mogącej drastycznie zmieniać wygląd przedmiotów, za koszt pyłu lub kryształów magicznych, według tabeli."
     },
     {
      "id": "p170-l16-4-1",
      "name": "Przekuwanie",
      "text": "Przekuwanie – możesz zmieniać bonus przedmiotu do wybranej statystyki na wybraną dowolną statystykę (poza WS i BS), o wartości zmniejszonej o 1. Zmiana jednej statystyki wymaga 30 minut pracy i 1 j. Pyłu Magicznego."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p170-l21-5-0",
      "name": "Wybuch Zaklęć",
      "text": "Wybuch Zaklęć – cel Zaklinania Bojowego może wysadzić Zaklęcia, tracąc bonusy z Zaklinania Bojowego, by zadać 1d4+1 obrażeń magicznych w rozbłysku za każdy zaklęty przedmiot. [0,5 tury, akcja pewna typu „inne”]"
     },
     {
      "id": "p170-l21-5-1",
      "name": "Symulakrum",
      "text": "Symulakrum – cel twojego Zaklinania Bojowego może korzystać z dwóch wybranych, wykupionych przez Ciebie zdolności pasywnych."
     },
     {
      "id": "p170-l21-5-2",
      "name": "Ulepszone Zaklinanie Bojowe",
      "text": "Ulepszone Zaklinanie Bojowe – możesz wybrać dodatkowy cel Zaklinania Bojowego na początku walki, za dopłatą 3 Energii."
     }
    ]
   }
  ]
 },
 "Mag|Piromanta": {
  "name": "Piromanta",
  "page": 171,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p171-l1-0-0",
      "name": "Mag wszelkiego ognia",
      "text": "Mag wszelkiego ognia – daje Magowi dostęp do księgi Ognia Szamana, traci jednak dostęp do zdolności z Księgi Mrozu. Wykupując zdolność z Księgi Ognia Maga, otrzymujesz zdolność o analogicznej nazwie z księgi Szamana (oraz „Pocisk Ognia” i „Uderzenie Dzikich Płomieni” podczas wykupienia „Kuli Ognia” i „Uderzenia Płomieni”). Zdolności pasywne z Ksiąg Ognia [zarówno Szamana i Maga] wpływają na zdolności z obu tych ksiąg."
     },
     {
      "id": "p171-l1-0-1",
      "name": "Aura Ciepła",
      "text": "Aura Ciepła – piromanta oraz istoty które pozostają w zasięgu 5 j. od niego, wykonują rzuty na oparcie się zimnemu klimatowi dwukrotnie i wybierają lepszy wynik."
     },
     {
      "id": "p171-l1-0-2",
      "name": "+3 INT",
      "text": "+3 INT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p171-l4-1-0",
      "name": "Ogień Porządku",
      "text": "Ogień Porządku – co trzecie rzucenie zdolności z Księgi Magii Tajemnej sprawia, że kolejna zdolność z Księgi Ognia Szamana będzie skrócona o 0,5 tury, pewna i natychmiastowa."
     },
     {
      "id": "p171-l4-1-1",
      "name": "Ogień Dzikości",
      "text": "Ogień Dzikości – co trzecie rzucenie zdolności z Księgi Ognia Maga, sprawia, że kolejna zdolność z Księgi Ognia Szamana będzie miała +10% szansy na trafienie krytyczne, rzuty na obrażenia wykonujesz dwukrotnie i wybierasz lepszy wynik, a limit dodatkowych kostek za maksymalne obrażenia zwiększa się do 3."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p171-l8-2-0",
      "name": "Różdżki płomieni",
      "text": "Różdżki płomieni – strzały różdżki, na potrzeby bonusów liczą się jako zdolność z księgi Ognia (zachowując typ „strzał”). Zwiększa obrażenia różdżek do 1d8+1/20 INT."
     },
     {
      "id": "p171-l8-2-1",
      "name": "Zarzewie",
      "text": "Zarzewie – akcja \"Skupienie\" zajmuje teraz 0,5 tury i powoduje, że przy rzucie na obrażenia kolejnej zdolności, wyrzucenie maksymalnej wartości pozwala dorzucić kolejną taką kostkę (raz na zdolność). Jeśli ta zdolność miałaby już ten efekt, zwiększa zakres aktywacji tego efektu o wynik o 1 niższy."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p171-l13-3-0",
      "name": "Żar z wnętrza",
      "text": "Żar z wnętrza – jeśli na kostce [1d4] \"Wypalenia Ran\" wypadnie 4, dorzuć kolejne 1d4 [maksymalnie raz]. Podczas aktywacji bonusu z poziomu 4 tej ścieżki, możesz użyć \"Wypalenia Ran\" jako akcji darmowej."
     },
     {
      "id": "p171-l13-3-1",
      "name": "Tajemne Inferno",
      "text": "Tajemne Inferno – przy trafieniu krytycznym „Tajemnym Wybuchem” lub „Tajemną Eksplozją” zmniejszasz Odporność Na Magię celu o 1/20 INT i podpalasz go, zadając 1+1/20 INT obrażeń prawdziwych na początku jego 2 kolejnych tur."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p171-l17-4-0",
      "name": "Przebudzenie Feniksa",
      "text": "Przebudzenie Feniksa – jeśli twoje życie miałoby spaść do 0 lub niżej, ustawione zostaje na 1d10+1/10 INT, a jeśli to istota zadała obrażenia, zostaje objęta \"Podpaleniem\" [bez kosztów]. Efekt może aktywować się raz dziennie."
     },
     {
      "id": "p171-l17-4-1",
      "name": "Rozgrzanie broni",
      "text": "Rozgrzanie broni – możesz objąć \"Ognistym Ciosem\" lub \"Orężem Ognistego Języka\" również wybranego sojusznika w zasięgu 10 j. Przy rzucie na inicjatywę, możesz objąć wybraną istotę w zasięgu jedną z tych zdolności jako akcja darmowa."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p171-l22-5-0",
      "name": "Pełnia Piromancji",
      "text": "Pełnia Piromancji – otrzymujesz dostęp do Kręgu III Ognia Szamana. Aktywacja bonusu z Poziomu 4 tej ścieżki przywraca 3 Energii."
     },
     {
      "id": "p171-l22-5-1",
      "name": "Furia Żywiołu Ognia",
      "text": "Furia Żywiołu Ognia – otrzymujesz talent „Wstrząs Lawy” z poziomu 5 Szamana. Koszt PU zdolności „Wulkan” zmniejszony jest o 1/15 INT, a Punkty Przygotowania postaci podczas rytuały mogą wynieść wartości ujemne – wówczas Piromanta w kolejnych dniach po wypoczynku, zamiast regenerować się do pełni zasobu, dodaje wartość maksymalnych Punktów przygotowania do obecnej wartości."
     }
    ]
   }
  ]
 },
 "Mag|Wędrujący w czasie": {
  "name": "Wędrujący w czasie",
  "page": 172,
  "className": "Mag",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p172-l1-0-0",
      "name": "Chronomancja",
      "text": "Chronomancja – otrzymujesz „Zaklęcie Spowalniające” z Księgi Mocy Tajemnych Maga. Możesz używać tej zdolności w sposoby alternatywne według tabeli. Każdy sposób użycia dzieli czas odnowienia zdolności."
     },
     {
      "id": "p172-l1-0-1",
      "name": "Skradziony czas",
      "text": "Skradziony czas – otrzymujesz zasób Piasków Czasu (PC), który pozwala Ci używać zdolności zdobywanej w tej ścieżce. Możesz posiadać maksymalnie 4 PC. Generujesz 1 PC za każdym razem gdy użyjesz „Zaklęcia Spowalniającego” lub Punktu Przeznaczenia [Tryb Heroiczny zapewnia 2 PC]. Możesz użyć 4 PC, by kolejne użycie „Zaklęcia Spowalniającego” stało się akcją darmową."
     },
     {
      "id": "p172-l1-0-2",
      "name": "+5% współczynnik doświadczenia, +1 Punkt Przeznaczenia",
      "text": "+5% współczynnik doświadczenia, +1 Punkt Przeznaczenia"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p172-l3-1-0",
      "name": "Wejrzenie w linie czasu",
      "text": "Wejrzenie w linie czasu – możesz użyć 1 PC, by podczas użycia kolejnego Punktu Przeznaczenia rzucić 2 razy i móc wybrać wynik."
     },
     {
      "id": "p172-l3-1-1",
      "name": "Zamrożony czas",
      "text": "Zamrożony czas – użycie „Lodowych Sopli” zapewnia 1 PC."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p172-l7-2-0",
      "name": "Przejście czasoprzestrzenne",
      "text": "Przejście czasoprzestrzenne – użycie „Błysku” w zakresie trafienia krytycznego zapewnia natychmiastowo 1 PC oraz 1d4 Życia i Energii."
     },
     {
      "id": "p172-l7-2-1",
      "name": "Cofnięcie",
      "text": "Cofnięcie – możesz wywołać ponowny rzut na reakcję celu. Rzut następuje po ujawnieniu efektu rzutu. Jest to darmowa reakcja, nie zużywa więc reakcji w turze. [typ: reakcja; koszt: 1 Energii + 1 PC; szansa: UM+10; zasięg: 10+1/10 INT]"
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p172-l12-3-0",
      "name": "Przewinięcie czasu",
      "text": "Przewinięcie czasu – dla wszystkich celów w zasięgu, natychmiastowo mijają 4 tury. Nikt nie może w ich czasie podjąć akcji, ale efekty w czasie, czasy odnowienia i inne efekty liczą się, tak, jakby upłynęły 4 tury. [typ: natychmiastowe; czas rzucania: 0,5 tury; koszt: 3 PC; zasięg: 10 j.; szansa: UM]"
     },
     {
      "id": "p172-l12-3-1",
      "name": "Temporalne Wizje",
      "text": "Temporalne Wizje – otrzymujesz dostęp do rytuału Brązowego smoczego stada z tabeli."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p172-l17-4-0",
      "name": "Nieoznaczoność",
      "text": "Nieoznaczoność – po wygenerowaniu PC, tworzysz 1 Lustrzane Odbicie [efekt ze zdolności „Specjalizacja w Iluzjach”]. Możesz do woli zamieniać się miejscami ze swoimi Lustrzanymi Odbiciami, jako darmowa akcja do użycia raz na turę, lub darmowa reakcja [w turze innych istot]."
     },
     {
      "id": "p172-l17-4-1",
      "name": "Zatrzymanie",
      "text": "Zatrzymanie – otrzymujesz nowe alternatywne użycie „Zaklęcia Spowalniającego” - wprowadzasz cel w stazę, przez co nie można obrać go jako cel dowolnych efektów, ale traci on swoją kolejną turę. Otrzymuje on w tym czasie 50% obrażeń. Koszt takiego użycia to 4 PC."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p172-l22-5-0",
      "name": "Ochrona przed paradoksem",
      "text": "Ochrona przed paradoksem – jeśli po użyciu Punktu Przeznaczenia nie osiągnąłeś sukcesu, możesz ponowić rzut. Efekt może aktywować się raz dziennie."
     },
     {
      "id": "p172-l22-5-1",
      "name": "Krok w wieczność",
      "text": "Krok w wieczność – podnosisz swój maksymalny poziom do 30. Poziomy po 25-tym poziomie zapewniają jedynie 1 PU. Na poziomie 30 możesz wybrać kolejny talent poziomu 25-tego. Przestajesz się starzeć i nie możesz umrzeć z przyczyn naturalnych."
     }
    ]
   }
  ]
 },
 "Majster|Gnomia Inżynieria": {
  "name": "Gnomia Inżynieria",
  "page": 173,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p173-l1-0-0",
      "name": "Optymalizacja i Bezpieczeństwo",
      "text": "Optymalizacja i Bezpieczeństwo – rzuty w zakresie 92-95 nie kończą się zawsze pewną porażką. Rzuty granatami w zakresie 96-100 nie kończą się ich wybuchem w ręku, a zamiast tego dezaktywacją granatu i jego utratą."
     },
     {
      "id": "p173-l1-0-1",
      "name": "Dopracowana technologia",
      "text": "Dopracowana technologia – postać otrzymuje bonus do „Majsterkowania” o wartości +1/5 INT."
     },
     {
      "id": "p173-l1-0-2",
      "name": "+3 INT, +1 Punkt Przygotowania",
      "text": "+3 INT, +1 Punkt Przygotowania"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p173-l4-1-0",
      "name": "Perfekcjonizm",
      "text": "Perfekcjonizm – ilekroć postać wykonuje rzut na sukces i osiąga przynajmniej 5 stopni sukcesu, zyskuje ładunek „Perfekcjonizmu” [można posiadać maksymalnie 1/10 INT ładunków]. Kiedy postać nie zdaje rzutu na sukces, może poświęcić wszystkie zebrane przez siebie ładunki, by zapewnić sobie bonus do szans tego rzutu o wartości 3 x liczba ładunków, potencjalnie zmieniając porażkę na sukces. Na początku każdego dnia postać traci połowę posiadanych ładunków „Perfekcjonizmu”."
     },
     {
      "id": "p173-l4-1-1",
      "name": "+2 PU do wykorzystania na projekty z Księgi Technologii",
      "text": "+2 PU do wykorzystania na projekty z Księgi Technologii"
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p173-l9-2-0",
      "name": "Doskonała Naprawa",
      "text": "Doskonała Naprawa – kiedy postać używa zdolności „Naprawa Metalu” może poświęcić dodatkowe 2 punkty Energii i 1 ładunek „Perfekcjonizmu”, by zapewnić celowi na czas trwania bonus +5 do szans na sukces akcji, jak również +2% szansy na trafienie krytyczne."
     },
     {
      "id": "p173-l9-2-1",
      "name": "Perfekcyjna Symetria",
      "text": "Perfekcyjna Symetria – ilekroć postać wykonując rzut na sukces osiagnie wartość: 11, 22, 33, 44, 55, 66, 77, 88 lub 99, zyskuje ona +1 ładunek „Perfekcjonizmu” (niezależnie od osiagnięcia sukcesu lub porażki na tym teście)."
     },
     {
      "id": "p173-l9-2-2",
      "name": "Wewnętrzna Optymalizacja",
      "text": "Wewnętrzna Optymalizacja – dzięki mechanicznym wszczepom postać otrzymuje bonus o wartości +2 do wybranej Cechy, jak również bonus o wartości +1 do dwóch innych wybranych Cech."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego]:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p173-l13-3-0",
      "name": "Wzorowe pozycjonowanie [„Specjalizacja: Rozbiórka”]",
      "text": "Wzorowe pozycjonowanie [„Specjalizacja: Rozbiórka”] – po wykonaniu strzału podstawowego w zakresie krytycznego postać może wykonać akcję „Ruch” jako akcję darmową."
     },
     {
      "id": "p173-l13-3-1",
      "name": "Dedykowany Medyk [„Specjalizacja: Wsparcie”]",
      "text": "Dedykowany Medyk [„Specjalizacja: Wsparcie”] – zwiększa wartość leczenia „Mechanizm: Stacja Uzdrawiająca” o +1, a szansa na aktywację efektu leczenia wzrasta o +5%."
     },
     {
      "id": "p173-l13-3-2",
      "name": "Doskonała Zbroja [„Specjalizacja: Fortyfikacja”]",
      "text": "Doskonała Zbroja [„Specjalizacja: Fortyfikacja”] – Mechanizm wytworzony zdolnością „Projekt: Mech-Plecak” zapewnia użytkownikowi dodatkowo +1 punkt Pancerza. Osłona zapewniana przez „Awanse” tej zdolności jest silniejsza o +5 punktów."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p173-l17-4-0",
      "name": "Gadżet na każdą okazję",
      "text": "Gadżet na każdą okazję – raz na turę, kiedy postać jest celem akcji ofensywnej typu „pocisk”, „strzał” lub „atak”, może wykonać darmową reakcję o koszcie 1 punktu Energii i 1 j. Złomu, a o szansie na sukces równą „Majsterkowaniu” z karą -20. Jeśli zda, nie otrzymuje obrażeń od akcji ofensywnej."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p173-l21-5-0",
      "name": "Mistrz Technologii (zadanie)",
      "text": "Mistrz Technologii (zadanie) Zadanie (!): Posiadaj 40 punktów Inteligencji i Zręczności (nie licząc ekwipunku). Nagroda (?): Zyskujesz dostęp do zdolności Kręgu 3-ciego ze wszystkich Ksiąg Majstra, jak również 8 PU do wykorzystania na zdolności z Ksiąg Majstra. Postać nie otrzymuje dodatkowych bonusów poziomu 13-tego z tej Ścieżki."
     }
    ]
   }
  ]
 },
 "Majster|Goblińska Inżynieria": {
  "name": "Goblińska Inżynieria",
  "page": 174,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p174-l1-0-0",
      "name": "Szybko i tanio",
      "text": "Szybko i tanio – czas wytwarzania projektów z Księgi Technologii i z Ksiąg Majstra spada o 1/4, a koszt „części” jest mniejszy o 1/3."
     },
     {
      "id": "p174-l1-0-1",
      "name": "Niestabilny sprzęt",
      "text": "Niestabilny sprzęt – kiedy korzystasz ze zdolności z Ksiąg Majstra lub używasz wykonanych przez siebie przedmiotów z Księgi Technologii, rzut w zakresie 96-100 wywołuje otrzymanie 1d4+1 punktów obrażeń prawdziwych [obok ewentualnego efektu z Tabeli Pecha]."
     },
     {
      "id": "p174-l1-0-2",
      "name": "Otrzymujesz umiejętność „Targowanie (1)”.",
      "text": "Otrzymujesz umiejętność „Targowanie (1)”."
     },
     {
      "id": "p174-l1-0-3",
      "name": "+2 AGY, +2 CHA",
      "text": "+2 AGY, +2 CHA"
     }
    ]
   },
   {
    "id": "l5-1",
    "level": 5,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p174-l5-1-0",
      "name": "Wybuch niezbyt kontrolowany",
      "text": "Wybuch niezbyt kontrolowany – „Granat” i „Boom-Bot” wybuchają teraz w ręce przy rzucie w zakresie 92-100 (zamiast 96-100). Kiedy Granat lub Boom-Bot wybuchną postaci w rękach, zyskuje ona 0,5 tury w tej turze i odzyskuje 2d4 Energii."
     },
     {
      "id": "p174-l5-1-1",
      "name": "Goblińska Alchemia",
      "text": "Goblińska Alchemia – postać zyskuje dostęp do pierwszego kręgu Księgi Tajemnic Alchemicznych i zdolność „Herbalizm” z tej Księgi. Na poziomie 15-tym otrzymuje dostęp do drugiego kręgu tej Księgi, jak również +2 PU do wykorzystania w jej obrębie."
     },
     {
      "id": "p174-l5-1-2",
      "name": "Ubezpieczenie od nieszczęśliwych wypadków",
      "text": "Ubezpieczenie od nieszczęśliwych wypadków – postać i jej sojusznicy zyskują o 1 punkt obrażeń mniej od wybuchów sprzętu Inżyniera czy w inny sposób wywołanych przez jego efekty i zdolności. Raz na dzień postać może wykonać test na „Targowanie” z karą -30 – jeśli zda, Ubezpieczyciel wypłaca mu 5+poziom srebrnych monet. Szansa na sukces testu wzrasta o +10 za każdą otrzymaną w ciągu dnia instancję obrażeń własnych."
     },
     {
      "id": "p174-l5-1-3",
      "name": "Doświadczony pracownik Kartelu",
      "text": "Doświadczony pracownik Kartelu – postać może wybrać dodatkowy talent poziomu 5-tego."
     }
    ]
   },
   {
    "id": "l10-2",
    "level": 10,
    "intro": "Otrzymujesz 1 z poniższych [w zależności od wybranego talentu specjalizacji poziomu 10-tego]:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p174-l10-2-0",
      "name": "Tanie wyburzanie [„Specjalizacja: Rozbiórka”]",
      "text": "Tanie wyburzanie [„Specjalizacja: Rozbiórka”] – obrażenia twoich granatów i bomb rosną o +1. Otrzymujesz zdolność „Ładunek Improwizowany” – przy użyciu zdolność wytwarza 1 dodatkowy granat, a szansa na jej sukces rośnie o +10."
     },
     {
      "id": "p174-l10-2-1",
      "name": "Najszybsze rakiety [„Specjalizacja: Wsparcie”]",
      "text": "Najszybsze rakiety [„Specjalizacja: Wsparcie”] – postać zyskuje zdolność „Doczepy Rakietowe” (jeśli ją posiada, refunduje 2 PU). Kiedy postać używa tej zdolności może wybrać, by za koszt 2 dodatkowych punktów Energii użyć mocniejszych rakiet – cel może natychmiastowo za darmową reakcję użyć akcji „Bieg” lub „Szarża” (zamiast „Ruch”), a bonus do zasięgów ruchu wzrasta do +2/+3/+4. Mocniejsze rakiety są mniej stabilne – po upływie 2 tury wybuchają, zadając celowi zdolności obrażenia prawdziwe o wartości 2d4+4 [Ogień]."
     },
     {
      "id": "p174-l10-2-2",
      "name": "Złomowa Zbroja [„Specjalizacja: Fortyfikacja”]",
      "text": "Złomowa Zbroja [„Specjalizacja: Fortyfikacja”] – postać otrzymuje zdolność „Projekt: Mech-Plecak”. Koszt wytworzenia tego projektu spada do 2 j. Złomu, a czas budowy o 1 godzinę (kumuluje się z innymi efektami). Począwszy od poziomu 14-tego, kiedy Mech-Plecak zostaje zniszczony, Majster może wystrzelić w 1+1/20 INT wrogów w zasięgu do 3+1/10 INT j. pociski (szansa na trafienie pewne), które zadadzą 1d6+1/20 INT obrażeń przebijających."
     }
    ]
   },
   {
    "id": "l16-3",
    "level": 16,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p174-l16-3-0",
      "name": "Nagrzanie",
      "text": "Nagrzanie – na początku tury postać może zapłacić 1 punkt Kondycji, by zyskać bonus +1/+1/+3 do zasięgu ruchów, a także zregenerować 1d4 Energii. Na koniec tury postać otrzymuje 1d4+1 punktów obrażeń prawdziwych [Ogień]."
     }
    ]
   },
   {
    "id": "l23-4",
    "level": 23,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p174-l23-4-0",
      "name": "Teoria Wielkiego Wybuchu",
      "text": "Teoria Wielkiego Wybuchu – postać tworzy ostateczny granat [czas wytworzenia: 0,5 tury; koszt: 5 Energii, 1 Lepszy Złom]. Wygląda i działa tak samo jak Projekt: Granat, jednak jego obrażenia i pole rażenia są równe tym zadawanym przez Bombę Miedziową. Kiedy postać chce rzucić tym granatem, wykonuje rzut 1d100 dwukrotnie i wybiera gorszy wynik. Granat ten jest niestabilny – może być przechowywany jedynie przez okres INT+10 minut – po tym czasie wybucha."
     }
    ]
   }
  ]
 },
 "Majster|Krasnoludzka Inżynieria": {
  "name": "Krasnoludzka Inżynieria",
  "page": 175,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p175-l1-0-0",
      "name": "Dary Kuźni",
      "text": "Dary Kuźni – masz możliwość wzmocnienia przedmiotów swoich i sojuszników (według tabeli). Kiedy Majster awansuje na kolejny poziom, ma możliwość wymiany jednego znanego Wzmocnienia na inne dostępne. Wzmocnienie przedmiotu wymaga przebywania w Kuźni przez określony czas [podany przy opisie wzmocnienia]. Otrzymuje dodatkowo wzmocnienie „Kowal”, które nie wlicza się do limitu z tabeli. Nie można wielokrotnie wzmocnić jednego przedmiotu."
     },
     {
      "id": "p175-l1-0-1",
      "name": "Wyliczona Stabilność",
      "text": "Wyliczona Stabilność – obrażenia zadawane zdolnościami z ksiąg Majstra oraz „Projektami” z Księgi Technologii są zmniejszone o 1. Jednocześnie zwiększa ich szansę na sukces i aktywację o 10. Ignorujesz negatywne efekty przy rzutach 99 i 100."
     },
     {
      "id": "p175-l1-0-2",
      "name": "+2 STR, +2 PER",
      "text": "+2 STR, +2 PER"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p175-l3-1-0",
      "name": "Rozwijające odkrycia",
      "text": "Rozwijające odkrycia – odnalezienie przedmiotu rzadkości \"Artefakt\" lub wyższej, albo związanego z historią istot wykutych przez tytanów, zapewnia +25 doświadczenia [max 1 raz na sesję]."
     },
     {
      "id": "p175-l3-1-1",
      "name": "Metalurg",
      "text": "Metalurg – elementy pancerza objęte Wzmocnieniami Kuźni otrzymują +0,25 Pancerza. Otrzymujesz zdolność „Znawca Metali” z Księgi Technologii."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p175-l7-2-0",
      "name": "Specjalizacja: Broń palna",
      "text": "Specjalizacja: Broń palna – efekt dodatkowy broni palnej (z Suplementu Przedmiotów) nie zabiera dodatkowej amunicji i zadaje podwójne obrażenia."
     },
     {
      "id": "p175-l7-2-1",
      "name": "Specjalizacja: Broń biała",
      "text": "Specjalizacja: Broń biała – zwiększa szansę na trafienie krytyczne podczas ataku bronią do walki wręcz o 3%. „Cios Techniczny” w zakresie trafienia krytycznego zadaje dodatkowo +1/15 PER obrażeń."
     },
     {
      "id": "p175-l7-2-2",
      "name": "Specjalizacja: Materiały wybuchowe",
      "text": "Specjalizacja: Materiały wybuchowe – przy niepowodzeniu na rzut granatem, upada on o 1j. bliżej celu."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p175-l13-3-0",
      "name": "Rozkładane Barykowadło",
      "text": "Rozkładane Barykowadło – „Projekt: Rozkładana Barykada” może służyć jako kowadło i liczy się (na potrzeby tworzenia Wzmocnień) jako kuźnia. Życie twoich barykad wzrasta o 15."
     },
     {
      "id": "p175-l13-3-1",
      "name": "„Na Moździerze!”",
      "text": "„Na Moździerze!” – otrzymujesz Wzmocnienie „Modyfikacja: Moździerz”, które nie wlicza się do limitu z tabeli. Możesz zmodyfikować tak dowolną dwuręczną broń palną, jednak tylko Ty możesz z niej korzystać. Możesz użyć granatu podczas strzału podstawowego z moździerza."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p175-l17-4-0",
      "name": "Siła prochu",
      "text": "Siła prochu – trafienia krytyczne bronią palną powodują zmniejszenie kosztu Energii „Energii Naboju” i „Genialnego Strzału” o 1."
     },
     {
      "id": "p175-l17-4-1",
      "name": "Rozgrzane Tłoki",
      "text": "Rozgrzane Tłoki – każda aktywacja „Mechanizmu: Stacji” zwiększa szansę na aktywację wszystkich „Mechanizmów: Stacji” w zasięgu 5 j. od aktywowanej stacji o 5. Kumuluje się do 2 razy."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p175-l22-5-0",
      "name": "Krasnoludzkie wynalazki",
      "text": "Krasnoludzkie wynalazki – możesz stworzyć Golema Kuźni, Żyrokopter i Czołg Parowy. Stworzenie każdego z nich zajmuje 12 godzin i wymaga surowców o koszcie 15 złotych monet. Możesz jednocześnie kontrolować 1 Golema Kuźni."
     }
    ]
   }
  ]
 },
 "Majster|Inżynieria Draenei": {
  "name": "Inżynieria Draenei",
  "page": 176,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p176-l1-0-0",
      "name": "Krystaliczna technologia",
      "text": "Krystaliczna technologia – trzon technologii Draenei oparty jest na specjalnych kryształach – redukuje masę „Złomu” i „Lepszego Złomu” do 0,05 j. Wszystkie „Mechanizmy: Stacje” Majstra zyskują +1/8 SPT punktów Życia, jak również +2% szansy na sukces aktywację efektu za każdy poziom umiejętności „Mistycyzm”."
     },
     {
      "id": "p176-l1-0-1",
      "name": "Otrzymujesz umiejętność „Mistycyzm (1)”.",
      "text": "Otrzymujesz umiejętność „Mistycyzm (1)”."
     },
     {
      "id": "p176-l1-0-2",
      "name": "+2 AGY, +2 SPT",
      "text": "+2 AGY, +2 SPT"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p176-l3-1-0",
      "name": "Rzemiosło Argus",
      "text": "Rzemiosło Argus – postać zyskuje dostęp do Księgi Zaklinania. Postać otrzymuje zdolność „Odczarowanie”, jak również zyskuje 2 PU do wydania na zdolności z tej księgi. Ilekroć postać używa zdolności „Odczarowanie” może wykonać rzut na „Majsterkowanie” – jeśli zda, generuje dodatkowo +1 punkt Złomu."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p176-l7-2-0",
      "name": "Mechanizm: Stacja Teleportacji",
      "text": "Mechanizm: Stacja Teleportacji – postać tworzy stację, która ma 20 punktów Życia, 4 pancerza i rozmiar „średni”. Po upływie czasu działania przestaje ona działać, jednak samo urządzenie pozostaje na polu bitwy. Jeśli w ciągu walki nie została zniszczona, Majster odzyskuje 1 Złom. [Typ: przywołanie; Czas rzucania: 0,5 tury; Zasięg: 3 j.; Koszt: 4 Energii, 1 Złom ; Szansa: Majsterkowanie + 15; Czas działania: 5 tur]. Efekt stacji jest pasywny: każda postać na polu przyległym do stacji może poświęcić 0,5 tury, by przenieść się na wybrane wolne pole w zasięgu do 8+1/15 INT (Majstra) j.."
     },
     {
      "id": "p176-l7-2-1",
      "name": "Matryca Defensywna",
      "text": "Matryca Defensywna – Majster zyskuje +1 punkt Odporności na Magię. Majster i jego sojusznicy będący w zasięgu do 3 j. od „Mechanizów: Stacji” zyskują +1 punkt Odporności na Magię."
     },
     {
      "id": "p176-l7-2-2",
      "name": "Kunszt Exodaru",
      "text": "Kunszt Exodaru – szansa na „Majsterkowanie” postaci rośnie o +1/5 SPT. Bazowe obrażenia broni dzierżonej przez postać (o ile jest ona zaklęta efektem z Księgi Zaklinania) wzrastają o +1."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p176-l12-3-0",
      "name": "Generacja kryształów",
      "text": "Generacja kryształów – ilekroć postać używa zdolności „Odczarowanie” na „Artefakcie”, wytwarza dodatkowo 1 punkt Złomu, natomiast jeśli użyje go w celu zniszczenia „Reliktu” lub „Przedmiotu Legendarego”, wytwarza 1 punkt Lepszego Złomu."
     },
     {
      "id": "p176-l12-3-1",
      "name": "Mądrość Wygnanych",
      "text": "Mądrość Wygnanych – postać zyskuje dodatkową pulę PU równą 1/15 SPT, którą może przeznaczyć na projkety z Księgi Technologii. Postać może poświęcić 4 godziny i 1 Punkt Przygotowania, by zmienić wybrane w ramach tej puli projekty."
     },
     {
      "id": "p176-l12-3-2",
      "name": "Pielgrzymka przez Gwiazdy",
      "text": "Pielgrzymka przez Gwiazdy – Majster może poświęcić 1 minutę, by uszczelnić pancerz swój lub chętnego sojusznika, zapewniając mu własny zapas powietrza, który starcza na 1/10 INT godzin. Takie zabepieczenie chroni również przed większością ciśnień, pozwalając operować zarówno w ciemności kosmosu, jak i w głębinach oceanów."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p176-l18-4-0",
      "name": "Krystaliczna Sieć",
      "text": "Krystaliczna Sieć – wartość obrażeń, leczenia oraz osłon, które wywołuje Majster są zwiększone o +1 za każdy „Mechanizm: Stację” w zasięgu do 10 j. [bonus nie może przekroczyć 1/10 SPT Majstra]."
     },
     {
      "id": "p176-l18-4-1",
      "name": "Pieczęć Karaboru",
      "text": "Pieczęć Karaboru – postać zapewnia sojusznikom (posiadającym choć 1 element pancerza zaklęty przez Majstra) w zasięgu 10 j. bonus +1/15 SPT do otrzymywanego leczenia i osłon, a także +1 do zadawanych obrażeń. Efekt trwa do początku kolejnej tury Majstra. Jest to akcja darmowa, pewna, której można użyć raz na minutę."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p176-l22-5-0",
      "name": "Aktywacja Sieci Obronnej",
      "text": "Aktywacja Sieci Obronnej – postać przelewa zapasy energii we wszystkie swoje „Mechanizmy: Stacje” – w chwili użycia, a także na początku kolejnej tury z każdej ze Stacji zostanie wystrzelny w zajbliższego wroga (w zasięgu do 20 j.,) pocisk, który zada mu przy trafieniu 1d8+1/15 INT + 1/20 SPT obrażeń przebijających [Magia Tajemna]. Aktywacja efektu to pewna akcja darmowa, której użyć można raz na godzinę."
     }
    ]
   }
  ]
 },
 "Majster|Inżynieria Plagi": {
  "name": "Inżynieria Plagi",
  "page": 177,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p177-l1-0-0",
      "name": "Zwłomiarz",
      "text": "Zwłomiarz – zyskujesz dostęp do Zakazanej Księgi Nekromancji. Otrzymujesz zdolność „ Kolekcjoner Dusz” z tejże księgi. Tracisz dostęp do zdolności z Księgi Wsparcia."
     },
     {
      "id": "p177-l1-0-1",
      "name": "Makabryczne konstrukcje",
      "text": "Makabryczne konstrukcje – otrzymujesz zdolność „Recykling Golemów” (nawet jeśli nie spełniasz wymagań). Możesz używać tej zdolności na zwłokach, wykonując rzut na „Pierwszą Pomoc & Medycynę” zamiast „Mistycyzmu”."
     },
     {
      "id": "p177-l1-0-2",
      "name": "Eksperymentator",
      "text": "Eksperymentator – otrzymujesz „Pierwsza Pomoc & Medycyna (1 i 2). Twoje UM zwiększa się o 2 za każdy poziom „Pierwszej Pomocy & Medycyny” oraz „Majsterkowania”."
     },
     {
      "id": "p177-l1-0-3",
      "name": "+3 SPT, +5 Szaleństwa",
      "text": "+3 SPT, +5 Szaleństwa"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p177-l3-1-0",
      "name": "Aptekarz",
      "text": "Aptekarz – postać zyskuje dostęp do I i II kręgu Księgi Tajemnic Alchemicznych, oraz zdolności „Herbalizm” i „Prosta Trucizna” z tej Księgi. Trucizny z tej Księgi mogą zostać nałożona na bronie/amunicję, granaty i bomby, i działają po 4/8/12 turach."
     },
     {
      "id": "p177-l3-1-1",
      "name": "Miotacz Spreju",
      "text": "Miotacz Spreju – możesz zmodyfikować dwuręczną broń palną. Możesz użyć jej w sposób alternatywny, by zadała obrażenia natychmiastowe w stożku. Szansa na sukces tej akcji jest równa BS+MBS+10. Zajmuje ona 1 turę [akcja typu „Strzał”]. Załadowanie specjalnego specyfiku [wystarczającego na 1/10 INT użyć] do broni wymaga użycia 1 Punktu Przygotowania, składników o koszcie 5 srebra i 10 minut czasu."
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "Wybierz 2 z poniższych:",
    "choose": 2,
    "conditional": false,
    "perks": [
     {
      "id": "p177-l8-2-0",
      "name": "Znajomość Anatomii",
      "text": "Znajomość Anatomii – „Naprawa Metalu” może zostać użyta na dowolnym celu. Jeśli celem jest nieumarły, otrzymuje uzdrowienie ze zdolności."
     },
     {
      "id": "p177-l8-2-1",
      "name": "Gnijące części",
      "text": "Gnijące części – zdolności wykorzystujące Złom ze zwłok zadają +1 obrażeń, a mechanizmy z niego wytworzone liczą się jako jednostki organiczne."
     },
     {
      "id": "p177-l8-2-2",
      "name": "Pełne zużycie",
      "text": "Pełne zużycie – stworzenie „Ożywionych Zwłok” zapewnia 1 Złomu."
     },
     {
      "id": "p177-l8-2-3",
      "name": "Mięso armatnie",
      "text": "Mięso armatnie – możesz poświęcić przyzwanego przez Ciebie nieumarłego, by zaczął liczyć się jako „Projekt: Rozkładana Barykada”. Jest to akcja natychmiastowa, darmowa, o koszcie 1 Energii i szansie UM+10."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p177-l12-3-0",
      "name": "Rzeźnia na kołach",
      "text": "Rzeźnia na kołach – możesz stworzyć Wóz z Mięsem, maszynę do przechowywania i miotania zwłok. Wytworzenie wymaga części o koszcie 10 Złota, 1 Kryształu Magicznego i 6h czasu."
     },
     {
      "id": "p177-l12-3-1",
      "name": "Duma konstruktora",
      "text": "Duma konstruktora – jeśli na koniec tury kontrolujesz co najmniej 6 istot przywołanych /mechanizmów, otrzymujesz 1 Życia, Energii, Fragment Dusz, Kondycji, Osłony i Szaleństwa."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Otrzymujesz 1 z poniższych:",
    "choose": 0,
    "conditional": true,
    "perks": [
     {
      "id": "p177-l17-4-0",
      "name": "Konsyliarz [Aptekarz]",
      "text": "Konsyliarz [Aptekarz] – otrzymujesz dostęp do III kręgu Księgi Tajemnic Alchemicznych. Efektami niepożądanymi objęte zostają również cele mikstur miotanych. Przy rzutach 91-100 na efekty niepożądane, możesz wybrać by nastąpił efekt Ewolucji."
     },
     {
      "id": "p177-l17-4-1",
      "name": "Eradykacja [Miotacz Spreju]",
      "text": "Eradykacja [Miotacz Spreju] – użycie „Miotacza Spreju” aktywuje się ponownie na koniec twojej kolejnej tury [bez zużycia ładunku]. Obszar po ataku zostaje skażony. Przejście przez skażone pole lub zakończenie na nim tury zadaje 1d4 obrażeń prawdziwych (+1 za każde kolejne aktywowane pole w turze) i powoduje zniknięcie pola."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p177-l22-5-0",
      "name": "Zepsuta moralność",
      "text": "Zepsuta moralność – podnosi wartość Progu Obłędu o 25. Zmniejsza karę z „Obłędu” o połowę."
     },
     {
      "id": "p177-l22-5-1",
      "name": "Amalgamacja Zwłok",
      "text": "Amalgamacja Zwłok – możesz stworzyć istotę nieumarłą poziomu rycerskiego. Do ich utworzenia potrzebne jest 6 pobliskich zwłok [zwłoki istoty dużej liczą się za 2 średnie lub mniejsze], jak również 3 Punkty Przygotowania. Możesz kontrolować na raz jednego takiego nieumarłego."
     },
     {
      "id": "p177-l22-5-2",
      "name": "Naładowane Trupy",
      "text": "Naładowane Trupy – otrzymujesz zdolność „Protokół Szokowego Uzdrowienia”. Twoi nieumarli objęci zdolnością otrzymują +1/33 Szaleństwa do obrażeń w najbliższej turze i mogą wykonać natychmiastową akcję „Ruch”."
     }
    ]
   }
  ]
 },
 "Majster|Inżynieria Płonącego Legionu": {
  "name": "Inżynieria Płonącego Legionu",
  "page": 178,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p178-l1-0-0",
      "name": "Demoniczna Technologia",
      "text": "Demoniczna Technologia – zyskujesz dostęp do zdolności I Kręgu ksiąg Czarnoksiężnika i jego wybranego II kręgu. Otrzymujesz 2 PU na zdolności z tych ksiąg."
     },
     {
      "id": "p178-l1-0-1",
      "name": "Spaczone Silniki",
      "text": "Spaczone Silniki – wszystkie „Mechanizmy: Stacje” wytworzone przez majstra zasilane są niestabilną magią Fel. Przy ich zniszczeniu, wybuchają, zadając 1d8+1/20 INT natychmiastowych przebijających obrażeń w rozbłysku."
     },
     {
      "id": "p178-l1-0-2",
      "name": "Technologia z kosmosu",
      "text": "Technologia z kosmosu – otrzymujesz zdolność „Utworzenie Kryształów Komunikacji” z księgi Magii Uniwersalnej maga. Kryształy pokazują hologramy rozmówców oraz możliwa jest rozmowa w czasie rzeczywistym. Otrzymujesz „Sztuka Magiczna (1)” i +3 INT."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p178-l4-1-0",
      "name": "Bomby spaczenia",
      "text": "Bomby spaczenia – materiały wybuchowe postaci zadają obrażenia przebijające [Fel] oraz te które nią nie były, na potrzeby synergii, liczą się jako zdolność [pozostając typem akcji „Strzał”]."
     },
     {
      "id": "p178-l4-1-1",
      "name": "Mechaniczne protezy",
      "text": "Mechaniczne protezy – otrzymujesz „Projekt: Mechaniczna Ręka”. Przy jej budowie, możesz dopłacić 1 Złomu by liczyła się jako broń jednoręczna do walki w zwarciu o obrażeniach równych 1d8+1/20 INT i wybrać jeden z poniższych efektów:  Piła – zadanie obrażeń krytycznych powoduje redukcję Pancerza celu o 2 do końca twojej kolejnej tury [nie kumuluje się]. Nie jesteś w stanie trzymać przedmiotów tą ręką.  Chwytak – niweluje karę do umiejętności podstawowych, oraz zapewnia bonus +1/5 INT do „Kuglarstwa” i „Rękodzielnictwa”  Wiertło – twoje ataki zadają połowę obrażeń istocie za celem. Nie jesteś w stanie trzymać przedmiotów tą ręką."
     }
    ]
   },
   {
    "id": "l9-2",
    "level": 9,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p178-l9-2-0",
      "name": "Demoniczny Rozwój",
      "text": "Demoniczny Rozwój – otrzymujesz dostęp do zdolności II Kręgu pozostałych ksiąg Czarnoksiężnika. Możesz wykupić jedną zdolność z jednej z tych ksiąg za darmo."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p178-l13-3-0",
      "name": "Imp-lant stacji",
      "text": "Imp-lant stacji – twoje „Mechanizmy: Stacje” pilotowane są przez Żałosnego Impa, który może próbować wykonać swój strzał podstawowy podczas rzutu na aktywację Mechanizmu, lub dać bonus +10 do tejże aktywacji."
     },
     {
      "id": "p178-l13-3-1",
      "name": "Pomagier",
      "text": "Pomagier – otrzymujesz zdolność „Przywołanie Pomniejszego Demona”, z której możesz dodatkowo przyzwać Mo’Arga Inżyniera. Możesz przyzwać Impa Złomiarza [0,5 tury, 3 Energii, typ: przywołanie]. Mo’Arg skraca czas wykonywania twoich projektów o 25%, a Imp Złomiarz zapewnia dodatkowe 1 Złomu każdego dnia."
     }
    ]
   },
   {
    "id": "l18-4",
    "level": 18,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p178-l18-4-0",
      "name": "Portale kosmiczne",
      "text": "Portale kosmiczne – otrzymujesz dostęp do III kręgu księgi Zniszczenia Czarnoksiężnika oraz zdolność „Mroczny Portal” [nawet jeśli nie spełniasz wymagań]. Możesz zbudować portal, używając 4 Złomu i 2 godzin czasu – wówczas nie zatrzymuje bazowej regeneracji Energii i zostaje w miejscu postawienia bez limitu [przejście z drugiej strony dalej wstrzymuje bazową regenerację Energii i znika]. Portal ma 100 Życia i 3 Pancerza."
     },
     {
      "id": "p178-l18-4-1",
      "name": "Działo Spaczenia",
      "text": "Działo Spaczenia – otrzymujesz talent „Mechanizm: Stacja Automatycznego Ostrzału”. Stacja ta zadaje obrażenia magiczne [Fel] na obszarze 2x2 j. Nie otrzymujesz kolejnego talentu na poziomie 20-tym."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p178-l22-5-0",
      "name": "Technologiczny Szczyt Legionu",
      "text": "Technologiczny Szczyt Legionu – możesz skonstruować jedną z najstraszniejszych maszyn destrukcji Płonącego Legionu – Grabieżcę Spaczenia. Koszt to 20 żelaza, części o wartości 15 złota oraz Serce Magii. Konstrukcja zajmuje sumarycznie 48h. Dopóki Grabieżca jest aktywny, zmniejsza maksymalną Energię Majstra o 10."
     }
    ]
   }
  ]
 },
 "Majster|Tytaniczna Inżynieria": {
  "name": "Tytaniczna Inżynieria",
  "page": 179,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p179-l1-0-0",
      "name": "Konstrukcje z kamienia",
      "text": "Konstrukcje z kamienia – \"Mechanizmy: Stacje\" Majstra posiadają 1 Pancerza mniej, ale nie kosztują Złomu."
     },
     {
      "id": "p179-l1-0-1",
      "name": "Arkaniczne archiwum",
      "text": "Arkaniczne archiwum – każda ranga \"Wiedzy o Świecie\" i \"Mistycyzmu\" zwiększa szansę aktywacji \"Mechanizmów: Stacji\" o 1."
     },
     {
      "id": "p179-l1-0-2",
      "name": "Wyczucie żył magii",
      "text": "Wyczucie żył magii – zwiększa Ducha (SPT) i Inteligencję (INT) o 2. Rozpoczynasz z umiejętnością \"Wyczucie Aury (1)\"."
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p179-l4-1-0",
      "name": "Architekt rzeczywistości",
      "text": "Architekt rzeczywistości – otrzymujesz dostęp do księgi Mocy Tajemnych maga. Zyskujesz 3 PU do wydania w obrębie tej księgi."
     },
     {
      "id": "p179-l4-1-1",
      "name": "Forma z kamienia",
      "text": "Forma z kamienia – zwiększa Pancerz o 5. Działa do początku następnej tury. Aktywacja \"Formy z kamienia\" usuwa 1 wybrany, negatywny efekt. Można użyć raz na godzinę, jako darmowej akcji \"Inne\". Jeśli już posiadasz ten efekt ze swojej rasy, wydłuża to efekt działania \"Formy z kamienia\" o 1 turę i pozwala usunąć 1 dodatkowy negatywny efekt przy aktywacji."
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p179-l7-2-0",
      "name": "Oczyszczenie Organiczne",
      "text": "Oczyszczenie Organiczne – zwiększasz obrażenia od twoich materiałów wybuchowych o 1/20 INT na najbliższe 2 tury. Bonus działa wyłącznie na istoty organiczne i podwaja się w przypadku istot pustki. Można użyć 1/20 INT razy dziennie. [typ: wzmocnienie; czas rzucania: 0,5 tury; Koszt 3: Energii; Szansa: INT+25]"
     },
     {
      "id": "p179-l7-2-1",
      "name": "Osłona dziedzictwa",
      "text": "Osłona dziedzictwa – podczas użycia „Bariery Energii”, możesz objąć jednocześnie jednej ze swoich Konstruktów [nie liczy się względem określenia wartości osłony i kosztu kolejnych użyć „Bariery Energii”]."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p179-l12-3-0",
      "name": "Golemy z placówek",
      "text": "Golemy z placówek – możesz stworzyć Tytaniczny Konstrukt. Stworzenie go wymaga części o koszcie 2 Złota, 1 Punkty Przygotowania i 3 h czasu. Możesz kontrolować na raz 1/20 INT Tytanicznych Konstruktów."
     },
     {
      "id": "p179-l12-3-1",
      "name": "Rzadkie materiały",
      "text": "Rzadkie materiały – podczas tworzenia swoich Konstruktów, możesz wydać 1 Lepszego Złomu by dać jej jedno z poniższych wzmocnień:  Elementium – +4 Odporności na Magię  Thorium – +1 Pancerza, +5 Życia  Mithril – +5% szansy na atak podstawowy/ aktywację. Zwiększa zasięg ruchów o +1/+1/+2 (o ile konstrukt może się przemieszczać).  Titanium - koszta Energii związane z przyzwaniem lub objęciem pozytywnym efektem twojego konstruktu zmniejszone są o 1. (o ile celem jest wyłącznie ten jeden konstrukt)."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p179-l17-4-0",
      "name": "Pradawna Wiedza (zadanie)",
      "text": "Pradawna Wiedza (zadanie) Zadanie (!): Udaj się do tytanicznej placówki. Nagroda (?): Otrzymujesz Dar wybranego tytana. Twoja maksymalna Energia wzrasta o 1/10 INT."
     }
    ]
   },
   {
    "id": "l22-5",
    "level": 22,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p179-l22-5-0",
      "name": "Inspiracja Placówek",
      "text": "Inspiracja Placówek – na początku walki, wybierasz jeden z poniższych bonusów:  Ulduar – przywołujesz Tytaniczny Konstrukt w zasięgu 5 j. Nie liczy się do limitu kontrolowanych Tytanicznych Konstruktów.  Uldaman – tworzysz linię 5x1 j. z bloku skalnego, liczącego się jako „Projekt: Rozkładana Barykada”. Blok ma 100 Życia i 4 Pancerza.  Uldir – kolejne użycia „Defibrylacji” nie zmniejszają leczenia. Lecząc sojusznika, możesz oczyścić z niego 1 negatywny efekt.  Uldum – wzywasz Stację, która ma 25 Życia, 4 Pancerza i w przeciągu 4 tur zada 1d20+10 obrażeń prawdziwych natychmiastowych wszystkim istotom na obszarze (10) w wybranym miejscu w zasięgu 20 j., po czym dezaktywuje się. Postawienie stacji powoduje utratę pierwszej tury.  Uldorus – wybierz Smocze Stado z tabeli. Zdolności „Genialny Strzał” i „Cios Techniczny” otrzymują wzmocnienia Uderzenia Aspektu."
     }
    ]
   }
  ]
 },
 "Majster|Inżynieria Mogu": {
  "name": "Inżynieria Mogu",
  "page": 180,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p180-l1-0-0",
      "name": "Życiodajna Anima",
      "text": "Życiodajna Anima – zyskujesz dostęp do zdolności z mistycznej Księgi Krwi. Tracisz jednak dostęp do zdolności z księgi Rozbiórki."
     },
     {
      "id": "p180-l1-0-1",
      "name": "Tytaniczna Inspiracja",
      "text": "Tytaniczna Inspiracja – otrzymujesz “Mistycyzm (1)”. “Recykling Golemów” zapewnia 1/20 INT Złomu."
     },
     {
      "id": "p180-l1-0-2",
      "name": "+4 SPT",
      "text": "+4 SPT"
     }
    ]
   },
   {
    "id": "l4-1",
    "level": 4,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p180-l4-1-0",
      "name": "Płyny zasilające",
      "text": "Płyny zasilające – twoje Konstrukty mogą być leczone jak istota organiczna i zyskują +1/10 SPT Życia."
     },
     {
      "id": "p180-l4-1-1",
      "name": "Stabilizacja życia",
      "text": "Stabilizacja życia – możesz przywrócić celowi 1d4+1 Życia, oczyścić z niej 1 negatywny efekt [magiczny lub niemagiczny] oraz resetujesz jego karę do „Defibrylacji”. [typ: natychmiastowe; Czas rzucania: 0,5 tury; Koszt: 4 Energii; Zasięg: 3 j., Szansa: UM+10]"
     }
    ]
   },
   {
    "id": "l8-2",
    "level": 8,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p180-l8-2-0",
      "name": "Nauki Lei Shena",
      "text": "Nauki Lei Shena – zyskujesz dostęp do 1-wszego i 2-giego kręgu Księgi Wiatru Szamana. Otrzymujesz zdolność „Pocisk Błyskawic” z tej księgi. Zwiększa zasięg zdolności „Defibrylacja” o 5 j."
     }
    ]
   },
   {
    "id": "l13-3",
    "level": 13,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p180-l13-3-0",
      "name": "Formowanie Ciała",
      "text": "Formowanie Ciała – zyskujesz możliwość formowania ciał istot organicznych w niezmiernie bolesnym rytuale, według tabeli."
     },
     {
      "id": "p180-l13-3-1",
      "name": "Kula Krwi",
      "text": "Kula Krwi – masz możliwość przeprowadzenia rytuału, który wyssie z istoty krew i zmagazynuje ją w postaci kuli, lewitującej w odległości do 2 j. od postaci i podążającej za jej wolą. Cel musi mieć rozmiar średni lub duży i być żywy [nie Nieumarły, Konstrukt, Demon lub byt Pustki]. Przeprowadzenie rytuału zajmuje 10 minut i ma pewny sukces. Kula znika, kiedy stracisz przytomność, uśniesz lub po upływie 24 godzin. Kula ma 7+poziom postaci punktów Życia. Istota objęta rytuałem otrzymuje obrażenia prawdziwe o wartości Życia Kuli. Możesz kontrolować jedynie 1 kulę na raz. Kula nie może zostać uleczona. Podczas rzucania zdolności kosztującej Życie, możesz zdecydować, by zamiast Ciebie to Kula poniosła koszt Życia. Kula znika po wyczerpaniu zapasów zmagazynowanej krwi."
     }
    ]
   },
   {
    "id": "l17-4",
    "level": 17,
    "intro": "Wybierz 1 poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p180-l17-4-0",
      "name": "Poświęcenie dla nauki",
      "text": "Poświęcenie dla nauki – generujesz 1d4 Złomu i Energii. Można użyć 1/20 SPT razy na dzień. [typ: natychmiastowe; Czas rzucania: darmowe; Koszt: 6 Życia; Szansa: UM+15]"
     },
     {
      "id": "p180-l17-4-1",
      "name": "Nieograniczone użycie Animy",
      "text": "Nieograniczone użycie Animy – znosi ograniczenia wykupywania zdolności z księgi Wsparcia Majstra, wynikające z wykupienia innej zdolności. Otrzymujesz 2 PU do wydania w obrębie tej księgi."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p180-l21-5-0",
      "name": "Golem Animy",
      "text": "Golem Animy – możesz stworzyć Krwawego Golema. Zajmuje to 6 godzin i wymaga surowców o koszcie 10 złotych monet, 1 Kryształu Magicznego, 5 Maksymalnego Życia i 10 litrów krwi. Do zasilenia golema możesz użyć Kuli Krwi – wówczas Kula znajdować się będzie w golemie i zwiększy jego Życie. Możesz jednocześnie kontrolować 1 Krwawego Golema. Przy jego dezaktywacji, twoje Maksymalne Życie wraca do normy."
     }
    ]
   }
  ]
 },
 "Majster|Inżynieria Saperska": {
  "name": "Inżynieria Saperska",
  "page": 181,
  "className": "Majster",
  "intro": "",
  "milestones": [
   {
    "id": "l1-0",
    "level": 1,
    "intro": "",
    "choose": 0,
    "conditional": false,
    "perks": [
     {
      "id": "p181-l1-0-0",
      "name": "Miny i Pułapki",
      "text": "Miny i Pułapki – otrzymujesz dostęp do Księgi Przetrwania Łowcy. Otrzymujesz za darmo zdolności \"Ognista Pułapka\" i \"Zamrażająca Pułapka\" z tej księgi. Pułapki z tej księgi liczą się jako materiały wybuchowe. Otrzymujesz \"Projekt: Mina Pełzająca\" z Księgi Technologii. Tracisz dostęp do Księgi Wsparcia."
     },
     {
      "id": "p181-l1-0-1",
      "name": "Saper",
      "text": "Saper – otrzymujesz zdolność \"Wyczucie Zagrożenia\". Wykonujesz rzuty na wykrycie pułapek będąc w zasięgu 10 j. od nich. Możesz dezaktywować pułapkę w zasięgu 1,5 j. Sukces akcji generuje 1 Złomu. Niepowodzenie powoduje aktywację pułapki na Tobie. [typ: inne; Czas rzucania: 0,5 tury, Szansa: Majsterkowanie + 5]"
     },
     {
      "id": "p181-l1-0-2",
      "name": "+3 AGY, +2 STR",
      "text": "+3 AGY, +2 STR"
     }
    ]
   },
   {
    "id": "l3-1",
    "level": 3,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p181-l3-1-0",
      "name": "Różnorodny arsenał",
      "text": "Różnorodny arsenał – otrzymujesz zdolność \"Wyposażenie Partyzanckie”. Użycie materiału wybuchowego wydłuża działanie bonusu do 2 tur."
     },
     {
      "id": "p181-l3-1-1",
      "name": "Plan B",
      "text": "Plan B – po wykonaniu 4 nieskutecznych akcji \"Blok\", kolejna zdolność \"Naprawa Metalu\" lub \"Odzyskanie Sił\" zostaje skrócona o 0,5 tury."
     },
     {
      "id": "p181-l3-1-2",
      "name": "Sabotażysta",
      "text": "Sabotażysta – jeśli jesteś celem akcji ofensywnej, możesz wywołać u rzucającego test na \"Ogłuszenie (0)\". Jeśli cel nie zda testu, akcja ofensywna nie zachodzi i natychmiast doznaje Ogłuszenia. Użycie wobec Konstruktu nie zużywa Punktu Przygotowania. [typ: reakcja; szansa: \"Majsterkowanie\"; Koszt: 1 Złomu, 1 Punkt Przygotowania; Zasięg: 5 j.]"
     }
    ]
   },
   {
    "id": "l7-2",
    "level": 7,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p181-l7-2-0",
      "name": "Dalekie miotanie",
      "text": "Dalekie miotanie – zasięg rzutu (bronią oraz materiałami wybuchowymi) zwiększa się o 1 j. Celowanie zwiększa zasięg rzutu o dodatkowo 1 j."
     },
     {
      "id": "p181-l7-2-1",
      "name": "Repozycjonowanie",
      "text": "Repozycjonowanie – po położeniu pułapki lub \"Mechanizmu: Stacji\", możesz odskoczyć na 1+1/20 AGY j."
     }
    ]
   },
   {
    "id": "l12-3",
    "level": 12,
    "intro": "Wybierz 3 z poniższych:",
    "choose": 3,
    "conditional": false,
    "perks": [
     {
      "id": "p181-l12-3-0",
      "name": "+15 do Odwagi, +5 do „Spostrzegawczości”",
      "text": "+15 do Odwagi, +5 do „Spostrzegawczości”"
     },
     {
      "id": "p181-l12-3-1",
      "name": "+10 do „Majsterkowania”",
      "text": "+10 do „Majsterkowania”"
     },
     {
      "id": "p181-l12-3-2",
      "name": "+3 do wybranej cechy",
      "text": "+3 do wybranej cechy"
     },
     {
      "id": "p181-l12-3-3",
      "name": "+2% do szansy na trafienie krytyczne",
      "text": "+2% do szansy na trafienie krytyczne"
     },
     {
      "id": "p181-l12-3-4",
      "name": "+2 Życia, +1 Energii",
      "text": "+2 Życia, +1 Energii"
     },
     {
      "id": "p181-l12-3-5",
      "name": "+1 Punkt Przygotowania",
      "text": "+1 Punkt Przygotowania"
     },
     {
      "id": "p181-l12-3-6",
      "name": "Bonus z „Celowania” zwiększa się z +10 do +15",
      "text": "Bonus z „Celowania” zwiększa się z +10 do +15"
     }
    ]
   },
   {
    "id": "l15-4",
    "level": 15,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p181-l15-4-0",
      "name": "Technika partyzancka",
      "text": "Technika partyzancka – otrzymujesz talent „Mistrz Przetrwania z drzewka Łowcy i 3 PU do wydania w obrębie Księgi Przetrwania Łowcy. Nie wybierasz talentu na poziomie 15, 20 i 25."
     },
     {
      "id": "p181-l15-4-1",
      "name": "Snajper",
      "text": "Snajper – otrzymujesz dostęp do księgi Strzelectwa Łowcy i 2 PU do wydania w obrębie tej księgi."
     }
    ]
   },
   {
    "id": "l21-5",
    "level": 21,
    "intro": "Wybierz 1 z poniższych:",
    "choose": 1,
    "conditional": false,
    "perks": [
     {
      "id": "p181-l21-5-0",
      "name": "Dekonstrukcja",
      "text": "Dekonstrukcja – po zadaniu obrażeń krytycznych Konstruktowi, zmniejszasz jego Pancerz i zwiększasz swój o 1 do końca twojej następnej tury. Jeśli Konstrukt w zasięgu 10 j. zostaje dezaktywowany, otrzymujesz 1 Złomu."
     },
     {
      "id": "p181-l21-5-1",
      "name": "Techniczna precyzja",
      "text": "Techniczna precyzja – użycie \"Celowania\" staje się akcją darmową możliwą do użycia raz na turę. \"Celowanie\" może zwiększyć szansę na sukces najbliższego ataku podstawowego, zamiast strzału podstawowego."
     }
    ]
   }
  ]
 }
};
