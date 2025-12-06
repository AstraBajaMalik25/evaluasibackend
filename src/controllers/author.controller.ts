import { Request, Response } from "express";
import authorService from "../services/author.service";
import successResponse from "../responses/successResponse"
import errorResponse from "../responses/errorResponse"


export default {
getAll(req: Request, res: Response) {
return successResponse(res, "Authors fetched", authorService.getAll());
},


getById(req: Request, res: Response) {
const data = authorService.getById(req.params.id);
if (!data) return errorResponse(res, "Author not found", 404);
return successResponse(res, "Author fetched", data);
},


create(req: Request, res: Response) {
const data = authorService.create(req.body);
return successResponse(res, "Author created", data, 201);
},


update(req: Request, res: Response) {
const data = authorService.update(req.params.id, req.body);
if (!data) return errorResponse(res, "Author not found", 404);
return successResponse(res, "Author updated", data);
},


delete(req: Request, res: Response) {
const ok = authorService.delete(req.params.id);
if (!ok) return errorResponse(res, "Author not found", 404);
return successResponse(res, "Author deleted", null);
}
};