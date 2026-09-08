import "../globals.css";
import LocaleRoot from "@/components/LocaleRoot";
import { rootMetadata } from "@/lib/i18n/metadata";

export const metadata = rootMetadata("en");

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <LocaleRoot locale="en">{children}</LocaleRoot>;
}
