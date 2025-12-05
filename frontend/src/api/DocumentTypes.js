import api from './axios';

export const listDocumentTypes = async (params = {}) => {
  return api.get('/document-types', { params });
};

export const addDocumentType = async (data) => {
  return api.post('/document-types', data);
};

export const updateDocumentType = async (id, data) => {
  return api.put(`/document-types/${id}`, data);
};

export const deleteDocumentType = async (id) => {
  return api.delete(`/document-types/${id}`);
};

export const toggleDocumentTypeStatus = async (id, isActive) => {
  return api.put(`/document-types/${id}`, { is_active: isActive });
};
