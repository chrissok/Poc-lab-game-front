import HomeLayout from "@/Pages/Home/HomeLayout";
// import ReferralLayout from "@/Pages/Referral/ReferralLayout";
import { ReactNode } from "react";
import LeaderboardSVG from "@/Pages/Main/LeaderboardSVG";
// import ReferralSVG from "@/Pages/Main/ReferralSVG";
import WeeklyChallengeSVG from "@/Pages/Main/WeeklyChallengeSVG";
// import EarnSVG from "@/Pages/Main/EarnSVG";
import LeaderboardLayout from "@/Pages/Leaderboard/LeaderboardLayout";
import HomeSVG from "@/Pages/Main/HomeSVG";
// import EarnLayout from "@/Pages/Earn/EarnLayout";
import Tower from "@/Pages/Tower/Tower";

export type Route = {
  icon: ReactNode | null;
  activeIcon: ReactNode | null;
  label: string;
  route: string;
  element: ReactNode;
};

export const routes = [
  {
    icon: <HomeSVG />,
    activeIcon: <HomeSVG active />,
    label: "Home",
    route: "/",
    element: <HomeLayout />,
  },
  {
    icon: <LeaderboardSVG />,
    activeIcon: <LeaderboardSVG active />,
    label: "Leaderboard",
    route: "/leaderboard",
    element: <LeaderboardLayout />,
  },
  {
    icon: <WeeklyChallengeSVG />,
    activeIcon: <WeeklyChallengeSVG active />,
    label: "Weekly Challenge",
    route: "/tower",
    element: <Tower />,
  },
  // {
  //   icon: <EarnSVG />,
  //   label: "Earn",
  //   route: "/earn",
  //   element: <EarnLayout />,
  // },
  // {
  //   icon: <ReferralSVG />,
  //   label: "Referral",
  //   route: "/referral",
  //   element: <ReferralLayout />,
  // },
];
