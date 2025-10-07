export const checkValidateData = (name, email, password) => {
  if (name !== undefined && name?.trim() === "") return "Name cannot be empty.";
  const isEmailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(
    email
  );
  const isPasswordValid =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(
      password
    );
  if (!isEmailValid) return "Email is not valid";
  if (!isPasswordValid) return "Password is not valid";
  return null;
};
// export const checkValidateData = (name, email, password) => {
//   if (!email?.includes("@")) return "Invalid email address.";
//   if (!password || password.length < 6)
//     return "Password must be at least 6 characters.";
//   if (name !== undefined && name?.trim() === "") return "Name cannot be empty.";
//   return null;
// };
