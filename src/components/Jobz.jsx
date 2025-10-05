import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile, MoreVertical, Bot, User, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '../contexts/AuthContext';
import jobzGenius from '../services/jobzGenius';

const Jobz = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Olá! Eu sou o Jobz, sua inteligência artificial com a genialidade de Steve Jobs, Van Gogh, Mozart e Wozniak. Como posso ajudá-lo hoje?',
      timestamp: new Date(),
      status: 'delivered'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [pendingApproval, setPendingApproval] = useState(null);
  const messagesEndRef = useRef(null);
  const { user } = useAuth();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date(),
      status: 'sent'
    };

    setMessages(prev => [...prev, userMessage]);
    const currentMessage = inputMessage;
    setInputMessage('');
    setIsTyping(true);

    try {
      // Usar o cérebro genial do Jobz
      const response = await jobzGenius.processMessage(currentMessage);
      
      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: response.content,
        timestamp: response.timestamp,
        status: 'delivered',
        model: response.model,
        requiresApproval: response.requiresApproval,
        planId: response.planId
      };
      
      setMessages(prev => [...prev, botResponse]);
      
      // Se requer aprovação, definir estado pendente
      if (response.requiresApproval) {
        setPendingApproval({
          planId: response.planId,
          messageId: botResponse.id
        });
      }
    } catch (error) {
      console.error('Erro ao processar mensagem:', error);
      
      const errorResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Desculpe, ocorreu um erro ao processar sua mensagem. Meu cérebro genial pode estar temporariamente indisponível.',
        timestamp: new Date(),
        status: 'error',
        model: 'Jobz (Erro)'
      };
      
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleApproval = async (approved) => {
    if (!pendingApproval) return;

    setIsTyping(true);
    
    try {
      const response = await jobzGenius.handleApproval(pendingApproval.planId, approved);
      
      const executionResponse = {
        id: Date.now(),
        type: 'bot',
        content: response.content,
        timestamp: response.timestamp,
        status: 'delivered',
        model: response.model
      };
      
      setMessages(prev => [...prev, executionResponse]);
      setPendingApproval(null);
    } catch (error) {
      console.error('Erro na execução:', error);
      
      const errorResponse = {
        id: Date.now(),
        type: 'bot',
        content: 'Erro ao executar o plano. Tente novamente.',
        timestamp: new Date(),
        status: 'error',
        model: 'Jobz (Erro Execução)'
      };
      
      setMessages(prev => [...prev, errorResponse]);
      setPendingApproval(null);
    } finally {
      setIsTyping(false);
    }
  };

  const generateBotResponse = (userMessage) => {
    const responses = [
      'Interessante pergunta! Estou processando sua solicitação...',
      'Entendi. Deixe-me analisar isso para você.',
      'Ótima questão! Vou buscar as melhores informações disponíveis.',
      'Posso ajudá-lo com isso. Aqui está minha análise...',
      'Baseado no que você me disse, sugiro o seguinte...'
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('pt-BR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-full bg-gray-50">
      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Jobz</h3>
                <p className="text-sm text-green-600 flex items-center">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                  Gênio Visionário
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Badge variant="secondary" className="bg-blue-50 text-blue-700">
                <Sparkles className="w-3 h-3 mr-1" />
                IA Ativa
              </Badge>
              <Button variant="ghost" size="sm">
                <MoreVertical className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-end space-x-2 max-w-xs lg:max-w-md ${message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.type === 'user' 
                    ? 'bg-blue-500' 
                    : 'bg-gradient-to-r from-purple-500 to-blue-600'
                }`}>
                  {message.type === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                
                <div className={`px-4 py-2 rounded-2xl ${
                  message.type === 'user'
                    ? 'bg-blue-500 text-white rounded-br-sm'
                    : 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-bl-sm'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    message.type === 'user' ? 'text-blue-100' : 'text-gray-500'
                  }`}>
                    {formatTime(message.timestamp)} {message.model && `• ${message.model}`}
                  </p>
                  
                  {/* Botões de aprovação */}
                  {message.requiresApproval && pendingApproval?.messageId === message.id && (
                    <div className="mt-3 flex space-x-2">
                      <Button 
                        size="sm" 
                        onClick={() => handleApproval(true)}
                        className="bg-green-500 hover:bg-green-600 text-white"
                      >
                        ✅ Aprovar e Executar
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => handleApproval(false)}
                        className="border-red-300 text-red-600 hover:bg-red-50"
                      >
                        ❌ Cancelar
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-end space-x-2 max-w-xs lg:max-w-md">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="px-4 py-2 bg-white rounded-2xl rounded-bl-sm shadow-sm border border-gray-100">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm" className="text-gray-500 hover:text-gray-700">
              <Paperclip className="w-4 h-4" />
            </Button>
            
            <div className="flex-1 relative">
              <Input
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Digite sua mensagem..."
                className="pr-12 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
              />
              <Button
                variant="ghost"
                size="sm"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                <Smile className="w-4 h-4" />
              </Button>
            </div>
            
            <Button 
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isTyping}
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="mt-2 text-xs text-gray-500 text-center">
            Pressione Enter para enviar • Shift + Enter para nova linha
          </div>
        </div>
      </div>

      {/* Right Panel - Chat Info */}
      <div className="hidden xl:block w-80 bg-white border-l border-gray-200">
        <div className="p-6">
          <h4 className="font-semibold text-gray-900 mb-4">Informações do Chat</h4>
          
          <Card className="mb-4">
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h5 className="font-medium">Jobz</h5>
                  <p className="text-sm text-gray-500">Gênio Visionário</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Status:</span>
                  <span className="text-green-600 font-medium">Online</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Mensagens:</span>
                  <span className="font-medium">{messages.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Última atividade:</span>
                  <span className="font-medium">Agora</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <h5 className="font-medium text-gray-900">Comandos Rápidos</h5>
            <div className="space-y-2">
              {[
                'Criar estratégia visionária',
                'Desenvolver código elegante',
                'Gerar arte criativa',
                'Escrever texto profissional',
                'Automatizar processo',
                'Inovar solução'
              ].map((command, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start text-left"
                  onClick={() => setInputMessage(command)}
                >
                  {command}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobz;
