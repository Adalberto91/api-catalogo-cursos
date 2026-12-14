# 📚 API de Catálogo de Cursos

Olá! Eu sou o Adalberto, professor de Desenvolvimento de Sistemas no SENAI Bahia. Criei este projeto para mostrar, de um jeito simples e sem esconder nada atrás de framework, como uma API REST funciona por dentro.

## O problema

Em sala de aula, muita gente aprende a *usar* uma API antes de entender o que acontece quando um cliente faz uma requisição. Aqui a ideia é o contrário: um catálogo de cursos pequeno, em Node.js puro (sem dependências), em que dá para ler cada etapa — rota, método HTTP, leitura do corpo JSON, validação e código de status.

## O que a API faz

| Método | Rota | O que acontece |
|---|---|---|
| GET | `/cursos` | Lista os cursos (aceita `?area=Tecnologia`) |
| GET | `/cursos/:id` | Busca um curso |
| POST | `/cursos` | Cadastra um curso (201) |
| PUT | `/cursos/:id` | Atualiza um curso |
| DELETE | `/cursos/:id` | Remove um curso |

Dados inválidos retornam **400** com a lista de erros, e curso inexistente retorna **404** — porque tratar erro também faz parte do aprendizado.

## Como rodar

Pré-requisito: Node.js 18 ou mais novo. Não precisa instalar nada.

```bash
git clone https://github.com/Adalberto91/api-catalogo-cursos.git
cd api-catalogo-cursos
npm start
```

A API sobe em `http://localhost:3000`. Abra `http://localhost:3000/cursos` no navegador ou use os exemplos prontos do arquivo `exemplos.http` (funciona com a extensão REST Client do VS Code, ou adaptando para o Postman/Insomnia).

## Como testar

```bash
npm test
```

Os testes usam o `node:test`, que já vem com o Node: listagem, criação + busca + remoção, rejeição de dados inválidos e 404.

## O que eu ensino (e aprendo) com este projeto

- Verbos HTTP e códigos de status na prática, sem abstração;
- Validação de entrada antes de salvar qualquer coisa;
- Testes automatizados como rede de segurança para refatorar sem medo;
- A diferença entre guardar dados em memória (aqui, de propósito) e usar um banco de verdade.

## Limitações honestas

Os dados ficam em memória: reiniciou o servidor, voltou ao estado inicial. Não há autenticação. É um projeto didático, não um sistema em produção — e tudo bem, ele foi feito para ser lido e mexido.

## Próximos passos

- [ ] Persistir em SQLite ou PostgreSQL;
- [ ] Reescrever com Express ou Fastify e comparar;
- [ ] Adicionar autenticação simples com token;
- [ ] Publicar uma versão de demonstração.

---
Feito por [Adalberto Santana](https://github.com/Adalberto91) · Professor no SENAI Bahia · Full Stack (Java, Python, JavaScript)
