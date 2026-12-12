import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.01-infrastructure';
const b = poolBuilder('web1', noteId, ['web1.web-foundations']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Addresses and DNS
    b.single({
      slug: 'dns-before-contact',
      section: 'Addresses and DNS',
      prompt: {
        en: 'You open example.com. The browser has no connection or cached address for it. What does it need before it can connect to the web server?',
        da: 'Du åbner example.com. Browseren har hverken en forbindelse eller en adresse i cachen. Hvad skal den bruge for at oprette forbindelse til webserveren?',
      },
      options: [
        { en: 'DNS must resolve the name to address information.', da: 'DNS skal oversætte navnet til adresseoplysninger.' },
        { en: 'The browser must download the page first.', da: 'Browseren skal først downloade siden.' },
        { en: 'The name must be published on a web server.', da: 'Navnet skal publiceres på en webserver.' },
        { en: 'The browser must fetch a certificate from the site.', da: 'Browseren skal hente et certifikat fra sitet.' },
      ],
      answer: 0,
      explanation: {
        en: 'DNS finds address information for example.com. The browser can then connect to that address. For HTTPS, it checks the server certificate when establishing the protected connection.',
        da: 'DNS finder adresseoplysninger for example.com. Browseren kan derefter oprette forbindelse til adressen. Ved HTTPS kontrollerer den serverens certifikat, når den opretter den beskyttede forbindelse.',
      },
    }),
    b.categorise({
      slug: 'ipv4-or-ipv6',
      section: 'Addresses and DNS',
      prompt: {
        en: 'Sort each address and description by IP version.',
        da: 'Sortér hver adresse og beskrivelse efter IP-version.',
      },
      categories: [
        { en: 'IPv4', da: 'IPv4' },
        { en: 'IPv6', da: 'IPv6' },
      ],
      items: [
        [{ en: '192.0.2.10', da: '192.0.2.10' }, 0],
        [{ en: '2001:db8::10', da: '2001:db8::10' }, 1],
        [{ en: 'Uses four numbers from 0 to 255', da: 'Bruger fire tal fra 0 til 255' }, 0],
        [{ en: 'Uses a larger hexadecimal address space', da: 'Bruger et større hexadecimalt adresseområde' }, 1],
        [{ en: '203.0.113.42', da: '203.0.113.42' }, 0],
        [{ en: 'fe80::1', da: 'fe80::1' }, 1],
      ],
      explanation: {
        en: 'IPv4 addresses are four numbers from 0 to 255, such as 192.0.2.10. IPv6 uses a larger hexadecimal address space, such as 2001:db8::10.',
        da: 'IPv4-adresser består af fire tal fra 0 til 255, som 192.0.2.10. IPv6 bruger et større hexadecimalt adresseområde, som 2001:db8::10.',
      },
    }),
    { ...b.matrix({
      slug: 'dns-ip-facts',
      section: 'Addresses and DNS',
      prompt: {
        en: 'Is each statement about addresses and DNS true or false?',
        da: 'Er hvert udsagn om adresser og DNS sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A hostname is itself an IP address.', da: 'Et værtsnavn er i sig selv en IP-adresse.' },
          1,
        ],
        [
          { en: 'A hostname can resolve to several different addresses.', da: 'Et værtsnavn kan blive oversat til flere forskellige adresser.' },
          0,
        ],
        [
          { en: 'DNS stores the web pages so the browser can fetch them.', da: 'DNS gemmer websiderne, så browseren kan hente dem.' },
          1,
        ],
        [
          { en: 'Several websites can share the same IP address.', da: 'Flere websteder kan dele samme IP-adresse.' },
          0,
        ],
      ],
      explanation: {
        en: 'DNS translates names to address information; a hostname is a name, not an address, and the pages themselves live on web servers. A hostname may resolve to multiple addresses, and several sites may share one address.',
        da: 'DNS oversætter navne til adresseoplysninger; et værtsnavn er et navn, ikke en adresse, og selve siderne ligger på webservere. Et værtsnavn kan pege på flere adresser, og flere websteder kan dele én adresse.',
      },
    }), retired: true },
    b.matrix({
      slug: 'dns-ip-facts.v2',
      section: 'Addresses and DNS',
      prompt: {
        en: 'A browser has no cached answer for www.example.com. DNS returns 203.0.113.42, and the answer is cached for the next request. For each statement, choose True or False.',
        da: 'En browser har intet cachet svar for www.example.com. DNS returnerer 203.0.113.42, og svaret caches til den næste forespørgsel. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'The hostname www.example.com is itself an IP address.', da: 'Værtsnavnet www.example.com er i sig selv en IP-adresse.' }, 1],
        [{ en: 'The same hostname can resolve to more than one address.', da: 'Det samme værtsnavn kan pege på mere end én adresse.' }, 0],
        [{ en: 'The DNS answer 203.0.113.42 is the web page content.', da: 'DNS-svaret 203.0.113.42 er websidens indhold.' }, 1],
        [{ en: 'Another website can share the address 203.0.113.42.', da: 'Et andet websted kan dele adressen 203.0.113.42.' }, 0],
      ],
      explanation: {
        en: 'The hostname is a name, and DNS returns the address 203.0.113.42, not the page. A name may have several addresses, and several sites may share one address. The cached answer avoids a new DNS lookup on the next request.',
        da: 'Værtsnavnet er et navn, og DNS returnerer adressen 203.0.113.42, ikke siden. Et navn kan have flere adresser, og flere websteder kan dele én adresse. Det cachede svar undgår et nyt DNS-opslag ved næste forespørgsel.',
      },
    }),
    b.match({
      slug: 'resolver-chain',
      section: 'Addresses and DNS',
      prompt: {
        en: 'A resolver looks up example.com. Match each name server and the resolver’s cache to its role in the lookup.',
        da: 'En resolver slår example.com op. Match hver navneserver og resolverens cache med deres rolle i opslaget.',
      },
      pairs: [
        [
          { en: 'Root name server', da: 'Root-navneserver' },
          { en: 'Points the resolver toward the top-level-domain servers', da: 'Peger resolveren videre mod topdomæne-navneserverne' },
        ],
        [
          { en: 'Top-level-domain name server', da: 'Topdomæne-navneserver' },
          { en: 'Knows which name server is responsible for example.com', da: 'Ved, hvilken navneserver der er ansvarlig for example.com' },
        ],
        [
          { en: 'Authoritative name server', da: 'Autoritativ navneserver' },
          { en: 'Has the address information for example.com', da: 'Har adresseoplysningerne for example.com' },
        ],
        [
          { en: 'The resolver’s cache', da: 'Resolverens cache' },
          { en: 'An earlier answer, kept so it can be reused', da: 'Et tidligere svar, gemt så det kan genbruges' },
        ],
      ],
      explanation: {
        en: 'The root server points the resolver to the .com top-level-domain servers. The top-level-domain server points to the authoritative server for example.com, which holds the address. The resolver caches that answer so the next lookup can reuse it.',
        da: 'Root-serveren peger resolveren videre mod .com-topdomæneserverne. Topdomæneserveren peger på den autoritative server for example.com, som har adressen. Resolveren cacher svaret, så det næste opslag kan genbruge det.',
      },
    }),
    b.single({
      slug: 'ip-identifies-interface',
      section: 'Addresses and DNS',
      prompt: {
        en: 'The address 192.0.2.10 turns up in a diagram of a network. What does such an address identify?',
        da: 'Adressen 192.0.2.10 optræder i et diagram over et netværk. Hvad identificerer sådan en adresse?',
      },
      options: [
        { en: 'A network interface', da: 'En netværksgrænseflade' },
        { en: 'A website', da: 'Et websted' },
        { en: 'A person', da: 'En person' },
        { en: 'A domain name', da: 'Et domænenavn' },
      ],
      answer: 0,
      explanation: {
        en: 'An IP address identifies a network interface. Domain names are what DNS resolves to addresses, and a resource is identified by a URL.',
        da: 'En IP-adresse identificerer en netværksgrænseflade. Domænenavne er det, DNS oversætter til adresser, og en ressource identificeres af en URL.',
      },
    }),

    // Moving Data
    b.single({
      slug: 'packets-carry-parts',
      section: 'Moving Data',
      prompt: {
        en: 'A web page is sent across the internet. How does the data travel?',
        da: 'En webside sendes ud over internettet. Hvordan rejser dataene?',
      },
      options: [
        {
          en: 'In packets, each carrying addressing information and part of the data.',
          da: 'I pakker, som hver bærer adresseringsinformation og en del af dataene.',
        },
        { en: 'As one large block that arrives all at once.', da: 'Som én stor blok, der ankommer på én gang.' },
        { en: 'In frames that stay inside one local network.', da: 'I rammer, der bliver inden for ét lokalt netværk.' },
        { en: 'As plain text that only the browser can read.', da: 'Som ren tekst, som kun browseren kan læse.' },
      ],
      answer: 0,
      explanation: {
        en: 'Data travels in packets, each containing addressing information and part of the data. Frames are the switch’s unit inside a local network, not the form data takes across the internet.',
        da: 'Data rejser i pakker, som hver indeholder adresseringsinformation og en del af dataene. Rammer er switchens enhed inden for et lokalt netværk, ikke den form, data har på tværs af internettet.',
      },
    }),
    { ...b.match({
      slug: 'device-roles',
      section: 'Moving Data',
      prompt: {
        en: 'Match each network term to its role.',
        da: 'Match hvert netværksbegreb med dets rolle.',
      },
      pairs: [
        [
          { en: 'Switch', da: 'Switch' },
          { en: 'Forwards frames within a local network using MAC addresses', da: 'Videresender rammer inden for et lokalt netværk via MAC-adresser' },
        ],
        [
          { en: 'Router', da: 'Router' },
          { en: 'Forwards IP packets between networks', da: 'Videresender IP-pakker mellem netværk' },
        ],
        [
          { en: 'ISP', da: 'Udbyder (ISP)' },
          { en: 'Connects customers to other networks', da: 'Forbinder kunder med andre netværk' },
        ],
        [
          { en: 'Home router', da: 'Hjemmerouter' },
          {
            en: 'Often combines routing, switching and a Wi-Fi access point in one device',
            da: 'Kombinerer ofte routing, switching og et Wi-Fi-adgangspunkt i én enhed',
          },
        ],
      ],
      explanation: {
        en: 'A switch forwards frames within a local network. A router forwards IP packets between networks. An ISP connects customers to other networks. A home router often combines a router, a switch and a Wi-Fi access point.',
        da: 'En switch videresender rammer i et lokalt netværk. En router videresender IP-pakker mellem netværk. En internetudbyder forbinder kunder med andre netværk. En hjemmerouter kombinerer ofte en router, en switch og et Wi-Fi-adgangspunkt.',
      },
    }), retired: true },
    b.match({
      slug: 'device-roles.v2',
      section: 'Moving Data',
      prompt: {
        en: 'A laptop sends a request through a home router, an ISP and a router at the host. Match each device to what it does on that path.',
        da: 'En bærbar computer sender en forespørgsel gennem en hjemmerouter, en internetudbyder og en router hos hosten. Match hver enhed med det, den gør på den vej.',
      },
      pairs: [
        [{ en: 'Switch', da: 'Switch' }, { en: 'Forwards frames within the local network using MAC addresses', da: 'Videresender rammer i det lokale netværk via MAC-adresser' }],
        [{ en: 'Router', da: 'Router' }, { en: 'Forwards IP packets between networks', da: 'Videresender IP-pakker mellem netværk' }],
        [{ en: 'ISP', da: 'Udbyder (ISP)' }, { en: 'Connects the home network to other networks', da: 'Forbinder hjemmenetværket med andre netværk' }],
        [{ en: 'Home router', da: 'Hjemmerouter' }, { en: 'Often combines routing, switching and a Wi-Fi access point in one device', da: 'Kombinerer ofte routing, switching og et Wi-Fi-adgangspunkt i én enhed' }],
      ],
      explanation: {
        en: 'The switch forwards frames inside the local network. The router forwards IP packets between networks, the ISP connects the home network to other networks, and the home router often combines routing, switching and Wi-Fi.',
        da: 'Switchen videresender rammer i det lokale netværk. Routeren videresender IP-pakker mellem netværk, internetudbyderen forbinder hjemmenetværket med andre netværk, og hjemmerouteren kombinerer ofte routing, switching og Wi-Fi.',
      },
    }),
    { ...b.multi({
      slug: 'tcp-quic-statements',
      section: 'Moving Data',
      prompt: {
        en: 'Which statements are correct? Select all that apply.',
        da: 'Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      options: [
        { en: 'TCP supplies a reliable, ordered byte stream.', da: 'TCP leverer en pålidelig, ordnet strøm af bytes.' },
        { en: 'HTTP/3 instead uses QUIC over UDP.', da: 'HTTP/3 bruger i stedet QUIC over UDP.' },
        {
          en: 'The internet itself guarantees that packets arrive in the right order.',
          da: 'Internettet garanterer selv, at pakkerne ankommer i rigtig rækkefølge.',
        },
        { en: 'A switch forwards IP packets between networks.', da: 'En switch videresender IP-pakker mellem netværk.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'Reliability and ordering are what TCP adds; HTTP/3 instead builds on QUIC over UDP. Switches forward frames inside a local network; routers forward packets between networks.',
        da: 'Pålidelighed og rækkefølge er det, TCP tilføjer; HTTP/3 bygger i stedet på QUIC over UDP. Switches videresender rammer inden for et lokalt netværk; routere videresender pakker mellem netværk.',
      },
    }), retired: true },
    b.multi({
      slug: 'tcp-quic-statements.v2',
      section: 'Moving Data',
      prompt: {
        en: 'The two requests below target the same page. Which statements are correct? Select all that apply.',
        da: 'De to forespørgsler nedenfor henter samme side. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: 'HTTP/1.1 over TCP:\nGET /about.html HTTP/1.1\nHost: example.com\n\nHTTP/3 over QUIC/UDP:\nGET /about.html HTTP/3\nHost: example.com',
      language: 'html',
      options: [
        { en: 'TCP supplies a reliable, ordered byte stream.', da: 'TCP leverer en pålidelig, ordnet strøm af bytes.' },
        { en: 'HTTP/3 uses QUIC over UDP.', da: 'HTTP/3 bruger QUIC over UDP.' },
        { en: 'The internet itself guarantees that packets arrive in the right order.', da: 'Internettet garanterer selv, at pakkerne ankommer i rigtig rækkefølge.' },
        { en: 'A switch forwards IP packets between networks.', da: 'En switch videresender IP-pakker mellem netværk.' },
      ],
      answers: [0, 1],
      explanation: {
        en: 'The HTTP/1.1 exchange runs over TCP, which supplies reliability and ordering. HTTP/3 instead runs over QUIC over UDP. The internet does not guarantee ordering, and switches forward frames inside a local network rather than IP packets between networks.',
        da: 'HTTP/1.1-udvekslingen kører over TCP, som giver pålidelighed og rækkefølge. HTTP/3 kører i stedet over QUIC over UDP. Internettet garanterer ikke rækkefølgen, og switches videresender rammer i et lokalt netværk, ikke IP-pakker mellem netværk.',
      },
    }),
    b.single({
      slug: 'client-server-resource',
      section: 'Moving Data',
      prompt: {
        en: 'A browser asks a web server for an image at a URL and receives it. Which description of the roles is correct?',
        da: 'En browser beder en webserver om et billede på en URL og modtager det. Hvilken beskrivelse af rollerne er korrekt?',
      },
      options: [
        {
          en: 'The browser is the client, the server returns a response, and the image is the resource.',
          da: 'Browseren er klienten, serveren returnerer et svar, og billedet er ressourcen.',
        },
        {
          en: 'The browser is the server, the web server is the client, and the image is the resource.',
          da: 'Browseren er serveren, webserveren er klienten, og billedet er ressourcen.',
        },
        {
          en: 'The browser is the client, the server is the resource, and the image is the response.',
          da: 'Browseren er klienten, serveren er ressourcen, og billedet er svaret.',
        },
        {
          en: 'The browser is the resource, the server is the host, and the image is the client.',
          da: 'Browseren er ressourcen, serveren er hosten, og billedet er klienten.',
        },
      ],
      answer: 0,
      explanation: {
        en: 'The client requests a resource, the server processes the request and returns a response, and the image is the resource identified by its URL.',
        da: 'Klienten anmoder om en ressource, serveren behandler anmodningen og returnerer et svar, og billedet er ressourcen, der identificeres af sin URL.',
      },
    }),
    { ...b.single({
      slug: 'web-vs-internet',
      section: 'Moving Data',
      prompt: {
        en: 'Which statement about the internet and the web is correct?',
        da: 'Hvilket udsagn om internettet og webbet er korrekt?',
      },
      options: [
        {
          en: 'Email and online games also use the internet, but they are not necessarily part of the web.',
          da: 'E-mail og onlinespil bruger også internettet, men de er ikke nødvendigvis en del af webbet.',
        },
        { en: 'The internet and the web are two names for the same thing.', da: 'Internettet og webbet er to navne for det samme.' },
        {
          en: 'The web is the network of connected networks; the internet is a service on it.',
          da: 'Webbet er netværket af forbundne netværk; internettet er en tjeneste på det.',
        },
        { en: 'Only browsers and web servers use the internet.', da: 'Kun browsere og webservere bruger internettet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The internet is the network of connected networks; the web is one service that uses it to exchange resources between browsers and servers. Email and online games are internet services too.',
        da: 'Internettet er netværket af forbundne netværk; webbet er én tjeneste, der bruger det til at udveksle ressourcer mellem browsere og servere. E-mail og onlinespil er også internettjenester.',
      },
    }), retired: true },
    b.single({
      slug: 'web-vs-internet.v2',
      section: 'Moving Data',
      prompt: {
        en: 'A student opens a page in a browser, sends a message in an email client and joins an online game. All three use the same internet connection. Which statement is correct?',
        da: 'En studerende åbner en side i en browser, sender en besked i en mailklient og deltager i et onlinespil. Alle tre bruger samme internetforbindelse. Hvilket udsagn er korrekt?',
      },
      options: [
        { en: 'Email and online games also use the internet, but they are not necessarily part of the web.', da: 'E-mail og onlinespil bruger også internettet, men de er ikke nødvendigvis en del af webbet.' },
        { en: 'The internet and the web are two names for the same thing.', da: 'Internettet og webbet er to navne for det samme.' },
        { en: 'The web is the network of connected networks; the internet is a service on it.', da: 'Webbet er netværket af forbundne netværk; internettet er en tjeneste på det.' },
        { en: 'Only browsers and web servers use the internet.', da: 'Kun browsere og webservere bruger internettet.' },
      ],
      answer: 0,
      explanation: {
        en: 'The internet is the network of connected networks. The web is one service that exchanges resources between browsers and servers; email and online games are other internet services. The browser, mail client and game all use the internet, but only the page is part of the web.',
        da: 'Internettet er netværket af forbundne netværk. Webbet er én tjeneste, der udveksler ressourcer mellem browsere og servere; e-mail og onlinespil er andre internettjenester. Browseren, mailklienten og spillet bruger alle internettet, men kun siden er en del af webbet.',
      },
    }),

    // HTTP and HTTPS
    { ...b.single({
      slug: 'https-adds-tls',
      section: 'HTTP and HTTPS',
      prompt: {
        en: 'A page is served over HTTPS instead of HTTP. What does HTTPS add?',
        da: 'En side serveres over HTTPS i stedet for HTTP. Hvad tilføjer HTTPS?',
      },
      options: [
        {
          en: 'TLS protection: encryption, integrity and server authentication',
          da: 'TLS-beskyttelse: kryptering, integritet og serverautentificering',
        },
        { en: 'A faster way of sending the same requests', da: 'En hurtigere måde at sende de samme anmodninger på' },
        { en: 'A new addressing scheme for the web', da: 'Et nyt adresseringsskema til webbet' },
        { en: 'Larger web pages with more content', da: 'Større websider med mere indhold' },
      ],
      answer: 0,
      explanation: {
        en: 'HTTP defines requests and responses; HTTPS protects that same exchange using TLS, with encryption, integrity and server authentication through certificates.',
        da: 'HTTP definerer anmodninger og svar; HTTPS beskytter den samme udveksling ved hjælp af TLS og tilbyder kryptering, integritet og serverautentificering via certifikater.',
      },
    }), retired: true },
    b.single({
      slug: 'https-adds-tls.v2',
      section: 'HTTP and HTTPS',
      prompt: {
        en: 'A login page is reachable over both http://example.com/login and https://example.com/login. On the HTTP version, a café Wi-Fi operator can read the password. On the HTTPS version, the request is encrypted and the server presents a certificate. What does HTTPS add?',
        da: 'En loginside kan nås både på http://example.com/login og https://example.com/login. På HTTP-versionen kan operatøren af caféens Wi-Fi læse adgangskoden. På HTTPS-versionen er forespørgslen krypteret, og serveren viser et certifikat. Hvad tilføjer HTTPS?',
      },
      options: [
        { en: 'TLS protection: encryption, integrity and server authentication', da: 'TLS-beskyttelse: kryptering, integritet og serverautentificering' },
        { en: 'A faster way of sending the same requests', da: 'En hurtigere måde at sende de samme anmodninger på' },
        { en: 'A new addressing scheme for the web', da: 'Et nyt adresseringsskema til webbet' },
        { en: 'Larger web pages with more content', da: 'Større websider med mere indhold' },
      ],
      answer: 0,
      explanation: {
        en: 'HTTP defines the request and response, while HTTPS wraps that exchange in TLS. TLS encrypts the password, protects integrity and uses the certificate to authenticate the server. It does not make the request faster, change addressing or enlarge the page.',
        da: 'HTTP definerer forespørgslen og svaret, mens HTTPS pakker udvekslingen ind i TLS. TLS krypterer adgangskoden, beskytter integriteten og bruger certifikatet til at autentificere serveren. Det gør ikke forespørgslen hurtigere, ændrer ikke adresseringen og gør ikke siden større.',
      },
    }),
    b.multi({
      slug: 'http-login-risks',
      section: 'HTTP and HTTPS',
      prompt: {
        en: 'A student signs in on a website over plain HTTP on a café’s Wi-Fi. Which risks does the absence of HTTPS create? Select all that apply.',
        da: 'En student logger ind på et websted over almindelig HTTP på en cafés Wi-Fi. Hvilke risici skaber den manglende HTTPS? Vælg alle, der passer.',
      },
      options: [
        { en: 'The username and password can be read in transit.', da: 'Brugernavn og adgangskode kan læses undervejs.' },
        {
          en: 'The response can be altered in transit without detection.',
          da: 'Svaret kan ændres undervejs uden at blive opdaget.',
        },
        {
          en: 'The server cannot be authenticated with a certificate.',
          da: 'Serveren kan ikke autentificeres med et certifikat.',
        },
        { en: 'The browser cannot display the page at all.', da: 'Browseren kan slet ikke vise siden.' },
        { en: 'DNS can no longer resolve the site’s name.', da: 'DNS kan ikke længere slå sitets navn op.' },
      ],
      answers: [0, 1, 2],
      explanation: {
        en: 'Without TLS the exchange lacks encryption, integrity and certificate-based server authentication. The page can still be displayed, and DNS works independently of HTTPS.',
        da: 'Uden TLS mangler udvekslingen kryptering, integritet og certifikatbaseret serverautentificering. Siden kan stadig vises, og DNS virker uafhængigt af HTTPS.',
      },
    }),
    b.single({
      slug: 'padlock-not-trust',
      section: 'HTTP and HTTPS',
      prompt: {
        en: 'A webshop shows the padlock of HTTPS. A student concludes: “Then the shop must be honest.” What is wrong with that conclusion?',
        da: 'En webshop viser HTTPS-hængelåsen. En student konkluderer: “Så må shoppen være ærlig.” Hvad er der galt med den konklusion?',
      },
      options: [
        {
          en: 'HTTPS protects the connection; it does not prove that the site’s content or owner is trustworthy.',
          da: 'HTTPS beskytter forbindelsen; det beviser ikke, at sitets indhold eller ejer er troværdig.',
        },
        { en: 'Nothing; the padlock is a guarantee for honest owners.', da: 'Intet; hængelåsen er en garanti for ærlige ejere.' },
        {
          en: 'HTTPS only works on intranets, so the padlock is meaningless on the open web.',
          da: 'HTTPS virker kun på intranetter, så hængelåsen er meningsløs på det åbne web.',
        },
        { en: 'The padlock only says that the page loads quickly.', da: 'Hængelåsen siger kun, at siden loader hurtigt.' },
      ],
      answer: 0,
      explanation: {
        en: 'HTTPS protects the connection between browser and server. A dishonest site can use HTTPS too, so the padlock says nothing about the content or the owner.',
        da: 'HTTPS beskytter forbindelsen mellem browser og server. En uærlig side kan også bruge HTTPS, så hængelåsen siger intet om indholdet eller ejeren.',
      },
    }),
    { ...b.match({
      slug: 'http-terms',
      section: 'HTTP and HTTPS',
      prompt: {
        en: 'Match each term to its role in the exchange between browser and server.',
        da: 'Match hvert begreb med dets rolle i udvekslingen mellem browser og server.',
      },
      pairs: [
        [
          { en: 'HTTP', da: 'HTTP' },
          { en: 'Defines the requests and responses of the web', da: 'Definerer webbets anmodninger og svar' },
        ],
        [
          { en: 'TLS', da: 'TLS' },
          { en: 'Protects the HTTP exchange, turning it into HTTPS', da: 'Beskytter HTTP-udvekslingen, så den bliver til HTTPS' },
        ],
        [
          { en: 'Certificate', da: 'Certifikat' },
          { en: 'Used to authenticate the server', da: 'Bruges til at autentificere serveren' },
        ],
      ],
      explanation: {
        en: 'HTTP defines requests and responses. TLS protects that exchange with encryption, integrity and server authentication, and the certificate is what authenticates the server.',
        da: 'HTTP definerer anmodninger og svar. TLS beskytter udvekslingen med kryptering, integritet og serverautentificering, og certifikatet er det, der autentificerer serveren.',
      },
    }), retired: true },
    b.match({
      slug: 'http-terms.v2',
      section: 'HTTP and HTTPS',
      prompt: {
        en: 'The browser opens https://example.com/about.html. The TLS handshake presents example.com’s certificate, then the HTTP request GET /about.html is sent. Match each term to its role in that exchange.',
        da: 'Browseren åbner https://example.com/about.html. TLS-håndtrykket viser certifikatet for example.com, og derefter sendes HTTP-forespørgslen GET /about.html. Match hvert begreb med dets rolle i udvekslingen.',
      },
      pairs: [
        [{ en: 'HTTP', da: 'HTTP' }, { en: 'Defines the request and response messages', da: 'Definerer forespørgsels- og svarmeddelelserne' }],
        [{ en: 'TLS', da: 'TLS' }, { en: 'Encrypts and authenticates the connection', da: 'Krypterer og autentificerer forbindelsen' }],
        [{ en: 'Certificate', da: 'Certifikat' }, { en: 'Identifies the server during the TLS handshake', da: 'Identificerer serveren under TLS-håndtrykket' }],
      ],
      explanation: {
        en: 'HTTP supplies the request and response messages, such as GET /about.html. TLS protects the connection with encryption and authentication, and the certificate identifies example.com during the TLS handshake.',
        da: 'HTTP leverer forespørgsels- og svarmeddelelserne, fx GET /about.html. TLS beskytter forbindelsen med kryptering og autentificering, og certifikatet identificerer example.com under TLS-håndtrykket.',
      },
    }),

    // Hosting and Content Delivery
    b.single({
      slug: 'who-is-the-host',
      section: 'Hosting and Content Delivery',
      prompt: {
        en: 'Mia copies her finished site to a company that serves it from one web server, so browsers around the world can request its pages. What is that company called?',
        da: 'Mia kopierer sit færdige websted til en virksomhed, der serverer det fra én webserver, så browsere i hele verden kan anmode om dens sider. Hvad kaldes den virksomhed?',
      },
      options: [
        { en: 'A web host', da: 'En webhost' },
        { en: 'An internet service provider', da: 'En internetudbyder' },
        { en: 'A content delivery network', da: 'Et content delivery network' },
        { en: 'A DNS resolver', da: 'En DNS-resolver' },
      ],
      answer: 0,
      explanation: {
        en: 'A web host serves a site’s resources. An ISP connects customers to other networks, and a CDN distributes resources across many servers.',
        da: 'En webhost serverer et websteds ressourcer. En internetudbyder forbinder kunder med andre netværk, og et CDN distribuerer ressourcer på mange servere.',
      },
    }),
    b.single({
      slug: 'cdn-near-users',
      section: 'Hosting and Content Delivery',
      prompt: {
        en: 'A news site’s images can be served from many different servers, so each request is handled nearer to the user. What is that arrangement called?',
        da: 'Et nyhedssites billeder kan serveres fra mange forskellige servere, så hver anmodning håndteres tættere på brugeren. Hvad kaldes den ordning?',
      },
      options: [
        { en: 'A content delivery network (CDN)', da: 'Et content delivery network (CDN)' },
        { en: 'An intranet', da: 'Et intranet' },
        { en: 'A local HTTP server', da: 'En lokal HTTP-server' },
        { en: 'A home router', da: 'En hjemmerouter' },
      ],
      answer: 0,
      explanation: {
        en: 'A CDN distributes resources through multiple servers so requests can be handled nearer to users. An intranet is about restricting access, not about distributing load.',
        da: 'Et CDN distribuerer ressourcer gennem flere servere, så anmodninger kan håndteres tættere på brugerne. Et intranet handler om at begrænse adgang, ikke om at fordele belastningen.',
      },
    }),
    b.categorise({
      slug: 'intranet-extranet-public',
      section: 'Hosting and Content Delivery',
      prompt: {
        en: 'Sort each site by who can reach it.',
        da: 'Sortér hvert websted efter, hvem der kan nå det.',
      },
      categories: [
        { en: 'Intranet', da: 'Intranet' },
        { en: 'Extranet', da: 'Extranet' },
        { en: 'Open to everyone', da: 'Åbent for alle' },
      ],
      items: [
        [
          { en: 'A staff handbook that only the organisation’s employees can open', da: 'En medarbejderhåndbog, som kun organisationens medarbejdere kan åbne' },
          0,
        ],
        [
          { en: 'An order portal that selected suppliers log into', da: 'En ordreportal, som udvalgte leverandører logger ind på' },
          1,
        ],
        [
          { en: 'A payroll app restricted to the organisation', da: 'En løn-app, der er begrænset til organisationen' },
          0,
        ],
        [
          { en: 'A dashboard shared with selected business partners', da: 'Et dashboard, der deles med udvalgte samarbejdspartnere' },
          1,
        ],
        [
          { en: 'The organisation’s public marketing website', da: 'Organisationens offentlige marketingswebsted' },
          2,
        ],
        [
          { en: 'A product catalogue anyone on the internet can browse', da: 'Et produktkatalog, som alle på internettet kan se' },
          2,
        ],
      ],
      explanation: {
        en: 'An intranet restricts access to an organisation. An extranet extends selected access to outside partners. A public site is open to everyone on the internet.',
        da: 'Et intranet begrænser adgangen til en organisation. Et extranet udvider adgangen til udvalgte eksterne partnere. Et offentligt websted er åbent for alle på internettet.',
      },
    }),
    { ...b.matrix({
      slug: 'hosting-facts',
      section: 'Hosting and Content Delivery',
      prompt: {
        en: 'Is each statement about hosting true or false?',
        da: 'Er hvert udsagn om hosting sandt eller falsk?',
      },
      rows: [
        [
          { en: 'A web host serves a site’s resources.', da: 'En webhost serverer et websteds ressourcer.' },
          0,
        ],
        [
          { en: 'A CDN serves every request from one single central server.', da: 'Et CDN serverer hver anmodning fra én enkelt central server.' },
          1,
        ],
        [
          { en: 'An intranet is open to everyone on the internet.', da: 'Et intranet er åbent for alle på internettet.' },
          1,
        ],
        [
          { en: 'An extranet extends selected access to outside partners.', da: 'Et extranet udvider adgangen til udvalgte eksterne partnere.' },
          0,
        ],
      ],
      explanation: {
        en: 'A web host serves the resources, and a CDN spreads them across multiple servers so requests are handled nearer to users. An intranet is closed to outsiders; an extranet opens selected access to partners.',
        da: 'En webhost serverer ressourcerne, og et CDN fordeler dem på flere servere, så anmodninger håndteres tættere på brugerne. Et intranet er lukket for udefrakommende; et extranet åbner udvalgt adgang for partnere.',
      },
    }), retired: true },
    b.matrix({
      slug: 'hosting-facts.v2',
      section: 'Hosting and Content Delivery',
      prompt: {
        en: 'A company runs an intranet for staff, an extranet order portal for selected suppliers and a public catalogue. Its images are served by a CDN, while the pages come from one web host. For each statement, choose True or False.',
        da: 'En virksomhed kører et intranet for medarbejderne, en extranet-ordreportal for udvalgte leverandører og et offentligt katalog. Billederne serveres via et CDN, mens siderne kommer fra én webhost. Vælg Sandt eller Falsk for hvert udsagn.',
      },
      rows: [
        [{ en: 'The web host serves the site’s resources.', da: 'Webhosten serverer webstedets ressourcer.' }, 0],
        [{ en: 'The CDN serves every request from one central server.', da: 'CDN’et serverer hver forespørgsel fra én central server.' }, 1],
        [{ en: 'The intranet is open to everyone on the internet.', da: 'Intranettet er åbent for alle på internettet.' }, 1],
        [{ en: 'The extranet gives selected outside partners access.', da: 'Extranettet giver udvalgte eksterne partnere adgang.' }, 0],
      ],
      explanation: {
        en: 'The web host serves the pages, while the CDN spreads image requests across servers nearer to users. The intranet is restricted to staff; the extranet opens selected access to suppliers or partners.',
        da: 'Webhosten serverer siderne, mens CDN’et fordeler billedforespørgsler på servere tættere på brugerne. Intranettet er begrænset til medarbejderne; extranettet åbner udvalgt adgang for leverandører eller partnere.',
      },
    }),
  ],
};
