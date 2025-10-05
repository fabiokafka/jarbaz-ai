# 🔧 Documentação Técnica - Jarbaz AI

## 🏗️ Arquitetura do Sistema

### Visão Geral da Arquitetura

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Jobz Brain    │    │   External APIs │
│   (React SPA)   │◄──►│   (Multi-AI)    │◄──►│   (OpenAI, etc) │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   User Auth     │    │   Plan Manager  │    │   API Gateway   │
│   (Google OAuth)│    │   (Approval)    │    │   (Rate Limit)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Componentes Principais

#### 1. Frontend (React SPA)
- **Framework**: React 19 com Vite
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: React Context + useState
- **Routing**: React Router (SPA)
- **Authentication**: Google OAuth 2.0

#### 2. Jobz Brain (Multi-AI Engine)
- **Coordinator**: ChatGPT (OpenAI)
- **Executor**: DeepSeek
- **Image Generator**: Gemini (Google AI)
- **Text Writer**: Jasper AI
- **Automation**: ManyChat, N8N, Midjourney

#### 3. External Integrations
- **APIs**: 7 diferentes integrações
- **Webhooks**: N8N workflows
- **Real-time**: WebSocket connections (futuro)

## 🧠 Jobz Brain Engine

### Fluxo de Processamento

```javascript
// Fluxo principal do Jobz
async processMessage(userMessage) {
  // 1. Análise inicial com ChatGPT
  const plan = await this.createPlanWithChatGPT(userMessage);
  
  // 2. Verificação de aprovação necessária
  if (plan.requiresApproval) {
    return this.requestApproval(plan);
  }
  
  // 3. Execução automática
  return this.executeDirectly(plan);
}
```

### Sistema de Roteamento Inteligente

```javascript
analyzeExecutionType(planContent) {
  const keywords = {
    technical: ['código', 'programar', 'desenvolver'],
    image: ['imagem', 'visual', 'design'],
    programming: ['arquivo', 'deploy', 'executar'],
    writing: ['texto', 'artigo', 'conteúdo']
  };
  
  // Análise de keywords para determinar executor
  return this.calculateBestExecutor(keywords, planContent);
}
```

### Personalidade dos Gênios

```javascript
getGeniusPersonality() {
  return `
    🎨 STEVE JOBS - Visão revolucionária, simplicidade elegante
    🎨 VAN GOGH - Paixão criativa intensa, visão artística única  
    🎵 MOZART - Harmonia perfeita, genialidade natural
    ⚡ STEVE WOZNIAK - Engenharia elegante, inovação técnica
    🧠 GRANDES PENSADORES - Curiosidade e questionamento profundo
  `;
}
```

## 🔗 Integrações de APIs

### 1. OpenAI (ChatGPT) - Cérebro Principal

```javascript
async createPlanWithChatGPT(userMessage) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.api_key}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 2000,
      temperature: 0.8
    })
  });
  
  return this.processResponse(response);
}
```

### 2. DeepSeek - Executor Técnico

```javascript
async executeWithDeepSeek(plan) {
  const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.api_key}`
    },
    body: JSON.stringify({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 4000,
      temperature: 0.3
    })
  });
  
  return this.formatTechnicalResponse(response);
}
```

### 3. Google AI (Gemini) - Criador de Imagens

```javascript
async executeWithGemini(plan) {
  // Implementação futura para geração de imagens
  const response = await fetch('https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${config.api_key}`
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });
  
  return this.processImageGeneration(response);
}
```

## 🎨 Frontend Architecture

### Estrutura de Componentes

```
src/
├── components/
│   ├── ui/                 # shadcn/ui components
│   │   ├── button.jsx
│   │   ├── input.jsx
│   │   ├── card.jsx
│   │   └── ...
│   ├── Dashboard.jsx       # Main dashboard
│   ├── Sidebar.jsx        # Navigation sidebar
│   ├── Jobz.jsx           # Chat interface
│   ├── Configuracoes.jsx  # Settings panel
│   └── ...
├── contexts/
│   └── AuthContext.jsx    # Authentication state
├── services/
│   └── jobzGenius.js      # AI brain logic
└── ...
```

### Estado Global (AuthContext)

```javascript
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  const login = async (googleUser) => {
    // Verificar email autorizado
    if (authorizedEmails.includes(googleUser.email)) {
      setUser(googleUser);
      setIsAuthenticated(true);
      localStorage.setItem('jarbaz_user', JSON.stringify(googleUser));
    }
  };
  
  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### Gerenciamento de Estado do Chat

```javascript
const Jobz = () => {
  const [messages, setMessages] = useState([]);
  const [pendingApproval, setPendingApproval] = useState(null);
  const [isTyping, setIsTyping] = useState(false);
  
  const handleSendMessage = async () => {
    const response = await jobzGenius.processMessage(message);
    
    if (response.requiresApproval) {
      setPendingApproval({
        planId: response.planId,
        messageId: response.id
      });
    }
    
    setMessages(prev => [...prev, response]);
  };
  
  return (
    // JSX do componente
  );
};
```

## 🔐 Sistema de Autenticação

### Google OAuth 2.0

```javascript
const GoogleLogin = () => {
  const { login } = useAuth();
  
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const decoded = jwt_decode(credentialResponse.credential);
      
      if (authorizedEmails.includes(decoded.email)) {
        await login(decoded);
      } else {
        throw new Error('Email não autorizado');
      }
    } catch (error) {
      console.error('Erro no login:', error);
    }
  };
  
  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <GoogleLoginButton onSuccess={handleGoogleLogin} />
    </GoogleOAuthProvider>
  );
};
```

