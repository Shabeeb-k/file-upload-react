import React, { useState } from "react";
import axios from "axios";
import './Fileupload.css';

function Fileuploader() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);

  const handleFiles = (newFiles) => {
    const validFiles = Array.from(newFiles).filter((file) =>
      file.type.startsWith("image/")
    );
    if (validFiles.length < newFiles.length) {
      alert("Only image files (jpg, jpeg, png, gif) are allowed!");
    }
    const updatedFiles = [...files, ...validFiles];
    setFiles(updatedFiles);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const uploadFiles = async () => {
    if (files.length === 0) return;

    const formData = new FormData();
    files.forEach((file) => {
      formData.append("files", file); // "files" must match backend field name
    });

    try {
      setUploading(true);

      const response = await axios.post(
        "http://localhost:5000/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("Upload success:", response.data);
      alert("Files uploaded successfully!");
      setFiles([]);
    } catch (error) {
      console.error(" Upload failed:", error);
      alert("Upload failed. Try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="uploader-container">
      {/* Upload Box */}
      <div
        className="upload-box"
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <input
          type="file"
          multiple
          accept="image/*"
          className="file-input"
          id="fileInput"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <label htmlFor="fileInput" className="upload-label">
          <div className="upload-icon">⬆</div>
          <span className="upload-text">Upload a file</span>
          <span className="upload-subtext">or drag and drop</span>
          <span className="upload-hint">
            Image files (jpg, jpeg, png) up to 100MB
          </span>
        </label>
      </div>

      {/* File List */}
      {files.length > 0 && (
        <div className="file-list">
          {files.map((file, index) => (
            <div key={index} className="file-item">
              <div className="file-info">
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="file-thumb"
                />
                <div>
                  <p className="file-name">{file.name}</p>
                  <p className="file-size">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <button
                onClick={() => removeFile(index)}
                className="remove-btn"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Button */}
      {files.length > 0 && (
        <button
          className="upload-btn"
          onClick={uploadFiles}
          disabled={uploading}
        >
          {uploading ? "Uploading..." : "Upload Files"}
        </button>
      )}
    </div>
  );
}
export default Fileuploader;