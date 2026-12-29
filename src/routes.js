import {
  IoAlbumsOutline,
  IoGridOutline,
  IoNewspaperOutline,
  IoTrophyOutline,
} from "react-icons/io5";
import { BsSpeedometer2 } from "react-icons/bs";
import { BiGroup, BiUser, BiUserCircle } from "react-icons/bi";
import { AiOutlineBarChart } from "react-icons/ai";
import { FaFileWaveform } from "react-icons/fa6";
import { MdOutlineContactPage } from "react-icons/md";
import { FaBriefcase } from "react-icons/fa";


export default [
  {
    to: "/dashboard",
    name: "Dashboard",
    Icon: BsSpeedometer2,
  },
  {
    to: "/portfolio",
    name: "Portfolio",
    Icon: IoGridOutline,
  },
  {
    to: "/career",
    name: "Career",
    Icon: FaBriefcase,
  },
  {
    to: "/recruitments",
    name: "Recruitment",
    Icon: MdOutlineContactPage,
  },
  {
      to: '/form-builder',
      name: 'Airly Forms',
      Icon: FaFileWaveform
  },
  // {
  //   to: "/career-form",
  //   name: "CareerForm",
  //   Icon: IoTrophyOutline,
  // },
  {
    to: "/blog",
    name: "Blog",
    Icon: IoNewspaperOutline,
  },
  {
    to: "/user",
    name: "User",
    Icon: BiGroup,
  },
  {
    to: "/profile",
    name: "Profile",
    Icon: BiUser,
  },
  {
    to: "/statistics",
    name: "Statistics",
    Icon: AiOutlineBarChart,
  },
];
