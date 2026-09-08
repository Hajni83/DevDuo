import "../globals.css";
import LocaleRoot from "@/components/LocaleRoot";
import { rootMetadata } from "@/lib/i18n/metadata";

export const metadata = rootMetadata("hu");

export default function HuLayout({ children }: { children: React.ReactNode }) {
  return <LocaleRoot locale="hu">{children}</LocaleRoot>;
}
