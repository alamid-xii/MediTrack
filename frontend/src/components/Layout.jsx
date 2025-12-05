import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from './ui/dialog';
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  Calendar,
  ClipboardList,
  UserCircle,
  LogOut,
  Home,
  Activity,
  Upload,
  FileCheck,
  Menu,
  X,
  Shield,
  FileBadge,
  FileEdit,
  Search,
  Bell,
} from 'lucide-react';

export const Layout = ({ children }) => {
  const { user, logout, loading, isAdmin, isClinician, isPatient } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  const handleLogout = async () => {
    // Open modal confirmation instead of toast
    setLogoutDialogOpen(true);
  };

  const handleProfileClick = () => {
    navigate('/auth/profile');
    setSidebarOpen(false); // Close sidebar on mobile after navigation
  };

  const getNavItems = () => {
    if (!user) return [];

    if (isAdmin) {
      return [
        { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/admin/appointments', label: 'Appointments', icon: Calendar },
        { path: '/admin/medcerts', label: 'MedCerts', icon: FileBadge },
        { path: '/admin/manage-users', label: 'Manage Users', icon: Users },
        { path: '/admin/audit-logs', label: 'Audit Logs', icon: Shield },
        { path: '/admin/reports', label: 'Reports', icon: FileText },
        { path: '/admin/settings', label: 'Settings', icon: Settings },
      ];
    } else if (isClinician) {
      return [
        { path: '/clinician/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/clinician/patients', label: 'Patient List', icon: Users },
        { path: '/clinician/schedule', label: 'Schedule', icon: Calendar },
        { path: '/clinician/requests', label: 'Request Management', icon: ClipboardList },
        { path: '/clinician/documents', label: 'Documents', icon: FileText },
      ];
    } else if (isPatient) {
      return [
        { path: '/patient/dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { path: '/patient/appointment', label: 'Appointments', icon: Calendar },
        { path: '/patient/request-certificate', label: 'Request Certificate', icon: FileCheck },
        { path: '/patient/upload-document', label: 'Upload Document', icon: Upload },
        { path: '/patient/records', label: 'Records', icon: FileText },
      ];
    } else {
      return [];
    }
  };  const navItems = getNavItems();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-transparent bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar - FIXED: Changed lg:static to lg:fixed */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-blue-200  border-r-2 border-blue-950 
        transform transition-transform duration-300 ease-in-out 
        lg:translate-x-0 lg:fixed lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="flex-shrink-0 flex items-center justify-between h-16 px-4 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Activity className="w-8 h-8 text-blue-600" />
              <span className="text-xl font-semibold text-gray-900">MediTrack</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden "
            >
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* User Info - MADE CLICKABLE */}
          {loading ? (
            <div className="flex-shrink-0 p-4 border-b border-gray-200">
              <div className="flex items-center gap-3 animate-pulse">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            </div>
          ) : user ? (
            <div 
              className="flex-shrink-0 p-4 border-b border-gray-200 cursor-pointer hover:bg-blue-50 transition-colors "
              onClick={handleProfileClick}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <UserCircle className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{user.name}</p>
                  <p className="text-xs text-gray-500 capitalize">
                    {isAdmin ? 'Admin' : isClinician ? 'Clinician' : isPatient ? 'Patient' : 'User'}
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          {/* Navigation */}
          {user && navItems.length > 0 && (
            <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto text-lg">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <Button
                      variant={isActive ? 'default' : 'ghost'}
                      className={`w-full text-sm justify-start gap-3 transition-transform duration-300 hover:scale-110 ${
                        isActive 
                          ? 'bg-[#01377D] text-white' 
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="flex-1 text-left">{item.label}</span>
                    </Button>
                  </Link>
                );
              })}
            </nav>
          )}

          {/* Sidebar Footer */}
          <div className="flex-shrink-0 p-4 border-t border-gray-200">
            {loading ? (
              <div className="animate-pulse space-y-2">
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            ) : user ? (
              <Button
                variant="outline"
                className="w-full justify-start gap-3 text-red-600 hover:text-red-700 hover:bg-red-50"
                onClick={handleLogout}
              >
                <LogOut className="w-5 h-5" />
                Logout
              </Button>
            ) : (
              <div className="space-y-2">
                <Link to="/auth/login" onClick={() => setSidebarOpen(false)}>
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>
                <Link to="/auth/signup" onClick={() => setSidebarOpen(false)}>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

        {/* Logout Confirmation Dialog */}
        <Dialog open={logoutDialogOpen} onOpenChange={setLogoutDialogOpen}>
          <DialogContent className="max-w-md bg-white">
            <DialogHeader>
              <DialogTitle className="text-red-600">Confirm Logout</DialogTitle>
              <DialogDescription>Are you sure you want to log out of your account?</DialogDescription>
            </DialogHeader>

            <div className="mt-4 flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setLogoutDialogOpen(false)}>Cancel</Button>
              <Button
                className="bg-red-600 text-white"
                onClick={async () => {
                  try {
                    await logout();
                    setLogoutDialogOpen(false);
                    navigate('/auth/login');
                  } catch (e) {
                    // Let logout handle errors; close dialog anyway
                    setLogoutDialogOpen(false);
                  }
                }}
              >
                Logout
              </Button>
            </div>
          </DialogContent>
        </Dialog>

      {/* Main Content Area - FIXED: Added lg:ml-64 for fixed sidebar */}
      <div className="flex-1 flex flex-col min-w-0 lg:ml-64 ">
        {/* Mobile Header Only */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30 lg:hidden">
          <div className="flex items-center justify-between h-16 px-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </Button>
            
            <div className="flex items-center gap-2">
              <Activity className="w-6 h-6 text-green-600" />
              <span className="text-lg font-semibold text-gray-900">MediTrack</span>
            </div>

            {/* Mobile User Actions */}
            {user && (
              <div className="flex items-center gap-2">
                <Link to="/auth/profile">
                  <Button variant="ghost" size="sm">
                    <UserCircle className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto bg-gradient-to-b bg-white to-gray-200">
          <div className="p-4 sm:p-6 lg:p-8">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gray-200 border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 ">
            <p className="shadow-2xl shadow-amber-50 text-center text-sm text-black ">
              © 2025 MediTrack. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};