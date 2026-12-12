import { useId } from 'react';
import type { UmlClass, UmlMaterial, UmlRelation } from '../../domain/types';

const row = 19;
const header = 30;
const width = 206;
const padding = 12;

const bodyRows = (lines: string[] | undefined) => (lines?.length ? lines.length * row + 8 : 10);
const boxHeight = (node: UmlClass) => header + bodyRows(node.fields) + bodyRows(node.methods);
type Point = [number, number];

function Link({ from, to, relation }: { from: UmlClass; to: UmlClass; relation: UmlRelation }) {
  const vertical = relation.vertical ?? false;
  const sign = (vertical ? to.y - from.y : to.x - from.x) >= 0 ? 1 : -1;
  const a: Point = vertical
    ? [from.x + width / 2, from.y + (sign > 0 ? boxHeight(from) : 0)]
    : [from.x + (sign > 0 ? width : 0), from.y + boxHeight(from) / 2];
  const b: Point = vertical
    ? [to.x + width / 2, to.y + (sign < 0 ? boxHeight(to) : 0)]
    : [to.x + (sign < 0 ? width : 0), to.y + boxHeight(to) / 2];
  const direction: Point = vertical ? [0, sign] : [sign, 0];
  const move = ([x, y]: Point, along: number, across = 0): Point => [
    x + direction[0] * along - direction[1] * across,
    y + direction[1] * along + direction[0] * across,
  ];
  const diamond = relation.kind === 'composition' || relation.kind === 'aggregation';
  const triangle = relation.kind === 'generalization';
  const start = diamond ? move(a, 16) : a;
  const end = triangle ? move(b, -13) : b;
  const mid = vertical ? (start[1] + end[1]) / 2 : (start[0] + end[0]) / 2;
  const bends = vertical
    ? [
        [start[0], mid],
        [end[0], mid],
      ]
    : [
        [mid, start[1]],
        [mid, end[1]],
      ];
  const points = (values: number[][]) => values.map((point) => point.join(',')).join(' ');
  const [fromX, fromY] = vertical ? [a[0] + 13, a[1] + sign * 11] : [a[0] + sign * 23, a[1] - 8];
  const [toX, toY] = vertical ? [b[0] + 13, b[1] - sign * 7] : [b[0] - sign * 18, b[1] - 8];
  return (
    <g data-uml-relation={relation.kind}>
      <polyline className="uml-line" points={points([start, ...bends, end])} />
      {diamond ? (
        <polygon
          className={relation.kind === 'composition' ? 'uml-filled' : 'uml-hollow'}
          points={points([a, move(a, 8, 5), start, move(a, 8, -5)])}
        />
      ) : null}
      {triangle ? (
        <polygon className="uml-hollow" points={points([b, move(end, 0, 7), move(end, 0, -7)])} />
      ) : null}
      {relation.navigable ? (
        <polyline className="uml-line" points={points([move(b, -9, 5), b, move(b, -9, -5)])} />
      ) : null}
      {relation.fromMultiplicity ? (
        <text x={fromX} y={fromY} textAnchor="middle">
          {relation.fromMultiplicity}
        </text>
      ) : null}
      {relation.toMultiplicity ? (
        <text x={toX} y={toY} textAnchor="middle">
          {relation.toMultiplicity}
        </text>
      ) : null}
    </g>
  );
}

function ClassBox({ node }: { node: UmlClass }) {
  const fieldsEnd = header + bodyRows(node.fields);
  const firstLine = 16;
  return (
    <g transform={`translate(${node.x},${node.y})`}>
      <rect className="uml-box" width={width} height={boxHeight(node)} />
      <rect className="uml-box-nameplate" x={1} y={1} width={width - 2} height={header - 1} />
      <text
        className="uml-name"
        x={width / 2}
        y={20}
        textAnchor="middle"
        fontStyle={node.abstract ? 'italic' : undefined}
      >
        {node.name}
      </text>
      <line className="uml-compartment" x1={0} x2={width} y1={header} y2={header} />
      <line className="uml-compartment" x1={0} x2={width} y1={fieldsEnd} y2={fieldsEnd} />
      {node.fields?.map((field, index) => (
        <text key={field} x={10} y={header + firstLine + index * row}>
          {field}
        </text>
      ))}
      {node.methods?.map((method, index) => (
        <text
          key={method}
          x={10}
          y={fieldsEnd + firstLine + index * row}
          fontStyle={node.abstract ? 'italic' : undefined}
        >
          {method}
        </text>
      ))}
    </g>
  );
}

function describeDiagramDa({ classes, relations }: UmlMaterial): string {
  const visibility = { '+': 'plus', '-': 'minus', '#': 'nummertegn', '~': 'tilde' };
  const member = (label: string) => label.replace(/^([+\-#~])\s*/, (_, sign: keyof typeof visibility) =>
    `${visibility[sign]} `,
  );
  const classLabels = classes.map(({ name, abstract, fields, methods }) => [
    `${name}${abstract ? ' med navn i kursiv' : ''}.`,
    fields?.length ? `Felter: ${fields.map(member).join('; ')}.` : '',
    methods?.length ? `Metoder${abstract ? ' i kursiv' : ''}: ${methods.map(member).join('; ')}.` : '',
  ].filter(Boolean).join(' '));
  const relationLabels = relations.map(({ from, to, kind, fromMultiplicity, toMultiplicity, navigable }) => {
    const shape = {
      association: '',
      aggregation: ` med en hul diamant ved ${from}`,
      composition: ` med en udfyldt diamant ved ${from}`,
      generalization: ` med en hul trekant ved ${to}`,
    }[kind];
    return [
      `${from} og ${to} er forbundet med en linje${shape}.`,
      navigable ? `En åben pil peger mod ${to}.` : '',
      fromMultiplicity ? `Ved ${from} står ${fromMultiplicity}.` : '',
      toMultiplicity ? `Ved ${to} står ${toMultiplicity}.` : '',
    ].filter(Boolean).join(' ');
  });
  return [...classLabels, ...relationLabels].join(' ');
}

export function UmlDiagram({ material }: { material: UmlMaterial }) {
  const id = useId();
  const nodes = new Map(material.classes.map((node) => [node.name, node]));
  const diagramWidth = Math.max(...material.classes.map((node) => node.x + width)) + padding;
  const diagramHeight =
    Math.max(...material.classes.map((node) => node.y + boxHeight(node))) + padding;
  return (
    <figure className="uml-figure">
      <figcaption>{material.title}</figcaption>
      <div className="uml-scroll" tabIndex={0} role="region" aria-label="Scrollable UML diagram / Rulbart UML-diagram">
        <svg
          role="img"
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-description ${id}-description-da`}
          viewBox={`0 0 ${diagramWidth} ${diagramHeight}`}
          width={diagramWidth}
          height={diagramHeight}
        >
          <title id={`${id}-title`}>{material.title}</title>
          <desc id={`${id}-description`}>{material.description}</desc>
          {material.relations.map((relation) => {
            const from = nodes.get(relation.from);
            const to = nodes.get(relation.to);
            return from && to ? (
              <Link
                key={`${relation.from}-${relation.to}`}
                from={from}
                to={to}
                relation={relation}
              />
            ) : null;
          })}
          {material.classes.map((node) => (
            <ClassBox key={node.name} node={node} />
          ))}
        </svg>
        <span id={`${id}-description-da`} lang="da" hidden>{describeDiagramDa(material)}</span>
      </div>
    </figure>
  );
}
