// Client pubblico in sola lettura: i permessi sono definiti in Supabase.
let clientSegnale;
async function leggiTabella(tabella) {
  if (!window.supabase) throw new Error("Libreria Supabase non disponibile");
  if (!clientSegnale) {
    clientSegnale = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
    });
  }
  let richiesta = clientSegnale.from(tabella).select("*");
  if (tabella === "eventi") richiesta = richiesta.order("data").order("orario");
  const { data, error } = await richiesta.order("id");
  if (error) throw new Error(error.message);
  if (!Array.isArray(data)) throw new Error("Risposta non valida: " + tabella);
  return data;
}
