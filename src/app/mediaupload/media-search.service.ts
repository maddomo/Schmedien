import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

/*
 * API Aufruf um auf die Bücher-Datenbankk zuzugreifen
 */
export class MediaSearchService {
  constructor(private http: HttpClient) {}

  searchBook(title: string): Observable<any> {
    return this.http.get(
      `https://www.googleapis.com/books/v1/volumes?q=intitle:${encodeURIComponent(
        title
      )}`
    );
  }
}
