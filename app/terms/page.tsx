import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms & Conditions – ALT AI Image Optimizer",
  description: "Terms and Conditions for ALT AI Image Optimizer Shopify app by LEED SPHERE TECHNOLOGIES LTD.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-slate-950 pt-24">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <div className="mb-12">
            <h1 className="text-4xl font-extrabold text-white mb-3">Terms &amp; Conditions</h1>
            <p className="text-slate-400">
              Last updated: <span className="text-slate-300">May 5, 2026</span>
            </p>
            <p className="text-slate-400 mt-2">
              These Terms and Conditions govern your use of ALT AI Image Optimizer (the &quot;App&quot;)
              operated by <strong className="text-slate-200">LEED SPHERE TECHNOLOGIES LTD</strong>
              (&quot;Company&quot;, &quot;we&quot;, &quot;our&quot;, or &quot;us&quot;).
            </p>
          </div>

          <div className="space-y-10 text-slate-300">

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
              <p className="text-slate-400 leading-relaxed">
                By installing, accessing, or using ALT AI Image Optimizer, you agree to be bound by
                these Terms and Conditions. If you do not agree to these terms, do not install or
                use the App. These terms apply to all users of the App, including merchants and
                their authorized representatives.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">2. Description of Service</h2>
              <p className="text-slate-400 leading-relaxed">
                ALT AI Image Optimizer is a Shopify application that uses artificial intelligence
                (powered by OpenAI) to automatically generate alt text for product images, optimize
                images, monitor Core Web Vitals, analyze page speed, and improve SEO performance
                for your Shopify store.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">3. Subscription & Billing</h2>
              <ul className="list-disc list-inside text-slate-400 space-y-3">
                <li>
                  The App is offered on a subscription basis at <strong className="text-slate-200">$30 USD per month</strong>,
                  billed every 30 days through Shopify&apos;s billing system.
                </li>
                <li>
                  A <strong className="text-slate-200">3-day free trial</strong> is available to new subscribers.
                  No charges are incurred during the trial period.
                </li>
                <li>
                  After the trial, your subscription will automatically begin and you will be billed
                  $30 USD every 30 days until you cancel.
                </li>
                <li>
                  All billing is processed by Shopify. We do not store your payment information.
                </li>
                <li>
                  Prices may be subject to change. We will provide at least 30 days notice of any
                  price changes.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">4. Cancellation Policy</h2>
              <p className="text-slate-400 leading-relaxed mb-3">
                You may cancel your subscription at any time through your Shopify Admin panel.
                Cancellation takes effect at the end of the current billing period. We do not
                provide refunds for partial billing periods. Upon cancellation:
              </p>
              <ul className="list-disc list-inside text-slate-400 space-y-2">
                <li>Access to the App&apos;s features will end at the conclusion of the paid period</li>
                <li>Alt text already applied to your images will remain on your store</li>
                <li>Your data will be deleted within 30 days per our Privacy Policy</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">5. Acceptable Use</h2>
              <p className="text-slate-400 leading-relaxed mb-3">You agree not to:</p>
              <ul className="list-disc list-inside text-slate-400 space-y-2">
                <li>Use the App for any unlawful purpose or in violation of Shopify&apos;s Terms of Service</li>
                <li>Attempt to reverse engineer, decompile, or extract the App&apos;s source code</li>
                <li>Use the App to generate misleading, defamatory, or harmful content</li>
                <li>Resell, sublicense, or transfer access to the App to third parties</li>
                <li>Attempt to bypass any security measures or usage limitations</li>
                <li>Use the App in a way that could damage, disable, or impair our servers</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">6. Intellectual Property</h2>
              <p className="text-slate-400 leading-relaxed">
                The App, including its design, code, algorithms, and documentation, is the intellectual
                property of LEED SPHERE TECHNOLOGIES LTD and is protected by copyright, trademark, and
                other applicable laws. The AI-generated alt text created for your product images
                becomes your property for use in your store. You grant us a limited, non-exclusive
                license to access your store data solely to provide the App&apos;s services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">7. Third-Party Services</h2>
              <p className="text-slate-400 leading-relaxed">
                The App integrates with OpenAI to generate alt text. Your use of the App is subject
                to OpenAI&apos;s terms of service and usage policies. We are not responsible for any
                changes, outages, or limitations imposed by OpenAI that may affect the App&apos;s
                functionality. The App operates within Shopify&apos;s platform and is bound by
                Shopify&apos;s Partner Program Agreement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">8. Disclaimer of Warranties</h2>
              <p className="text-slate-400 leading-relaxed">
                THE APP IS PROVIDED &quot;AS IS&quot; AND &quot;AS AVAILABLE&quot; WITHOUT WARRANTIES OF ANY KIND,
                WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY,
                FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. We do not warrant that the
                App will be error-free, uninterrupted, or that AI-generated alt text will achieve
                specific SEO results. SEO outcomes depend on many factors beyond our control.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">9. Limitation of Liability</h2>
              <p className="text-slate-400 leading-relaxed">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW, LEED SPHERE TECHNOLOGIES LTD SHALL NOT BE
                LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES,
                INCLUDING LOSS OF PROFITS, DATA, OR BUSINESS OPPORTUNITIES, ARISING FROM YOUR USE
                OF THE APP. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT PAID BY YOU FOR THE
                APP IN THE THREE MONTHS PRECEDING THE CLAIM.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">10. Indemnification</h2>
              <p className="text-slate-400 leading-relaxed">
                You agree to indemnify and hold harmless LEED SPHERE TECHNOLOGIES LTD, its officers,
                directors, employees, and agents from any claims, damages, losses, or expenses
                (including legal fees) arising from your use of the App, violation of these Terms,
                or infringement of any third-party rights.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">11. Modifications to the Service</h2>
              <p className="text-slate-400 leading-relaxed">
                We reserve the right to modify, suspend, or discontinue the App at any time with
                or without notice. We may update these Terms at any time. Continued use of the App
                after changes to these Terms constitutes your acceptance of the new Terms.
                Material changes will be communicated with at least 30 days notice where possible.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">12. Governing Law</h2>
              <p className="text-slate-400 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of
                England and Wales. Any disputes arising from these Terms shall be subject to the
                exclusive jurisdiction of the courts of England and Wales.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">13. Severability</h2>
              <p className="text-slate-400 leading-relaxed">
                If any provision of these Terms is found to be unenforceable or invalid, that
                provision will be limited or eliminated to the minimum extent necessary so that
                the remaining Terms remain in full force and effect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-3">14. Contact Information</h2>
              <p className="text-slate-400 leading-relaxed mb-4">
                For questions about these Terms, please contact us:
              </p>
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 space-y-2 text-sm">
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
