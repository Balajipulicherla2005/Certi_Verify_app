
/* Student data store using localStorage */
const STUDENTS_KEY = 'cert_verify_students';
// Get all students
export const getStudents = () => {
  try {
    return JSON.parse(localStorage.getItem(STUDENTS_KEY) || '[]');
  } catch {
    return [];
  }
};
// Save all students
export const saveStudents = (students) => {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
};
// Add students (skip duplicates by certificate ID)
export const addStudents = (newStudents) => {
  const existing = getStudents();
  const existingIds = new Set(existing.map((s) => s.certificateId));
  const unique = newStudents.filter((s) => !existingIds.has(s.certificateId));
  const duplicates = newStudents.length - unique.length;
  saveStudents([...existing, ...unique]);
  return { added: unique.length, duplicates };
};
// Add single student
export const addSingleStudent = (student) => {
  const existing = getStudents();
  const newStudent = {
    ...student,
    id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
    certificateId: student.certificateId || generateCertificateId(),
    issuedDate: new Date().toISOString().split('T')[0],
    status: 'active',
  };
  saveStudents([...existing, newStudent]);
  return newStudent;
};
// Find by certificate ID
export const findStudentByCertificateId = (certId) => {
  return getStudents().find(
    (s) => s.certificateId.toLowerCase() === certId.toLowerCase()
  );
};
// Delete student
export const deleteStudent = (id) => {
  const students = getStudents().filter((s) => s.id !== id);
  saveStudents(students);
  return students;
};
// Generate unique certificate ID
export const generateCertificateId = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'CERT-';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};
// Validate rows from Excel upload
export const validateStudentData = (rows) => {
  const errors = [];
  const valid = [];
  rows.forEach((row, index) => {
    const rowNum = index + 2;
    const name = String(row['Student Name'] || row['student_name'] || row['Name'] || row['name'] || '').trim();
    const email = String(row['Email'] || row['email'] || '').trim();
    const domain = String(row['Domain'] || row['domain'] || row['Internship Domain'] || '').trim();
    const startDate = String(row['Start Date'] || row['start_date'] || row['Internship Start Date'] || '').trim();
    const endDate = String(row['End Date'] || row['end_date'] || row['Internship End Date'] || '').trim();
    const certId = String(row['Certificate ID'] || row['certificate_id'] || '').trim();
    let hasError = false;
    if (!name) {
      errors.push({ row: rowNum, field: 'Student Name', message: 'Name is required' });
      hasError = true;
    }
    if (!email) {
      errors.push({ row: rowNum, field: 'Email', message: 'Email is required' });
      hasError = true;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.push({ row: rowNum, field: 'Email', message: 'Invalid email format' });
      hasError = true;
    }
    if (!domain) {
      errors.push({ row: rowNum, field: 'Domain', message: 'Domain is required' });
      hasError = true;
    }
    if (!startDate) {
      errors.push({ row: rowNum, field: 'Start Date', message: 'Start date is required' });
      hasError = true;
    }
    if (!endDate) {
      errors.push({ row: rowNum, field: 'End Date', message: 'End date is required' });
      hasError = true;
    }
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      errors.push({ row: rowNum, field: 'Dates', message: 'Start date must be before end date' });
      hasError = true;
    }
    if (!hasError) {
      valid.push({
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString() + index,
        certificateId: certId || generateCertificateId(),
        studentName: name,
        email,
        domain,
        internshipStartDate: startDate,
        internshipEndDate: endDate,
        issuedDate: new Date().toISOString().split('T')[0],
        status: 'active',
      });
    }
  });
  return { valid, errors };
};
