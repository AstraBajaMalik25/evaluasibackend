import type { Request, Response } from 'express';
import authorService from '../services/author.service';
import successResponse from '../responses/successResponse';
import errorResponse from '../responses/errorResponse';

export default {
  async getAll(_req: Request, res: Response) {
    const data = await authorService.getAll();
    return successResponse(res, 'Authors fetched', data);
  },

  async getById(req: Request, res: Response) {
    const id = req.params.id;

    if (!id) {
      return errorResponse(res, 'ID is required', 400);
    }

    const data = await authorService.getById(id);
    if (!data) return errorResponse(res, 'Author not found', 404);

    return successResponse(res, 'Author fetched', data);
  },

  async create(req: Request, res: Response) {
    const data = await authorService.create(req.body);
    return successResponse(res, 'Author created', data, 201);
  },

  async update(req: Request, res: Response) {
    const id = req.params.id;

    if (!id) {
      return errorResponse(res, 'ID is required', 400);
    }

    const data = await authorService.update(id, req.body);
    if (!data) return errorResponse(res, 'Author not found', 404);

    return successResponse(res, 'Author updated', data);
  },

  async delete(req: Request, res: Response) {
    const id = req.params.id;

    if (!id) {
      return errorResponse(res, 'ID is required', 400);
    }

    const ok = await authorService.delete(id);
    if (!ok) return errorResponse(res, 'Author not found', 404);

    return successResponse(res, 'Author deleted', null);
  }
};
