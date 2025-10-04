# Guia de Deploy - Jarbaz AI

## Visão Geral

A aplicação Jarbaz AI foi desenvolvida com React.js e está pronta para deploy no domínio **jarbaz.com.br**. Este documento fornece instruções completas para configuração e deploy.

## Estrutura do Projeto

```
jarbaz-ai/
├── dist/                    # Build de produção
├── src/
│   ├── components/         # Componentes React
│   │   ├── Dashboard.jsx   # Dashboard principal
│   │   ├── Sidebar.jsx     # Menu lateral
│   │   ├── Jobz.jsx        # Interface de chat
│   │   ├── Configuracoes.jsx # Gerenciamento de APIs
│   │   ├── GoogleLogin.jsx # Login com Google
│   │   └── ProtectedRoute.jsx # Rota protegida
│   ├── contexts/           # Contextos React
│   │   └── AuthContext.jsx # Gerenciamento de autenticação
│   └── assets/             # Recursos estáticos
├── .env.example            # Exemplo de variáveis de ambiente
└── package.json            # Dependências do projeto
```

## Configuração de Produção

### 1. Variáveis de Ambiente

Criar arquivo `.env.production` com as seguintes configurações:

```env
# Google OAuth Configuration
VITE_GOOGLE_CLIENT_ID=seu_google_client_id_real

# Application Configuration
VITE_APP_NAME=Jarbaz AI
VITE_APP_VERSION=1.0.0

# API Endpoints
VITE_API_BASE_URL=https://api.jarbaz.com.br

# Environment
VITE_NODE_ENV=production
```

### 2. Configuração do Google OAuth

1. Acesse o [Google Cloud Console](https://console.cloud.google.com/)
2. Crie um novo projeto ou selecione um existente
3. Ative a API do Google OAuth 2.0
4. Configure as URLs autorizadas:
   - **Origens JavaScript autorizadas**: `https://jarbaz.com.br`
   - **URIs de redirecionamento autorizados**: `https://jarbaz.com.br`
5. Copie o Client ID gerado para a variável `VITE_GOOGLE_CLIENT_ID`

### 3. Lista de Emails Autorizados

Editar o arquivo `src/components/GoogleLogin.jsx` e atualizar a lista de emails autorizados:

```javascript
const emailsAutorizados = [
  'admin@jarbaz.com.br',
  'contato@jarbaz.com.br',
  // Adicionar outros emails conforme necessário
];
```

## Deploy no Servidor

### Opção 1: Deploy Direto (Recomendado)

1. **Upload dos arquivos**:
   ```bash
   # Fazer upload da pasta dist/ para o servidor
   scp -r dist/* root@95.217.6.235:/var/www/jarbaz/
   ```

2. **Configuração do Nginx**:
   ```nginx
   server {
       listen 80;
       listen 443 ssl;
       server_name jarbaz.com.br www.jarbaz.com.br;
       
       ssl_certificate /path/to/ssl/certificate.crt;
       ssl_certificate_key /path/to/ssl/private.key;
       
       root /var/www/jarbaz;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
       
       # Cache para assets estáticos
       location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```

### Opção 2: Deploy via Manus (Alternativo)

```bash
# No diretório do projeto
pnpm run build
# Deploy será feito automaticamente via ferramenta Manus
```

## Configuração Pós-Deploy

### 1. Teste de Funcionalidades

- ✅ **Login**: Verificar autenticação com Google OAuth
- ✅ **Menu Lateral**: Navegação entre Jobz e Configurações
- ✅ **Chat (Jobz)**: Interface de conversação funcionando
- ✅ **Configurações**: Gerenciamento de APIs
- ✅ **Responsividade**: Layout adaptável para mobile

### 2. Configuração de APIs

Após o deploy, os usuários devem:

1. Acessar a seção **Configurações**
2. Configurar as APIs desejadas:
   - OpenAI (GPT-4, DALL-E)
   - Google AI Studio (Gemini)
   - Anthropic (Claude)
   - Midjourney
3. Salvar e testar as conexões

### 3. Monitoramento

- Verificar logs de acesso no servidor
- Monitorar performance da aplicação
- Acompanhar uso das APIs configuradas

## Recursos Implementados

### ✅ Funcionalidades Principais

- **Autenticação Google OAuth 2.0** com lista de emails autorizados
- **Interface baseada no template Mifty** com design fiel ao original
- **Menu lateral responsivo** com navegação suave
- **Sistema de chat (Jobz)** com interface moderna
- **Gerenciamento de APIs** para múltiplos provedores
- **Configurações do sistema** com prompt personalizado
- **Design responsivo** para desktop e mobile

### ✅ Tecnologias Utilizadas

- **Frontend**: React.js 19 + Vite
- **UI Components**: shadcn/ui + Tailwind CSS
- **Ícones**: Lucide React
- **Autenticação**: @react-oauth/google
- **Estado**: React Context API
- **Build**: Vite (otimizado para produção)

## Próximos Passos

### Melhorias Futuras

1. **Backend Integration**:
   - API Node.js/Express para gerenciar configurações
   - Banco de dados para persistir dados do usuário
   - WebSocket para chat em tempo real

2. **Funcionalidades de IA**:
   - Integração real com APIs configuradas
   - Sistema de comandos avançados
   - Histórico de conversas

3. **Segurança**:
   - Criptografia de chaves de API
   - Rate limiting
   - Logs de auditoria

## Suporte

Para suporte técnico ou dúvidas sobre o deploy:
- Email: contato@jarbaz.com.br
- Documentação: Este arquivo
- Logs: Verificar console do navegador e logs do servidor
