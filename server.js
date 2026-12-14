// API REST didatica de catalogo de cursos - Node.js puro, sem dependencias.
const http = require('node:http');
let proximoId = 3;
const cursos = [
  { id: 1, titulo: 'Desenvolvimento de Sistemas', area: 'Tecnologia', cargaHoraria: 1200, modalidade: 'presencial' },
  { id: 2, titulo: 'Introducao a Robotica com Arduino', area: 'Robotica', cargaHoraria: 40, modalidade: 'presencial' },
];
function responder(res, status, corpo) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(corpo));
}
function lerCorpo(req) {
  return new Promise((resolve, reject) => {
    let dados = '';
    req.on('data', (parte) => { dados += parte; });
    req.on('end', () => {
      if (!dados) return resolve({});
      try { resolve(JSON.parse(dados)); } catch { reject(new Error('JSON invalido')); }
    });
  });
}
function validar(dados) {
  const erros = [];
  if (!dados.titulo) erros.push('titulo e obrigatorio');
  if (!dados.area) erros.push('area e obrigatoria');
  if (!Number.isFinite(dados.cargaHoraria) || dados.cargaHoraria <= 0) erros.push('cargaHoraria deve ser maior que zero');
  if (dados.modalidade && !['presencial','online','hibrido'].includes(dados.modalidade)) erros.push('modalidade invalida');
  return erros;
}
const servidor = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const partes = url.pathname.split('/').filter(Boolean);
  try {
    if (req.method === 'GET' && url.pathname === '/') return responder(res, 200, { mensagem: 'API de catalogo de cursos', rotas: ['GET /cursos','GET /cursos/:id','POST /cursos','PUT /cursos/:id','DELETE /cursos/:id'] });
    if (partes[0] !== 'cursos' || partes.length > 2) return responder(res, 404, { erro: 'Rota nao encontrada' });
    const id = partes[1] ? Number(partes[1]) : null;
    if (req.method === 'GET' && !id) {
      const area = url.searchParams.get('area');
      return responder(res, 200, area ? cursos.filter(c => c.area.toLowerCase() === area.toLowerCase()) : cursos);
    }
    if (req.method === 'GET' && id) {
      const curso = cursos.find(c => c.id === id);
      return curso ? responder(res, 200, curso) : responder(res, 404, { erro: 'Curso nao encontrado' });
    }
    if (req.method === 'POST' && !id) {
      const dados = await lerCorpo(req);
      const erros = validar(dados);
      if (erros.length) return responder(res, 400, { erros });
      const curso = { id: proximoId++, titulo: dados.titulo, area: dados.area, cargaHoraria: dados.cargaHoraria, modalidade: dados.modalidade || 'presencial' };
      cursos.push(curso);
      return responder(res, 201, curso);
    }
    if (req.method === 'PUT' && id) {
      const i = cursos.findIndex(c => c.id === id);
      if (i === -1) return responder(res, 404, { erro: 'Curso nao encontrado' });
      const dados = await lerCorpo(req);
      const erros = validar(dados);
      if (erros.length) return responder(res, 400, { erros });
      cursos[i] = { id, titulo: dados.titulo, area: dados.area, cargaHoraria: dados.cargaHoraria, modalidade: dados.modalidade || 'presencial' };
      return responder(res, 200, cursos[i]);
    }
    if (req.method === 'DELETE' && id) {
      const i = cursos.findIndex(c => c.id === id);
      if (i === -1) return responder(res, 404, { erro: 'Curso nao encontrado' });
      const removido = cursos.splice(i, 1)[0];
      return responder(res, 200, { mensagem: 'Curso removido', curso: removido });
    }
    return responder(res, 405, { erro: 'Metodo nao permitido' });
  } catch (e) { return responder(res, 400, { erro: e.message }); }
});
if (require.main === module) {
  const porta = process.env.PORT || 3000;
  servidor.listen(porta, () => console.log('API em http://localhost:' + porta));
}
module.exports = servidor;
