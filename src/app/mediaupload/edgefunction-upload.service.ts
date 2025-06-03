import { Injectable } from '@angular/core';
import { ClientService } from '../supabase/client.service';
import { SupabaseClient } from '@supabase/supabase-js';
import { AuthService } from '../supabase/auth.service';

type MediaData = {
  title: string;
  author: string;
  type: string;
  releasedate: string | number;
  genre: string | string[];
  description: string;
  rating: string;
  ratingStars: number;
};

@Injectable({
  providedIn: 'root',
})
export class EdgefunctionUploadService {
  private supabase: SupabaseClient;

  constructor(
    private clientService: ClientService,
    private authService: AuthService
  ) {
    this.supabase = clientService.supabase;
  }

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
}
