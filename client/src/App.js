import { useNavigate } from "react-router-dom";
import Routing from "./routes/Routing";
import {Toaster} from 'react-hot-toast'
import { useContext, useEffect } from "react";
import { Usercontext } from "./context/User";
function App() {
  const { user, login, setlogin, GetstudentDeatils } = useContext(Usercontext);
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("accesstoken");
    if (!token) {
      navigate("/login-doctor");
    } else {
      setlogin(true);
    }
  }, []);
  return (
    <>
      <Toaster />
      <Routing />
    </>
  );
}

export default App;
