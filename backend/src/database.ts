// src/database.ts
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

// Abre (ou cria) o banco SQLite
const dbPromise = open({
  filename: './src/database.sqlite',
  driver: sqlite3.Database,
});

// Inicializa tabelas, se não existirem
async function init() {
  const db = await dbPromise;

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL
    );
  `);

  return db;
}

// Exporta o banco pronto para uso
export default {
  run: async (query: string, params?: any[]) => {
    const db = await init();
    return db.run(query, params);
  },
  get: async (query: string, params?: any[]) => {
    const db = await init();
    return db.get(query, params);
  },
  all: async (query: string, params?: any[]) => {
    const db = await init();
    return db.all(query, params);
  },
};
