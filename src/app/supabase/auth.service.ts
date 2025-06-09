import { Injectable } from '@angular/core';
import { ClientService } from './client.service';
import { SupabaseClient } from '@supabase/supabase-js';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private supabase: SupabaseClient;
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }
  async signUpNewUser(
    email: string,
    password: string,
    options: { data: { username: string; firstname: string; lastname: string } }
  ) {
    return await this.supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        emailRedirectTo: 'http://localhost:8100/dashboard-list',
        data: {
          username: options.data.username,
          firstname: options.data.firstname,
          lastname: options.data.lastname,
        },
      },
    });
  }
  async signInWithEmail(email: string, password: string) {
    return await this.supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });
  }
  async signOut() {
    return await this.supabase.auth.signOut();
  }
  async session() {
    return await this.supabase.auth.getSession();
  }
}
