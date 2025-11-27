import { Footer as NHSFooter } from "nhsuk-react-components";

import { FOOTER_NAVIGATIONS } from "@/config/contants/navigations.ts";

const Footer = () => {
  return (
    <NHSFooter>
      <NHSFooter.List>
        {FOOTER_NAVIGATIONS.map((item, index) => (
          <NHSFooter.ListItem key={index} href={item.path}>
            {item.label}
          </NHSFooter.ListItem>
        ))}
      </NHSFooter.List>

      <NHSFooter.Copyright>© Crown copyright</NHSFooter.Copyright>
    </NHSFooter>
  );
};
export default Footer;
