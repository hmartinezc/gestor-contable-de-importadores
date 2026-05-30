import React, { useState, useEffect } from 'react';
import { generateMockImporters } from './services/mockData';
import { Importer } from './types';
import ImporterListModal from './components/ImporterListModal';
import AccountingModal from './components/AccountingModal';
import { Calculator, LayoutGrid, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [importers, setImporters] = useState<Importer[]>([]);
  const [selectedImporter, setSelectedImporter] = useState<Importer | null>(null);
  
  // State for the List Modal
  const [isListModalOpen, setIsListModalOpen] = useState(false);
  
  // State for the Edit Modal
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Load mock data on mount
  useEffect(() => {
    setImporters(generateMockImporters());
  }, []);

  const handleOpenList = () => {
    setIsListModalOpen(true);
  };

  const handleCloseList = () => {
    setIsListModalOpen(false);
  };

  const handleEditClick = (importer: Importer) => {
    setSelectedImporter(importer);
    setIsEditModalOpen(true);
    // Note: We do NOT close the list modal. The edit modal stacks on top.
  };

  const handleEditClose = () => {
    setIsEditModalOpen(false);
    setTimeout(() => setSelectedImporter(null), 200);
  };

  const handleSaveChanges = (updatedImporter: Importer) => {
    setImporters((prevList) => 
      prevList.map((imp) => imp.id === updatedImporter.id ? updatedImporter : imp)
    );
    // In a real app, you would send this to your backend API here
    console.log("Saving to backend:", updatedImporter);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-600 p-2 rounded-lg text-white">
                <Calculator className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-indigo-600 tracking-tight">
                Módulo Contable
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">Usuario: <b>Contabilidad_01</b></span>
              <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-700 font-bold text-xs border border-indigo-100">
                CN
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-10 flex flex-col items-center justify-center min-h-[60vh]">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Panel de Control Financiero</h2>
            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
                Bienvenido al sistema de gestión. Desde aquí puede acceder al directorio maestro de importadores y gestionar sus atributos contables.
            </p>
            
            <button 
                onClick={handleOpenList}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-semibold text-white transition-all duration-200 bg-[#7034d5] rounded-xl hover:bg-[#5b2aad] hover:shadow-lg hover:shadow-purple-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#7034d5]"
            >
                <LayoutGrid className="w-5 h-5 mr-3 group-hover:animate-pulse" />
                Abrir Listado de Importadores
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
        </div>
      </main>

      {/* Modals */}
      
      {/* 1. List Modal */}
      <ImporterListModal 
        isOpen={isListModalOpen}
        onClose={handleCloseList}
        importers={importers}
        onEdit={handleEditClick}
      />

      {/* 2. Edit Modal (Stacks on top of List Modal) */}
      <AccountingModal 
        isOpen={isEditModalOpen}
        onClose={handleEditClose}
        importer={selectedImporter}
        allImporters={importers}
        onSave={handleSaveChanges}
      />
    </div>
  );
};

export default App;