import React, { useState } from 'react';
import { portfolioCases } from '../constants/data';

const PortfolioPage: React.FC = () => {
  const [selectedField, setSelectedField] = useState('Todos');

  const fields = ['Todos', ...Array.from(new Set(portfolioCases.map(p => p.field)))];

  const filteredCases = selectedField === 'Todos'
    ? portfolioCases
    : portfolioCases.filter(p => p.field === selectedField);

  return (
    <div className="py-20">
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">Casos de Sucesso</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Esta é a prova do nosso trabalho. Projetos onde transformámos desafios em resultados concretos para os nossos clientes.</p>
        </div>

        {/* Filter buttons */}
        <div className="flex justify-center flex-wrap gap-4 mb-12">
          {fields.map(field => (
            <button
              key={field}
              onClick={() => setSelectedField(field)}
              className={`px-6 py-2 font-semibold rounded-full transition-colors duration-300 ease-in-out ${
                selectedField === field
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              aria-pressed={selectedField === field}
            >
              {field}
            </button>
          ))}
        </div>

        <div className="space-y-20">
          {filteredCases.length > 0 ? (
            filteredCases.map((project, index) => (
              <article key={index} className="bg-gray-50 rounded-xl shadow-lg overflow-hidden md:flex md:flex-row">
                <div className="md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                  <p className="text-blue-600 font-semibold mb-1">{project.field}</p>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{project.client}</h2>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-bold text-lg">O Desafio</h3>
                      <p className="text-gray-700">{project.challenge}</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">A Nossa Solução</h3>
                      <p className="text-gray-700">{project.solution}</p>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-green-600">Os Resultados</h3>
                      <p className="text-gray-700 font-medium">{project.results}</p>
                    </div>
                  </div>
                </div>
                <div className="md:w-1/2 grid grid-cols-1 gap-2 p-4">
                   <img src={project.images[0]} alt={`${project.client} - imagem 1`} className="rounded-lg w-full h-full object-cover"/>
                   <div className="grid grid-cols-2 gap-2">
                       <img src={project.images[1]} alt={`${project.client} - imagem 2`} className="rounded-lg w-full h-40 object-cover"/>
                       <img src={project.images[2]} alt={`${project.client} - imagem 3`} className="rounded-lg w-full h-40 object-cover"/>
                   </div>
                </div>
              </article>
            ))
          ) : (
            <p className="text-center text-gray-600 text-lg">Nenhum projeto encontrado para esta categoria.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;