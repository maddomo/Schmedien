import { Injectable } from '@angular/core';
import { ClientService } from '../client.service';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root',
})
export class ReviewQueryService {
  private supabase: SupabaseClient;
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }

  async getReview(id: string) {
    const { data, error } = await this.supabase
      .from('Review')
      .select('*, User(username), Medium(title, picurl)')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  async getReviewforMedium(id: string) {
    const { data, error } = await this.supabase
      .from('Review')
      .select('*, User(username), Medium(mediatype, title, genre, picurl)')
      .eq('mediumid', id);

    if (error) throw error;
    return data;
  }

  async getAllReviews() {
    const { data, error } = await this.supabase
      .from('Review')
      .select('*, User(username), Medium(mediatype, title, genre, picurl)');
    if (error) throw error;
    return data;
  }

  async getUserReviews(userId: string) {
    const { data, error } = await this.supabase
      .from('Review')
      .select('*, User(username), Medium(mediatype, title, genre, picurl)')
      .eq('userid', userId);

    if (error) throw error;
    return data;
  }
}
