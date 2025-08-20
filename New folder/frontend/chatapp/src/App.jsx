import Navbar from "./components/Navbar";

import HomePage from "./pages/HomePage";
import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import SettingsPage from "./pages/SettingsPage";
import ProfilePage from "./pages/profilePage";

import { Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "./store/useAuthStore";
import { useEffect } from "react";

import { Loader } from "lucide-react";
import { Toaster } from "react-hot-toast";

const App = () => {
  const {authUser, checkAuth, isCheckingAuth }= useAuthStore()

  useEffect(() => {
    checkAuth()
  }, [checkAuth]);

  console.log({ authUser });

  if(isCheckingAuth && !authUser) 
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader className="size-10 animate-spin" />
      </div>
  );

  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />} />
        <Route path="/signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
        <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/profile" element={!authUser ? <ProfilePage /> : <Navigate to="/login" />} />

      </Routes>

      <Toaster />

    </div>
  );
};
export default App;


// import Navbar from './components/Navbar';
// import { Routes, Route,Navigate } from 'react-router-dom';

// //importing all pages here
// import HomePage from './pages/HomePage';
// import LoginPage from './pages/LoginPage';
// import ProfilePage from './pages/ProfilePage';
// import SettingsPage from './pages/SettingsPage';
// import SignUpPage from './pages/SignUpPage';

// import { useAuthStore } from './store/useAuthStore';
// import { useEffect } from 'react';
// // import { checkAuth } from '../../../backend/src/controllers/auth.controller';
// import { Loader } from "lucide-react";
// // import { axiosInstance } from './lib/axios';


// const App = () => {
//   const {authUser, checkAuth, isCheckingAuth}= useAuthStore() //calling the hook & from here we can destructure

//   useEffect (() => {
//     checkAuth()

//   }, [checkAuth]);

//   console.log({authUser});

//   // if(isCheckingAuth && !authUser) 
//   if(true)
//     return (
//     <div className="flex items-center justify-center h-screen">
//       {/* Loader coming from a package named as lucide-react which been installed in the terminal */}
//       <Loader className = "size-10 animate-spin" /> 

//     </div>
//   );

//   return (
//     <div>
//       <Navbar />

//       <Routes>
//         <Route path="/" element={authUser ? <HomePage /> : <Navigate to="/login" />}/>
//         <Route path="/signup" element={ !authUser ? <SignUpPage /> : <Navigate to="/" />}/>
//         <Route path="/login" element={ !authUser ? <LoginPage /> : <Navigate to="/" />}/>
//         <Route path="/settings" element={<SettingsPage />}/>
//         <Route path="/profile" element={ authUser ? <ProfilePage /> : <Navigate to="/login" />}/>
//       </Routes>
//     </div> 
//   )
// };

// export default App;

