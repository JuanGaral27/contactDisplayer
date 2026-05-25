import React from 'react';

export default function ContactModal({ contact, onClose }) {
  if (!contact) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        <div className="bg-slate-900 p-6 flex flex-col items-center text-white relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl">✕</button>
          <img 
            src={contact.photo || 'https://placehold.co/150'} 
            alt={contact.name} 
            className="w-24 h-24 rounded-full object-cover border-4 border-white/20 shadow-lg mb-3"
          />
          <h2 className="text-xl font-bold">{contact.name} {contact.lastName}</h2>
          {contact.nickname && <span className="text-sm text-blue-400 font-mono">@{contact.nickname}</span>}
        </div>
        
        <div className="p-6 space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Número Telefónico</span>
            <p className="text-gray-800 font-medium text-lg">{contact.phone}</p>
          </div>
          
          {contact.notes && (
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Notas / Descripción</span>
              <p className="text-gray-700 bg-gray-50 p-3 rounded-lg border text-sm whitespace-pre-wrap">{contact.notes}</p>
            </div>
          )}
        </div>
        
        <div className="bg-gray-100 px-6 py-3 flex justify-end">
          <button onClick={onClose} className="bg-gray-800 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-700 transition">
            Cerrar Detalle
          </button>
        </div>
      </div>
    </div>
  );
}