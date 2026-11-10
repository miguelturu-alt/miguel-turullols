import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Administración — Miguel Turullols",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <main id="main-content" data-admin-ui>{children}</main>;
}
