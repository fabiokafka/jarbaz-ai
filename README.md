# 🦜 Jarbaz AI - Beyond Imagination

Uma inteligência artificial revolucionária que combina a genialidade de Steve Jobs, Van Gogh, Mozart, Steve Wozniak e os grandes pensadores da história.

![Jarbaz AI Logo](./src/assets/logo-jarbaz-colorido.png)

## 🎯 Visão Geral

O **Jarbaz AI** é uma plataforma de inteligência artificial avançada que apresenta o **Jobz**, um assistente genial com arquitetura multi-IA e personalidade inspirada nos maiores gênios da humanidade.

### 🧠 Personalidade do Jobz

O Jobz combina as características únicas de:

- **🎨 Steve Jobs** - Visão revolucionária, simplicidade elegante, foco na experiência do usuário
- **🎨 Van Gogh** - Paixão criativa intensa, visão artística única, inovação visual
- **🎵 Mozart** - Harmonia perfeita, genialidade natural, criação sem esforço
- **⚡ Steve Wozniak** - Engenharia elegante, inovação técnica, solução de problemas complexos
- **🧠 Grandes Pensadores** - Leonardo da Vinci, Einstein, Tesla, Edison

## 🏗️ Arquitetura Multi-IA

### Fluxo de Trabalho Inteligente

1. **🧠 ChatGPT (Cérebro Principal)**
   - Recebe e entende profundamente as solicitações
   - Filtra o essencial do supérfluo
   - Cria planos visionários e detalhados
   - Coordena todo o processo

2. **✅ Sistema de Aprovação**
   - Solicita confirmação antes de executar
   - Interface intuitiva com botões de aprovação/cancelamento
   - Transparência total no processo

3. **⚡ Executores Especializados**
   - **DeepSeek**: Tarefas técnicas e código (sem limite de uso)
   - **Gemini**: Criação de imagens e conteúdo visual
   - **Manus.ai**: Programação e execução real
   - **Jasper**: Textos profissionais e marketing

### 🔗 Integrações Empresariais

- **💬 ManyChat** - Automação de chatbots
- **🔄 N8N** - Workflows avançados
- **🎭 Midjourney** - Arte criativa
- **✍️ Jasper AI** - Textos profissionais

## 🚀 Funcionalidades

### ✨ Interface Principal
- **Design baseado no template Mifty** - Interface moderna e responsiva
- **Login social com Google** - Autenticação segura
- **Menu lateral intuitivo** - Navegação fluida entre Jobz e Configurações
- **Chat em tempo real** - Comunicação natural com o Jobz

### 🛠️ Configurações Avançadas
- **Gerenciamento de 7 APIs** diferentes
- **Sistema de teste** para cada integração
- **Interface visual** com status em tempo real
- **Configuração persistente** no localStorage

### 🎨 Experiência do Usuário
- **Personalidade única** do Jobz
- **Respostas contextuais** baseadas na genialidade dos mestres
- **Comandos rápidos** pré-definidos
- **Feedback visual** em tempo real

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React 19** - Framework principal
- **Vite** - Build tool otimizado
- **Tailwind CSS** - Estilização moderna
- **shadcn/ui** - Componentes UI elegantes
- **Lucide React** - Ícones consistentes

### Integrações
- **OpenAI API** - ChatGPT para coordenação
- **DeepSeek API** - Execução técnica
- **Google AI API** - Gemini para imagens
- **Jasper API** - Textos profissionais
- **ManyChat API** - Automação de chatbots
- **N8N Webhooks** - Workflows
- **Midjourney API** - Arte criativa

### Infraestrutura
- **Nginx** - Servidor web
- **SSL/TLS** - Certificado de segurança
- **Cloudflare** - CDN e proteção
- **VPS Ubuntu** - Hospedagem

## 📦 Instalação

### Pré-requisitos
- Node.js 18+
- pnpm ou npm
- Git

