import { Button } from '@/components/ui/button';
import { ArrowRight, Zap, Target, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Landing = ({ user, onAuthOpen }) => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (user) {
      navigate('/catalog');
    } else {
      onAuthOpen();
    }
  };

  const categories = [
    {
      title: 'STREET',
      image: 'https://images.unsplash.com/photo-1761772783144-a871bfa457ed?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxza2F0ZWJvYXJkJTIwdHJpY2slMjBzdHJlZXQlMjBraWNrZmxpcCUyMHVyYmFuJTIwY29uY3JldGV8ZW58MHx8fHwxNzcwMzQ4MDM5fDA&ixlib=rb-4.1.0&q=85',
      description: 'Aprende trucos urbanos'
    },
    {
      title: 'PARK',
      image: 'https://images.unsplash.com/photo-1767782243930-37a8ac595133?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHwxfHxza2F0ZSUyMHBhcmslMjB2ZXJ0JTIwcmFtcCUyMGNvbmNyZXRlJTIwYm93bHxlbnwwfHx8fDE3NzAzNDgwMzl8MA&ixlib=rb-4.1.0&q=85',
      description: 'Domina el skatepark'
    },
    {
      title: 'VERT',
      image: 'https://images.unsplash.com/photo-1681869134658-33d1c9aa41bd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1Nzd8MHwxfHNlYXJjaHw0fHxza2F0ZSUyMHBhcmslMjB2ZXJ0JTIwcmFtcCUyMGNvbmNyZXRlJTIwYm93bHxlbnwwfHx8fDE3NzAzNDgwMzl8MA&ixlib=rb-4.1.0&q=85',
      description: 'Conquista las rampas'
    }
  ];

  const features = [
    {
      icon: Zap,
      title: 'APRENDE RÁPIDO',
      description: 'Videos tutoriales paso a paso para cada truco'
    },
    {
      icon: Target,
      title: 'PROGRESO CLARO',
      description: 'Marca tu avance y mide tu evolución'
    },
    {
      icon: TrendingUp,
      title: 'SUBE DE NIVEL',
      description: 'Desde principiante hasta experto'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center hero-image"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1763044938341-1b0cf685095c?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwzfHxza2F0ZWJvYXJkJTIwdHJpY2slMjBzdHJlZXQlMjBraWNrZmxpcCUyMHVyYmFuJTIwY29uY3JldGV8ZW58MHx8fHwxNzcwMzQ4MDM5fDA&ixlib=rb-4.1.0&q=85')"
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#121212]/50 to-[#121212]" />
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto" data-testid="hero-section">
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none text-white mb-6">
            DOMINA CADA
            <span className="text-lime block">TRUCO</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto font-medium tracking-wide">
            Aprende trucos de skate según tu estilo y nivel. Videos, guías paso a paso y seguimiento de progreso.
          </p>
          <Button
            onClick={handleGetStarted}
            className="bg-lime text-black hover:bg-lime/90 font-bold uppercase tracking-wider px-8 py-6 text-lg rounded-none shadow-[4px_4px_0px_0px_#FFFFFF] hover:translate-x-1 hover:-translate-y-1 transition-all"
            data-testid="hero-cta-button"
          >
            EMPEZAR AHORA
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 md:py-32 bg-[#121212] border-t border-[#333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-6xl font-bold uppercase text-center mb-16 text-white" data-testid="categories-title">
            ELIGE TU <span className="text-hotpink">ESTILO</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <div
                key={idx}
                className="group relative bg-[#1A1A1A] border border-[#333] hover:border-lime transition-colors overflow-hidden h-80"
                data-testid={`category-card-${cat.title.toLowerCase()}`}
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-3xl font-bold mb-2 text-lime">{cat.title}</h3>
                  <p className="text-gray-300 text-sm uppercase tracking-wider">{cat.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 bg-[#1A1A1A] border-t border-[#333]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-[#121212] p-8 border-l-4 border-lime"
                data-testid={`feature-card-${idx}`}
              >
                <feature.icon className="w-12 h-12 text-lime mb-4" />
                <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-[#121212] border-t border-[#333]">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-4xl md:text-6xl font-bold uppercase mb-6 text-white" data-testid="cta-title">
            ¿LISTO PARA <span className="text-lime">EVOLUCIONAR</span>?
          </h2>
          <p className="text-lg text-gray-300 mb-8">
            Únete ahora y comienza a aprender trucos que llevarán tu skate al siguiente nivel.
          </p>
          <Button
            onClick={handleGetStarted}
            className="bg-hotpink text-white hover:bg-hotpink/90 font-bold uppercase tracking-wider px-8 py-6 text-lg rounded-none"
            data-testid="cta-button"
          >
            COMENZAR GRATIS
          </Button>
        </div>
      </section>
    </div>
  );
};