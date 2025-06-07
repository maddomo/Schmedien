import { Injectable } from '@angular/core';
import { ClientService } from '../client.service';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root',
})
export class UserProfilQueriesService {
  private supabase: SupabaseClient;
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }

  async getUser(userid: string) {
    const { data, error } = await this.supabase
      .from('User')
      .select('*')
      .eq('id', userid)
      .single();
    if (error) throw error;
    return data;
  }
  async getUserMedia(userid: string) {
    const { data, error } = await this.supabase
      .from('Medium')
      .select('*, Review (id, score)')
      .eq('userid', userid);
    if (error) throw error;
    return data;
  }

  async test() {
    const { data, error } = await this.supabase
      .from('User')
      .select('*')
      .eq('id', '0a8087e9-c34b-4261-9685-dc5b9d022468')
      .single();
    if (error) throw error;
    return data;
  }

  async getUserWithMedia(userid: string) {
    const { data, error } = await this.supabase
      .from('User')
      .select(
        `
        *,
        Medium (
          *,
          Review (mediumid, score)
        )
      `
      )
      .eq('id', userid)
      .single();

    if (error) throw error;
    return data;
  }
}
