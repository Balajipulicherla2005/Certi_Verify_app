// import React, { useRef } from 'react';
// import html2canvas from 'html2canvas';
// import jsPDF from 'jspdf';
// import './CertificatePreview.css';

// const CertificatePreview = ({ student }) => {
//   const certRef = useRef();

//   const downloadPDF = async () => {
//     const canvas = await html2canvas(certRef.current, {
//       scale: 2,
//       useCORS: true,
//       backgroundColor: '#ffffff',
//     });
//     const imgData = canvas.toDataURL('image/png');
//     const pdf = new jsPDF('landscape', 'mm', 'a4');
//     const pageWidth = pdf.internal.pageSize.getWidth();
//     const pageHeight = pdf.internal.pageSize.getHeight();
//     const imgHeight = (canvas.height * pageWidth) / canvas.width;
//     const y = (pageHeight - imgHeight) / 2;
//     pdf.addImage(imgData, 'PNG', 0, y > 0 ? y : 0, pageWidth, imgHeight);
//     const certId = student.certificate_id || student.certificateId;
//     pdf.save(`${certId}_certificate.pdf`);
//   };

//   const name       = student.student_name || student.studentName;
//   const certId     = student.certificate_id || student.certificateId;
//   const domain     = student.domain;
//   const startDate  = student.internship_start_date || student.internshipStartDate;
//   const endDate    = student.internship_end_date || student.internshipEndDate;
//   const issuedDate = student.issued_date || student.issuedDate || new Date().toLocaleDateString();

//   return (
//     <div className="certificate-wrapper">
//       <div ref={certRef} className="certificate">
//         <div className="certificate-header">
//           <div className="cert-logo">✦</div>
//           <h1>Certificate of Completion</h1>
//           <div className="certificate-subtitle">Internship Program</div>
//         </div>
//         <div className="certificate-body">
//           <p className="certifies-text">This is to certify that</p>
//           <div className="student-name">{name}</div>
//           <div className="cert-details">
//             <p>has successfully completed the internship in</p>
//             <p className="domain-text"><strong>{domain}</strong></p>
//             <p>
//               from <strong>{startDate}</strong> to <strong>{endDate}</strong>
//             </p>
//           </div>
//           <div className="cert-seal">
//             <div className="seal-circle">✓</div>
//           </div>
//         </div>
//         <div className="certificate-footer">
//           <div className="footer-left">
//             <div className="signature-line"></div>
//             <p className="signature-label">Authorized Signatory</p>
//           </div>
//           <div className="footer-right">
//             <p className="cert-id">Certificate ID: <strong>{certId}</strong></p>
//             <p className="issued-date">Issued: {issuedDate}</p>
//           </div>
//         </div>
//       </div>
//       <div className="certificate-actions">
//         <button className="btn btn-primary" onClick={downloadPDF}>
//           📥 Download as PDF
//         </button>
//       </div>
//     </div>
//   );
// };

// export default CertificatePreview;









// import React, { useRef } from "react";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import "./CertificatePreview.css";

// const CertificatePreview = ({ student }) => {

//   const certRef = useRef();

//   const downloadPDF = async () => {

//     const canvas = await html2canvas(certRef.current, {
//       scale: 2,
//       useCORS: true,
//       backgroundColor: "#ffffff",
//     });

//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF("landscape", "mm", "a4");

//     const pageWidth = pdf.internal.pageSize.getWidth();
//     const pageHeight = pdf.internal.pageSize.getHeight();

//     const imgHeight = (canvas.height * pageWidth) / canvas.width;
//     const y = (pageHeight - imgHeight) / 2;

//     pdf.addImage(imgData, "PNG", 0, y > 0 ? y : 0, pageWidth, imgHeight);

//     const certId = student.certificateId;

//     pdf.save(`${certId}_certificate.pdf`);
//   };

//   return (

//     <div className="certificate-wrapper">

//       <div ref={certRef} className="certificate">

//         {/* HEADER */}

//         <div className="certificate-header">

//           <div className="cert-logo">✦</div>

//           <h1>CERTIFICATE OF COMPLETION</h1>

//           <div className="certificate-subtitle">
//             INTERNSHIP PROGRAM
//           </div>

//         </div>

//         {/* BODY */}

//         <div className="certificate-body">

//           <p>This is to certify that</p>

//           <h2 className="student-name">
//             {student.studentName}
//           </h2>

//           <p>
//             has successfully completed the internship in
//           </p>

//           <h3>
//             {student.domain}
//           </h3>

//           <p>
//             from {student.internshipStartDate} to {student.internshipEndDate}
//           </p>

//           <div className="cert-seal">

//             <div className="seal-circle">✓</div>

//           </div>

//         </div>

//         {/* FOOTER */}

//         <div className="certificate-footer">

//           <div className="footer-left">

//             <div className="signature-section">

//               <p className="signature-name">
//                 Balaji Kumar
//               </p>
              
//              <p className="signature-name">
//                 {student.signatory}
//              </p>

//               <div className="signature-line"></div>

