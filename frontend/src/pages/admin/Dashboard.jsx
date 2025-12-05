// Dashboard.jsx
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Users, FileText, Activity, TrendingUp, AlertCircle, CheckCircle, Calendar, Clock } from 'lucide-react';
import { getAdminStats } from '../../api/AdminDashboard';
import { toast } from 'sonner';

export const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const response = await getAdminStats();
      const data = response.data.data;
      setStats(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError('Failed to load dashboard data');
      toast.error('Failed to load dashboard statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#009DD1]"></div>
          <p className="text-[#01377D]">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-red-600">{error || 'No data available'}</p>
        </div>
      </div>
    );
  }

  const statCards = [
    { 
      title: 'Total Users', 
      value: stats.stats.totalUsers.toLocaleString(), 
      change: `${stats.stats.userGrowth > 0 ? '+' : ''}${stats.stats.userGrowth}%`, 
      icon: Users, 
      color: 'text-blue-600',
      positive: stats.stats.userGrowth >= 0
    },
    { 
      title: 'Today\'s Appointments', 
      value: stats.stats.todayAppointments.toLocaleString(), 
      change: `${stats.stats.totalAppointments} total`, 
      icon: Calendar, 
      color: 'text-green-600'
    },
    { 
      title: 'Pending MedCerts', 
      value: stats.stats.pendingMedCerts.toLocaleString(), 
      change: 'Awaiting review', 
      icon: FileText, 
      color: 'text-orange-600'
    },
    { 
      title: 'Completed Appointments', 
      value: stats.stats.completedAppointments.toLocaleString(), 
      change: 'All time', 
      icon: CheckCircle, 
      color: 'text-purple-600'
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#01377D]">Admin Dashboard</h1>
        <p className="text-[#009DD1] mt-2">System overview and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 ">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="border-[#97E7F5] shadow-sm bg-white">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm text-[#01377D] font-semibold">{stat.title}</CardTitle>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl text-[#01377D] font-bold">{stat.value}</div>
                <p className={`text-xs mt-1 ${stat.positive === false ? 'text-red-600' : 'text-green-600'}`}>
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-[#01377D]">Recent Activity</CardTitle>
            <CardDescription className="text-[#009DD1]">Latest system events and updates</CardDescription>
          </CardHeader>
          <CardContent>
            {stats.recentActivity && stats.recentActivity.length > 0 ? (
              <div className="space-y-4">
                {stats.recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-0">
                    {activity.status === 'success' && <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />}
                    {activity.status === 'warning' && <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />}
                    {activity.status === 'info' && <Activity className="w-5 h-5 text-blue-600 mt-0.5" />}
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500 text-center py-4">No recent activity</p>
            )}
          </CardContent>
        </Card>

        {/* User Distribution */}
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader>
            <CardTitle className="text-[#01377D]">User Distribution</CardTitle>
            <CardDescription className="text-[#009DD1]">Active users by role</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Patients</span>
                  <span className="text-sm font-semibold text-[#01377D]">
                    {stats.userDistribution.patients} ({Math.round((stats.userDistribution.patients / stats.stats.totalUsers) * 100)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all" 
                    style={{ width: `${(stats.userDistribution.patients / stats.stats.totalUsers) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Clinicians</span>
                  <span className="text-sm font-semibold text-[#01377D]">
                    {stats.userDistribution.clinicians} ({Math.round((stats.userDistribution.clinicians / stats.stats.totalUsers) * 100)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-green-600 h-2 rounded-full transition-all" 
                    style={{ width: `${(stats.userDistribution.clinicians / stats.stats.totalUsers) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Administrators</span>
                  <span className="text-sm font-semibold text-[#01377D]">
                    {stats.userDistribution.admins} ({Math.round((stats.userDistribution.admins / stats.stats.totalUsers) * 100)}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-600 h-2 rounded-full transition-all" 
                    style={{ width: `${(stats.userDistribution.admins / stats.stats.totalUsers) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;