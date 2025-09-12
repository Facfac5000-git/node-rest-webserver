import { CreateHeroDto } from './create-hero.js';

describe('CreateHeroDto', () => {
  test('create() returns a valid dto when name and company are provided', () => {
    const before = Date.now();
    const dto = CreateHeroDto.create({ name: 'Batman', company: 'DC' });
    const after = Date.now();

    expect(dto.name).toBe('Batman');
    expect(dto.company).toBe('DC');
    expect(dto.createdAt.getTime()).toBeGreaterThanOrEqual(before);
    expect(dto.createdAt.getTime()).toBeLessThanOrEqual(after);
    expect(dto.updatedAt.getTime()).toBeGreaterThanOrEqual(before);
    expect(dto.updatedAt.getTime()).toBeLessThanOrEqual(after);
  });

  test('create() throws if name is missing', () => {
    expect(() => CreateHeroDto.create({ company: 'DC' } as any)).toThrow('Hero name and company are required');
  });

  test('create() throws if company is missing', () => {
    expect(() => CreateHeroDto.create({ name: 'Batman' } as any)).toThrow('Hero name and company are required');
  });
});
