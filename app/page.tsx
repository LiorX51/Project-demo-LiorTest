"use client";

import { useState, useEffect } from "react";
import styles from "./upload.module.css";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  url: string;
}

export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);

  useEffect(() => {
    callDB();
  }, []);

  const callDB = async () => {
    const res = await fetch("/api/db", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    console.log(await res.json());
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const fileUrl = URL.createObjectURL(file);
      
      const newFile: UploadedFile = {
        name: file.name,
        size: file.size,
        type: file.type,
        url: fileUrl
      };
      
      setUploadedFiles([...uploadedFiles, newFile]);
    }
  };

  const openFile = (url: string) => {
    window.open(url, '_blank');
  };

  const handleSubmit = () => {
    if (uploadedFiles.length === 0) {
      alert('אנא העלה לפחות קובץ אחד');
      return;
    }
    // TODO: Add submit logic here
    console.log('Submitting files:', uploadedFiles);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className={styles.container}>
      <div className={styles.backgroundPattern}></div>
      
      <main className={styles.mainCard}>
        <div className={styles.card}>
          <div className={styles.header}>
            <h1 className={styles.title}>
              מערכת ניהול מסמכים - נדל"ן
            </h1>
            <p className={styles.subtitle}>
              העלה חוזים, תכניות בניין ומסמכי נכס בצורה מאובטחת
            </p>
          </div>

          <div className={styles.uploadArea}>
            <input
              type="file"
              id="fileUpload"
              onChange={handleFileUpload}
              className={styles.hiddenInput}
              accept=".pdf,.doc,.docx,.jpg,.png"
            />
            <label htmlFor="fileUpload" className={styles.uploadLabel}>
              <svg className={styles.uploadIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span className={styles.uploadText}>
                לחץ להעלאת מסמך
              </span>
            </label>
          </div>

          <p className={styles.infoText}>
            קבצים נתמכים: PDF
          </p>

          {uploadedFiles.length > 0 && (
            <>
              <div className={styles.filesContainer}>
                <h3 className={styles.filesTitle}>קבצים שהועלו:</h3>
                {uploadedFiles.map((file, index) => (
                  <div key={index} className={styles.fileItem}>
                    <button className={styles.fileInfo} onClick={() => openFile(file.url)}>
                      <div className={styles.fileIcon}>📄</div>
                      <div className={styles.fileDetails}>
                        <div className={styles.fileName}>{file.name}</div>
                        <div className={styles.fileSize}>{formatFileSize(file.size)}</div>
                      </div>
                    </button>
                  </div>
                ))}
              </div>
              
              <button className={styles.submitButton} onClick={handleSubmit}>
                שלח מסמכים
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
