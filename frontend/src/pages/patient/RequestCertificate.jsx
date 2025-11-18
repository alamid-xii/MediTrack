// RequestCertificate.jsx
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { FileCheck, Calendar, User, Clock } from 'lucide-react';
import { toast } from 'sonner';

export const RequestCertificate = () => {
  const [certificateType, setCertificateType] = useState('');
  const [reason, setReason] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!certificateType || !reason) {
      toast.error('Please fill in all required fields');
      return;
    }
    toast.success('Certificate request submitted successfully');
    setCertificateType('');
    setReason('');
    setStartDate('');
    setEndDate('');
  };

  const previousRequests = [
    { 
      id: 1, 
      type: 'Sick Leave Certificate', 
      requestDate: '2025-11-10',
      status: 'approved',
      doctor: 'Dr. Sarah Johnson',
      dateRange: 'Nov 10-12, 2025'
    },
    { 
      id: 2, 
      type: 'Fitness Certificate', 
      requestDate: '2025-10-25',
      status: 'approved',
      doctor: 'Dr. Robert Lee',
      dateRange: 'N/A'
    },
    { 
      id: 3, 
      type: 'Medical Certificate', 
      requestDate: '2025-11-13',
      status: 'pending',
      doctor: 'Dr. Sarah Johnson',
      dateRange: 'Nov 13-15, 2025'
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900">Request Certificate</h1>
        <p className="text-gray-600 mt-2">Submit a request for medical certificates</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Request Form */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileCheck className="w-5 h-5" />
              New Certificate Request
            </CardTitle>
            <CardDescription>Fill out the form to request a medical certificate</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="type">Certificate Type *</Label>
                <Select value={certificateType} onValueChange={setCertificateType}>
                  <SelectTrigger id="type">
                    <SelectValue placeholder="Select certificate type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sick-leave">Sick Leave Certificate</SelectItem>
                    <SelectItem value="fitness">Fitness Certificate</SelectItem>
                    <SelectItem value="medical">General Medical Certificate</SelectItem>
                    <SelectItem value="vaccination">Vaccination Certificate</SelectItem>
                    <SelectItem value="clearance">Medical Clearance</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reason">Reason for Request *</Label>
                <Textarea
                  id="reason"
                  placeholder="Please describe why you need this certificate..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={4}
                  required
                />
              </div>

              {certificateType === 'sick-leave' && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </div>
                </>
              )}

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Note:</strong> Certificate requests are typically processed within 24-48 hours. 
                  You will be notified via email once your request has been reviewed.
                </p>
              </div>
              <div className='text-center'>
              <Button type="submit" className=" border-2 border-blue-600 text-blue-600 hover:bg-blue-500 hover:text-white">Submit Request</Button>
              </div>
              
            </form>
          </CardContent>
        </Card>

        {/* Previous Requests */}
        <div className="space-y-4">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle className="text-black">Request History</CardTitle>
              <CardDescription>Your previous certificate requests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {previousRequests.map((request) => (
                  <div key={request.id} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-start justify-between">
                      <h4 className="text-gray-900">{request.type}</h4>
                      <Badge 
                        variant={
                          request.status === 'approved' ? 'default' : 
                          request.status === 'pending' ? 'outline' : 
                          'destructive'
                        }
                        className="capitalize"
                      >
                        {request.status}
                      </Badge>
                    </div>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {request.doctor}
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Requested: {new Date(request.requestDate).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric',
                          year: 'numeric' 
                        })}
                      </div>
                      {request.dateRange !== 'N/A' && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          Period: {request.dateRange}
                        </div>
                      )}
                    </div>
                    {request.status === 'approved' && (
                      <Button variant="outline" size="sm" className="w-full mt-2 border-green-600 text-green-600 hover:bg-green-50">
                        Download Certificate
                      </Button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardHeader>
              <CardTitle className="text-green-900 text-base">Types of Certificates</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-green-900">
                <li><strong>Sick Leave:</strong> For work or school absences due to illness</li>
                <li><strong>Fitness:</strong> Confirms ability to participate in activities</li>
                <li><strong>Medical:</strong> General health status documentation</li>
                <li><strong>Vaccination:</strong> Proof of immunization</li>
                <li><strong>Clearance:</strong> Medical approval for specific purposes</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default RequestCertificate;