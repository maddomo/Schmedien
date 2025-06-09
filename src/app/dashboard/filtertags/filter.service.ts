import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FilterService {
  TagsList: string[] = [
    'Roman',
    'Krimi',
    'Thriller',
    'Fantasy',
    'Science Fiction',
    'Historisch',
    'Biografie',
    'Sachbuch',
    'Lyrik',
    'Drama',
    'Kinderbuch',
    'Jugendbuch',

    // Serien & Filme
    'Action',
    'Abenteuer',
    'Komödie',
    'Horror',
    'Mystery',
    'Animation',
    'Dokumentation',
    'Musik',
    'Romantik',
    'Familie',
    'Western',
    'Krieg',
    'Sport',
    'Noir',
    'Kurzfilm',
    'Reality-TV',
  ];
  constructor() {}

  findAll(): string[] {
    return this.TagsList;
  }
  findBookTags(): string[] {
    const bookCategory = this.TagsList.slice(0, 12);
    return bookCategory;
  }
  findFilmSeriesTags(): string[] {
    const filmSeriesCategory = this.TagsList.slice(12);
    return filmSeriesCategory;
  }
}
