import { Instructor } from '../../domain/entities/Instructor';

export interface IInstructorRepository {
    findById(id: string): Promise<Instructor | null>;
    save(instructor: Instructor): Promise<void>;
}
