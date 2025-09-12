import type { HeroEntity } from "../../entities/hero.entity.js";
import { HeroRepository } from "../../repositories/hero.repository.js";

export interface GetHeroesUseCase {
    execute(): Promise<HeroEntity[]>;
}

export class GetHeroes implements GetHeroesUseCase {
    
    constructor(private readonly heroRepository: HeroRepository) {}

    async execute(): Promise<HeroEntity[]> {
        return this.heroRepository.findAll();
    }
}