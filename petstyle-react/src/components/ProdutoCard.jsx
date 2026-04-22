// src/components/ProdutoCard.jsx
import React from 'react';

const ProdutoCard = ({ nome, preco, descricao, imagem }) => {
  return (
    // Card com sombra suave, bordas arredondadas e efeito de hover
    <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-2xl transition duration-500 transform hover:-translate-y-1 group">
      
      {/* Contêiner da Imagem Padronizado (aspect-square) */}
      <div className="aspect-square overflow-hidden bg-gray-50 border-b border-gray-100">
        <img 
          src={imagem || "https://images.pexels.com/photos/58997/pexels-photo-58997.jpeg?auto=compress&cs=tinysrgb&w=800"} 
          alt={nome} 
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
      </div>

      {/* Área de Texto */}
      <div className="p-6">
        <h3 className="text-xl font-extrabold text-gray-950 mb-1 leading-tight">{nome}</h3>
        <p className="text-gray-600 text-sm h-12 overflow-hidden mb-5 leading-relaxed">{descricao}</p>
        
        {/* Preço e Botão */}
        <div className="flex justify-between items-center pt-2">
          <span className="text-3xl font-black text-indigo-700 leading-none">R$ {preco}</span>
          <button className="bg-gray-900 text-white font-bold p-3 rounded-full hover:bg-indigo-600 transition-colors shadow-lg hover:shadow-indigo-200">
            🛒
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProdutoCard;