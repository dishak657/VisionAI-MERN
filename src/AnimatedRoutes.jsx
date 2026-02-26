// import { Routes, Route, Navigate, useLocation } from "react-router-dom";
// import { AnimatePresence } from "framer-motion";

// import SignIn from "./pages/SignIn";
// import SignUp from "./pages/SignUp";
// import Home from "./pages/Home";
// import Dashboard from "./pages/Dashboard";
// import Upload from "./pages/Upload";
// import LiveWebcam from "./pages/LiveWebcam";
// import URLAnalysis from "./pages/URLAnalysis";
// import History from "./pages/History";

// import ProtectedRoute from "./components/ProtectedRoute";
// import Navbar from "./components/Navbar";

// export default function AnimatedRoutes() {
//   const location = useLocation();

//   const hideNavbar =
//     location.pathname === "/signin" || location.pathname === "/signup";

//   return (
//     <>
//       {!hideNavbar && <Navbar />}

//       <AnimatePresence mode="wait">
//         <Routes location={location} key={location.pathname}>

//           {/* DEFAULT ENTRY */}
//           <Route path="/" element={<Navigate to="/signin" replace />} />

//           {/* AUTH */}
//           <Route path="/signin" element={<SignIn />} />
//           <Route path="/signup" element={<SignUp />} />

//           {/* PROTECTED */}
//           <Route
//             path="/home"
//             element={
//               <ProtectedRoute>
//                 <Home />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/upload"
//             element={
//               <ProtectedRoute>
//                 <Upload />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/webcam"
//             element={
//               <ProtectedRoute>
//                 <LiveWebcam />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/url-analysis"
//             element={
//               <ProtectedRoute>
//                 <URLAnalysis />
//               </ProtectedRoute>
//             }
//           />

//           <Route
//             path="/history"
//             element={
//               <ProtectedRoute>
//                 <History />
//               </ProtectedRoute>
//             }
//           />

//           {/* FALLBACK */}
//           <Route path="*" element={<Navigate to="/signin" replace />} />

//         </Routes>
//       </AnimatePresence>
//     </>
//   );
// }

import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import LiveWebcam from "./pages/LiveWebcam";
import URLAnalysis from "./pages/URLAnalysis";
import History from "./pages/History";
import AnalysisResult from "./pages/AnalysisResult";

import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

export default function AnimatedRoutes() {
  const location = useLocation();

  // ❌ Hide navbar on auth pages
  const hideNavbar =
    location.pathname === "/signin" ||
    location.pathname === "/signup";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>

          {/* ───────── DEFAULT ENTRY ───────── */}
          <Route path="/" element={<Navigate to="/signin" replace />} />

          {/* ───────── AUTH ROUTES ───────── */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />

          {/* ───────── PROTECTED ROUTES ───────── */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/upload"
            element={
              <ProtectedRoute>
                <Upload />
              </ProtectedRoute>
            }
          />

          {/* ✅ NEW: Analysis Result Page */}
          <Route
            path="/analysis/:id"
            element={
              <ProtectedRoute>
                <AnalysisResult />
              </ProtectedRoute>
            }
          />

          <Route
            path="/webcam"
            element={
              <ProtectedRoute>
                <LiveWebcam />
              </ProtectedRoute>
            }
          />

          <Route
            path="/url-analysis"
            element={
              <ProtectedRoute>
                <URLAnalysis />
              </ProtectedRoute>
            }
          />

          <Route
            path="/history"
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            }
          />

          {/* ───────── FALLBACK ───────── */}
          <Route path="*" element={<Navigate to="/signin" replace />} />

        </Routes>
      </AnimatePresence>
    </>
  );
}
