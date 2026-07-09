import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface TermsOfServiceProps {
  onBack: () => void;
}

export function TermsOfService({ onBack }: TermsOfServiceProps) {
  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-4 border-b border-border bg-white sticky top-0 z-10">
        <button onClick={onBack} className="p-2 -ml-2">
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>
        <h2 className="text-foreground">Terms of Service</h2>
      </div>

      {/* Terms Content */}
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24 px-4 py-6">
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-foreground">Mesh Terms of Service</h1>
            <p className="text-sm text-muted-foreground">Last updated: October 23, 2025</p>
          </div>

          {/* Welcome */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">Welcome</h3>
            <p className="text-sm text-foreground leading-relaxed">
              Welcome to Mesh (also referred to as "we", "us", or "our"). These Terms of Service ("Terms") govern your access to and use of the Mesh mobile application, website, and related services (the "Service"). By accessing or using the Service you agree to be bound by these Terms. If you are accessing or using the Service on behalf of an organization, you represent and warrant that you are authorized to bind that organization to these Terms.
            </p>
          </section>

          {/* Section 1 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">1. Definitions</h3>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-none">
              <li>"User" or "you" means any individual or entity who accesses or uses the Service.</li>
              <li>"Content" means any text, images, videos, audio, data or other materials uploaded, posted or otherwise made available through the Service by you or other Users.</li>
              <li>"Account" means the account created by you to access the Service (if applicable).</li>
              <li>"License" means the rights granted under Section 3 below.</li>
            </ul>
          </section>

          {/* Section 2 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">2. Eligibility & Account Registration</h3>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-disc pl-5">
              <li>You must be at least 13 years old (or any higher age required by your jurisdiction) to use the Service.</li>
              <li>You agree to provide accurate, current and complete information during registration and to keep your Account information updated.</li>
              <li>You are responsible for safeguarding your Account credentials and for all activity on or through your Account.</li>
              <li>We reserve the right to refuse registration or terminate Accounts in our sole discretion.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">3. License to Use the Service</h3>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-disc pl-5">
              <li>Subject to your compliance with these Terms and payment of any applicable fees, we grant you a limited, non‑exclusive, non‑transferable, revocable license to access and use the Service for your personal or internal business use.</li>
              <li>We reserve all rights not expressly granted to you under these Terms.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">4. User Conduct; Prohibited Activities</h3>
            <p className="text-sm text-foreground leading-relaxed">You agree that you will not:</p>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-disc pl-5">
              <li>Violate any law, regulation or third‑party rights;</li>
              <li>Impersonate any person or entity or misrepresent your affiliation;</li>
              <li>Upload unlawful, obscene, or infringing content;</li>
              <li>Interfere with or disrupt the Service;</li>
              <li>Attempt to gain unauthorized access;</li>
              <li>Reverse engineer or copy the Service except as permitted by law.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">5. User‑Generated Content</h3>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-disc pl-5">
              <li>You retain ownership of the Content you submit. By submitting Content, you grant us a worldwide, non‑exclusive, royalty‑free, sublicensable and transferable license to use, host, store, reproduce, modify, publish, distribute, display and perform such Content for the purpose of operating and improving the Service.</li>
              <li>We may, but are not required to, monitor or remove Content at our discretion.</li>
              <li>You represent and warrant that you have all necessary rights to grant this license.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">6. Payments, Subscriptions and Refunds</h3>
            <ul className="text-sm text-foreground leading-relaxed space-y-2 list-disc pl-5">
              <li>Some features may require fees ("Paid Services"). You agree to payment terms described at purchase. All fees are non‑refundable unless otherwise stated.</li>
              <li>We may change the fees at any time with notice before they take effect.</li>
            </ul>
          </section>

          {/* Section 7 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">7. Intellectual Property</h3>
            <p className="text-sm text-foreground leading-relaxed">
              The Service and all intellectual property rights are owned by or licensed to us. You acquire no rights except as expressly provided under Section 3.
            </p>
          </section>

          {/* Section 8 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">8. Disclaimer of Warranties</h3>
            <p className="text-sm text-foreground leading-relaxed">
              The Service is provided "AS IS" and "AS AVAILABLE" without warranties of any kind, express or implied. We do not warrant that the Service will meet your requirements or be error‑free.
            </p>
          </section>

          {/* Section 9 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">9. Limitation of Liability</h3>
            <p className="text-sm text-foreground leading-relaxed">
              To the fullest extent permitted by law, Mesh and its affiliates shall not be liable for any indirect, incidental, special or consequential damages or lost profits arising out of your use of the Service. Total liability shall not exceed $100 or the amount paid to us in the past 12 months.
            </p>
          </section>

          {/* Section 10 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">10. Termination</h3>
            <p className="text-sm text-foreground leading-relaxed">
              We may suspend or terminate your Account immediately, with or without cause. You may terminate at any time. Upon termination, your access and license end, but key provisions remain effective.
            </p>
          </section>

          {/* Section 11 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">11. Changes to Terms or Service</h3>
            <p className="text-sm text-foreground leading-relaxed">
              We may modify these Terms periodically. Notice will be given by posting or email. Continued use after effective date constitutes acceptance.
            </p>
          </section>

          {/* Section 12 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">12. Governing Law & Dispute Resolution</h3>
            <p className="text-sm text-foreground leading-relaxed">
              These Terms are governed by the laws of the State of New York without regard to conflict‑of‑law principles. Disputes shall be resolved exclusively in New York County courts.
            </p>
          </section>

          {/* Section 13 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">13. Indemnification</h3>
            <p className="text-sm text-foreground leading-relaxed">
              You agree to indemnify and hold harmless Mesh and its affiliates from any claims, damages, or expenses arising from your use of the Service, your Content, or your breach of these Terms.
            </p>
          </section>

          {/* Section 14 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">14. Miscellaneous</h3>
            <p className="text-sm text-foreground leading-relaxed">
              These Terms and the Privacy Policy constitute the entire agreement. If any provision is held invalid, the rest remain effective. Failure to enforce a right is not a waiver. You may not assign your rights; we may assign ours freely.
            </p>
          </section>

          {/* Section 15 */}
          <section className="space-y-3">
            <h3 className="text-lg font-medium text-foreground">15. Contact Information</h3>
            <p className="text-sm text-foreground leading-relaxed">
              If you have questions, contact us at:
            </p>
            <div className="text-sm text-foreground leading-relaxed pl-5">
              <p>Mesh, Inc.</p>
              <p>Email: support@meshapp.com</p>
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
