import { Router } from "express";
import { HeroesRouter } from "./heroes/router.js";

export class AppRoutes {
    
    public static get router(): Router {
        const router = Router();

        router.get('/api/hello', (req, res) => {
            res.json({ message: 'Hello World' });
        });

        router.use('/api/heroes', HeroesRouter.router);

        return router;
    }
}
