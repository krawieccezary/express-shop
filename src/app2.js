import path from 'path';
import express from 'express';
import { Liquid } from 'liquidjs';
import { createServer } from 'vite';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app = express();
console.log('process.env.NODE_ENV ', process.env.NODE_ENV );
const isDev = process.env.NODE_ENV !== 'production';

// 🔹 Liquid jako silnik szablonów
const liquidEngine = new Liquid({
  cache: !isDev,
  root: path.join(__dirname, 'src', 'views'), // Poprawiona ścieżka
  extname: '.liquid'
});

(async () => {
  let vite;
  try {
    if (isDev) {
      vite = await createServer({
        server: { 
          middlewareMode: true, 
          hmr: { 
            port: 24681 
          } 
        },
        appType: 'custom',
      });

      app.use(vite.middlewares);

      app.get('/vue/:file', async (req, res) => {
        const url = `./assets/vue/${req.params.file.split('.')[0]}/app.js`;
        const result = await vite.transformRequest(url);
        res.type('application/javascript').send(result.code);
      });
    }
  } catch (error) {
    console.error('❌ Błąd uruchamiania Vite:', error);
    process.exit(1);
  }

  // 📄 Liquid jako silnik szablonów
  app.engine('liquid', liquidEngine.express());
  app.set('views', path.join(__dirname, 'views')); // ✅ Poprawiona ścieżka
  app.set('view engine', 'liquid');

  // 📂 Serwowanie plików statycznych
  // app.use(express.static(path.join(__dirname, 'public'))); // ✅ Poprawiona obsługa plików

  // 🌐 Główna trasa
  app.get('/', async (req, res, next) => {
    try {
      res.render('shop/test-vue', {}, async (err, html) => {
        if (err) return next(err);

        // 🔥 W trybie dev przepuszczamy kod przez Vite
        if (vite) {
          html = await vite.transformIndexHtml(req.originalUrl, html);
        }

        res.send(html);
      });
    } catch (error) {
      vite?.ssrFixStacktrace(error);
      next(error);
    }
  });

  // 🚀 Start serwera Express
  app.listen(3000, () => {
    console.log('🚀 Server running at http://localhost:3000');
  });

})();
