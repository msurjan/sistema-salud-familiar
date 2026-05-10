import { createClient } from '@supabase/supabase-js';

// 1. Obtenemos las llaves desde el archivo seguro .env.local
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL as string;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY as string;

// 2. Verificamos que las llaves existan para evitar fallos críticos
if (!supabaseUrl || !supabaseAnonKey) {
    throw new Error('Faltan las variables de entorno de Supabase. Verifica tu archivo .env.local');
}

// 3. Creamos y exportamos la conexión para usarla en todo el software
export const supabase = createClient(supabaseUrl, supabaseAnonKey);