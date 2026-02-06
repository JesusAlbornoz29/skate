import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { toast } from 'sonner';

export const AuthDialog = ({ isOpen, onClose, onSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ email: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const response = await fetch(`${BACKEND_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || 'Error en la autenticación');
      }

      const data = await response.json();
      localStorage.setItem('token', data.access_token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      toast.success(isLogin ? '¡Bienvenido de nuevo!' : '¡Cuenta creada exitosamente!');
      onSuccess(data.user);
      onClose();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="bg-[#1A1A1A] border-[#333] text-white">
        <DialogHeader>
          <DialogTitle className="font-anton text-3xl text-lime uppercase">
            {isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4" data-testid="auth-form">
          {!isLogin && (
            <div>
              <Label htmlFor="name" className="text-gray-400 uppercase text-xs tracking-widest">Nombre</Label>
              <Input
                id="name"
                data-testid="auth-name-input"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="bg-[#121212] border-[#333] text-white focus:border-lime rounded-none mt-2"
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <Label htmlFor="email" className="text-gray-400 uppercase text-xs tracking-widest">Email</Label>
            <Input
              id="email"
              type="email"
              data-testid="auth-email-input"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="bg-[#121212] border-[#333] text-white focus:border-lime rounded-none mt-2"
              required
            />
          </div>

          <div>
            <Label htmlFor="password" className="text-gray-400 uppercase text-xs tracking-widest">Contraseña</Label>
            <Input
              id="password"
              type="password"
              data-testid="auth-password-input"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              className="bg-[#121212] border-[#333] text-white focus:border-lime rounded-none mt-2"
              required
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-lime text-black hover:bg-lime/90 font-bold uppercase tracking-wider py-6 rounded-none"
            data-testid="auth-submit-button"
          >
            {loading ? 'Procesando...' : (isLogin ? 'Entrar' : 'Registrarse')}
          </Button>

          <button
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="w-full text-center text-sm text-gray-400 hover:text-lime transition-colors"
            data-testid="auth-toggle-button"
          >
            {isLogin ? '¿No tienes cuenta? Regístrate' : '¿Ya tienes cuenta? Inicia sesión'}
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};