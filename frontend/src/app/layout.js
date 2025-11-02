import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "Task Manager",
  description: "Manage tasks efficiently with CRUD and analytics",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className=" min-h-screen ">
        <Navbar />
        <main className="">{children}</main>
      </body>
    </html>
  );
}
