const reconstructed: Readonly<Record<string, string>> = {
  'p01.q01': 'Inddel følgende HTML-elementer i semantiske og ikke-semantiske elementer.',
  'p01.q02': 'Match hvert HTML-element <a> med det, der sker, når du klikker på linket.',
  'p01.q03': 'Vurdér hvert udsagn for links til websider over HTTP eller HTTPS, og markér det som sandt eller falsk.',
  'p01.q04':
    'Placér HTML-tags, så de er korrekt indlejret. Teksten "Registration closes on 1 October." skal stå med fed, kursiv og understregning.',
  'p01.q05':
    'Tilføj en tabel til webstedet med oplysninger om programmet. Vælg og træk de korrekte tags ind i de tomme felter i HTML-koden. Tabellen skal være 2 × 2, og teksten i første række skal være fed og centreret.',
  'p02.q01': 'Webstedet bruger et eksternt CSS-stilark. Hvad er fordelen ved det?',
  'p02.q02':
    'Webstedet bruger forskellige CSS-selektorer. Match hver selektor med dens specificitetsniveau.',
  'p02.q03': 'Hvilken farve får teksten i <p>-elementerne?',
  'p02.q04': 'Hvad er den samlede bredde af hvert <div>-element?',
  'p02.q05': 'Hvilken CSS-selektor vælger kun <h2>-elementet med teksten "Mission"?',
  'p03.q01': 'Hvor mange kolonner vises, når browserens visningsområde er 400 px bredt? Brug koden nedenfor.',
  'p04.q01': 'Hvordan placeres elementerne i gitteret?',
  'p04.q02': 'Hvad gør CSS-reglen ".a { grid-column: 1 / 3; }"?',
  'p04.q03': 'Hvordan ser layoutet ud, hvis reglen for .a fjernes?',
  'p04.q04': 'Hvilken virkning har "gap: 10px" i dette layout?',
  'p04.q05': 'Hvad sker der, hvis der tilføjes et femte element?',
  'p05.q01':
    'Angiv ud fra koden, om hvert udsagn er sandt eller falsk. Lad udsagn om felter, som koden ikke viser, stå ubesvarede.',
  'p05.q02':
    'Antag, at formularen ikke har en method-attribut. Brugeren udfylder alle felter korrekt og klikker på Submit. Hvilke udsagn er korrekte? Vælg alle relevante svar.',
  'p05.q03':
    'Hvilke af de viste tekster kan indsendes i `<textarea>`-feltet ifølge koden ovenfor? Vælg alle relevante svar.',
  'p05.q04': 'Hvilket af de viste telefonnummerformater accepteres ifølge koden ovenfor?',
  'p05.q05':
    'CSS-koden nedenfor tilføjes til HTML-formularen. Inddel feltværdierne efter, om de får en grøn kant (:valid) eller en rød kant (:invalid).',
  'p06.q01': 'Hvad er det primære formål med et springlink (skip link)?',
  'p06.q02': 'Angiv for hvert af følgende udsagn, om det er sandt eller falsk.',
  'p06.q03':
    'Hvilke tilgængelighedsproblemer finder du ved at køre Lighthouse og kontrollere linkteksten manuelt? Vælg alle korrekte svar.',
  'p07.q01': 'Hvad bliver udskrevet først?',
  'p07.q02': 'Angiv for hvert af følgende udsagn, om det er sandt eller falsk.',
  'p08.q01':
    'Inddel udsagnene efter, om de gælder for const, let eller var. Svarmulighederne kan genbruges.',
  'p08.q02': 'Hvad udskriver denne kode?',
  'p09.q01': 'Hvad udskriver det første kald til console.log()?',
  'p09.q02': 'Hvad udskriver det andet kald til console.log()?',
  'p09.q03': 'Match hvert kodestykke med dets rolle.',
  'p10.q01': 'Hvad vises i browservinduet, når JavaScript-koden er kørt?',
  'p11.q01': 'Hvad vises efter det første klik?',
  'p11.q02': 'Hvad vises efter det fjerde klik?',
  'p11.q03': 'Match hvert kodestykke med dets rolle.',
  'p12.q01': 'Hvor mange objekter er der i JSON-arrayet?',
  'p12.q02': 'Hvilken værdi giver data[1].name, når den viste .then(data => { … })-funktion kører med det viste JSON-array?',
  'p12.q03': 'Hvilket svar viser værdien, som koden udskriver? Ydre enkeltanførselstegn i et svar markerer en streng. Konsollen udskriver ikke de tegn.',
  'p12.q04': 'Match hvert kodestykke fra JavaScript-koden med dets formål.',
  'p12.q05':
    'Hvilken kode udskriver “Error loading data”, hvis promiset fra `fetch("products.json")` afvises?',
};

