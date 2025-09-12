import type { HeroEntity } from "../../entities/hero.entity.js";
import { HeroRepository } from "../../repositories/hero.repository.js";

export interface GetHeroUseCase {
    execute(id: number): Promise<HeroEntity | null>;
}

export class GetHero implements GetHeroUseCase {
    
    constructor(private readonly heroRepository: HeroRepository) {}

    async execute(id: number): Promise<HeroEntity | null> {
        return this.heroRepository.findById(id);
    }
}