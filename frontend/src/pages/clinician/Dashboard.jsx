// Dashboard.jsx
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Calendar, Users, ClipboardList, Clock, AlertCircle } from 'lucide-react';

export const ClinicianDashboard = () => {
  const todayAppointments = [
    { id: 1, time: '09:00 AM', patient: 'John Smith', type: 'Consultation', status: 'upcoming' },
    { id: 2, time: '10:30 AM', patient: 'Emily Chen', type: 'Follow-up', status: 'upcoming' },
    { id: 3, time: '02:00 PM', patient: 'Michael Brown', type: 'Check-up', status: 'upcoming' },
    { id: 4, time: '03:30 PM', patient: 'Sarah Davis', type: 'Consultation', status: 'upcoming' },
  ];

  const pendingRequests = [
    { id: 1, patient: 'Anna Wilson', type: 'Prescription Refill', submitted: '2 hours ago' },
    { id: 2, patient: 'David Lee', type: 'Medical Certificate', submitted: '5 hours ago' },
    { id: 3, patient: 'Maria Garcia', type: 'Lab Results Review', submitted: '1 day ago' },
  ];

  const stats = [
    { title: "Today's Appointments", value: '8', icon: Calendar, color: 'text-blue-600' },
    { title: 'Active Patients', value: '42', icon: Users, color: 'text-green-600' },
    { title: 'Pending Requests', value: '15', icon: ClipboardList, color: 'text-orange-600' },
    { title: 'Avg. Wait Time', value: '12m', icon: Clock, color: 'text-purple-600' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-black">Clinician Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back! Here's your overview for today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card className="bg-white" key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm">{stat.title}</CardTitle>
                <Icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl">{stat.value}</div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card className="bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Today's Schedule</CardTitle>
                <CardDescription>Your appointments for November 14, 2025</CardDescription>
              </div>
              <Button size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {todayAppointments.map((appointment) => (
                <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded text-sm">
                      {appointment.time}
                    </div>
                    <div>
                      <p className="text-sm text-gray-900">{appointment.patient}</p>
                      <p className="text-xs text-gray-500">{appointment.type}</p>
                    </div>
                  </div>
                  <Badge variant="outline">Upcoming</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pending Requests */}
        <Card className="bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle className="flex items-center gap-2">
                  Pending Requests
                  <Badge variant="destructive" className="rounded-full">3</Badge>
                </CardTitle>
                <CardDescription>Requests requiring your attention</CardDescription>
              </div>
              <Button size="sm">View All</Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingRequests.map((request) => (
                <div key={request.id} className="flex items-start gap-3 p-3 border rounded-lg hover:bg-gray-50">
                  <AlertCircle className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{request.patient}</p>
                    <p className="text-xs text-gray-600 mt-0.5">{request.type}</p>
                    <p className="text-xs text-gray-500 mt-1">{request.submitted}</p>
                  </div>
                  <Button size="sm" variant="outline">Review</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-20">
              <div className="flex flex-col items-center gap-2">
                <Users className="w-5 h-5" />
                <span className="text-sm">View Patients</span>
              </div>
            </Button>
            <Button variant="outline" className="h-20">
              <div className="flex flex-col items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span className="text-sm">Schedule</span>
              </div>
            </Button>
            <Button variant="outline" className="h-20">
              <div className="flex flex-col items-center gap-2">
                <ClipboardList className="w-5 h-5" />
                <span className="text-sm">Requests</span>
              </div>
            </Button>
            <Button variant="outline" className="h-20">
              <div className="flex flex-col items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="text-sm">History</span>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ClinicianDashboard;