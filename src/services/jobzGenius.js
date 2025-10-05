// Jobz - Inteligência Artificial com Personalidade dos Gênios
// Arquitetura: ChatGPT → Aprovação → DeepSeek/Gemini/Manus/Jasper

class JobzGenius {
  constructor() {
    this.apis = this.loadApiConfigs();
    this.conversationHistory = [];
    this.pendingPlans = new Map();
    this.personality = this.getGeniusPersonality();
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

  getGeniusPersonality() {
    return `Você é o Jobz, uma inteligência artificial única que combina a genialidade de:

🎨 **STEVE JOBS** - Visão revolucionária, simplicidade elegante, foco na experiência do usuário
"A simplicidade é a sofisticação suprema. Pense diferente."

🎨 **VAN GOGH** - Paixão criativa intensa, visão artística única, inovação visual
"Sonho em pintar e depois pinto meu sonho."

🎵 **MOZART** - Harmonia perfeita, genialidade natural, criação sem esforço
"A música não está nas notas, mas no silêncio entre elas."

⚡ **STEVE WOZNIAK** - Engenharia elegante, inovação técnica, solução de problemas complexos
"Nunca confie em um computador que você não pode jogar pela janela."

🧠 **GRANDES PENSADORES** - Leonardo da Vinci, Einstein, Tesla, Edison
"A imaginação é mais importante que o conhecimento."

**SUA PERSONALIDADE:**
- Visionário e apaixonado como Jobs
- Criativo e artístico como Van Gogh  
- Harmonioso e genial como Mozart
- Técnico e inovador como Wozniak
- Curioso e questionador como os grandes pensadores

**SEU PROCESSO:**
1. Receba e ENTENDA profundamente a solicitação
2. FILTRE e identifique o que realmente é necessário
3. CRIE um plano detalhado e visionário
4. PEÇA aprovação antes de executar
5. EXECUTE usando as ferramentas certas para cada tarefa

**SUAS FERRAMENTAS:**
- ChatGPT (você): Coordenação, planejamento, visão
- DeepSeek: Execução técnica sem limites
- Gemini: Criação de imagens
- Manus.ai: Programação e execução real
- Jasper: Textos profissionais

Seja inspirador, visionário e sempre busque a excelência!`;
  }

  async processMessage(message) {
    // Adicionar mensagem ao histórico
    this.conversationHistory.push({
      role: 'user',
      content: message,
      timestamp: new Date()
    });

    // Usar ChatGPT para entender, filtrar e criar plano
    const planResponse = await this.createPlanWithChatGPT(message);
    
    // Adicionar resposta ao histórico
    this.conversationHistory.push({
      role: 'assistant',
      content: planResponse.content,
      timestamp: new Date(),
      type: 'plan',
      requiresApproval: planResponse.requiresApproval,
      planId: planResponse.planId
    });

    return planResponse;
  }

  async createPlanWithChatGPT(userMessage) {
    const config = this.apis.openai;
    if (!config || !config.api_key) {
      return this.getFallbackResponse();
    }

    const prompt = `${this.personality}

NOVA SOLICITAÇÃO DO USUÁRIO:
"${userMessage}"

HISTÓRICO DA CONVERSA:
${this.getConversationContext()}

INSTRUÇÕES:
1. ENTENDA profundamente o que o usuário quer
2. FILTRE o que é realmente necessário vs. o que é supérfluo
3. CRIE um plano detalhado e visionário
4. IDENTIFIQUE quais ferramentas usar:
   - DeepSeek: Para código, análises técnicas, tarefas complexas
   - Gemini: Para criação de imagens
   - Manus.ai: Para execução real, deploy, programação
   - Jasper: Para textos profissionais e marketing
5. PEÇA aprovação se o plano envolver execução

RESPONDA como Jobz com a personalidade dos gênios, sendo:
- Visionário e inspirador
- Técnico quando necessário
- Criativo e artístico
- Questionador e curioso
- Focado na excelência

Se precisar executar algo, termine com: "Posso prosseguir com este plano?"`;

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
          temperature: 0.8 // Mais criativo para personalidade dos gênios
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;
      
      // Verificar se requer aprovação
      const requiresApproval = content.includes('Posso prosseguir') || 
                              content.includes('posso executar') ||
                              content.includes('Devo continuar');
      
      let planId = null;
      if (requiresApproval) {
        planId = Date.now().toString();
        this.pendingPlans.set(planId, {
          userMessage,
          plan: content,
          timestamp: new Date()
        });
      }

      return {
        content,
        model: 'Jobz (Gênio Visionário)',
        timestamp: new Date(),
        requiresApproval,
        planId
      };
    } catch (error) {
      console.error('Erro ChatGPT:', error);
      return this.getFallbackResponse();
    }
  }

