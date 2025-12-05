// Admin Appointments Overview
import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Calendar, Search, Filter, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { getAllAppointments } from '../../api/AdminDashboard';
import { toast } from 'sonner';
import { format } from 'date-fns';

export const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const STATUS_OPTIONS = useMemo(() => ([
    { value: 'all', label: 'All Statuses' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'confirmed', label: 'Confirmed' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'no_show', label: 'No-show' },
  ]), []);

  useEffect(() => {
    loadAppointments();
  }, [currentPage, statusFilter]);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        ...(statusFilter !== 'all' && { status: statusFilter })
      };
      const response = await getAllAppointments(params);
      const payload = response?.data;
      const rows = Array.isArray(payload?.data) ? payload.data : [];

      setAppointments(rows);
      setTotalPages(payload?.last_page || 1);
      setTotalCount(payload?.total ?? rows.length);
    } catch (err) {
      console.error('Failed to load appointments:', err);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const statusCounts = useMemo(() => {
    return appointments.reduce((acc, appointment) => {
      const key = (appointment?.status || '').toLowerCase();
      if (!key) return acc;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});
  }, [appointments]);

  const getStatusBadgeVariant = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'scheduled':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'in_progress':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'no_show':
        return 'bg-gray-200 text-gray-700 border-gray-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const formatStatus = (status) => {
    const key = (status || '').toLowerCase();
    switch (key) {
      case 'scheduled':
        return 'Scheduled';
      case 'confirmed':
        return 'Confirmed';
      case 'in_progress':
        return 'In Progress';
      case 'completed':
        return 'Completed';
      case 'cancelled':
        return 'Cancelled';
      case 'rejected':
        return 'Rejected';
      case 'no_show':
        return 'No-show';
      default:
        return status || 'Unknown';
    }
  };

  const resolveAppointmentType = (apt) => {
    if (!apt) return '';
    const related = apt.appointment_type || apt.appointmentType;
    if (related && typeof related === 'object') {
      return related.name || '';
    }
    if (typeof apt.appointment_type === 'string') {
      return apt.appointment_type;
    }
    if (typeof apt.type === 'string') {
      return apt.type;
    }
    return '';
  };

  const getStartDate = (apt) => (apt?.start_time ? new Date(apt.start_time) : null);
  const getEndDate = (apt) => (apt?.end_time ? new Date(apt.end_time) : null);

  const filteredAppointments = appointments.filter((apt) => {
    const query = searchTerm.toLowerCase();
    const name = apt.patient?.user?.name?.toLowerCase() || '';
    const email = apt.patient?.user?.email?.toLowerCase() || '';
    const type = resolveAppointmentType(apt)?.toLowerCase() || '';

    return name.includes(query) || email.includes(query) || type.includes(query);
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#01377D]">Appointments Overview</h1>
          <p className="text-[#009DD1] mt-2">Monitor all appointments across the system</p>
        </div>
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#009DD1]" />
          <span className="text-sm text-[#01377D]">{format(new Date(), 'PPP')}</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-[#01377D] font-bold">
              {totalCount}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-yellow-600 font-bold">
              {statusCounts['scheduled'] || 0}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600 font-bold">
              {statusCounts['completed'] || 0}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Cancelled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600 font-bold">
              {statusCounts['cancelled'] || 0}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="border-[#97E7F5] shadow-sm bg-white">
        <CardContent className="pt-6">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by patient name, email, or type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]"
              />
            </div>
            <Select value={statusFilter} onValueChange={handleStatusChange}>
              <SelectTrigger className="w-48 bg-white border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#97E7F5]">
                {STATUS_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Appointments Table */}
      <Card className="border-[#97E7F5] shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-[#01377D]">All Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-12 h-12 animate-spin text-[#009DD1]" />
                <p className="text-[#01377D]">Loading appointments...</p>
              </div>
            </div>
          ) : filteredAppointments.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No appointments found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-[#01377D]">ID</TableHead>
                      <TableHead className="text-[#01377D]">Patient</TableHead>
                      <TableHead className="text-[#01377D]">Type</TableHead>
                      <TableHead className="text-[#01377D]">Date & Time</TableHead>
                      <TableHead className="text-[#01377D]">Status</TableHead>
                      <TableHead className="text-[#01377D]">Created</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredAppointments.map((appointment) => {
                      const startDate = getStartDate(appointment);
                      const endDate = getEndDate(appointment);

                      return (
                        <TableRow key={appointment.id}>
                        <TableCell className="font-medium text-[#01377D]">
                          #{appointment.id}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-[#01377D]">
                              {appointment.patient?.user?.name || 'N/A'}
                            </p>
                            <p className="text-sm text-gray-500">
                              {appointment.patient?.user?.email || 'N/A'}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="text-[#01377D]">
                          {resolveAppointmentType(appointment) || 'N/A'}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="text-[#01377D]">
                              {startDate ? format(startDate, 'PPP') : 'N/A'}
                            </p>
                            <p className="text-sm text-gray-500">
                              {startDate ? format(startDate, 'h:mm a') : 'N/A'}
                              {endDate ? ` – ${format(endDate, 'h:mm a')}` : ''}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={getStatusBadgeVariant(appointment.status)}
                          >
                            {formatStatus(appointment.status)}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-500 text-sm">
                          {appointment.created_at 
                            ? format(new Date(appointment.created_at), 'PP')
                            : 'N/A'}
                        </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6 pt-6 border-t border-[#97E7F5]">
                  <p className="text-sm text-gray-500">
                    Page {currentPage} of {totalPages}
                  </p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="bg-white border-[#97E7F5] text-[#009DD1] hover:bg-blue-50 disabled:opacity-50"
                    >
                      <ChevronLeft className="w-4 h-4 mr-1" />
                      Previous
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="bg-white border-[#97E7F5] text-[#009DD1] hover:bg-blue-50 disabled:opacity-50"
                    >
                      Next
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Appointments;
