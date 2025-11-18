// Dashboard.jsx
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Users, FileText, Activity, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

export const AdminDashboard = () => {
  const stats = [
    { title: 'Total Users', value: '2,845', change: '+12%', icon: Users, color: 'text-blue-600' },
    { title: 'Active Sessions', value: '1,234', change: '+5%', icon: Activity, color: 'text-green-600' },
    { title: 'Reports Generated', value: '456', change: '+18%', icon: FileText, color: 'text-purple-600' },
    { title: 'System Health', value: '99.8%', change: '+0.2%', icon: TrendingUp, color: 'text-orange-600' },
  ];

  const recentActivity = [
    { id: 1, type: 'user', message: 'New user registered: Dr. Sarah Johnson', time: '5 min ago', status: 'success' },
    { id: 2, type: 'report', message: 'Monthly analytics report generated', time: '15 min ago', status: 'success' },
    { id: 3, type: 'alert', message: 'System backup completed successfully', time: '1 hour ago', status: 'success' },
    { id: 4, type: 'user', message: 'User permissions updated for 5 accounts', time: '2 hours ago', status: 'info' },
    { id: 5, type: 'alert', message: 'Database optimization scheduled', time: '3 hours ago', status: 'warning' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">System overview and management</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm">{stat.title}</CardTitle>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl">{stat.value}</div>
                <p className="text-xs text-green-600 mt-1">{stat.change} from last month</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest system events and updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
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
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
            <CardDescription>User distribution by role</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Patients</span>
                  <span className="text-sm">2,450 (86%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: '86%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Clinicians</span>
                  <span className="text-sm">345 (12%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: '12%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Administrators</span>
                  <span className="text-sm">50 (2%)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-600 h-2 rounded-full" style={{ width: '2%' }}></div>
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