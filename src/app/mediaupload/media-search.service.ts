import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MediaSearchService {
  constructor(private http: HttpClient) {}

  searchBook(title: string): Observable<any> {
    return this.http.get(
      `https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(
        title
      )}`
    );
  }

  searchMedia(title: string, type: string): Observable<any> {
    const apiKey = '';
    return this.http.get(
      `https://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(
        title
      )}&type=${type}`
    );
  }
}
