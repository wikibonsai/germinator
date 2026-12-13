import { describe, expect, it } from 'vitest';
import type { Case } from '@wikibonsai/twine-utils';
import { CASES } from '@wikibonsai/twine-utils';
import { DEFAULT_CASE, readCase, recase } from '../../../src/lib/entry/case';
import { readEntry } from '../../../src/lib/entry/entry';
import { formatPrompt } from '../../../src/lib/util/prompt';

const NAMES: Record<string, string> = {
  'UPPER CASE': 'DEEP Q NETWORK (DQN)',
  'Title Case': 'Deep Q Network (DQN)',
  'Train-Case': 'Deep-Q-Network-(DQN)',
  'Macro_Case': 'DEEP_Q_NETWORK_(DQN)',
  'lower case': 'deep q network (dqn)',
  'kebab-case': 'deep-q-network-(dqn)',
  'snake_case': 'deep_q_network_(dqn)',
  'camelCase': 'deepQNetwork(DQN)',
  'PascalCase': 'DeepQNetwork(DQN)',
  'none': 'Deep Q network (DQN)',
};
const NAME: string = 'Deep Q network (DQN)';

describe('recase', () => {

  it('every case is covered', () => {
    expect(Object.keys(NAMES)).toEqual([...CASES]);
  });
  for (const c of CASES) {
    it(`${c}: ancestors, tree, caml and yaml`, () => {
      const write = (name: string): string =>
        `[[a]] > [[${name}]]\n\n- [[${name}]]\n  - [[${name}]]\n\n: hyponym ::\n          - [[${name}]]\n          - [[${name}]]\n: tldr :: "${NAME}"\n`;
      const a: string = c === 'UPPER CASE' || c === 'Macro_Case' || c === 'Title Case' || c === 'Train-Case' || c === 'PascalCase' ? 'A' : 'a';
      expect(recase(write(NAME), c)).toBe(write(NAMES[c]).replace('[[a]]', `[[${a}]]`));
      expect(recase(`---\nhypernym: "[[${NAME}]]"\n---`, c)).toBe(`---\nhypernym: "[[${NAMES[c]}]]"\n---`);
    });
  }
  it('leaves prose and plain text alone', () => {
    expect(recase('- Plain Text\n', 'snake_case')).toBe('- Plain Text\n');
    expect(recase('', 'snake_case')).toBe('');
  });

  it('a recased entry still reads', () => {
    const entry: string = ': hyponym ::\n'
                        + '          - [[Big Cat]]\n'
                        + '          - [[Dog]]\n';
    expect(readEntry(recase(entry, 'Macro_Case')).relations[0].concepts).toEqual(['BIG_CAT', 'DOG']);
  });

});

describe('readCase', () => {

  for (const c of CASES) {
    it(c, () => {
      expect(readCase(c)).toBe(c);
    });
  }
  for (const saved of [null, '', 'lower', 'kabob-case']) {
    it(`${saved}: not offered, so the default`, () => {
      expect(readCase(saved)).toBe(DEFAULT_CASE);
    });
  }

});

describe('formatPrompt', () => {

  const ask = (text: string, c: Case): string => formatPrompt({ text, case: c, indent: '2 spaces', attrs: 'caml' });
  it('asks for plain names when the wikirefs are cased after', () => {
    expect(ask('[[wikitext]]', 'camelCase')).not.toContain('camelCase');
  });

  it('asks for the case in plain text', () => {
    expect(ask('plain-text', 'Train-Case')).toContain('\'Knowledge-Tree\'');
  });

});
