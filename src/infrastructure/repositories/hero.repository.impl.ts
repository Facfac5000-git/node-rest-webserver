import { HeroRepository } from "../../domain/index.js";
import { HeroDatasource } from "../../domain/datasources/hero.datasource.js";
import { HeroEntity } from "../../domain/entities/hero.entity.js";
import { CreateHeroDto } from "../../domain/dto/hero/create-hero.js";
import { UpdateHeroDto } from "../../domain/dto/hero/update-hero.js";

export class HeroRepositoryImpl implements HeroRepository {
    constructor(private readonly heroDatasource: HeroDatasource) {}

    async create(createHeroDto: CreateHeroDto): Promise<HeroEntity> {
        return this.heroDatasource.create(createHeroDto);
    }

    async findById(id: number): Promise<HeroEntity | null> {
        return this.heroDatasource.findById(id);
    }

    async findAll(): Promise<HeroEntity[]> {
        return this.heroDatasource.findAll();
    }

    async update(updateHeroDto: UpdateHeroDto): Promise<HeroEntity> {
        return this.heroDatasource.update(updateHeroDto);
    }

    async delete(id: number): Promise<void> {
        return this.heroDatasource.delete(id);
    }
}