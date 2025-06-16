import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FilterService {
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
