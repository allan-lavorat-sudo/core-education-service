import { Course } from '../../domain/entities/Course';

export interface ICourseRepository {
    save(course: Course): Promise<void>;
    findById(id: string): Promise<Course | null>;
    findAll(): Promise<Course[]>;
    findByInstructorCompany(company: string): Promise<Course[]>;
}
