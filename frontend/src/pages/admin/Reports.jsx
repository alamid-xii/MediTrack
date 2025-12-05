// Reports.jsx
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Download, Calendar, TrendingUp, Loader2 } from 'lucide-react';
import { getAdminStats, getAppointmentStats } from '../../api/AdminDashboard';
import { toast } from 'sonner';

export const Reports = () => {
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('6');
  const [userGrowthData, setUserGrowthData] = useState([]);
  const [appointmentData, setAppointmentData] = useState([]);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    loadReportsData();
  }, [period]);

  const loadReportsData = async () => {
    try {
      setLoading(true);
      const [statsResponse, appointmentsResponse] = await Promise.all([
        getAdminStats(),
        getAppointmentStats(parseInt(period))
      ]);

      const statsData = statsResponse.data.data;
      const appointmentsData = appointmentsResponse.data.data;

      setStats(statsData.stats);
      setUserGrowthData(statsData.monthlyGrowth || []);
      setAppointmentData(appointmentsData || []);
    } catch (err) {
      console.error('Failed to load reports data:', err);
      toast.error('Failed to load reports data');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    toast.info('Export functionality coming soon');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-12 h-12 animate-spin text-[#009DD1]" />
          <p className="text-[#01377D]">Loading reports...</p>
        </div>
      </div>
    );
  }

  const completionRate = stats?.totalAppointments > 0 
    ? ((stats.completedAppointments / stats.totalAppointments) * 100).toFixed(1)
    : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#01377D]">Reports & Analytics</h1>
          <p className="text-[#009DD1] mt-2">View application analytics and data insights</p>
        </div>
        <div className="flex gap-2">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-48 bg-white border-[#97E7F5] text-[#26B170] hover:bg-green-50 focus:border-[#009DD1] focus:ring-[#009DD1]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white border-[#97E7F5] text-[#26B170]">
              <SelectItem value="3">Last 3 Months</SelectItem>
              <SelectItem value="6">Last 6 Months</SelectItem>
              <SelectItem value="12">Last Year</SelectItem>
            </SelectContent>
          </Select>
          <Button onClick={handleExport} variant="outline" className="flex items-center gap-2 bg-white border-[#97E7F5] text-[#009DD1] hover:bg-blue-50">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      {stats && (
        <div className="grid md:grid-cols-4 gap-4">
          <Card className="border-[#97E7F5] shadow-sm bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-[#01377D]">Total Users</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-[#01377D] font-bold">{stats.totalUsers?.toLocaleString()}</div>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3" />
                +{stats.userGrowth}% vs last period
              </p>
            </CardContent>
          </Card>
          <Card className="border-[#97E7F5] shadow-sm bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-[#01377D]">Total Appointments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-[#01377D] font-bold">{stats.totalAppointments?.toLocaleString()}</div>
              <p className="text-xs text-gray-600 mt-1">All time</p>
            </CardContent>
          </Card>
          <Card className="border-[#97E7F5] shadow-sm bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-[#01377D]">Completion Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-[#01377D] font-bold">{completionRate}%</div>
              <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                {stats.completedAppointments} completed
              </p>
            </CardContent>
          </Card>
          <Card className="border-[#97E7F5] shadow-sm bg-white">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-[#01377D]">Pending MedCerts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl text-[#01377D] font-bold">{stats.pendingMedCerts?.toLocaleString()}</div>
              <p className="text-xs text-orange-600 mt-1">Awaiting review</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* User Growth Chart */}
      <Card className="border-[#97E7F5] shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-[#01377D]">User Growth</CardTitle>
          <CardDescription className="text-[#009DD1]">Monthly user registration by role</CardDescription>
        </CardHeader>
        <CardContent>
          {userGrowthData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="patients" fill="#3b82f6" name="Patients" />
                <Bar dataKey="clinicians" fill="#10b981" name="Clinicians" />
                <Bar dataKey="admins" fill="#8b5cf6" name="Admins" />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center py-8 text-gray-500">No user growth data available</p>
          )}
        </CardContent>
      </Card>

      {/* Appointment Trends */}
      <Card className="border-[#97E7F5] shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-[#01377D]">Appointment Trends</CardTitle>
          <CardDescription className="text-[#009DD1]">Monthly appointment statistics</CardDescription>
        </CardHeader>
        <CardContent>
          {appointmentData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={appointmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="#10b981" name="Completed" />
                <Line type="monotone" dataKey="cancelled" stroke="#ef4444" name="Cancelled" />
                <Line type="monotone" dataKey="pending" stroke="#f59e0b" name="Pending" />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <p className="text-center py-8 text-gray-500">No appointment data available</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Reports;