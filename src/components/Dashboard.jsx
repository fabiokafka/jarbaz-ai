import { useState } from 'react';
import Sidebar from './Sidebar';
import Jobz from './Jobz';
import Configuracoes from './Configuracoes';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('jobz');

  const renderContent = () => {
    switch (activeSection) {
      case 'jobz':
        return <Jobz />;
      case 'configuracoes':
        return <Configuracoes />;
      default:
        return <Jobz />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeSection={activeSection} 
        onSectionChange={setActiveSection} 
      />
      
      <main className="flex-1 overflow-hidden">
        <div className="h-full">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
