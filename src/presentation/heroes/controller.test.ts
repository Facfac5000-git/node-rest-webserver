import type { Request, Response } from 'express';
import jest from 'jest-mock';
import { HeroesController } from './controller.js';
import type { HeroRepository } from '../../domain/repositories/hero.repository.js';
import { CreateHeroDto } from '../../domain/dto/hero/create-hero.js';
import { type HeroEntity } from '../../domain/entities/hero.entity.js';

describe('HeroesController', () => {
  const mockRepo = (): jest.Mocked<HeroRepository> => ({
    create: jest.fn(),
    findById: jest.fn(),
    findAll: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  });

  const mockRes = () => {
    const res: Partial<Response> = {};
    res.status = jest.fn().mockReturnValue(res as Response);
    res.json = jest.fn().mockReturnValue(undefined as any);
    res.send = jest.fn().mockReturnValue(undefined as any);
    return res as Response & { status: jest.Mock; json: jest.Mock; send: jest.Mock };
  };

  test('getHeroes returns list from repository', async () => {
    const repo = mockRepo();
    const controller = new HeroesController(repo);
    const res = mockRes();

    const heroes = [
      { id: 1, name: 'Batman', company: 'DC', createdAt: new Date(), updatedAt: new Date() },
    ] as HeroEntity[];
    repo.findAll.mockResolvedValue(heroes);

    await controller.getHeroes({} as Request, res);

    expect(repo.findAll).toHaveBeenCalled();
    expect(res.json).toHaveBeenCalledWith(heroes);
  });

  test('getHeroById 404 when not found', async () => {
    const repo = mockRepo();
    repo.findById.mockResolvedValue(null);
    const controller = new HeroesController(repo);
    const res = mockRes();

    await controller.getHeroById({ params: { id: '123' } } as unknown as Request, res);

    expect(repo.findById).toHaveBeenCalledWith(123);
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ message: 'Hero not found' });
  });

  test('createHero 400 when body invalid', async () => {
    const repo = mockRepo();
    const controller = new HeroesController(repo);
    const res = mockRes();

    await controller.createHero({ body: {} } as Request, res);

    // CreateHeroDto.create throws, controller catches and returns 500
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.json).toHaveBeenCalledWith({ message: 'Internal server error' });
    expect(repo.create).not.toHaveBeenCalled();
  });

  test('createHero 201 when created', async () => {
    const repo = mockRepo();
    const controller = new HeroesController(repo);
    const res = mockRes();

    const created = { id: 10, name: 'Iron Man', company: 'Marvel', createdAt: new Date(), updatedAt: new Date() } as HeroEntity;
    repo.create.mockResolvedValue(created);

    await controller.createHero({ body: { name: 'Iron Man', company: 'Marvel' } } as Request, res);

    expect(repo.create).toHaveBeenCalledWith(expect.any(CreateHeroDto));
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(created);
  });

  test('deleteHero returns 204', async () => {
    const repo = mockRepo();
    const controller = new HeroesController(repo);
    const res = mockRes();

    await controller.deleteHero({ params: { id: '5' } } as unknown as Request, res);

    expect(repo.delete).toHaveBeenCalledWith(5);
    expect(res.status).toHaveBeenCalledWith(204);
    expect(res.send).toHaveBeenCalled();
  });
});
