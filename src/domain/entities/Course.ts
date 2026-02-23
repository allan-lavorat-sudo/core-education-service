import { Instructor } from './Instructor';

/**
 * Representa o esquema flexível focado em alta escala (JSON Metadata).
 * Permite estender tecnologias sem alterar o schema do banco relacional.
 */
export interface CourseMetadata {
    technologies: string[]; // ex: ['Spark', 'Kafka', 'Kubernetes']
    level?: 'Beginner' | 'Intermediate' | 'Advanced';
    tags?: string[];
    [key: string]: unknown; // Permite evolução do schema para novos metadados
}

export class Course {
    constructor(
        public readonly id: string,
        public title: string,
        public description: string,
        public instructor: Instructor,
        public metadata: CourseMetadata
    ) {
        // Validação de negócio (Domain-Driven Design)
        if (!instructor.isEligibleToCreateCourse()) {
            throw new Error(
                "Regra de Negócio: O instrutor deve possuir mais de 5 anos de experiência para registrar um curso."
            );
        }

        if (!title || !description) {
            throw new Error("Título e descrição são obrigatórios.");
        }
    }

    /**
     * Adiciona uma nova tecnologia ao curso, evitando duplicação.
     */
    public addTechnology(tech: string): void {
        if (!this.metadata.technologies.includes(tech)) {
            this.metadata.technologies.push(tech);
        }
    }

    /**
     * Adiciona uma nova tag ao curso, evitando duplicação.
     */
    public addTag(tag: string): void {
        if (!this.metadata.tags) {
            this.metadata.tags = [];
        }
        if (!this.metadata.tags.includes(tag)) {
            this.metadata.tags.push(tag);
        }
    }
}