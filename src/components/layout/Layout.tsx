import React from "react";

import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import { useAuth } from "@/hooks";

interface LayoutProps {
  children?: React.ReactNode;
}

interface User {
  username: string;
}

const Layout = ({ children }: LayoutProps) => {
  const user: User | null = { username: "john Smith" };

  const { isAuthenticated, handleLogout } = useAuth();

  return (
    <>
      <Header showNav={isAuthenticated} user={user} onLogout={handleLogout} />
      {children}
      <Footer />
    </>
  );
};
export default Layout;
