import { GoogleLogin } from '@react-oauth/google';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import logoColorido from '../assets/logo-jarbaz-colorido.png';

const GoogleLoginComponent = ({ onLoginSuccess, onLoginError }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handleSuccess = async (credentialResponse) => {
    setIsLoading(true);
    try {
      // Decodificar o JWT token para obter informações do usuário
      const decoded = JSON.parse(atob(credentialResponse.credential.split('.')[1]));
      
      // Lista de emails autorizados (pode ser movida para uma configuração)
      const emailsAutorizados = [
        'admin@jarbaz.com.br',
        'contato@jarbaz.com.br',
        // Adicionar outros emails conforme necessário
      ];

      if (!emailsAutorizados.includes(decoded.email)) {
        throw new Error('Email não autorizado para acesso ao sistema');
      }

      const userData = {
        id: decoded.sub,
        email: decoded.email,
        name: decoded.name,
        picture: decoded.picture,
        credential: credentialResponse.credential
      };

      // Salvar dados do usuário no localStorage
      localStorage.setItem('jarbaz_user', JSON.stringify(userData));
      
      onLoginSuccess(userData);
    } catch (error) {
      console.error('Erro no login:', error);
      onLoginError(error.message || 'Erro ao fazer login');
    } finally {
      setIsLoading(false);
    }
  };

  const handleError = () => {
    onLoginError('Falha na autenticação com Google');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center space-y-6 pb-8">
          <div className="flex justify-center">
            <img 
              src={logoColorido} 
              alt="Jarbaz AI" 
              className="w-32 h-32 object-contain animate-pulse"
            />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Jarbaz AI
            </CardTitle>
            <CardDescription className="text-lg text-gray-600 mt-2 font-light">
              beyond imagination
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-6">
              Faça login com sua conta Google para acessar o sistema
            </p>
          </div>

          <div className="flex justify-center">
            {isLoading ? (
              <Button disabled className="w-full">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Autenticando...
              </Button>
            ) : (
              <GoogleLogin
                onSuccess={handleSuccess}
                onError={handleError}
                useOneTap={false}
                theme="outline"
                size="large"
                text="signin_with"
                shape="rectangular"
                logo_alignment="left"
                width="100%"
              />
            )}
          </div>

          <div className="text-center">
            <p className="text-xs text-gray-400">
              Apenas usuários autorizados podem acessar o sistema
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default GoogleLoginComponent;
