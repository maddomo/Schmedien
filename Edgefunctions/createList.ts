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
  if (!user || !user.id) {
    throw new Error('User not authenticated or user.id missing');
  }
  try {
    const { name, description } = await req.json();
    if (!name || name.trim().length === 0) {
      return new Response(
        JSON.stringify({
          error: 'Name is required and cannot be empty',
        }),
        {
          status: 400,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }
    const { data, error } = await supabase.from('MediaList').insert({
      name: name,
      description: description,
      userid: user.id,
      createdat: new Date().toISOString(),
      updatedat: new Date().toISOString(),
    });
    if (error) throw error;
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
