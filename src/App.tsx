import SideBar from "./components/layout/SideBar";
import { Route, Routes } from "react-router-dom";
import Overview from "./pages/Overview";

function App() {
  return (
    <div className="min-h-screen flex">
      <SideBar />
      <main className="bg-[#F5F5F5] w-full overflow-y-auto pt-6 pb-4 pl-4 pr-4">
        <Routes>
          <Route path="/" element={<Overview />}></Route>
        </Routes>
      </main>
    </div>
  );
}

export default App;
