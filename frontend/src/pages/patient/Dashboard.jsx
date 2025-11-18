// Dashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Calendar, FileText, Upload, FileCheck, Clock, Activity } from 'lucide-react';

export const PatientDashboard = () => {
  const upcomingAppointments = [
    { id: 1, date: '2025-11-20', time: '10:00 AM', doctor: 'Dr. Sarah Johnson', type: 'Follow-up Consultation' },
    { id: 2, date: '2025-11-25', time: '02:30 PM', doctor: 'Dr. Robert Lee', type: 'Annual Check-up' },
  ];

  const recentActivity = [
    { id: 1, type: 'document', message: 'Lab results uploaded', date: '2025-11-12' },
    { id: 2, type: 'appointment', message: 'Appointment confirmed with Dr. Johnson', date: '2025-11-10' },
    { id: 3, type: 'certificate', message: 'Medical certificate approved', date: '2025-11-08' },
  ];

  const quickActions = [
    { icon: Calendar, label: 'Book Appointment', link: '/patient/appointment', color: 'text-blue-600' },
    { icon: FileText, label: 'View Records', link: '/patient/records', color: 'text-green-600' },
    { icon: Upload, label: 'Upload Document', link: '/patient/upload-document', color: 'text-purple-600' },
    { icon: FileCheck, label: 'Request Certificate', link: '/patient/request-certificate', color: 'text-orange-600' },
  ];

  return (
    <div className="space-y-6 ">
      <div>
        <h1 className="text-3xl text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's your health overview.</p>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 ">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link key={action.label} to={action.link}>
              <Card className="hover:shadow-lg shadow-green-600 transition-shadow cursor-pointer bg-white">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center gap-3">
                    <Icon className={`w-10 h-10 ${action.color}`} />
                    <span className="text-sm">{action.label}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upcoming Appointments */}
        <Card className="bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Upcoming Appointments</CardTitle>
              <Link to="/patient/appointment">
                <Button size="sm" variant="outline">View All</Button>
              </Link>
            </div>
            <CardDescription>Your scheduled appointments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-gray-50">
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-900 mb-1">{appointment.doctor}</p>
                    <p className="text-sm text-gray-600">{appointment.type}</p>
                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                      <Clock className="w-4 h-4" />
                      {new Date(appointment.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric' 
                      })} at {appointment.time}
                    </div>
                  </div>
                  <Badge>Confirmed</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your latest health records updates</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                  <Activity className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(activity.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Health Summary */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Health Summary</CardTitle>
          <CardDescription>Your current health metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-gray-500 mb-1">Blood Pressure</p>
              <p className="text-2xl text-gray-900">120/80</p>
              <p className="text-xs text-green-600 mt-1">Normal</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Heart Rate</p>
              <p className="text-2xl text-gray-900">72 bpm</p>
              <p className="text-xs text-green-600 mt-1">Normal</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Weight</p>
              <p className="text-2xl text-gray-900">165 lbs</p>
              <p className="text-xs text-gray-600 mt-1">Updated Nov 10</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 mb-1">Last Check-up</p>
              <p className="text-2xl text-gray-900">Oct 28</p>
              <p className="text-xs text-gray-600 mt-1">2025</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientDashboard;