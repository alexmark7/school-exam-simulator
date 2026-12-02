import type { UmlClass, UmlMaterial, UmlRelation } from '../../domain/types';

function classDiagram(
  id: string,
  title: string,
  description: string,
  classes: UmlClass[],
  relations: UmlRelation[],
): UmlMaterial {
  return { id: `pro1.uml.${id}`, type: 'uml', title, description, classes, relations };
}

function pair(
  from: string,
  to: string,
  kind: UmlRelation['kind'],
  fromMultiplicity?: string,
  toMultiplicity?: string,
): UmlMaterial {
  const symbol = {
    association: 'plain line',
    aggregation: `line with a hollow diamond at ${from}`,
    composition: `line with a filled diamond at ${from}`,
    generalization: `line with a hollow triangle at ${to}`,
  }[kind];
  return classDiagram(
    `${from}-${to}`,
    `${from} / ${to} — UML`,
    `${from} and ${to} are joined by a ${symbol}.${fromMultiplicity ? ` The multiplicity at ${from} is ${fromMultiplicity}.` : ''}${toMultiplicity ? ` The multiplicity at ${to} is ${toMultiplicity}.` : ''}`,
    [
      { name: from, x: 12, y: 12 },
      { name: to, x: 306, y: 12 },
    ],
    [{ from, to, kind, fromMultiplicity, toMultiplicity }],
  );
}

export const umlExamples = {
  room: classDiagram(
    'room',
    'Room — UML',
    'Room has − seats: int and + freeSeats(): int.',
    [{ name: 'Room', x: 12, y: 12, fields: ['- seats: int'], methods: ['+ freeSeats(): int'] }],
    [],
  ),
  library: pair('Library', 'Book', 'association', '1', '0..*'),
  locker: pair('Member', 'Locker', 'association', '1', '0..1'),
  workshop: pair('Participant', 'Workshop', 'association', '0..*', '0..*'),
  notebook: pair('Notebook', 'Page', 'composition'),
  event: pair('Event', 'Speaker', 'aggregation'),
  shape: pair('Circle', 'Shape', 'generalization'),
};
