ATHLETE OS 2027 v7.0

NYTT I V5
1. Oppgradert muskelkart med mer anatomisk kroppsform, muskelavgrensninger og for-/bakside.
2. Physical Performance Index med historisk ukesgraf og delindikatorer for kondisjon, styrke og aktivitetsgrunnlag.
3. Grafen bruker registrerte data. Manglende datatyper utelates; det fylles ikke inn oppdiktede resultater.

OPPDATERING
1. Eksporter sikkerhetskopi fra Athlete OS før du oppdaterer.
2. Pakk ut ZIP-filen.
3. Last opp alle filene i mappen athlete-update til roten av GitHub-repositoryet og erstatt filene med samme navn.
4. Commit changes. GitHub Pages publiserer automatisk.
5. Lukk appen helt og åpne på nytt. Service worker-cache er oppdatert til v6. Hvis gammel visning fortsatt vises, last siden på nytt eller tøm nettstedsdata.

DATA OG TOLKNING
- Eksisterende localStorage-nøkler er beholdt. Tidligere økter, rutiner, kne- og matlogg skal derfor følge med på samme nettleser/enhet.
- Kondisjon i Physical Performance Index vurderes fra registrerte løpeøkter med distanse ca. 5 km (4,8–5,2 km) og utfylt felt for 5 km-test i minutter. Første registrerte test er personlig referanse; senere tester sammenlignes med denne.
- Styrkeindikatoren viser gjennomførte styrkeøkter per uke (0–2 økter gir 0–100). Den måler treningskontinuitet, ikke maksimal styrke eller løftet kilo.
- Aktivitetsgrunnlaget bruker minutter med registrert aktivitet per uke (300 min tilsvarer 100 på denne delskalaen). Det er en enkel treningsloggindikator, ikke en helsevurdering.
- Totalindeksen vekter kondisjon 40 %, styrke 35 % og aktivitetsgrunnlag 25 %. Når en datatype mangler, justeres vektene mellom de tilgjengelige datatypene.
- En 5 km-test må registreres med aktivitet «Løping», distanse 5,0 km og testtid i minutter for å inngå i kondisjonsdelen.

VIKTIG
Dette er en trendindikator for egen treningslogg, ikke en vitenskapelig test eller medisinsk vurdering. Sammenlign helst like testforhold. Muscle map er en illustrativ muskeloversikt, ikke en presis medisinsk anatomiplansje.


V6: Rebuilt the muscle-map SVG with more human proportions, anatomically separated muscle regions, and improved front/back contours.


V7: Rebuilt the muscle map as an original anterior/posterior anatomy-style illustration with a natural human silhouette, separated muscle bellies, warm skin base and dark red muscle regions. Muscle groups remain clickable and highlight based on logged strength sessions.
