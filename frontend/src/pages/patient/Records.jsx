// Records.jsx
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Input } from '../../components/ui/input';
import { FileText, Download, Search, Calendar, User, Pill, TestTube } from 'lucide-react';

export const Records = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const medicalRecords = [
    { 
      id: 1, 
      title: 'Annual Physical Examination', 
      date: '2025-10-28', 
      doctor: 'Dr. Sarah Johnson',
      type: 'examination',
      category: 'General'
    },
    { 
      id: 2, 
      title: 'Blood Work Results', 
      date: '2025-10-15', 
      doctor: 'Dr. Sarah Johnson',
      type: 'lab',
      category: 'Laboratory'
    },
    { 
      id: 3, 
      title: 'Cardiology Consultation', 
      date: '2025-09-20', 
      doctor: 'Dr. Robert Lee',
      type: 'consultation',
      category: 'Specialist'
    },
    { 
      id: 4, 
      title: 'Chest X-Ray Report', 
      date: '2025-09-18', 
      doctor: 'Dr. Michael Chen',
      type: 'imaging',
      category: 'Imaging'
    },
  ];

  const prescriptions = [
    { 
      id: 1, 
      medication: 'Lisinopril 10mg', 
      prescribedBy: 'Dr. Sarah Johnson',
      date: '2025-10-28',
      dosage: '1 tablet daily',
      refills: 3,
      status: 'active'
    },
    { 
      id: 2, 
      medication: 'Metformin 500mg', 
      prescribedBy: 'Dr. Sarah Johnson',
      date: '2025-09-15',
      dosage: '1 tablet twice daily',
      refills: 2,
      status: 'active'
    },
    { 
      id: 3, 
      medication: 'Amoxicillin 500mg', 
      prescribedBy: 'Dr. Michael Chen',
      date: '2025-08-10',
      dosage: '1 tablet 3 times daily',
      refills: 0,
      status: 'expired'
    },
  ];

  const labResults = [
    { id: 1, test: 'Complete Blood Count', date: '2025-10-15', status: 'normal', doctor: 'Dr. Sarah Johnson' },
    { id: 2, test: 'Lipid Panel', date: '2025-10-15', status: 'normal', doctor: 'Dr. Sarah Johnson' },
    { id: 3, test: 'Thyroid Function', date: '2025-08-20', status: 'normal', doctor: 'Dr. Emily Wong' },
    { id: 4, test: 'Blood Glucose', date: '2025-10-15', status: 'attention', doctor: 'Dr. Sarah Johnson' },
  ];

  const filteredRecords = medicalRecords.filter(record =>
    record.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.doctor.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRecordIcon = (type) => {
    switch (type) {
      case 'lab':
        return <TestTube className="w-5 h-5 text-purple-600" />;
      case 'prescription':
        return <Pill className="w-5 h-5 text-blue-600" />;
      default:
        return <FileText className="w-5 h-5 text-green-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-black">Medical Records</h1>
        <p className="text-gray-600 mt-2">View and manage your medical history</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 " />
        <Input
          placeholder="Search records..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-white"
        />
      </div>

      <Tabs defaultValue="all" className="space-y-6 ">
        <TabsList className="bg-white">
          <TabsTrigger value="all">All Records</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="labs">Lab Results</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredRecords.map((record) => (
            <Card key={record.id} className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="mt-1">
                      {getRecordIcon(record.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{record.title}</h3>
                      <div className="flex flex-col gap-1 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {record.doctor}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(record.date).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric' 
                          })}
                        </div>
                      </div>
                      <Badge variant="outline" className="mt-2">{record.category}</Badge>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="prescriptions" className="space-y-4">
          {prescriptions.map((prescription) => (
            <Card key={prescription.id} className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Pill className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{prescription.medication}</h3>
                      <p className="text-sm text-gray-600 mb-2">{prescription.dosage}</p>
                      <div className="flex flex-col gap-1 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Prescribed by {prescription.prescribedBy}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(prescription.date).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric' 
                          })}
                        </div>
                        <p className="mt-1">Refills remaining: {prescription.refills}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant={prescription.status === 'active' ? 'default' : 'secondary'} className="capitalize">
                      {prescription.status}
                    </Badge>
                    {prescription.status === 'active' && (
                      <Button variant="outline" size="sm" className="mt-2">Request Refill</Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="labs" className="space-y-4">
          {labResults.map((lab) => (
            <Card key={lab.id} className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="bg-purple-100 p-3 rounded-lg">
                      <TestTube className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-1">{lab.test}</h3>
                      <div className="flex flex-col gap-1 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4" />
                          Ordered by {lab.doctor}
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {new Date(lab.date).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric',
                            year: 'numeric' 
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge 
                      variant={lab.status === 'normal' ? 'default' : 'destructive'} 
                      className="capitalize"
                    >
                      {lab.status === 'normal' ? 'Normal' : 'Needs Attention'}
                    </Badge>
                    <Button variant="outline" size="sm" className="mt-2">View Results</Button>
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

export default Records;