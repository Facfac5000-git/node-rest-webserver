import type { UpdateHeroDto } from "../../dto/hero/update-hero.js";
import type { HeroEntity } from "../../entities/hero.entity.js";
import { HeroRepository } from "../../repositories/hero.repository.js";

export interface UpdateHeroUseCase {
    execute(updateHeroDto: UpdateHeroDto): Promise<HeroEntity>;
}

export class UpdateHero implements UpdateHeroUseCase {
    
    constructor(private readonly heroRepository: HeroRepository) {}

    async execute(updateHeroDto: UpdateHeroDto): Promise<HeroEntity> {
        return this.heroRepository.update(updateHeroDto);
    }
}