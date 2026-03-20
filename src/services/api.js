
// import * as XLSX from "xlsx";

// /* ───────────────── LOCAL STORAGE KEYS ───────────────── */

// const USERS_KEY = "cert_verify_users";
// const STUDENTS_KEY = "cert_verify_students";
// const TOKEN_KEY = "cert_verify_token";

// /* ───────────────── HELPER FUNCTIONS ───────────────── */

// const getUsers = () =>
//   JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

// const saveUsers = (users) =>
//   localStorage.setItem(USERS_KEY, JSON.stringify(users));

// const getStudents = () =>
//   JSON.parse(localStorage.getItem(STUDENTS_KEY) || "[]");

// const saveStudents = (students) =>
//   localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));

// const generateCertificateId = () => {
//   const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
//   let result = "CERT-";

//   for (let i = 0; i < 8; i++) {
//     result += chars[Math.floor(Math.random() * chars.length)];
//   }

//   return result;
// };



// /* ───────────────── AUTH API ───────────────── */

// export const authAPI = {

//   register: async (name, email, password) => {

//     const users = getUsers();

//     const exists = users.find((u) => u.email === email);

//     if (exists) {
//       throw new Error("User already exists");
//     }

//     const newUser = {
//       id: Date.now().toString(),
//       name,
//       email,
//       password,
//       role: "admin",
//       is_active: true,
//       created_at: new Date().toISOString()
//     };

//     users.push(newUser);

//     saveUsers(users);

//     return { message: "User registered successfully" };

//   },

//   login: async (email, password) => {

//     const users = getUsers();

//     const user = users.find(
//       (u) => u.email === email && u.password === password
//     );

//     if (!user) {
//       throw new Error("Invalid email or password");
//     }

//     const token = "token-" + Date.now();

//     localStorage.setItem(TOKEN_KEY, token);

//     return {
//       token,
//       user,
//     };

//   },

//   getMe: async () => {

//     const token = localStorage.getItem(TOKEN_KEY);

//     if (!token) throw new Error("Not authenticated");

//     return { token };

//   },

//   createAdmin: async (name, email, password) => {

//     const users = getUsers();

//     const exists = users.find((u) => u.email === email);

//     if (exists) {
//       throw new Error("User already exists");
//     }

//     const newAdmin = {
//       id: Date.now().toString(),
//       name,
//       email,
//       password,
//       role: "admin",
//       is_active: true,
//       created_at: new Date().toISOString()
//     };

//     users.push(newAdmin);

//     saveUsers(users);

//     return newAdmin;

//   },

//   getUsers: async () => {

//     const users = getUsers();

//     return { data: users };

//   },

//   updateUserStatus: async (userId, isActive) => {

//     const users = getUsers();

//     const index = users.findIndex((u) => u.id === userId);

//     if (index === -1) {
//       throw new Error("User not found");
//     }

//     users[index].is_active = isActive;

//     saveUsers(users);

//     return users[index];

//   }

// };



// /* ───────────────── STUDENTS API ───────────────── */

// export const studentsAPI = {

//   /* Get All Students */

//   getAll: async () => {

//     const students = getStudents();

//     return { students };

//   },

//   /* Dashboard Stats */

//   getStats: async () => {

//     const students = getStudents();

//     const total = students.length;
//     const active = students.filter((s) => s.status === "active").length;
//     const revoked = students.filter((s) => s.status === "revoked").length;

//     return { total, active, revoked };

//   },

//   /* Verify Certificate */

//   verify: async (certId) => {

//     const students = getStudents();

//     const student = students.find(
//       (s) =>
//         s.certificateId &&
//         s.certificateId.toLowerCase().trim() === certId.toLowerCase().trim()
//     );

//     if (!student) {
//       throw new Error("Certificate not found");
//     }

//     return student;

//   },

//   /* Create Student Certificate */

//   create: async (data) => {

//     const students = getStudents();

//     const newStudent = {
//       id: Date.now().toString(),
//       certificateId: generateCertificateId(),
//       ...data,
//       signatory: "Arjun Mehta",
//       issuedDate: new Date().toISOString().split("T")[0],
//       status: "active",
//     };

//     students.push(newStudent);

//     saveStudents(students);

//     return newStudent;

//   },



//   bulkUpload: async (file) => {

//   const data = await file.arrayBuffer();

//   const workbook = XLSX.read(data);

//   const sheetName = workbook.SheetNames[0];

//   const sheet = workbook.Sheets[sheetName];

//   const rows = XLSX.utils.sheet_to_json(sheet);

//   const students = getStudents();

//   rows.forEach((row) => {

//     const newStudent = {
//       id: Date.now().toString() + Math.random(),
//       certificateId: generateCertificateId(),
//       studentName: row["Student Name"],
//       email: row["Email"],
//       domain: row["Domain"],
//       internshipStartDate: row["Start Date"],
//       internshipEndDate: row["End Date"],
//       signatory: "Arjun Mehta",
//       issuedDate: new Date().toISOString().split("T")[0],
//       status: "active",
//     };

//     students.push(newStudent);

//   });

//   saveStudents(students);

//   return { message: "Students uploaded successfully" };

//   },

//   /* Update Student (Used for Revoke / Activate) */

//   update: async (id, data) => {

//     const students = getStudents();

//     const index = students.findIndex((s) => s.id === id);

//     if (index === -1) {
//       throw new Error("Student not found");
//     }

//     students[index] = {
//       ...students[index],
//       ...data,
//     };

//     saveStudents(students);

//     return students[index];

