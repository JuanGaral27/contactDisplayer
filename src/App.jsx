import React, { useState, useEffect } from 'react';

// 1. Corrección de rutas e importaciones con extensiones .jsx explícitas
import Login from './components/Auth/Login.jsx';
import ContactForm from './components/ContactForm.jsx';
import ContactModal from './components/ContactModal.jsx';
import VersionSelector from './components/VersionSelector.jsx';

// Importación estricta de las 4 versiones (Asegúrate de que tus archivos tengan la V mayúscula)
import ContactV1Card from './components/ContactVersions/ContactV1Card.jsx';
import ContactV2List from './components/ContactVersions/ContactV2List.jsx';
import ContactV3SciFi from './components/ContactVersions/ContactV3SciFi.jsx';
import ContactV4Minimal from './components/ContactVersions/ContactV4Minimal.jsx';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [contacts, setContacts] = useState(() => {
    try {
      const saved = localStorage.getItem('contacts_data');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });
  
  const [currentVersion, setCurrentVersion] = useState('v1'); 
  const [editingContact, setEditingContact] = useState(null);
  const [selectedContact, setSelectedContact] = useState(null);

  // Persistencia de datos en LocalStorage
  useEffect(() => {
    localStorage.setItem('contacts_data', JSON.stringify(contacts));
  }, [contacts]);

  // Operaciones CRUD
  const handleSaveContact = (contactData) => {
    if (editingContact) {
      setContacts(contacts.map(c => c.id === editingContact.id ? { ...contactData } : c));
      setEditingContact(null);
    } else {
      const newContact = { ...contactData, id: crypto.randomUUID() };
      setContacts([...contacts, newContact]);
    }
  };

  const handleDeleteContact = (id) => {
    if (window.confirm('¿Seguro que deseas eliminar este contacto?')) {
      setContacts(contacts.filter(c => c.id !== id));
      if (editingContact?.id === id) setEditingContact(null);
    }
  };

  // Renderizado condicional por si no está logueado
  if (!isAuthenticated) {
    return <Login onLogin={setIsAuthenticated} />;
  }

  // Mapear dinámicamente la versión del componente seleccionado
  const renderContact = (contact) => {
    const props = {
      key: contact.id,
      contact,
      onSelect: setSelectedContact,
      onEdit: setEditingContact,
      onDelete: handleDeleteContact
    };

    switch (currentVersion) {
      case 'v1': return <ContactV1Card {...props} />;
      case 'v2': return <ContactV2List {...props} />;
      case 'v3': return <ContactV3SciFi {...props} />;
      case 'v4': return <ContactV4Minimal {...props} />;
      default: return <ContactV1Card {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 p-6">
      <header className="max-w-6xl mx-auto mb-8 flex flex-col md:flex-row md:items-center md:justify-between border-b pb-4 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Hub de Contactos</h1>
          <p className="text-sm text-gray-500">Prueba de adaptabilidad de componentes React</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          {/* Implementación del componente selector externo */}
          <VersionSelector 
            currentVersion={currentVersion} 
            onChange={setCurrentVersion} 
          />
          <button 
            onClick={() => setIsAuthenticated(false)} 
            className="text-xs bg-gray-200 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-300 font-medium self-end"
          >
            Salir
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Panel Izquierdo: Formulario CRUD */}
        <div className="lg:col-span-1">
          <ContactForm 
            onSave={handleSaveContact} 
            currentContact={editingContact} 
            onCancel={() => setEditingContact(null)} 
          />
        </div>

        {/* Panel Derecho: Rejilla de Visualización */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold mb-4 flex items-center justify-between">
            <span>Lista de Registros</span>
            <span className="text-xs bg-blue-100 text-blue-800 font-normal px-2.5 py-0.5 rounded-full">
              {contacts.length} creados
            </span>
          </h2>

          {contacts.length === 0 ? (
            <div className="bg-white rounded-xl p-12 text-center border border-dashed text-gray-400">
              No hay contactos almacenados. Utiliza el formulario adjunto para registrar tu primero.
            </div>
          ) : (
            <div className="flex flex-wrap gap-4 justify-start">
              {contacts.map(contact => renderContact(contact))}
            </div>
          )}
        </div>
      </main>

      {/* Renderizado Condicional del Popup para ver el detalle completo */}
      {selectedContact && (
        <ContactModal contact={selectedContact} onClose={() => setSelectedContact(null)} />
      )}
    </div>
  );
}