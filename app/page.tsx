// "use client";

// import { useState, useEffect } from "react";
// import styles from "./upload.module.css";

// interface UploadedFile {
//   name: string;
//   size: number;
//   type: string;
//   url: string;
//   file?: File;
//   analysis?: {
//     נושא_מרכזי: string;
//     פריטי_פעולה: string;
//     סיכום: string;
//   };
// }

// export default function Home() {
//   const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
//   const [analyzing, setAnalyzing] = useState(false);
//   const [analysisError, setAnalysisError] = useState("");
//   // useEffect(() => {
//   //   callDB();
//   // }, []);

//   // const callDB = async () => {
//   //   const res = await fetch("/api/db", {
//   //     method: "POST",
//   //     headers: { "Content-Type": "application/json" },
//   //   });
//   //   console.log(await res.json());
//   // };

//   const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = e.target.files;
//     if (files && files.length > 0) {
//       const file = files[0];
//       const fileUrl = URL.createObjectURL(file);
      
//       const newFile: UploadedFile = {
//         name: file.name,
//         size: file.size,
//         type: file.type,
//         url: fileUrl,
//         file
//       };
      
//       setUploadedFiles([...uploadedFiles, newFile]);
//       setAnalysisError("");
//     }
//   };

//   const openFile = (url: string) => {
//     window.open(url, '_blank');
//   };

//   const handleSubmit = async () => {
//     if (uploadedFiles.length === 0) {
//       alert('אנא העלה לפחות קובץ אחד');
//       return;
//     }

//     try {
//       const formData = new FormData();
//       uploadedFiles.forEach((f, idx) => {
//         if (f.file) formData.append('file', f.file, f.name);
//       });

//       const res = await fetch('/api/db', {
//         method: 'POST',
//         body: formData,
//       });

//       if (!res.ok) {
//         const err = await res.text();
//         console.error('Upload failed:', err);
//         alert('שגיאה בהעלאת הקבצים');
//         return;
//       }

//       const data = await res.json();
//       console.log('Server response:', data);
//       alert('הקבצים הועלו בהצלחה');
//       setUploadedFiles([]);
//     } catch (error) {
//       console.error(error);
//       alert('שגיאה ברשת, נסה שוב');
//     }
//   };

//   const formatFileSize = (bytes: number) => {
//     if (bytes < 1024) return bytes + ' B';
//     if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
//     return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
//   };

//   return (
//     <div className={styles.container}>
//       <div className={styles.backgroundPattern}></div>
      
//       <main className={styles.mainCard}>
//         <div className={styles.card}>
//           <div className={styles.header}>
//             <h1 className={styles.title}>
//               מערכת ניהול מסמכים - נדל"ן
//             </h1>
//             <p className={styles.subtitle}>
//               העלה חוזים, תכניות בניין ומסמכי נכס בצורה מאובטחת
//             </p>
//           </div>

//           <div className={styles.uploadArea}>
//             <input
//               type="file"
//               id="fileUpload"
//               onChange={handleFileUpload}
//               className={styles.hiddenInput}
//               accept=".pdf,.doc,.docx,.jpg,.png"
//             />
//             <label htmlFor="fileUpload" className={styles.uploadLabel}>
//               <svg className={styles.uploadIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
//               </svg>
//               <span className={styles.uploadText}>
//                 לחץ להעלאת מסמך
//               </span>
//             </label>
//           </div>

//           <p className={styles.infoText}>
//             קבצים נתמכים: PDF
//           </p>

//           {uploadedFiles.length > 0 && (
//             <>
//               <div className={styles.filesContainer}>
//                 <h3 className={styles.filesTitle}>קבצים שהועלו:</h3>
//                 {uploadedFiles.map((file, index) => (
//                   <div key={index} className={styles.fileItem}>
//                     <button className={styles.fileInfo} onClick={() => openFile(file.url)}>
//                       <div className={styles.fileIcon}>📄</div>
//                       <div className={styles.fileDetails}>
//                         <div className={styles.fileName}>{file.name}</div>
//                         <div className={styles.fileSize}>{formatFileSize(file.size)}</div>
//                       </div>
//                     </button>
//                   </div>
//                 ))}
//               </div>
              
//               <button className={styles.submitButton} onClick={handleSubmit}>
//                 שלח מסמכים
//               </button>
//             </>
//           )}
//         </div>
//       </main>
//     </div>
//   );
// }

"use client";
import { useState } from "react";
import styles from "./upload.module.css";

interface UploadedFile {
  name: string;
  size: number;
  type: string;
  url: string;
  file?: File;
  analysis?: {
    נושא_מרכזי: string;
    "בן כמה הילד?": string;  // Your custom questions
    סיכום: string;
  };
}

