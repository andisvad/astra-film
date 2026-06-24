import { Outlet, useLocation } from "react-router";
import { AstraHeader } from "./AstraHeader";

export function HomeLayout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <>
      {/* Only show navbar for non-homepage routes, as HomePage has its own */}
      {!isHomePage && <AstraHeader />}
      <Outlet />
    </>
  );
}