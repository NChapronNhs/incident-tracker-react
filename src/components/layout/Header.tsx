import React, { useState } from "react";
import { Header as NHSHeader } from "nhsuk-react-components";
import { MAIN_NAVIGATIONS } from "@/config/contants/navigations.ts";

interface UserInfo {
  username?: string;
}

interface HeaderProps {
  user: UserInfo | null;
  onSearch?: (searchTerm: string) => void;
  onLogout?: () => void;
  showNav?: boolean;
}

const Header = ({
  user,
  onSearch,
  onLogout,
  showNav,
  ...rest
}: HeaderProps) => {
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    onSearch?.(searchTerm);
  };
  return (
    <NHSHeader {...rest}>
      <NHSHeader.Container>
        <div className="flex gap-4 items-center">
          <NHSHeader.Logo href="/" />
          <NHSHeader.ServiceName href="/">
            Incident Tracker
          </NHSHeader.ServiceName>
        </div>
        <NHSHeader.Search
          aria-label="Search NHS website"
          value={searchTerm}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setSearchTerm(e.target.value)
          }
          onSubmit={handleSearch}
        />
      </NHSHeader.Container>
      {showNav && (
        <NHSHeader.Nav>
          {MAIN_NAVIGATIONS.map((item, index) => (
            <NHSHeader.NavItem key={index} href={item.path}>
              {item.label}
            </NHSHeader.NavItem>
          ))}

          {user && (
            <>
              {onLogout && (
                <NHSHeader.NavItem href="#" onClick={onLogout}>
                  Logout
                </NHSHeader.NavItem>
              )}
            </>
          )}

          <NHSHeader.NavDropdownMenu />
        </NHSHeader.Nav>
      )}
    </NHSHeader>
  );
};
export default Header;
