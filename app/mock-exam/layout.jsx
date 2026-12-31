import ThemeScript from "../../src/ThemeScript";
import "../../src/theme.css";
import "../../src/exam.css";

export const metadata = {
  title: "AWS CCP Mock Exam · CloudStudy",
};

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning>
    <head><ThemeScript /></head>
    <body>{children}</body>
  </html>;
}
