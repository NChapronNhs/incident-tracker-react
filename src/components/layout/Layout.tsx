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

  const { isAuthenticated } = useAuth();

  return (
    <>
      <Header showNav={isAuthenticated} user={user} />
      {children}
      <Footer />
    </>
  );
};
export default Layout;
