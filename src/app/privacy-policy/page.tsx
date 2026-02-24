import { Metadata } from 'next';
import { generatePageMetadata, breadcrumbSchema } from '@/lib/metadata';

export const metadata: Metadata = generatePageMetadata({
  title: 'Privacy Policy | Landau Advisers',
  description: 'Privacy Policy for Landau Advisers LLC. Learn how we collect, use, and protect your personal information.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: '/' },
              { name: 'Privacy Policy', url: '/privacy-policy' },
            ])
          ),
        }}
      />

      <section className="pt-32 pb-20 bg-navy">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-gray-300">
              Last updated: January 1, 2025
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto prose prose-lg prose-navy">

            <div className="space-y-8 text-slate leading-relaxed">
              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Introduction</h2>
                <p>
                  Landau Advisers LLC (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy and is committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website at landauadvisers.com or engage with our services.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Information We Collect</h2>
                <p className="mb-3">We may collect personal information that you voluntarily provide to us when you:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Fill out a contact form on our website</li>
                  <li>Subscribe to our newsletter</li>
                  <li>Request a consultation or proposal</li>
                  <li>Communicate with us via email, phone, or other channels</li>
                  <li>Use our free business tools and calculators</li>
                </ul>
                <p className="mt-3">This information may include your name, email address, phone number, company name, job title, and any other information you choose to provide.</p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Automatically Collected Information</h2>
                <p>
                  When you visit our website, we may automatically collect certain information about your device and browsing activity, including your IP address, browser type, operating system, referring URLs, pages viewed, and the dates and times of your visits. This information is collected through cookies, web beacons, and similar tracking technologies.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">How We Use Your Information</h2>
                <p className="mb-3">We use the information we collect to:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Respond to your inquiries and provide requested services</li>
                  <li>Send you newsletters, updates, and marketing communications (with your consent)</li>
                  <li>Improve our website, services, and user experience</li>
                  <li>Analyze website traffic and usage patterns</li>
                  <li>Comply with legal obligations</li>
                  <li>Protect against fraudulent or unauthorized activity</li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Information Sharing</h2>
                <p>
                  We do not sell, trade, or rent your personal information to third parties. We may share your information with trusted service providers who assist us in operating our website, conducting our business, or servicing you, so long as those parties agree to keep this information confidential. We may also disclose your information when we believe disclosure is appropriate to comply with the law, enforce our site policies, or protect our or others&apos; rights, property, or safety.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Cookies</h2>
                <p>
                  Our website uses cookies and similar tracking technologies to enhance your browsing experience, analyze site traffic, and understand where our visitors come from. You can choose to disable cookies through your browser settings, though this may affect certain features of our website.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Third-Party Links</h2>
                <p>
                  Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those websites. We encourage you to read the privacy policies of any third-party sites you visit.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Your Rights</h2>
                <p className="mb-3">Depending on your location, you may have certain rights regarding your personal information, including:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>The right to access and receive a copy of your personal information</li>
                  <li>The right to correct inaccurate personal information</li>
                  <li>The right to request deletion of your personal information</li>
                  <li>The right to opt out of marketing communications</li>
                  <li>The right to withdraw consent where processing is based on consent</li>
                </ul>
                <p className="mt-3">To exercise any of these rights, please contact us using the information provided below.</p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Children&apos;s Privacy</h2>
                <p>
                  Our website and services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If we learn that we have collected personal information from a child, we will take steps to delete that information promptly.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. We encourage you to review this Privacy Policy periodically.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-heading font-bold text-navy mb-4">Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="mt-4 bg-gray-light rounded-xl p-6">
                  <p className="font-semibold text-navy">Landau Advisers LLC</p>
                  <p>Portland, Oregon</p>
                  <p>Email: <a href="mailto:robert@landauadvisers.com" className="text-crimson hover:text-crimson-dark">robert@landauadvisers.com</a></p>
                  <p>Phone: <a href="tel:+15034751199" className="text-crimson hover:text-crimson-dark">(503) 475-1199</a></p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
