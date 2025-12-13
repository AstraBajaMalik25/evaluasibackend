import type { Request, Response } from 'express';
import bookService from '../services/book.service';
import successResponse from '../responses/successResponse';
import errorResponse from '../responses/errorResponse';

export default {
  async getAll(req: Request, res: Response) {
    const data = await bookService.getAll(req.query);
    return successResponse(res, 'Books fetched', data);
  },

  async getById(req: Request, res: Response) {
    const id = req.params.id;

    if (!id) {
      return errorResponse(res, 'ID is required', 400);
    }

    const data = await bookService.getById(id);
    if (!data) return errorResponse(res, 'Book not found', 404);

    return successResponse(res, 'Book fetched', data);
  },

  async create(req: Request, res: Response) {
    const data = await bookService.create(req.body);
    return successResponse(res, 'Book created', data, 201);
  },

  async update(req: Request, res: Response) {
    const id = req.params.id;

    if (!id) {
      return errorResponse(res, 'ID is required', 400);
    }

    const data = await bookService.update(id, req.body);
    if (!data) return errorResponse(res, 'Book not found', 404);

    return successResponse(res, 'Book updated', data);
  },

  async delete(req: Request, res: Response) {
    const id = req.params.id;

    if (!id) {
      return errorResponse(res, 'ID is required', 400);
    }

    const ok = await bookService.delete(id);
    if (!ok) return errorResponse(res, 'Book not found', 404);

    return successResponse(res, 'Book deleted', null);
  }
};
