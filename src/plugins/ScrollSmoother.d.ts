import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Observer } from "gsap/Observer";

export declare class ScrollSmoother {
  static readonly version: string;
  readonly scrollTrigger: ScrollTrigger;
  readonly progress: number;
  readonly normalizer?: Observer;
  constructor(vars: ScrollSmoother.Vars);
  static create(vars: ScrollSmoother.Vars): ScrollSmoother;
  static get(): ScrollSmoother | undefined;
  static refresh(safe?: boolean): void;
  content(element: gsap.DOMTarget): this;
  content(): HTMLElement;
  effects(targets: gsap.DOMTarget, vars?: ScrollSmoother.EffectsVars): ScrollTrigger[];
  getVelocity(): number;
  offset(target: gsap.DOMTarget, position?: string, clamp?: boolean): number;
  paused(value: boolean, allowClicks?: boolean): this;
  paused(): boolean;
  refresh(soft?: boolean): this;
  render(y?: number): this;
  scrollTop(value: number): this;
  scrollTop(): number;
  scrollTo(target: number | gsap.DOMTarget, smooth?: boolean, position?: string): void;
  smooth(duration: number): this;
  smooth(): number;
  wrapper(element: gsap.DOMTarget): this;
  wrapper(): HTMLElement;
  kill(): void;
}

export declare namespace ScrollSmoother {
  interface Vars {
    content?: gsap.DOMTarget;
    wrapper?: gsap.DOMTarget;
    smooth?: number | boolean;
    smoothTouch?: number | boolean;
    speed?: number;
    effects?: boolean | string;
    effectsPadding?: number;
    autoResize?: boolean;
    ignoreMobileResize?: boolean;
    normalizeScroll?: boolean | Record<string, any>;
    wholePixels?: boolean;
    onUpdate?: (self: ScrollSmoother) => void;
    onStop?: (self: ScrollSmoother) => void;
    onFocusIn?: (self: ScrollSmoother, event: FocusEvent) => boolean | void;
  }
  interface EffectsVars {
    speed?: number | ((index: number, target: Element) => number);
    lag?: number | ((index: number, target: Element) => number);
    effectsPadding?: number;
    refresh?: boolean;
  }
}

export default ScrollSmoother;