### Lista de Emails Autorizados

```javascript
const authorizedEmails = [
  'fabiokafka@gmail.com',
  'admin@jarbaz.com.br',
  'contato@jarbaz.com.br'
];
```

## 💾 Persistência de Dados

### LocalStorage Structure

```javascript
// Configurações de APIs
localStorage.setItem('jarbaz_api_configs', JSON.stringify({
  openai: {
    api_key: 'sk-...',
    organization: 'org-...'
  },
  deepseek: {
    api_key: 'sk-...'
  }
  // ... outras APIs
}));

// Dados do usuário
localStorage.setItem('jarbaz_user', JSON.stringify({
  email: 'user@example.com',
  name: 'User Name',
  picture: 'https://...'
}));

// Histórico de conversas (futuro)
localStorage.setItem('jarbaz_conversations', JSON.stringify([
  {
    id: 'conv_123',
    messages: [...],
    timestamp: '2025-01-04T...'
  }
]));
```

## 🎯 Sistema de Configurações

### Estrutura de APIs

```javascript
const apiStructure = {
  id: 'unique_id',
  name: 'Display Name',
  description: 'Functionality description',
  icon: IconComponent,
  color: 'text-color-600',
  bgColor: 'bg-color-50',
  configured: false,
  testing: false,
  priority: 1, // Ordem de execução
  fields: [
    {
      key: 'api_key',
      label: 'API Key',
      type: 'password',
      required: true
    }
  ]
};
```

### Validação de APIs

```javascript
const validateApiConfig = (apiId, config) => {
  const api = apis.find(a => a.id === apiId);
  
  for (const field of api.fields) {
    if (field.required && !config[field.key]) {
      throw new Error(`Campo ${field.label} é obrigatório`);
    }
  }
  
  return true;
};
```

## 🚀 Build e Deploy

### Configuração do Vite

```javascript
// vite.config.js
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          ui: ['@radix-ui/react-dialog', '@radix-ui/react-dropdown-menu']
        }
      }
    }
  }
});
```

### Otimizações de Performance

```javascript
// Lazy loading de componentes
const Configuracoes = lazy(() => import('./components/Configuracoes'));

// Memoização de componentes pesados
const MemoizedJobz = memo(Jobz);

// Debounce em inputs
const debouncedSearch = useMemo(
  () => debounce((value) => setSearchTerm(value), 300),
  []
);
```

## 📊 Monitoramento e Analytics

### Error Tracking

```javascript
class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  
  static getDerivedStateFromError(error) {
    return { hasError: true };
  }
  
  componentDidCatch(error, errorInfo) {
    console.error('Jarbaz Error:', error, errorInfo);
    // Enviar para serviço de monitoramento
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback />;
    }
    
    return this.props.children;
  }
}
```

### Performance Metrics

```javascript
// Métricas de performance
const trackPerformance = () => {
  const navigation = performance.getEntriesByType('navigation')[0];
  
  const metrics = {
    loadTime: navigation.loadEventEnd - navigation.loadEventStart,
    domContentLoaded: navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart,
    firstPaint: performance.getEntriesByName('first-paint')[0]?.startTime
  };
  
  console.log('Performance Metrics:', metrics);
};
```

## 🔧 Debugging e Troubleshooting

### Console Debugging

```javascript
// Debug mode
const DEBUG = import.meta.env.DEV;

const debugLog = (message, data) => {
  if (DEBUG) {
    console.log(`[Jarbaz Debug] ${message}`, data);
  }
};

// API call debugging
const apiCall = async (url, options) => {
  debugLog('API Call', { url, options });
  
  try {
    const response = await fetch(url, options);
    debugLog('API Response', { status: response.status });
    return response;
  } catch (error) {
    debugLog('API Error', error);
    throw error;
  }
};
```

### Error Handling

```javascript
const handleApiError = (error, apiName) => {
  const errorMessages = {
    401: 'API key inválida ou expirada',
    403: 'Acesso negado à API',
    429: 'Limite de rate excedido',
    500: 'Erro interno da API'
  };
  
  const message = errorMessages[error.status] || 'Erro desconhecido';
  
  return {
    success: false,
    error: `${apiName}: ${message}`,
    details: error
  };
};
```

## 🔮 Roadmap Técnico

### Próximas Implementações

1. **WebSocket Integration**
   - Real-time communication
   - Live collaboration
   - Instant notifications

2. **Database Integration**
   - Conversation history
   - User preferences
   - Analytics data

3. **Advanced AI Features**
   - Voice input/output
   - Image analysis
   - Document processing

4. **Mobile App**
   - React Native
   - Offline capabilities
   - Push notifications

5. **Enterprise Features**
   - Multi-tenant architecture
   - Advanced analytics
   - Custom integrations

### Melhorias de Performance

1. **Code Splitting**
   - Route-based splitting
   - Component lazy loading
   - Dynamic imports

2. **Caching Strategy**
   - Service Worker
   - API response caching
   - Asset caching

3. **Bundle Optimization**
   - Tree shaking
   - Dead code elimination
   - Compression

---

**Documentação mantida por**: Fabio Kafka (fabiokafka@gmail.com)
**Última atualização**: Janeiro 2025
