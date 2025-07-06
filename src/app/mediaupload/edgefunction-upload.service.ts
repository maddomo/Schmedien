import { Injectable } from '@angular/core';
import { ClientService } from '../supabase/client.service';
import { SupabaseClient } from '@supabase/supabase-js';
import { AuthService } from '../supabase/auth.service';
import { from, Observable } from 'rxjs';
import type { OfferData } from 'src/app/types';
import { switchMap } from 'rxjs/operators';

type MediaData = {
  title: string;
  author: string;
  type: string;
  releasedate: string | number;
  genre: string | string[];
  description: string;
  rating: string;
  ratingStars: number;
  image: string;
};

@Injectable({
  providedIn: 'root',
})

/*
 * Hier werden auf die Supabase Edgefunctions zugegriffn
 */
export class EdgefunctionUploadService {
  private supabase: SupabaseClient;

  constructor(
    private clientService: ClientService,
    private authService: AuthService
  ) {
    this.supabase = clientService.supabase;
  }

  //Edgefunction um ein Medium in unsere Datenbank zu laden
  async mediaUpload(mediaData: MediaData) {
    const token = await this.authService.session();
    const res = await fetch(
      'https://hdgspoapahmnkjkjeiyi.supabase.co/functions/v1/upload-media2',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token?.data.session?.access_token}`,
        },
        body: JSON.stringify(mediaData),
      }
    );

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Request failed');
    }
    return data;
  }

  //Edgefunction um Filme und Serien in der OMDBI API zu suchen
  async searchMedia(title: string, type: string): Promise<Observable<any>> {
    const token = await this.authService.session();
    const url = `https://hdgspoapahmnkjkjeiyi.supabase.co/functions/v1/movie-series-api/searchMedia?title=${encodeURIComponent(
      title
    )}&type=${encodeURIComponent(type)}`;

    return from(
      fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token.data.session?.access_token}`,
        },
      }).then((res) => {
        if (!res.ok) {
          throw new Error(`HTTP Fehler: ${res.status}`);
        }
        return res.json();
      })
    );
  }

  //Edgefunction um die Vorschläge für Filme und Serien zu bekommen
  getSuggestions(title: string, type: string): Observable<any> {
    return from(this.authService.session()).pipe(
      switchMap((token) =>
        from(
          fetch(
            `https://hdgspoapahmnkjkjeiyi.supabase.co/functions/v1/smooth-worker/getSuggestions?title=${encodeURIComponent(
              title
            )}&type=${encodeURIComponent(type)}`,
            {
              method: 'GET',
              headers: {
                Authorization: `Bearer ${token.data.session?.access_token}`,
              },
            }
          ).then((res) => {
            if (!res.ok) {
              throw new Error(`HTTP Error: ${res.status}`);
            }
            return res.json();
          })
        )
      )
    );
  }

  //Edgefunction Aufruf um ein Angebot hochzuladen
  async offerUpload(offerData: OfferData) {
    const token = await this.authService.session();
    const res = await fetch(
      'https://hdgspoapahmnkjkjeiyi.supabase.co/functions/v1/upload-offer',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token?.data.session?.access_token}`,
        },
        body: JSON.stringify(offerData),
      }
    );

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Request failed');
    }
    return data;
  }
}
