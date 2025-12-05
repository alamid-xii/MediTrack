// Settings.jsx
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Badge } from '../../components/ui/badge';
import { Settings as SettingsIcon, Bell, Shield, Database, Mail, Eye, EyeOff, Clock, FileText } from 'lucide-react';
import {
  getClinicSettings,
  saveClinicSettings,
  listClinicClosures,
  addClinicClosure,
  deleteClinicClosure,
} from '../../api/Clinic';
import { getMailSettings, saveMailSettings } from '../../api/Mail';
import { listAppointmentTypes, addAppointmentType, deleteAppointmentType, updateAppointmentType } from '../../api/AppointmentTypes';
import { listMedcertReasons, addMedcertReason, deleteMedcertReason, updateMedcertReason } from '../../api/MedcertReasons';
import { listDocumentTypes, addDocumentType, deleteDocumentType, updateDocumentType, toggleDocumentTypeStatus } from '../../api/DocumentTypes';
import { toast } from 'sonner';

export const Settings = () => {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);

  // Mail (SMTP) settings state (single editable mail account)
  const [smtpEmail, setSmtpEmail] = useState('');
  const [smtpPassword, setSmtpPassword] = useState('');
  const [showSmtpPassword, setShowSmtpPassword] = useState(false);
  const [smtpHost, setSmtpHost] = useState('smtp.gmail.com');
  const [smtpPort, setSmtpPort] = useState(587);
  const [smtpEncryption, setSmtpEncryption] = useState('tls');
  const [showEmailModal, setShowEmailModal] = useState(false);

  const handleSaveSettings = () => {
    toast.success('Settings saved successfully');
  };

  // Clinic settings state
  const [openTime, setOpenTime] = useState('08:00');
  const [closeTime, setCloseTime] = useState('17:00');
  const [workingDays, setWorkingDays] = useState(['mon','tue','wed','thu','fri']);
  const [showClinicHoursModal, setShowClinicHoursModal] = useState(false);
  const [appointmentInterval, setAppointmentInterval] = useState(15); // minutes

  // Closures state
  const [closureDate, setClosureDate] = useState('');
  const [closureStart, setClosureStart] = useState('');
  const [closureEnd, setClosureEnd] = useState('');
  const [closureReason, setClosureReason] = useState('');
  const [closures, setClosures] = useState([]);
  const [showClosureModal, setShowClosureModal] = useState(false);

  const loadClinicData = async () => {
    try {
      const s = await getClinicSettings();
      const settings = s.data?.data?.settings || s.data?.data || s.data?.settings || null;
      if (settings) {
        if (settings.open_time) setOpenTime(settings.open_time.slice(0,5));
        if (settings.close_time) setCloseTime(settings.close_time.slice(0,5));
        if (settings.working_days) setWorkingDays(settings.working_days);
        if (settings.appointment_interval) setAppointmentInterval(Number(settings.appointment_interval));
      }

      const c = await listClinicClosures();
      const list = c.data?.data?.closures || c.data?.data || c.data?.closures || [];
      setClosures(list || []);
      // load mail settings
      try {
        const m = await getMailSettings();
        const ms = m.data?.data?.settings || m.data?.data || m.data?.settings || null;
        if (ms) {
          if (ms.email) setSmtpEmail(ms.email);
          if (ms.password) setSmtpPassword(ms.password);
          if (ms.host) setSmtpHost(ms.host);
          if (ms.port) setSmtpPort(ms.port);
          if (ms.encryption) setSmtpEncryption(ms.encryption);
        }
      } catch (e) {
        // non-fatal
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to load clinic data');
    }
  };

  useEffect(() => {
    loadClinicData();
  }, []);

  const toggleDay = (day) => {
    setWorkingDays((prev) => {
      if (prev.includes(day)) return prev.filter((d) => d !== day);
      return [...prev, day];
    });
  };

  const handleSaveClinic = async () => {
    try {
      const payload = {
        open_time: openTime,
        close_time: closeTime,
        working_days: workingDays,
        appointment_interval: appointmentInterval,
      };
      const res = await saveClinicSettings(payload);
      toast.success('Clinic settings saved');
      if (res.data?.data?.settings) {
        // update local state if needed
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to save clinic settings');
    }
  };

  const handleAddClosure = async () => {
    if (!closureDate) {
      toast.error('Please choose a date for closure');
      return;
    }
    try {
      const payload = {
        date: closureDate,
        start_time: closureStart || null,
        end_time: closureEnd || null,
        reason: closureReason || null,
      };
      const res = await addClinicClosure(payload);
      toast.success('Closure added');
      setClosureDate(''); setClosureStart(''); setClosureEnd(''); setClosureReason('');
      await loadClinicData();
    } catch (err) {
      console.error(err);
      toast.error('Failed to add closure');
    }
  };

  const handleDeleteClosure = async (id) => {
    try {
      await deleteClinicClosure(id);
      toast.success('Closure removed');
      await loadClinicData();
    } catch (err) {
      console.error(err);
      toast.error('Failed to remove closure');
    }
  };

  const handleReload = async () => {
    await loadClinicData();
    toast.success('Reloaded');
  };

  const handleSaveInterval = async () => {
    try {
      await saveClinicSettings({ appointment_interval: appointmentInterval });
      toast.success('Appointment interval saved');
    } catch (err) {
      console.error(err);
      toast.error('Failed to save interval');
    }
  };

  // Appointment types state
  const [appointmentTypes, setAppointmentTypes] = useState([]);
  const [showTypeModal, setShowTypeModal] = useState(false);
  const [editingType, setEditingType] = useState(null);
  const [modalTypeName, setModalTypeName] = useState('');
  const [modalTypeDuration, setModalTypeDuration] = useState(30);
  const [modalTypeDescription, setModalTypeDescription] = useState('');
  const [modalTypeActive, setModalTypeActive] = useState(true);

  // MedCert reasons state
  const [reasons, setReasons] = useState([]);
  const [newReason, setNewReason] = useState('');
  // Reason modal / edit
  const [showReasonModal, setShowReasonModal] = useState(false);
  const [editingReason, setEditingReason] = useState(null);
  const [modalReasonText, setModalReasonText] = useState('');

  // Document types state
  const [documentTypes, setDocumentTypes] = useState([]);
  const [showDocTypeModal, setShowDocTypeModal] = useState(false);
  const [editingDocType, setEditingDocType] = useState(null);
  const [modalDocTypeName, setModalDocTypeName] = useState('');
  const [modalDocTypeActive, setModalDocTypeActive] = useState(true);

  const loadAppointmentTypesAndReasons = async () => {
    try {
      const s = await listAppointmentTypes();
      const list = s.data?.data?.appointment_types || s.data?.data || s.data?.appointment_types || [];
      setAppointmentTypes(list || []);
    } catch (err) {
      console.error(err);
    }

    try {
      const r = await listMedcertReasons();
      const rr = r.data?.data?.reasons || r.data?.data?.types || r.data?.data || r.data?.reasons || [];
      setReasons(Array.isArray(rr) ? rr : []);
    } catch (err) {
      console.error(err);
    }

    try {
      const d = await listDocumentTypes();
      const dd = d.data?.data?.document_types || d.data?.data || d.data?.document_types || [];
      setDocumentTypes(Array.isArray(dd) ? dd : []);
    } catch (err) {
      console.error('Failed to load document types:', err);
    }
  };

  useEffect(() => {
    loadAppointmentTypesAndReasons();
  }, []);

  const handleDeleteAppointmentType = async (id) => {
    try {
      await deleteAppointmentType(id);
      toast.success('Appointment type removed');
      await loadAppointmentTypesAndReasons();
    } catch (err) {
      console.error(err);
      toast.error('Failed to remove appointment type');
    }
  };

  const handleToggleAppointmentTypeStatus = async (type) => {
    try {
      await updateAppointmentType(type.id, { is_active: !type.is_active });
      toast.success(`Appointment type ${type.is_active ? 'deactivated' : 'activated'}`);
      await loadAppointmentTypesAndReasons();
    } catch (err) {
      console.error(err);
      toast.error('Failed to update status');
    }
  };

  const handleAddReason = async () => {
    if (!newReason) return toast.error('Reason required');
    try {
      await addMedcertReason({ reason: newReason });
      toast.success('Reason added');
      setNewReason('');
      await loadAppointmentTypesAndReasons();
    } catch (err) {
      console.error(err);
      toast.error('Failed to add reason');
    }
  };

  const handleDeleteReason = async (id) => {
    try {
      await deleteMedcertReason(id);
      toast.success('Reason removed');
      await loadAppointmentTypesAndReasons();
    } catch (err) {
      console.error(err);
      toast.error('Failed to remove reason');
    }
  };

  const handleDeleteDocType = async (id) => {
    try {
      await deleteDocumentType(id);
      toast.success('Document type removed');
      await loadAppointmentTypesAndReasons();
    } catch (err) {
      console.error(err);
      toast.error('Failed to remove document type');
    }
  };

  const handleToggleDocTypeStatus = async (docType) => {
    try {
      await toggleDocumentTypeStatus(docType.id, !docType.is_active);
      toast.success(`Document type ${docType.is_active ? 'deactivated' : 'activated'}`);
      await loadAppointmentTypesAndReasons();
    } catch (err) {
      console.error(err);
      toast.error('Failed to update status');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#01377D]">System Settings</h1>
        <p className="text-[#009DD1] mt-2">Configure global application settings</p>
      </div>

      <Tabs defaultValue="email" className="space-y-1">
        <TabsList>
          <TabsTrigger value="email">Email</TabsTrigger>
          <TabsTrigger value="clinic">Clinic Hours</TabsTrigger>
          <TabsTrigger value="appointment-types">Services</TabsTrigger>
          <TabsTrigger value="scheduling">Booking Interval</TabsTrigger>
          <TabsTrigger value="medcert">MedCert Types</TabsTrigger>
          <TabsTrigger value="document-types">Document Types</TabsTrigger>
        </TabsList>
        {/* Email (SMTP) Settings (header button + modal) */}
        <TabsContent value="email" className="space-y-4 bg-white">
          <Card className="border-[#97E7F5] shadow-sm">
            <CardHeader className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-[#01377D] font-semibold">
                  <Mail className="w-5 h-5 text-[#009DD1]" />
                  Email (SMTP)
                </CardTitle>
                <CardDescription className="text-[#009DD1]">Configure SMTP account used by the application (Gmail SMTP supported)</CardDescription>
              </div>
              <div>
                <Button onClick={() => setShowEmailModal(true)} className="bg-[#009DD1] hover:bg-[#007bb0] text-white">{smtpEmail ? 'Edit' : 'Add'}</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {smtpEmail ? (
                <div className="bg-[#f8fafc] p-4 rounded">
                  <div className="text-sm text-[#01377D] font-medium">Configured Account</div>
                  <div className="text-[#009DD1]">{smtpEmail}</div>
                  <div className="text-xs text-[#01377D]">{smtpHost}:{smtpPort} • {smtpEncryption?.toUpperCase()}</div>
                </div>
              ) : (
                <div className="text-sm text-[#01377D]">No SMTP account configured. Click Add to configure.</div>
              )}
            </CardContent>
          </Card>

          {showEmailModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h3 className="text-lg font-semibold mb-2">{smtpEmail ? 'Edit SMTP Account' : 'Add SMTP Account'}</h3>
                <div className="space-y-2">
                  <Label className="text-sm">Email (Gmail account)</Label>
                  <Input value={smtpEmail} onChange={(e) => setSmtpEmail(e.target.value)} />
                </div>
                <div className="space-y-2 mt-2">
                  <Label className="text-sm">App Password</Label>
                  <div className="relative">
                    <Input type={showSmtpPassword ? 'text' : 'password'} value={smtpPassword} onChange={(e) => setSmtpPassword(e.target.value)} className="pr-10" />
                    <button type="button" onClick={() => setShowSmtpPassword((v) => !v)} className="absolute right-2 top-1/2 transform -translate-y-1/2 text-[#009DD1] p-1">
                      {showSmtpPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Use a Gmail App Password (recommended) if your account has 2FA.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                  <div className="space-y-2">
                    <Label className="text-sm">SMTP Host</Label>
                    <Input value={smtpHost} onChange={(e) => setSmtpHost(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm">SMTP Port</Label>
                    <Input type="number" value={smtpPort} onChange={(e) => setSmtpPort(Number(e.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm">Encryption</Label>
                    <Select value={smtpEncryption} onValueChange={setSmtpEncryption}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tls">TLS</SelectItem>
                        <SelectItem value="ssl">SSL</SelectItem>
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <Button variant="outline" onClick={() => setShowEmailModal(false)}>Cancel</Button>
                  <Button onClick={async () => {
                    try {
                      const res = await saveMailSettings({
                        email: smtpEmail,
                        password: smtpPassword,
                        host: smtpHost,
                        port: smtpPort,
                        encryption: smtpEncryption,
                      });
                      if (res?.data?.success) {
                        toast.success(res.data.message || 'Mail settings saved');
                        setSmtpPassword('');
                        setShowEmailModal(false);
                      } else {
                        const msg = res?.data?.error || res?.data?.message || 'Failed to save mail settings';
                        toast.error(msg);
                      }
                    } catch (err) {
                      console.error(err);
                      const serverMsg = err?.response?.data?.error || err?.response?.data?.message || err?.message;
                      toast.error(serverMsg || 'Failed to save mail settings');
                    }
                  }} className="bg-[#009DD1] hover:bg-[#007bb0] text-white">Save</Button>
                </div>
              </div>
            </div>
          )}
        </TabsContent>

        {/* Additional tabs defined below */}

        {/* Clinic Closures (show only closures, add via modal) */}
        <TabsContent value="clinic" className="space-y-4 bg-white">
          <Card className="border-[#97E7F5] shadow-sm">
            <CardHeader className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-[#01377D] font-semibold">
                  <SettingsIcon className="w-5 h-5 text-[#009DD1]" />
                  Clinic Hours
                </CardTitle>
                <CardDescription className="text-[#009DD1]">Manage clinic hours and closure exceptions</CardDescription>
              </div>
              <div>
                <div className="flex gap-2">
                  <Button onClick={() => setShowClinicHoursModal(true)} className="bg-[#01377D] hover:bg-[#012b55] text-white">Edit Hours</Button>
                  <Button onClick={() => setShowClosureModal(true)} className="bg-[#009DD1] hover:bg-[#007bb0] text-white">Add Closure</Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="mt-4">
                <h4 className="font-semibold text-[#01377D]">Closures / Exceptions</h4>
                <ul className="mt-2 space-y-2">
                  {closures.map(c => (
                    <li key={c.id} className="flex items-center justify-between bg-[#f8fafc] p-2 rounded">
                      <div>
                        <div className="text-sm text-[#01377D]">{new Date(c.date).toLocaleDateString()}</div>
                        <div className="text-xs text-[#009DD1]">{c.start_time ? c.start_time : 'Full Day'} - {c.end_time ? c.end_time : ''} {c.reason ? `• ${c.reason}` : ''}</div>
                      </div>
                      <Button variant="outline" onClick={() => handleDeleteClosure(c.id)} className="text-[#01377D]">Remove</Button>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>

          {showClosureModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h3 className="text-lg font-semibold mb-2">Add Closure / Exception</h3>
                <div className="grid grid-cols-1 gap-2">
                  <Label className="text-sm">Date</Label>
                  <Input type="date" value={closureDate} onChange={(e) => setClosureDate(e.target.value)} />
                  <Label className="text-sm">Start Time (optional)</Label>
                  <Input type="time" value={closureStart} onChange={(e) => setClosureStart(e.target.value)} />
                  <Label className="text-sm">End Time (optional)</Label>
                  <Input type="time" value={closureEnd} onChange={(e) => setClosureEnd(e.target.value)} />
                  <Label className="text-sm">Reason (optional)</Label>
                  <Input placeholder="Reason (optional)" value={closureReason} onChange={(e) => setClosureReason(e.target.value)} />
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <Button variant="outline" onClick={() => { setShowClosureModal(false); setClosureDate(''); setClosureStart(''); setClosureEnd(''); setClosureReason(''); }}>Cancel</Button>
                  <Button onClick={async () => {
                    try {
                      await handleAddClosure();
                      setShowClosureModal(false);
                    } catch (err) {
                      // handleAddClosure shows toast on error
                    }
                  }} className="bg-[#26B170] hover:bg-[#7ED348] text-white">Add Closure</Button>
                </div>
              </div>
            </div>
          )}
          {/* Clinic Hours Modal */}
          {showClinicHoursModal && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
              <div className="bg-white rounded-lg p-6 w-full max-w-md">
                <h3 className="text-lg font-semibold mb-2">Edit Clinic Hours</h3>
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <Label className="text-sm">Opening Time</Label>
                    <Input type="time" value={openTime} onChange={(e) => setOpenTime(e.target.value)} />
                  </div>
                  <div>
                    <Label className="text-sm">Closing Time</Label>
                    <Input type="time" value={closeTime} onChange={(e) => setCloseTime(e.target.value)} />
                  </div>
                  <div>
                    <Label className="text-sm">Appointment Interval (minutes)</Label>
                    <Input type="number" min={1} value={appointmentInterval} onChange={(e) => setAppointmentInterval(Number(e.target.value))} />
                  </div>
                  <div>
                    <Label className="text-sm">Regular Working Days</Label>
                    <div className="flex gap-2 flex-wrap mt-2">
                      {['mon','tue','wed','thu','fri','sat','sun'].map((d) => (
                        <button key={d} type="button" onClick={() => toggleDay(d)} className={`px-3 py-1 rounded ${workingDays.includes(d) ? 'bg-[#01377D] text-white' : 'bg-[#97E7F5] text-[#01377D]'}`}>
                          {d.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex justify-end gap-2 mt-4">
                  <Button variant="outline" onClick={() => setShowClinicHoursModal(false)}>Cancel</Button>
                  <Button onClick={async () => {
                    try {
                      await handleSaveClinic();
                      setShowClinicHoursModal(false);
                      toast.success('Clinic hours saved');
                    } catch (err) {
                      console.error(err);
                      toast.error('Failed to save clinic hours');
                    }
                  }} className="bg-[#26B170] hover:bg-[#7ED348] text-white">Save</Button>
                </div>
              </div>
            </div>
          )}
        </TabsContent>

          {/* Appointment Types Tab Content */}
          <TabsContent value="appointment-types" className="space-y-4 bg-white">
            <Card className="border-[#97E7F5] shadow-sm">
              <CardHeader className="flex items-start justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-[#01377D] font-semibold">
                    <SettingsIcon className="w-5 h-5 text-[#009DD1]" />
                    Services (Appointment Types)
                  </CardTitle>
                  <CardDescription className="text-[#009DD1]">Control which services are available to patients, how long they take, and whether staff can book them.</CardDescription>
                </div>
                <div>
                  <Button
                    onClick={() => {
                      setEditingType(null);
                      setModalTypeName('');
                      setModalTypeDuration(30);
                      setModalTypeDescription('');
                      setModalTypeActive(true);
                      setShowTypeModal(true);
                    }}
                    className="bg-[#009DD1] hover:bg-[#007bb0] text-white"
                  >
                    Add
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {appointmentTypes.length === 0 ? (
                  <div className="text-sm text-gray-500">No appointment types configured yet.</div>
                ) : (
                  <ul className="mt-2 space-y-2">
                    {appointmentTypes.map((type) => (
                      <li key={type.id} className="flex items-center justify-between bg-[#f8fafc] p-3 rounded">
                        <div>
                          <div className="text-sm text-[#01377D] font-medium">{type.name}</div>
                          <div className="text-xs text-[#009DD1]">
                            Estimated: {type.estimated_minutes} minutes
                            {type.description ? ` • ${type.description}` : ''}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge className={type.is_active ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}>
                            {type.is_active ? 'Active' : 'Inactive'}
                          </Badge>
                          <Button
                            variant="ghost"
                            onClick={() => {
                              setEditingType(type);
                              setModalTypeName(type.name);
                              setModalTypeDuration(type.estimated_minutes || 30);
                              setModalTypeDescription(type.description || '');
                              setModalTypeActive(Boolean(type.is_active));
                              setShowTypeModal(true);
                            }}
                            className="text-[#009DD1]"
                          >
                            Edit
                          </Button>
                          <Button
                            variant="ghost"
                            onClick={() => handleToggleAppointmentTypeStatus(type)}
                            className="text-[#01377D]"
                          >
                            {type.is_active ? 'Deactivate' : 'Activate'}
                          </Button>
                          <Button variant="outline" onClick={() => handleDeleteAppointmentType(type.id)} className="text-[#01377D]">
                            Remove
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </TabsContent>

        {/* Scheduling Tab */}
        <TabsContent value="scheduling" className="space-y-4 bg-white">
          <Card className="border-[#97E7F5] shadow-sm">
            <CardHeader className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-[#01377D] font-semibold">
                  <Clock className="w-5 h-5 text-[#009DD1]" />
                  Booking Interval
                </CardTitle>
                <CardDescription className="text-[#009DD1]">Set the minimum spacing between appointments for all visit types.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="interval-input">Interval (minutes)</Label>
                <Input
                  id="interval-input"
                  type="number"
                  min={5}
                  value={appointmentInterval}
                  onChange={(e) => setAppointmentInterval(Number(e.target.value))}
                  className="w-32"
                />
                <p className="text-xs text-gray-500">This controls how the appointment calendar slots are generated across the clinic.</p>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleSaveInterval} className="bg-[#009DD1] hover:bg-[#007bb0] text-white">Save Interval</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appointment Type Modal */}
        {showTypeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold mb-2">{editingType ? 'Edit Appointment Type' : 'Add Appointment Type'}</h3>
              <div className="space-y-2">
                <Label className="text-sm">Type name</Label>
                <Input value={modalTypeName} onChange={(e) => setModalTypeName(e.target.value)} />
              </div>
              <div className="space-y-2 mt-2">
                <Label className="text-sm">Description (optional)</Label>
                <Input value={modalTypeDescription} onChange={(e) => setModalTypeDescription(e.target.value)} />
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Input
                  type="number"
                  min={5}
                  value={modalTypeDuration}
                  onChange={(e) => setModalTypeDuration(Number(e.target.value))}
                  className="w-28"
                />
                <span className="text-sm text-[#009DD1]">minutes</span>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Switch checked={modalTypeActive} onCheckedChange={setModalTypeActive} id="type-active-switch" />
                <Label htmlFor="type-active-switch" className="text-sm">Active</Label>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowTypeModal(false);
                    setEditingType(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={async () => {
                    try {
                      const payload = {
                        name: modalTypeName,
                        estimated_minutes: Number(modalTypeDuration),
                        description: modalTypeDescription || null,
                        is_active: modalTypeActive,
                      };
                      if (editingType) {
                        await updateAppointmentType(editingType.id, payload);
                        toast.success('Appointment type updated');
                      } else {
                        await addAppointmentType(payload);
                        toast.success('Appointment type added');
                      }
                      setShowTypeModal(false);
                      setEditingType(null);
                      await loadAppointmentTypesAndReasons();
                    } catch (err) {
                      console.error(err);
                      toast.error('Failed to save appointment type');
                    }
                  }}
                  className="bg-[#009DD1] hover:bg-[#007bb0] text-white"
                >
                  {editingType ? 'Save' : 'Add'}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* MedCert Reasons Tab Content */}
        <TabsContent value="medcert" className="space-y-4 bg-white">
          <Card className="border-[#97E7F5] shadow-sm">
            <CardHeader className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-[#01377D] font-semibold">
                  <SettingsIcon className="w-5 h-5 text-[#009DD1]" />
                  Medical Certificate Types
                </CardTitle>
                <CardDescription className="text-[#009DD1]">Manage certificate types available for patients to request</CardDescription>
              </div>
              <div>
                <Button onClick={() => { setEditingReason(null); setModalReasonText(''); setShowReasonModal(true); }} className="bg-[#009DD1] hover:bg-[#007bb0] text-white">Add Type</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <ul className="mt-2 space-y-2">
                  {reasons.map(r => (
                    <li key={r.id} className="flex items-center justify-between bg-[#f8fafc] p-2 rounded">
                      <div className="text-sm text-[#01377D]">{r.type || r.reason}</div>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" onClick={() => { setEditingReason(r); setModalReasonText(r.type || r.reason); setShowReasonModal(true); }} className="text-[#009DD1]">Edit</Button>
                        <Button variant="outline" onClick={() => handleDeleteReason(r.id)} className="text-[#01377D]">Remove</Button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Type Modal */}
        {showReasonModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold mb-2">{editingReason ? 'Edit Certificate Type' : 'Add Certificate Type'}</h3>
              <div className="space-y-2">
                <Label className="text-sm">Certificate Type Name</Label>
                <Input value={modalReasonText} onChange={(e) => setModalReasonText(e.target.value)} placeholder="e.g., Sick Leave Certificate" />
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => setShowReasonModal(false)}>Cancel</Button>
                <Button onClick={async () => {
                  try {
                    if (editingReason) {
                      await updateMedcertReason(editingReason.id, { type: modalReasonText });
                      toast.success('Certificate type updated');
                    } else {
                      await addMedcertReason({ type: modalReasonText });
                      toast.success('Certificate type added');
                    }
                    setShowReasonModal(false);
                    await loadAppointmentTypesAndReasons();
                  } catch (err) {
                    console.error(err);
                    toast.error('Failed to save certificate type');
                  }
                }} className="bg-[#009DD1] hover:bg-[#007bb0] text-white">{editingReason ? 'Save' : 'Add'}</Button>
              </div>
            </div>
          </div>
        )}

        {/* Document Types Tab Content */}
        <TabsContent value="document-types" className="space-y-4 bg-white">
          <Card className="border-[#97E7F5] shadow-sm">
            <CardHeader className="flex items-start justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-[#01377D] font-semibold">
                  <FileText className="w-5 h-5 text-[#009DD1]" />
                  Document Types
                </CardTitle>
                <CardDescription className="text-[#009DD1]">Manage document types available for patients to upload</CardDescription>
              </div>
              <div>
                <Button onClick={() => { setEditingDocType(null); setModalDocTypeName(''); setModalDocTypeActive(true); setShowDocTypeModal(true); }} className="bg-[#009DD1] hover:bg-[#007bb0] text-white">Add Type</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {documentTypes.length === 0 ? (
                <div className="text-sm text-gray-500">No document types configured yet.</div>
              ) : (
                <ul className="mt-2 space-y-2">
                  {documentTypes.map((docType) => (
                    <li key={docType.id} className="flex items-center justify-between bg-[#f8fafc] p-3 rounded">
                      <div>
                        <div className="text-sm text-[#01377D] font-medium">{docType.name}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={docType.is_active ? 'bg-green-100 text-green-700 border-green-200' : 'bg-gray-100 text-gray-600 border-gray-200'}>
                          {docType.is_active ? 'Active' : 'Inactive'}
                        </Badge>
                        <Button
                          variant="ghost"
                          onClick={() => {
                            setEditingDocType(docType);
                            setModalDocTypeName(docType.name);
                            setModalDocTypeActive(Boolean(docType.is_active));
                            setShowDocTypeModal(true);
                          }}
                          className="text-[#009DD1]"
                        >
                          Edit
                        </Button>
                        <Button
                          variant="ghost"
                          onClick={() => handleToggleDocTypeStatus(docType)}
                          className="text-[#01377D]"
                        >
                          {docType.is_active ? 'Deactivate' : 'Activate'}
                        </Button>
                        <Button variant="outline" onClick={() => handleDeleteDocType(docType.id)} className="text-[#01377D]">
                          Remove
                        </Button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Document Type Modal */}
        {showDocTypeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-semibold mb-2">{editingDocType ? 'Edit Document Type' : 'Add Document Type'}</h3>
              <div className="space-y-2">
                <Label className="text-sm">Document Type Name</Label>
                <Input value={modalDocTypeName} onChange={(e) => setModalDocTypeName(e.target.value)} placeholder="e.g., Lab Results, Prescription, Insurance Card" />
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Switch checked={modalDocTypeActive} onCheckedChange={setModalDocTypeActive} id="doctype-active-switch" />
                <Label htmlFor="doctype-active-switch" className="text-sm">Active</Label>
              </div>
              <div className="flex justify-end gap-2 mt-4">
                <Button variant="outline" onClick={() => setShowDocTypeModal(false)}>Cancel</Button>
                <Button onClick={async () => {
                  try {
                    if (!modalDocTypeName) {
                      toast.error('Document type name is required');
                      return;
                    }
                    const payload = {
                      name: modalDocTypeName,
                      is_active: modalDocTypeActive,
                    };
                    if (editingDocType) {
                      await updateDocumentType(editingDocType.id, payload);
                      toast.success('Document type updated');
                    } else {
                      await addDocumentType(payload);
                      toast.success('Document type added');
                    }
                    setShowDocTypeModal(false);
                    setEditingDocType(null);
                    await loadAppointmentTypesAndReasons();
                  } catch (err) {
                    console.error(err);
                    toast.error('Failed to save document type');
                  }
                }} className="bg-[#009DD1] hover:bg-[#007bb0] text-white">{editingDocType ? 'Save' : 'Add'}</Button>
              </div>
            </div>
          </div>
        )}
      </Tabs>
    </div>
  );
};

export default Settings;