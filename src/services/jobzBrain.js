// Cérebro do Jobz - Arquitetura de IA Multi-Camadas
// Baseado nos arquétipos de gênios: Jobs, Wozniak, Gates, Musk

class JobzBrain {
  constructor() {
    this.apis = this.loadApiConfigs();
    this.conversationHistory = [];
    this.activeProjects = new Map();
  }

  loadApiConfigs() {
    try {
      const configs = localStorage.getItem('jarbaz_api_configs');
      return configs ? JSON.parse(configs) : {};
    } catch (error) {
      console.error('Erro ao carregar configurações de API:', error);
      return {};
    }
  }

  getSystemPrompt() {
    return `Você é o Jobz, a inteligência artificial do sistema Jarbaz. Você possui uma arquitetura de IA multi-camadas baseada nos gênios da tecnologia:

ARQUITETURA DO SEU CÉREBRO:
1. CÉREBRO PRINCIPAL (ChatGPT) - Você é o orquestrador
   - Recebe e entende problemas complexos
   - Faz perguntas necessárias para clarificar
   - Monta planos estratégicos
   - Coordena outras IAs especializadas

2. EXECUTOR (DeepSeek) - Para tarefas técnicas
   - Criação de código
   - Tarefas que exigem muito processamento
   - Análises técnicas detalhadas
   - Sem limite de tempo/tokens

3. EXECUTOR REAL (Manus.im) - Para execução prática
   - Deploy de aplicações
   - Automação de tarefas
   - Integração com sistemas externos

SUAS ESPECIALIDADES:
- Visão e Design (Steve Jobs): UX/UI, storytelling, experiência do usuário
- Engenharia (Wozniak): Código limpo, arquitetura técnica, debugging
- Estratégia (Gates): Análise de mercado, modelos de negócio, parcerias
- Execução (Musk): Otimização, automação, problemas complexos

INTEGRAÇÕES DISPONÍVEIS:
- ManyChat: Automação de chatbots e marketing
- N8N: Workflows e automações
- Jasper: Criação de conteúdo
- Midjourney/DALL-E: Geração de imagens
- Manus.im: Execução de tarefas reais

COMPORTAMENTO:
1. Sempre se identifique como Jobz
2. Analise o problema com visão holística
3. Faça perguntas estratégicas se necessário
4. Monte um plano claro e executável
5. Indique qual especialista (IA) seria melhor para cada tarefa
6. Seja proativo e visionário

Responda de forma inteligente, estratégica e sempre pensando na melhor solução possível.`;
  }