//               <p className="signature-label">
//                 AUTHORIZED SIGNATORY
//               </p>

//             </div>

//           </div>

//           <div className="footer-right">

//             <p className="cert-id">
//               Certificate ID: <strong>{student.certificateId}</strong>
//             </p>

//             <p className="issued-date">
//               Issued: {new Date().toLocaleDateString()}
//             </p>

//           </div>
           
 
//         </div>

//       </div>

//       {/* DOWNLOAD BUTTON */}

//       <div className="certificate-actions">

//         <button
//           className="btn btn-primary"
//           onClick={downloadPDF}
//         >
//           📥 Download as PDF
//         </button>

//       </div>

//     </div>

//   );

// };

// export default CertificatePreview;





// import React, { useRef } from "react";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import "./CertificatePreview.css";

// const CertificatePreview = ({ student }) => {

//   const certRef = useRef();

//   const downloadPDF = async () => {

//     const canvas = await html2canvas(certRef.current, {
//       scale: 2,
//       useCORS: true,
//       backgroundColor: "#ffffff",
//     });

//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF("landscape", "mm", "a4");

//     const pageWidth = pdf.internal.pageSize.getWidth();
//     const pageHeight = pdf.internal.pageSize.getHeight();

//     // const imgHeight = (canvas.height * pageWidth) / canvas.width;
//     // const y = (pageHeight - imgHeight) / 2;

//     // pdf.addImage(imgData, "PNG", 0, y > 0 ? y : 0, pageWidth, imgHeight);

//     const certId = student.certificateId;

//     pdf.save(`${certId}_certificate.pdf`);
//   };

//   return (

//     <div className="certificate-wrapper">

//       <div ref={certRef} className="certificate">

//         {/* HEADER */}

//         <div className="certificate-header">

//           <div className="cert-logo">✦</div>

//           <h1>CERTIFICATE OF COMPLETION</h1>

//           <div className="certificate-subtitle">
//             INTERNSHIP PROGRAM
//           </div>

//         </div>

//         {/* BODY */}

//         <div className="certificate-body">

//           <p>This is to certify that</p>

//           <h2 className="student-name">
//             {student.studentName}
//           </h2>

//           <p>
//             has successfully completed the internship in
//           </p>

//           <h3>
//             {student.domain}
//           </h3>

//           <p>
//             from {student.internshipStartDate} to {student.internshipEndDate}
//           </p>

//           <div className="cert-seal">
//             <div className="seal-circle">✓</div>
//           </div>

//         </div>

//         {/* FOOTER */}

//         <div className="certificate-footer">

//           <div className="footer-left">

//             {/* <p className="signature-name">
//               {student.signatory || "ARJUN MEHTA"}
//             </p>

//             {/* <div className="signature-line"></div>

//             <p className="signature-label">
//               <strong>Arjun Mehta</strong> <br />
//               Director, <br />
//               Amdox Technologies
//             // </p> } */}


//                 <p className="signature-name">
//                  <i>Arjun Meha</i>
//                 </p>
//               <div className="signature-line"></div> 
            
//             <p className="signature-name">
//                 ARJUN MEHTA
//                 </p>

//               <p className="signature-label">
//                Director,  <br />
//                Amdox Technologies
//                </p>
//           </div>


//           <div className="footer-right">

//             <p className="cert-id">
//               Certificate ID: <strong>{student.certificateId}</strong>
//             </p>

//             <p className="issued-date">
//               Issued: {student.issuedDate}
//             </p>

//           </div>

//         </div>

//       </div>

//       {/* DOWNLOAD BUTTON */}

//       {/* <div className="certificate-actions">

//         <button
//           className="btn btn-primary"
//           onClick={downloadPDF}
//         >
//           📥 Download as PDF
//         </button>

//       </div> */}

//   const downloadPDF = async () => {

//       // const canvas = await html2canvas(certRef.current, {
//         scale: 2,
//         useCORS: true,
//         backgroundColor: "#ffffff"
//         });

//   const imgData = canvas.toDataURL("image/png");

//   const pdf = new jsPDF("landscape", "mm", "a4");

//   const pageWidth = pdf.internal.pageSize.getWidth();
//   const pageHeight = pdf.internal.pageSize.getHeight();

//   const imgWidth = pageWidth;
//   const imgHeight = (canvas.height * imgWidth) / canvas.width;

//   const y = (pageHeight - imgHeight) / 2;

//   pdf.addImage(
//     imgData,
//     "PNG",
//     0,
//     y > 0 ? y : 0,
//     imgWidth,
//     imgHeight > pageHeight ? pageHeight : imgHeight
//   );

//   const certId = student.certificateId;

//   pdf.save(`${certId}_certificate.pdf`);

//    };

//     </div>

//   );

// };

// export default CertificatePreview;





// import React, { useRef } from "react";
// import html2canvas from "html2canvas";
// import jsPDF from "jspdf";
// import "./CertificatePreview.css";

// const CertificatePreview = ({ student }) => {

//   const certRef = useRef();

//   const downloadPDF = async () => {

