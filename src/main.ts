import express from 'express';
import { CourseController } from './infrastructure/http/controllers/CourseController';
import { ICourseRepository } from './application/repositories/ICourseRepository';
import { IInstructorRepository } from './application/repositories/IInstructorRepository';
import { CreateCourseUseCase } from './application/useCases/CreateCourseUseCase';
import { Instructor } from './domain/entities/Instructor';

// Mock Implementations for bootstrap
class MemoryCourseRepository implements ICourseRepository {
    private courses: any[] = [];
    async findByInstructorCompany(company: string) { return this.courses; }
    async findAll() { return this.courses; }
    async findById(id: string) { return null; }
    async save(course: any) { this.courses.push(course); console.log('Saving course:', course.title); }
}

class MemoryInstructorRepository implements IInstructorRepository {
    async findById(id: string) {
        // Mocking an eligible instructor for testing
        return new Instructor('1', 'Allan Lavorat', 'Google', 10);
    }
    async save(instructor: Instructor) { }
}

const app = express();
app.use(express.json());

const courseRepository = new MemoryCourseRepository();
const instructorRepository = new MemoryInstructorRepository();
const createCourseUseCase = new CreateCourseUseCase(courseRepository, instructorRepository);
const courseController = new CourseController(courseRepository, createCourseUseCase);

app.get('/api/courses', (req, res) => courseController.getCourses(req, res));
app.post('/api/courses', (req, res) => courseController.createCourse(req, res));

const PORT = process.env.PORT || 3001; // Changed to 3001 to avoid EADDRINUSE if 3000 is occupied
app.listen(PORT, () => {
    console.log(`[Education Service] Running on port ${PORT}`);
});
