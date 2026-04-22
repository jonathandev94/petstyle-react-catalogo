// src/App.jsx
import { useState, useEffect } from 'react';
import ProdutoCard from './components/ProdutoCard';

function App() {
  // Estados (Sustentam a lógica do catálogo)
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);

  // Estados Controlados do Formulário
  const [nome, setNome] = useState('');
  const [preco, setPreco] = useState('');
  const [descricao, setDescricao] = useState('');

  // Simulação de API com useEffect
  useEffect(() => {
    const fetchDados = () => {
      setTimeout(() => {
        const dadosIniciais = [
          { id: 1, nome: "Cama Pet Soft", preco: "120.00", descricao: "Conforto térmico absoluto para o sono do seu pet.", imagem: "https://images.pexels.com/photos/5919466/pexels-photo-5919466.jpeg?auto=compress&cs=tinysrgb&w=800" },
          { id: 2, nome: "Coleira Adventure", preco: "54.00", descricao: "Segurança e estilo para passeios exigentes.", imagem: "https://images.pexels.com/photos/6017582/pexels-photo-6017582.jpeg?auto=compress&cs=tinysrgb&w=800" }
        ];
        setProdutos(dadosIniciais);
        setCarregando(false);
      }, 2000);
    };

    fetchDados();
  }, []);

  // Lógica para Adicionar Produto
  const handlesubmit = (e) => {
    e.preventDefault();
    const novoItem = {
      id: Date.now(),
      nome,
      preco,
      descricao,
      imagem: "" // Pode adicionar um input de imagem se desejar
    };

    setProdutos([novoItem, ...produtos]); // Adiciona no topo

    // Limpa o form
    setNome('');
    setPreco('');
    setDescricao('');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Centralizado e Elegante */}
        <header className="text-center mb-16 border-b border-gray-100 pb-8">
          <h1 className="text-5xl md:text-6xl font-black text-indigo-950 tracking-tighter mb-1">Pet<span className="text-orange-500">&</span>Style | Catálogo</h1>
          <p className="text-xl text-gray-500 font-medium">Gestão de Produtos Premium para Pets com Estilo</p>
        </header>

        {/* Formulário de Cadastro (Visual Limpo e Moderno) */}
        <section className="bg-white p-10 md:p-12 rounded-3xl shadow-lg mb-20 border border-gray-100 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-gray-950 flex items-center gap-3">
            <span className="text-4xl">📦</span> Cadastrar Novo Produto
          </h2>
          <form onSubmit={handlesubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input 
              type="text" placeholder="Nome do Produto (ex: Cama Nuvem)" required
              value={nome} onChange={(e) => setNome(e.target.value)}
              className="w-full p-4 border border-gray-200 rounded-xl focus:border-indigo-400 outline-none transition-all placeholder:text-gray-400"
            />
            <input 
              type="number" placeholder="Preço (R$ 199.90)" required
              value={preco} onChange={(e) => setPreco(e.target.value)}
              className="w-full p-4 border border-gray-200 rounded-xl focus:border-indigo-400 outline-none transition-all placeholder:text-gray-400"
            />
            <textarea 
              placeholder="Breve descrição dos benefícios..." required rows="3"
              value={descricao} onChange={(e) => setDescricao(e.target.value)}
              className="w-full md:col-span-2 p-4 border border-gray-200 rounded-xl focus:border-indigo-400 outline-none transition-all placeholder:text-gray-400"
            />
            <button type="submit" className="w-full md:col-span-2 bg-indigo-600 text-white font-bold py-4 rounded-xl hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-200">
              Salvar no Catálogo
            </button>
          </form>
        </section>

        {/* Listagem Dinâmica e Responsiva (Foco do Catálogo) */}
        <section>
          <div className="flex items-center justify-between mb-10 border-b border-gray-100 pb-4">
            <h2 className="text-4xl font-extrabold text-gray-950 tracking-tight">Novidades em Destaque</h2>
            <span className="text-gray-500 font-medium">{produtos.length} Itens em Estoque</span>
          </div>

          {carregando ? (
            // Mensagem de Carregando (Minimalista)
            <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
              <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="text-xl font-bold text-indigo-900 animate-pulse">Sincronizando com o servidor...</p>
            </div>
          ) : (
            // Grid Responsivo de Produtos
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {produtos.map((produto) => (
                <ProdutoCard 
                  key={produto.id}
                  nome={produto.nome}
                  preco={produto.preco}
                  descricao={produto.descricao}
                  imagem={produto.imagem}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <footer className="mt-20 text-center text-gray-400 py-6 border-t border-gray-100">
        <p>© 2026 Pet&Style. Feito com React e Tailwind CSS.</p>
      </footer>
    </div>
  );
}

export default App;