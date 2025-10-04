import { useAuth } from '../contexts/AuthContext';
import GoogleLoginComponent from './GoogleLogin';
import DemoLogin from './DemoLogin';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading, login } = useAuth();

  const handleLoginSuccess = (userData) => {
    login(userData);
  };

  const handleLoginError = (error) => {
    console.error('Erro no login:', error);
    alert(`Erro no login: ${error}`);
  };

  const handleDemoLogin = (userData) => {
    login(userData);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    // Para demonstração, usar DemoLogin. Para produção, usar GoogleLoginComponent
    const isDemoMode = import.meta.env.VITE_NODE_ENV === 'development';
    
    if (isDemoMode) {
      return <DemoLogin onDemoLogin={handleDemoLogin} />;
    }
    
    return (
      <GoogleLoginComponent 
        onLoginSuccess={handleLoginSuccess}
        onLoginError={handleLoginError}
      />
    );
  }

  return children;
};

export default ProtectedRoute;
