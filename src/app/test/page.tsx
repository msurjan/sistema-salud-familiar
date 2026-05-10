import { supabase } from '@/lib/supabase/client';

export default async function TestPage() {
    // Intentamos consultar la tabla 'profiles' que creamos anteriormente
    const { data, error } = await supabase.from('profiles').select('*').limit(1);

    return (
        <div className="p-8 font-sans">
            <h1 className="text-2xl font-bold mb-4 text-blue-600">Prueba de Conexión a Supabase</h1>

            {error ? (
                <div className="p-4 bg-red-100 text-red-800 rounded-md">
                    <p className="font-bold">Error de conexión:</p>
                    <pre className="mt-2 text-sm overflow-auto">{JSON.stringify(error, null, 2)}</pre>
                </div>
            ) : (
                <div className="p-4 bg-green-100 text-green-800 rounded-md">
                    <p className="font-bold">¡Conexión exitosa a Supabase!</p>
                    <p className="mt-2 text-sm">
                        Estado de los datos: {data?.length === 0 ? 'Tabla vacía (es normal)' : 'Datos encontrados'}
                    </p>
                </div>
            )}
        </div>
    );
}