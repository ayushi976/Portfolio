
import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());

// Shared JSON with frontend
const dataPath = path.join(__dirname, '..', 'projects.json');

app.get('/api/health', (_req,res)=> res.json({ ok:true, service:'ayushi-portfolio', ts: Date.now() }));

app.get('/api/projects', (_req, res) => {
  try{
    const json = fs.readFileSync(dataPath,'utf-8');
    res.json(JSON.parse(json));
  }catch(e){
    res.status(500).json({error: 'Unable to load projects'});
  }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, ()=> console.log('API running on http://localhost:'+PORT));
