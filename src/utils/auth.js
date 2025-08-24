
export const logoutUser = () => {
  localStorage.removeItem("email");
  localStorage.removeItem("token");
  localStorage.removeItem("name");
};
