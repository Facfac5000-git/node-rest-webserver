import { HeroEntity } from "../entities/hero.entity.js";
import { CreateHeroDto } from "../dto/hero/create-hero.js";
import { UpdateHeroDto } from "../dto/hero/update-hero.js";

export abstract class HeroRepository {
    abstract create(createHeroDto: CreateHeroDto): Promise<HeroEntity>;
    abstract findById(id: number): Promise<HeroEntity | null>;
    abstract findAll(): Promise<HeroEntity[]>;
    abstract update(updateHeroDto: UpdateHeroDto): Promise<HeroEntity>;
    abstract delete(id: number): Promise<void>;
}
