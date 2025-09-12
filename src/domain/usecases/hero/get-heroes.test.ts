import jest from 'jest-mock';
import { GetHeroes } from './get-heroes.js';
import type { HeroRepository } from '../../repositories/hero.repository.js';
import type { HeroEntity } from '../../entities/hero.entity.js';

describe('GetHeroes use case', () => {
  test('execute() calls repository.findAll and returns the result', async () => {
    const repo: jest.Mocked<HeroRepository> = {
      create: jest.fn(),
      findById: jest.fn(),
      findAll: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    };

    const heroes = [
      { id: 1, name: 'Batman', company: 'DC', createdAt: new Date(), updatedAt: new Date() },
    ] as HeroEntity[];
    repo.findAll.mockResolvedValue(heroes);

    const useCase = new GetHeroes(repo);
    const result = await useCase.execute();

    expect(repo.findAll).toHaveBeenCalled();
    expect(result).toBe(heroes);
  });
});
