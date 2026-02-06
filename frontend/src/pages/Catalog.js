import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export const Catalog = ({ user }) => {
  const navigate = useNavigate();
  const [tricks, setTricks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [styleFilter, setStyleFilter] = useState('all');
  const [difficultyFilter, setDifficultyFilter] = useState('all');

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    console.log('Filters changed:', { styleFilter, difficultyFilter });
    fetchTricks();
  }, [styleFilter, difficultyFilter]);

  const fetchTricks = async () => {
    setLoading(true);
    try {
      let url = `${BACKEND_URL}/api/tricks`;
      const params = new URLSearchParams();
      if (styleFilter !== 'all') params.append('style', styleFilter);
      if (difficultyFilter !== 'all') params.append('difficulty', difficultyFilter);
      if (params.toString()) url += `?${params.toString()}`;

      const response = await fetch(url);
      if (!response.ok) throw new Error('Error al cargar trucos');
      
      const data = await response.json();
      setTricks(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      'Principiante': 'text-neon-green border-neon-green',
      'Intermedio': 'text-yellow-400 border-yellow-400',
      'Avanzado': 'text-orange-500 border-orange-500',
      'Experto': 'text-hotpink border-hotpink'
    };
    return colors[difficulty] || 'text-gray-400 border-gray-400';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-anton text-lime uppercase">Cargando trucos...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12" data-testid="catalog-header">
          <h1 className="text-4xl md:text-6xl font-bold uppercase mb-4 text-white">
            CATÁLOGO DE <span className="text-lime">TRUCOS</span>
          </h1>
          <p className="text-gray-400 text-lg">Explora y aprende nuevos trucos para mejorar tu nivel</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8" data-testid="catalog-filters">
          <div className="flex-1">
            <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">Estilo</label>
            <Select value={styleFilter} onValueChange={setStyleFilter}>
              <SelectTrigger className="bg-[#1A1A1A] border-[#333] text-white rounded-none" data-testid="style-filter">
                <SelectValue placeholder="Todos los estilos" />
              </SelectTrigger>
              <SelectContent className="bg-[#1A1A1A] border-[#333] text-white">
                <SelectItem value="all">Todos los estilos</SelectItem>
                <SelectItem value="Street">Street</SelectItem>
                <SelectItem value="Park">Park</SelectItem>
                <SelectItem value="Vert">Vert</SelectItem>
                <SelectItem value="Flatground">Flatground</SelectItem>
                <SelectItem value="Rampas">Rampas</SelectItem>
                <SelectItem value="Rails/Ledges">Rails/Ledges</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex-1">
            <label className="block text-xs font-mono uppercase tracking-widest text-gray-400 mb-2">Dificultad</label>
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="bg-[#1A1A1A] border-[#333] text-white rounded-none" data-testid="difficulty-filter">
                <SelectValue placeholder="Todas las dificultades" />
              </SelectTrigger>
              <SelectContent className="bg-[#1A1A1A] border-[#333] text-white">
                <SelectItem value="all">Todas las dificultades</SelectItem>
                <SelectItem value="Principiante">Principiante</SelectItem>
                <SelectItem value="Intermedio">Intermedio</SelectItem>
                <SelectItem value="Avanzado">Avanzado</SelectItem>
                <SelectItem value="Experto">Experto</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tricks Grid */}
        {tricks.length === 0 ? (
          <div className="text-center py-20" data-testid="no-tricks-message">
            <p className="text-gray-400 text-xl">No se encontraron trucos con estos filtros</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="tricks-grid">
            {tricks.map((trick) => (
              <div
                key={trick.id}
                onClick={() => navigate(`/trick/${trick.id}`)}
                className="trick-card group relative bg-[#1A1A1A] border border-[#333] hover:border-lime transition-all cursor-pointer overflow-hidden"
                data-testid={`trick-card-${trick.id}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={trick.image_url}
                    alt={trick.name}
                    className="trick-card-image w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                </div>
                
                <div className="p-4">
                  <h3 className="text-xl font-bold uppercase mb-2 text-white group-hover:text-lime transition-colors">
                    {trick.name}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-3">
                    {trick.styles.map((style, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono uppercase tracking-wider bg-[#121212] px-2 py-1 border border-[#333] text-gray-400"
                      >
                        {style}
                      </span>
                    ))}
                  </div>
                  
                  <div className={`inline-block text-xs font-mono uppercase tracking-wider px-2 py-1 border ${getDifficultyColor(trick.difficulty)}`}>
                    {trick.difficulty}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};