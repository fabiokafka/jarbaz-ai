// Serviço para integração com múltiplas APIs de IA
class AIService {
  constructor() {
    this.apis = this.loadApiConfigs();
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
    try {
      const prompt = localStorage.getItem('jarbaz_system_prompt');
      return prompt || 'Você é o Jobz, a inteligência artificial do sistema Jarbaz. Seja útil, criativo e direto nas suas respostas.';
    } catch (error) {
      return 'Você é o Jobz, a inteligência artificial do sistema Jarbaz. Seja útil, criativo e direto nas suas respostas.';
    }
  }

  async sendMessage(message, selectedModel = 'auto') {
    const systemPrompt = this.getSystemPrompt();
    
    // Tentar APIs na ordem de prioridade
    const apiOrder = selectedModel === 'auto' 
      ? ['openai', 'google', 'deepseek'] 
      : [selectedModel];

    for (const apiType of apiOrder) {
      try {
        const response = await this.callAPI(apiType, message, systemPrompt);
        if (response) {
          return {
            content: response,
            model: apiType,
            timestamp: new Date()
          };
        }
      } catch (error) {
        console.warn(`Erro na API ${apiType}:`, error);
        continue;
      }
    }

    // Fallback para resposta simulada se todas as APIs falharem
    return {
      content: this.getFallbackResponse(message),
      model: 'fallback',
      timestamp: new Date()
    };
  }

  async callAPI(apiType, message, systemPrompt) {
    const config = this.apis[apiType];
    if (!config || !config.api_key) {
      throw new Error(`API ${apiType} não configurada`);
    }

    switch (apiType) {
      case 'openai':
        return await this.callOpenAI(config, message, systemPrompt);
      case 'google':
        return await this.callGoogleAI(config, message, systemPrompt);
      case 'deepseek':
        return await this.callDeepSeek(config, message, systemPrompt);
      default:
        throw new Error(`API ${apiType} não suportada`);
    }
  }

  async callOpenAI(config, message, systemPrompt) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.api_key}`,
        ...(config.organization && { 'OpenAI-Organization': config.organization })
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content;
  }

  async callGoogleAI(config, message, systemPrompt) {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${config.api_key}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `${systemPrompt}\n\nUsuário: ${message}`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1000
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Google AI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates[0]?.content?.parts[0]?.text;
  }

  async callDeepSeek(config, message, systemPrompt) {
    // DeepSeek usa API compatível com OpenAI
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.api_key}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      throw new Error(`DeepSeek API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content;
  }

  getFallbackResponse(message) {
    const responses = [
      'Olá! Sou o Jobz, sua IA do sistema Jarbaz. Para que eu funcione completamente, configure uma API de IA nas Configurações.',
      'Entendi sua mensagem! No momento, preciso que você configure uma API (OpenAI, Google AI ou DeepSeek) para responder adequadamente.',
      'Sou o Jobz e estou aqui para ajudar! Configure uma API de IA nas Configurações para que eu possa processar suas solicitações.',
      'Ótima pergunta! Para funcionar plenamente, preciso de uma API configurada. Vá em Configurações e adicione sua chave de API.',
      'Como Jobz, posso ajudar muito mais quando tenho acesso às APIs de IA. Configure uma nas Configurações para começarmos!'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  }

  getAvailableModels() {
    const models = [];
    
    if (this.apis.openai?.api_key) {
      models.push({ id: 'openai', name: 'GPT-4', provider: 'OpenAI' });
    }
    
    if (this.apis.google?.api_key) {
      models.push({ id: 'google', name: 'Gemini', provider: 'Google' });
    }
    
    if (this.apis.deepseek?.api_key) {
      models.push({ id: 'deepseek', name: 'DeepSeek', provider: 'DeepSeek' });
    }

    return models;
  }

  isConfigured() {
    return this.getAvailableModels().length > 0;
  }
}

export default new AIService();
