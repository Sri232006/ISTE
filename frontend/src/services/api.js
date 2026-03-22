const API_URL = "http://127.0.0.1:5000";

export const getStudents = async () => {
  const res = await fetch(`${API_URL}/get_students`);
  return res.json();
};

export const getRisk = async () => {
  const res = await fetch(`${API_URL}/predict_risk`);
  return res.json();
};