import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Target, TrendingUp, CheckCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';

export const Dashboard = ({ user }) => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [progress, setProgress] = useState([]);
  const [tricks, setTricks] = useState([]);
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    if (!user) {
      navigate('/');
      return;
    }
    fetchDashboardData();
  }, [user]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      
      const [statsRes, progressRes, tricksRes] = await Promise.all([
        fetch(`${BACKEND_URL}/api/user/stats`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${BACKEND_URL}/api/user/progress`, {
          headers: { 'Authorization': `Bearer ${token}` }
        }),
        fetch(`${BACKEND_URL}/api/tricks`)
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (progressRes.ok) setProgress(await progressRes.json());
      if (tricksRes.ok) setTricks(await tricksRes.json());
    } catch (error) {
      toast.error('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-anton text-lime uppercase">Cargando...</div>
      </div>
    );
  }

  const completionPercentage = stats ? Math.round((stats.completed / stats.total_tricks) * 100) : 0;

  const statCards = [
    { icon: Trophy, label: 'Trucos Completados', value: stats?.completed || 0, color: 'text-lime' },
    { icon: Target, label: 'En Progreso', value: stats?.in_progress || 0, color: 'text-yellow-400' },
    { icon: TrendingUp, label: 'Total Disponibles', value: stats?.total_tricks || 0, color: 'text-hotpink' }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8" data-testid="dashboard-page">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-6xl font-bold uppercase mb-2 text-white">
            MI <span className="text-lime">PROGRESO</span>
          </h1>
          <p className="text-gray-400 text-lg">Hola, {user?.name}! Sigue avanzando en tu aprendizaje</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {statCards.map((stat, idx) => (
            <div key={idx} className="bg-[#1A1A1A] border border-[#333] p-6" data-testid={`stat-card-${idx}`}>
              <stat.icon className={`w-10 h-10 ${stat.color} mb-4`} />
              <div className="text-4xl font-anton mb-2 text-white">{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Overall Progress */}
        <div className="bg-[#1A1A1A] border border-[#333] p-8 mb-12" data-testid="overall-progress">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold uppercase text-white">PROGRESO GENERAL</h2>
            <span className="text-3xl font-anton text-lime">{completionPercentage}%</span>
          </div>
          <Progress value={completionPercentage} className="h-4" />
        </div>

        {/* Progress by Difficulty */}
        <div className="bg-[#1A1A1A] border border-[#333] p-8 mb-12" data-testid="difficulty-breakdown">
          <h2 className="text-2xl font-bold uppercase mb-6 text-white">TRUCOS POR DIFICULTAD</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {Object.entries(stats?.by_difficulty || {}).map(([difficulty, count]) => (
              <div key={difficulty} className="bg-[#121212] p-4 border border-[#333] text-center">
                <div className="text-2xl font-anton text-lime mb-2">{count}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wider">{difficulty}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Progress */}
        {progress.length > 0 && (
          <div data-testid="recent-progress">
            <h2 className="text-2xl font-bold uppercase mb-6 text-white">TRUCOS RECIENTES</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {progress.slice(0, 6).map((p) => {
                const trick = tricks.find(t => t.id === p.trick_id);
                if (!trick) return null;

                return (
                  <div
                    key={p.id}
                    onClick={() => navigate(`/trick/${trick.id}`)}
                    className="bg-[#1A1A1A] border border-[#333] hover:border-lime transition-all cursor-pointer overflow-hidden"
                    data-testid={`progress-trick-${trick.id}`}
                  >
                    <div className="relative h-32">
                      <img src={trick.image_url} alt={trick.name} className="w-full h-full object-cover" />
                      <div className="absolute top-2 right-2">
                        {p.status === 'completed' && (
                          <CheckCircle className="w-6 h-6 text-neon-green" />
                        )}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="text-lg font-bold uppercase text-white mb-2">{trick.name}</h3>
                      <span className={`text-xs font-mono uppercase px-2 py-1 ${
                        p.status === 'completed' ? 'bg-neon-green/20 text-neon-green' : 'bg-yellow-500/20 text-yellow-500'
                      }`}>
                        {p.status === 'completed' ? 'Completado' : 'En progreso'}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};