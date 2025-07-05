import { Injectable } from '@angular/core';

/**
 * FilterService dient zur Bereitstellung und Filterung von Genre-Tags
 * für Bücher sowie Filme & Serien. Die Genres sind in zwei separaten
 * Arrays definiert und können einzeln oder kombiniert abgerufen werden.
 */

@Injectable({
  providedIn: 'root',
})
export class FilterService {
  // Liste aller Film- und Serien-Genres
  movieGenres: string[] = [
    'Action',
    'Adventure',
    'Animation',
    'Biography',
    'Comedy',
    'Crime',
    'Documentary',
    'Drama',
    'Family',
    'Fantasy',
    'Film-Noir',
    'History',
    'Horror',
    'Music',
    'Musical',
    'Mystery',
    'Romance',
    'Sci-Fi',
    'Short',
    'Sport',
    'Thriller',
    'War',
    'Western',
  ];
  // Liste aller Buch-Genres
  bookGenres: string[] = [
    'Fiction',
    'Nonfiction',
    'Juvenile Fiction',
    'Young Adult Fiction',
    'Biography & Autobiography',
    'Business & Economics',
    'Comics & Graphic Novels',
    'Computers',
    'Cooking',
    'Education',
    'Health & Fitness',
    'History',
    'Language Arts & Disciplines',
    'Law',
    'Literary Criticism',
    'Mathematics',
    'Medical',
    'Music',
    'Nature',
    'Performing Arts',
    'Philosophy',
    'Poetry',
    'Political Science',
    'Psychology',
    'Religion',
    'Science',
    'Self-Help',
    'Social Science',
    'Sports & Recreation',
    'Technology & Engineering',
    'Travel',
    'True Crime',
  ];
  constructor() {}

  findAll(): string[] {
    const allGenres = this.bookGenres.concat(this.movieGenres);
    return allGenres;
  }
  findBookTags(): string[] {
    const bookCategory = this.bookGenres;
    return bookCategory;
  }
  findFilmSeriesTags(): string[] {
    const filmSeriesCategory = this.movieGenres;
    return filmSeriesCategory;
  }
}