export default function Home() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      const fileUrl = URL.createObjectURL(file);
      
      const newFile: UploadedFile = {
        name: file.name,
        size: file.size,
        type: file.type,
        url: fileUrl,
        file
      };
      
      setUploadedFiles([...uploadedFiles, newFile]);
      setAnalysisError("");
    }
  };

    const analyzeFile = async (file: UploadedFile) => {
    if (!file.file) return;

    setAnalyzing(true);
    setAnalysisError("");

    try {
      const formData = new FormData();
      formData.append('file', file.file, file.name);

      const res = await fetch('/api/db', {  // Make sure this matches your API path
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      console.log('API Response:', data);  // DEBUG - check console

      if (data.success && data.answers) {
        // ✅ ALERT SHOWS HERE
        const answersText = `
  📄 ניתוח AI עבור: ${file.name}

  נושא מרכזי: ${data.answers['מה הנושא המרכזי של המסמך?'] || 'לא נמצא'}
  בן כמה הילד?: ${data.answers['בן כמה הילד?'] || 'לא נמצא'}
  סיכום: ${data.answers['תן סיכום ב-50 מילים.'] || 'לא נמצא'}
        `.trim();
        
        alert(answersText);  // ✅ THIS SHOWS THE ALERT
        
        // Update file state
        setUploadedFiles(prev => 
          prev.map(f => 
            f.url === file.url 
              ? { ...f, analysis: data.answers }
              : f
          )
        );
      } else {
        console.error('No success:', data);
        setAnalysisError(data.error || "שגיאת ניתוח");
      }
    } catch (error) {
      console.error('Fetch error:', error);
      setAnalysisError('שגיאת רשת');
    } finally {
      setAnalyzing(false);
    }
  };


  const openFile = (url: string) => {
    window.open(url, '_blank');
  };

  const handleSubmit = async () => {
    if (uploadedFiles.length === 0) {
      alert('אנא העלה לפחות קובץ אחד');
      return;
    }

    // Analyze all files first (uses your API)
    for (const file of uploadedFiles) {
      if (file.file && !file.analysis) {
        await analyzeFile(file);
      }
    }

    alert('ניתוח הושלם! הקבצים נשמרו עם ניתוח AI');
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
              העלה חוזים, תכניות בניין ומסמכי נכס עם ניתוח AI אוטומטי
            </p>
          </div>

          <div className={styles.uploadArea}>
            <input
              type="file"
              id="fileUpload"
              onChange={handleFileUpload}
              className={styles.hiddenInput}
              accept=".pdf"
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
            קבצים נתמכים: PDF | ניתוח AI בעברית
          </p>

          {analysisError && (
            <div className={styles.errorMessage}>
              ⚠️ {analysisError}
            </div>
          )}

          {uploadedFiles.length > 0 && (
            <>
              <div className={styles.filesContainer}>
                <h3 className={styles.filesTitle}>קבצים שהועלו:</h3>
                {uploadedFiles.map((file, index) => (
                  <div key={index} className={styles.fileItem}>
                    <div className={styles.fileRow}>
                      <button 
                        className={styles.fileInfo} 
                        onClick={() => openFile(file.url)}
                      >
                        <div className={styles.fileIcon}>📄</div>
                        <div className={styles.fileDetails}>
                          <div className={styles.fileName}>{file.name}</div>
                          <div className={styles.fileSize}>{formatFileSize(file.size)}</div>
                        </div>
                      </button>
                      
                      {/* AI Analysis Button */}
                      <button 
                        onClick={() => analyzeFile(file)}
                        disabled={analyzing || !!file.analysis}
                        className={`${styles.analyzeButton} ${file.analysis ? styles.analyzed : ''}`}
                      >
                        {analyzing ? 'מנתח...' : file.analysis ? '✓ מנותח' : '🔍 נתח AI'}
                      </button>
                    </div>

                    {/* YOUR Custom Analysis Results */}
                    {file.analysis && (
                      <div className={styles.analysisResults}>
                        <div className={styles.analysisItem}>
                          <strong>נושא מרכזי:</strong> {file.analysis.נושא_מרכזי}
                        </div>
                        <div className={styles.analysisItem}>
                          <strong>בן כמה הילד?:</strong> {file.analysis["בן כמה הילד?"]}
                        </div>
                        <div className={styles.analysisItem}>
                          <strong>סיכום:</strong> {file.analysis.סיכום}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <button 
                className={styles.submitButton} 
                onClick={handleSubmit}
                disabled={analyzing}
              >
                {analyzing ? 'מנתח קבצים...' : 'שלח מסמכים עם ניתוח AI'}
              </button>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
