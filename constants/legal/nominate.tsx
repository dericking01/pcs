import {
  AlertTriangle,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { A, B, Callout, ContactList, H3, OL, P, UL } from "@/components/legal/legal-prose";
import type { LegalDocContent } from "./types";

const BASE = "/solutions/nominate";

const termsAndConditions: LegalDocContent = {
  lastUpdated: "April 23, 2024",
  intro: (
    <>
      <P>
        Please read these terms and conditions carefully before using Our App or Our Service.
      </P>
      <P>
        The Nominate app is operated by <B>Pannecia Consulting Services Limited</B>{" "}
        (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;). We are registered in the United
        Republic of Tanzania since 15th April 2020, with registration No. 141494872, Business
        License No. 4231084 and TIN 141494872, with our registered office at Plot 254, 3rd Floor,
        Coco Plaza Building, Tour Drive, Masaki, Dar es Salaam, Tanzania, East Africa.
      </P>
    </>
  ),
  sections: [
    {
      id: "interpretation-and-definitions",
      title: "Interpretation and definitions",
      body: (
        <>
          <H3>1.1 Interpretation</H3>
          <P>
            The words of which the initial letter is capitalized have meanings defined under the
            following conditions. The following definitions shall have the same meaning regardless
            of whether they appear in singular or in plural.
          </P>
          <H3>1.2 Definitions</H3>
          <P>For the purposes of these Terms and Conditions:</P>
          <UL
            items={[
              <>
                <B>&ldquo;Application&rdquo;</B> means the software program provided by our company
                downloaded by You on any electronic device, named <B>Nominate App</B>.
              </>,
              <>
                <B>&ldquo;Application Store&rdquo;</B> means the digital distribution service
                operated and developed by Apple Inc. (Apple App Store) or Google Inc. (Google Play
                Store) in which the Application has been downloaded.
              </>,
              <>
                <B>&ldquo;Affiliate&rdquo;</B> means an entity that controls, is controlled by or is
                under common control with a party, where &ldquo;control&rdquo; means ownership of
                50% or more of the shares, equity interest or other securities entitled to vote for
                election of directors or other managing authority.
              </>,
              <>
                <B>&ldquo;Account&rdquo;</B> means a unique account created for or by You to access
                our Service or parts of our Service.
              </>,
              <>
                <B>&ldquo;Company&rdquo;</B> (referred to as either &ldquo;the Company&rdquo;,
                &ldquo;We&rdquo;, &ldquo;Us&rdquo; or &ldquo;Our&rdquo; in this Agreement) refers to{" "}
                <B>Pannecia Consulting Service Ltd.</B>
              </>,
              <>
                <B>&ldquo;Country&rdquo;</B> refers to <B>Tanzania</B>.
              </>,
              <>
                <B>&ldquo;Content&rdquo;</B> refers to content such as text, images, video or other
                information that can be posted, uploaded, linked to or otherwise made available by
                You, regardless of the form of that content.
              </>,
              <>
                <B>&ldquo;Nominate&rdquo;</B> refers to propose or formally enter as a candidate for
                election or for an honour or award.
              </>,
              <>
                <B>&ldquo;Award/Rewards&rdquo;</B> refers to give or order the giving of (something)
                as an official payment, compensation, or prize to (someone).
              </>,
              <>
                <B>&ldquo;Device&rdquo;</B> means any device that can access the Service such as a
                computer, a cell phone or a digital tablet.
              </>,
              <>
                <B>&ldquo;Feedback&rdquo;</B> means feedback, innovations or suggestions sent by You
                regarding the attributes, performance or features of our Service.
              </>,
              <>
                <B>&ldquo;Service&rdquo;</B> refers to the Website.
              </>,
              <>
                <B>&ldquo;Terms and Conditions&rdquo;</B> (also referred to as &ldquo;Terms&rdquo;)
                mean these Terms and Conditions that form the entire agreement between You and the
                Company regarding the use of the Service.
              </>,
              <>
                <B>&ldquo;Third-party Social Media Service&rdquo;</B> means any services or content
                (including data, information, products or services) provided by a third-party that
                may be displayed, included or made available by the Service.
              </>,
              <>
                <B>&ldquo;Website&rdquo;</B> refers to the <B>Nominate app</B> accessible from{" "}
                <A href="https://pcs.co.tz">https://pcs.co.tz</A>.
              </>,
              <>
                <B>&ldquo;You&rdquo;</B> means the individual accessing or using the Service, or the
                company, or other legal entity on behalf of which such individual is accessing or
                using the Service, as applicable.
              </>,
            ]}
          />
          <H3>1.3 Acknowledgment</H3>
          <P>
            These are the Terms and Conditions governing the use of this Service and the agreement
            that operates between You and the Company. These Terms and Conditions set out the rights
            and obligations of all users regarding the use of the Service.
          </P>
          <P>
            Your access to and use of the Service is conditioned on Your acceptance of and
            compliance with these Terms and Conditions. These Terms and Conditions apply to all
            visitors, users and others who access or use the Service. By accessing or using the
            Service You agree to be bound by these Terms and Conditions. If You disagree with any
            part of these Terms and Conditions then You may not access the Service.
          </P>
          <Callout tone="warning" icon={AlertTriangle} title="Age requirement — 18+">
            <P>
              You represent that you are over the age of 18 years. The Company does not permit those
              under 18 to use the Service. If you are not 18 years of age or older, please do not
              download or use this app. By downloading or using this app, you confirm that you are 18
              years of age or older. The age requirement is in place to protect minors from accessing
              content or features that may not be appropriate or safe for them.
            </P>
          </Callout>
          <P>
            Your access to and use of the Service is also conditioned on Your acceptance of and
            compliance with the <A href={`${BASE}/privacy-policy`}>Privacy Policy</A> of the
            Company. Our Privacy Policy describes Our policies and procedures on the collection, use
            and disclosure of Your personal information when You use the Application or the Website
            and tells You about Your privacy rights and how the law protects You. Please read Our
            Privacy Policy carefully before using Our Service.
          </P>
          <P>
            By accessing or using our platforms and participating in our competitions, you agree to
            our Privacy Policy, which outlines the rules and regulations regarding how we handle any
            personal data that we collect from you or that you provide to us. You also confirm that
            all the information you have provided to us is truthful, legitimate, and not deceptive.
          </P>
        </>
      ),
    },
    {
      id: "user-accounts",
      title: "User accounts",
      body: (
        <UL
          items={[
            "When You create an account with Us, You must provide Us information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of Your account on Our Service.",
            "You are responsible for safeguarding the password that You use to access the Service and for any activities or actions under Your password, whether Your password is with Our Service or a Third-Party Social Media Service.",
            "You agree not to disclose Your password to any third party. You must notify Us immediately upon becoming aware of any breach of security or unauthorized use of Your account.",
            "You may not use as a username the name of another person or entity or that is not lawfully available for use, a name or trademark that is subject to any rights of another person or entity other than You without appropriate authorization, or a name that is otherwise offensive, vulgar or obscene.",
            "We may cancel unconfirmed accounts or accounts that have been inactive for a long time, or modify or discontinue our Services.",
          ]}
        />
      ),
    },
    {
      id: "content",
      title: "Content",
      body: (
        <>
          <H3>3.1 Your right to post content</H3>
          <P>
            Our Service allows You to post Content. You are responsible for the Content that You post
            to the Service, including its legality, reliability, and appropriateness.
          </P>
          <P>
            By posting Content to the Service, You grant Us the right and license to use, modify,
            publicly perform, publicly display, reproduce, and distribute such Content on and through
            the Service. You retain any and all of Your rights to any Content You submit, post or
            display on or through the Service and You are responsible for protecting those rights.
            You agree that this license includes the right for Us to make Your Content available to
            other users of the Service, who may also use Your Content subject to these Terms.
          </P>
          <P>
            You represent and warrant that: (i) the Content is Yours (You own it) or You have the
            right to use it and grant Us the rights and license as provided in these Terms, and (ii)
            the posting of Your Content on or through the Service does not violate the privacy
            rights, publicity rights, copyrights, contract rights or any other rights of any person.
            In the event that we observe any breach of the aforementioned regulations, the content
            will not be sanctioned for nomination and will consequently not be exhibited to the
            general public. Therefore, <B>you will not be entitled to claim back the payment</B> you
            submitted for that specific content.
          </P>
          <H3>3.2 Content visibility</H3>
          <P>To make a post visible to the public for viewing and voting, several steps are required:</P>
          <OL
            items={[
              <>
                <B>Payment</B> is made for the post.
              </>,
              <>
                Our team <B>moderates and approves</B> the post.
              </>,
              <>
                The post is moved to the <B>&ldquo;Voting&rdquo;</B> window status, which remains
                visible for <B>seven days</B>.
              </>,
            ]}
          />
          <P>
            The visibility duration may change based on user experience trends and preferences. Users
            will be notified of any changes to the timing.
          </P>
          <H3>3.3 Content restrictions</H3>
          <P>
            The Company is not responsible for the content of the Service&rsquo;s users. You
            expressly understand and agree that You are solely responsible for the Content and for
            all activity that occurs under your account, whether done so by You or any third person
            using Your account.
          </P>
          <P>
            You may not transmit any Content that is unlawful, offensive, upsetting, intended to
            disgust, threatening, libelous, defamatory, obscene or otherwise objectionable. Examples
            of such objectionable Content include, but are not limited to:
          </P>
          <UL
            items={[
              "Unlawful content, or content promoting unlawful activity.",
              "Defamatory, discriminatory, or mean-spirited content, including references or commentary about religion, race, sexual orientation, gender, national/ethnic origin, or other targeted groups.",
              "Spam, machine or randomly generated content, unauthorized or unsolicited advertising, chain letters, any other form of unauthorized solicitation, or any form of lottery or gambling.",
              "Content containing or installing any viruses, worms, malware, trojan horses, or other content designed or intended to disrupt, damage, or limit the functioning of any software, hardware or telecommunications equipment, or to damage or obtain unauthorized access to any data or other information of a third person.",
              "Content infringing on any proprietary rights of any party, including patent, trademark, trade secret, copyright, right of publicity or other rights.",
              "Impersonating any person or entity, including the Company and its employees or representatives.",
              "Violating the privacy of any third person.",
              "False information and features.",
            ]}
          />
          <P>
            The Company reserves the right, but not the obligation, to, in its sole discretion,
            determine whether or not any Content is appropriate and complies with these Terms, and to
            refuse or remove this Content. The Company further reserves the right to make formatting
            and edits and change the manner of any Content. The Company can also limit or revoke the
            use of the Service if You post such objectionable Content. As the Company cannot control
            all content posted by users and/or third parties on the Service, you agree to use the
            Service at your own risk. You understand that by using the Service You may be exposed to
            content that You may find offensive, indecent, incorrect or objectionable, and You agree
            that under no circumstances will the Company be liable in any way for any content,
            including any errors or omissions in any content, or any loss or damage of any kind
            incurred as a result of your use of any content.
          </P>
          <H3>3.4 Content backups</H3>
          <UL
            items={[
              "Although regular backups of Content are performed, the Company does not guarantee there will be no loss or corruption of data.",
              "Corrupt or invalid backup points may be caused by, without limitation, Content that is corrupted prior to being backed up or that changes during the time a backup is performed.",
              "The Company will provide support and attempt to troubleshoot any known or discovered issues that may affect the backups of Content. But You acknowledge that the Company has no liability related to the integrity of Content or the failure to successfully restore Content to a usable state.",
              "You agree to maintain a complete and accurate copy of any Content in a location independent of the Service.",
            ]}
          />
        </>
      ),
    },
    {
      id: "nomination",
      title: "Nomination",
      body: (
        <UL
          items={[
            "Nominators will use the app to formally suggest that somebody should be chosen for a prize or position by giving a star rating between 1 and 10.",
            "Employees of Nominate and PCS directly involved in the operation of the nomination are not eligible to win prizes.",
            "Entries submitted by agents, organized groups, automated computers, incomplete or corrupted entries, or those that do not comply with the specified terms (or any terms and conditions or rules related to our nominations that may be introduced by us periodically) will not be accepted.",
            "We cannot assume responsibility for any lost or delayed entries due to network, hardware, or software failures. Proof of sending alone cannot serve as proof of receipt. We reserve the right to determine the winners at our discretion based on these terms and any relevant competition rules.",
            "Participating in every contest will imply your acknowledgment and acceptance of the terms and your consent for the transfer of your personal information for the administration of the contest, as well as any other purpose you may have previously agreed upon. You are entitled to withdraw your consent or opt out of receiving any communications from us or third parties at any time.",
            "Apart from the previously mentioned use, we may utilize the personal information of competition or promotion winners for the purpose of administering each event. By participating in a nomination, you consent to the use of your name, image, and town or county of residence to announce the winner and for other promotional activities that are relevant and reasonable.",
            <>
              <B>One vote per content:</B> Only signed-in users are allowed to vote once for each
              content. This is currently managed by the mobile app. Using an audit trail, we will
              query the database to check if any device has voted more than once on specific
              content. If it is discovered that a user has voted more than once, their account will
              be disabled, and their content will be disqualified from the voting process.
            </>,
          ]}
        />
      ),
    },
    {
      id: "awarding",
      title: "Awarding",
      body: (
        <UL
          items={[
            "The Nominate management team reserves the right to calculate and decide the prize to be paid to winners, and also has the right to decide how many top winners will be entitled to awards. The amount and number of winners will be subject to change over time based on the number of nominees played and the involved cost of running the business.",
            "Entry into each competition or promotion will run between dates specified by us, and prizes for each contest will not be transferable.",
            "Winners will be notified by the email or telephone number registered on their account.",
            "It is the sole responsibility of each player to ensure that their contact details are up to date and accurate.",
            "Before being eligible to receive the prize, winners must satisfy us by verifying their age, identity, and any other requested information for verification. Any public announcement made will be subject to verification, unless specifically stated otherwise, and should not be considered as final confirmation.",
            "In the event that the prize winner is unable, for any reason, to accept the prize, or fails to satisfy our requirements for verifying their registration information, or is found to have violated these terms, or cannot be reached within a period of five (5) business working days, we reserve the right to disqualify them and award the prize to another eligible player, if applicable.",
          ]}
        />
      ),
    },
    {
      id: "copyright-policy",
      title: "Copyright policy",
      body: (
        <>
          <H3>6.1 Intellectual property infringement</H3>
          <P>
            We respect the intellectual property rights of others. It is Our policy to respond to any
            claim that Content posted on the Service infringes a copyright or other intellectual
            property of any person.
          </P>
          <P>
            If You are a copyright owner, or authorized on behalf of one, and You believe that the
            copyrighted work has been copied in a way that constitutes copyright infringement that is
            taking place through the Service, You must submit Your notice in writing to the attention
            of our copyright agent via email at{" "}
            <A href="mailto:nominate@pcs.co.tz">nominate@pcs.co.tz</A> and include in Your notice a
            detailed description of the alleged infringement. You may be held accountable for damages
            (including costs and attorneys&rsquo; fees) for misrepresenting that any Content is
            infringing Your copyright.
          </P>
          <H3>6.2 Procedure for copyright infringement claims</H3>
          <P>
            Under the Berne Convention for the Protection of Literary and Artistic Works, you may
            submit a notification by providing our Copyright Agent with the following information in
            writing:
          </P>
          <UL
            items={[
              "An electronic or physical signature of the person authorized to act on behalf of the owner of the copyright's interest.",
              "A description of the copyrighted work that You claim has been infringed, including the URL (i.e., web page address) of the location where the copyrighted work exists or a copy of the copyrighted work.",
              "Identification of the URL or other specific location on the Service where the material that You claim is infringing is located.",
              "Your address, telephone number, and email address.",
              "A statement by You that You have a good faith belief that the disputed use is not authorized by the copyright owner, its agent, or the law.",
              "A statement by You, made under penalty of perjury, that the above information in Your notice is accurate and that You are the copyright owner or authorized to act on the copyright owner's behalf.",
            ]}
          />
          <P>
            You can contact our copyright agent via email at{" "}
            <A href="mailto:nominate@pcs.co.tz">nominate@pcs.co.tz</A>. Upon receipt of a
            notification, the Company will take whatever action, in its sole discretion, it deems
            appropriate, including removal of the challenged content from the Service.
          </P>
          <H3>6.3 Intellectual property</H3>
          <P>
            The Service and its original content (excluding Content provided by You or other users),
            features and functionality are and will remain the exclusive property of the Company and
            its licensors. The Service and its original content are protected by copyright,
            trademark, and other laws of both the Country and foreign countries.
          </P>
          <P>
            We are the owner or the licensee of all intellectual property rights in our platforms,
            and in the material published on them (including but not limited to any content,
            articles, the web and mobile software application source code, as well as the whole
            innovation around the <B>Nominate</B> concept). Those works are protected by copyright
            laws and treaties around the world and all such rights are reserved by us.
          </P>
          <P>
            This application, including but not limited to its source code, design, concepts,
            features, functionality, trademarks, logos, graphics, and other proprietary materials
            (collectively referred to as &ldquo;Intellectual Property&rdquo;), is the sole and
            exclusive property of <B>Advocatus Kakorozya</B> under{" "}
            <B>Pannecia Consulting Services Ltd.</B> (&ldquo;Owner&rdquo;). All rights, title, and
            interest in the Intellectual Property are reserved and protected under applicable
            copyright, trademark, and intellectual property laws.
          </P>
          <UL
            items={[
              "You may print off one copy, and may download extracts, of any page from our website/mobile app for your own personal use and reference, provided that you do not modify the paper or digital copies of any materials you have printed off or downloaded in any way, and do not use any illustrations, photographs, video or audio sequences or any graphics separately from any accompanying text. Our status (and that of any identified contributors) as the authors of material and/or content on our platforms must always be acknowledged.",
              "Other than as set out above, we do not grant you any rights or licenses to use any aspect of our platforms, and you may not use, copy, reproduce, upload, post, modify, mirror or transmit in any other media, distribute or create derivative works of any aspect of our platforms. For the avoidance of doubt, you may not use any part of the content on our platforms for commercial purposes without obtaining a licence to do so from us or our licensors.",
              "If you print off, copy or download any part of our platforms in breach of these terms, your right to use our platforms will cease immediately and you must, at our option, return or destroy any copies of the materials you have made.",
              "You must notify us immediately if you become aware of any such breach of this term.",
            ]}
          />
          <P>
            In these terms, &ldquo;intellectual property rights&rdquo; means patents, inventions
            (whether patentable or not), trademarks, service marks, brands, badges, images (whether
            in electronic format or otherwise), logos, names, trade names, domain names, database
            rights, design rights, rights in know-how, confidential information, trade secrets,
            copyright, moral rights and any other intellectual property or proprietary rights
            (including rights in computer software), in each case whether registered or unregistered
            and including applications for the grant of any such rights and any and all forms of
            protection having equivalent or similar effect anywhere in the world and any rights under
            licences in relation to any such right.
          </P>
          <H3>6.4 Restricted use</H3>
          <P>
            No individual, entity, or organization is permitted to copy, reproduce, modify, adapt,
            distribute, sell, or otherwise exploit any part of this application&rsquo;s code, ideas,
            or innovations for any purpose without the express prior written consent of the Owner.
            This restriction applies to, but is not limited to:
          </P>
          <UL
            items={[
              "Reproducing the application or its functionality in part or whole.",
              "Creating derivative works, adaptations, or similar projects inspired by the application's concepts, ideas, or features.",
              "Utilizing the application's source code or innovations for personal, educational, commercial, or non-commercial purposes without explicit authorization.",
            ]}
          />
          <H3>6.5 Prohibition of reverse engineering</H3>
          <P>
            Any attempt to reverse-engineer, decompile, or extract the application&rsquo;s source
            code or other proprietary materials for any purpose is strictly prohibited. Unauthorized
            reverse engineering is a violation of intellectual property laws and may result in severe
            legal consequences.
          </P>
          <H3>6.6 Protection of innovations</H3>
          <P>
            All unique innovations, features, designs, and concepts introduced by this application
            are the intellectual property of the Owner. Unauthorized use of these innovations,
            including copying or mimicking their functionality in other products or services, is
            expressly <B>forbidden</B>.
          </P>
          <H3>6.7 Enforcement and legal actions</H3>
          <P>
            The Owner retains the right to enforce this copyright clause vigorously through all
            available legal means, including but not limited to:
          </P>
          <UL
            items={[
              "Issuing cease-and-desist orders to infringers.",
              "Pursuing claims for damages caused by unauthorized use or copying of the application's code, ideas, or innovations.",
              "Seeking injunctions to prevent further infringement.",
              "Initiating criminal proceedings where applicable under local and international intellectual property laws.",
            ]}
          />
          <H3>6.8 Reporting violations</H3>
          <P>
            Users and third parties are encouraged to report any suspected infringement of this
            application&rsquo;s Intellectual Property. Reports can be sent to{" "}
            <A href="mailto:akakorozya@pcs.co.tz">akakorozya@pcs.co.tz</A>,{" "}
            <A href="mailto:info@pcs.co.tz">info@pcs.co.tz</A> or{" "}
            <A href="mailto:nominate@pcs.co.tz">nominate@pcs.co.tz</A>, or by phone on{" "}
            <A href="tel:+255742075214">+255 742 075 214</A>. The Owner will investigate all reports
            thoroughly and take appropriate action against confirmed violations.
          </P>
          <H3>6.9 Acknowledgment and acceptance</H3>
          <P>
            By accessing, downloading, or using this application, users acknowledge that the
            application&rsquo;s code, ideas, and innovations are the exclusive property of the Owner
            and agree to comply with this copyright clause in its entirety. Any violation of this
            clause may result in immediate suspension of access to the application, legal action, or
            both.
          </P>
          <H3>6.10 Jurisdiction and governing law</H3>
          <P>
            This copyright clause shall be governed by the laws of Tanzania. Any disputes arising
            under or in connection with this clause shall be resolved exclusively by the courts of
            Tanzania.
          </P>
        </>
      ),
    },
    {
      id: "feedback",
      title: "Your feedback to us",
      body: (
        <P>
          You assign all rights, title and interest in any Feedback You provide the Company. If for
          any reason such assignment is ineffective, You agree to grant the Company a non-exclusive,
          perpetual, irrevocable, royalty free, worldwide right and license to use, reproduce,
          disclose, sub-license, distribute, modify and exploit such Feedback without restriction.
        </P>
      ),
    },
    {
      id: "links",
      title: "Links and linking to other websites",
      body: (
        <>
          <P>
            Our Service may contain links to third-party web sites or services that are not owned or
            controlled by the Company. The Company has no control over, and assumes no
            responsibility for, the content, privacy policies, or practices of any third party web
            sites or services. You further acknowledge and agree that the Company shall not be
            responsible or liable, directly or indirectly, for any damage or loss caused or alleged
            to be caused by or in connection with the use of or reliance on any such content, goods
            or services available on or through any such web sites or services.
          </P>
          <P>
            We strongly advise You to read the terms and conditions and privacy policies of any
            third-party web sites or services that You visit.
          </P>
          <UL
            items={[
              "Where our platforms contain links to other sites and resources provided by third parties, these links are provided for your information only. Such links should not be interpreted as approval by us of those linked sites or information you may obtain from them. We have no control over the contents of those sites or resources.",
              "You may link to our website home page, provided you do so in a way that is fair and legal and does not damage our reputation or take advantage of it.",
              "You must not establish a link in such a way as to suggest any form of association, approval or endorsement on our part where none exists.",
              "You must not establish a link to our website in any site that is not owned by you.",
              "Our website must not be framed on any other site, nor may you create a link to any part of our website other than the website home page.",
              "We reserve the right to withdraw linking permission without notice.",
              "The site from which you are linking must comply in all respects with the content standards set out in these Terms.",
              <>
                If you wish to link to or make any use of content on our website other than that set
                out in this section, please contact us directly by email at{" "}
                <A href="mailto:info@pcs.co.tz">info@pcs.co.tz</A>.
              </>,
            ]}
          />
        </>
      ),
    },
    {
      id: "termination",
      title: "Termination",
      body: (
        <>
          <P>
            We may terminate or suspend Your Account immediately, without prior notice or liability,
            for any reason whatsoever, including without limitation if You breach these Terms and
            Conditions.
          </P>
          <P>
            Upon termination, Your right to use the Service will cease immediately. If You wish to
            terminate Your Account, You may simply discontinue using the Service, or request{" "}
            <A href={`${BASE}/account-deletion`}>account deletion</A>.
          </P>
        </>
      ),
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of liability",
      body: (
        <>
          <P>
            To the maximum extent permitted by applicable law, in no event shall the Company or its
            suppliers be liable for any special, incidental, indirect, or consequential damages
            whatsoever (including, but not limited to, damages for loss of profits, loss of data or
            other information, for business interruption, for personal injury, loss of privacy
            arising out of or in any way related to the use of or inability to use the Service,
            third-party software and/or third-party hardware used with the Service, or otherwise in
            connection with any provision of these Terms), even if the Company or any supplier has
            been advised of the possibility of such damages and even if the remedy fails of its
            essential purpose.
          </P>
          <P>
            Except in the case of death or personal injury arising from our negligence or in respect
            of fraud and so far as is permitted by law, we exclude responsibility and all liabilities
            arising from:
          </P>
          <UL
            items={[
              "Any postponement, cancellation, delay or changes to the prizes, promotions or relevant fixtures or events (in respect of our competitions or otherwise).",
              "Any technical failures or unavailability of our platforms or competitions.",
              "Obvious errors or omissions relating to the awarding of competition prizes.",
              "Any act or default of any third party supplier.",
            ]}
          />
        </>
      ),
    },
    {
      id: "disclaimer",
      title: "“As is” and “as available” disclaimer",
      body: (
        <>
          <P>
            The Service is provided to You <B>&ldquo;AS IS&rdquo;</B> and{" "}
            <B>&ldquo;AS AVAILABLE&rdquo;</B> and with all faults and defects without warranty of
            any kind. To the maximum extent permitted under applicable law, the Company, on its own
            behalf and on behalf of its Affiliates and its and their respective licensors and service
            providers, expressly disclaims all warranties, whether express, implied, statutory or
            otherwise, with respect to the Service, including all implied warranties of
            merchantability, fitness for a particular purpose, title and non-infringement, and
            warranties that may arise out of course of dealing, course of performance, usage or trade
            practice. Without limitation to the foregoing, the Company provides no warranty or
            undertaking, and makes no representation of any kind that the Service will meet Your
            requirements, achieve any intended results, be compatible or work with any other
            software, applications, systems or services, operate without interruption, meet any
            performance or reliability standards or be error free or that any errors or defects can
            or will be corrected.
          </P>
          <P>
            Without limiting the foregoing, neither the Company nor any of the Company&rsquo;s
            providers makes any representation or warranty of any kind, express or implied: (i) as to
            the operation or availability of the Service, or the information, content, and materials
            or products included thereon; (ii) that the Service will be uninterrupted or error-free;
            (iii) as to the accuracy, reliability, or currency of any information or content provided
            through the Service; or (iv) that the Service, its servers, the content, or e-mails sent
            from or on behalf of the Company are free of viruses, scripts, trojan horses, worms,
            malware, timebombs or other harmful components.
          </P>
          <P>
            Some jurisdictions do not allow the exclusion of certain types of warranties or
            limitations on applicable statutory rights of a consumer, so some or all of the above
            exclusions and limitations may not apply to You. But in such a case the exclusions and
            limitations set forth in this section shall be applied to the greatest extent enforceable
            under applicable law.
          </P>
        </>
      ),
    },
    {
      id: "governing-law",
      title: "Governing law and disputes",
      body: (
        <>
          <P>
            The laws of the Country, excluding its conflicts of law rules, shall govern these Terms
            and Your use of the Service. Your use of the Application may also be subject to other
            local, state, national, or international laws.
          </P>
          <P>
            If You have any concern or dispute about the Service, You agree to first try to resolve
            the dispute informally by contacting the Company.
          </P>
        </>
      ),
    },
    {
      id: "severability-and-waiver",
      title: "Severability and waiver",
      body: (
        <>
          <H3>Severability</H3>
          <P>
            If any provision of these Terms is held to be unenforceable or invalid, such provision
            will be changed and interpreted to accomplish the objectives of such provision to the
            greatest extent possible under applicable law and the remaining provisions will continue
            in full force and effect.
          </P>
          <H3>Waiver</H3>
          <P>
            Except as provided herein, the failure to exercise a right or to require performance of
            an obligation under these Terms shall not affect a party&rsquo;s ability to exercise such
            right or require such performance at any time thereafter, nor shall the waiver of a
            breach constitute a waiver of any subsequent breach.
          </P>
        </>
      ),
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: (
        <>
          <P>
            We reserve the right, at Our sole discretion, to modify or replace these Terms at any
            time. If a revision is material We will make reasonable efforts to provide at least{" "}
            <B>30 days&rsquo; notice</B> prior to any new terms taking effect. What constitutes a
            material change will be determined at Our sole discretion.
          </P>
          <P>
            By continuing to access or use Our Service after those revisions become effective, You
            agree to be bound by the revised terms. If You do not agree to the new terms, in whole or
            in part, please stop using the website and the Service.
          </P>
        </>
      ),
    },
    {
      id: "refunds",
      title: "Refund and cancellation policies",
      body: (
        <P>
          Users are bound by these terms, including the refund and cancellation policies as per the
          stipulated terms of this document.
        </P>
      ),
    },
    {
      id: "contact",
      title: "Contact us",
      body: (
        <>
          <P>If you have any questions about these Terms and Conditions, you can contact us:</P>
          <ContactList
            items={[
              {
                icon: Mail,
                label: "Email",
                value: <A href="mailto:nominate@pcs.co.tz">nominate@pcs.co.tz</A>,
              },
              { icon: Globe, label: "Website", value: <A href="https://pcs.co.tz">pcs.co.tz</A> },
            ]}
          />
        </>
      ),
    },
  ],
};

const privacyPolicy: LegalDocContent = {
  lastUpdated: "July 2, 2024",
  intro: (
    <>
      <P>
        <B>Pannecia Consulting Services (PCS) Limited</B> (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or
        &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy outlines how
        we collect, use, and protect your personal information when you use the <B>Nominate</B> app
        (the &ldquo;App&rdquo;). The Nominate app allows users to upload content (such as photos)
        for public visibility and allows the public to vote on the content by rating it from 0 to 10.
      </P>
      <P>
        This Privacy Policy is designed to help you understand the information we collect, how we
        use it, and the choices you have regarding your personal information.
      </P>
    </>
  ),
  sections: [
    {
      id: "information-we-collect",
      title: "Information we collect",
      body: (
        <>
          <P>When you use the Nominate app, we collect the following types of information:</P>
          <H3>1.1 Personal information</H3>
          <UL
            items={[
              <>
                <B>Account information:</B> When you create an account, we may collect your name,
                email address, username, password, and other relevant information.
              </>,
              <>
                <B>Profile information:</B> You may provide additional details like your profile
                picture, bio, and location.
              </>,
            ]}
          />
          <H3>1.2 Content you provide</H3>
          <UL
            items={[
              <>
                <B>Uploads:</B> We collect the content you upload (such as photos, videos, and text)
                to the App for public visibility and voting. This content may include metadata (e.g.,
                the date and time the content was created).
              </>,
              <>
                <B>Voting data:</B> When you participate in voting on other users&rsquo; content, we
                collect the scores you assign to the content.
              </>,
            ]}
          />
          <H3>1.3 Automatically collected information</H3>
          <UL
            items={[
              <>
                <B>Device information:</B> We may collect details about the devices you use to access
                the App, such as your device type, IP address, and operating system.
              </>,
              <>
                <B>Usage data:</B> We collect information about how you interact with the App, such
                as the pages you visit, the time spent on the App, and the actions you take (e.g.,
                voting or commenting on content).
              </>,
            ]}
          />
          <H3>1.4 Third-party information</H3>
          <P>
            We may receive information from third parties if you link your social media accounts or
            other external services with the Nominate app.
          </P>
        </>
      ),
    },
    {
      id: "how-we-use",
      title: "How we use your information",
      body: (
        <>
          <P>We use the information we collect for the following purposes:</P>
          <H3>2.1 Providing and improving our services</H3>
          <UL
            items={[
              "To create and maintain your account and profile.",
              "To allow you to upload content and participate in voting.",
              "To calculate and display voting results, including the identification of top-ranked users eligible for rewards.",
            ]}
          />
          <H3>2.2 Communication</H3>
          <UL
            items={[
              "To send you updates, notifications, and administrative messages related to the App.",
              "To respond to your inquiries or provide customer support.",
            ]}
          />
          <H3>2.3 Personalization</H3>
          <UL items={["To recommend content to you based on your preferences and voting history."]} />
          <H3>2.4 Analytics</H3>
          <UL
            items={[
              "To understand and analyze user behavior, engagement, and trends in order to improve our services and develop new features.",
            ]}
          />
          <H3>2.5 Legal and security purposes</H3>
          <UL
            items={[
              "To comply with applicable laws, regulations, and legal processes.",
              "To detect, investigate, and prevent fraud, abuse, security breaches, and other harmful activities.",
            ]}
          />
        </>
      ),
    },
    {
      id: "how-we-share",
      title: "How we share your information",
      body: (
        <>
          <P>We may share your personal information in the following circumstances:</P>
          <H3>3.1 With other users</H3>
          <UL
            items={[
              "The content you upload (photos, videos, etc.) and any public profile information will be visible to other users of the App.",
              "Voting scores you submit will also be visible to other users in aggregate form, contributing to the ranking and eligibility for rewards.",
            ]}
          />
          <H3>3.2 With service providers</H3>
          <P>
            We may share your information with third-party service providers who assist us with app
            hosting, data analysis, payment processing, and other operational functions.
          </P>
          <H3>3.3 For legal reasons</H3>
          <P>
            We may disclose your information to comply with legal obligations, such as responding to
            court orders, subpoenas, or other legal processes.
          </P>
          <H3>3.4 In the event of a business transfer</H3>
          <P>
            If Pannecia Consulting Services (PCS) Limited is involved in a merger, acquisition, or
            asset sale, your information may be transferred as part of that transaction.
          </P>
        </>
      ),
    },
    {
      id: "how-we-protect",
      title: "How we protect your information",
      body: (
        <P>
          We take reasonable steps to secure your personal information from unauthorized access,
          disclosure, alteration, or destruction. These measures include encryption, access controls,
          and other security protocols. However, no security system is completely foolproof, and we
          cannot guarantee the absolute security of your data.
        </P>
      ),
    },
    {
      id: "your-rights",
      title: "Your choices and rights",
      body: (
        <>
          <H3>5.1 Managing your information</H3>
          <UL
            items={[
              "You may update your profile information and account settings at any time through the App.",
              <>
                You can delete content you&rsquo;ve uploaded or{" "}
                <A href={`${BASE}/account-deletion`}>request account deletion</A> by contacting our
                support team.
              </>,
            ]}
          />
          <H3>5.2 Data access and portability</H3>
          <P>
            You may request access to the personal information we hold about you and request a copy
            of it in a portable format.
          </P>
          <H3>5.3 Data deletion</H3>
          <P>
            You can request the deletion of your personal information. However, some information may
            be retained for legal or legitimate business purposes.
          </P>
          <H3>5.4 Opt-out of communications</H3>
          <P>
            You may opt out of receiving promotional communications from us by following the
            unsubscribe instructions in those communications. Even if you opt out, we may still send
            you administrative and security messages.
          </P>
        </>
      ),
    },
    {
      id: "childrens-privacy",
      title: "Children’s privacy",
      body: (
        <P>
          The Nominate app is not intended for users under the age of 13, and we do not knowingly
          collect personal information from children. If we become aware that a child under 13 has
          provided us with personal information, we will take steps to delete such information.
        </P>
      ),
    },
    {
      id: "international-transfers",
      title: "International data transfers",
      body: (
        <P>
          As we operate globally, your information may be transferred to and processed in countries
          outside of your own. These countries may have data protection laws that are different from
          the laws of your country.
        </P>
      ),
    },
    {
      id: "changes",
      title: "Changes to this privacy policy",
      body: (
        <P>
          We may update this Privacy Policy from time to time. When we make significant changes, we
          will notify you via email or through the App. The &ldquo;Last updated&rdquo; date at the
          top of this Privacy Policy indicates when it was last updated.
        </P>
      ),
    },
    {
      id: "contact",
      title: "Contact us",
      body: (
        <>
          <P>
            If you have any questions or concerns about this Privacy Policy, please contact us at:
          </P>
          <ContactList
            items={[
              {
                icon: Building2,
                label: "Organization",
                value: "Pannecia Consulting Services (PCS) Limited",
              },
              {
                icon: Mail,
                label: "Email",
                value: <A href="mailto:nominate@pcs.co.tz">nominate@pcs.co.tz</A>,
              },
              {
                icon: Phone,
                label: "Phone",
                value: <A href="tel:+255742075214">+255 742 075 214</A>,
              },
              {
                icon: MapPin,
                label: "Address",
                value: "14111 Kimweri Rd, Masaki, P.O. Box 38556, Msasani, Kinondoni, Dar es Salaam",
              },
            ]}
          />
        </>
      ),
    },
  ],
};

const accountDeletion: LegalDocContent = {
  lastUpdated: "September 2, 2026",
  intro: (
    <P>
      This page explains how to request deletion of your account and associated data for the{" "}
      <B>Nominate</B> app published by <B>Pannecia Consulting Services Ltd.</B> on Google Play.
    </P>
  ),
  deletionForm: true,
  sections: [
    {
      id: "how-to-delete",
      title: "How to delete your account",
      body: (
        <>
          <Callout tone="success" icon={Send} title="Request deletion using the form on this page">
            <OL
              items={[
                <>
                  Enter the <B>email address</B> associated with your Nominate account in the{" "}
                  <A href="#request-form">deletion request form</A>.
                </>,
                "(Optional) Add any additional information that may help us identify your account (e.g., username, phone number).",
                <>
                  Click <B>Submit Request</B>.
                </>,
                "You will receive a confirmation email at the address you provided.",
                "Click the confirmation link in that email to finalize your deletion request.",
              ]}
            />
          </Callout>
          <P>
            If you no longer have access to the email address linked to your account, or if you
            encounter any issues, please contact us at{" "}
            <A href="mailto:info@pcs.co.tz?subject=Nominate%20Account%20Deletion%20Request">
              info@pcs.co.tz
            </A>{" "}
            for further assistance.
          </P>
        </>
      ),
    },
    {
      id: "what-is-deleted",
      title: "What data is deleted",
      body: (
        <>
          <P>
            When your account deletion request is processed, we will delete or anonymize the
            following data associated with your account:
          </P>
          <Callout tone="success" icon={CheckCircle2} title="Deleted or anonymized">
            <UL
              items={[
                <>
                  <B>Account credentials</B> (email address, password hash, authentication tokens).
                </>,
                <>
                  <B>Profile information</B> (name, avatar, bio, preferences, settings).
                </>,
                <>
                  <B>User-generated content</B> stored under your account (e.g., posts, comments,
                  messages, uploads, reports).
                </>,
                <>
                  <B>Activity logs</B> directly tied to your account (e.g., in-app actions, session
                  history, usage logs).
                </>,
                <>
                  <B>Device identifiers and analytics data</B> linked to your account for
                  personalization and analytics.
                </>,
              ]}
            />
          </Callout>
          <P>
            After deletion, this data will no longer be associated with you or accessible through the
            app.
          </P>
        </>
      ),
    },
    {
      id: "what-is-retained",
      title: "Data that may be retained",
      body: (
        <>
          <Callout tone="warning" icon={AlertTriangle} title="Retained for legal, security, or operational reasons">
            <P>Some data may be retained for a limited period after account deletion. This includes:</P>
            <UL
              items={[
                <>
                  <B>Transaction and payment records</B> — retained for <B>5–7 years</B> to comply
                  with tax, accounting, and financial regulations.
                </>,
                <>
                  <B>Support tickets and communications</B> — retained for <B>2–3 years</B> to
                  resolve disputes, handle refunds, and improve support quality.
                </>,
                <>
                  <B>Aggregated or anonymized analytics</B> — data that has been stripped of personal
                  identifiers may be kept indefinitely for statistical analysis and product
                  improvement.
                </>,
                <>
                  <B>Backups</B> — your data may remain in encrypted backup systems for up to{" "}
                  <B>30–90 days</B> after deletion before being permanently overwritten.
                </>,
              ]}
            />
          </Callout>
          <P>
            Retained data will not be used for active service delivery to you and will be handled in
            accordance with our <A href={`${BASE}/privacy-policy`}>Privacy Policy</A>.
          </P>
        </>
      ),
    },
    {
      id: "timeline",
      title: "Deletion timeline",
      body: (
        <>
          <Callout tone="info" icon={Clock} title="What to expect">
            <OL
              items={[
                <>
                  We will begin processing your deletion request within <B>7 days</B> of receiving
                  your confirmed request.
                </>,
                <>
                  Personal data will be removed from our primary production systems within{" "}
                  <B>30 days</B>.
                </>,
                <>
                  Residual copies in backup systems may persist for up to <B>90 days</B> before being
                  permanently overwritten.
                </>,
              ]}
            />
          </Callout>
          <P>
            You will receive an email confirmation once your account has been fully deleted from our
            primary systems.
          </P>
        </>
      ),
    },
    {
      id: "contact",
      title: "Contact and privacy information",
      body: (
        <>
          <P>
            For more details on how we handle your data, please see our{" "}
            <A href={`${BASE}/privacy-policy`}>Privacy Policy</A>. If you have questions about
            account deletion, contact us:
          </P>
          <ContactList
            items={[
              { icon: Mail, label: "Email", value: <A href="mailto:info@pcs.co.tz">info@pcs.co.tz</A> },
              { icon: Globe, label: "Website", value: <A href="https://pcs.co.tz">pcs.co.tz</A> },
            ]}
          />
        </>
      ),
    },
  ],
};

export const NOMINATE_LEGAL: Record<string, LegalDocContent> = {
  "terms-and-conditions": termsAndConditions,
  "privacy-policy": privacyPolicy,
  "account-deletion": accountDeletion,
};
