import { generators as javaArithmetic } from './java/arithmetic';
import { generators as javaLoopsAndObjects } from './java/loops-and-objects';
import { generators as javaStringsAndBranches } from './java/strings-and-branches';
import { generators as cssCascadeAndSizing } from './web/cascade-and-sizing';
import { generators as jsBasics } from './web/js-basics';
import { generators as jsData } from './web/js-data';
import { generators as jsEvents } from './web/js-events';
import { generators as cssLayout } from './web/layout';

export const pro1Templates = [...javaArithmetic, ...javaStringsAndBranches, ...javaLoopsAndObjects];
export const web1Templates = [...cssCascadeAndSizing, ...cssLayout, ...jsBasics, ...jsData, ...jsEvents];
