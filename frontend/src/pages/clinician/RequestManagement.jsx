// RequestManagement.jsx
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { Textarea } from '../../components/ui/textarea';
import { ClipboardList, FileText, Pill, CheckCircle, XCircle } from 'lucide-react';
import { toast } from 'sonner';

export const RequestManagement = () => {
  const [requests, setRequests] = useState([
    { id: 1, patient: 'John Smith', type: 'Prescription Refill', medication: 'Lisinopril 10mg', submitted: '2025-11-14 08:30', status: 'pending', priority: 'normal' },
    { id: 2, patient: 'Emily Chen', type: 'Medical Certificate', reason: 'Sick leave for 3 days', submitted: '2025-11-14 09:15', status: 'pending', priority: 'high' },
    { id: 3, patient: 'Michael Brown', type: 'Lab Results Review', details: 'Blood work results', submitted: '2025-11-13 16:20', status: 'pending', priority: 'normal' },
    { id: 4, patient: 'Sarah Davis', type: 'Prescription Refill', medication: 'Metformin 500mg', submitted: '2025-11-13 14:45', status: 'approved', priority: 'normal' },
    { id: 5, patient: 'David Lee', type: 'Medical Certificate', reason: 'Work clearance', submitted: '2025-11-12 11:30', status: 'approved', priority: 'normal' },
  ]);

  const handleApprove = (id) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: 'approved' } : req
    ));
    toast.success('Request approved successfully');
  };

  const handleDeny = (id) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: 'denied' } : req
    ));
    toast.success('Request denied');
  };

  const pendingRequests = requests.filter(r => r.status === 'pending');
  const completedRequests = requests.filter(r => r.status !== 'pending');

  const getRequestIcon = (type) => {
    switch (type) {
      case 'Prescription Refill':
        return <Pill className="w-5 h-5 text-blue-600" />;
      case 'Medical Certificate':
        return <FileText className="w-5 h-5 text-green-600" />;
      default:
        return <ClipboardList className="w-5 h-5 text-purple-600" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900">Request Management</h1>
        <p className="text-gray-600 mt-2">Review and manage patient requests</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Pending Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">{pendingRequests.length}</div>
            <p className="text-xs text-gray-500 mt-1">Awaiting review</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Approved Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">12</div>
            <p className="text-xs text-gray-500 mt-1">Processed requests</p>
          </CardContent>
        </Card>
        <Card className="bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Average Response Time</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl">2.5h</div>
            <p className="text-xs text-gray-500 mt-1">Current average</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList>
          <TabsTrigger value="pending" className="bg-white">
            Pending ({pendingRequests.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="bg-white">
            Completed ({completedRequests.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingRequests.map((request) => (
            <Card className="bg-white" key={request.id}>
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="mt-1">
                      {getRequestIcon(request.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-gray-900">{request.patient}</h3>
                        {request.priority === 'high' && (
                          <Badge variant="destructive" className="text-xs">High Priority</Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-1">{request.type}</p>
                      <p className="text-sm text-gray-500">
                        {request.medication || request.reason || request.details}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">Submitted: {request.submitted}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">Review</Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Request Details</DialogTitle>
                          <DialogDescription>Review and respond to this request</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Patient</p>
                            <p className="text-gray-900">{request.patient}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Request Type</p>
                            <p className="text-gray-900">{request.type}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-1">Details</p>
                            <p className="text-gray-900">
                              {request.medication || request.reason || request.details}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500 mb-2">Notes (Optional)</p>
                            <Textarea placeholder="Add any notes or comments..." />
                          </div>
                          <div className="flex gap-2">
                            <Button className="flex-1 flex items-center gap-2" onClick={() => handleApprove(request.id)}>
                              <CheckCircle className="w-4 h-4" />
                              Approve
                            </Button>
                            <Button variant="destructive" className="flex-1 flex items-center gap-2" onClick={() => handleDeny(request.id)}>
                              <XCircle className="w-4 h-4" />
                              Deny
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4 ">
          {completedRequests.map((request) => (
            <Card key={request.id} className="bg-white">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex gap-4 flex-1">
                    <div className="mt-1">
                      {getRequestIcon(request.type)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 mb-2">{request.patient}</h3>
                      <p className="text-sm text-gray-600 mb-1">{request.type}</p>
                      <p className="text-sm text-gray-500">
                        {request.medication || request.reason || request.details}
                      </p>
                      <p className="text-xs text-gray-400 mt-2">Submitted: {request.submitted}</p>
                    </div>
                  </div>
                  <Badge variant={request.status === 'approved' ? 'default' : 'destructive'} className="capitalize">
                    {request.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RequestManagement;