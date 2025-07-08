// supabase/functions/upload-review/index.ts
import 'jsr:@supabase/functions-js/edge-runtime.d.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type',
};
// Server starten
console.info('Edge Function gestartet');
Deno.serve(async (req) => {
  // Supabase Client initialisieren mit Umgebungsvariablen
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL'),
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  );
  if (req.method === 'OPTIONS') {
    return new Response('ok', {
      headers: corsHeaders,
    });
  }
  const authHeader = req.headers.get('authorization') || '';
  const token = authHeader.replace('Bearer ', '');
  if (!token) {
    return new Response('Unauthorized', {
      status: 401,
    });
  }
  // User aus JWT validieren / Session laden
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);
  if (error || !user) {
    return new Response('Unauthorized', {
      status: 401,
    });
  }
  try {
    let { medium, state, desiredMedia } = await req.json();
    // Prüfen, ob Medium schon existiert
    if (medium.picurl === '') {
      medium.picurl =
        'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0';
    }
    let { data: mediaData, error: mediaError } = await supabase
      .from('Medium')
      .select('id')
      .eq('title', medium.title);
    if (mediaError) throw mediaError;
    if (mediaData.length <= 0) {
      let { data: authorData, error: authorError } = await supabase
        .from('Author')
        .select('id')
        .eq('firstname', medium.author);
      if (authorError) throw authorError;
      if (authorData.length <= 0) {
        const { data: newAuthorData, error: newAuthorError } = await supabase
          .from('Author')
          .insert({
            firstname: medium.author,
          })
          .select('*');
        if (newAuthorError) throw newAuthorError;
        authorData = newAuthorData;
      }
      const { data: insertMediaData, error: insertMediaError } = await supabase
        .from('Medium')
        .insert({
          title: medium.title,
          description: medium.description,
          releasedate: medium.releasedate,
          genre: medium.genre,
          mediatype: medium.mediatype,
          authorid: authorData[0].id,
          userid: user.id,
          picurl: medium.picurl,
        })
        .select('id');
      mediaData = insertMediaData;
      if (insertMediaError) throw insertMediaError;
    }
    // Prüfen, ob mediaIds in Datenbank vorhanden
    let { data: idData, error: idError } = await supabase
      .from('Medium')
      .select('id');
    if (idError) throw idError;
    for (const mediaId in desiredMedia) {
      if (!idData.includes(mediaId)) {
        return new Response('Bad Request', {
          status: 400,
        });
      }
    }
    const { data: tradeData, error: tradeError } = await supabase
      .from('TradeItem')
      .insert({
        desired_media_id: desiredMedia,
        state: state,
        medium_id: mediaData[0].id,
        user_id: user.id,
      });
    if (tradeError) throw tradeError;
    return new Response(
      JSON.stringify({
        success: true,
      }),
      {
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (e) {
    console.error('Fehler:', e);
    return new Response(
      JSON.stringify({
        error: e.message || e,
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});
