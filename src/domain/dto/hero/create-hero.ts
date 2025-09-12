export class CreateHeroDto {

    private constructor(public readonly name: string, public readonly company: string, public readonly createdAt: Date, public readonly updatedAt: Date) {
    }
    
    public static create(props: { name: string, company: string }) {
        if (!props.name || !props.company) {
            throw new Error('Hero name and company are required');
        }
        return new CreateHeroDto(props.name, props.company, new Date(), new Date());
    }
}