export function reconstructedPromptDa(id: string): string {
  if (id === 'web1.archive.p05.q03') {
    return 'Hvilken af de viste tekster kan indsendes i <textarea>-feltet ifølge koden ovenfor?';
  }
  return reconstructed[id.replace(/^web1\.(archive\.)?/, '')];
}

export const generatedPromptsDa: Readonly<Record<string, string>> = {
  'p01.q01': reconstructed['p01.q01'],
  'p01.q02': reconstructed['p01.q02'],
  'p01.q04': 'Hvilken HTML-kode gør en celle til kolonneoverskrift for datacellerne under den?',
  'p01.q05':
    'Hvilken href fører fra /courses/web1/index.html til /courses/assets/guide.pdf uden at starte ved webstedets rod?',
  'p02.q01': 'Hvor brede er <div>-elementerne i alt?',
  'p02.q02':
    'Stilarket formaterer afsnittene, men angiver ingen bredde på dem. Hvilken egenskab på et forældreelement arves af børn uden en egen regel for egenskaben?',
  'p02.q03': reconstructed['p02.q02'],
  'p02.q04':
    'En boks har width: 200px, padding: 12px, border: 2px solid og box-sizing: border-box. Hvor bredt er indholdsområdet?',
  'p02.q05':
    'Alle selektorerne matcher det samme element. Hvilken selektor har størst specificitet, når oprindelse, vigtighed og kaskadelag er ens?',
  'p03.q02':
    'Et billedgalleri bruger CSS-koden nedenfor. Hvad sker der, når elementerne ikke længere kan være på én linje?',
  'p04.q01': reconstructed['p04.q01'],
  'p04.q02': reconstructed['p04.q05'],
  'p04.q03':
    'Et CSS-grid har tre eksplicitte kolonner. Hvilken deklaration får et element til at spænde over kolonne to og tre?',
  'p04.q04': 'Hvad tilføjer row-gap: 12px i et CSS-grid?',
  'p05.q01': reconstructed['p05.q04'],
  'p05.q02': 'Inddel de mulige aldersværdier efter, om de accepteres af feltets validering.',
  'p05.q03':
    'To radioknapper i samme formular skal indsende ét leveringsvalg med navnet delivery. Hvordan skal deres name- og value-attributter sættes?',
  'p05.q04':
    'En formular indeholder et deaktiveret inputfelt med name sat og værdien Ada. Hvad sender browserens almindelige formularindsendelse for dette felt?',
  'p06.q02':
    'Hvilket element kan som standard få fokus og aktiveres med tastaturet uden ekstra attributter eller scripts?',
  'p06.q03':
    'En knap med kun et ikon åbner indkøbskurven. Hvordan får knappen et brugbart tilgængeligt navn?',
  'p07.q01': reconstructed['p07.q01'],
  'p07.q02':
    'I en funktion deklareres var total = 2 i en if-blok, som bliver udført. Hvad kan koden efter blokken i samme funktion læse fra total?',
  'p08.q01': reconstructed['p08.q01'],
  'p08.q02': 'Efter const cart = { count: 1 }: Hvilken linje er gyldig og ændrer count til 2?',
  'p09.q01': 'Hvad udskriver kaldet til console.log()?',
  'p09.q02': 'Hvad returnerer det tredje kald til next()?',
  'p09.q03':
    'Hvad returnerer en synkron JavaScript-funktion med en blok som funktionskrop, når kørslen når slutningen uden en return-sætning? Funktionen er ikke en generator.',
  'p10.q01': reconstructed['p10.q01'],
  'p10.q02':
    'Et script indsætter brugerens tekst i et afsnit. Hvilken egenskab på elementet viser indholdet som almindelig tekst uden at fortolke eventuelle HTML-tags?',
  'p11.q02':
    'Klikhåndteringen skal stoppe, når brugeren forlader afsnittet. Hvilken metode fjerner en hændelseshåndtering oprettet med addEventListener()?',
  'p11.q03':
    'En submit-hændelse kan annulleres. Hvad kan en ikke-passiv lytter kalde for at forhindre browserens normale formularindsendelse uden at stoppe de øvrige lyttere?',
  'p12.q01': 'Hvad udskriver console.log()?',
  'p12.q02':
    'fetch-kaldet afsluttes med HTTP 404 Not Found, uden at dets promise afvises. Hvad skal koden kontrollere for at opdage det?',
  'p12.q03':
    'Når fetch("products.json").then(response => response.json()) lykkes, opfyldes dets promise med den fortolkede JSON-værdi. Hvilket kodestykke henter den samme URL og gemmer værdien i data inde i en async-funktion?',
  'p12.q04': 'Hvilken streng er gyldig JSON for et objekt med en boolesk egenskab ved navn active?',
  'p12.q05':
    'Hvilket udtryk læser og fortolker JSON-indholdet fra response, når response er et Fetch Response-objekt?',
};
