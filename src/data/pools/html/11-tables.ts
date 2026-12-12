import { poolBuilder } from '../builders';
import type { NotePool } from '../types';

const noteId = 'web.html.11-tables';
const b = poolBuilder('web1', noteId, ['web1.html-fundamentals']);

export const pool: NotePool = {
  noteId,
  questions: [
    // Caption and headers
    { ...b.single({
      slug: 'caption-placement',
      section: 'Caption and headers',
      prompt: {
        en: 'Where must the caption element go?',
        da: 'Hvor skal caption-elementet stå?',
      },
      options: [
        { en: 'Directly inside table, before its other content.', da: 'Direkte inde i table, før dets øvrige indhold.' },
        { en: 'Inside the first tr, before the th cells.', da: 'Inde i den første tr, før th-cellerne.' },
        { en: 'Directly before the table element.', da: 'Direkte før table-elementet.' },
        { en: 'Inside a thead group.', da: 'Inde i en thead-gruppe.' },
      ],
      answer: 0,
      explanation: {
        en: 'Put caption first inside table. It gives the table a name that assistive technology can associate with it.',
        da: 'Sæt caption først i table. Det giver tabellen et navn, som hjælpemidler kan knytte til tabellen.',
      },
    }), retired: true },
    b.single({
      slug: 'caption-placement.v2',
      section: 'Caption and headers',
      prompt: {
        en: 'The `<caption>` is after the `<thead>` in the table below. Which statement describes the required placement?',
        da: 'Tabellens `<caption>` står efter `<thead>` nedenfor. Hvor skal den placeres?',
      },
      code: '<table>\n    <thead>\n        <tr><th scope="col">Day</th><th scope="col">Room</th></tr>\n    </thead>\n    <caption>Room availability</caption>\n    <tbody>\n        <tr><th scope="row">Monday</th><td>Closed</td></tr>\n    </tbody>\n</table>',
      language: 'html',
      options: [
        { en: 'The caption belongs directly inside table, before the other content.', da: 'Tabellens `<caption>` skal stå direkte i `<table>`, før det øvrige indhold.' },
        { en: 'The caption belongs inside the first tr, before the th cells.', da: 'Tabellens `<caption>` skal stå i den første `<tr>`, før `<th>`-cellerne.' },
        { en: 'The caption belongs directly before the table element.', da: 'Tabellens `<caption>` skal stå lige før `<table>`.' },
        { en: 'The caption belongs inside the thead group.', da: 'Tabellens `<caption>` skal stå i `<thead>`.' },
      ],
      answer: 0,
      explanation: {
        en: 'A caption is the table\'s name and must be the first child of table, before thead, tbody or rows. A heading outside the table is not associated with it in the same way.',
        da: 'En caption er tabellens navn og skal være det første barn af table, før thead, tbody eller rækker. En overskrift uden for tabellen knyttes ikke til den på samme måde.',
      },
    }),

    { ...b.matrix({
      slug: 'caption-header-facts',
      section: 'Caption and headers',
      prompt: {
        en: 'Are the statements about table markup true or false?',
        da: 'Er udsagnene om tabellers HTML-kode sande eller falske?',
      },
      rows: [
        [{ en: 'caption belongs directly inside table.', da: 'caption hører direkte inde i table.' }, 0],
        [{ en: 'A caption is required for every table.', da: 'En caption er påkrævet for enhver tabel.' }, 1],
        [{ en: 'scope="col" identifies a column header.', da: 'scope="col" angiver en kolonneheader.' }, 0],
        [{ en: 'Tables show a visible grid by default.', da: 'Tabeller viser en synlig gitterlinje som standard.' }, 1],
      ],
      explanation: {
        en: 'A caption is optional; when present, it names the table. Use th for actual headers, and remember that borders are a CSS choice, so tables do not automatically display a grid.',
        da: 'En caption er valgfri; når den er der, navngiver den tabellen. Brug th til rigtige headere, og husk at kanter er et CSS-valg, så tabeller ikke automatisk viser en gitterlinje.',
      },
    }), retired: true },
    b.multi({
      slug: 'caption-header-facts.v2',
      section: 'Caption and headers',
      prompt: {
        en: 'The table below uses a caption and header cells. Which statements are correct? Select all that apply.',
        da: 'Tabellen nedenfor bruger en caption og header-celler. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<table>\n    <caption>Room availability</caption>\n    <tr><th scope="col">Day</th><th scope="col">Room</th></tr>\n    <tr><th scope="row">Monday</th><td>Closed</td></tr>\n</table>',
      language: 'html',
      options: [
        { en: 'The caption names the table.', da: 'Caption navngiver tabellen.' },
        { en: 'A caption is required for every table.', da: 'En caption er påkrævet for enhver tabel.' },
        { en: 'scope="col" identifies a column header.', da: 'scope="col" angiver en kolonneheader.' },
        { en: 'scope="row" identifies a row header.', da: 'scope="row" angiver en rækkeheader.' },
        { en: 'The table shows a visible grid by default.', da: 'Tabellen viser et synligt gitter som standard.' },
      ],
      answers: [0, 2, 3],
      explanation: {
        en: 'The caption names the table, scope="col" marks column headers, and scope="row" marks the row header. A caption is optional, and borders are a CSS choice, so the table does not automatically show a grid.',
        da: 'Caption navngiver tabellen, scope="col" markerer kolonneheadere, og scope="row" markerer rækkeheaderen. En caption er valgfri, og kanter er et CSS-valg, så tabellen viser ikke automatisk et gitter.',
      },
    }),

    { ...b.single({
      slug: 'id-headers-for-complex',
      section: 'Caption and headers',
      prompt: {
        en: 'A wide schedule spans several row groups and column groups. When may a table need explicit id and headers associations instead of plain scope?',
        da: 'Et bredt skema spænder over flere rækkegrupper og kolonnegrupper. Hvornår kan en tabel behøve eksplicitte id- og headers-forbindelser i stedet for almindelig scope?',
      },
      options: [
        { en: 'For complex tables; simpler structures are usually easier to read.', da: 'Til komplekse tabeller; enklere strukturer er normalt lettere at læse.' },
        { en: 'For every table that has a caption.', da: 'Til alle tabeller med en caption.' },
        { en: 'Only when CSS styles the borders.', da: 'Kun når CSS giver kanterne en stil.' },
        { en: 'Never; scope is always enough.', da: 'Aldrig; scope er altid nok.' },
      ],
      answer: 0,
      explanation: {
        en: 'If scope cannot describe a complex cell’s headers, give each header an id. List those IDs in the data cell’s headers attribute so assistive technology can identify the relevant headers.',
        da: 'Hvis scope ikke kan beskrive, hvilke overskrifter der hører til en celle, så giv hver overskrift et id. Angiv disse id’er i datacellens headers-attribut, så hjælpemidler kan finde de relevante overskrifter.',
      },
    }), retired: true },
    b.single({
      slug: 'id-headers-for-complex.v2',
      section: 'Caption and headers',
      prompt: {
        en: 'The 09:00 cell needs explicit header associations. Which headers value lists its row header and its two column headers?',
        da: '09:00-cellen har brug for eksplicitte header-forbindelser. Hvilken headers-værdi angiver dens rækkeheader og dens to kolonneheadere?',
      },
      code: '<table>\n    <tr>\n        <th id="room" rowspan="2">Room</th>\n        <th id="morning" colspan="2">Morning</th>\n    </tr>\n    <tr>\n        <th id="open">Opens</th>\n        <th id="close">Closes</th>\n    </tr>\n    <tr>\n        <th id="room-a" scope="row">Room A</th>\n        <td id="open-a">09:00</td>\n        <td>10:00</td>\n    </tr>\n</table>',
      language: 'html',
      options: [
        { en: 'headers="room-a morning open"', da: 'headers="room-a morning open"' },
        { en: 'headers="room-a"', da: 'headers="room-a"' },
        { en: 'headers="morning open"', da: 'headers="morning open"' },
        { en: 'headers="room"', da: 'headers="room"' },
      ],
      answer: 0,
      explanation: {
        en: 'The row header is room-a. The column group header is morning, and the column header above the cell is open. Listing all three IDs in headers lets assistive technology identify the row and both column headers for the 09:00 cell.',
        da: 'Rækkeheaderen er room-a. Kolonnegruppens header er morning, og kolonneheaderen over cellen er open. Når alle tre id\'er står i headers, kan hjælpemidler finde både rækken og de to kolonneheadere for 09:00-cellen.',
      },
    }),

    b.bug({
      slug: 'bold-td-instead-of-th',
      section: 'Caption and headers',
      prompt: {
        en: 'The first cell of the data row should be a real row header for screen readers. Mark the line with the bug.',
        da: 'Den første celle i datarækken skal være en rigtig rækkeheader for skærmlæsere. Markér linjen med fejlen.',
      },
      code: '<table>\n    <caption>Drink prices</caption>\n    <tr><th scope="col">Drink</th><th scope="col">Price</th></tr>\n    <tr><td style="font-weight: bold;">Tea</td><td>20 kr.</td></tr>\n</table>',
      line: 4,
      language: 'html',
      explanation: {
        en: 'A bold td only looks like a header; th with scope="row" creates the header relationship screen readers announce when users move between cells.',
        da: 'En fed td ligner kun en header; th med scope="row" skaber den header-relation, som skærmlæsere læser op, når brugerne flytter sig mellem celler.',
      },
    }),
    b.typed({
      slug: 'write-row-scope',
      section: 'Caption and headers',
      prompt: {
        en: 'Complete the header cell so screen readers know it names the row.',
        da: 'Udfyld headercellen, så skærmlæsere ved, at den navngiver rækken.',
      },
      code: '<tr><th {{answer}}>Tea</th><td>20 kr.</td></tr>',
      expected: 'scope="row"',
      alternatives: ["scope='row'"],
      language: 'html',
      explanation: {
        en: 'scope="row" marks a row header, just as scope="col" marks a column header.',
        da: 'scope="row" markerer en rækkeheader, ligesom scope="col" markerer en kolonneheader.',
      },
    }),
    { ...b.categorise({
      slug: 'table-anatomy-groups',
      section: 'Caption and headers',
      prompt: {
        en: 'Sort each element by its function in a table.',
        da: 'Sortér hvert element efter dets funktion i en tabel.',
      },
      categories: [
        { en: 'Cell element', da: 'Celleelement' },
        { en: 'Row or row-group element', da: 'Række- eller rækkegruppeelement' },
        { en: 'Table name or column definitions', da: 'Tabelnavn eller kolonnedefinitioner' },
      ],
      items: [
        [{ en: '<th>', da: '<th>' }, 0],
        [{ en: '<td>', da: '<td>' }, 0],
        [{ en: '<tr>', da: '<tr>' }, 1],
        [{ en: '<tbody>', da: '<tbody>' }, 1],
        [{ en: '<tfoot>', da: '<tfoot>' }, 1],
        [{ en: '<caption>', da: '<caption>' }, 2],
        [{ en: '<colgroup>', da: '<colgroup>' }, 2],
        [{ en: '<col>', da: '<col>' }, 2],
      ],
      explanation: {
        en: 'th and td are cells; tr and the row groups thead, tbody and tfoot organise rows; caption names the table while colgroup and col identify columns.',
        da: 'th og td er celler; tr og rækkegrupperne thead, tbody og tfoot organiserer rækker; caption navngiver tabellen, mens colgroup og col identificerer kolonner.',
      },
    }), retired: true },
    b.match({
      slug: 'table-anatomy-groups.v2',
      section: 'Caption and headers',
      prompt: {
        en: 'The fragments below come from a real table. Match each fragment with its role.',
        da: 'Fragmenterne nedenfor kommer fra en rigtig tabel. Match hvert fragment med dets rolle.',
      },
      pairs: [
        [{ code: '<th scope="col">Day</th>' }, { en: 'A column header cell', da: 'En kolonneheader-celle' }],
        [{ code: '<td>09:00</td>' }, { en: 'A data cell', da: 'En datacelle' }],
        [{ code: '<tr>...</tr>' }, { en: 'A row', da: 'En række' }],
        [{ code: '<tbody>...</tbody>' }, { en: 'A body row group', da: 'En rækkegruppe til tabelkroppen' }],
        [{ code: '<caption>Room availability</caption>' }, { en: 'The table\'s name', da: 'Tabellens navn' }],
        [{ code: '<colgroup><col></colgroup>' }, { en: 'A column definition group', da: 'En gruppe med kolonnedefinitioner' }],
      ],
      explanation: {
        en: 'th is a header cell, td a data cell, and tr one row. tbody groups the body rows, caption names the table, and colgroup with col defines columns. None of these is interchangeable with the others.',
        da: 'th er en header-celle, td en datacelle, og tr én række. tbody grupperer tabelkroppens rækker, caption navngiver tabellen, og colgroup med col definerer kolonner. Ingen af dem kan uden videre erstattes af de andre.',
      },
    }),


    // Row groups
    b.single({
      slug: 'browser-inserts-tbody',
      section: 'Row groups',
      prompt: {
        en: 'A table\'s rows are written directly inside table, with no tbody in the source. What does the browser do?',
        da: 'En tabels rækker er skrevet direkte inde i table uden tbody i kilden. Hvad gør browseren?',
      },
      options: [
        { en: 'It may insert a tbody element in the DOM.', da: 'Den kan indsætte et tbody-element i DOM\'en.' },
        { en: 'It removes the tr elements and rebuilds the table.', da: 'Den fjerner tr-elementerne og bygger tabellen op igen.' },
        { en: 'It reports the table as invalid and shows nothing.', da: 'Den melder tabellen ugyldig og viser intet.' },
        { en: 'It wraps every tr in its own tbody.', da: 'Den lægger hver tr i sin egen tbody.' },
      ],
      answer: 0,
      explanation: {
        en: 'Browsers can insert a tbody element in the DOM when source rows are written directly inside table.',
        da: 'Browsere kan indsætte et tbody-element i DOM\'en, når kildens rækker er skrevet direkte inde i table.',
      },
    }),
    { ...b.match({
      slug: 'row-group-roles',
      section: 'Row groups',
      prompt: {
        en: 'Match each element with its role in the table.',
        da: 'Match hvert element med dets rolle i tabellen.',
      },
      pairs: [
        [{ code: '<thead>' }, { en: 'Groups the header rows', da: 'Grupperer header-rækkerne' }],
        [{ code: '<tbody>' }, { en: 'Groups the body rows of data', da: 'Grupperer tabelkroppens datarækker' }],
        [{ code: '<tfoot>' }, { en: 'Groups the summary rows, such as a total', da: 'Grupperer opsummeringsrækkerne, fx en total' }],
        [{ code: '<caption>' }, { en: 'Names the whole table', da: 'Navngiver hele tabellen' }],
      ],
      explanation: {
        en: 'thead, tbody and tfoot group header, body and summary rows; caption sits directly inside table and names it.',
        da: 'thead, tbody og tfoot grupperer header-, tabelkrops- og opsummeringsrækker; caption står direkte inde i table og navngiver den.',
      },
    }), retired: true },
    b.bug({
      slug: 'row-group-roles.v2',
      section: 'Row groups',
      prompt: {
        en: 'The total row belongs in a tfoot group, not with the body rows. Mark the line that places it in the wrong group.',
        da: 'Total-rækken hører i en tfoot-gruppe, ikke sammen med tabelkroppens rækker. Markér den linje, der placerer den i den forkerte gruppe.',
      },
      code: '<table>\n    <caption>Order total</caption>\n    <thead>\n        <tr><th scope="col">Item</th><th scope="col">Cost</th></tr>\n    </thead>\n    <tbody>\n        <tr><th scope="row">Tea</th><td>20 kr.</td></tr>\n        <tr><th scope="row">Total</th><td>20 kr.</td></tr>\n    </tbody>\n</table>',
      line: 8,
      language: 'html',
      explanation: {
        en: 'tbody groups the body rows, while tfoot groups summary rows such as a total. The Total row on line 8 is inside tbody; move it into a tfoot group after the body rows.',
        da: 'tbody grupperer tabelkroppens rækker, mens tfoot grupperer opsummeringsrækker som en total. Total-rækken på linje 8 står inde i tbody; flyt den til en tfoot-gruppe efter tabelkroppens rækker.',
      },
    }),

    b.single({
      slug: 'why-row-groups',
      section: 'Row groups',
      prompt: {
        en: 'Why add thead, tbody and tfoot when the table also works without them?',
        da: 'Hvorfor tilføje thead, tbody og tfoot, når tabellen også virker uden dem?',
      },
      options: [
        { en: 'They support styling and can help browsers repeat headers in printed tables.', da: 'De understøtter styling og kan hjælpe browsere med at gentage headers i udskrevne tabeller.' },
        { en: 'They make the table render faster.', da: 'De gør, at tabellen gengives hurtigere.' },
        { en: 'They are required before the table can validate.', da: 'De er påkrævet, før tabellen kan valideres.' },
        { en: 'They let colspan work across several rows.', da: 'De gør det muligt for colspan at virke på tværs af flere rækker.' },
      ],
      answer: 0,
      explanation: {
        en: 'Row groups let you style headers, data and totals separately. A browser can also repeat the thead rows on each printed page.',
        da: 'Med rækkegrupper kan du give overskrifter, data og totaler hver sin stil. Browseren kan også gentage rækkerne i thead på hver udskrevet side.',
      },
    }),

    // `colspan` and `rowspan`
    b.single({
      slug: 'colspan-meaning',
      section: '`colspan` and `rowspan`',
      prompt: {
        en: 'How does the HTML place the cell containing Closed?',
        da: 'Hvordan placerer HTML-koden cellen med teksten Closed?',
      },
      code: '<table>\n    <tr><th scope="col">Day</th><th scope="col">Room A</th><th scope="col">Room B</th></tr>\n    <tr><th scope="row">Monday</th><td colspan="2">Closed</td></tr>\n</table>',
      language: 'html',
      options: [
        { en: 'It occupies both room columns of its row.', da: 'Den fylder begge kolonner i sin række.' },
        { en: 'It is duplicated in the next row.', da: 'Den kopieres til næste række.' },
        { en: 'It creates a second row for the day.', da: 'Den laver en ekstra række til dagen.' },
        { en: 'It merges its row with the row above.', da: 'Den fletter sin række med rækken over.' },
      ],
      answer: 0,
      explanation: {
        en: 'colspan="2" makes the cell occupy two columns; cells covered by a span are not repeated in the affected rows.',
        da: 'colspan="2" får cellen til at fylde to kolonner; celler dækket af et span gentages ikke i de berørte rækker.',
      },
    }),
    { ...b.single({
      slug: 'rowspan-covered-cell',
      section: '`colspan` and `rowspan`',
      prompt: {
        en: 'The header cell for Tuesday has rowspan="2". What must the next row leave out?',
        da: 'Header-cellen for Tuesday har rowspan="2". Hvad skal næste række undlade?',
      },
      options: [
        { en: 'Its own day cell, because the span already covers it.', da: 'Dens egen dag-celle, fordi spannet allerede dækker den.' },
        { en: 'Its data cells; a rowspan empties the rest of the row.', da: 'Dens dataceller; et rowspan tømmer resten af rækken.' },
        { en: 'Nothing; every row needs a full set of cells.', da: 'Intet; hver række skal have et fuldt sæt celler.' },
        { en: 'Its th cells only when the day is the same.', da: 'Dens th-celler, kun når dagen er den samme.' },
      ],
      answer: 0,
      explanation: {
        en: 'rowspan="2" makes the day cell occupy two rows, so the following row starts directly with its data cells; covered cells are not repeated.',
        da: 'rowspan="2" får dag-cellen til at fylde to rækker, så næste række starter direkte med sine dataceller; dækkede celler gentages ikke.',
      },
    }), retired: true },
    b.single({
      slug: 'rowspan-covered-cell.v2',
      section: '`colspan` and `rowspan`',
      prompt: {
        en: 'The table below uses rowspan="2" for Tuesday. Which row must the source write next?',
        da: 'Tabellen nedenfor bruger rowspan="2" til Tuesday. Hvilken række skal kilden skrive derefter?',
      },
      code: '<table>\n    <caption>Room availability</caption>\n    <thead>\n        <tr><th scope="col">Day</th><th scope="col">Room A</th><th scope="col">Room B</th></tr>\n    </thead>\n    <tbody>\n        <tr><th scope="rowgroup" rowspan="2">Tuesday</th><td>09:00</td><td>10:00</td></tr>\n        <!-- next row -->\n    </tbody>\n</table>',
      language: 'html',
      options: [
        { en: '<tr><td>14:00</td><td>15:00</td></tr>', da: '<tr><td>14:00</td><td>15:00</td></tr>' },
        { en: '<tr><th scope="rowgroup">Tuesday</th><td>14:00</td><td>15:00</td></tr>', da: '<tr><th scope="rowgroup">Tuesday</th><td>14:00</td><td>15:00</td></tr>' },
        { en: '<tr><td>14:00</td><td>15:00</td><td>16:00</td></tr>', da: '<tr><td>14:00</td><td>15:00</td><td>16:00</td></tr>' },
        { en: '<tr><th scope="row">Tuesday</th><td>14:00</td><td>15:00</td></tr>', da: '<tr><th scope="row">Tuesday</th><td>14:00</td><td>15:00</td></tr>' },
      ],
      answer: 0,
      explanation: {
        en: 'The Tuesday header already occupies the day column in both rows. Repeating it creates an extra cell and shifts the data. The next row starts directly with its two data cells: 14:00 and 15:00.',
        da: 'Tuesday-overskriften fylder allerede dag-kolonnen i begge rækker. Hvis den gentages, opstår der en ekstra celle, og dataene forskydes. Den næste række starter direkte med sine to dataceller: 14:00 og 15:00.',
      },
    }),

    b.typed({
      slug: 'write-colspan',
      section: '`colspan` and `rowspan`',
      prompt: {
        en: 'Write the attribute that lets one cell occupy both room columns.',
        da: 'Skriv attributten, der lader én celle fylde begge kolonner.',
      },
      code: '<tr><th scope="row">Monday</th><td {{answer}}>Closed</td></tr>',
      expected: 'colspan="2"',
      alternatives: ["colspan='2'"],
      language: 'html',
      explanation: {
        en: 'colspan states how many columns the cell spans; the covered columns hold no cells of their own.',
        da: 'colspan angiver, hvor mange kolonner cellen spænder over; de dækkede kolonner indeholder ingen egne celler.',
      },
    }),
    b.bug({
      slug: 'spanned-cell-repeated',
      section: '`colspan` and `rowspan`',
      prompt: {
        en: 'Tuesday should occupy the day column across both of its rows. Mark the line with the bug.',
        da: 'Tuesday skal fylde dag-kolonnen på tværs af begge sine rækker. Markér linjen med fejlen.',
      },
      code: '<tbody>\n    <tr><th scope="rowgroup" rowspan="2">Tuesday</th><td>09:00</td><td>10:00</td></tr>\n    <tr><th scope="rowgroup">Tuesday</th><td>14:00</td><td>15:00</td></tr>\n</tbody>',
      line: 3,
      language: 'html',
      explanation: {
        en: 'The first Tuesday cell spans both rows. Remove the extra Tuesday header from the second row so it starts with 14:00.',
        da: 'Den første Tuesday-celle dækker begge rækker. Fjern den ekstra Tuesday-overskrift fra anden række, så rækken begynder med 14:00.',
      },
    }),
    b.single({
      slug: 'overlapping-spans',
      section: '`colspan` and `rowspan`',
      prompt: {
        en: 'A table uses overlapping rowspans to copy a complicated printed form. What does good table markup advise?',
        da: 'En tabel bruger overlappende rowspan-attributter til at efterligne en kompliceret papirformular. Hvordan bør man i stedet strukturere tabellen?',
      },
      options: [
        { en: 'Keep spans as simple as the data allows; overlapping spans make header relationships hard to follow.', da: 'Hold span så enkle som dataene tillader; overlappende span gør header-relationerne svære at følge.' },
        { en: 'Use as many spans as possible so no cell is repeated.', da: 'Brug så mange span som muligt, så ingen celle gentages.' },
        { en: 'Replace every th with td when spans overlap.', da: 'Erstat hver th med td, når span overlapper.' },
        { en: 'Overlapping spans are required for screen readers to understand the table.', da: 'Overlappende span er nødvendige, for at skærmlæsere forstår tabellen.' },
      ],
      answer: 0,
      explanation: {
        en: 'Two cells must not occupy the same position in the table grid. Use the fewest spans you need so each data cell’s headers are clear.',
        da: 'To celler må ikke optage samme plads i tabellens gitter. Brug kun de nødvendige spænd, så det er tydeligt, hvilke overskrifter der hører til hver datacelle.',
      },
    }),
    b.single({
      slug: 'shared-header-scope',
      section: '`colspan` and `rowspan`',
      prompt: {
        en: 'A <tbody> has two rows for Tuesday. A single <th> labelled Tuesday spans both rows and serves as their shared header. Which scope value fits?',
        da: 'Et <tbody>-element indeholder to rækker for tirsdag. Én <th>-celle med teksten Tuesday dækker begge rækker og fungerer som fælles overskrift. Hvilken scope-værdi passer?',
      },
      options: [
        { en: 'scope="rowgroup"', da: 'scope="rowgroup"' },
        { en: 'scope="row"', da: 'scope="row"' },
        { en: 'scope="col"', da: 'scope="col"' },
        { en: 'scope="rowspan"', da: 'scope="rowspan"' },
      ],
      answer: 0,
      explanation: {
        en: 'The <tbody> defines the row group. The rowspan sets how far the header cell extends, and scope="rowgroup" associates the header with the group’s cells.',
        da: '<tbody> afgrænser rækkegruppen. rowspan angiver, hvor mange rækker overskriftscellen dækker, og scope="rowgroup" knytter overskriften til cellerne i gruppen.',
      },
    }),

    // Column groups
    { ...b.single({
      slug: 'col-set-width',
      section: 'Column groups',
      prompt: {
        en: 'Which markup can set a width for the table\'s second column?',
        da: 'Hvilken HTML-kode kan angive bredden på tabellens anden kolonne?',
      },
      options: [
        { en: 'A col inside colgroup can carry the width.', da: 'En col inde i colgroup kan bære bredden.' },
        { en: 'The column\'s first td can be stretched with colspan.', da: 'Kolonnens første td kan strækkes med colspan.' },
        { en: 'A tr can carry the column\'s width.', da: 'En tr kan bære kolonnens bredde.' },
        { en: 'thead can set widths for all columns.', da: 'thead kan sætte bredder for alle kolonner.' },
      ],
      answer: 0,
      explanation: {
        en: 'colgroup and col identify columns for a limited set of CSS properties, including width and background; they do not wrap cells.',
        da: 'colgroup og col identificerer kolonner for en begrænset mængde CSS-egenskaber, herunder width og background; de omslutter ikke celler.',
      },
    }), retired: true },
    b.single({
      slug: 'col-set-width.v2',
      section: 'Column groups',
      prompt: {
        en: 'Which statement about the second column in the table below is correct?',
        da: 'Hvilket udsagn om den anden kolonne i tabellen nedenfor er korrekt?',
      },
      code: '<style>\n    .capacity { width: 8rem; background: #f5f5f5; }\n</style>\n<table>\n    <caption>Room capacities</caption>\n    <colgroup>\n        <col>\n        <col class="capacity">\n    </colgroup>\n    <tr><th scope="col">Room</th><th scope="col">Seats</th></tr>\n    <tr><th scope="row">A</th><td>20</td></tr>\n</table>',
      language: 'html',
      options: [
        { en: 'The capacity class on the second col can set its width and background.', da: 'Klassen capacity på den anden col kan sætte dens bredde og baggrund.' },
        { en: 'The col wraps the second column\'s td cells.', da: 'Col omslutter den anden kolonnes td-celler.' },
        { en: 'A width attribute on tr sets the column width.', da: 'En width-attribut på tr sætter kolonnebredden.' },
        { en: 'thead sets widths for all columns.', da: 'Thead sætter bredder for alle kolonner.' },
      ],
      answer: 0,
      explanation: {
        en: 'colgroup and col identify columns for a limited set of styles, including width and background, but they do not wrap cells. A tr or thead does not set individual column widths in this way.',
        da: 'colgroup og col identificerer kolonner for en begrænset mængde stilarter, herunder bredde og baggrund, men de omslutter ikke celler. En tr eller thead sætter ikke enkelte kolonnebredder på denne måde.',
      },
    }),

    { ...b.matrix({
      slug: 'col-facts',
      section: 'Column groups',
      prompt: {
        en: 'Are the statements about column groups true or false?',
        da: 'Er udsagnene om kolonnegrupper sande eller falske?',
      },
      rows: [
        [{ en: 'col elements can set a column background.', da: 'col-elementer kan sætte en kolonnes baggrund.' }, 0],
        [{ en: 'Text colour set on col flows down to the td cells.', da: 'Tekstfarve sat på col flyder ned i td-cellerne.' }, 1],
        [{ en: 'colgroup wraps the cells of its columns.', da: 'colgroup omslutter sine kolonners celler.' }, 1],
        [{ en: 'A cell\'s own background can cover the column background.', da: 'En celles egen baggrund kan dække kolonnens baggrund.' }, 0],
        [{ en: 'scope="colgroup" identifies a header for a column group.', da: 'scope="colgroup" angiver en header for en kolonnegruppe.' }, 0],
      ],
      explanation: {
        en: 'A col can set a column background. A cell or row background can cover it. Cells are not children of col, so they do not inherit its text colour. Use scope="colgroup" on a header for a column group.',
        da: 'Et col-element kan angive kolonnens baggrund. En celle- eller rækkebaggrund kan dække den. Cellerne ligger ikke inde i col og arver derfor ikke dets tekstfarve. Brug scope="colgroup" på en overskrift for en kolonnegruppe.',
      },
    }), retired: true },
    b.multi({
      slug: 'col-facts.v2',
      section: 'Column groups',
      prompt: {
        en: 'The table and CSS below use a colgroup. Which statements are correct? Select all that apply.',
        da: 'Tabellen og CSS\'en nedenfor bruger en colgroup. Hvilke udsagn er korrekte? Vælg alle, der passer.',
      },
      code: '<style>\n    .capacity { background: #f5f5f5; }\n    col { color: red; }\n</style>\n<table>\n    <caption>Room capacities</caption>\n    <colgroup>\n        <col>\n        <col class="capacity">\n    </colgroup>\n    <tr><th scope="col">Room</th><th scope="col">Seats</th></tr>\n    <tr><th scope="row">A</th><td>20</td></tr>\n</table>',
      language: 'html',
      options: [
        { en: 'col elements can set a column background.', da: 'col-elementer kan sætte en kolonnes baggrund.' },
        { en: 'Text colour set on col flows down to the td cells.', da: 'Tekstfarve sat på col flyder ned i td-cellerne.' },
        { en: 'colgroup wraps the cells of its columns.', da: 'Colgroup omslutter sine kolonners celler.' },
        { en: 'A cell\'s own background can cover the column background.', da: 'En celles egen baggrund kan dække kolonnens baggrund.' },
        { en: 'scope="colgroup" identifies a header for a column group.', da: 'scope="colgroup" angiver en header for en kolonnegruppe.' },
      ],
      answers: [0, 3, 4],
      explanation: {
        en: 'A col can set a column background, and a cell or row background can cover it. Cells are not children of col, so they do not inherit its text colour. Use scope="colgroup" on a header for a column group.',
        da: 'En col kan angive en kolonnes baggrund, og en celle- eller rækkebaggrund kan dække den. Cellerne ligger ikke inde i col og arver derfor ikke dets tekstfarve. Brug scope="colgroup" på en header for en kolonnegruppe.',
      },
    }),


    // Borders and narrow layouts
    { ...b.single({
      slug: 'border-collapse-effect',
      section: 'Borders and narrow layouts',
      prompt: {
        en: 'What does border-collapse: collapse do to a table\'s borders?',
        da: 'Hvad gør border-collapse: collapse med en tabels kanter?',
      },
      options: [
        { en: 'Joins adjacent borders into one.', da: 'Sammenføjer tilstødende kanter til én.' },
        { en: 'Removes all borders from the table.', da: 'Fjerner alle tabellens kanter.' },
        { en: 'Adds extra space between the borders.', da: 'Tilføjer ekstra afstand mellem kanterne.' },
        { en: 'Rounds the corners of the table.', da: 'Afrunder tabellens hjørner.' },
      ],
      answer: 0,
      explanation: {
        en: 'border-collapse: collapse joins adjacent borders; border-spacing instead controls gaps when the borders use the separate model.',
        da: 'border-collapse: collapse sammenføjer tilstødende kanter; border-spacing styrer i stedet mellemrummene, når kanterne bruger den separate model.',
      },
    }), retired: true },
    b.single({
      slug: 'border-collapse-effect.v2',
      section: 'Borders and narrow layouts',
      prompt: {
        en: 'Two adjacent cells each have a 1px border. With the CSS below, what appears between them?',
        da: 'To tilstødende celler har hver en 1px-kant. Med CSS\'en nedenfor, hvad vises der mellem dem?',
      },
      code: 'table {\n    border-collapse: collapse;\n}\n\nth, td {\n    border: 1px solid #333;\n}',
      language: 'css',
      options: [
        { en: 'One shared 1px border.', da: 'Én fælles 1px-kant.' },
        { en: 'Two 1px borders separated by a gap.', da: 'To 1px-kanter adskilt af et mellemrum.' },
        { en: 'No border at all.', da: 'Ingen kant overhovedet.' },
        { en: 'A 2px border on each side.', da: 'En 2px-kant på hver side.' },
      ],
      answer: 0,
      explanation: {
        en: 'border-collapse: collapse joins adjacent borders, so the two 1px borders become one shared border. border-spacing controls gaps only when the separate border model is used.',
        da: 'border-collapse: collapse sammenføjer tilstødende kanter, så de to 1px-kanter bliver én fælles kant. border-spacing styrer kun mellemrum, når den separate kantmodel bruges.',
      },
    }),

    b.typed({
      slug: 'write-border-spacing',
      section: 'Borders and narrow layouts',
      prompt: {
        en: 'The table uses the separate border model. Complete the rule so adjacent cell borders have a 10px gap.',
        da: 'Tabellen bruger den separate kantmodel. Udfyld reglen, så tilstødende cellekanter har 10 px mellem sig.',
      },
      code: 'table {\n    border-collapse: separate;\n    {{answer}}\n}',
      expected: 'border-spacing: 10px;',
      alternatives: ['border-spacing: 10px', 'border-spacing: 10px 10px;', 'border-spacing: 10px 10px'],
      language: 'css',
      explanation: {
        en: 'border-spacing controls the gap between borders when border-collapse is separate; collapse instead joins adjacent borders.',
        da: 'border-spacing styrer afstanden mellem kanter, når border-collapse er separate; collapse sammenføjer i stedet tilstødende kanter.',
      },
    }),
    b.single({
      slug: 'wide-table-on-phone',
      section: 'Borders and narrow layouts',
      prompt: {
        en: 'A schedule table is wider than a phone screen. Which fix keeps the row and column relationships readable?',
        da: 'En skematabel er bredere end en telefonskærm. Hvilken løsning holder række- og kolonneforholdene læsbare?',
      },
      options: [
        { en: 'Put the table in a scrollable wrapper with overflow-x: auto.', da: 'Læg tabellen i en rullebar indpakning med overflow-x: auto.' },
        { en: 'Set the table\'s font-size very small so everything fits.', da: 'Sæt tabellens font-size meget lille, så alt får plads.' },
        { en: 'Delete the last columns of the table.', da: 'Slet tabellens sidste kolonner.' },
        { en: 'Convert the table to a paragraph of running text.', da: 'Omdan tabellen til et stykke løbende tekst.' },
      ],
      answer: 0,
      explanation: {
        en: 'Wrap the table in a container with overflow-x: auto. This keeps the text and table structure intact. Make it clear that the table can scroll, and check that it scrolls with the keyboard.',
        da: 'Læg tabellen i en beholder med overflow-x: auto, så tekst og tabelstruktur bevares. Gør det tydeligt, at tabellen kan rulles vandret, og kontrollér, at det virker med tastaturet.',
      },
    }),
    b.single({
      slug: 'stripes-do-not-replace-headers',
      section: 'Borders and narrow layouts',
      prompt: {
        en: 'A student replaces the header row with alternating row backgrounds to save space. What is the problem?',
        da: 'En studerende erstatter header-rækken med skiftende rækkebaggrunde for at spare plads. Hvad er problemet?',
      },
      options: [
        { en: 'Stripes can improve scanning, but they do not replace headers and clear text.', da: 'Striber kan gøre det lettere at overskue tabellen, men de erstatter ikke headers og tydelig tekst.' },
        { en: 'Stripes are equivalent to th as long as the colour contrast is strong.', da: 'Striber svarer til th, bare kontrasten er stærk nok.' },
        { en: 'Stripes must be added with colgroup.', da: 'Striber skal tilføjes med colgroup.' },
        { en: 'Striped tables do not work with screen readers at all.', da: 'Stribede tabeller virker slet ikke med skærmlæsere.' },
      ],
      answer: 0,
      explanation: {
        en: 'Alternating row backgrounds can improve scanning, but they do not replace headers or clear text.',
        da: 'Skiftende rækkebaggrunde kan forbedre overskueligheden, men de erstatter ikke headers eller tydelig tekst.',
      },
    }),
    b.single({
      slug: 'layout-table-objection',
      section: 'Borders and narrow layouts',
      prompt: {
        en: 'A team builds its page layout (nav beside content) as an HTML table. Why is that a problem?',
        da: 'Et team bygger sin sidelayout (nav ved siden af indhold) som en HTML-tabel. Hvorfor er det et problem?',
      },
      options: [
        { en: 'A layout table exposes misleading cell relationships and is harder to adapt to narrow screens; use CSS Grid or Flexbox.', da: 'En layouttabel viser vildledende celleforhold og er sværere at tilpasse til smalle skærme; brug CSS Grid eller Flexbox.' },
        { en: 'Tables render much slower than CSS layout.', da: 'Tabeller gengives meget langsommere end CSS-layout.' },
        { en: 'Layout tables always fail HTML validation.', da: 'Layouttabeller fejler altid HTML-validering.' },
        { en: 'A table may only contain table-specific elements such as tr and td.', da: 'En tabel må kun indeholde tabelelementer som tr og td.' },
      ],
      answer: 0,
      explanation: {
        en: 'Tables are for data such as prices, schedules and comparisons; for page layout use CSS Grid or Flexbox, because a layout table exposes misleading cell relationships.',
        da: 'Tabeller er til data som priser, skemaer og sammenligninger; til sidelayout bruges CSS Grid eller Flexbox, fordi en layouttabel viser vildledende celleforhold.',
      },
    }),
  ],
};
