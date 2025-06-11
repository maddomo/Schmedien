import { Injectable } from '@angular/core';
import { ClientService } from './client.service';
import { SupabaseClient } from '@supabase/supabase-js';
import { StorageError } from '@supabase/storage-js';
import { decode } from 'base64-arraybuffer';

// This is needed, as Upload and Update return the same type, but compiler can't recognize it
type ImageUploadResult =
  | {
      data: {
        id: string;
        path: string;
        fullPath: string;
      };
      error: null;
    }
  | {
      data: null;
      error: StorageError;
    };

@Injectable({
  providedIn: 'root',
})
export class ImageService {
  private supabase: SupabaseClient;
  constructor(private clientService: ClientService) {
    this.supabase = clientService.supabase;
  }

  async uploadImage(
    userId: string,
    base64FileData: string
  ): Promise<ImageUploadResult> {
    return this.hasImage(userId).then(async (result) => {
      if (result.data && result.data.length > 0) {
        return await this.supabase.storage
          .from('profile-images')
          .update(userId + '.png', decode(base64FileData), {
            contentType: 'image/png',
          });
      }
      return await this.supabase.storage
        .from('profile-images')
        .upload(userId + '.png', decode(base64FileData), {
          contentType: 'image/png',
        });
    });
  }
  async hasImage(userId: string) {
    return await this.supabase.storage
      .from('profile-images')
      .list('', { search: userId });
  }
  async getImageUrl(userId: string): Promise<string> {
    // CHANGE TO ROYALTY FREE IMAGE
    let url = 'https://avatar.iran.liara.run/public/boy?username=Ash';
    await this.hasImage(userId).then((result) => {
      if (result.error) {
        console.error('Error fetching image:', result.error);
        return url;
      }
      if (result.data.length > 0) {
        url = this.supabase.storage
          .from('profile-images')
          .getPublicUrl(result.data[0].name).data.publicUrl;
      }
      return url;
    });
    return url;
  }
}
