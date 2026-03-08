import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import './CertificatePreview.css';
const CertificatePreview = ({ student }) => {
  const certRef = useRef();
  const downloadPDF = async () => {
    const canvas = await html2canvas(certRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
    });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('landscape', 'mm', 'a4');
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();
    const imgHeight = (canvas.height * pageWidth) / canvas.width;
    const y = (pageHeight - imgHeight) / 2;
    pdf.addImage(imgData, 'PNG', 0, y > 0 ? y : 0, pageWidth, imgHeight);
    pdf.save(`${student.certificateId || student.certificate_id}_certificate.pdf`);
  };
  const name = student.studentName || student.student_name;
  const certId = student.certificateId || student.certificate_id;
  const domain = student.domain;
  const startDate = student.internshipStartDate || student.internship_start_date;
  const endDate = student.internshipEndDate || student.internship_end_date;
  const issuedDate = student.issuedDate || student.issued_date || new Date().toLocaleDateString();
  return (
    <div className="certificate-wrapper">
      <div ref={certRef} className="certificate">
        <div className="certificate-header">
          <h1>Certificate of Completion</h1>
          <div className="certificate-subtitle">Internship Program</div>
        </div>
        <div className="certificate-body">
          <p className="certifies-text">This is to certify that</p>
          <div className="student-name">{name}</div>
          <div className="cert-details">
            <p>has successfully completed the internship in</p>
            <p><strong>{domain}</strong></p>
            <p>
              from <strong>{startDate}</strong> to <strong>{endDate}</strong>
            </p>
          </div>
        </div>
        <div className="certificate-footer">
          <p className="cert-id">
            Certificate ID: <strong>{certId}</strong>
          </p>
          <p className="issued-date">Issued on: {issuedDate}</p>
        </div>
      </div>
      <div className="certificate-actions">
        <button className="btn btn-primary" onClick={downloadPDF}>
          📥 Download as PDF
        </button>
      </div>
    </div>
  );
};
export default CertificatePreview;
