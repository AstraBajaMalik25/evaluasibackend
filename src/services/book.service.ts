import type { Book } from "../models/book.model";
import { books } from "../models/book.model";
import { v4 as uuid } from "uuid";

interface BookQuery {
  search?: string;
  min_tahun?: string;
}

type CreateBookDTO = {
  nama: string;
  deskripsi?: string;
  tahun: number;
  harga: number;
  stok: number;
};

type UpdateBookDTO = Partial<CreateBookDTO>;

export default {
  getAll(query: BookQuery) {
    let hasil = books;

    if (query.search) {
      hasil = hasil.filter(b =>
        b.nama.toLowerCase().includes(query.search!.toLowerCase())
      );
    }

    if (query.min_tahun) {
      hasil = hasil.filter(b => b.tahun >= Number(query.min_tahun));
    }

    return hasil;
  },

  getById(id: string) {
    return books.find(b => b.id === id) ?? null;
  },

  create(data: CreateBookDTO) {
    const newBook: Book = {
      id: uuid(),
      nama: data.nama,
      deskripsi: data.deskripsi ?? "",
      tahun: data.tahun,
      harga: data.harga,
      stok: data.stok
    };

    books.push(newBook);
    return newBook;
  },

  update(id: string, data: UpdateBookDTO) {
    const idx = books.findIndex(b => b.id === id);
    if (idx === -1) return null;

    const book = books[idx];
    if (!book) return null;

    if (data.nama !== undefined) book.nama = data.nama;
    if (data.deskripsi !== undefined) book.deskripsi = data.deskripsi;
    if (data.tahun !== undefined) book.tahun = data.tahun;
    if (data.harga !== undefined) book.harga = data.harga;
    if (data.stok !== undefined) book.stok = data.stok;

    return book;
  },

  delete(id: string) {
    const idx = books.findIndex(b => b.id === id);
    if (idx === -1) return false;

    books.splice(idx, 1);
    return true;
  }
};