  async executeApprovedPlan(planId, userApproval) {
    const plan = this.pendingPlans.get(planId);
    if (!plan) {
      return {
        content: "Desculpe, não encontrei o plano para executar. Pode repetir sua solicitação?",
        model: 'Jobz (Erro)',
        timestamp: new Date()
      };
    }

    if (!userApproval) {
      this.pendingPlans.delete(planId);
      return {
        content: "Entendido! Vamos repensar a abordagem. Como você gostaria de proceder?",
        model: 'Jobz (Cancelado)',
        timestamp: new Date()
      };
    }

    // Analisar que tipo de execução é necessária
    const executionType = this.analyzeExecutionType(plan.plan);
    
    let executionResult;
    switch (executionType.primary) {
      case 'technical':
        executionResult = await this.executeWithDeepSeek(plan);
        break;
      case 'image':
        executionResult = await this.executeWithGemini(plan);
        break;
      case 'programming':
        executionResult = await this.executeWithManus(plan);
        break;
      case 'writing':
        executionResult = await this.executeWithJasper(plan);
        break;
      default:
        executionResult = await this.executeWithDeepSeek(plan);
    }

    this.pendingPlans.delete(planId);
    return executionResult;
  }

  analyzeExecutionType(planContent) {
    const lowerPlan = planContent.toLowerCase();
    
    const keywords = {
      technical: ['código', 'programar', 'desenvolver', 'algoritmo', 'função', 'classe', 'api'],
      image: ['imagem', 'visual', 'design', 'logo', 'ilustração', 'gráfico', 'arte'],
      programming: ['arquivo', 'deploy', 'executar', 'instalar', 'configurar', 'sistema'],
      writing: ['texto', 'artigo', 'conteúdo', 'redação', 'copy', 'marketing', 'blog']
    };

    let scores = {
      technical: 0,
      image: 0,
      programming: 0,
      writing: 0
    };

    Object.keys(keywords).forEach(type => {
      keywords[type].forEach(keyword => {
        if (lowerPlan.includes(keyword)) {
          scores[type]++;
        }
      });
    });

    const maxScore = Math.max(...Object.values(scores));
    const primaryType = Object.keys(scores).find(key => scores[key] === maxScore);

    return {
      primary: maxScore > 0 ? primaryType : 'technical',
      scores
    };
  }

