import express from 'express';
import { createServer as createViteServer } from 'vite';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  // JSON body parser with generous limit for backups
  app.use(express.json({ limit: '50mb' }));

  const BACKUP_DIR = path.resolve(__dirname, 'backup');

  // Ensure backup folder exists
  if (!fs.existsSync(BACKUP_DIR)) {
    fs.mkdirSync(BACKUP_DIR, { recursive: true });
  }

  // API endpoint: Get latest backup file
  app.get('/api/backups/latest', (req, res) => {
    try {
      if (!fs.existsSync(BACKUP_DIR)) {
        return res.json({ success: false, message: 'Diretório de backup não encontrado' });
      }

      const files = fs.readdirSync(BACKUP_DIR)
        .filter(f => f.endsWith('.json'))
        .map(f => {
          const fullPath = path.join(BACKUP_DIR, f);
          const stat = fs.statSync(fullPath);
          return {
            filename: f,
            path: fullPath,
            mtimeMs: stat.mtimeMs,
            size: stat.size,
          };
        })
        .sort((a, b) => b.mtimeMs - a.mtimeMs);

      if (files.length === 0) {
        return res.json({ success: true, backup: null });
      }

      const latest = files[0];
      const content = fs.readFileSync(latest.path, 'utf-8');
      const parsed = JSON.parse(content);

      return res.json({
        success: true,
        backup: {
          filename: latest.filename,
          modifiedAt: new Date(latest.mtimeMs).toISOString(),
          data: parsed,
        },
      });
    } catch (err: any) {
      console.error('Erro ao ler backup mais recente:', err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // API endpoint: List all backups
  app.get('/api/backups', (req, res) => {
    try {
      if (!fs.existsSync(BACKUP_DIR)) {
        return res.json({ success: true, backups: [] });
      }

      const files = fs.readdirSync(BACKUP_DIR)
        .filter(f => f.endsWith('.json'))
        .map(f => {
          const fullPath = path.join(BACKUP_DIR, f);
          const stat = fs.statSync(fullPath);
          return {
            filename: f,
            modifiedAt: new Date(stat.mtimeMs).toISOString(),
            size: stat.size,
          };
        })
        .sort((a, b) => new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime());

      return res.json({ success: true, backups: files });
    } catch (err: any) {
      console.error('Erro ao listar backups:', err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // API endpoint: Save backup to /backup directory
  app.post('/api/backups/export', (req, res) => {
    try {
      const backupData = req.body;
      if (!backupData || typeof backupData !== 'object') {
        return res.status(400).json({ success: false, message: 'Dados de backup inválidos' });
      }

      if (!fs.existsSync(BACKUP_DIR)) {
        fs.mkdirSync(BACKUP_DIR, { recursive: true });
      }

      // Generate filename with timestamp: backloggd-backup-YYYY-MM-DD-HHmmss.json
      const now = new Date();
      const datePart = now.toISOString().split('T')[0];
      const timePart = now.toTimeString().split(' ')[0].replace(/:/g, '-');
      const filename = `backloggd-backup-${datePart}-${timePart}.json`;
      const filePath = path.join(BACKUP_DIR, filename);

      fs.writeFileSync(filePath, JSON.stringify(backupData, null, 2), 'utf-8');

      return res.json({
        success: true,
        message: 'Backup exportado com sucesso para a pasta /backup',
        filename,
        path: `backup/${filename}`,
        savedAt: now.toISOString(),
      });
    } catch (err: any) {
      console.error('Erro ao exportar backup para pasta /backup:', err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // API endpoint: Search Steam Store for official vertical game cover (no CORS on Web)
  app.get('/api/steam/search', async (req, res) => {
    const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (!rawQuery || rawQuery.length > 140) {
      return res.status(400).json({ success: false, message: 'Consulta inválida' });
    }

    const searchSteamTerm = async (term: string) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      try {
        const url = `https://store.steampowered.com/api/storesearch/?term=${encodeURIComponent(term)}&l=english&cc=US`;
        const response = await fetch(url, {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) return [];
        const data = (await response.json()) as {
          items?: Array<{ id: number; name: string; tiny_image?: string; type?: string }>;
        };
        return Array.isArray(data.items) ? data.items : [];
      } finally {
        clearTimeout(timeout);
      }
    };

    try {
      const cleanedNoRemake = rawQuery.replace(/\b(remake|intergrade|director'?s cut|definitive edition|goty|edition)\b/gi, '').replace(/\s+/g, ' ').trim();
      const candidateTerms = Array.from(
        new Set([rawQuery, cleanedNoRemake].filter((t) => t.length >= 2))
      );

      let bestItem: { id: number; name: string; tiny_image?: string } | null = null;
      const normalizedTarget = rawQuery.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

      for (const term of candidateTerms) {
        const items = await searchSteamTerm(term);
        if (items.length === 0) continue;

        const filtered = items.filter(
          (item) =>
            item.id &&
            !/soundtrack|ost\b|artbook|demo\b|dlc\b|pack\b|upgrade\b/i.test(item.name || '')
        );
        const pool = filtered.length > 0 ? filtered : items;

        const exact = pool.find(
          (item) => item.name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() === normalizedTarget
        );
        bestItem = exact || pool[0];
        if (bestItem) break;
      }

      if (!bestItem) {
        return res.json({ success: true, coverUrl: null });
      }

      const verticalCover = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${bestItem.id}/library_600x900_2x.jpg`;
      const headerCover = `https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/${bestItem.id}/header.jpg`;

      let resolvedCover = verticalCover;
      try {
        const headController = new AbortController();
        const headTimeout = setTimeout(() => headController.abort(), 3500);
        try {
          const headRes = await fetch(verticalCover, {
            method: 'HEAD',
            signal: headController.signal,
          });
          if (!headRes.ok) {
            resolvedCover = headerCover;
          }
        } finally {
          clearTimeout(headTimeout);
        }
      } catch {
        resolvedCover = verticalCover;
      }

      return res.json({
        success: true,
        appId: bestItem.id,
        matchedTitle: bestItem.name,
        coverUrl: resolvedCover,
      });
    } catch {
      return res.json({ success: false, coverUrl: null });
    }
  });

  // Vite development middlewares or static files in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        host: '0.0.0.0',
        port: PORT,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`> Servidor Backloggd rodando em http://localhost:${PORT}`);
  });
}

startServer();
