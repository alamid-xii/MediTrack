// Admin Audit Log Viewer
import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Shield, Search, Filter, Eye, Loader2, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import api from '../../api/axios';

export const AuditLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [eventFilter, setEventFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [perPage] = useState(10);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
      setCurrentPage(1); // Reset to first page when search changes
    }, 500); // 500ms delay

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    setCurrentPage(1); // Reset to first page when filter changes
    loadAuditLogs();
  }, [eventFilter]);

  useEffect(() => {
    loadAuditLogs();
  }, [currentPage, debouncedSearchTerm]);

  const loadAuditLogs = async () => {
    try {
      setLoading(true);
      const params = {
        page: currentPage,
        per_page: perPage,
        ...(eventFilter !== 'all' && { event: eventFilter }),
        ...(debouncedSearchTerm && { search: debouncedSearchTerm })
      };
      
      const response = await api.get('/api/activity-logs', { params });
      const data = response.data;
      
      // Handle the API response structure: response.data.data is the pagination object
      const logsData = data?.data?.data || [];
      setLogs(Array.isArray(logsData) ? logsData : []);
      setTotalPages(data?.data?.last_page || 1);
      setTotalRecords(data?.data?.total || 0);
    } catch (err) {
      console.error('Failed to load audit logs:', err);
      toast.error('Failed to load audit logs');
      setLogs([]);
    } finally {
      setLoading(false);
    }
  };

  const getEventBadgeVariant = (description) => {
    const descLower = description?.toLowerCase() || '';
    if (descLower.includes('created') || descLower.includes('requested')) {
      return 'bg-green-100 text-green-800 border-green-300';
    } else if (descLower.includes('updated') || descLower.includes('marked')) {
      return 'bg-blue-100 text-blue-800 border-blue-300';
    } else if (descLower.includes('deleted') || descLower.includes('cancelled')) {
      return 'bg-red-100 text-red-800 border-red-300';
    } else if (descLower.includes('login') || descLower.includes('logout')) {
      return 'bg-purple-100 text-purple-800 border-purple-300';
    } else if (descLower.includes('approved') || descLower.includes('rejected') || descLower.includes('confirmed') || descLower.includes('no_show') || descLower.includes('completed')) {
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    }
    return 'bg-gray-100 text-gray-800 border-gray-300';
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#01377D]">Audit Logs</h1>
          <p className="text-[#009DD1] mt-2">Monitor system activity and user actions</p>
        </div>
        <div className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-[#009DD1]" />
          <span className="text-sm text-[#01377D]">Security Monitoring</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Total Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-[#01377D] font-bold">
              {totalRecords}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-blue-600 font-bold">
              {logs.filter(log => {
                const logDate = new Date(log.created_at);
                const today = new Date();
                return logDate.toDateString() === today.toDateString();
              }).length}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Unique Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl text-purple-600 font-bold">
              {new Set(logs.map(log => log.causer_id).filter(Boolean)).size}
            </div>
          </CardContent>
        </Card>
        <Card className="border-[#97E7F5] shadow-sm bg-white">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-[#01377D]">Last Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-[#01377D] font-medium">
              {logs.length > 0 && logs[0]?.created_at
                ? format(new Date(logs[0].created_at), 'pp')
                : 'No activity'}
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
                placeholder="Search by user, event, or model type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-white border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]"
              />
            </div>
            <Select value={eventFilter} onValueChange={setEventFilter}>
              <SelectTrigger className="w-48 bg-white border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-white border-[#97E7F5]">
                <SelectItem value="all">All Events</SelectItem>
                <SelectItem value="created">Created</SelectItem>
                <SelectItem value="updated">Updated</SelectItem>
                <SelectItem value="requested">Requested</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
                <SelectItem value="confirmed">Confirmed</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
                <SelectItem value="marked">Marked</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Audit Logs Table */}
      <Card className="border-[#97E7F5] shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-[#01377D]">Activity Log</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="w-12 h-12 animate-spin text-[#009DD1]" />
                <p className="text-[#01377D]">Loading audit logs...</p>
              </div>
            </div>
          ) : logs.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <Shield className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No audit logs found</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="text-[#01377D]">Timestamp</TableHead>
                      <TableHead className="text-[#01377D]">User</TableHead>
                      <TableHead className="text-[#01377D]">Event</TableHead>
                      <TableHead className="text-[#01377D]">Model Type</TableHead>
                      <TableHead className="text-[#01377D]">Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {logs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="text-[#01377D] text-sm">
                          <div>
                            <p>{format(new Date(log.created_at), 'PP')}</p>
                            <p className="text-xs text-gray-500">
                              {format(new Date(log.created_at), 'pp')}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div>
                            <p className="font-medium text-[#01377D]">
                              {log.causer?.name || 'System'}
                            </p>
                            <p className="text-sm text-gray-500">
                              {log.causer?.email || 'N/A'}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline" 
                            className={getEventBadgeVariant(log.description)}
                          >
                            {log.description || 'unknown'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-600 text-sm font-mono">
                          {log.subject_type ? log.subject_type.split('\\').pop() : 'N/A'}
                        </TableCell>
                        <TableCell className="text-[#01377D] max-w-md">
                          <p className="truncate text-sm">
                            {log.description || 'No details'}
                          </p>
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
                    Showing {logs.length > 0 ? ((currentPage - 1) * perPage) + 1 : 0} to {Math.min(currentPage * perPage, totalRecords)} of {totalRecords} results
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

export default AuditLogs;
