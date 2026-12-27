import type { Metadata } from "next";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "NexaLab Diagnostics | Precision in Every Test",
    template: "%s | NexaLab Diagnostics"
  },
  description: "A modern diagnostic experience built around precision, clarity, and patient confidence.",
  applicationName: "NexaLab Diagnostics",
  keywords: ["diagnostics", "medical laboratory", "laboratory tests", "patient portal"]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          {children}
          <ToastProvider />
        </ThemeProvider>
      </body>
    </html>
  );
}