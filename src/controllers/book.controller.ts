import { Request, Response, NextFunction } from "express";
import bookService from "../services/book.service"
import successResponse from "../responses/successResponse"
import errorResponse from "../responses/errorResponse"


export default {
getAll(req: Request, res: Response) {
const data = bookService.getAll(req.query);
return successResponse(res, "Books fetched", data);
},


getById(req: Request, res: Response) {
const data = bookService.getById(req.params.id);
if (!data) return errorResponse(res, "Book not found", 404);
return successResponse(res, "Book fetched", data);
},


create(req: Request, res: Response) {
const data = bookService.create(req.body);
return successResponse(res, "Book created", data, 201);
},


update(req: Request, res: Response) {
const data = bookService.update(req.params.id, req.body);
if (!data) return errorResponse(res, "Book not found", 404);
return successResponse(res, "Book updated", data);
},


delete(req: Request, res: Response) {
const ok = bookService.delete(req.params.id);
if (!ok) return errorResponse(res, "Book not found", 404);
return successResponse(res, "Book deleted", null);
}
};