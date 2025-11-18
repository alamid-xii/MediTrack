// PatientList.jsx
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Search, Eye, FileText, Calendar } from 'lucide-react';

export const PatientList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  
  const patients = [
    { id: 1, name: 'John Smith', age: 45, gender: 'Male', lastVisit: '2025-11-10', nextAppointment: '2025-11-20', status: 'active' },
    { id: 2, name: 'Emily Chen', age: 32, gender: 'Female', lastVisit: '2025-11-12', nextAppointment: '2025-11-18', status: 'active' },
    { id: 3, name: 'Michael Brown', age: 58, gender: 'Male', lastVisit: '2025-10-28', nextAppointment: '2025-11-25', status: 'active' },
    { id: 4, name: 'Sarah Davis', age: 29, gender: 'Female', lastVisit: '2025-11-08', nextAppointment: null, status: 'inactive' },
    { id: 5, name: 'David Lee', age: 41, gender: 'Male', lastVisit: '2025-11-11', nextAppointment: '2025-11-22', status: 'active' },
    { id: 6, name: 'Anna Wilson', age: 36, gender: 'Female', lastVisit: '2025-11-13', nextAppointment: '2025-11-19', status: 'active' },
  ];

  const filteredPatients = patients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-black">Patient List</h1>
        <p className="text-gray-600 mt-2">View and manage your assigned patients</p>
      </div>

      <Card className="bg-white">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search patients by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>Add Patient</Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table className="bg-white">
            <TableHeader>
              <TableRow>
                <TableHead>Patient Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Gender</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead>Next Appointment</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell>{patient.name}</TableCell>
                  <TableCell>{patient.age}</TableCell>
                  <TableCell>{patient.gender}</TableCell>
                  <TableCell>{patient.lastVisit}</TableCell>
                  <TableCell>{patient.nextAppointment || 'Not scheduled'}</TableCell>
                  <TableCell>
                    <Badge variant={patient.status === 'active' ? 'default' : 'secondary'} className="capitalize">
                      {patient.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Patient Details: {patient.name}</DialogTitle>
                            <DialogDescription>Complete patient information</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm text-gray-500">Patient ID</p>
                                <p className="text-gray-900">PT-{patient.id.toString().padStart(5, '0')}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Age</p>
                                <p className="text-gray-900">{patient.age} years</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Gender</p>
                                <p className="text-gray-900">{patient.gender}</p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-500">Last Visit</p>
                                <p className="text-gray-900">{patient.lastVisit}</p>
                              </div>
                            </div>
                            <div>
                              <h4 className="text-sm mb-2">Recent Medical History</h4>
                              <div className="space-y-2 text-sm text-gray-600">
                                <p>• Annual checkup completed - {patient.lastVisit}</p>
                                <p>• Blood work ordered and reviewed</p>
                                <p>• Prescription updated for ongoing condition</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" className="flex items-center gap-2">
                                <FileText className="w-4 h-4" />
                                View Records
                              </Button>
                              <Button size="sm" variant="outline" className="flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                Schedule Appointment
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button variant="ghost" size="sm">
                        <FileText className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default PatientList;