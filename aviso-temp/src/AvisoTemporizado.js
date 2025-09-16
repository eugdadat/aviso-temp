import React, { useState, useEffect } from 'react';

function AvisoTemporizado() {
  // Estado para controlar a visibilidade da mensagem
  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
    // Configura o temporizador para ocultar a mensagem após 3 segundos
    const timer = setTimeout(() => {
      setVisivel(false);
    }, 3000); // 3000ms = 3 segundos

    // Função de limpeza para limpar o temporizador se o componente for desmontado
    return () => {
      clearTimeout(timer);
    };
  }, []); // O efeito roda apenas uma vez, quando o componente for montado

  return (
    <div>
      {visivel && <p>Bem-vindo!</p>} {/* Exibe a mensagem apenas se 'visivel' for true */}
    </div>
  );
}

export default AvisoTemporizado;
