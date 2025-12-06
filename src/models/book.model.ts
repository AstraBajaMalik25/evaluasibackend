export interface Book {
  id: string;
  nama: string;
  deskripsi: string;
  tahun: number;
  harga: number;
  stok: number;
}

export const books: Book[] = [];