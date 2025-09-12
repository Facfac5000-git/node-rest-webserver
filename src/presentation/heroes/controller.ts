import type { Request, Response } from "express";
import { CreateHeroDto } from "../../domain/dto/hero/create-hero.js";
import { UpdateHeroDto } from "../../domain/dto/hero/update-hero.js";
import { HeroRepository } from "../../domain/index.js";

import { GetHeroes } from "../../domain/usecases/hero/get-heroes.js";
import { GetHero } from "../../domain/usecases/hero/get-hero.js";
import { CreateHero } from "../../domain/usecases/hero/create-hero.js";
import { UpdateHero } from "../../domain/usecases/hero/update-hero.js";
import { DeleteHero } from "../../domain/usecases/hero/delete-hero.js";

export class HeroesController {
    
    private heroRepository: HeroRepository;

    constructor(heroRepository: HeroRepository) {
        this.heroRepository = heroRepository;
    }

    public async getHeroes(req: Request, res: Response) {
        const getHeroesUseCase = new GetHeroes(this.heroRepository);
        const heroes = await getHeroesUseCase.execute();
        res.json(heroes);
    }

    public async getHeroById(req: Request, res: Response) {
        const getHeroUseCase = new GetHero(this.heroRepository);
        const hero = await getHeroUseCase.execute(parseInt(req.params.id!));
        if (!hero) {
            return res.status(404).json({ message: 'Hero not found' });
        }
        res.json(hero);
    }

    public async createHero(req: Request, res: Response) {
        try {
            const heroDto = CreateHeroDto.create(req.body);
            
            if (!heroDto.name || !heroDto.company) {
                return res.status(400).json({ message: 'Hero name and company are required' });
            }        

            const createHeroUseCase = new CreateHero(this.heroRepository);
            const hero = await createHeroUseCase.execute(heroDto);
            
            res.status(201).json(hero);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    public async updateHero(req: Request, res: Response) {
        try {
            const heroDto = UpdateHeroDto.create(req.body);
            const getHeroUseCase = new GetHero(this.heroRepository);
            const hero = await getHeroUseCase.execute(parseInt(req.params.id!));
            if (!hero) {
                return res.status(404).json({ message: 'Hero not found' });
            }
        
            hero.name = heroDto.name;
            hero.company = heroDto.company;
            hero.updatedAt = new Date();

            const updateHeroUseCase = new UpdateHero(this.heroRepository);
            const updatedHero = await updateHeroUseCase.execute(heroDto);
            res.json(updatedHero);
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }

    public async deleteHero(req: Request, res: Response) {
        try {
            const deleteHeroUseCase = new DeleteHero(this.heroRepository);
            await deleteHeroUseCase.execute(parseInt(req.params.id!));
            res.status(204).send();
        } catch (error) {
            console.error(error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
}