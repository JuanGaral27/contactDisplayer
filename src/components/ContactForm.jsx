import React, { useState, useEffect } from 'react';

export default function ContactForm({ onSave, currentContact, onCancel }) {
  const [formData, setFormData] = useState({
    name: '', lastName: '', phone: '', photo: '', nickname: '', notes: ''
  });

  useEffect(() => {
    if (currentContact) {
      setFormData(currentContact);
    } else {
      setFormData({ name: '', lastName: '', phone: '', photo: '', nickname: '', notes: '' });
    }
  }, [currentContact]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 space-y-4">
      <h3 className="text-lg font-bold text-gray-800">
        {currentContact ? 'Editar Contacto' : 'Nuevo Contacto'}
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Nombre</label>
          <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-2 border rounded text-sm"/>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Apellido</label>
          <input type="text" required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full p-2 border rounded text-sm"/>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Teléfono</label>
          <input type="text" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-2 border rounded text-sm"/>
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-600 mb-1">Apodo (Nickname)</label>
          <input type="text" value={formData.nickname} onChange={e => setFormData({...formData, nickname: e.target.value})} className="w-full p-2 border rounded text-sm"/>
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">URL de la Foto</label>
        <input type="url" placeholder="https://ejemplo.com/foto.jpg" value={formData.photo} onChange={e => setFormData({...formData, photo: e.target.value})} className="w-full p-2 border rounded text-sm"/>
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">Notas</label>
        <textarea rows="2" value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} className="w-full p-2 border rounded text-sm"></textarea>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        {currentContact && (
          <button type="button" onClick={onCancel} className="px-4 py-2 text-sm bg-gray-200 text-gray-700 rounded hover:bg-gray-300">
            Cancelar
          </button>
        )}
        <button type="submit" className="px-4 py-2 text-sm bg-blue-600 text-white rounded hover:bg-blue-700">
          Guardar
        </button>
      </div>
    </form>
  );
}