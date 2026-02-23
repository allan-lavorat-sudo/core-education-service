import { Course, CourseMetadata } from '../../domain/entities/Course';
import { ICourseRepository } from '../repositories/ICourseRepository';
import { IInstructorRepository } from '../repositories/IInstructorRepository';
import { randomUUID } from 'crypto';

interface CreateCourseRequest {
    title: string;
    description: string;
    instructorId: string;
    metadata: CourseMetadata;
}

export class CreateCourseUseCase {
    constructor(
        private readonly courseRepository: ICourseRepository,
        private readonly instructorRepository: IInstructorRepository
    ) { }

    async execute(request: CreateCourseRequest): Promise<Course> {
        const instructor = await this.instructorRepository.findById(request.instructorId);

        if (!instructor) {
            throw new Error("Instrutor não encontrado.");
        }

        // A validação se o instrutor possui +5 anos de experiência ocorre implicitamente
        // ao instanciar o objeto Course, garantindo que o domínio é blindado.
        const course = new Course(
            randomUUID(),
            request.title,
            request.description,
            instructor,
            request.metadata
        );

        await this.courseRepository.save(course);

        return course;
    }
}
