import React, { useState, useEffect } from 'react';

function AvisoTemporizado() {

  const [visivel, setVisivel] = useState(true);

  useEffect(() => {
 
    const timer = setTimeout(() => {
      setVisivel(false);
    }, 3000);

  
    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div>
      {visivel && <p>Bem-vindo!</p>} {/* Exibe a mensagem apenas se 'visivel' for true */}
    </div>
  );
}

export default AvisoTemporizado;
