// ManageUsers.jsx
import React, { useState, useEffect } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Search, Edit, UserCheck, UserX, AlertCircle, Users, Loader2, Eye } from 'lucide-react';
import { toast } from 'sonner';
import api from '../../api/axios';

export const ManageUsers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editForm, setEditForm] = useState({ name: '', email: '', role: '' });
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);
  const [userToToggle, setUserToToggle] = useState(null);
  // View user modal
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [viewUser, setViewUser] = useState(null);

  // Fetch users from API
  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/v1/admin/users');
      console.log('Full response:', response);
      console.log('Response data:', response.data);
      console.log('Users array:', response.data.data);
      
      const usersData = response.data.data || [];
      console.log('Setting users to:', usersData);
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching users:', error);
      console.error('Error response:', error.response);
      if (error.response?.status === 403) {
        toast.error('Access denied. Admin privileges required.');
      } else if (error.response?.status === 401) {
        toast.error('Please log in as an admin.');
      } else {
        toast.error(error.response?.data?.message || 'Failed to load users');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role
    });
    setEditDialogOpen(true);
  };

  const handleUpdateUser = async () => {
    if (!editForm.name || !editForm.email || !editForm.role) {
      toast.error('All fields are required');
      return;
    }

    try {
      await api.put(`/api/v1/admin/users/${editingUser.id}`, editForm);
      toast.success('User updated successfully');
      setEditDialogOpen(false);
      fetchUsers();
    } catch (error) {
      console.error('Error updating user:', error);
      toast.error(error.response?.data?.message || 'Failed to update user');
    }
  };

  const handleToggleUserStatus = (id) => {
    const user = users.find(u => u.id === id);
    setUserToToggle(user);
    setConfirmDialogOpen(true);
  };

  const handleViewUser = (user) => {
    setViewUser(user);
    setViewDialogOpen(true);
  };

  const confirmToggleUserStatus = async () => {
    if (!userToToggle) return;

    try {
      const response = await api.patch(`/api/v1/admin/users/${userToToggle.id}/toggle-status`);
      toast.success(response.data.message);
      fetchUsers();
      setConfirmDialogOpen(false);
      setUserToToggle(null);
    } catch (error) {
      console.error('Error toggling user status:', error);
      toast.error(error.response?.data?.message || 'Failed to toggle user status');
    }
  };

  const filteredUsers = users.filter(user =>
    user.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadgeColor = (role) => {
    const colors = {
      admin: 'bg-[#01377D] text-white border-[#01377D]',
      clinician: 'bg-[#009DD1] text-white border-[#009DD1]',
      patient: 'bg-[#26B170] text-white border-[#26B170]',
      default: 'bg-[#97E7F5] text-[#01377D] border-[#97E7F5]'
    };
    return colors[role] || colors.default;
  };

  return (
    <div className="min-h-screen">
      <div className="w-full">
        {/* Header */}
        <div className="mb-4">
          <h1 className="text-3xl font-bold text-[#01377D] mb-1">Manage Users</h1>
          <p className="text-md text-[#009DD1]">View, edit, and manage user accounts</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-4">
          <Card className="border-[#97E7F5] shadow-sm shadow-blue-400 hover:shadow-blue-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#009DD1] font-medium">Total Users</p>
                  <p className="text-3xl font-bold text-[#01377D]">{users.length}</p>
                </div>
                <Users className="w-10 h-10 text-[#009DD1]" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#97E7F5] shadow-sm shadow-green-400 hover:shadow-green-600">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#26B170] font-medium">Patients</p>
                  <p className="text-3xl font-bold text-[#01377D]">
                    {users.filter(u => u.role === 'patient').length}
                  </p>
                </div>
                <Users className="w-10 h-10 text-[#26B170]" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#97E7F5] shadow-sm shadow-blue-400 hover:shadow-blue-600">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#009DD1] font-medium">Clinicians</p>
                  <p className="text-3xl font-bold text-[#01377D]">
                    {users.filter(u => u.role === 'clinician').length}
                  </p>
                </div>
                <Users className="w-10 h-10 text-[#009DD1]" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-[#97E7F5] shadow-sm shadow-blue-600 hover:shadow-blue-800">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-[#01377D] font-medium">Admins</p>
                  <p className="text-3xl font-bold text-[#01377D]">
                    {users.filter(u => u.role === 'admin').length}
                  </p>
                </div>
                <Users className="w-10 h-10 text-[#01377D]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Users Table */}
        <Card className="border-[#97E7F5] shadow-lg">
          <CardHeader className=" border-b border-[#97E7F5]">
            <div className="flex items-center gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#009DD1]" />
                <Input
                  placeholder="Search users by name or email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            {loading ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-8 h-8 text-[#009DD1] animate-spin" />
              </div>
            ) : filteredUsers.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <AlertCircle className="w-12 h-12 text-[#97E7F5] mb-4" />
                <p className="text-lg text-[#01377D] font-medium">No users found</p>
                <p className="text-[#009DD1]">Try adjusting your search query</p>
              </div>
            ) : (
              <div className="overflow-x-auto px-3">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-[#97E7F5]/10 hover:bg-[#97E7F5]/10 ">
                      <TableHead className="text-[#01377D] font-semibold">Name</TableHead>
                      <TableHead className="text-[#01377D] font-semibold">Email</TableHead>
                      <TableHead className="text-[#01377D] font-semibold">Role</TableHead>
                      <TableHead className="text-[#01377D] font-semibold">Status</TableHead>
                      <TableHead className="text-[#01377D] font-semibold">Joined</TableHead>
                      <TableHead className="text-[#01377D] font-semibold">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id} className="hover:bg-[#97E7F5]/10">
                        <TableCell className="text-[#01377D] font-medium">{user.name}</TableCell>
                        <TableCell className="text-[#009DD1]">{user.email}</TableCell>
                        <TableCell>
                          <Badge className={`${getRoleBadgeColor(user.role)} capitalize`}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={user.is_active ? "bg-[#7ED348] text-white border-0 capitalize" : "bg-red-500 text-white border-0 capitalize"}>
                            {user.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-[#01377D]">
                          {new Date(user.created_at).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleViewUser(user)}
                              className="hover:bg-[#009DD1]/10 text-[#01377D]"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleEditUser(user)}
                              className="hover:bg-[#009DD1]/10 text-[#009DD1]"
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              onClick={() => handleToggleUserStatus(user.id)}
                              className={user.is_active ? "hover:bg-red-50 text-red-600" : "hover:bg-green-50 text-green-600"}
                            >
                              {user.is_active ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Edit User Dialog */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="bg-white">
            <DialogHeader>
              <DialogTitle className="text-[#01377D]">Edit User</DialogTitle>
              <DialogDescription className="text-[#009DD1]">
                Update user account information
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name" className="text-[#01377D] font-semibold">Full Name</Label>
                <Input
                  id="edit-name"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  placeholder="John Doe"
                  className="border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-email" className="text-[#01377D] font-semibold">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  placeholder="john@example.com"
                  className="border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-role" className="text-[#01377D] font-semibold">Role</Label>
                <Select value={editForm.role} onValueChange={(value) => setEditForm({ ...editForm, role: value })}>
                  <SelectTrigger className="border-[#97E7F5] focus:border-[#009DD1] focus:ring-[#009DD1]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-white">
                    <SelectItem value="patient">Patient</SelectItem>
                    <SelectItem value="clinician">Clinician</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setEditDialogOpen(false)}
                  className="border-[#97E7F5] text-[#01377D] hover:bg-[#97E7F5]/20"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleUpdateUser}
                  className="bg-[#26B170] hover:bg-[#7ED348] text-white"
                >
                  Update User
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Confirmation Dialog */}
        <Dialog open={confirmDialogOpen} onOpenChange={setConfirmDialogOpen}>
          <DialogContent className="bg-white">
            <DialogHeader>
              <DialogTitle className="text-[#01377D]">
                {userToToggle?.is_active ? 'Deactivate User' : 'Activate User'}
              </DialogTitle>
              <DialogDescription className="text-[#009DD1]">
                Are you sure you want to {userToToggle?.is_active ? 'deactivate' : 'activate'} the user "{userToToggle?.name}"?
                {userToToggle?.is_active ? 
                  ' This will prevent them from logging into the system.' : 
                  ' This will allow them to log back into the system.'
                }
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-end gap-3 pt-4">
              <Button 
                variant="outline" 
                onClick={() => {
                  setConfirmDialogOpen(false);
                  setUserToToggle(null);
                }}
                className="border-[#97E7F5] text-[#01377D] hover:bg-[#97E7F5]/20"
              >
                Cancel
              </Button>
              <Button 
                onClick={confirmToggleUserStatus}
                className={userToToggle?.is_active ? 
                  "bg-red-600 hover:bg-red-700 text-white" : 
                  "bg-[#26B170] hover:bg-[#7ED348] text-white"
                }
              >
                {userToToggle?.is_active ? 'Deactivate' : 'Activate'} User
              </Button>
            </div>
          </DialogContent>
        </Dialog>
        {/* View User Dialog */}
        <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
          <DialogContent className="bg-white max-w-md">
            <DialogHeader>
              <DialogTitle className="text-[#01377D]">User Information</DialogTitle>
              <DialogDescription className="text-[#009DD1]">Read-only details for the selected user</DialogDescription>
            </DialogHeader>
            <div className="space-y-3 mt-2">
              <div>
                <Label className="text-sm text-[#01377D]">Full Name</Label>
                <div className="text-[#01377D]">{viewUser?.name || '-'}</div>
              </div>
              <div>
                <Label className="text-sm text-[#01377D]">Email</Label>
                <div className="text-[#009DD1]">{viewUser?.email || '-'}</div>
              </div>
              <div>
                <Label className="text-sm text-[#01377D]">Phone</Label>
                <div className="text-[#01377D]">{viewUser?.phone || viewUser?.patient?.phone || '-'}</div>
              </div>
              <div>
                <Label className="text-sm text-[#01377D]">Program</Label>
                <div className="text-[#01377D]">{viewUser?.patient?.program || '-'}</div>
              </div>
              <div>
                <Label className="text-sm text-[#01377D]">Student Number</Label>
                <div className="text-[#01377D]">{viewUser?.patient?.student_number || '-'}</div>
              </div>
              <div>
                <Label className="text-sm text-[#01377D]">Date of Birth</Label>
                <div className="text-[#01377D]">{viewUser?.patient?.date_of_birth ? new Date(viewUser.patient.date_of_birth).toLocaleDateString() : '-'}</div>
              </div>
              <div className="flex justify-end pt-4">
                <Button variant="outline" onClick={() => { setViewDialogOpen(false); setViewUser(null); }} className="border-[#97E7F5] text-[#01377D]">Close</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default ManageUsers;