import "./globals.css";

export const metadata = {
  title: "RJ Kesav Chandar — Blockchain Researcher & Writer",
  description: "MSc Data and Society @ TUM. Blockchain research, technical writing, hackathons.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}