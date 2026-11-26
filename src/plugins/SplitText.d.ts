export interface SplitTextVars {
  type?: string;
  linesClass?: string;
  wordsClass?: string;
  charsClass?: string;
  position?: string;
  absolute?: boolean;
  reduceWhiteSpace?: boolean;
  specialChars?: string[] | ((chars: string) => number);
  wordDelimiter?: string;
  span?: boolean;
  tag?: string;
  lineThreshold?: number;
}

export class SplitText {
  readonly isSplit: boolean;
  readonly chars: HTMLElement[];
  readonly lines: HTMLElement[];
  readonly words: HTMLElement[];
  readonly elements: HTMLElement[];
  vars: SplitTextVars;

  constructor(target: any, vars?: SplitTextVars);
  static create(target: any, vars?: SplitTextVars): SplitText;
  static register(core: any): void;
  split(vars?: SplitTextVars): this;
  revert(): this;
}

export default SplitText;
