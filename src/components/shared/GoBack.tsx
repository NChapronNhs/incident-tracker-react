import { useNavigate } from "react-router-dom";
import { BackLink } from "nhsuk-react-components";

const GoBack = () => {
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate(-1);
  };

  return (
    <BackLink asElement="button" onClick={handleNavigation}>
      Go back
    </BackLink>
  );
};

export default GoBack;
