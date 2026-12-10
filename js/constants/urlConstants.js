const port= 9005;
const domain ="http://localhost:"+ port;
//const domain = "http://chronos.cs.elon.edu/bhaggerty/api";

const studentPath = "student";
const studentsPath = "students";

const getStudentsURL = domain + "/" + studentsPath;
const baseStudentURL = domain + "/" + studentPath;
const getStudentURL = baseStudentURL;
const createStudentURL = baseStudentURL;
const deleteStudentURL = baseStudentURL;
const editStudentURL = baseStudentURL;


