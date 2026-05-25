import React from 'react';

export default function ContactV4Minimal({ contact, onSelect, onEdit, onDelete }) {
  return (
    <div className="contact-container-fixed bg-white p-2 flex flex-col justify-between hover:bg-neutral-50 transition">
      <div className="cursor-pointer space-y-1" onClick={() => onSelect(contact)}>
        <div className="text-xs text-neutral-400 font-light">Contact Entry</div>
        <h3 className="text-base font-light tracking-wide text-neutral-900 truncate">
          {contact.name} <span className="font-normal">{contact.lastName}</span>
        </h3>
        <p className="text-xs text-neutral-500 font-light truncate">{contact.phone}</p>
      </div>
      <div className="flex gap-4 text-xs text-neutral-400 border-t pt-2 justify-between">
        <span className="truncate max-w-[100px] font-light">{contact.nickname}</span>
        <div className="flex gap-2">
          <button onClick={() => onEdit(contact)} className="hover:text-neutral-900">Modificar</button>
          <button onClick={() => onDelete(contact.id)} className="hover:text-red-600">Remover</button>
        </div>
      </div>
    </div>
  );
}