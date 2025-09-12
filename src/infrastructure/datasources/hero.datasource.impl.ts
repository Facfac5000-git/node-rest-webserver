import { type HeroDatasource, HeroEntity, type CreateHeroDto, type UpdateHeroDto } from "../../domain/index.js";
import prisma from "../../data/postgresql/index.js";

export class HeroDatasourceImpl implements HeroDatasource {
    
    constructor() {}

    async create(createHeroDto: CreateHeroDto): Promise<HeroEntity> {
        const hero = await prisma.hero.create({ data: createHeroDto });
        return HeroEntity.fromObject(hero);
    }
    
    async findById(id: number): Promise<HeroEntity | null> {
        const hero = await prisma.hero.findUnique({ where: { id } });
        if (!hero) {
            throw new Error('Hero not found');
        }
        return HeroEntity.fromObject(hero);
    }
    
    async findAll(): Promise<HeroEntity[]> {
        const heroes = await prisma.hero.findMany();
        if (!heroes) {
            throw new Error('Heroes not found');
        }
        return heroes.map((hero: any) => HeroEntity.fromObject(hero));
    }
    
    async update(updateHeroDto: UpdateHeroDto): Promise<HeroEntity> {
        const hero = await prisma.hero.update({ where: { id: updateHeroDto.id }, data: updateHeroDto });
        if (!hero) {
            throw new Error('Hero not found');
        }
        return HeroEntity.fromObject(hero);
    }
    
    async delete(id: number): Promise<void> {
        await prisma.hero.delete({ where: { id } });
    }
}
