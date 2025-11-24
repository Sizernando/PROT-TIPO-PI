import { Pool } from 'pg'

const pool = new Pool({
    // 1. MUDANÇA: Usamos o endereço DIRETO (db...), não o do pooler (aws...)
    host: "db.xhphpqgoxpqzhfleznjx.supabase.co",
    
    // 2. MUDANÇA: Usuário padrão é apenas 'postgres' na conexão direta
    user: "postgres", 
    
    password: "prototipo", // Sua senha (espero que seja essa mesma)
    database: "postgres",
    port: 5432, // Porta padrão

    // 3. MUDANÇA: O SSL é OBRIGATÓRIO para conectar no Supabase
    ssl: {
        rejectUnauthorized: false
    }
})

export default pool;