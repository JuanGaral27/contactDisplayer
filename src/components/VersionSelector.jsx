import React from 'react';

const versions = [
  { id: 'v1', name: 'Clásica', icon: '📇' },
  { id: 'v2', name: 'Lista', icon: '📝' },
  { id: 'v3', name: 'Cyberpunk', icon: '⚡' },
  { id: 'v4', name: 'Minimal', icon: '⚪' },
];

export default function VersionSelector({ currentVersion, onChange }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
        Modo de Visualización
      </span>
      <div className="inline-flex bg-white p-1 rounded-xl shadow-inner border border-gray-100">
        {versions.map((v) => (
          <button
            key={v.id}
            onClick={() => onChange(v.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all
              ${currentVersion === v.id 
                ? 'bg-blue-600 text-white shadow-md' 
                : 'text-gray-500 hover:bg-gray-50'
              }
            `}
          >
            <span>{v.icon}</span>
            <span className="hidden md:block">{v.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}