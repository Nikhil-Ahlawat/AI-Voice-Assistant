import { Routes, Route, Navigate } from "react-router-dom";
import SignUp from "./Pages/SignUp";
import SignIn from "./Pages/SignIn";
import Customize from "./Pages/customize";
import Customize2  from "./Pages/customize2";
import { useContext } from "react";
import { userDataContext } from "./context/userContext";
import Home from "./Pages/Home";

function App() {

  const { userData } = useContext(userDataContext)

  return (
    <Routes>

      <Route
  path="/"
  element={<Home />}
/>

      <Route
        path="/signup"
        element={
          !userData ? <SignUp /> : <Navigate to={"/customize"} />
        }
      />

      <Route
        path="/signin"
        element={
          !userData ? <SignIn /> : <Navigate to="/" />
        }
      />

      <Route
        path="/customize"
        element={
          userData ? <Customize /> : <Navigate to="/signup" />
        }
      />

      <Route
        path="/customize2"
        element={
          userData ? <Customize2 /> : <Navigate to="/signup" />
        }
      />

    </Routes>
  )
}
export default App;
