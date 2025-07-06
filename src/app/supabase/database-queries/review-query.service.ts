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
      .eq('mediumid', id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async getMediumScores(id: string) {
    const { data, error } = await this.supabase
      .from('Review')
      .select('score')
      .eq('mediumid', id);

    if (error) throw error;

    if (!data || data.length === 0) return null;

    const totalScore = data.reduce((sum, review) => sum + review.score, 0);
    const averageScore = totalScore / data.length;

    return Math.round(averageScore);
  }

  async getAllReviews() {
    const { data, error } = await this.supabase
      .from('Review')
      .select('*, User(username), Medium(mediatype, title, genre, picurl)')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  }

  async getUserReviews(userId: string) {
    const { data, error } = await this.supabase
      .from('Review')
      .select('*, User(username), Medium(mediatype, title, genre, picurl)')
      .eq('userid', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }
  async deleteReview(reviewId: string) {
    const { error: reviewError } = await this.supabase
      .from('Review')
      .delete()
      .eq('id', reviewId);

    if (reviewError) {
      console.error('Fehler beim Löschen der Review:', reviewError.message);
      return;
    }

    console.log('Zu löschende mediumId:', reviewId);

    console.log('Review und Medium erfolgreich gelöscht');
  }
  async editReview(reviewId: string, score: number, body: string) {
    const { error: reviewError } = await this.supabase
      .from('Review')
      .update({ body, score })
      .eq('id', reviewId);
    if (reviewError) {
      console.error(
        'Fehler beim Aktualisieren der Review:',
        reviewError.message
      );
      throw reviewError;
    }

    console.log('Review erfolgreich aktualisiert');
  }
}
