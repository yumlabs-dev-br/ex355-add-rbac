# Adicionar RBAC a API sem Controle de Acesso

## Objetivo

API com autenticação (JWT) mas sem autorização: qualquer usuário autenticado pode deletar qualquer recurso. Adicione roles (admin/editor/viewer) com middleware de autorização em todas as rotas.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
