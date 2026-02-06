import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, PlayCircle, Circle } from 'lucide-react';
import { toast } from 'sonner';

export const TrickDetail = ({ user }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trick, setTrick] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

  useEffect(() => {
    fetchTrickDetail();
    if (user) fetchUserProgress();
  }, [id, user]);

  const fetchTrickDetail = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/tricks/${id}`);
      if (!response.ok) throw new Error('Truco no encontrado');
      const data = await response.json();
      setTrick(data);
    } catch (error) {
      toast.error(error.message);
      navigate('/catalog');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserProgress = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${BACKEND_URL}/api/user/progress`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (response.ok) {
        const data = await response.json();
        const trickProgress = data.find(p => p.trick_id === id);
        setProgress(trickProgress);
      }
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  const updateProgress = async (status) => {
    if (!user) {
      toast.error('Debes iniciar sesión para guardar tu progreso');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${BACKEND_URL}/api/user/progress`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ trick_id: id, status })
      });

      if (!response.ok) throw new Error('Error al actualizar progreso');
      
      const data = await response.json();
      setProgress(data);
      toast.success('Progreso actualizado');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const getVideoId = (url) => {
    const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl font-anton text-lime uppercase">Cargando...</div>
      </div>
    );
  }

  if (!trick) return null;

  const videoId = getVideoId(trick.video_url);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <Button
          onClick={() => navigate('/catalog')}
          variant="ghost"
          className="mb-8 text-gray-400 hover:text-lime transition-colors"
          data-testid="back-button"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Volver al catálogo
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-8">
            <div className="mb-8" data-testid="trick-header">
              <h1 className="text-4xl md:text-6xl font-bold uppercase mb-4 text-white">
                {trick.name}
              </h1>
              
              <div className="flex flex-wrap gap-3 mb-4">
                {trick.styles.map((style, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono uppercase tracking-wider bg-[#1A1A1A] px-3 py-2 border border-lime text-lime"
                  >
                    {style}
                  </span>
                ))}
                <span className="text-xs font-mono uppercase tracking-wider bg-[#1A1A1A] px-3 py-2 border border-hotpink text-hotpink">
                  {trick.difficulty}
                </span>
              </div>

              <p className="text-gray-300 text-lg leading-relaxed">{trick.description}</p>
            </div>

            {/* Video */}
            {videoId && (
              <div className="mb-8" data-testid="trick-video">
                <h2 className="text-2xl font-bold uppercase mb-4 text-lime flex items-center gap-2">
                  <PlayCircle className="w-6 h-6" />
                  VIDEO TUTORIAL
                </h2>
                <div className="video-container bg-[#1A1A1A] border border-[#333]">
                  <iframe
                    src={`https://www.youtube.com/embed/${videoId}`}
                    title={trick.name}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Steps */}
            <div className="mb-8" data-testid="trick-steps">
              <h2 className="text-2xl font-bold uppercase mb-4 text-lime">PASOS PARA REALIZARLO</h2>
              <div className="space-y-4">
                {trick.steps.map((step, idx) => (
                  <div key={idx} className="bg-[#1A1A1A] p-6 border-l-4 border-lime">
                    <div className="flex items-start gap-4">
                      <span className="text-3xl font-anton text-lime">{idx + 1}</span>
                      <p className="text-gray-300 leading-relaxed pt-1">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4">
            <div className="sticky top-24">
              {/* Image */}
              <div className="mb-6 overflow-hidden border border-[#333]" data-testid="trick-image">
                <img
                  src={trick.image_url}
                  alt={trick.name}
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Progress Actions */}
              {user && (
                <div className="bg-[#1A1A1A] border border-[#333] p-6" data-testid="progress-panel">
                  <h3 className="text-xl font-bold uppercase mb-4 text-white">TU PROGRESO</h3>
                  
                  <div className="space-y-3">
                    <Button
                      onClick={() => updateProgress('in_progress')}
                      className={`w-full justify-start ${progress?.status === 'in_progress' ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'bg-[#121212] border-[#333] text-gray-400'} border hover:border-yellow-500 hover:text-yellow-500 rounded-none`}
                      variant="outline"
                      data-testid="progress-in-progress-button"
                    >
                      <Circle className="w-4 h-4 mr-2" />
                      En progreso
                    </Button>
                    
                    <Button
                      onClick={() => updateProgress('completed')}
                      className={`w-full justify-start ${progress?.status === 'completed' ? 'bg-neon-green/20 border-neon-green text-neon-green' : 'bg-[#121212] border-[#333] text-gray-400'} border hover:border-neon-green hover:text-neon-green rounded-none`}
                      variant="outline"
                      data-testid="progress-completed-button"
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Completado
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};