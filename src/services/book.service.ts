import { books, Book } from "../models/book.model";
import { v4 as uuid } from "uuid";


export default {
getAll(query: any) {
let hasil = books;


if (query.search) {
hasil = hasil.filter(b => b.nama.toLowerCase().includes(query.search.toLowerCase()));
}


if (query.min_tahun) {
hasil = hasil.filter(b => b.tahun >= Number(query.min_tahun));
}


return hasil;
},


getById(id: string) {
return books.find(b => b.id === id);
},


create(data: any) {
const newBook: Book = { id: uuid(), ...data };
books.push(newBook);
return newBook;
},


update(id: string, data: any) {
const idx = books.findIndex(b => b.id === id);
if (idx === -1) return null;


books[idx] = { ...books[idx], ...data };
return books[idx];
},


delete(id: string) {
const idx = books.findIndex(b => b.id === id);
if (idx === -1) return false;
books.splice(idx, 1);
return true;
}
};
