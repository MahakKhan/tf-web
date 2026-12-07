import Legal from "@/components/Legal";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Terms & Conditions", description: "Terms of use for the Tony Fakiri website.", path: "/terms" });
export default function Terms() {
  return <Legal title="Terms & Conditions" sections={[
    ["Use of this site", "This website provides general information about real estate in South Florida. By using it you agree to these terms."],
    ["No guarantee of accuracy", "Listing details, prices and availability can change without notice and are not guaranteed. Always verify details before making decisions."],
    ["Not professional advice", "Content here is not legal, tax or financial advice. Please consult qualified professionals for your situation."],
    ["Communications", "By submitting a form you agree that we may contact you about your enquiry by phone, text, WhatsApp or email."],
    ["Changes", "We may update these terms from time to time. Continued use of the site means you accept the updated terms."],
  ]} />;
}
