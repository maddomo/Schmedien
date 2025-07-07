import { Injectable } from '@angular/core';
import { RealtimeChannel, SupabaseClient } from '@supabase/supabase-js';
import { ClientService } from '../client.service';
import type { TradeItem, Message } from 'src/app/types';

@Injectable({
  providedIn: 'root',
})
export class TradeQueryService {
  private supabase: SupabaseClient;
  private changes: RealtimeChannel | undefined;
  messages: Message[] = [];
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }

  async ngOnInit() {
    const { data, error } = await this.supabase.from('Message').select();
    if (error) throw error;
    console.log('Messages:', data);
    this.messages = data as Message[];
    this.changes = this.supabase
      .channel('table-db-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'Message',
        },
        (payload) => {
          console.log(payload);
          this.messages.push(payload.new as Message);
        }
      )
      .subscribe();
    console.log('Message variable:', this.messages);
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
  async getMessagePreviews() {
    await this.supabase.from('Message').select();
  }
}
