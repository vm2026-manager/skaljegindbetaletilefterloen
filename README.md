# Skal jeg indbetale til efterløn?

En selvstændig dansk beregner til sammenligning af mulige tilbagebetalinger af nye efterlønsbidrag med investering af samme nettoudgift.

Åbn `index.html` i en browser. Der er ingen afhængigheder, eksterne scripts eller persondataindsamling.

## Beregning

- Investeringsbeløbet er efterlønsbidraget minus skatteværdien af det ligningsmæssige fradrag. Ingen ekstra AM- eller lønskat.
- Månedlige indskud ved månedens slutning. Afkast og omkostninger omregnes til en månedlig vækstfaktor.
- ETF beskattet som aktieindkomst: 27/42 % af årets afkast, med valgt lav grænse og anden aktieindkomst. Skatten betales af opsparingen.
- Aktiesparekonto: 17 % årlig skat. Modellen forudsætter tilstrækkelig plads under indskudsloftet; loftet kontrolleres ikke automatisk.
- Kapitalindkomst: en manuelt valgt skatteprocent af positivt årsafkast. Det er en forenkling af den konkrete personbeskatning.
- Aktier uden udbytte: gevinst beskattes ved det valgte sluttidspunkt. Beregningen trækker ikke den hypotetiske salgsskat fra i de efterfølgende års opsparing.
- Tab fremføres inden for den modellerede investering. Fradrag mod anden indkomst og værdien af uudnyttede tab ved slutdatoen indgår ikke.
- Tilbagebetalingen tilnærmes som antal fulde nye bidragsår × årsbeløbet i tilbagebetalingsåret, efter valgt skat. A-kassens præcise opgørelse sker i dagpengesatser.

En skattefri tilbagebetaling er en hypotese. Retten til efterløn og skattefri præmie, tidligere bidrag, pensionsmodregning, samt udbyttebetalende investeringsfonde med minimumsbeskatning indgår ikke.

## Test

Kør `node tests.mjs`. Testene dækker nettobudget, månedlige indskud, progressiv skat, lager- og realisationsbeskatning, omkostninger, skattefri/afgiftsbelagt tilbagebetaling og tabsbehandling.

## GitHub Pages

Opret et repository med disse filer. Vælg **Settings → Pages → Source → GitHub Actions**. Den medfølgende workflow tester og udgiver siden ved push til `main`.

Et muligt repositorynavn er `skaljegindbetaletilefterloen`. På kontoen `vm2026-manager` bliver standardadressen i så fald `https://vm2026-manager.github.io/skaljegindbetaletilefterloen/`, når Pages er aktiveret og deployment er lykkedes.

Et separat `.dk`-domæne skal købes eller være ejet på forhånd og kobles på under Pages-indstillingerne. Der er ikke indsat et CNAME for et domæne, der ikke er bekræftet ejet.

Satserne er kontrolleret 9. december 2026. Standardbidraget er 593 kr. i 2026. Skatteværdien 25,1 %, reguleringen 3,6 % og afkastet 12 % er antagelser fra det oprindelige regneark; de fremtidige satser er ikke kendte.
