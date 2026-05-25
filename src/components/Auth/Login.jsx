import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // 1. Validación de Correo: Debe ser un formato válido y terminar estrictamente en @gmail.com
  const validateEmail = (inputEmail) => {
    const regex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return regex.test(inputEmail.trim().toLowerCase());
  };

  // 2. Validación de Clave: Entre 8 y 14 caracteres, solo letras y números
  const validatePassword = (pass) => {
    const regex = /^[a-zA-Z0-9]{8,14}$/;
    return regex.test(pass);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');

    const cleanEmail = email.trim().toLowerCase();

    // Validar el correo institucional/personal de Gmail
    if (!validateEmail(cleanEmail)) {
      setError('El usuario debe ser un correo electrónico válido y terminar estrictamente en @gmail.com');
      return;
    }

    // Validar la longitud y tipo de caracteres de la contraseña
    if (!validatePassword(password)) {
      setError('La contraseña debe tener entre 8 y 14 caracteres alfanuméricos (solo letras y números, sin caracteres especiales).');
      return;
    }

    const currentUsers = () => {
      const users = localStorage.getItem('registered_users');
      return users ? JSON.parse(users) : [];
    };

    const usersList = currentUsers();

    if (isRegistering) {
      // --- FLUJO DE REGISTRO ---
      const userExists = usersList.some(u => u.username === cleanEmail);
      
      if (userExists) {
        setError('Este correo electrónico ya se encuentra registrado.');
        return;
      }

      // Guardar el nuevo usuario usando el correo como identificador
      const updatedUsers = [...usersList, { username: cleanEmail, password }];
      localStorage.setItem('registered_users', JSON.stringify(updatedUsers));
      
      setSuccessMessage('¡Usuario registrado con éxito! Ya puedes iniciar sesión.');
      setIsRegistering(false); 
      setPassword('');
    } else {
      // --- FLUJO DE INICIO DE SESIÓN ---
      const validUser = usersList.find(u => u.username === cleanEmail && u.password === password);

      if (!validUser) {
        setError('Usuario no existe o clave errada');
        return;
      }

      onLogin(true);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-4">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-slate-200 transition-all"
      >
        <h2 className="text-2xl font-black mb-2 text-center text-slate-800 tracking-tight">
          {isRegistering ? 'Crear Cuenta' : 'Control de Acceso'}
        </h2>
        <p className="text-xs text-center text-slate-400 mb-6">
          {isRegistering ? 'Regístrate con tu cuenta de Google para administrar el hub' : 'Ingresa tus credenciales para continuar'}
        </p>
        
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-3 rounded text-xs mb-4 font-medium-dense">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="bg-emerald-50 border-l-4 border-emerald-500 text-emerald-700 p-3 rounded text-xs mb-4 font-medium">
            {successMessage}
          </div>
        )}
        
        <div className="mb-4">
          <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1">
            Correo Electrónico
          </label>
          <input 
            type="email" 
            placeholder="ejemplo@gmail.com"
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 transition" 
            required 
          />
        </div>
        
        <div className="mb-6">
          <label className="block text-slate-700 text-xs font-bold uppercase tracking-wider mb-1">
            Contraseña
          </label>
          <input 
            type="password" 
            placeholder="De 8 a 14 caracteres alfanuméricos"
            value={password} 
            maxLength={14} // Bloquea físicamente que el teclado escriba un 15vo carácter
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50 transition" 
            required 
          />
        </div>
        
        <button 
          type="submit" 
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-sm hover:bg-blue-700 shadow-md hover:shadow-lg transition-all active:scale-[0.98]"
        >
          {isRegistering ? 'Completar Registro' : 'Ingresar al Sistema'}
        </button>

        <div className="mt-6 text-center border-t pt-4">
          <button
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError('');
              setSuccessMessage('');
            }}
            className="text-xs text-blue-600 hover:underline font-semibold"
          >
            {isRegistering ? '¿Ya tienes cuenta? Inicia sesión aquí' : '¿No tienes cuenta aún? Regístrate aquí'}
          </button>
        </div>
      </form>
    </div>
  );
}