import { useState, useEffect } from 'react';
import { 
  Settings, 
  Key, 
  CheckCircle, 
  XCircle, 
  Eye, 
  EyeOff, 
  Save, 
  TestTube,
  Zap,
  Brain,
  Image,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const Configuracoes = () => {
  const [apis, setApis] = useState([
    {
      id: 'openai',
      name: 'OpenAI (ChatGPT)',
      description: '🧠 Cérebro Principal - Coordenação e planejamento',
      icon: Brain,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      configured: false,
      testing: false,
      priority: 1,
      fields: [
        { key: 'api_key', label: 'API Key', type: 'password', required: true },
        { key: 'organization', label: 'Organization ID', type: 'text', required: false }
      ]
    },
    {
      id: 'deepseek',
      name: 'DeepSeek',
      description: '⚡ Executor Técnico - Código e tarefas sem limite',
      icon: Zap,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      configured: false,
      testing: false,
      priority: 2,
      fields: [
        { key: 'api_key', label: 'API Key', type: 'password', required: true }
      ]
    },
    {
      id: 'google',
      name: 'Google AI (Gemini)',
      description: '🎨 Criador de Imagens - Geração visual',
      icon: Image,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      configured: false,
      testing: false,
      priority: 3,
      fields: [
        { key: 'api_key', label: 'API Key', type: 'password', required: true }
      ]
    },
    {
      id: 'jasper',
      name: 'Jasper AI',
      description: '✍️ Escritor Profissional - Textos e marketing',
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      configured: false,
      testing: false,
      priority: 4,
      fields: [
        { key: 'api_key', label: 'API Key', type: 'password', required: true }
      ]
    },
    {
      id: 'manychat',
      name: 'ManyChat',
      description: '💬 Automação de Chatbots - Conversas inteligentes',
      icon: MessageSquare,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-50',
      configured: false,
      testing: false,
      priority: 5,
      fields: [
        { key: 'api_token', label: 'API Token', type: 'password', required: true },
        { key: 'page_id', label: 'Page ID', type: 'text', required: true }
      ]
    },
    {
      id: 'n8n',
      name: 'N8N',
      description: '🔄 Workflows Avançados - Automação completa',
      icon: Settings,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      configured: false,
      testing: false,
      priority: 6,
      fields: [
        { key: 'webhook_url', label: 'Webhook URL', type: 'text', required: true },
        { key: 'api_key', label: 'API Key', type: 'password', required: false }
      ]
    },
    {
      id: 'midjourney',
      name: 'Midjourney',
      description: '🎭 Arte Criativa - Imagens artísticas avançadas',
      icon: Image,
      color: 'text-pink-600',
      bgColor: 'bg-pink-50',
      configured: false,
      testing: false,
      priority: 7,
      fields: [
        { key: 'token', label: 'Bot Token', type: 'password', required: true },
        { key: 'channel_id', label: 'Channel ID', type: 'text', required: true },
        { key: 'server_id', label: 'Server ID', type: 'text', required: true }
      ]
    }
  ]);

  const [apiConfigs, setApiConfigs] = useState({});
  const [showPasswords, setShowPasswords] = useState({});
  const [systemPrompt, setSystemPrompt] = useState('');

  useEffect(() => {
    // Carregar configurações salvas do localStorage
    const savedConfigs = localStorage.getItem('jarbaz_api_configs');
    const savedPrompt = localStorage.getItem('jarbaz_system_prompt');
    
    if (savedConfigs) {
      const configs = JSON.parse(savedConfigs);
      setApiConfigs(configs);
      
      // Atualizar status de configuração das APIs
      setApis(prev => prev.map(api => ({
        ...api,
        configured: configs[api.id] && Object.values(configs[api.id]).some(value => value?.trim())
      })));
    }
    
    if (savedPrompt) {
      setSystemPrompt(savedPrompt);
    }
  }, []);

  const handleApiConfigChange = (apiId, field, value) => {
    setApiConfigs(prev => ({
      ...prev,
      [apiId]: {
        ...prev[apiId],
        [field]: value
      }
    }));
  };

  const saveApiConfig = (apiId) => {
    const config = apiConfigs[apiId];
    if (!config) return;

    // Salvar no localStorage
    const allConfigs = { ...apiConfigs };
    localStorage.setItem('jarbaz_api_configs', JSON.stringify(allConfigs));

    // Atualizar status da API
    setApis(prev => prev.map(api => 
      api.id === apiId 
        ? { ...api, configured: Object.values(config).some(value => value?.trim()) }
        : api
    ));

    alert('Configuração salva com sucesso!');
  };

  const testApiConnection = async (apiId) => {
    setApis(prev => prev.map(api => 
      api.id === apiId ? { ...api, testing: true } : api
    ));

    // Simular teste de conexão
    setTimeout(() => {
      setApis(prev => prev.map(api => 
        api.id === apiId ? { ...api, testing: false } : api
      ));
      
      alert(`Teste de conexão para ${apis.find(a => a.id === apiId)?.name} concluído!`);
    }, 2000);
  };

  const togglePasswordVisibility = (apiId, field) => {
    const key = `${apiId}_${field}`;
    setShowPasswords(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const saveSystemPrompt = () => {
    localStorage.setItem('jarbaz_system_prompt', systemPrompt);
    alert('Prompt do sistema salvo com sucesso!');
  };

  const getConfiguredCount = () => {
    return apis.filter(api => api.configured).length;
  };

  return (
    <div className="h-full bg-gray-50 overflow-y-auto">
      <div className="p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-600 rounded-xl flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Configurações</h1>
              <p className="text-gray-600">Gerencie suas APIs e configurações do sistema</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Badge variant="secondary" className="bg-blue-50 text-blue-700">
              {getConfiguredCount()} de {apis.length} APIs configuradas
            </Badge>
            <Badge variant={getConfiguredCount() > 0 ? "default" : "secondary"}>
              {getConfiguredCount() > 0 ? "Sistema Ativo" : "Configuração Necessária"}
            </Badge>
          </div>
        </div>

        <Tabs defaultValue="apis" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="apis">APIs & Integrações</TabsTrigger>
            <TabsTrigger value="system">Sistema</TabsTrigger>
          </TabsList>

          <TabsContent value="apis" className="space-y-6">
            <div className="grid gap-6">
              {apis.map((api) => {
                const Icon = api.icon;
                const config = apiConfigs[api.id] || {};
                
                return (
                  <Card key={api.id} className="shadow-sm hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className={`w-12 h-12 ${api.bgColor} rounded-xl flex items-center justify-center`}>
                            <Icon className={`w-6 h-6 ${api.color}`} />
                          </div>
                          <div>
                            <CardTitle className="text-xl">{api.name}</CardTitle>
                            <p className="text-gray-600">{api.description}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {api.configured ? (
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Configurado
                            </Badge>
                          ) : (
                            <Badge variant="secondary">
                              <XCircle className="w-3 h-3 mr-1" />
                              Não Configurado
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <div className="grid gap-4">
                        {api.fields.map((field) => {
                          const fieldKey = `${api.id}_${field.key}`;
                          const isPassword = field.type === 'password';
                          const showPassword = showPasswords[fieldKey];
                          
                          return (
                            <div key={field.key} className="space-y-2">
                              <Label htmlFor={fieldKey} className="text-sm font-medium">
                                {field.label}
                                {field.required && <span className="text-red-500 ml-1">*</span>}
                              </Label>
                              <div className="relative">
                                <Input
                                  id={fieldKey}
                                  type={isPassword && !showPassword ? 'password' : 'text'}
                                  value={config[field.key] || ''}
                                  onChange={(e) => handleApiConfigChange(api.id, field.key, e.target.value)}
                                  placeholder={`Insira ${field.label.toLowerCase()}`}
                                  className="pr-10"
                                />
                                {isPassword && (
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    size="sm"
                                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                                    onClick={() => togglePasswordVisibility(api.id, field.key)}
                                  >
                                    {showPassword ? (
                                      <EyeOff className="w-4 h-4" />
                                    ) : (
                                      <Eye className="w-4 h-4" />
                                    )}
                                  </Button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      
                      <div className="flex space-x-2 pt-4">
                        <Button 
                          onClick={() => saveApiConfig(api.id)}
                          className="flex-1"
                        >
                          <Save className="w-4 h-4 mr-2" />
                          Salvar Configuração
                        </Button>
                        <Button 
                          variant="outline"
                          onClick={() => testApiConnection(api.id)}
                          disabled={api.testing || !api.configured}
                        >
                          {api.testing ? (
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                          ) : (
                            <TestTube className="w-4 h-4 mr-2" />
                          )}
                          {api.testing ? 'Testando...' : 'Testar'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </TabsContent>

          <TabsContent value="system" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="w-5 h-5" />
                  <span>Prompt do Sistema</span>
                </CardTitle>
                <p className="text-gray-600">
                  Configure o comportamento padrão do Jarbaz AI
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="system-prompt">Prompt Personalizado</Label>
                  <Textarea
                    id="system-prompt"
                    value={systemPrompt}
                    onChange={(e) => setSystemPrompt(e.target.value)}
                    placeholder="Você é o Jarbaz, uma inteligência artificial avançada..."
                    className="min-h-[200px]"
                  />
                  <p className="text-sm text-gray-500">
                    Este prompt será usado como base para todas as interações com a IA
                  </p>
                </div>
                
                <Button onClick={saveSystemPrompt} className="w-full">
                  <Save className="w-4 h-4 mr-2" />
                  Salvar Prompt do Sistema
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Informações do Sistema</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-500">Versão:</span>
                    <span className="ml-2 font-medium">1.0.0</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Última atualização:</span>
                    <span className="ml-2 font-medium">Hoje</span>
                  </div>
                  <div>
                    <span className="text-gray-500">APIs ativas:</span>
                    <span className="ml-2 font-medium">{getConfiguredCount()}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Status:</span>
                    <span className="ml-2 font-medium text-green-600">Operacional</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Configuracoes;
