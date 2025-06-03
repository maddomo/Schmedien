import { Injectable } from '@angular/core';
import { ClientService } from '../client.service';
import { SupabaseClient } from '@supabase/supabase-js';
import { AuthService } from '../auth.service';

@Injectable({
  providedIn: 'root',
})
export class MediaUploadQueryService {
  private supabase: SupabaseClient;
  constructor(
    private clientService: ClientService,
    private authService: AuthService
  ) {
    this.supabase = clientService.supabase;
  }

  async checkMedia(title: string) {
    const { data, error } = await this.supabase
      .from('Medium')
      .select('title')
      .eq('title', title);

    if (error) {
      console.log('Fehler bei der Abfrage:', error);
      return;
    } else if (data.length > 0) {
      console.log('Data: ', data);
      return true;
    } else {
      return false;
    }
  }

  async getAuthorId(name: string) {
    const { data, error } = await this.supabase
      .from('Author')
      .select('id')
      .eq('firstname', name);
    if (error) {
      console.log('Error bei Authorsuche: ', error);
      return;
    }
    if (data && data.length > 0) {
      return data[0].id;
    } else {
      return null;
    }
  }

  async insertAuthor(name: string) {
    const { error } = await this.supabase
      .from('Author')
      .insert({ firstname: name });
    if (error) {
      console.error('Fehler beim Einfügen des Autors:', error);
    }
  }

  async insertMedia(
    mediaType: string,
    releasedate: string,
    title: string,
    genre: string,
    description: string,
    author: string
  ) {
    const { data: sessionData, error: sessionError } =
      await this.authService.session();

    if (sessionError) {
      console.log('Fehler bei Session', sessionError);
      return;
    }

    if (!sessionData?.session) {
      console.error('Keine gültige Session vorhanden.');
      return;
    }

    const authorId = await this.getAuthorId(author);

    const { data, error } = await this.supabase.from('Medium').insert({
      title: title,
      description: description,
      releasedate: releasedate,
      genre: genre,
      mediatype: mediaType,
      userid: sessionData.session.user.id,
      authorid: authorId,
    });
    if (error) {
      console.error('Fehler beim Einfügen des Mediums:', error);
      return;
    }

    return data;
  }

  async getMediumID(title: string) {
    const { data, error } = await this.supabase
      .from('Medium')
      .select('id')
      .eq('title', title);

    if (error) {
      console.log('Error bei Authorsuche: ', error);
      return null;
    }
    if (data && data.length > 0) {
      return data;
    } else {
      return null;
    }
  }

  async insertReview(title: string, review: string, score: number) {
    const mediumID = await this.getMediumID(title);
    if (!mediumID) {
      console.log('Medium nicht gefunden, Review kann nicht eingefügt werden');
      return;
    }

    const { data: sessionData, error: sessionError } =
      await this.authService.session();

    if (sessionError) {
      console.log('Error bei Session', sessionError);
      return;
    }

    if (!sessionData?.session) {
      console.log('Keine gültige Session vorhanden.');
      return;
    }

    const userId = sessionData.session.user.id;

    const { data, error } = await this.supabase.from('Review').insert({
      title: title,
      body: review,
      score: score,
      mediumid: mediumID[0].id,
      userid: userId,
    });

    if (error) {
      console.error('Fehler beim Einfügen der Review:', error);
      return;
    }

    return data;
  }
}
