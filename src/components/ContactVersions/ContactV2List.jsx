import React from 'react';

export default function ContactV2List({ contact, onSelect, onEdit, onDelete }) {
  return (
    <div className="contact-container-fixed bg-slate-50 border-l-4 border-emerald-500 p-3 flex flex-col justify-between">
      <div className="cursor-pointer" onClick={() => onSelect(contact)}>
        <div className="flex items-center gap-2">
          <img src={contact.photo || 'https://placehold.co/150'} className="w-8 h-8 rounded object-cover" />
          <h3 className="font-semibold text-sm truncate text-slate-800">{contact.lastName}, {contact.name}</h3>
        </div>
        <p className="text-xs text-gray-700 font-mono mt-1">📞 {contact.phone}</p>
        <p className="text-xs text-gray-500 truncate mt-1">"{contact.notes}"</p>
      </div>
      <div className="flex justify-end gap-2 bg-slate-200 p-1 rounded">
        <button onClick={() => onEdit(contact)} className="text-[10px] text-amber-700 font-bold px-1">EDIT</button>
        <button onClick={() => onDelete(contact.id)} className="text-[10px] text-red-700 font-bold px-1">DEL</button>
      </div>
    </div>
  );
}