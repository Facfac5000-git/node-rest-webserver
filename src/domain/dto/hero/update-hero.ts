export class UpdateHeroDto {
    private constructor(public readonly name: string, public readonly company: string, public readonly updatedAt: Date, public readonly id: number) {
    }
    
    public static create(props: { name: string, company: string, updatedAt: Date, id: number }) {
        if (!props.name || !props.company) {
            throw new Error('Hero name and company are required');
        }
        return new UpdateHeroDto(props.name, props.company, props.updatedAt, props.id);
    }
}