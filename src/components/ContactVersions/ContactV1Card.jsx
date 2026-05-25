import React from 'react';

export default function ContactV1Card({ contact, onSelect, onEdit, onDelete }) {
  return (
    <div className="contact-container-fixed bg-white border border-gray-200 rounded-xl p-4 shadow-sm flex flex-col justify-between hover:shadow-md transition">
      <div className="flex gap-3 cursor-pointer" onClick={() => onSelect(contact)}>
        <img 
          src={contact.photo || 'https://placehold.co/150'} 
          alt={contact.name} 
          className="w-14 h-14 rounded-full object-cover border"
        />
        <div className="min-w-0">
          <h3 className="font-bold text-gray-900 truncate">{contact.name} {contact.lastName}</h3>
          <p className="text-xs text-blue-600 font-medium truncate">@{contact.nickname}</p>
          <p className="text-sm text-gray-600 truncate">{contact.phone}</p>
        </div>
      </div>
      <div className="flex justify-between items-center mt-2 border-t pt-2">
        <span className="text-xs text-gray-400 italic truncate max-w-[120px]">{contact.notes}</span>
        <div className="flex gap-1">
          <button onClick={() => onEdit(contact)} className="text-xs bg-amber-500 text-white px-2 py-1 rounded">Editar</button>
          <button onClick={() => onDelete(contact.id)} className="text-xs bg-red-500 text-white px-2 py-1 rounded">Borrar</button>
        </div>
      </div>
    </div>
  );
}