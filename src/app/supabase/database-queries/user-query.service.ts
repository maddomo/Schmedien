import { Injectable } from '@angular/core';
import { ClientService } from '../client.service';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root',
})
export class UserQueryService {
  private supabase: SupabaseClient;
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }
  insertUser(
    id: string,
    username: string,
    firstname: string,
    lastname: string,
    email: string
  ) {
    return this.supabase.from('User').insert({
      id: id,
      username: username,
      firstname: firstname,
      lastname: lastname,
      email: email,
    });
  }
}