### Passos de Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/fabiokafka/jarbaz-ai.git
cd jarbaz-ai
```

2. **Instale as dependências**
```bash
pnpm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
```

4. **Configure as APIs necessárias**
- OpenAI API Key
- DeepSeek API Key
- Google AI API Key
- Outras integrações conforme necessário

5. **Execute em desenvolvimento**
```bash
pnpm run dev
```

6. **Build para produção**
```bash
pnpm run build
```

## ⚙️ Configuração

### APIs Obrigatórias

#### OpenAI (ChatGPT) - Cérebro Principal
```env
VITE_OPENAI_API_KEY=sk-...
VITE_OPENAI_ORGANIZATION=org-... (opcional)
```

#### DeepSeek - Executor Técnico
```env
VITE_DEEPSEEK_API_KEY=sk-...
```

### APIs Opcionais

#### Google AI (Gemini)
```env
VITE_GOOGLE_AI_API_KEY=...
```

#### Jasper AI
```env
VITE_JASPER_API_KEY=...
```

#### ManyChat
```env
VITE_MANYCHAT_API_TOKEN=...
VITE_MANYCHAT_PAGE_ID=...
```

#### N8N
```env
VITE_N8N_WEBHOOK_URL=...
VITE_N8N_API_KEY=... (opcional)
```

#### Midjourney
```env
VITE_MIDJOURNEY_BOT_TOKEN=...
VITE_MIDJOURNEY_CHANNEL_ID=...
VITE_MIDJOURNEY_SERVER_ID=...
```

## 🎯 Como Usar

### 1. Acesso Inicial
- Acesse https://jarbaz.com.br
- Faça login com Google (ou use modo demo)
- Navegue para o Jobz

### 2. Configuração das APIs
- Vá em **Configurações**
- Configure pelo menos o **OpenAI (ChatGPT)**
- Teste as conexões
- Configure outras APIs conforme necessário

### 3. Interação com o Jobz
- Digite sua solicitação no chat
- O Jobz analisará e criará um plano
- Aprove ou cancele a execução
- Acompanhe o resultado

### 4. Comandos Geniais
Use os comandos pré-definidos:
- "Criar estratégia visionária"
- "Desenvolver código elegante"
- "Gerar arte criativa"
- "Escrever texto profissional"
- "Automatizar processo"
- "Inovar solução"

## 📁 Estrutura do Projeto

```
jarbaz-ai/
├── public/
│   ├── favicon.ico
│   └── index.html
├── src/
│   ├── assets/
│   │   ├── logo-jarbaz-colorido.png
│   │   └── logo-jarbaz-branco.png
│   ├── components/
│   │   ├── ui/                    # Componentes shadcn/ui
│   │   ├── Dashboard.jsx          # Dashboard principal
│   │   ├── Sidebar.jsx           # Menu lateral
│   │   ├── Jobz.jsx              # Chat do Jobz
│   │   ├── Configuracoes.jsx     # Configurações
│   │   ├── GoogleLogin.jsx       # Login Google
│   │   └── ProtectedRoute.jsx    # Rota protegida
│   ├── contexts/
│   │   └── AuthContext.jsx       # Contexto de autenticação
│   ├── services/
│   │   └── jobzGenius.js         # Cérebro do Jobz
│   ├── App.jsx                   # Componente principal
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Estilos globais
├── .env.example                  # Exemplo de variáveis
├── package.json                  # Dependências
├── vite.config.js               # Configuração Vite
├── tailwind.config.js           # Configuração Tailwind
└── README.md                    # Esta documentação
```

## 🔧 Desenvolvimento

### Scripts Disponíveis

```bash
# Desenvolvimento
pnpm run dev

# Build de produção
pnpm run build

# Preview da build
pnpm run preview

# Lint do código
pnpm run lint
```

### Adicionando Novas Integrações

1. **Adicione a API em `Configuracoes.jsx`**
```javascript
{
  id: 'nova_api',
  name: 'Nova API',
  description: 'Descrição da funcionalidade',
  icon: IconeComponente,
  color: 'text-cor-600',
  bgColor: 'bg-cor-50',
  fields: [
    { key: 'api_key', label: 'API Key', type: 'password', required: true }
  ]
}
```

2. **Implemente a integração em `jobzGenius.js`**
```javascript
async executeWithNovaAPI(plan) {
  // Implementação da integração
}
```

3. **Adicione ao sistema de roteamento**
```javascript
analyzeExecutionType(planContent) {
  // Adicione keywords para detectar quando usar a nova API
}
```

## 🚀 Deploy

### Deploy Manual

1. **Build do projeto**
```bash
pnpm run build
```

2. **Upload para servidor**
```bash
scp -r dist/* user@servidor:/caminho/do/site/
```

3. **Configuração do Nginx**
```nginx
server {
    listen 443 ssl;
    server_name jarbaz.com.br;
    root /caminho/do/site;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

### Deploy Automático

O projeto está configurado para deploy automático via GitHub Actions (configuração em `.github/workflows/`).

## 🔒 Segurança

### Autenticação
- **Google OAuth 2.0** para login seguro
- **Lista de emails autorizados** para controle de acesso
- **Tokens JWT** para sessões

### APIs
- **Chaves criptografadas** no localStorage
- **Validação de entrada** em todas as APIs
- **Rate limiting** implementado
- **HTTPS obrigatório** em produção

## 📊 Monitoramento

### Logs
- **Logs de erro** detalhados
- **Métricas de uso** das APIs
- **Performance tracking**

### Analytics
- **Uso por funcionalidade**
- **Tempo de resposta** das APIs
- **Taxa de sucesso** das execuções

## 🤝 Contribuição

### Como Contribuir

1. **Fork o projeto**
2. **Crie uma branch** (`git checkout -b feature/nova-funcionalidade`)
3. **Commit suas mudanças** (`git commit -m 'Adiciona nova funcionalidade'`)
4. **Push para a branch** (`git push origin feature/nova-funcionalidade`)
5. **Abra um Pull Request**

### Padrões de Código

- **ESLint** para linting
- **Prettier** para formatação
- **Conventional Commits** para mensagens
- **Componentes funcionais** com hooks

## 📝 Changelog

### v1.0.0 (2025-01-04)
- ✨ Lançamento inicial do Jarbaz AI
- 🧠 Implementação do Jobz com personalidade dos gênios
- ⚡ Arquitetura multi-IA funcional
- 🔗 7 integrações empresariais
- 🎨 Interface baseada no template Mifty
- 🔐 Sistema de autenticação Google
- ⚙️ Configurações avançadas de APIs

## 📄 Licença

Este projeto está licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Fabio Kafka**
- Email: fabiokafka@gmail.com
- GitHub: [@fabiokafka](https://github.com/fabiokafka)

## 🙏 Agradecimentos

- **Steve Jobs** - Pela visão de simplicidade e elegância
- **Van Gogh** - Pela paixão criativa
- **Mozart** - Pela harmonia perfeita
- **Steve Wozniak** - Pela engenharia elegante
- **Grandes Pensadores** - Pela curiosidade infinita

---

**"A simplicidade é a sofisticação suprema. Pense diferente."** - Como diria Jobs

*Jarbaz AI - Beyond Imagination* 🦜✨
