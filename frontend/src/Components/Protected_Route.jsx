import { Navigate } from "react-router-dom";

const Protected_Route = ({ children }) => {
  const login = localStorage.getItem("login");

  if (!login) {
    return (
      <>
        <Navigate to={"/sign_in"} replace />
      </>
    );
  }

  return <>{children}</>;
};

export default Protected_Route;
