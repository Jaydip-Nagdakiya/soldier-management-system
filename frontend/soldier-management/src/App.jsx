import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login/Login";
import Layout from "./components/layout/Layout";
import Home from "./pages/home/home";
import PrivateRoute from "./components/privateroute/PrivateRoute";
import Profile from "./pages/profile/Profile";
import Notice from "./pages/notice/Notice";
import Leave from "./pages/leave/Leave";
import LeaveStatus from "./pages/leavestatus/LeaveStatus";
import EditLeave from "./pages/editleave/EditLeave";
import Posting from "./pages/posting/Posting";
import MyMission from "./pages/mymission/MyMission";
import { AuthProvider } from "./context/AuthContext";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          element={
            <AuthProvider>
              <PrivateRoute />
            </AuthProvider>
          }
        >
          <Route element={<Layout />}>
            <Route path="/home" element={<Home />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/notices" element={<Notice />} />
            <Route path="/apply-for-leave" element={<Leave />} />
            <Route path="/leave-status" element={<LeaveStatus />} />
            <Route path="/edit-leave/:id" element={<EditLeave />} />
            <Route path="/my-postings" element={<Posting />} />
            <Route path="/my-mission" element={<MyMission />} />
          </Route>
        </Route>
        <Route
          path="*"
          element={<h1 className="text-center mt-5">404 - Page Not Found</h1>}
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
