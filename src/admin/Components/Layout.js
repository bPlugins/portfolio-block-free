import { __ } from "@wordpress/i18n";
import { Outlet, Link, useLocation } from "react-router-dom";

import Header from "./Header";

const navigation = [
  { name: __("Welcome", "portfolio-block"), href: "/welcome" },
  { name: __("Blocks", "portfolio-block"), href: "/blocks" },
  { name: __("Demos", "portfolio-block"), href: "/demos" },
  { name: __("Pricing", "portfolio-block"), href: "/pricing" },
  { name: __("Feature Comparison", "portfolio-block"), href: "/feature-comparison" },
  { name: __("Settings", "portfolio-block"), href: "/settings" },
];

const Layout = (props) => {
  const location = useLocation();

  return (
    <div className="bPlDashboard">
      <Header {...props}>
        <nav className="bPlDashboardNav">
          {navigation.map((item, index) => (
            <Link
              key={index}
              to={item.href}
              className={`navLink ${
                location.pathname === item.href ? "active" : ""
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </Header>

      <main className="bPlDashboardMain">
        <Outlet />
      </main>
    </div>
  );
};
export default Layout;
