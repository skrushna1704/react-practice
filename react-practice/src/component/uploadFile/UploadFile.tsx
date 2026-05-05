import React, { useState, useRef } from 'react';
import './UploadFile.css';

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'success' | 'error';
  progress: number;
}

const UploadFile = () => {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadType, setUploadType] = useState<'single' | 'multiple'>('single');
  const fileInputRef = useRef<HTMLInputElement>(null);

  // File validation
  const validateFile = (file: File): string | null => {
    const maxSize = 10 * 1024 * 1024; // 10MB
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/gif',
      'application/pdf',
      'text/plain',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];

    if (file.size > maxSize) {
      return 'File size must be less than 10MB';
    }

    if (!allowedTypes.includes(file.type)) {
      return 'File type not supported';
    }

    return null;
  };

  // Handle file selection
  const handleFileSelect = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const newFiles: UploadedFile[] = [];

    Array.from(selectedFiles).forEach((file) => {
      const error = validateFile(file);
      
      if (error) {
        alert(error);
        return;
      }

      const newFile: UploadedFile = {
        id: Date.now() + Math.random().toString(),
        name: file.name,
        size: file.size,
        type: file.type,
        status: 'uploading',
        progress: 0
      };

      newFiles.push(newFile);
    });

    if (uploadType === 'single' && newFiles.length > 0) {
      setFiles([newFiles[0]]);
    } else {
      setFiles(prev => [...prev, ...newFiles]);
    }

    // Simulate upload progress
    newFiles.forEach((file) => {
      simulateUpload(file.id);
    });
  };

  // Simulate file upload
  const simulateUpload = (fileId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        
        setFiles(prev => prev.map(file => 
          file.id === fileId 
            ? { ...file, status: 'success', progress: 100 }
            : file
        ));
      } else {
        setFiles(prev => prev.map(file => 
          file.id === fileId 
            ? { ...file, progress }
            : file
        ));
      }
    }, 200);
  };

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  // Remove file
  const removeFile = (fileId: string) => {
    setFiles(prev => prev.filter(file => file.id !== fileId));
  };

  // Format file size
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Get file icon based on type
  const getFileIcon = (type: string): string => {
    if (type.startsWith('image/')) return '🖼️';
    if (type === 'application/pdf') return '📄';
    if (type.startsWith('text/')) return '📝';
    if (type.includes('word')) return '📘';
    return '📁';
  };

  return (
    <div className="upload-container">
      <h1 className="upload-title">File Upload Component</h1>
      
      {/* Upload Type Selection */}
      <div className="upload-type-selector">
        <label>
          <input
            type="radio"
            value="single"
            checked={uploadType === 'single'}
            onChange={(e) => setUploadType(e.target.value as 'single' | 'multiple')}
          />
          Single File
        </label>
        <label>
          <input
            type="radio"
            value="multiple"
            checked={uploadType === 'multiple'}
            onChange={(e) => setUploadType(e.target.value as 'single' | 'multiple')}
          />
          Multiple Files
        </label>
      </div>

      {/* Drag and Drop Zone */}
      <div
        className={`upload-zone ${isDragOver ? 'drag-over' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <div className="upload-content">
          <div className="upload-icon">📁</div>
          <h3>Drag & Drop files here</h3>
          <p>or click to browse</p>
          <p className="upload-hint">
            Supported: Images, PDF, Text, Word docs (Max 10MB)
          </p>
        </div>
        
        <input
          ref={fileInputRef}
          type="file"
          multiple={uploadType === 'multiple'}
          onChange={(e) => handleFileSelect(e.target.files)}
          style={{ display: 'none' }}
          accept="image/*,.pdf,.txt,.doc,.docx"
        />
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="file-list">
          <h3>Uploaded Files ({files.length})</h3>
          
          {files.map((file) => (
            <div key={file.id} className="file-item">
              <div className="file-info">
                <span className="file-icon">{getFileIcon(file.type)}</span>
                <div className="file-details">
                  <span className="file-name">{file.name}</span>
                  <span className="file-size">{formatFileSize(file.size)}</span>
                </div>
              </div>
              
              <div className="file-status">
                {file.status === 'uploading' && (
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${file.progress}%` }}
                    ></div>
                    <span className="progress-text">{Math.round(file.progress)}%</span>
                  </div>
                )}
                
                {file.status === 'success' && (
                  <div className="status-success">
                    <span>✅ Uploaded</span>
                    <button 
                      onClick={() => removeFile(file.id)}
                      className="remove-btn"
                    >
                      🗑️
                    </button>
                  </div>
                )}
                
                {file.status === 'error' && (
                  <div className="status-error">
                    <span>❌ Error</span>
                    <button 
                      onClick={() => removeFile(file.id)}
                      className="remove-btn"
                    >
                      🗑️
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Upload Summary */}
      {files.length > 0 && (
        <div className="upload-summary">
          <div className="summary-item">
            <span>Total Files:</span>
            <span>{files.length}</span>
          </div>
          <div className="summary-item">
            <span>Total Size:</span>
            <span>{formatFileSize(files.reduce((sum, file) => sum + file.size, 0))}</span>
          </div>
          <div className="summary-item">
            <span>Completed:</span>
            <span>{files.filter(f => f.status === 'success').length}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadFile;
