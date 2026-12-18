// Uitgezet: T-shirts, sokken en kerstvarianten worden niet meer gegenereerd.
// De oorspronkelijke code staat in de git-geschiedenis.
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

Deno.serve((req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  return new Response(
    JSON.stringify({ success: false, disabled: true, error: "Deze functie is uitgezet." }),
    { status: 410, headers: { ...corsHeaders, "Content-Type": "application/json" } },
  );
});
