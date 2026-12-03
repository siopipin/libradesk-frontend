# LibraDesk — Frontend

UI perpustakaan digital untuk buku  
**Pengembangan Aplikasi Web Full-Stack dengan JavaScript**.

Repo publik pembaca. Sumber pengembangan: monorepo [ebook-paw](https://github.com/siopipin/ebook-paw).

## Branch per bab

Contoh: [`bab-03`](https://github.com/siopipin/libradesk-frontend/tree/bab-03) — checkout branch yang disebut di bab buku.

```bash
git clone -b bab-03 https://github.com/siopipin/libradesk-frontend.git
cd libradesk-frontend
cp .env.example .env
npm install
npm start
```

API: set `REACT_APP_API_URL` (default `http://localhost:4000`).  
Backend: [libradesk-backend](https://github.com/siopipin/libradesk-backend).
