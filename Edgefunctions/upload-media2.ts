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
    let {
      title,
      author,
      type,
      releasedate,
      genre,
      description,
      rating,
      ratingStars,
      image,
    } = await req.json();
    // Prüfen, ob Medium schon existiert
    if (image === '') {
      image =
        'https://th.bing.com/th/id/R.b2ce5903728e7722f15202afa1bc120e?rik=3Vr%2bHCDLWTjK7g&pid=ImgRaw&r=0';
    }
    let { data: mediaData, error: mediaError } = await supabase
      .from('Medium')
      .select('id')
      .eq('title', title);
    if (mediaError) throw mediaError;
    if (mediaData.length <= 0) {
      let { data: authorData, error: authorErro } = await supabase
        .from('Author')
        .select('id')
        .eq('firstname', author);
      if (authorErro) throw authorErro;
      if (authorData.length <= 0) {
        const { data: newAuthorData, error: newAuthorError } = await supabase
          .from('Author')
          .insert({
            firstname: author,
          })
          .select('*');
        if (newAuthorError) throw newAuthorError;
        authorData = newAuthorData;
      }
      const { data: insertMediaData, error: insertMediaError } = await supabase
        .from('Medium')
        .insert({
          title: title,
          description: description,
          releasedate: releasedate,
          genre: genre,
          mediatype: type,
          authorid: authorData[0].id,
          userid: user.id,
          picurl: image,
        })
        .select('id');
      mediaData = insertMediaData;
      if (insertMediaError) throw insertMediaError;
    }
    const { data: reviewData, error: reviewError } = await supabase
      .from('Review')
      .insert({
        title: title,
        body: rating,
        score: ratingStars,
        mediumid: mediaData[0].id,
        userid: user.id,
      });
    if (reviewError) throw reviewError;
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
