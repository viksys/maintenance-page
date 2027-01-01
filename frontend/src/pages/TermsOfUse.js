import React from 'react';
import LegalLayout, { LegalLink, LegalList, LegalP, LegalSection } from '@/components/LegalLayout';

// Set lastUpdated to the approved publication date before deployment.
export default function TermsOfUse() {
  return (
    <LegalLayout title="Terms of Use" lastUpdated="21 December 2026">
      <LegalSection first>
        <LegalP>
          These Terms of Use govern access to and use of the vikasanasystems.tech website (the “Site”), owned and operated by VIKASANA Systems Private Limited (“VIKASANA,” “Company,” “we,” “us” or “our”).
        </LegalP>
        <LegalP>
          By accessing or using this Site, you agree to comply with these Terms of Use. If you do not agree with any provision of these Terms, please discontinue your use of the Site.
        </LegalP>
        <LegalP>
          These Terms should be read alongside our <LegalLink to="/privacy-policy">Privacy Policy</LegalLink> and <LegalLink to="/cookie-policy">Cookie Policy</LegalLink>.
        </LegalP>
      </LegalSection>

      <LegalSection heading="1. Use of the Website">
        <LegalP>
          The Site provides information about VIKASANA Systems Private Limited, its defence technologies, software platforms, hardware systems, engineering capabilities, career opportunities and business activities.
        </LegalP>
        <LegalP>
          The Site is intended for individuals aged 18 years and above. Users agree to access and use the Site responsibly and in accordance with all applicable laws and regulations.
        </LegalP>
        <LegalP>
          Users shall not:
        </LegalP>
        <LegalList items={[
          'Use the Site for unlawful, fraudulent or unauthorised purposes.',
          'Attempt to gain unauthorised access to the Site, its servers or associated systems.',
          'Introduce malicious software, viruses or other harmful components.',
          'Interfere with the security, availability or normal functioning of the Site.',
          'Misrepresent their identity, organisation or affiliation with VIKASANA.',
          'Reproduce, distribute or commercially exploit protected website content without appropriate permission.',
        ]} />
      </LegalSection>

      <LegalSection heading="2. Intellectual Property Rights">
        <LegalP>
          All content available on this Site, including text, graphics, logos, photographs, illustrations, software interfaces, product designs, technical documentation, diagrams and trademarks, is owned by VIKASANA Systems Private Limited or its respective rights holders.
        </LegalP>
        <LegalP>
          Users may access, download and print publicly available materials for personal, informational or internal evaluation purposes, provided that all copyright and proprietary notices remain intact.
        </LegalP>
        <LegalP>
          Any reproduction, modification, redistribution, publication or commercial use of protected materials requires prior written permission from the relevant rights holder, except where permitted by applicable law.
        </LegalP>
        <LegalP>
          Access to this Site does not grant any licence or ownership rights relating to VIKASANA’s intellectual property, software, hardware or proprietary technologies.
        </LegalP>
      </LegalSection>

      <LegalSection heading="3. Product and Technical Information">
        <LegalP>
          The information presented on this Site is provided for general informational and evaluation purposes.
        </LegalP>
        <LegalP>
          Product descriptions, technical specifications, system capabilities, compatibility details, performance figures and development roadmaps may be updated, modified or discontinued without prior notice.
        </LegalP>
        <LegalP>
          Certain products, features and capabilities displayed on the Site may be under development, testing or evaluation.
        </LegalP>
        <LegalP>
          Actual product performance may vary depending on hardware configurations, environmental conditions, integration requirements and operational circumstances.
        </LegalP>
        <LegalP>
          Users should obtain current technical documentation and written confirmation from VIKASANA before making procurement, integration or deployment decisions.
        </LegalP>
        <LegalP>
          Website content does not constitute a binding commercial offer, warranty, certification or commitment to deliver any particular product or capability.
        </LegalP>
      </LegalSection>

      <LegalSection heading="4. Defence and Regulatory Compliance">
        <LegalP>
          VIKASANA operates in the defence technology sector, where certain products, services, technical information and transactions may be subject to applicable government regulations, export controls, licensing requirements and security restrictions.
        </LegalP>
        <LegalP>
          Users are responsible for complying with applicable laws and regulations when accessing, using, sharing or transferring information obtained through the Site.
        </LegalP>
        <LegalP>
          The availability of information on this Site does not constitute authorisation to acquire, manufacture, export, transfer, integrate or deploy any restricted technology, product or service.
        </LegalP>
        <LegalP>
          VIKASANA reserves the right to restrict access to certain information, products or services where necessary to meet applicable legal, regulatory or security requirements.
        </LegalP>
      </LegalSection>

      <LegalSection heading="5. Imagery and Product Representations">
        <LegalP>
          The Site uses AI-generated imagery, digital illustrations, product renders and simulated environments to communicate the applications and capabilities of VIKASANA’s technologies.
        </LegalP>
        <LegalP>
          AI-generated photographic imagery is illustrative and does not depict actual personnel, military operations, equipment deployments, customers or real-world events.
        </LegalP>
        <LegalP>
          Product renders, software screenshots, user interfaces and architectural diagrams may represent concepts, prototypes or systems under development and may differ from final delivered products.
        </LegalP>
        <LegalP>
          The presence of any image or visual representation does not establish evidence of operational deployment, government approval, certification, successful trials or customer endorsement.
        </LegalP>
        <LegalP>
          If you believe any material displayed on this Site is inaccurate, misleading or infringes your intellectual property rights, please contact us at <LegalLink to="mailto:info@vikasanasystems.tech">info@vikasanasystems.tech</LegalLink>.
        </LegalP>
      </LegalSection>

      <LegalSection heading="6. Confidentiality and Sensitive Information">
        <LegalP>
          Users should exercise appropriate caution when communicating with VIKASANA through the Site or publicly available contact channels.
        </LegalP>
        <LegalP>
          Users should not submit the following through public enquiry forms or ordinary email:
        </LegalP>
        <LegalList items={[
          'Classified or restricted government information.',
          'Confidential defence or military documentation.',
          'Sensitive operational information.',
          'Restricted technical specifications.',
          'Passwords, authentication credentials or security keys.',
          'Government-issued identification documents unless specifically requested through an authorised process.',
          'Proprietary information belonging to third parties without appropriate authorisation.',
        ]} />
        <LegalP>
          Where the exchange of sensitive information is necessary, users should contact VIKASANA to establish an appropriate and authorised communication channel.
        </LegalP>
        <LegalP>
          Submitting an enquiry through the Site does not automatically establish a confidential relationship or a non-disclosure agreement.
        </LegalP>
      </LegalSection>

      <LegalSection heading="7. Third-Party Websites and Integrations">
        <LegalP>
          The Site may contain links to third-party websites, software platforms, communication protocols, technology providers and external resources.
        </LegalP>
        <LegalP>
          These links and references are provided for convenience and informational purposes. VIKASANA does not control and assumes no responsibility for the content, availability, accuracy or privacy practices of third-party websites.
        </LegalP>
        <LegalP>
          References to third-party technologies, trademarks, logos and integration platforms are made to identify relevant technologies and compatibility information.
        </LegalP>
        <LegalP>
          The inclusion of such references does not necessarily imply any formal partnership, affiliation, sponsorship, certification or endorsement.
        </LegalP>
        <LegalP>
          All third-party trademarks and logos remain the property of their respective owners.
        </LegalP>
      </LegalSection>

      <LegalSection heading="8. Privacy and Cookies">
        <LegalP>
          VIKASANA respects the privacy of its users and is committed to the responsible handling of personal information.
        </LegalP>
        <LegalP>
          The collection, processing, storage and use of personal information are described in our <LegalLink to="/privacy-policy">Privacy Policy</LegalLink>.
        </LegalP>
        <LegalP>
          Information regarding cookies, analytics technologies, tracking mechanisms and user preferences is available in our <LegalLink to="/cookie-policy">Cookie Policy</LegalLink>.
        </LegalP>
        <LegalP>
          Acceptance of these Terms of Use does not constitute consent to the use of optional cookies or other technologies that require separate consent.
        </LegalP>
      </LegalSection>

      <LegalSection heading="9. Website Security">
        <LegalP>
          Users must respect the security and integrity of the Site and its associated infrastructure.
        </LegalP>
        <LegalP>
          Unauthorised access, attempts to bypass security controls, deliberate disruption of services and unauthorised extraction of protected information are prohibited.
        </LegalP>
        <LegalP>
          Users who identify a potential security vulnerability are encouraged to report it responsibly through the procedures outlined in our <LegalLink to="/security-policy">Security Policy</LegalLink>.
        </LegalP>
        <LegalP>
          VIKASANA reserves the right to take appropriate action to protect its infrastructure, information, users and business interests.
        </LegalP>
      </LegalSection>

      <LegalSection heading="10. Careers and Employment Applications">
        <LegalP>
          Information published on the Careers page is provided to communicate employment and internship opportunities available at VIKASANA Systems Private Limited.
        </LegalP>
        <LegalP>
          The submission of an application, résumé or expression of interest does not guarantee an interview, selection, internship or employment offer.
        </LegalP>
        <LegalP>
          Applicants are responsible for ensuring that the information and documents they provide are accurate, complete and submitted with appropriate authorisation.
        </LegalP>
        <LegalP>
          VIKASANA reserves the right to modify, suspend or withdraw employment opportunities in accordance with applicable laws and organisational requirements.
        </LegalP>
        <LegalP>
          Personal information submitted during the recruitment process will be handled in accordance with our <LegalLink to="/privacy-policy">Privacy Policy</LegalLink>.
        </LegalP>
      </LegalSection>

      <LegalSection heading="11. Disclaimer of Warranties">
        <LegalP>
          The Site and its content are provided on an “as is” and “as available” basis.
        </LegalP>
        <LegalP>
          While VIKASANA makes reasonable efforts to maintain accurate and up-to-date information, we do not guarantee that:
        </LegalP>
        <LegalList items={[
          'All information is complete, accurate or current.',
          'The Site will operate continuously or without interruption.',
          'The Site will be free from errors or technical defects.',
          'The information provided will meet every user’s specific requirements.',
          'Products under development will become commercially available.',
        ]} />
        <LegalP>
          Users should independently verify relevant information before relying upon it for business, technical, procurement or operational decisions.
        </LegalP>
        <LegalP>
          Publicly available website content should not be used as a substitute for approved operating manuals, technical instructions or safety procedures.
        </LegalP>
      </LegalSection>

      <LegalSection heading="12. Limitation of Liability">
        <LegalP>
          To the extent permitted by applicable law, VIKASANA Systems Private Limited shall not be liable for indirect, incidental, special or consequential losses arising from:
        </LegalP>
        <LegalList items={[
          'Access to or use of the Site.',
          'Inability to access the Site.',
          'Reliance on incomplete or outdated website information.',
          'Temporary interruptions, technical failures or service disruptions.',
          'Access to third-party websites through external links.',
        ]} />
        <LegalP>
          Nothing in these Terms excludes or limits any liability, right or remedy that cannot lawfully be excluded or limited.
        </LegalP>
        <LegalP>
          Any contractual obligations relating to products, services, licensing, technical support or commercial transactions shall be governed by the applicable agreements between VIKASANA and the relevant parties.
        </LegalP>
      </LegalSection>

      <LegalSection heading="13. Suspension and Termination of Access">
        <LegalP>
          VIKASANA reserves the right to suspend, restrict or terminate access to the Site, in whole or in part, where necessary for maintenance, security, regulatory compliance or the prevention of misuse.
        </LegalP>
        <LegalP>
          Access may also be restricted where a user violates these Terms of Use or engages in activities that could compromise the security or integrity of the Site.
        </LegalP>
      </LegalSection>

      <LegalSection heading="14. Governing Law and Jurisdiction">
        <LegalP>
          These Terms of Use shall be governed by and interpreted in accordance with the laws of India, subject to any mandatory legal protections applicable to the user.
        </LegalP>
        <LegalP>
          Any dispute arising from the use of this Site or interpretation of these Terms shall be subject to the jurisdiction of the competent courts or authorities in accordance with applicable law.
        </LegalP>
      </LegalSection>

      <LegalSection heading="15. Changes to These Terms of Use">
        <LegalP>
          VIKASANA Systems Private Limited reserves the right to update or modify these Terms of Use to reflect changes in its business activities, technologies, legal obligations or website functionality.
        </LegalP>
        <LegalP>
          Any revisions will be published on this page with an updated “Last Updated” date.
        </LegalP>
        <LegalP>
          Users are encouraged to review this page periodically to remain informed of the current Terms of Use.
        </LegalP>
      </LegalSection>

      <LegalSection heading="16. Contact Information">
        <LegalP>
          If you have any questions regarding these Terms of Use, intellectual property permissions, website content or permitted use of our materials, please contact us.
        </LegalP>
        <LegalP>
          <strong>VIKASANA Systems Private Limited</strong><br />
          15-5-223/56, 2nd Floor, Shop No. 218,<br />
          Milestone25, Balmatta Road,<br />
          Jyothi Circle to Collectors Gate Junction,<br />
          Mangalore Collectorate, Dakshina Kannada,<br />
          Mangalore, Karnataka, India – 575001.
        </LegalP>
        <LegalP>
          Email: <LegalLink to="mailto:info@vikasanasystems.tech">info@vikasanasystems.tech</LegalLink><br />
          Website: <LegalLink to="https://vikasanasystems.tech/">www.vikasanasystems.tech</LegalLink>
        </LegalP>
      </LegalSection>
    </LegalLayout>
  );
}
