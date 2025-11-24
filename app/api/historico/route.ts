// app/api/historico/route.ts

import pool from '../../../lib/db'
import { NextResponse } from "next/server"; // Importa a ferramenta de resposta do Next.js  

// Esta é a função "GET" (pegar).
// Quando alguém acessar /api/historico, é este código que vai rodar.
export async function GET(request: Request) {
  try {
    // 1. Pede ao "tradutor" para executar nosso comando SQL
    // Este é o SELECT que você criou no seu .sql!
    
    try {
      const { rows } = await pool.query('SELECT  L.titulo, L.autor, M.data_hora, M.temperatura_c, M.umidade_relativa FROM MonitoramentoClima M JOIN Livros L ON M.id_livro = L.id_livro ORDER BY M.data_hora DESC;');
      console.log(rows);
      // 2. Se deu certo, retorna os dados (as "rows") como JSON
      return NextResponse.json({ dados: rows }, { status: 200 });
    }catch (err){
      return NextResponse.json({ dados: err }, { status: 200 });
    }

  } catch (error) {
    // 3. Se deu errado (ex: senha errada, tabela não existe)
    return NextResponse.json({ error: (error as Error).message }, { status: 500 });
  }
}