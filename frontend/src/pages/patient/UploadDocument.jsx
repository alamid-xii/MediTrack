// UploadDocument.jsx
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Upload, FileText, Image as ImageIcon, FileCheck, Calendar, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export const UploadDocument = () => {
  const [documentType, setDocumentType] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!documentType || !selectedFile) {
      toast.error('Please select a document type and file');
      return;
    }
    toast.success('Document uploaded successfully');
    setDocumentType('');
    setDescription('');
    setSelectedFile(null);
  };

  const uploadedDocuments = [
    { 
      id: 1, 
      name: 'Lab Results - Blood Work.pdf', 
      type: 'Lab Results',
      uploadDate: '2025-11-12',
      size: '245 KB',
      status: 'verified'
    },
    { 
      id: 2, 
      name: 'Insurance Card Front.jpg', 
      type: 'Insurance',
      uploadDate: '2025-11-08',
      size: '1.2 MB',
      status: 'verified'
    },
    { 
      id: 3, 
      name: 'Prescription Scan.pdf', 
      type: 'Prescription',
      uploadDate: '2025-11-05',
      size: '180 KB',
      status: 'pending'
    },
    { 
      id: 4, 
      name: 'X-Ray Report.pdf', 
      type: 'Imaging',
      uploadDate: '2025-10-28',
      size: '3.5 MB',
      status: 'verified'
    },
  ];

  const getFileIcon = (filename) => {
    if (filename.endsWith('.pdf')) return <FileText className="w-5 h-5 text-red-600" />;
    if (filename.endsWith('.jpg') || filename.endsWith('.png')) return <ImageIcon className="w-5 h-5 text-blue-600" />;
    return <FileCheck className="w-5 h-5 text-gray-600" />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl text-gray-900">Upload Document</h1>
        <p className="text-gray-600 mt-2">Submit medical documents to your record</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload Form */}
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload New Document
            </CardTitle>
            <CardDescription>Upload medical documents, test results, or insurance information</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="documentType">Document Type *</Label>
                <Select value={documentType} onValueChange={setDocumentType}>
                  <SelectTrigger id="documentType">
                    <SelectValue placeholder="Select document type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lab-results">Lab Results</SelectItem>
                    <SelectItem value="imaging">Imaging/X-Ray</SelectItem>
                    <SelectItem value="prescription">Prescription</SelectItem>
                    <SelectItem value="insurance">Insurance Card</SelectItem>
                    <SelectItem value="medical-report">Medical Report</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="file">Upload File *</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-600 transition-colors">
                  <Input
                    id="file"
                    type="file"
                    onChange={handleFileChange}
                    className="hidden"
                    accept=".pdf,.jpg,.jpeg,.png"
                  />
                  <label htmlFor="file" className="cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-1">
                      {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
                    </p>
                    <p className="text-xs text-gray-500">
                      PDF, JPG, PNG up to 10MB
                    </p>
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  placeholder="Add any relevant notes about this document..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-900">
                  <strong>Privacy Notice:</strong> All uploaded documents are encrypted and only accessible 
                  to you and your authorized healthcare providers.
                </p>
              </div>

              <Button type="submit" className="w-full" disabled={!selectedFile}>
                Upload Document
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Uploaded Documents */}
        <div className="space-y-4">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Uploaded Documents</CardTitle>
              <CardDescription>Your previously uploaded files</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {uploadedDocuments.map((doc) => (
                  <div key={doc.id} className="flex items-start justify-between p-3 border rounded-lg hover:bg-gray-50">
                    <div className="flex gap-3 flex-1">
                      <div className="mt-1">
                        {getFileIcon(doc.name)}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900 mb-1">{doc.name}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span>{doc.type}</span>
                          <span>•</span>
                          <span>{doc.size}</span>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(doc.uploadDate).toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric',
                              year: 'numeric' 
                            })}
                          </div>
                        </div>
                        <Badge 
                          variant={doc.status === 'verified' ? 'default' : 'outline'} 
                          className="mt-2 text-xs capitalize"
                        >
                          {doc.status}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <Button variant="ghost" size="sm">
                        <FileText className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-orange-50 border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-900 text-base">Upload Guidelines</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-orange-900">
                <li>• Ensure documents are clear and legible</li>
                <li>• File size should not exceed 10MB</li>
                <li>• Supported formats: PDF, JPG, PNG</li>
                <li>• Remove any sensitive personal information if not needed</li>
                <li>• Documents are reviewed within 24-48 hours</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UploadDocument;