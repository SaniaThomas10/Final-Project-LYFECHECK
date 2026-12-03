
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Calendar from "./pages/Calendar";
import Todo from "./pages/Todo";
import Journal from "./pages/Journal";
import Profile from "./pages/Profile";

import "./App.css";

// sets up navigation for the application
function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* main layout for the application pages */}
        <Route element={<MainLayout />}>

          {/* home page */}
          <Route
            path="/"
            element={<Home />}
          />

          {/* calendar page */}
          <Route
            path="/calendar"
            element={<Calendar />}
          />

          {/* to do page */}
          <Route
            path="/todo"
            element={<Todo />}
          />

          {/* journal page */}
          <Route
            path="/journal"
            element={<Journal />}
          />

          {/* profile page */}
          <Route
            path="/profile"
            element={<Profile />}
          />

        </Route>

        {/* redirects unknown pages to the home page */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
