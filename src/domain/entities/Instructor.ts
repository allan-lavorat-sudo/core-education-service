export class Instructor {
    constructor(
        public readonly id: string,
        public name: string,
        public currentCompany: string,
        public yearsOfExperience: number
    ) { }

    /**
     * Valida se o instrutor possui a experiência mínima exigida (mais de 5 anos).
     */
    public isEligibleToCreateCourse(): boolean {
        return this.yearsOfExperience > 5;
    }
}
