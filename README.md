Projeto: Aplicativo de Locação de Equipamentos - MVP
Estrutura gerada para você começar rápido.

Backend:
  - pasta: backend
  - use: Node.js + TypeScript + Prisma (SQLite)
  - passos iniciais:
    1) cd backend
    2) npm install
    3) npx prisma migrate dev --name init
    4) npx prisma generate
    5) npm run dev
  - endpoints:
    POST /api/auth/register
    POST /api/auth/login
    GET  /api/users/me (necessita Authorization: Bearer <token>)
    PUT  /api/users/me
    DELETE /api/users/me

Frontend (Expo):
  - pasta: frontend
  - passos iniciais:
    1) cd frontend
    2) npm install
    3) npx expo start
  - IMPORTANTE: substitua 'http://YOUR_HOST:4000' nas telas pelo IP da sua máquina (ex: http://192.168.0.10:4000).
  - Para gerar APK: use EAS Build (expo.dev) ou expo run:android (requer Android Studio).

Observações:
  - Este pacote contém os arquivos iniciais. Você precisará instalar dependências localmente.
  - O backend usa SQLite (dev.db será criado automaticamente pelo Prisma).
