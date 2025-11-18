import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Activity } from 'lucide-react';
import { toast } from 'sonner';
import api from '../../api/axios';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, user } = useAuth();
  const navigate = useNavigate();

  const ensureCsrfToken = async () => {
    try {
      await api.get('/sanctum/csrf-cookie');
      return true;
    } catch (error) {
      console.error('Failed to get CSRF token:', error);
      throw new Error('Failed to initialize security token');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return;
    }

    setLoading(true);

    try {
      // Step 1: Ensure CSRF token
      await ensureCsrfToken();
      
      // Step 2: Attempt login
      console.log('🚀 Attempting login...');
      const result = await login({ email, password });
      
      console.log('✅ Login result:', result);
      
      if (result.success) {
        toast.success('Login successful!');
        
        // Detailed debugging
        console.log('🔍 Full result data:', result.data);
        console.log('🎯 User role from result:', result.data?.role);
        console.log('📋 All keys in result.data:', Object.keys(result.data || {}));
        
        // Try immediate navigation first
        if (result.data && result.data.role) {
          console.log('📍 Navigating immediately with role:', result.data.role);
          navigateBasedOnRole(result.data.role);
          return;
        }
        
        // If no role in result, wait for context and try again
        console.log('⏳ No role in result, waiting for context update...');
        setTimeout(() => {
          console.log('🔄 Context user after timeout:', user);
          console.log('🎯 Context user role:', user?.role);
          
          if (user && user.role) {
            console.log('📍 Navigating with context role:', user.role);
            navigateBasedOnRole(user.role);
          } else {
            console.log('❌ Still no role found, trying fallback navigation');
            // Fallback: try to navigate to patient dashboard directly
            console.log('🔄 Navigating to /patient/dashboard as fallback');
            navigate('/patient/dashboard');
          }
        }, 200);
        
      } else {
        console.log('❌ Login failed:', result.error);
        toast.error(result.error || 'Login failed');
      }
    } catch (error) {
      console.error('💥 Login error:', error);
      toast.error('Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const navigateBasedOnRole = (role) => {
    console.log(`🎯 navigateBasedOnRole called with: "${role}"`);
    
    let targetRoute = '/';
    switch (role) {
      case 'admin':
        targetRoute = '/admin/dashboard';
        break;
      case 'clinician':
        targetRoute = '/clinician/dashboard';
        break;
      case 'patient':
        targetRoute = '/patient/dashboard';
        break;
      default:
        targetRoute = '/';
        console.log('❌ Unknown role:', role);
    }
    
    console.log(`📍 Navigating to: ${targetRoute}`);
    navigate(targetRoute);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <Card className="w-full max-w-md bg-white">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Activity className="w-12 h-12 text-green-600" />
          </div>
          <CardTitle>Login</CardTitle>
          <CardDescription>Access your MediTrack account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
            </div>

            <div className="text-right">
              <Link to="/auth/forgot-password" className="text-sm text-green-600 hover:underline">
                Forgot password?
              </Link>
            </div>

            <div className="text-center">
              <Button 
                type="submit" 
                className="bg-amber-500 text-white transition-transform duration-300 hover:scale-110 hover:bg-amber-600" 
                disabled={loading}
              >
                {loading ? 'Logging in...' : 'Login'}
              </Button>
            </div>
            
            <div className="text-center text-sm">
              <span className="text-gray-600">Don't have an account? </span>
              <Link to="/auth/signup" className="text-green-600 hover:underline">
                Register
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;