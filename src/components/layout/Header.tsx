import { Header as NHSHeader } from "nhsuk-react-components";
import { MAIN_NAVIGATIONS } from "@/config/contants/navigations.ts";
import { useNavigate } from "react-router-dom";

interface UserInfo {
  username?: string;
}

interface HeaderProps {
  user: UserInfo | null;
  onSearch?: (searchTerm: string) => void;
  onLogout?: () => void;
  showNav?: boolean;
}

const Header = ({ user, onLogout, showNav, ...rest }: HeaderProps) => {
  const navigate = useNavigate();

  const navigateToMain = () => {
    navigate("/", { replace: true });
  };

  const navigateToPath = (path: string) => () => {
    navigate(path, { replace: true });
  };
  return (
    <NHSHeader {...rest}>
      <NHSHeader.Container>
        <div className="flex gap-4 items-center">
          <NHSHeader.Logo onClick={navigateToMain} />
          <NHSHeader.ServiceName onClick={navigateToMain}>
            Incident Tracker
          </NHSHeader.ServiceName>
        </div>
      </NHSHeader.Container>
      {showNav && (
        <NHSHeader.Nav>
          {MAIN_NAVIGATIONS.map((item, index) => (
            <NHSHeader.NavItem key={index} onClick={navigateToPath(item.path)}>
              {item.label}
            </NHSHeader.NavItem>
          ))}

          {user && (
            <>
              {onLogout && (
                <NHSHeader.NavItem onClick={onLogout}>Logout</NHSHeader.NavItem>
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
