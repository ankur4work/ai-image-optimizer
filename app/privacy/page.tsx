import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy – ALT AI Image Optimizer",
  description: "Privacy Policy for ALT AI Image Optimizer Shopify app by LEED SPHERE TECHNOLOGIES LTD.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-950 pt-24">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="mb-12">
            <h1 className="text-4xl font-extrabold text-white mb-3">Privacy Policy</h1>
            <p className="text-slate-400">
              Last updated: <span className="text-slate-300">May 5, 2026</span>
            </p>
            <p className="text-slate-400 mt-2">
              This Privacy Policy applies to the ALT AI Image Optimizer Shopify application
              operated by <strong className="text-slate-200">LEED SPHERE TECHNOLOGIES LTD</strong>.
            </p>
          </div>

          <div className="prose-custom space-y-10 text-slate-300">

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">1. Introduction</h2>
              <p className="text-slate-400 leading-relaxed">
                LEED SPHERE TECHNOLOGIES LTD (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your
                privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard
                your information when you use ALT AI Image Optimizer (the &quot;App&quot;) through the
                Shopify platform. Please read this policy carefully.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">2. Information We Collect</h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                When you install and use the App, we collect the following types of information:
              </p>
              <h3 className="text-lg font-semibold text-white mb-2">2.1 Store Information</h3>
              <ul className="list-disc list-inside text-slate-400 space-y-1 mb-4">
                <li>Store owner name, email address, phone number, and store address</li>
                <li>Shopify store name and domain</li>
                <li>Shopify access tokens (scoped and limited to required permissions)</li>
              </ul>
              <h3 className="text-lg font-semibold text-white mb-2">2.2 Product & Image Data</h3>
              <ul className="list-disc list-inside text-slate-400 space-y-1 mb-4">
                <li>Product titles, descriptions, and image URLs</li>
                <li>Image metadata and current alt text values</li>
                <li>Collection and product catalog structure</li>
              </ul>
              <h3 className="text-lg font-semibold text-white mb-2">2.3 Usage Data</h3>
              <ul className="list-disc list-inside text-slate-400 space-y-1">
                <li>App usage logs, feature interactions, and performance metrics</li>
                <li>Error logs and diagnostic information</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">3. How We Use Your Information</h2>
              <p className="text-slate-400 leading-relaxed mb-3">We use the collected information to:</p>
              <ul className="list-disc list-inside text-slate-400 space-y-2">
                <li>Generate AI-powered alt text for your product images using OpenAI&apos;s API</li>
                <li>Apply and update alt text on your Shopify store images</li>
                <li>Provide performance scoring and Core Web Vitals analysis</li>
                <li>Send you service-related communications and support responses</li>
                <li>Improve our App features, performance, and user experience</li>
                <li>Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">4. Third-Party Services</h2>
              <p className="text-slate-400 leading-relaxed mb-3">
                The App uses the following third-party services:
              </p>
              <ul className="list-disc list-inside text-slate-400 space-y-2">
                <li>
                  <strong className="text-slate-200">OpenAI:</strong> Image data (URLs and metadata) is processed by
                  OpenAI to generate alt text descriptions. OpenAI&apos;s privacy policy applies to
                  data processed through their API.
                </li>
                <li>
                  <strong className="text-slate-200">Shopify:</strong> The App operates within Shopify&apos;s platform
                  and is subject to Shopify&apos;s Partner Program Agreement and Terms of Service.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">5. Data Sharing & Disclosure</h2>
              <p className="text-slate-400 leading-relaxed mb-3">
                We do not sell, trade, or rent your personal information to third parties.
                We may share your information only in the following circumstances:
              </p>
              <ul className="list-disc list-inside text-slate-400 space-y-2">
                <li>With service providers who assist in operating our App (subject to confidentiality agreements)</li>
                <li>If required by law, court order, or governmental authority</li>
                <li>To protect the rights, property, or safety of our company, users, or others</li>
                <li>In connection with a business merger, acquisition, or sale of assets</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">6. Data Retention</h2>
              <p className="text-slate-400 leading-relaxed">
                We retain your data for as long as your App subscription is active. Upon uninstalling
                the App, we will delete or anonymize your store data within 30 days, except where
                retention is required by law. Alt text applied to your images will remain in your
                Shopify store unless you manually remove it.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">7. Data Security</h2>
              <p className="text-slate-400 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your
                information against unauthorized access, alteration, disclosure, or destruction.
                All data is transmitted over HTTPS/TLS encryption. However, no method of transmission
                over the Internet is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">8. Your Rights</h2>
              <p className="text-slate-400 leading-relaxed mb-3">
                Depending on your location, you may have the following rights regarding your data:
              </p>
              <ul className="list-disc list-inside text-slate-400 space-y-2">
                <li><strong className="text-slate-200">Access:</strong> Request a copy of the personal data we hold about you</li>
                <li><strong className="text-slate-200">Rectification:</strong> Request correction of inaccurate data</li>
                <li><strong className="text-slate-200">Erasure:</strong> Request deletion of your personal data</li>
                <li><strong className="text-slate-200">Portability:</strong> Request your data in a machine-readable format</li>
                <li><strong className="text-slate-200">Objection:</strong> Object to certain processing activities</li>
              </ul>
              <p className="text-slate-400 mt-4">
                To exercise these rights, contact us at{" "}
                <a href="mailto:admin@spheretechnologiesltd.com" className="text-indigo-400 hover:text-indigo-300">
                  admin@spheretechnologiesltd.com
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">9. Cookies</h2>
              <p className="text-slate-400 leading-relaxed">
                The App itself does not use cookies on your storefront. Our marketing website may use
                essential cookies for functionality. No tracking or advertising cookies are used without
                your consent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">10. Children&apos;s Privacy</h2>
              <p className="text-slate-400 leading-relaxed">
                The App is intended for use by Shopify merchants and is not directed at individuals
                under 16 years of age. We do not knowingly collect personal information from children.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">11. Changes to This Policy</h2>
              <p className="text-slate-400 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of material
                changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
                Continued use of the App after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">12. Contact Us</h2>
              <p className="text-slate-400 leading-relaxed">
                If you have any questions or concerns about this Privacy Policy, please contact us:
              </p>
              <div className="mt-4 bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2 text-sm">
                <p className="text-slate-300"><strong className="text-white">Company:</strong> LEED SPHERE TECHNOLOGIES LTD</p>
                <p className="text-slate-300">
                  <strong className="text-white">Email:</strong>{" "}
                  <a href="mailto:admin@spheretechnologiesltd.com" className="text-indigo-400 hover:text-indigo-300">
                    admin@spheretechnologiesltd.com
                  </a>
                </p>
                <p className="text-slate-300">
                  <strong className="text-white">Address:</strong> 86-90 Paul Street, London, EC2A 4NE, UK
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
