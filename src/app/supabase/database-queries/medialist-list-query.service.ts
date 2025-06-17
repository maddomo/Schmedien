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

  async getListItem(listid: string) {
    const { data: mediaData, error: mediaError } = await this.supabase
      .from('MediaList_Media')
      .select('mediumid')
      .eq('medialistid', listid);
    if (mediaError) throw mediaError;

    const mediumIds = mediaData.map((m) => m.mediumid);
    if (mediumIds.length === 0) return [];

    const { data: itemData, error: itemError } = await this.supabase
      .from('Medium')
      .select('*, Review (id, score)')
      .in('id', mediumIds);
    if (itemError) return itemError;

    return itemData;
  }

  async deleteListItem(listid: string, mediumids: string[]) {
    const { data, error } = await this.supabase
      .from('MediaList_Media')
      .delete()
      .eq('medialistid', listid)
      .in('mediumid', mediumids);

    if (error) throw error;

    return data;
  }

  async getUserLists(userid: string) {
    const { data, error } = await this.supabase
      .from('MediaList')
      .select('id, name')
      .eq('userid', userid);
    if (error) throw error;
    return data;
  }

  async addMediumToList(listid: string, mediumid: string) {
    const { data, error } = await this.supabase.from('MediaList_Media').insert({
      medialistid: listid,
      mediumid: mediumid,
    });
    if (error) throw error;
    return data;
  }
}
