
import React, { useState, useCallback } from 'react';

interface FileUploadProps {
  label: string;
  description?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ label, description }) => {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      setFileName(event.target.files[0].name);
    }
  }, []);
  
  const handleDragOver = (event: React.DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
  };
  
  const handleDrop = (event: React.DragEvent<HTMLLabelElement>) => {
      event.preventDefault();
      if(event.dataTransfer.files && event.dataTransfer.files.length > 0) {
          setFileName(event.dataTransfer.files[0].name);
          // Here you would typically handle the file upload
          event.dataTransfer.clearData();
      }
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-2">{label}</label>
      <label 
        className="flex justify-center w-full h-32 px-4 transition bg-dashboard-card border-2 border-gray-600 border-dashed rounded-md appearance-none cursor-pointer hover:border-gray-400 focus:outline-none"
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <span className="flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <span className="font-medium text-gray-400">
            {fileName ? fileName : 
            <>
                Drop files to Attach, or <span className="text-blue-400 underline">browse</span>
            </>
            }
          </span>
        </span>
        <input type="file" name="file_upload" className="hidden" onChange={handleFileChange} />
      </label>
      {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
    </div>
  );
};

export default FileUpload;
