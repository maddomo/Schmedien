import { Injectable } from '@angular/core';
import { SupabaseClient } from '@supabase/supabase-js';
import { ClientService } from '../client.service';
import type { TradeItem } from 'src/app/types';

@Injectable({
  providedIn: 'root',
})
export class TradelistQueryService {
  private supabase: SupabaseClient;
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }

  async getList(): Promise<TradeItem[]> {
    const { data, error } = await this.supabase
      .from('TradeItem')
      .select(
        '*, Medium (id, title, picurl, mediatype, releasedate, genre, description, Author(firstname)), User (id, username)'
      )
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  }

  async deleteRequests(mediumids: string[]) {
    const { data, error } = await this.supabase
      .from('TradeItem')
      .delete()
      .in('medium_id', mediumids);

    if (error) throw error;

    return data;
  }
}
