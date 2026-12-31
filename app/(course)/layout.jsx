import ThemeScript from "../../src/ThemeScript";
import "../../src/theme.css";
import "../../src/course.css";

export const metadata = {
  title: "AWS Acadamy — CLF-C02",
  description: "CLF-C02 AWS Certified Cloud Practitioner ကို မြန်မာဘာသာဖြင့် အခန်းလိုက်သင်ယူရန်",
};

export default function Layout({ children }) {
  return <html lang="my" suppressHydrationWarning>
    <head><ThemeScript /></head>
    <body>{children}</body>
  </html>;
}
