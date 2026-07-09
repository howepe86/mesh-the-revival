import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface PrivacyPolicyProps {
  onBack: () => void;
}

export function PrivacyPolicy({ onBack }: PrivacyPolicyProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-4 border-b border-border bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="text-foreground">Privacy Policy</h2>
      </div>

      {/* Privacy Policy Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24 px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-foreground">Mesh Privacy Policy</h1>
            <p className="text-sm text-muted-foreground">Last updated: October 23, 2025</p>
          </div>

          {/* Section 1 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">1. Introduction</h3>
            <p className="text-sm text-foreground leading-relaxed">
              Mesh ("we", "us", or "our") values your privacy and is committed to protecting your personal information. This Privacy Policy describes how we collect, use, disclose, and safeguard your information when you use our mobile application, website, and related services (collectively, the "Service"). By using the Service, you consent to the practices described in this Privacy Policy.
            </p>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">2. Information We Collect</h3>
            <p className="text-sm text-foreground leading-relaxed">
              We may collect the following categories of information:
            </p>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-none pl-5">
              <li>• <strong>Account Information</strong> – such as your name, age, gender, location, and contact details provided during registration.</li>
              <li>• <strong>Profile and Content Data</strong> – including photos, interests, bios, and social media links you upload to your profile.</li>
              <li>• <strong>Usage Data</strong> – including interactions, preferences, device identifiers, IP address, app activity, and analytics data.</li>
              <li>• <strong>Location Data</strong> – if you grant location permissions, we collect approximate or precise location information to show nearby users and events.</li>
              <li>• <strong>Payment Data</strong> – if you make in-app purchases or subscribe to paid features, payment details are processed securely by third-party payment processors.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">3. How We Use Your Information</h3>
            <p className="text-sm text-foreground leading-relaxed">
              We use the information we collect to:
            </p>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-disc pl-5">
              <li>Provide, maintain, and improve the Service;</li>
              <li>Personalize your experience and show relevant users, groups, and events;</li>
              <li>Facilitate communication between users;</li>
              <li>Send service updates, security alerts, and support messages;</li>
              <li>Detect, prevent, and address technical or security issues;</li>
              <li>Comply with legal obligations and enforce our Terms of Service.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">4. Sharing Your Information</h3>
            <p className="text-sm text-foreground leading-relaxed">
              We may share your information in the following circumstances:
            </p>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-none pl-5">
              <li>• <strong>With Other Users</strong> – Information such as your name, profile picture, and activity preferences may be visible to other users.</li>
              <li>• <strong>With Service Providers</strong> – Third-party vendors that help us operate, analyze, or improve the Service.</li>
              <li>• <strong>For Legal Reasons</strong> – To comply with law, regulation, subpoena, or court order.</li>
              <li>• <strong>With Your Consent</strong> – When you give explicit permission for data sharing (e.g., connecting Spotify or Instagram).</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">5. Data Retention</h3>
            <p className="text-sm text-foreground leading-relaxed">
              We retain your information for as long as necessary to provide the Service and fulfill the purposes outlined in this Policy, unless a longer retention period is required by law.
            </p>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">6. Data Security</h3>
            <p className="text-sm text-foreground leading-relaxed">
              We use reasonable administrative, technical, and physical safeguards to protect your data against unauthorized access, disclosure, or loss. However, no method of transmission or storage is completely secure, and we cannot guarantee absolute security.
            </p>
          </section>

          {/* Section 7 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">7. Your Rights and Choices</h3>
            <p className="text-sm text-foreground leading-relaxed">
              Depending on your jurisdiction, you may have rights regarding your personal information, including the right to:
            </p>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-disc pl-5">
              <li>Access and obtain a copy of your data;</li>
              <li>Correct inaccurate or incomplete data;</li>
              <li>Request deletion of your account and data;</li>
              <li>Withdraw consent for data processing where applicable.</li>
            </ul>
            <p className="text-sm text-foreground leading-relaxed">
              To exercise these rights, contact us at privacy@meshapp.com.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">8. Children's Privacy</h3>
            <p className="text-sm text-foreground leading-relaxed">
              The Service is not directed to individuals under the age of 13 (or as required by your jurisdiction). We do not knowingly collect personal information from children. If we become aware that we have collected such data, we will delete it promptly.
            </p>
          </section>

          {/* Section 9 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">9. International Data Transfers</h3>
            <p className="text-sm text-foreground leading-relaxed">
              If you access the Service outside the United States, note that your information may be transferred to and processed in countries that may not have the same data protection laws as your home jurisdiction.
            </p>
          </section>

          {/* Section 10 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">10. Third-Party Links and Services</h3>
            <p className="text-sm text-foreground leading-relaxed">
              The Service may contain links to third-party websites or integrations (e.g., Spotify, Instagram). We are not responsible for the privacy practices or content of such third parties. Please review their privacy policies for more information.
            </p>
          </section>

          {/* Section 11 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">11. Changes to This Privacy Policy</h3>
            <p className="text-sm text-foreground leading-relaxed">
              We may update this Privacy Policy from time to time. We will notify you of changes by posting the revised version and updating the 'Last updated' date. Continued use of the Service after such updates constitutes acceptance of the new Privacy Policy.
            </p>
          </section>

          {/* Section 12 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">12. Contact Us</h3>
            <p className="text-sm text-foreground leading-relaxed">
              If you have questions or concerns about this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="text-sm text-foreground leading-relaxed pl-5">
              <p>Mesh, Inc.</p>
              <p>Email: privacy@meshapp.com</p>
              <p>Address: 416 W 23rd St, New York, NY, USA</p>
            </div>
          </section>

          {/* Footer */}
          <div className="pt-8 pb-4 border-t border-border">
            <p className="text-xs text-center text-muted-foreground">
              © 2025 Mesh, Inc. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
