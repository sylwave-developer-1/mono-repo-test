import { Outlet } from "react-router-dom";

function Dashboard() {
  return (
    <div className="mx-auto w-11/12 max-w-[1000px] py-10">
      <Outlet />
    </div>
  );
}

export default Dashboard;
