import { Injectable } from '@angular/core';
import { AuthService } from '../supabase/auth.service';

type ListData = {
  name: string;
  description: string | null;
};

@Injectable({
  providedIn: 'root',
})

/*
 * Supabase edgefunction aufrufen, um eine Liste zu erstellen
 */
export class CreateListEdgeService {
  constructor(private authService: AuthService) {}

  async createList(listData: ListData) {
    const token = await this.authService.session();
    const res = await fetch(
      'https://hdgspoapahmnkjkjeiyi.supabase.co/functions/v1/createList',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token?.data.session?.access_token}`,
        },
        body: JSON.stringify(listData),
      }
    );

    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Request failed');
    }
    return data;
  }
}
