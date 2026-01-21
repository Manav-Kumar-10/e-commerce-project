import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./index.css";
import Header from "./Components/Header";
import { Outlet } from "react-router-dom";
import UserContextProvider from "./Context/UserContextProvider";

function App() {
  return (
    <>
      <div>
        <Header />
        <UserContextProvider>
          <Outlet />
        </UserContextProvider>
      </div>
    </>
  );
}

export default App;
