import { Injectable } from '@angular/core';
import { ClientService } from '../client.service';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root',
})
export class MediaQueryService {
  private supabase: SupabaseClient;
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }

  async getMedia(id: string) {
    const { data, error } = await this.supabase
      .from('Medium')
      .select('*, Author(firstname)')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  async getMediaTagsArray(id: string) {
    const { data, error } = await this.supabase
      .from('Medium')
      .select('genre')
      .eq('id', id)
      .single();

    if (error) throw error;

    const tagsArray = data.genre.split(',').map((item: string) => item.trim());

    return tagsArray;
  }
}
