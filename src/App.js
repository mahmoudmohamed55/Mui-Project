import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home.jsx";
import Create from "./Pages/Create.jsx";
import Main from "./Pages/Main.jsx";
import Profile from "./Pages/Profile.jsx";
import ErrorPage from "./Pages/Error.jsx";
function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />}>
          <Route path="/main" element={<Main />} />
          <Route path="/create" element={<Create />} />
          <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<ErrorPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
