// the case option: concept names in a result, as the user's garden writes them

import type { Case } from '@wikibonsai/twine-utils';
import { applyCase, CASES } from '@wikibonsai/twine-utils';
import * as wikirefs from '@wikibonsai/wikirefs';

export const DEFAULT_CASE: Case = 'kebab-case';

/** a saved case, if it is still offered */
export function readCase(saved: string | null): Case {
  return CASES.find((c: Case): boolean => c === saved) ?? DEFAULT_CASE;
}

/** every [[wikiref]] in the markdown, in the case */
export function recase(markdown: string, c: Case): string {
  const names: [string, number][] = wikirefs.scan(markdown).filenames.map(
    ({ filename }: wikirefs.ScannedFileName): [string, number] => [filename.text, filename.start],
  );
  return names.sort((a: [string, number], b: [string, number]): number => b[1] - a[1])
              .reduce((text: string, [name, at]: [string, number]): string =>
                text.slice(0, at) + applyCase(name, c) + text.slice(at + name.length), markdown);
}
