import type { CreateHeroDto } from "../../dto/hero/create-hero.js";
import { HeroEntity } from "../../entities/hero.entity.js";
import { HeroRepository } from "../../repositories/hero.repository.js";

export interface CreateHeroUseCase {
    execute(createHeroDto: CreateHeroDto): Promise<HeroEntity>;
}

export class CreateHero implements CreateHeroUseCase {
    
    constructor(private readonly heroRepository: HeroRepository) {}

    async execute(createHeroDto: CreateHeroDto): Promise<HeroEntity> {
        return this.heroRepository.create(createHeroDto);
    }
}
    