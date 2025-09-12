import jest from 'jest-mock';
import { HeroRepositoryImpl } from './hero.repository.impl.js';
import type { HeroDatasource } from '../../domain/datasources/hero.datasource.js';
import type { CreateHeroDto } from '../../domain/dto/hero/create-hero.js';
import type { UpdateHeroDto } from '../../domain/dto/hero/update-hero.js';

const mkDatasource = (): jest.Mocked<HeroDatasource> => ({
  create: jest.fn(),
  findById: jest.fn(),
  findAll: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('HeroRepositoryImpl', () => {
  test('delegates to datasource', async () => {
    const ds = mkDatasource();
    const repo = new HeroRepositoryImpl(ds);

    await repo.findAll();
    expect(ds.findAll).toHaveBeenCalled();

    await repo.findById(1);
    expect(ds.findById).toHaveBeenCalledWith(1);

    const createDto = { name: 'Spidey', company: 'Marvel' } as unknown as CreateHeroDto;
    await repo.create(createDto);
    expect(ds.create).toHaveBeenCalledWith(createDto);

    const updateDto = { id: 2, name: 'Flash', company: 'DC' } as unknown as UpdateHeroDto;
    await repo.update(updateDto);
    expect(ds.update).toHaveBeenCalledWith(updateDto);

    await repo.delete(3);
    expect(ds.delete).toHaveBeenCalledWith(3);
  });
});
