import { Injectable } from '@angular/core';
import { RealtimeChannel, SupabaseClient } from '@supabase/supabase-js';
import { ClientService } from '../client.service';
import type { TradeItem, Message } from 'src/app/types';

@Injectable({
  providedIn: 'root',
})
export class TradeQueryService {
  private supabase: SupabaseClient;
  messages: Message[] = [];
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

  // Get trade_item ids and latest message for list
  async getMessages(): Promise<Message[]> {
    const { data, error } = await this.supabase
      .from('Message')
      .select(
        `
        *,
        tradeitem:TradeItem(*, Medium(title,picurl)),
        from_user:User!Message_from_user_id_fkey(id, username),
        to_user:User!Message_to_user_id_fkey(id, username)
        `
      )
      .order('created_at', { ascending: true });
    if (error) throw error;
    console.log(data);
    return data as Message[];
  }

  async sendMessage(
    tradeItemId: string,
    fromUserId: string,
    toUserId: string,
    text: string
  ) {
    console.log(tradeItemId);
    const { data, error } = await this.supabase.from('Message').insert({
      tradeitem_id: tradeItemId,
      from_id: fromUserId,
      to_id: toUserId,
      text: text,
    });
    if (error) throw error;
    return data;
  }

  async subscribeToMessages() {
    return this.supabase.channel('table-db-changes');
  }
}
