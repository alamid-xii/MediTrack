// Schedule.jsx
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

export const Schedule = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 10, 14)); // November 14, 2025

  const appointments = [
    { id: 1, date: '2025-11-14', time: '09:00 AM', patient: 'John Smith', type: 'Consultation', duration: '30 min', status: 'confirmed' },
    { id: 2, date: '2025-11-14', time: '10:30 AM', patient: 'Emily Chen', type: 'Follow-up', duration: '20 min', status: 'confirmed' },
    { id: 3, date: '2025-11-14', time: '02:00 PM', patient: 'Michael Brown', type: 'Check-up', duration: '30 min', status: 'confirmed' },
    { id: 4, date: '2025-11-14', time: '03:30 PM', patient: 'Sarah Davis', type: 'Consultation', duration: '30 min', status: 'pending' },
    { id: 5, date: '2025-11-15', time: '09:00 AM', patient: 'David Lee', type: 'Follow-up', duration: '20 min', status: 'confirmed' },
    { id: 6, date: '2025-11-15', time: '11:00 AM', patient: 'Anna Wilson', type: 'Check-up', duration: '30 min', status: 'confirmed' },
  ];

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const currentMonth = currentDate.toLocaleString('default', { month: 'long', year: 'numeric' });

  const todayAppointments = appointments.filter(apt => apt.date === '2025-11-14');
  const upcomingAppointments = appointments.filter(apt => apt.date > '2025-11-14');

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-black">Schedule</h1>
        <p className="text-gray-600 mt-2">View and manage your appointments</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <Card className="lg:col-span-2 bg-white">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <CalendarIcon className="w-5 h-5" />
                {currentMonth}
              </CardTitle>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => navigateMonth(-1)}>
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={() => navigateMonth(1)}>
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-2 mb-2">
              {weekDays.map(day => (
                <div key={day} className="text-center text-sm text-gray-600 py-2">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: 35 }, (_, i) => {
                const day = i - 3; // Adjust for November 2025 starting on Saturday
                const isCurrentMonth = day > 0 && day <= 30;
                const isToday = day === 14;
                const hasAppointments = isCurrentMonth && appointments.some(apt => {
                  const aptDay = parseInt(apt.date.split('-')[2]);
                  return aptDay === day;
                });
                
                return (
                  <div
                    key={i}
                    className={`
                      aspect-square flex items-center justify-center rounded-lg text-sm
                      ${isCurrentMonth ? 'bg-white hover:bg-gray-50 cursor-pointer' : 'bg-gray-50 text-gray-400'}
                      ${isToday ? 'bg-blue-600 text-white hover:bg-blue-700' : ''}
                      ${hasAppointments && !isToday ? 'border-2 border-blue-600' : 'border border-gray-200'}
                    `}
                  >
                    {isCurrentMonth ? day : ''}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Today's Appointments */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle>Today's Appointments</CardTitle>
            <CardDescription>Friday, November 14</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {todayAppointments.map((appointment) => (
                <div key={appointment.id} className="p-3 border rounded-lg space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm">{appointment.time}</span>
                    </div>
                    <Badge variant={appointment.status === 'confirmed' ? 'default' : 'outline'} className="text-xs">
                      {appointment.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-900">{appointment.patient}</p>
                  <p className="text-xs text-gray-600">{appointment.type} • {appointment.duration}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Upcoming Appointments */}
      <Card className="bg-white">
        <CardHeader>
          <CardTitle>Upcoming Appointments</CardTitle>
          <CardDescription>Scheduled appointments for the next 7 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingAppointments.map((appointment) => (
              <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-xs text-gray-500">
                      {new Date(appointment.date).toLocaleDateString('en-US', { weekday: 'short' })}
                    </p>
                    <p className="text-lg">{new Date(appointment.date).getDate()}</p>
                  </div>
                  <div className="h-12 w-px bg-gray-200"></div>
                  <div>
                    <p className="text-gray-900">{appointment.patient}</p>
                    <p className="text-sm text-gray-600">{appointment.type} • {appointment.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={appointment.status === 'confirmed' ? 'default' : 'outline'} className="capitalize">
                    {appointment.status}
                  </Badge>
                  <Button variant="outline" size="sm">View Details</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Schedule;