import type { ComponentType } from 'react';
import { AbstractFactory, JsonConfigManager } from '@editorial/core';
import { R3fHeroAdapter } from '../../adapters/hero/r3f-hero.adapter';
import settings from '../../../../config/default.json';
type HeroRenderer = ComponentType<{onReady:()=>void;onFailure:()=>void}>;
class HeroFactory extends AbstractFactory<HeroRenderer,HeroRenderer> {
  protected makeInfra() { const provider=this.config.get().infra.hero.provider; const registry:Record<string,()=>HeroRenderer>={r3f:()=>R3fHeroAdapter}; if(!registry[provider])throw new Error('Unknown hero renderer');return registry[provider](); }
  protected makeService(renderer:HeroRenderer) { return renderer; }
}
export function makeHeroRenderer() { return new HeroFactory(new JsonConfigManager(settings)).make(); }
