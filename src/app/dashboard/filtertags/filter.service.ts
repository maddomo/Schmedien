import { Injectable } from '@angular/core';
import { MediaQueryService } from 'src/app/supabase/database-queries/media-query.service';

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
  /*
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
  */

  bookGenres: string[] = [];
  movieGenres: string[] = [];
  seriesGenres: string[] = [];
  constructor(private mediaQueryServie: MediaQueryService) {}

  async findAll(): Promise<string[]> {
    const allGenres = await this.mediaQueryServie.getAllTags();
    return Array.from(new Set(allGenres)).filter((tag) => tag !== '{}');
  }

  async findMovieTags(): Promise<string[]> {
    this.movieGenres = await this.mediaQueryServie.getAllMovieTags();
    return this.movieGenres
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
  }

  async findSeriesTags(): Promise<string[]> {
    this.seriesGenres = await this.mediaQueryServie.getAllSeriesTags();
    return this.seriesGenres
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
  }

  async findBookTags(): Promise<string[]> {
    this.bookGenres = await this.mediaQueryServie.getAllBookTags(); // <-- Fix hier
    return this.bookGenres
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);
  }
}
