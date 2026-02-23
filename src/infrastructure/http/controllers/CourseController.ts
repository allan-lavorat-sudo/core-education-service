import { Request, Response } from 'express';
import { ICourseRepository } from '../../../application/repositories/ICourseRepository';
import { CreateCourseUseCase } from '../../../application/useCases/CreateCourseUseCase';

export class CourseController {
    constructor(
        private readonly courseRepository: ICourseRepository,
        private readonly createCourseUseCase: CreateCourseUseCase
    ) { }

    /**
     * GET /api/courses
     * Permite filtrar os cursos pela empresa atual do instrutor.
     */
    async getCourses(req: Request, res: Response): Promise<void> {
        try {
            const companyQuery = req.query.company as string;
            let courses;

            if (companyQuery) {
                courses = await this.courseRepository.findByInstructorCompany(companyQuery);
            } else {
                courses = await this.courseRepository.findAll();
            }

            res.status(200).json({
                success: true,
                data: courses
            });
        } catch (error: any) {
            console.error("[CourseController] Erro ao buscar cursos:", error);
            res.status(500).json({
                success: false,
                message: "Erro interno no servidor."
            });
        }
    }

    /**
     * POST /api/courses
     * Registra um novo curso validando as regras de negócio.
     */
    async createCourse(req: Request, res: Response): Promise<void> {
        try {
            const { title, description, instructorId, metadata } = req.body;

            const course = await this.createCourseUseCase.execute({
                title,
                description,
                instructorId,
                metadata
            });

            res.status(201).json({
                success: true,
                data: course
            });
        } catch (error: any) {
            console.error("[CourseController] Erro ao criar curso:", error.message);
            res.status(400).json({
                success: false,
                message: error.message
            });
        }
    }
}
