
import { Author, authors } from "../models/author.model";
import { v4 as uuid } from "uuid";

const authorService = {
  getAll() {
    return authors;
  },

  getById(id: string) {
    return authors.find(a => a.id === id);
  },

  create(data: any) {
    const newAuthor: Author = { id: uuid(), ...data };
    authors.push(newAuthor);
    return newAuthor;
  },

  update(id: string, data: any) {
    const index = authors.findIndex(a => a.id === id);
    if (index === -1) return null;
    authors[index] = { ...authors[index], ...data };
    return authors[index];
  },

  delete(id: string) {
    const index = authors.findIndex(a => a.id === id);
    if (index === -1) return false;
    authors.splice(index, 1);
    return true;
  },
};

export default authorService;
