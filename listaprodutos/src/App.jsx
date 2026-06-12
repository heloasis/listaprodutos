import React from 'react';

function App() {

  const produtos = ["Notebook", "Mouse", "Teclado", "Monitor"];

  return (
    <div>
      <h1>Lista de Produtos</h1>
      <ul>
        {}
        {produtos.map((produto, index) => (
         
          <li key={index}>
            Posição {index}: {produto}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
