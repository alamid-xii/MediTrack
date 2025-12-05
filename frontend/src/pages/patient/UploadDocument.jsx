//UploadDocument.jsx
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { Badge } from '../../components/ui/badge';
import { Upload, FileText, Image as ImageIcon, FileCheck, Calendar, Trash2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import api from '../../api/axios';
import { format } from 'date-fns';

export const UploadDocument = () => {
  const [documentType, setDocumentType] = useState('');
  const [description, setDescription] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [documentTypes, setDocumentTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadedDocuments, setUploadedDocuments] = useState([]);

  useEffect(() => {
    loadDocumentTypes();
    loadUploadedDocuments();
  }, []);

  const loadDocumentTypes = async () => {
    try {
      const response = await api.get('/api/document-types');
      const types = response.data?.data || [];
      setDocumentTypes(Array.isArray(types) ? types : []);
    } catch (err) {
      console.error('Failed to load document types:', err);
      toast.error('Failed to load document types');
    } finally {
      setLoading(false);
    }
  };

  const loadUploadedDocuments = async () => {
    try {
      const response = await api.get('/api/documents');
      const docs = response.data?.data || [];
      setUploadedDocuments(Array.isArray(docs) ? docs : []);
    } catch (err) {
      console.error('Failed to load documents:', err);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!documentType || !selectedFile) {
      toast.error('Please select a document type and file');
      return;
    }

    try {
      setUploading(true);
      const formData = new FormData();
      formData.append('document_type_id', documentType);
      formData.append('file', selectedFile);
      if (description) {
        formData.append('description', description);
      }

      const response = await api.post('/api/documents', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data?.success || response.status === 201) {
        toast.success('Document uploaded successfully');
        setDocumentType('');
        setDescription('');
        setSelectedFile(null);
        await loadUploadedDocuments();
      }
    } catch (err) {
      console.error('Failed to upload document:', err);
      const errorMsg = err.response?.data?.message || 'Failed to upload document';
      toast.error(errorMsg);
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteDocument = async (docId) => {
    try {
      await api.delete(`/api/documents/${docId}`);
      toast.success('Document deleted successfully');
      await loadUploadedDocuments();
    } catch (err) {
      console.error('Failed to delete document:', err);
      toast.error('Failed to delete document');
    }
  };

  const getFileIcon = (filename) => {
    if (filename.endsWith('.pdf')) return <FileText className="w-5 h-5 text-red-600" />;
    if (filename.endsWith('.jpg') || filename.endsWith('.png')) return <ImageIcon className="w-5 h-5 text-blue-600" />;
    return <FileCheck className="w-5 h-5 text-gray-600" />;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-[#01377D]">Upload Document</h1>
        <p className="text-[#009DD1] mt-2">Submit medical documents to your record</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Upload Form */}
        <Card className="border-[#97E7F5] shadow-sm bg-white">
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
                  <SelectContent className="bg-blue-50">
                    {loading ? (
                      <div className="p-2 text-sm text-gray-500">Loading types...</div>
                    ) : documentTypes.length === 0 ? (
                      <div className="p-2 text-sm text-gray-500">No document types available</div>
                    ) : (
                      documentTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id.toString()}>
                          {type.name}
                        </SelectItem>
                      ))
                    )}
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

              <Button type="submit" className="w-full border-2 border-[#01377D] bg-[#009DD1] text-white hover:bg-[#007ea8]" disabled={!selectedFile || uploading}>
                {uploading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  'Upload Document'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Uploaded Documents */}
        <div className="space-y-4">
          <Card className="border-[#97E7F5] shadow-sm bg-white">
              <CardHeader>
              <CardTitle className="text-[#01377D]">Uploaded Documents</CardTitle>
              <CardDescription className="text-[#009DD1]">Your previously uploaded files</CardDescription>
            </CardHeader>
            <CardContent>
              {uploadedDocuments.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No documents uploaded yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {uploadedDocuments.map((doc) => (
                    <div key={doc.id} className="flex items-start justify-between p-3 border rounded-lg hover:bg-gray-50">
                      <div className="flex gap-3 flex-1">
                        <div className="mt-1">
                          {getFileIcon(doc.file_path || doc.name)}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-[#01377D] mb-1 font-medium">{doc.title || doc.name}</p>
                          <div className="flex items-center gap-3 text-xs text-gray-500">
                            <span>{doc.document_type?.name || doc.type || 'Document'}</span>
                            <span>•</span>
                            <div className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {format(new Date(doc.created_at || doc.uploadDate), 'MMM dd, yyyy')}
                            </div>
                          </div>
                          {doc.status && (
                            <Badge 
                              variant={doc.status === 'verified' ? 'default' : 'outline'} 
                              className="mt-2 text-xs capitalize"
                            >
                              {doc.status}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-1">
                        {doc.file_path && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => window.open(`/storage/${doc.file_path}`, '_blank')}
                          >
                            <FileText className="w-4 h-4 text-[#009DD1]" />
                          </Button>
                        )}
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => handleDeleteDocument(doc.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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