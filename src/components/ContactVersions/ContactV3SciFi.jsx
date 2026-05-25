import React from 'react';

export default function ContactV3SciFi({ contact, onSelect, onEdit, onDelete }) {
  // Avatar por defecto si no hay imagen cargada
  const defaultAvatar = '/src/assets/default-avatar.png';

  return (
    <div className="contact-container-fixed bg-slate-950 border border-emerald-500/40 rounded-lg p-4 shadow-[0_0_15px_rgba(16,185,129,0.15)] hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:border-emerald-400 transition-all duration-300 flex flex-col justify-between overflow-hidden relative group">
      
      {/* Efecto de línea de escáner superior decorativo Sci-Fi */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-50 group-hover:animate-pulse"></div>

      {/* Bloque Superior: Información y Avatar */}
      <div className="flex gap-3 items-start h-[105px] overflow-hidden">
        
        {/* Contenedor del Avatar Tecnológico */}
        <div className="relative shrink-0">
          <div className="absolute inset-0 border border-emerald-400/50 rounded-lg animate-pulse pointer-events-none"></div>
          <img 
            src={contact.photo || defaultAvatar} 
            alt={contact.name} 
            className="w-14 h-14 object-cover rounded-lg border-2 border-emerald-500/30 bg-slate-900 filter saturate-75 brightness-90 group-hover:saturate-100 group-hover:brightness-100 transition-all"
            onError={(e) => { e.target.src = defaultAvatar; }}
          />
          <div className="absolute -bottom-1 -right-1 bg-emerald-500 w-2 h-2 rounded-full shadow-[0_0_8px_#10b981]"></div>
        </div>

        {/* Datos de Identidad (Con recortes estrictos para evitar desborde) */}
        <div className="flex-1 min-w-0 font-mono">
          <div className="text-[10px] text-emerald-500/60 uppercase tracking-widest font-bold mb-0.5">
            // ID: {contact.id ? contact.id.substring(0, 8) : 'NEW_REC'}
          </div>
          <h3 className="text-base font-black text-emerald-400 truncate-text uppercase tracking-wide">
            {contact.name} {contact.lastname}
          </h3>
          <p className="text-xs text-slate-300 font-semibold truncate-text mb-1">
            {contact.phone}
          </p>
          {contact.nickname && (
            <span className="inline-block text-[10px] bg-emerald-950 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded font-medium truncate-text max-w-full">
              ALIAS: {contact.nickname.toUpperCase()}
            </span>
          )}
        </div>
      </div>

      {/* Bloque Inferior: Panel de Control (Botones de Acción) */}
      <div className="flex items-center justify-between border-t border-emerald-500/20 pt-2.5 mt-auto bg-slate-950/80 z-10">
        
        {/* Botón de ver detalle holográfico */}
        <button 
          onClick={() => onSelect(contact)}
          className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 flex items-center gap-1 transition-colors"
        >
          <span className="text-emerald-500">▶</span> INFO_SYS
        </button>

        {/* Acciones de Edición y Borrado */}
        <div className="flex gap-2 font-mono">
          <button 
            onClick={() => onEdit(contact)}
            className="text-[10px] bg-slate-900 text-amber-400 border border-amber-500/30 px-2 py-1 rounded hover:bg-amber-500/10 hover:border-amber-400 transition-all uppercase"
            title="Modificar Registro"
          >
            EDIT
          </button>
          <button 
            onClick={() => onDelete(contact.id)}
            className="text-[10px] bg-slate-900 text-red-400 border border-red-500/30 px-2 py-1 rounded hover:bg-red-500/10 hover:border-red-400 transition-all uppercase"
            title="Destruir Registro"
          >
            DEL
          </button>
        </div>
      </div>

    </div>
  );
}