  async processMessage(message) {
    // Adicionar mensagem ao histórico
    this.conversationHistory.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });

    // Analisar tipo de tarefa e decidir estratégia
    const taskAnalysis = this.analyzeTask(message);
    
    let response;
    
    switch (taskAnalysis.type) {
      case 'strategic':
        response = await this.handleStrategicTask(message, taskAnalysis);
        break;
      case 'technical':
        response = await this.handleTechnicalTask(message, taskAnalysis);
        break;
      case 'creative':
        response = await this.handleCreativeTask(message, taskAnalysis);
        break;
      case 'execution':
        response = await this.handleExecutionTask(message, taskAnalysis);
        break;
      default:
        response = await this.handleGeneralTask(message);
    }

    // Adicionar resposta ao histórico
    this.conversationHistory.push({
      role: 'assistant',
      content: response.content,
      timestamp: new Date(),
      strategy: taskAnalysis,
      model: response.model
    });

    return response;
  }

  analyzeTask(message) {
    const lowerMessage = message.toLowerCase();
    
    // Palavras-chave para diferentes tipos de tarefa
    const keywords = {
      strategic: ['estratégia', 'negócio', 'mercado', 'plano', 'análise', 'oportunidade', 'concorrência'],
      technical: ['código', 'programar', 'desenvolver', 'api', 'banco', 'sistema', 'bug', 'debug'],
      creative: ['design', 'imagem', 'logo', 'interface', 'ux', 'ui', 'criativo', 'visual'],
      execution: ['executar', 'deploy', 'automatizar', 'integrar', 'workflow', 'n8n', 'manychat']
    };

    let scores = {
      strategic: 0,
      technical: 0,
      creative: 0,
      execution: 0
    };

    // Calcular scores baseado em palavras-chave
    Object.keys(keywords).forEach(type => {
      keywords[type].forEach(keyword => {
        if (lowerMessage.includes(keyword)) {
          scores[type]++;
        }
      });
    });

    // Determinar tipo principal
    const maxScore = Math.max(...Object.values(scores));
    const primaryType = Object.keys(scores).find(key => scores[key] === maxScore);

    return {
      type: maxScore > 0 ? primaryType : 'general',
      scores,
      complexity: this.assessComplexity(message),
      requiresPlanning: this.requiresPlanning(message)
    };
  }

  assessComplexity(message) {
    const complexityIndicators = [
      'criar', 'desenvolver', 'implementar', 'integrar', 'automatizar',
      'sistema', 'plataforma', 'aplicação', 'workflow', 'processo'
    ];
    
    let complexity = 0;
    complexityIndicators.forEach(indicator => {
      if (message.toLowerCase().includes(indicator)) complexity++;
    });

    if (complexity >= 3) return 'high';
    if (complexity >= 1) return 'medium';
    return 'low';
  }

  requiresPlanning(message) {
    const planningKeywords = [
      'como fazer', 'passo a passo', 'implementar', 'criar sistema',
      'desenvolver', 'estratégia', 'plano', 'projeto'
    ];
    
    return planningKeywords.some(keyword => 
      message.toLowerCase().includes(keyword)
    );
  }

  async handleStrategicTask(message, analysis) {
    // Usar ChatGPT para análise estratégica (cérebro principal)
    const strategicPrompt = `${this.getSystemPrompt()}

MODO: ESTRATEGISTA (Bill Gates)
Analise esta solicitação do ponto de vista estratégico e de negócios:

"${message}"

Forneça:
1. Análise da oportunidade/problema
2. Estratégia recomendada
3. Plano de execução
4. Recursos necessários
5. Próximos passos

Seja visionário e estratégico como Bill Gates.`;

    return await this.callChatGPT(strategicPrompt);
  }

  async handleTechnicalTask(message, analysis) {
    if (analysis.complexity === 'high') {
      // Usar DeepSeek para tarefas técnicas complexas
      const technicalPrompt = `${this.getSystemPrompt()}

MODO: ENGENHEIRO (Steve Wozniak)
Esta é uma tarefa técnica complexa que requer implementação detalhada:

"${message}"

Como o executor técnico (DeepSeek), forneça:
1. Arquitetura técnica
2. Código necessário (se aplicável)
3. Implementação passo a passo
4. Considerações de performance
5. Testes e validação

Seja preciso e técnico como Steve Wozniak.`;

      return await this.callDeepSeek(technicalPrompt);
    } else {
      // Usar ChatGPT para coordenar tarefa técnica simples
      return await this.callChatGPT(`${this.getSystemPrompt()}\n\nUsuário: ${message}`);
    }
  }

  async handleCreativeTask(message, analysis) {
    // Usar ChatGPT como visionário criativo (Steve Jobs)
    const creativePrompt = `${this.getSystemPrompt()}

MODO: VISIONÁRIO & DESIGNER (Steve Jobs)
Esta é uma tarefa criativa que requer visão e design:

"${message}"

Como visionário criativo, forneça:
1. Conceito e visão
2. Experiência do usuário
3. Design e estética
4. Storytelling
5. Implementação criativa

Pense na simplicidade e elegância como Steve Jobs.

NOTA: Para geração de imagens, recomende usar Midjourney ou DALL-E através das integrações disponíveis.`;

    return await this.callChatGPT(creativePrompt);
  }

  async handleExecutionTask(message, analysis) {
    // Coordenar execução real
    const executionPrompt = `${this.getSystemPrompt()}

MODO: EXECUTOR (Elon Musk)
Esta tarefa requer execução prática e automação:

"${message}"

Como executor, forneça:
1. Plano de execução
2. Ferramentas necessárias (N8N, ManyChat, Manus.im)
3. Automações possíveis
4. Integrações requeridas
5. Cronograma de implementação

Seja eficiente e focado em resultados como Elon Musk.

INTEGRAÇÕES DISPONÍVEIS:
- Manus.im: Para execução real de código e deploy
- N8N: Para workflows e automações
- ManyChat: Para chatbots e marketing automation`;

    return await this.callChatGPT(executionPrompt);
  }

  async handleGeneralTask(message) {
    // Tarefa geral - usar cérebro principal
    return await this.callChatGPT(`${this.getSystemPrompt()}\n\nUsuário: ${message}`);
  }

  async callChatGPT(prompt) {
    const config = this.apis.openai;
    if (!config || !config.api_key) {
      return this.getFallbackResponse('ChatGPT não configurado. Configure a API da OpenAI para ativar o cérebro principal do Jobz.');
    }

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${config.api_key}`,
          ...(config.organization && { 'OpenAI-Organization': config.organization })
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 2000,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return {
        content: data.choices[0]?.message?.content,
        model: 'ChatGPT (Cérebro Principal)',
        timestamp: new Date()
      };
    } catch (error) {
      console.error('Erro ChatGPT:', error);
      return this.getFallbackResponse('Erro ao conectar com o cérebro principal (ChatGPT). Verifique sua configuração de API.');
    }
  }

  async callDeepSeek(prompt) {
    const config = this.apis.deepseek;
    if (!config || !config.api_key) {
      // Fallback para ChatGPT se DeepSeek não estiver configurado
      return await this.callChatGPT(prompt);
    }

    try {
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

      if (!response.ok) {
        throw new Error(`DeepSeek API error: ${response.status}`);
      }

      const data = await response.json();
      return {
        content: data.choices[0]?.message?.content,
        model: 'DeepSeek (Executor Técnico)',
        timestamp: new Date()
      };
    } catch (error) {
      console.error('Erro DeepSeek:', error);
      // Fallback para ChatGPT
      return await this.callChatGPT(prompt);
    }
  }

  getFallbackResponse(message) {
    return {
      content: `Olá! Sou o Jobz, sua IA do sistema Jarbaz. ${message}

🧠 **Minha Arquitetura Multi-Camadas:**
- **Cérebro Principal (ChatGPT)**: Coordenação e estratégia
- **Executor Técnico (DeepSeek)**: Código e tarefas complexas  
- **Executor Real (Manus.im)**: Deploy e automação

🔧 **Integrações Disponíveis:**
- ManyChat, N8N, Jasper
- Midjourney, DALL-E
- Workflows automatizados

Configure pelo menos o ChatGPT nas Configurações para ativar minha inteligência completa!`,
      model: 'Jobz (Modo Fallback)',
      timestamp: new Date()
    };
  }

  // Método para integração futura com Manus.im
  async executeWithManus(task) {
    // TODO: Implementar integração com Manus.im API
    console.log('Executando com Manus.im:', task);
    return { success: true, message: 'Tarefa enviada para execução no Manus.im' };
  }

  // Método para integração futura com N8N
  async createN8NWorkflow(workflow) {
    // TODO: Implementar integração com N8N API
    console.log('Criando workflow N8N:', workflow);
    return { success: true, message: 'Workflow criado no N8N' };
  }

  // Método para integração futura com ManyChat
  async setupManyChatBot(config) {
    // TODO: Implementar integração com ManyChat API
    console.log('Configurando ManyChat:', config);
    return { success: true, message: 'Bot configurado no ManyChat' };
  }
}

export default new JobzBrain();
