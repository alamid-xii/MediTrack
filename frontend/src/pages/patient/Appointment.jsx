// Appointment.jsx
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Calendar, Clock, Plus, MapPin } from 'lucide-react';
import { toast } from 'sonner';

export const Appointment = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const upcomingAppointments = [
    { 
      id: 1, 
      date: '2025-11-20', 
      time: '10:00 AM', 
      doctor: 'Dr. Sarah Johnson', 
      specialty: 'General Practice',
      type: 'Follow-up Consultation',
      location: 'Main Clinic - Room 203',
      status: 'confirmed'
    },
    { 
      id: 2, 
      date: '2025-11-25', 
      time: '02:30 PM', 
      doctor: 'Dr. Robert Lee', 
      specialty: 'Cardiology',
      type: 'Annual Check-up',
      location: 'Heart Center - 2nd Floor',
      status: 'confirmed'
    },
  ];

  const pastAppointments = [
    { 
      id: 3, 
      date: '2025-10-28', 
      time: '09:00 AM', 
      doctor: 'Dr. Sarah Johnson', 
      specialty: 'General Practice',
      type: 'Regular Check-up',
      location: 'Main Clinic - Room 203',
      status: 'completed'
    },
    { 
      id: 4, 
      date: '2025-09-15', 
      time: '03:00 PM', 
      doctor: 'Dr. Michael Chen', 
      specialty: 'Dermatology',
      type: 'Skin Consultation',
      location: 'Dermatology Wing',
      status: 'completed'
    },
  ];

  const doctors = [
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'General Practice' },
    { id: 2, name: 'Dr. Robert Lee', specialty: 'Cardiology' },
    { id: 3, name: 'Dr. Michael Chen', specialty: 'Dermatology' },
    { id: 4, name: 'Dr. Emily Wong', specialty: 'Pediatrics' },
  ];

  const availableDates = [
    '2025-11-18',
    '2025-11-19',
    '2025-11-20',
    '2025-11-21',
    '2025-11-22',
  ];

  const availableTimes = [
    '09:00 AM', '10:00 AM', '11:00 AM',
    '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleBookAppointment = () => {
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Appointment booked successfully!');
    setDialogOpen(false);
    setSelectedDoctor('');
    setSelectedDate('');
    setSelectedTime('');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl text-gray-900">Appointments</h1>
          <p className="text-gray-600 mt-2">Schedule and manage your appointments</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2 bg-white shadow shadow-green-500">
              <Plus className="w-4 h-4" />
              Book Appointment
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md bg-white">
            <DialogHeader>
              <DialogTitle>Book New Appointment</DialogTitle>
              <DialogDescription>Schedule an appointment with a healthcare provider</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 ">
              <div className="space-y-2">
                <Label htmlFor="doctor">Select Doctor</Label>
                <Select value={selectedDoctor} onValueChange={setSelectedDoctor}>
                  <SelectTrigger id="doctor">
                    <SelectValue placeholder="Choose a doctor" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.name}>
                        {doctor.name} - {doctor.specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="date">Select Date</Label>
                <Select value={selectedDate} onValueChange={setSelectedDate}>
                  <SelectTrigger id="date">
                    <SelectValue placeholder="Choose a date" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDates.map((date) => (
                      <SelectItem key={date} value={date}>
                        {new Date(date).toLocaleDateString('en-US', { 
                          weekday: 'short',
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric' 
                        })}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Select Time</Label>
                <Select value={selectedTime} onValueChange={setSelectedTime}>
                  <SelectTrigger id="time">
                    <SelectValue placeholder="Choose a time" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableTimes.map((time) => (
                      <SelectItem key={time} value={time}>{time}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Visit (Optional)</Label>
                <Textarea id="reason" placeholder="Describe your symptoms or reason for visit..." />
              </div>
              <div className="text-center">
                    <Button onClick={handleBookAppointment} className="border-2 border-green-600 bg-white text-green-600 hover:bg-green-700 hover:text-white">
                Confirm Booking
              </Button>
              </div>
              
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-6  ">
        <TabsList >
          <TabsTrigger className="bg-white shadow-2xs shadow-gray-500" value="upcoming">Upcoming ({upcomingAppointments.length})</TabsTrigger>
          <TabsTrigger className="bg-white shadow-2xs shadow-gray-500"  value="past">Past ({pastAppointments.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingAppointments.map((appointment) => (
            <Card key={appointment.id}>
              <CardContent className="pt-6 bg-white rounded-lg shadow-sm border-shadow-sm">
                <div className="flex items-start justify-between ">
                  <div className="flex gap-4 flex-1">
                    <div className="bg-blue-100 p-4 rounded-lg">
                      <Calendar className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-2">{appointment.doctor}</h3>
                      <p className="text-sm text-gray-600 mb-1">{appointment.specialty} • {appointment.type}</p>
                      <div className="flex flex-col gap-1 mt-3 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {new Date(appointment.date).toLocaleDateString('en-US', { 
                            weekday: 'long',
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric' 
                          })} at {appointment.time}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {appointment.location}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className="capitalize">{appointment.status}</Badge>
                    <div className="flex gap-2 mt-2">
                      <Button variant="outline" size="sm">Reschedule</Button>
                      <Button variant="ghost" size="sm">Cancel</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastAppointments.map((appointment) => (
            <Card key={appointment.id}>
              <CardContent className="pt-6 bg-white rounded-lg shadow-sm border-shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="bg-gray-100 p-4 rounded-lg">
                      <Calendar className="w-8 h-8 text-gray-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-2">{appointment.doctor}</h3>
                      <p className="text-sm text-gray-600 mb-1">{appointment.specialty} • {appointment.type}</p>
                      <div className="flex flex-col gap-1 mt-3 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {new Date(appointment.date).toLocaleDateString('en-US', { 
                            weekday: 'long',
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric' 
                          })} at {appointment.time}
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {appointment.location}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant="outline" className="capitalize">{appointment.status}</Badge>
                    <Button variant="outline" size="sm" className="mt-2">View Notes</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Appointment;