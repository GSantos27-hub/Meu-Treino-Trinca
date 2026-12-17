# Meu Treino — versão inicial

Aplicação web responsiva em Next.js, preparada para instalação como PWA.

## O que já está incluído
- Painel inicial e navegação responsiva.
- Organização de programa por dias.
- Cadastro e exclusão de exercícios.
- Prescrição configurável: séries, repetições, carga, equipamento e grupo muscular.
- Marcação de exercícios concluídos.
- Persistência de demonstração no navegador (localStorage).
- Tela de pesquisa preparada para a API MuscleWiki.
- Rota de servidor para consultar a API sem expor a chave no navegador.
- Tela inicial de autenticação Supabase e esquema SQL com Row Level Security.
- Manifesto e service worker PWA.

## Requisitos
- Node.js 20.9 ou superior
- npm

## Executar localmente
1. Extraia o ZIP.
2. Abra a pasta `meu_treino_v1` no terminal.
3. Execute:

```bash
npm install
npm run dev
```

4. Abra http://localhost:3000

Sem variáveis de ambiente, o sistema abre em **modo demonstração**. Os dados ficam salvos apenas no navegador utilizado e não são sincronizados entre dispositivos.

## Ativar contas multiusuário (Supabase)
1. Crie um projeto em https://supabase.com.
2. Copie `.env.example` para `.env.local`.
3. Preencha `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. No SQL Editor do Supabase, execute `supabase/schema.sql`.
5. Reinicie `npm run dev`.

A tela Configurações oferece cadastro e login. O esquema SQL aplica políticas RLS para que cada usuário só possa acessar os próprios dados.

**Nota de implementação:** nesta entrega, a demonstração de treinos usa armazenamento local no navegador. A autenticação Supabase está preparada, mas a sincronização CRUD completa dos treinos com as tabelas Supabase é a próxima etapa de integração. Não anuncie esta versão como serviço multiusuário em produção antes dessa etapa e de testes de segurança.

## Ativar MuscleWiki
1. Consulte https://api.musclewiki.com/documentation e crie uma conta/API key.
2. Copie a chave para `MUSCLEWIKI_API_KEY` em `.env.local`.
3. Reinicie o servidor.
4. A pesquisa usa `GET /search`, com `lang=pt-br`.

A chave é lida exclusivamente no servidor. Nunca coloque a chave em variável `NEXT_PUBLIC_`.

A documentação atual informa que o plano BASIC é limitado ao Playground; chamadas diretas da aplicação exigem plano com acesso à API. Português brasileiro exige plano GROWTH ou superior. Confirme preço, limites e termos antes de contratar.

## PWA
O manifesto e o service worker estão incluídos. Para validar a instalação em produção, publique em HTTPS e adicione os arquivos de ícone `public/icon-192.png` e `public/icon-512.png`. A instalação depende do navegador e do dispositivo.

## Próximas entregas
- Sincronização completa dos treinos no Supabase.
- Cadastro de dias e edição de programas.
- Detalhes de exercício e exibição segura das demonstrações MuscleWiki.
- Registro de séries/cargas por sessão e gráficos.
- Planos Free/Premium com limites aplicados no servidor.
- Área profissional e convites individuais para alunos.
- Política de privacidade, termos de uso, consentimentos e revisão LGPD.

## Importante
O Meu Treino organiza e registra programas definidos pelo usuário e pelo profissional responsável. Não prescreve exercícios nem substitui avaliação profissional. A integração MuscleWiki deve obedecer aos termos de licenciamento e às regras de streaming/cache da API.
