// Ribbon Press. All behavior and markup come from the skeleton; this style adds its ribbon to the opening and the closing.
import { CtaBandBase } from './blocks/cta-band';
import { HeroBase } from './blocks/hero';
import type { CtaBandProps, HeroProps } from './types';
import { BandRibbon, HeroRibbon } from './art';

export * from './skeleton';
export const Hero = (p: HeroProps) => <HeroBase {...p} art={<HeroRibbon />} />;
export const CtaBand = (p: CtaBandProps) => <CtaBandBase {...p} art={<BandRibbon />} />;