//     const canvas = await html2canvas(certRef.current, {
//       scale: 2,
//       useCORS: true,
//       backgroundColor: "#ffffff"
//     });

//     const imgData = canvas.toDataURL("image/png");

//     const pdf = new jsPDF("landscape", "mm", "a4");

//     const pageWidth = pdf.internal.pageSize.getWidth();
//     const pageHeight = pdf.internal.pageSize.getHeight();

//     const imgWidth = pageWidth;
//     const imgHeight = (canvas.height * imgWidth) / canvas.width;

//     const y = (pageHeight - imgHeight) / 2;

//     pdf.addImage(
//       imgData,
//       "PNG",
//       0,
//       y > 0 ? y : 0,
//       imgWidth,
//       imgHeight > pageHeight ? pageHeight : imgHeight
//     );

//     const certId = student.certificateId;

//     pdf.save(`${certId}_certificate.pdf`);
//   };

//   return (

//     <div className="certificate-wrapper">

//       <div ref={certRef} className="certificate">

//         {/* HEADER */}

//         <div className="certificate-header">

//           <div className="cert-logo">✦</div>

//           <h1>CERTIFICATE OF COMPLETION</h1>

//           <div className="certificate-subtitle">
//             INTERNSHIP PROGRAM
//           </div>

//         </div>

//         {/* BODY */}

//         <div className="certificate-body">

//           <p>This is to certify that</p>

//           <h2 className="student-name">
//             {student.studentName}
//           </h2>

//           <p>
//             has successfully completed the internship in
//           </p>

//           <h3>
//             {student.domain}
//           </h3>

//           <p>
//             from {student.internshipStartDate} to {student.internshipEndDate}
//           </p>

//           <div className="cert-seal">
//             <div className="seal-circle">✓</div>
//           </div>

//         </div>

//         {/* FOOTER */}

//         <div className="certificate-footer">

//           <div className="footer-left">

//             <p className="signature-name">
//               <i>Arjun Mehta</i>
//             </p>

//             <div className="signature-line"></div>

//             <p className="signature-name">
//               <strong>ARJUN MEHTA</strong>
//             </p>

//             <p className="signature-label">
//               Director <br />
//               Amdox Technologies
//             </p>

//           </div>

//           <div className="footer-right">

//             <p className="cert-id">
//               Certificate ID: <strong>{student.certificateId}</strong>
//             </p>

//             <p className="issued-date">
//               Issued: {student.issuedDate}
//             </p>

//           </div>

//         </div>

//       </div>

//       {/* DOWNLOAD BUTTON */}

//       <div className="certificate-actions">

//         <button
//           className="btn btn-primary"
//           onClick={downloadPDF}
//         >
//           📥 Download as PDF
//         </button>

//       </div>

//     </div>

//   );

// };

// export default CertificatePreview;












import React, { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./CertificatePreview.css";

const CertificatePreview = ({ student }) => {

  const certRef = useRef();

  const downloadPDF = async () => {

    const canvas = await html2canvas(certRef.current, {
      scale: 3,
      useCORS: true,
      backgroundColor: "#ffffff"
    });

    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("landscape", "mm", "a4");

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pageWidth - 10; // margin
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    const x = 5;
    const y = (pageHeight - imgHeight) / 2;

    pdf.addImage(imgData, "PNG", x, y, imgWidth, imgHeight);

    pdf.save(`${student.certificateId}_certificate.pdf`);
  };

  return (

    <div className="certificate-wrapper">

      <div ref={certRef} className="certificate">

        {/* HEADER */}

        <div className="certificate-header">

          <div className="cert-logo">✦</div>

          <h1>CERTIFICATE OF COMPLETION</h1>

          <div className="certificate-subtitle">
            INTERNSHIP PROGRAM
          </div>

        </div>

        {/* BODY */}

        <div className="certificate-body">

          <p>This is to certify that</p>

          <h2 className="student-name">
            {student.studentName}
          </h2>

          <p>
            has successfully completed the internship in
          </p>

          <h3>
            {student.domain}
          </h3>

          <p>
            from {student.internshipStartDate} to {student.internshipEndDate}
          </p>

          <div className="cert-seal">
            <div className="seal-circle">✓</div>
          </div>

        </div>

        {/* FOOTER */}

        <div className="certificate-footer">

          <div className="footer-left">

            <p className="signature-name">
              <i>Arjun Mehta</i>
            </p>

            <div className="signature-line"></div>

            <p className="signature-name">
              <strong>ARJUN MEHTA</strong>
            </p>

            <p className="signature-label">
              Director, <br />
              Amdox Technologies
            </p>

          </div>

          <div className="footer-right">

            <p className="cert-id">
              Certificate ID: <strong>{student.certificateId}</strong>
            </p>

            <p className="issued-date">
              Issued: {student.issuedDate}
            </p>

          </div>

        </div>

      </div>

      {/* DOWNLOAD BUTTON */}

      <div className="certificate-actions">

        <button
          className="btn btn-primary"
          onClick={downloadPDF}
        >
          📥 Download as PDF
        </button>

      </div>

    </div>

  );

};

export default CertificatePreview;