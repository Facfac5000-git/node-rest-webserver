export class HeroEntity {
    
    constructor(
        public id: number,
        public name: string,
        public company: string,
        public createdAt: Date,
        public updatedAt: Date
    ) {}

    static fromObject(obj: any): HeroEntity {
        return new HeroEntity(
            obj.id,
            obj.name,
            obj.company,
            obj.createdAt,
            obj.updatedAt
        );
    }

}
