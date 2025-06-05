import { Injectable } from '@angular/core';
import { ClientService } from '../client.service';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root',
})
export class MedialistListQuerieService {
  private supabase: SupabaseClient;
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }

  async getList(userid: string) {
    const { data, error } = await this.supabase
      .from('MediaList')
      .select('*')
      .eq('userid', userid);
    if (error) throw error;
    return data;
  }

  async deleteList(listid: string) {
    const { data, error } = await this.supabase
      .from('MediaList')
      .delete()
      .eq('id', listid);
    if (error) throw error;
    return data;
  }
}