//   },

//   /* Delete Student */

//   delete: async (id) => {

//     const students = getStudents().filter((s) => s.id !== id);

//     saveStudents(students);

//     return { message: "Student deleted" };

//   },

// };













import * as XLSX from "xlsx";

/* ───────────────── LOCAL STORAGE KEYS ───────────────── */

const USERS_KEY = "cert_verify_users";
const STUDENTS_KEY = "cert_verify_students";
const TOKEN_KEY = "cert_verify_token";

/* ───────────────── HELPER FUNCTIONS ───────────────── */

const getUsers = () =>
  JSON.parse(localStorage.getItem(USERS_KEY) || "[]");

const saveUsers = (users) =>
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

const getStudents = () =>
  JSON.parse(localStorage.getItem(STUDENTS_KEY) || "[]");

const saveStudents = (students) =>
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));

const generateCertificateId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "CERT-";

  for (let i = 0; i < 8; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }

  return result;
};

/* ───────────────── AUTH API ───────────────── */

export const authAPI = {

  register: async (name, email, password) => {

    const users = getUsers();

    const exists = users.find((u) => u.email === email);

    if (exists) {
      throw new Error("User already exists");
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: "admin",
      is_active: true,
      created_at: new Date().toISOString()
    };

    users.push(newUser);

    saveUsers(users);

    return { message: "User registered successfully" };

  },

  login: async (email, password) => {

    const users = getUsers();

    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    const token = "token-" + Date.now();

    localStorage.setItem(TOKEN_KEY, token);

    return {
      token,
      user,
    };

  },

  getMe: async () => {

    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) throw new Error("Not authenticated");

    return { token };

  },

  createAdmin: async (name, email, password) => {

    const users = getUsers();

    const exists = users.find((u) => u.email === email);

    if (exists) {
      throw new Error("User already exists");
    }

    const newAdmin = {
      id: Date.now().toString(),
      name,
      email,
      password,
      role: "admin",
      is_active: true,
      created_at: new Date().toISOString()
    };

    users.push(newAdmin);

    saveUsers(users);

    return newAdmin;

  },

  getUsers: async () => {

    const users = getUsers();

    return { data: users };

  },

  updateUserStatus: async (userId, isActive) => {

    const users = getUsers();

    const index = users.findIndex((u) => u.id === userId);

    if (index === -1) {
      throw new Error("User not found");
    }

    users[index].is_active = isActive;

    saveUsers(users);

    return users[index];

  }

};

/* ───────────────── STUDENTS API ───────────────── */

export const studentsAPI = {

  /* Get All Students */

  getAll: async () => {

    const students = getStudents();

    return { students };

  },

  /* Dashboard Stats */

  getStats: async () => {

    const students = getStudents();

    const total = students.length;
    const active = students.filter((s) => s.status === "active").length;
    const revoked = students.filter((s) => s.status === "revoked").length;

    return { total, active, revoked };

  },

  /* Verify Certificate */

  verify: async (certId) => {

    const students = getStudents();

    const student = students.find(
      (s) =>
        s.certificateId &&
        s.certificateId.toLowerCase().trim() === certId.toLowerCase().trim()
    );

    if (!student) {
      throw new Error("Certificate not found");
    }

    return student;

  },

  /* Create Student */

  create: async (data) => {

    const students = getStudents();

    const newStudent = {
      id: Date.now().toString(),
      certificateId: generateCertificateId(),
      ...data,
      signatory: "Arjun Mehta",
      issuedDate: new Date().toISOString().split("T")[0],
      status: "active",
    };

    students.push(newStudent);

    saveStudents(students);

    return newStudent;

  },

  /* BULK UPLOAD (Excel) */

  bulkUpload: async (file) => {

    const data = await file.arrayBuffer();

    const workbook = XLSX.read(data);

    const sheetName = workbook.SheetNames[0];

    const sheet = workbook.Sheets[sheetName];

    const rows = XLSX.utils.sheet_to_json(sheet, { raw: true });

    const students = getStudents();

    rows.forEach((row) => {

      const startDate = XLSX.SSF.parse_date_code(row["Start Date"]);
      const endDate = XLSX.SSF.parse_date_code(row["End Date"]);

      const formattedStart =
        startDate
          ? `${startDate.y}-${String(startDate.m).padStart(2,"0")}-${String(startDate.d).padStart(2,"0")}`
          : row["Start Date"];

      const formattedEnd =
        endDate
          ? `${endDate.y}-${String(endDate.m).padStart(2,"0")}-${String(endDate.d).padStart(2,"0")}`
          : row["End Date"];

      const newStudent = {
        id: Date.now().toString() + Math.random(),
        certificateId: generateCertificateId(),
        studentName: row["Student Name"],
        email: row["Email"],
        domain: row["Domain"],
        internshipStartDate: formattedStart,
        internshipEndDate: formattedEnd,
        signatory: "Arjun Mehta",
        issuedDate: new Date().toISOString().split("T")[0],
        status: "active"
      };

      students.push(newStudent);

    });

    saveStudents(students);

    return { message: "Students uploaded successfully" };

  },

  /* Update Student */

  update: async (id, data) => {

    const students = getStudents();

    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
      throw new Error("Student not found");
    }

    students[index] = {
      ...students[index],
      ...data,
    };

    saveStudents(students);

    return students[index];

  },

  /* Delete Student */

  delete: async (id) => {

    const students = getStudents().filter((s) => s.id !== id);

    saveStudents(students);

    return { message: "Student deleted" };

  },

};