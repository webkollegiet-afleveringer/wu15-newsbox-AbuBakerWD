
import { NavLink } from "react-router-dom";
import "./BottomNav.scss";

import home from "../assets/home.png";
import homeactive from "../assets/home-active.png";

import archive from "../assets/archive.png";
import archiveactive from "../assets/archive-active.png";

import star from "../assets/star.png";
import staractive from "../assets/star-active.png";

import settings from "../assets/settings.png";
import settingsactive from "../assets/settings-active.png";

const navigation = [
  {
    path: "/",
    label: "Home",
    icon: home,
    activeIcon: homeactive,
  },
  {
    path: "/archive",
    label: "Archive",
    icon: archive,
    activeIcon: archiveactive,
  },
  {
    path: "/popular",
    label: "Popular",
    icon: star,
    activeIcon: staractive,
  },
  {
    path: "/settings",
    label: "Settings",
    icon: settings,
    activeIcon: settingsactive,
  },
];

export default function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Main navigation">
      {navigation.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/"}
          className={({ isActive }) =>
            `nav-item ${isActive ? "nav-active" : ""}`
          }
        >
          {({ isActive }) => (
            <>
              <img
                src={isActive ? item.activeIcon : item.icon}
                alt=""
              />

              <span>{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
