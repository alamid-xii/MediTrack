// Admin MedCert Monitoring (View Only)
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { FileText, Search, Filter, Eye, Loader2, ChevronLeft, ChevronRight, AlertCircle } from 'lucide-react';
import { getAllMedCerts } from '../../api/AdminDashboard';
import { toast } from 'sonner';
import { format } from 'date-fns';

export const MedCerts = () => {
  const [medcerts, setMedcerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    loadMedCerts();
  }, [currentPage, statusFilter]);

  const loadMedCerts = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        per_page: 50,
        ...(statusFilter !== 'all' && { status: statusFilter })
      };
      const response = await getAllMedCerts(params);
      
      // Handle both wrapped and direct data response structures
      const payload = response.data?.data || response.data;
      const medcertsData = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : [];
      
      setMedcerts(medcertsData);
      setTotalPages(payload?.last_page || 1);
    } catch (err) {
      console.error('Failed to load medical certificates:', err);
      toast.error('Failed to load medical certificates');
      setMedcerts([]);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeVariant = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const filteredMedCerts = medcerts.filter(cert => {
    const matchesSearch = 
      cert.patient?.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.patient?.user?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cert.purpose?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#01377D]">Medical Certificate Monitoring</h1>
          <p className="text-[#009DD1] mt-2">View all medical certificate requests (monitoring only)</p>
        </div>
        <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
          <AlertCircle className="w-5 h-5 text-blue-600" />
          <span className="text-sm text-blue-800">View Only - Clinicians handle approvals</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-[#01377D] font-bold">
              {medcerts.length}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Pending Review</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-yellow-600 font-bold">
              {medcerts.filter(c => c.status === 'pending').length}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-green-600 font-bold">
              {medcerts.filter(c => c.status === 'approved').length}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-red-600 font-bold">
              {medcerts.filter(c => c.status === 'rejected').length}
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
                placeholder="Search by patient name, email, or diagnosis..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48 bg-white border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#97E7F5]">
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* MedCerts Table */}
      <Card className="border-[#97E7F5] shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-[#01377D]">All Medical Certificates</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-12 h-12 animate-spin text-[#009DD1]" />
                <p className="text-[#01377D]">Loading medical certificates...</p>
              </div>
            </div>
          ) : filteredMedCerts.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No medical certificates found</p>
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
                      <TableHead className="text-[#01377D]">Duration</TableHead>
                      <TableHead className="text-[#01377D]">Status</TableHead>
                      <TableHead className="text-[#01377D]">Reviewed By</TableHead>
                      <TableHead className="text-[#01377D]">Requested</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredMedCerts.map((cert) => (
                      <TableRow key={cert.id}>
                        <TableCell className="font-medium text-[#01377D]">
                          #{cert.id}
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-[#01377D]">
                              {cert.patient?.user?.name || 'N/A'}
                            </p>
                            <p className="text-sm text-gray-500">
                              {cert.patient?.user?.email || 'N/A'}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell className="text-[#01377D] max-w-xs truncate">
                          {cert.type || 'N/A'}
                        </TableCell>
                        <TableCell className="text-[#01377D]">
                          {cert.start_date && cert.end_date ? (
                            <div>
                              <p>{format(new Date(cert.start_date), 'PP')}</p>
                              <p className="text-sm text-gray-500">
                                to {format(new Date(cert.end_date), 'PP')}
                              </p>
                            </div>
                          ) : 'N/A'}
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={getStatusBadgeVariant(cert.status)}
                          >
                            {cert.status || 'unknown'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {cert.approved_by ? (
                            <div>
                              <p className="text-sm text-[#01377D]">
                                {cert.approved_by_user?.name || `User #${cert.approved_by}`}
                              </p>
                              <p className="text-xs text-gray-500">
                                {cert.approved_at 
                                  ? format(new Date(cert.approved_at), 'PP')
                                  : 'N/A'}
                              </p>
                            </div>
                          ) : (
                            <span className="text-sm text-gray-400">Not reviewed</span>
                          )}
                        </TableCell>
                        <TableCell className="text-gray-500 text-sm">
                          {cert.created_at 
                            ? format(new Date(cert.created_at), 'PP')
                            : 'N/A'}
                        </TableCell>
                      </TableRow>
                    ))}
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

export default MedCerts;
