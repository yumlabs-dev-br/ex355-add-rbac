const express = require('express');
const jwt = require('jsonwebtoken');
const app = express();
app.use(express.json());
const SECRET = 'dev-secret';

// Recursos da API
let cursos = [{ id: 1, titulo: 'Node.js', preco: 99 }];
let usuarios = [{ id: 1, nome: 'Ana', email: 'ana@ex.com', role: 'student' }];

// Autenticação existe mas SEM autorização por role
const autenticar = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ erro: 'Token ausente' });
  try { req.usuario = jwt.verify(token, SECRET, { algorithms: ['HS256'] }); next(); }
  catch { res.status(401).json({ erro: 'Token inválido' }); }
};

// BUG: sem verificação de role — qualquer autenticado faz qualquer coisa
app.get('/cursos', autenticar, (req, res) => res.json(cursos));
app.post('/cursos', autenticar, (req, res) => { // deveria ser só professor/admin
  const c = { id: Date.now(), ...req.body };
  cursos.push(c);
  res.status(201).json(c);
});
app.delete('/cursos/:id', autenticar, (req, res) => { // deveria ser só admin
  cursos = cursos.filter(c => c.id !== +req.params.id);
  res.status(204).end();
});
app.get('/usuarios', autenticar, (req, res) => res.json(usuarios)); // só admin
app.patch('/usuarios/:id/role', autenticar, (req, res) => { // só admin
  const u = usuarios.find(u => u.id === +req.params.id);
  if (!u) return res.status(404).json({ erro: 'Não encontrado' });
  u.role = req.body.role;
  res.json(u);
});

app.post('/login', (req, res) => {
  const role = req.body.role || 'student';
  const token = jwt.sign({ userId: 1, role }, SECRET, { expiresIn: '1h', algorithm: 'HS256' });
  res.json({ token });
});

app.listen(3000);
