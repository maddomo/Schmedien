// Setup type definitions for built-in Supabase Runtime APIs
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
  const { searchParams } = new URL(req.url);
  const title = searchParams.get('title');
  const type = searchParams.get('type');
  const apiKey = Deno.env.get('OMDB_API_KEY');
  if (!apiKey) {
    return new Response(
      JSON.stringify({
        error: 'API key not configured',
      }),
      {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );
  }
  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(
    title
  )}&type=${encodeURIComponent(type)}`;
  try {
    const response = await fetch(url);
    const data = await response.json();
    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        ...corsHeaders,
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        error: 'Failed to fetch data',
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
