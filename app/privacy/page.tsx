import Legal from "@/components/Legal";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta({ title: "Privacy Policy", description: "How Tony Fakiri collects and uses your information.", path: "/privacy" });
export default function Privacy() {
  return <Legal title="Privacy Policy" sections={[
    ["Who we are", "This website is operated by Tony Fakiri, Real Estate Advisor, licensed with LoKation Real Estate, serving Miami-Dade, Broward and Palm Beach counties, Florida."],
    ["Information we collect", "When you submit a form, message us or create an account, we collect the details you give us, such as your name, email, phone number and what you are looking for."],
    ["How we use it", "We use your information to respond to your enquiries, send property information you request, and improve this website. We do not sell your personal information."],
    ["Sharing", "We may share your details with service providers who help run this site and with parties involved in a transaction you ask us to pursue, such as lenders, developers or other brokers."],
    ["Your choices", "You can ask us to access, correct or delete your information, or to stop contacting you, by emailing tony@tonyfakiri.com or calling or messaging us at +1 (954) 591-4770."],
    ["Cookies", "This site may use cookies and similar technologies for basic functionality and, where enabled, analytics."],
  ]} />;
}
