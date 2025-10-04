import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User } from 'lucide-react';
import logoColorido from '../assets/logo-jarbaz-colorido.png';

const DemoLogin = ({ onDemoLogin }) => {
  const handleDemoLogin = () => {
    const demoUser = {
      id: 'demo-user-123',
      email: 'demo@jarbaz.com.br',
      name: 'Usuário Demonstração',
      picture: 'https://via.placeholder.com/40x40/4F46E5/FFFFFF?text=D',
      credential: 'demo-credential'
    };
    
    onDemoLogin(demoUser);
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
              Modo demonstração - Clique para acessar o sistema
            </p>
          </div>

          <Button 
            onClick={handleDemoLogin}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3 text-lg font-medium"
          >
            <User className="w-5 h-5 mr-2" />
            Entrar em Modo Demo
          </Button>

          <div className="text-center">
            <p className="text-xs text-gray-400">
              Demonstração das funcionalidades do sistema
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DemoLogin;
