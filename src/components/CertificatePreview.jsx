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
    const certId = student.certificate_id || student.certificateId;
    pdf.save(`${certId}_certificate.pdf`);
  };

  const name       = student.student_name || student.studentName;
  const certId     = student.certificate_id || student.certificateId;
  const domain     = student.domain;
  const startDate  = student.internship_start_date || student.internshipStartDate;
  const endDate    = student.internship_end_date || student.internshipEndDate;
  const issuedDate = student.issued_date || student.issuedDate || new Date().toLocaleDateString();

  return (
    <div className="certificate-wrapper">
      <div ref={certRef} className="certificate">
        <div className="certificate-header">
          <div className="cert-logo">✦</div>
          <h1>Certificate of Completion</h1>
          <div className="certificate-subtitle">Internship Program</div>
        </div>
        <div className="certificate-body">
          <p className="certifies-text">This is to certify that</p>
          <div className="student-name">{name}</div>
          <div className="cert-details">
            <p>has successfully completed the internship in</p>
            <p className="domain-text"><strong>{domain}</strong></p>
            <p>
              from <strong>{startDate}</strong> to <strong>{endDate}</strong>
            </p>
          </div>
          <div className="cert-seal">
            <div className="seal-circle">✓</div>
          </div>
        </div>
        <div className="certificate-footer">
          <div className="footer-left">
            <div className="signature-line"></div>
            <p className="signature-label">Authorized Signatory</p>
          </div>
          <div className="footer-right">
            <p className="cert-id">Certificate ID: <strong>{certId}</strong></p>
            <p className="issued-date">Issued: {issuedDate}</p>
          </div>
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
