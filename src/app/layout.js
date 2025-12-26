import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata = {
  title: "Galaxy Portal",
  description: "Docs, Tutorials, Q&A",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
