# Siste Fotografia

Site de portfólio para ensaio fotográfico profissional com galeria moderna.

## O que foi feito

- Layout de hero + portfólio em estilo colagem leve
- Galeria com 8 fotos no topo para visual mais limpo
- Hover suave e acabamento premium
- Plugin `GLightbox` para modal de imagem elegante e responsivo
- Formulário de orçamento integrado com envio para WhatsApp

## Como rodar localmente

1. Abra o terminal na pasta do projeto
2. Instale dependências:
   ```bash
   npm install
   ```
3. Inicie o servidor:
   ```bash
   npm start
   ```
4. Abra `http://localhost:3000`

## Como deixar público

### Passo 1: colocar no GitHub
1. Crie um repositório no GitHub.
2. Adicione os arquivos do projeto.
3. Faça um commit e um push.

### Passo 2: deploy no Render (recomendado)
1. Crie uma conta em https://render.com.
2. Clique em `New` > `Web Service`.
3. Conecte ao seu repositório GitHub.
4. Em `Build Command` deixe `npm install`.
5. Em `Start Command` deixe `npm start`.
6. Clique em `Create Web Service`.

O Render vai gerar uma URL pública como `https://seu-projeto.onrender.com`.

### Passo 3: deploy no Railway
1. Crie uma conta em https://railway.app.
2. Clique em `New Project` > `Deploy from GitHub`.
3. Conecte o repositório.
4. Use `npm install` e `npm start`.

### Observação
- A pasta `database.db` está em `.gitignore`, então o banco será criado automaticamente no servidor depois do deploy.

## Arquivos principais

- `public/index.html` — estrutura da página
- `public/style.css` — estilos visuais
- `public/script.js` — formulário e inicialização do lightbox
- `server.js` — backend Express para salvar leads e servir o site

## Mensagens e WhatsApp

- Quando o cliente clica em "Continuar", o formulário é salvo no banco `database.db`
- Em seguida, o navegador abre o WhatsApp no número `+55 31 98840-6023`
- A mensagem é gerada automaticamente com nome, profissão, objetivo e tempo de ensaio

## Abrindo o banco de dados SQLite

O arquivo do banco fica em `database.db` na raiz do projeto.

Você pode abrir com:

- `DB Browser for SQLite` (interface gráfica)
- `sqlite3 database.db` no terminal
- Extensões de VS Code como `SQLite` ou `SQLite Viewer`

Exemplo usando terminal:
```bash
sqlite3 database.db
sqlite> .tables
sqlite> SELECT * FROM leads;
```

## Plugin usado

- `GLightbox` via CDN para modal de galeria leve e moderno
