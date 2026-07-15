import "./globals.css";

export const metadata = {
  title: "User Details App",
  description: "Dynamic User Details Page using Next.js App Router",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
