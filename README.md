# ⚽ Bolão Copa 26

Bem-vindo ao **Bolão Copa 26**, a plataforma definitiva para você e seus amigos testarem seus conhecimentos de futebol e concorrerem a prêmios incríveis durante a maior competição do mundo!

## 🚀 Funcionalidades

- **Autenticação Segura**: Login e cadastro integrados com Supabase Auth.
- **Área de Palpites**: Interface moderna para preencher resultados de todos os jogos.
- **Ranking em Tempo Real**: Veja sua posição e a pontuação dos outros competidores instantaneamente.
- **Regras Automatizadas**: Sistema de pontuação inteligente (2 pontos para acerto exato, 1 ponto para resultado).
- **Gestão de Perfil**: Gerencie seus dados e sua chave PIX para recebimento de premiações.
- **Modal de Pagamento**: Integração visual com QR Code PIX para ativação de conta.
- **Painel Administrativo Dinâmico**: Controle total sobre as regras do bolão, incluindo taxas, pontuação e distribuição de prêmios em tempo real.

## 🛠️ Tecnologias

- **Frontend**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Estilização**: Tailwind CSS com design premium (Dark Mode, Glassmorphism).
- **Backend & Banco de Dados**: [Supabase](https://supabase.com/) (Postgres + Auth).
- **Linguagem**: TypeScript.

## ⚙️ Configuração Local

1. **Clone o repositório**:
   ```bash
   git clone [url-do-repositorio]
   cd bolao-copa
   ```

2. **Instale as dependências**:
   ```bash
   npm install
   ```

3. **Configure as Variáveis de Ambiente**:
   Crie um arquivo `.env.local` na raiz do projeto e adicione suas credenciais:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=sua-url-do-supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-anon-do-supabase
   NEXT_PUBLIC_PIX_KEY=sua-chave-pix-de-pagamento
   ```

4. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 🏆 Regras e Premiação (Customizáveis)

As regras do bolão são totalmente dinâmicas e podem ser ajustadas pelos administradores através do painel de controle.
## 📝 Licença

Este projeto está sob a licença [MIT](LICENSE).

---
Desenvolvido com ❤️ para a torcida da Copa do Mundo de 2026.

