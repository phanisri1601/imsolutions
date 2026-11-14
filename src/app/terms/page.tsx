import Link from 'next/link';
import styles from '../privacy/PrivacyPage.module.css';

export default function TermsPage() {
  return (
    <div className={`${styles.container} site-flow`}>
      <div className={styles.content}>
        <h1 className={styles.title}>Terms and Conditions</h1>
        <span className={styles.updated}>Last updated: November 14, 2026</span>

        <div className={styles.section}>
          <p>
            These Terms and Conditions (&quot;Terms&quot;) govern your use of the IM Solutions website
            (imsolutions.co) and any services provided by IM Solutions (&quot;IM Solutions&quot;, &quot;we&quot;,
            &quot;our&quot; or &quot;us&quot;), an integrated marketing and advertising agency based in Bengaluru,
            Karnataka, India. By accessing this website or engaging our services, you agree to these Terms.
            If you do not agree, please do not use the website or our services.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>1. Our Services</h2>
          <p>
            IM Solutions provides online and offline marketing services, including brand strategy, branding and
            creative design, digital marketing, SEO and SEM, social media marketing, AI advertising, website and
            software development, outdoor and transit advertising, events and brand activations.
          </p>
          <p>
            The exact scope, deliverables, timelines and fees for any engagement are set out in a written proposal,
            quotation, statement of work or agreement (each a &quot;Proposal&quot;). Where a Proposal conflicts with
            these Terms, the Proposal takes precedence for that engagement.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>2. Proposals and Quotations</h2>
          <ul>
            <li>Quotations are valid for 30 days from the date of issue unless stated otherwise.</li>
            <li>Work begins once the Proposal is accepted in writing and any agreed advance payment is received.</li>
            <li>
              Requests outside the agreed scope are treated as additional work and may be quoted and billed
              separately.
            </li>
            <li>
              Media costs, printing, production, third-party tools and government or venue permissions are charged
              in addition to our fees unless the Proposal specifically includes them.
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>3. Client Responsibilities</h2>
          <p>To help us deliver on time, you agree to:</p>
          <ul>
            <li>Provide accurate information, brand assets, content and approvals within the agreed timelines</li>
            <li>Ensure that any material you share with us does not infringe the rights of any third party</li>
            <li>Give us the access we reasonably need to websites, advertising accounts and other platforms</li>
            <li>Review and approve creative work, campaigns and content before they are published</li>
          </ul>
          <p>
            Delays in feedback, approvals or materials may affect timelines, and IM Solutions is not responsible
            for delays caused by them.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>4. Fees and Payment</h2>
          <ul>
            <li>Fees are as set out in the Proposal and are exclusive of applicable taxes, including GST.</li>
            <li>Invoices are payable within the period stated on the invoice, or within 15 days if none is stated.</li>
            <li>
              Advertising budgets for paid media are paid in advance and are separate from our management fees.
            </li>
            <li>
              We may pause work or campaigns on overdue accounts until outstanding amounts are paid.
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>5. Results and Third-Party Platforms</h2>
          <p>
            Marketing outcomes depend on many factors outside our control, including market conditions, competition,
            budgets and the policies of platforms such as Google, Meta, LinkedIn and other media owners. While we
            work to achieve the goals agreed with you, we do not guarantee specific rankings, traffic, leads,
            sales or other results.
          </p>
          <p>
            Your use of third-party platforms is also governed by their own terms and policies. We are not
            responsible for changes, outages, account restrictions or decisions made by those platforms.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>6. Intellectual Property</h2>
          <ul>
            <li>
              Once all fees for a project are paid in full, the final approved deliverables created specifically
              for you are transferred to you, unless the Proposal states otherwise.
            </li>
            <li>
              Drafts, unused concepts, working files, templates, tools and know-how developed by IM Solutions
              remain our property.
            </li>
            <li>
              Licensed elements such as stock images, fonts, music and software remain subject to their own licence
              terms.
            </li>
            <li>
              Unless you ask us not to, we may showcase completed work in our portfolio, case studies and marketing
              materials.
            </li>
          </ul>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>7. Confidentiality</h2>
          <p>
            Both parties agree to keep confidential any non-public business, technical or financial information
            received from the other, and to use it only for the purpose of the engagement. This does not apply to
            information that is already public or that must be disclosed by law.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>8. Use of This Website</h2>
          <p>When using this website, you agree not to:</p>
          <ul>
            <li>Copy, reproduce or republish its content without our written permission</li>
            <li>Use the website for any unlawful purpose or to send unsolicited or misleading information</li>
            <li>Attempt to disrupt, damage or gain unauthorised access to the website or its systems</li>
          </ul>
          <p>
            Content on this website, including articles on our blog, is provided for general information only and
            does not constitute professional advice. Links to third-party websites are provided for convenience,
            and we are not responsible for their content.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>9. Limitation of Liability</h2>
          <p>
            To the extent permitted by law, IM Solutions is not liable for any indirect, incidental or
            consequential loss, including loss of profit, revenue, data or goodwill. Our total liability for any
            claim relating to an engagement is limited to the fees paid to us for that engagement in the three
            months before the claim arose.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>10. Termination</h2>
          <p>
            Either party may end an engagement by giving the written notice set out in the Proposal, or 30 days&apos;
            written notice if none is stated. Fees for work completed and costs committed up to the termination date
            remain payable.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>11. Privacy</h2>
          <p>
            We handle personal information in line with our{' '}
            <Link href="/privacy">Privacy Policy</Link>, which forms part of these Terms.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>12. Governing Law</h2>
          <p>
            These Terms are governed by the laws of India. Any dispute arising from them is subject to the exclusive
            jurisdiction of the courts in Bengaluru, Karnataka.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>13. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. The latest version will always be available on this page,
            with the date it was last updated shown above.
          </p>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>14. Contact Us</h2>
          <p>For any questions about these Terms, please contact:</p>
          <div className={styles.contactInfo}>
            <p><strong>IM Solutions, Bengaluru, Karnataka, India</strong></p>
            <p>Email: <a href="mailto:info@imsolutions.mobi">info@imsolutions.mobi</a></p>
            <p>Phone: <a href="tel:+918880564488">+91 888 056 4488</a></p>
          </div>

          <div className={styles.addresses}>
            <div className={styles.address}>
              <h3 className={styles.addressTitle}>Corporate Office</h3>
              <p>921, Laxmi Tower, 4th Floor, 5th Main Rd, Sector 7, HSR Layout, Bengaluru, Karnataka 560102</p>
            </div>
            <div className={styles.address}>
              <h3 className={styles.addressTitle}>Branch Office</h3>
              <p>214, South West Block, Near Ram Mandir, Alwar, Rajasthan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