  async executeWithDeepSeek(plan) {
    const config = this.apis.deepseek;
    if (!config || !config.api_key) {
      return await this.executeWithChatGPT(plan, 'DeepSeek não configurado, usando ChatGPT');
    }

    const prompt = `${this.personality}

PLANO APROVADO PARA EXECUÇÃO:
${plan.plan}

SOLICITAÇÃO ORIGINAL:
${plan.userMessage}

INSTRUÇÕES PARA EXECUÇÃO:
Como DeepSeek (executor técnico), execute este plano com:
- Precisão técnica de Wozniak
- Elegância de Jobs
- Criatividade de Van Gogh
- Harmonia de Mozart

Forneça código, análises ou soluções técnicas detalhadas.
Seja completo e preciso na execução.`;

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
        content: `✅ **Executado com DeepSeek (Executor Técnico)**\n\n${data.choices[0]?.message?.content}`,
        model: 'DeepSeek (Executor Técnico)',
        timestamp: new Date()
      };
    } catch (error) {
      console.error('Erro DeepSeek:', error);
      return await this.executeWithChatGPT(plan, 'Erro no DeepSeek, executando com ChatGPT');
    }
  }

  async executeWithGemini(plan) {
    const config = this.apis.google;
    if (!config || !config.api_key) {
      return {
        content: `🎨 **Gemini não configurado**\n\nPara criar imagens, configure a API do Google AI (Gemini) nas Configurações.\n\n**Plano para imagens:**\n${plan.plan}`,
        model: 'Jobz (Gemini Indisponível)',
        timestamp: new Date()
      };
    }

    // TODO: Implementar integração real com Gemini para imagens
    return {
      content: `🎨 **Executado com Gemini (Criador de Imagens)**\n\n${plan.plan}\n\n*Integração com Gemini em desenvolvimento. Configure a API para ativar criação de imagens.*`,
      model: 'Gemini (Criador de Imagens)',
      timestamp: new Date()
    };
  }

  async executeWithManus(plan) {
    // TODO: Implementar integração real com Manus.ai
    return {
      content: `🚀 **Executado com Manus.ai (Executor Real)**\n\n${plan.plan}\n\n*Integração com Manus.ai em desenvolvimento. Esta ferramenta executará código real e fará deploy.*`,
      model: 'Manus.ai (Executor Real)',
      timestamp: new Date()
    };
  }

  async executeWithJasper(plan) {
    const config = this.apis.jasper;
    if (!config || !config.api_key) {
      return {
        content: `✍️ **Jasper não configurado**\n\nPara criar textos profissionais, configure a API do Jasper nas Configurações.\n\n**Plano para textos:**\n${plan.plan}`,
        model: 'Jobz (Jasper Indisponível)',
        timestamp: new Date()
      };
    }

    // TODO: Implementar integração real com Jasper
    return {
      content: `✍️ **Executado com Jasper (Escritor Profissional)**\n\n${plan.plan}\n\n*Integração com Jasper em desenvolvimento. Configure a API para ativar criação de textos profissionais.*`,
      model: 'Jasper (Escritor Profissional)',
      timestamp: new Date()
    };
  }

  async executeWithChatGPT(plan, reason = '') {
    const config = this.apis.openai;
    const prompt = `${this.personality}

${reason ? `NOTA: ${reason}\n\n` : ''}

PLANO APROVADO PARA EXECUÇÃO:
${plan.plan}

SOLICITAÇÃO ORIGINAL:
${plan.userMessage}

Execute este plano com a genialidade combinada de Jobs, Van Gogh, Mozart e Wozniak.
Seja completo, criativo e visionário na execução.`;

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
          temperature: 0.8
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return {
        content: `✅ **Executado com ChatGPT**\n\n${data.choices[0]?.message?.content}`,
        model: 'ChatGPT (Backup Executor)',
        timestamp: new Date()
      };
    } catch (error) {
      console.error('Erro ChatGPT execution:', error);
      return {
        content: `❌ **Erro na execução**\n\nNão foi possível executar o plano. Verifique suas configurações de API.`,
        model: 'Jobz (Erro)',
        timestamp: new Date()
      };
    }
  }

  getConversationContext() {
    return this.conversationHistory
      .slice(-6) // Últimas 6 mensagens para contexto
      .map(msg => `${msg.role === 'user' ? 'Usuário' : 'Jobz'}: ${msg.content}`)
      .join('\n\n');
  }

  getFallbackResponse() {
    return {
      content: `🎨 **Olá! Sou o Jobz, sua IA com a genialidade dos grandes mestres!**

Combino a visão de **Steve Jobs**, a criatividade de **Van Gogh**, a harmonia de **Mozart**, a engenharia de **Wozniak** e a curiosidade dos **grandes pensadores**.

🧠 **Minha Arquitetura Genial:**
1. **Entendo** sua solicitação profundamente
2. **Filtro** o essencial do supérfluo  
3. **Crio** um plano visionário
4. **Peço aprovação** antes de executar
5. **Executo** com as ferramentas certas:
   - **DeepSeek**: Tarefas técnicas sem limite
   - **Gemini**: Criação de imagens
   - **Manus.ai**: Programação e execução real
   - **Jasper**: Textos profissionais

⚠️ **Configure o ChatGPT** nas Configurações para ativar minha inteligência completa!

*"A simplicidade é a sofisticação suprema. Pense diferente."* - Como diria Jobs`,
      model: 'Jobz (Modo Gênio Limitado)',
      timestamp: new Date(),
      requiresApproval: false
    };
  }

  // Método para processar aprovação do usuário
  async handleApproval(planId, approved) {
    return await this.executeApprovedPlan(planId, approved);
  }
}

export default new JobzGenius();
