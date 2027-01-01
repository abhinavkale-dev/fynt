import type { Metadata } from "next";
import HomeLayoutClient from "./home-layout-client";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <HomeLayoutClient>{children}</HomeLayoutClient>;
}
