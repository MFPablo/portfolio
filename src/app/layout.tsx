import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pablo Manfredi — Full Stack Developer",
  description:
    "Full Stack Developer specializing in web applications, automation, APIs, and infrastructure.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
