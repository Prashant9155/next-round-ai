// @ts-ignore: side-effect import of CSS globals
import "./globals.css";
import ReduxProvider from "@/stores/provider";

export const metadata = {
  title: "NextRound AI",
  description: "AI Powered Interview Preparation Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
