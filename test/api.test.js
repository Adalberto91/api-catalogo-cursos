const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const servidor = require('../server');
let base;
before(async () => {
  await new Promise(r => servidor.listen(0, r));
  base = 'http://127.0.0.1:' + servidor.address().port;
});
after(() => servidor.close());
test('lista os cursos iniciais', async () => {
  const res = await fetch(base + '/cursos');
  assert.equal(res.status, 200);
  const dados = await res.json();
  assert.ok(dados.length >= 2);
});
test('cria, busca e remove um curso', async () => {
  const criado = await fetch(base + '/cursos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ titulo: 'Python para Professores', area: 'Tecnologia', cargaHoraria: 20, modalidade: 'online' }) });
  assert.equal(criado.status, 201);
  const curso = await criado.json();
  const busca = await fetch(base + '/cursos/' + curso.id);
  assert.equal((await busca.json()).titulo, 'Python para Professores');
  const removido = await fetch(base + '/cursos/' + curso.id, { method: 'DELETE' });
  assert.equal(removido.status, 200);
});
test('rejeita curso sem titulo com 400', async () => {
  const res = await fetch(base + '/cursos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ area: 'Tecnologia', cargaHoraria: 10 }) });
  assert.equal(res.status, 400);
});
test('curso inexistente retorna 404', async () => {
  const res = await fetch(base + '/cursos/9999');
  assert.equal(res.status, 404);
});
