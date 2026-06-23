import { useRef, useState } from 'react';
import Card from '../common/Card';

export default function ResumeUpload({ onFileSelect, selectedFile }) {
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleFile = (file) => {
    if (file && file.type === 'application/pdf') {
      onFileSelect(file);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  return (
    <Card title="Upload Resume" subtitle="PDF format only" icon="📄">
      <div
        className={`upload-zone ${dragOver ? 'upload-zone--active' : ''} ${selectedFile ? 'upload-zone--has-file' : ''}`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          hidden
          onChange={(e) => handleFile(e.target.files[0])}
        />
        {selectedFile ? (
          <div className="upload-file-info">
            <span className="upload-file-icon">✅</span>
            <span className="upload-file-name">{selectedFile.name}</span>
            <span className="upload-file-size">
              {(selectedFile.size / 1024).toFixed(1)} KB
            </span>
          </div>
        ) : (
          <>
            <span className="upload-icon">📤</span>
            <p className="upload-text">Drag & drop your resume here</p>
            <p className="upload-hint">or click to browse (PDF only)</p>
          </>
        )}
      </div>
    </Card>
  );
}
