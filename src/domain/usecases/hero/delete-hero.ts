import { HeroRepository } from "../../repositories/hero.repository.js";

export interface DeleteHeroUseCase {
    execute(id: number): Promise<void>;
}

export class DeleteHero implements DeleteHeroUseCase {
    
    constructor(private readonly heroRepository: HeroRepository) {}

    async execute(id: number): Promise<void> {
        return this.heroRepository.delete(id);
    }
}