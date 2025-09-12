import { Router } from "express";
import { HeroesController } from "./controller.js";
import { HeroRepositoryImpl } from "../../infrastructure/repositories/hero.repository.impl.js";
import { HeroDatasourceImpl } from "../../infrastructure/datasources/hero.datasource.impl.js";

export class HeroesRouter {
    
    public static get router(): Router {
        const router = Router();

        const datasource = new HeroDatasourceImpl();
        const heroRepository = new HeroRepositoryImpl(datasource);
        const heroController = new HeroesController(heroRepository);

        router.get('/', heroController.getHeroes);

        router.get('/:id', heroController.getHeroById);

        router.post('/', heroController.createHero);

        router.put('/:id', heroController.updateHero);

        router.delete('/:id', heroController.deleteHero);

        return router;
    }
}
    
    