import { BrowserRouter } from "react-router-dom";
import Routing from "./pages/Routes";
import  {Toaster} from 'react-hot-toast'
import { useContext, useEffect } from "react";
import { Admincontext } from "./context/admin";
function App() {
  const {GetAdminDetails}=useContext(Admincontext)
  useEffect(() => {
    const token = localStorage.getItem("accesstoken");
    if (token) {
      GetAdminDetails();
    }
    console.log('rola')
  }, []);
  return (
    <>
      <Toaster position="top-center" reverseOrder={false} />
      <BrowserRouter>
        <Routing />
      </BrowserRouter>
    </>
  );
}

export default App;
