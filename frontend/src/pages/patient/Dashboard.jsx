// Dashboard.jsx
import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { format } from 'date-fns';
import { toast } from 'sonner';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { useAuth } from '../../contexts/AuthContext';
import { fetchPatientDashboardOverview } from '../../api/PatientPortal';
import { Calendar, FileText, Upload, FileCheck, Clock, Activity, Loader2 } from 'lucide-react';

const quickActions = [
  { icon: Calendar, label: 'Book Appointment', link: '/patient/appointment' },
  { icon: FileText, label: 'View Records', link: '/patient/records' },
  { icon: Upload, label: 'Upload Document', link: '/patient/upload-document' },
  { icon: FileCheck, label: 'Request Certificate', link: '/patient/request-certificate' },
];

const formatDisplayDate = (date, withTime = false) => {
  if (!date) return '—';
  try {
    const parsed = new Date(date);
    return withTime
      ? format(parsed, 'MMM d, yyyy • h:mm a')
      : format(parsed, 'MMM d, yyyy');
  } catch (err) {
    return '—';
  }
};

const titleCase = (value = '') =>
  value
    .split('_')
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(' ');

export const PatientDashboard = () => {
  const { user } = useAuth();
  const patientId = user?.patient?.id;
  const [loading, setLoading] = useState(true);
  const createEmptyCollection = () => ({ data: [], meta: {} });
  const buildDefaultOverview = () => ({
    appointments: createEmptyCollection(),
    medCerts: createEmptyCollection(),
    documents: createEmptyCollection(),
    patient: null,
  });
  const [overview, setOverview] = useState(buildDefaultOverview);
  const [loadError, setLoadError] = useState('');
  const [hasPatientRecord, setHasPatientRecord] = useState(true);

  useEffect(() => {
    if (!user) return;

    let isMounted = true;

    const loadData = async () => {
      setLoading(true);
      setLoadError('');

      try {
        const result = await fetchPatientDashboardOverview(patientId);
        if (!isMounted) return;

        setOverview(result);
        setHasPatientRecord(Boolean(result.patient || patientId));
      } catch (error) {
        console.error('Failed to load patient dashboard', error);
        if (isMounted) {
          setOverview(buildDefaultOverview());
          setLoadError('Unable to load some dashboard data. Please try again later.');
          toast.error('Showing limited dashboard data.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [user?.id, patientId]);

  const appointmentsData = overview.appointments?.data ?? [];
  const medCertsData = overview.medCerts?.data ?? [];
  const documentsData = overview.documents?.data ?? [];

  const upcomingAppointments = useMemo(() => {
    return appointmentsData
      .filter((appointment) => {
        const start = new Date(appointment.start_time);
        const now = new Date();
        return (
          start >= now &&
          ['confirmed', 'in_progress'].includes((appointment.status || '').toLowerCase())
        );
      })
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
      .slice(0, 3);
  }, [appointmentsData]);

  const pendingAppointments = useMemo(() => {
    return appointmentsData
      .filter((appointment) => {
        const start = new Date(appointment.start_time);
        const now = new Date();
        return (
          start >= now &&
          (appointment.status || '').toLowerCase() === 'scheduled'
        );
      })
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
      .slice(0, 3);
  }, [appointmentsData]);

  const pendingMedCerts = useMemo(
    () => medCertsData.filter((cert) => (cert.status || '').toLowerCase() === 'pending'),
    [medCertsData]
  );

  const recentActivity = useMemo(() => {
    const activities = [];

    medCertsData.forEach((cert) => {
      activities.push({
        id: `cert-${cert.id}`,
        type: 'certificate',
        message: `${titleCase(cert.type)} ${titleCase(cert.status)}`,
        date: cert.updated_at || cert.created_at,
      });
    });

    documentsData.forEach((doc) => {
      activities.push({
        id: `doc-${doc.id}`,
        type: 'document',
        message: `Document uploaded: ${doc.name}`,
        date: doc.created_at,
      });
    });

    appointmentsData.forEach((appointment) => {
      activities.push({
        id: `apt-${appointment.id}`,
        type: 'appointment',
        message: `${appointment.title || 'Appointment'} ${titleCase(appointment.status)}`,
        date: appointment.updated_at || appointment.start_time,
      });
    });

    return activities
      .filter((activity) => activity.date)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, [medCertsData, documentsData, appointmentsData]);

  const stats = [
    {
      label: 'Upcoming Appointments',
      value: upcomingAppointments.length,
      subtext: 'Confirmed/In Progress',
    },
    {
      label: 'Pending Appointments',
      value: pendingAppointments.length,
      subtext: 'Awaiting confirmation',
    },
    {
      label: 'Pending Certificates',
      value: pendingMedCerts.length,
      subtext: 'Awaiting review',
    },
    {
      label: 'Uploaded Documents',
      value: overview.documents?.meta?.total ?? documentsData.length,
      subtext: 'All-time total',
    },
  ];

  const patientDetails = overview.patient || user?.patient || null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#01377D]">Dashboard</h1>
        <p className="text-[#009DD1] mt-2">
          {patientDetails?.user?.name
            ? `Welcome back, ${patientDetails.user.name}. Here's your latest health overview.`
            : "Welcome back! Here's your health overview."}
        </p>
      </div>

      {loadError && (
        <div className="bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3 rounded">
          {loadError}
        </div>
      )}

      {!loading && !hasPatientRecord && (
        <div className="bg-blue-50 border border-blue-200 text-blue-900 px-4 py-3 rounded">
          We could not find a linked clinic record yet. Some sections may be hidden until your profile is completed.
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-[#009DD1]" />
            <p className="text-[#01377D]">Loading your data...</p>
          </div>
        </div>
      ) : (
        <>
          {/* Quick Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="border-[#97E7F5] shadow-sm bg-white">
                <CardHeader>
                  <CardTitle className="text-sm text-[#01377D]">{stat.label}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-semibold text-[#01377D]">{stat.value}</p>
                  {stat.subtext && <p className="text-xs text-gray-500 mt-1">{stat.subtext}</p>}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            {/* Appointments Section - Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Upcoming Appointments */}
              <Card className="border-[#97E7F5] shadow-sm bg-white">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-[#01377D]">Upcoming Appointments</CardTitle>
                      <CardDescription className="text-[#009DD1]">
                        Confirmed & In Progress
                      </CardDescription>
                    </div>
                    <Link to="/patient/appointment">
                      <Button size="sm" className="border-[#01377D] text-[#01377D]">
                        View All
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  {upcomingAppointments.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Calendar className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                      <p>No upcoming appointments</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {upcomingAppointments.map((appointment) => (
                        <div
                          key={appointment.id}
                          className="flex items-start gap-4 p-3 border rounded-lg hover:bg-gray-50"
                        >
                          <div className="bg-green-50 p-2 rounded-lg flex-shrink-0">
                            <Calendar className="w-5 h-5 text-green-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-[#01377D] mb-1 truncate">
                              {appointment.type || appointment.title || 'Clinic Visit'}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                              <Clock className="w-4 h-4 flex-shrink-0" />
                              <span className="truncate">
                                {formatDisplayDate(appointment.start_time, true)}
                              </span>
                            </div>
                            {appointment.status?.toLowerCase() === 'in_progress' && (
                              <div className="text-xs bg-blue-50 border border-blue-200 text-blue-800 px-2 py-1 rounded inline-block">
                                🏥 In progress
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Pending Appointments */}
              <Card className="border-[#97E7F5] shadow-sm bg-white">
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <div>
                      <CardTitle className="text-[#01377D]">Pending Appointments</CardTitle>
                      <CardDescription className="text-[#009DD1]">
                        Awaiting confirmation
                      </CardDescription>
                    </div>
                    <Link to="/patient/appointment">
                      <Button size="sm" className="border-[#01377D] text-[#01377D]">
                        View All
                      </Button>
                    </Link>
                  </div>
                </CardHeader>
                <CardContent>
                  {pendingAppointments.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <Calendar className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                      <p>No pending appointments</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {pendingAppointments.map((appointment) => (
                        <div
                          key={appointment.id}
                          className="flex items-start gap-4 p-3 border rounded-lg hover:bg-gray-50"
                        >
                          <div className="bg-yellow-50 p-2 rounded-lg flex-shrink-0">
                            <Clock className="w-5 h-5 text-yellow-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-[#01377D] mb-1 truncate">
                              {appointment.type || appointment.title || 'Clinic Visit'}
                            </p>
                            <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                              <Calendar className="w-4 h-4 flex-shrink-0" />
                              <span className="truncate">
                                {formatDisplayDate(appointment.start_time, true)}
                              </span>
                            </div>
                            <div className="text-xs bg-yellow-50 border border-yellow-200 text-yellow-800 px-2 py-1 rounded inline-block">
                              ⏳ Awaiting confirmation
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Recent Activity */}
            <Card className="border-[#97E7F5] shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="text-[#01377D]">Recent Activity</CardTitle>
                <CardDescription className="text-[#009DD1]">
                  Latest updates across your records
                </CardDescription>
              </CardHeader>
              <CardContent>
                {recentActivity.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    No activity recorded yet.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {recentActivity.map((activity) => (
                      <div key={activity.id} className="flex items-start gap-3 pb-3 border-b last:border-0">
                        <Activity className="w-5 h-5 text-[#01377D] mt-0.5" />
                        <div className="flex-1">
                          <p className="text-sm text-[#01377D]">{activity.message}</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {formatDisplayDate(activity.date)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          
          </div>
        </>
      )}
    </div>
  );
};

export default PatientDashboard;
