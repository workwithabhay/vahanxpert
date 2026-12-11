
'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Share2,
  Calendar,
  Layers,
  Mail,
  MapPin,
  Phone,
  FileCheck,
  ShieldCheck,
  Globe,
  ExternalLink,
} from 'lucide-react';

import styles from './SocialMediaPolicy.module.css';

const sections = [
  {
    number: '01',
    title: 'Purpose and Scope',
    content: (
      <>
        <p>
          VahanXpert Services uses an internal tool, <strong>VahanXpert Auto Post</strong>,
          to publish its own marketing videos (service reels) to its own YouTube channel,
          Google Business Profile, Facebook Page, Instagram account, LinkedIn Company Page
          and X account.
        </p>
        <p>
          This Policy explains what data the tool accesses through YouTube API Services,
          Google Business Profile API, Meta APIs, LinkedIn API and X API; how that data is
          used, stored and protected; and how access can be revoked.
        </p>
        <p>
          This Policy applies only to VahanXpert Auto Post. It adds to, and does not replace,
          the VahanXpert{' '}
          <a href="https://vahanxpert.in/main/privacy/" target="_blank" rel="noreferrer">
            Vehicle Service &amp; Customer Data Privacy Policy
          </a>{' '}
          (Policy No. VXS/DP/018).
        </p>
        <p>
          The tool is used only by authorised VahanXpert staff. It is not offered to the
          public and does not access any customer's social media or Google account.
        </p>
      </>
    ),
  },
  {
    number: '02',
    title: 'YouTube API Services',
    content: (
      <>
        <p>
          VahanXpert Auto Post uses <strong>YouTube API Services</strong> to upload videos
          to the VahanXpert YouTube channel and to read the status of those uploads.
        </p>
        <p>By using any feature of VahanXpert Auto Post that connects to YouTube, you agree to:</p>
        <ul>
          <li>
            <a href="https://www.youtube.com/t/terms" target="_blank" rel="noreferrer">
              YouTube Terms of Service
            </a>
          </li>
          <li>
            <a href="https://policies.google.com/privacy" target="_blank" rel="noreferrer">
              Google Privacy Policy
            </a>
          </li>
        </ul>
        <p>
          Google's handling of data is governed by the Google Privacy Policy. VahanXpert's
          handling of data received from Google is governed by this Policy.
        </p>
      </>
    ),
  },
  {
    number: '03',
    title: 'Information We Access and How We Use It',
    content: (
      <>
        <p>
          When an authorised staff member connects the VahanXpert YouTube channel, Google
          asks for permission. Only the access needed to upload and manage our own videos
          is requested.
        </p>
        <div className={styles.tableResponsive}>
          <table className={styles.docTable}>
            <thead>
              <tr>
                <th>Data accessed</th>
                <th>Why we use it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>YouTube channel ID and channel name</td>
                <td>To confirm that videos are uploaded to the correct VahanXpert channel.</td>
              </tr>
              <tr>
                <td>Upload access to the channel</td>
                <td>To publish service reels made by VahanXpert, with title, description and tags.</td>
              </tr>
              <tr>
                <td>Status and links of videos uploaded by the tool</td>
                <td>To show staff whether a scheduled upload succeeded and to keep a posting record.</td>
              </tr>
              <tr>
                <td>OAuth access and refresh tokens issued by Google</td>
                <td>To stay connected so scheduled uploads (daily at 2:00 PM IST) can run without logging in each time.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          The videos, captions, music and voice-overs uploaded are created by VahanXpert.
          They may show customer vehicles. VahanXpert does not show a customer's number
          plate, name or other personal details in a published video without that
          customer's consent.
        </p>
        <p>
          Caption and hashtag text may be written with the help of an AI service. No Google
          or YouTube user data is sent to that service.
        </p>
      </>
    ),
  },
  {
    number: '04',
    title: 'What We Never Do',
    content: (
      <>
        <p>VahanXpert does not:</p>
        <ul>
          <li>Sell, rent or trade any data received from Google or YouTube.</li>
          <li>Use Google or YouTube data for advertising, profiling or credit decisions.</li>
          <li>Access any YouTube channel or Google account other than VahanXpert's own.</li>
          <li>Read, download or store other people's videos, comments or personal data.</li>
          <li>Use Google or YouTube data to develop, improve or train AI or machine learning models.</li>
          <li>
            Allow any person to read Google or YouTube data, except authorised staff who
            need it to run the tool, or where required by law or for security.
          </li>
        </ul>
      </>
    ),
  },
  {
    number: '05',
    title: 'Storage, Security and Sharing',
    content: (
      <>
        <p>
          Google access tokens are stored encrypted on secured cloud servers used by
          VahanXpert. They are never shown in the tool's screens, emails or logs.
        </p>
        <ul>
          <li>Access to the tool is protected by a staff login.</li>
          <li>Data travels only over encrypted (HTTPS) connections.</li>
          <li>API keys and secrets are kept in protected server settings, not in the tool's code.</li>
        </ul>
        <p>
          Data received from Google is shared only with service providers that host or run
          the tool (for example, cloud hosting and storage), and only as needed to operate
          it. These providers may not use the data for their own purposes. VahanXpert may
          also disclose data where required by law.
        </p>
      </>
    ),
  },
  {
    number: '06',
    title: 'Retention, Deletion and Revoking Access',
    content: (
      <>
        <p>
          VahanXpert keeps data received from YouTube API Services only while it is needed
          to run the tool, and refreshes or deletes it at least every 30 days.
        </p>
        <p>
          <strong>Revoking access:</strong> Access can be removed at any time from the{' '}
          <a href="https://security.google.com/settings/security/permissions" target="_blank" rel="noreferrer">
            Google security settings
          </a>{' '}
          page. VahanXpert staff can also disconnect YouTube from inside the tool.
        </p>
        <p>
          <strong>Deletion:</strong> When access is revoked or disconnected, VahanXpert
          deletes the stored tokens and all data received from YouTube API Services within
          30 days. Videos already published stay on YouTube and can be managed or deleted
          from YouTube Studio.
        </p>
        <p>
          To request deletion, email{' '}
          <a href="mailto:info.vahanxpert@gmail.com">info.vahanxpert@gmail.com</a> with
          the subject <strong>"YouTube data deletion"</strong>.
        </p>
      </>
    ),
  },
  {
    number: '07',
    title: 'Device Data and Cookies',
    content: (
      <>
        <p>
          VahanXpert Auto Post uses one session cookie to keep authorised staff logged in.
          It does not place advertising or tracking cookies.
        </p>
        <p>
          The tool does not store, access or collect information on the devices of people
          who watch VahanXpert videos or view its posts on YouTube, Google Search and Maps,
          Facebook, Instagram, LinkedIn or X. Those platforms may use their own cookies
          under their own policies.
        </p>
      </>
    ),
  },
  {
    number: '08',
    title: 'Google API Services: Limited Use Disclosure',
    content: (
      <p>
        VahanXpert Auto Post's use and transfer to any other app of information received
        from Google APIs will adhere to the{' '}
        <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">
          Google API Services User Data Policy
        </a>
        , including the Limited Use requirements.
      </p>
    ),
  },
  {
    number: '09',
    title: 'Meta (Facebook and Instagram), LinkedIn and X',
    content: (
      <>
        <p>
          VahanXpert Auto Post also publishes the same reels and captions to VahanXpert's
          own pages on Facebook, Instagram, LinkedIn and X, using each platform's official
          API. Sections 4, 5 and 7 apply to these platforms in the same way.
        </p>
        <div className={styles.tableResponsive}>
          <table className={styles.docTable}>
            <thead>
              <tr>
                <th>Platform</th>
                <th>Account connected</th>
                <th>Data accessed</th>
                <th>Used for</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Facebook (Meta)</td>
                <td>VahanXpert Nohar Facebook Page</td>
                <td>Page ID, Page name, Page access token, post status and links</td>
                <td>Publishing reels and posts to our Page; showing posting status</td>
              </tr>
              <tr>
                <td>Instagram (Meta)</td>
                <td>@vahanxpert_nohar Instagram business account</td>
                <td>Account ID, username, access token, post status and links</td>
                <td>Publishing reels to our account; showing posting status</td>
              </tr>
              <tr>
                <td>LinkedIn</td>
                <td>VAHANXPERT SERVICES Company Page</td>
                <td>Organisation ID, Page name, access token, status and links</td>
                <td>Publishing videos and posts to our Company Page</td>
              </tr>
              <tr>
                <td>X (Twitter)</td>
                <td>VahanXpert's X account</td>
                <td>Account ID, username, access token, status and links</td>
                <td>Publishing videos and posts to our account</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Followers' data:</strong> The tool does not read, collect or store the
          personal data of followers or of people who like, comment on or share VahanXpert
          posts.
        </p>
        <p><strong>Removing access:</strong></p>
        <ul>
          <li>Facebook and Instagram: Facebook Settings → Business integrations, or Meta Business Suite → Settings → Integrations.</li>
          <li>LinkedIn: LinkedIn Settings → Data privacy → Permitted services.</li>
          <li>X: X Settings → Security and account access → Apps and sessions.</li>
        </ul>
        <p>
          <strong>Deletion:</strong> When access to a platform is removed or disconnected,
          VahanXpert deletes the stored tokens and data received from that platform within
          30 days. Posts already published stay on the platform and can be deleted there.
          Deletion requests can be sent to{' '}
          <a href="mailto:info.vahanxpert@gmail.com">info.vahanxpert@gmail.com</a>.
        </p>
      </>
    ),
  },
  {
    number: '10',
    title: 'Google Business Profile',
    content: (
      <>
        <p>
          VahanXpert Auto Post uses the <strong>Google Business Profile API</strong> to
          manage VahanXpert's own Business Profile on Google Search and Maps (VAHANXPERT,
          Nohar). Sections 4, 5, 6, 7 and 8 apply to this API in the same way as to YouTube.
        </p>
        <div className={styles.tableResponsive}>
          <table className={styles.docTable}>
            <thead>
              <tr>
                <th>Data accessed</th>
                <th>Why we use it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Business account ID, location ID and business name</td>
                <td>To confirm that photos and replies go to the correct VahanXpert profile.</td>
              </tr>
              <tr>
                <td>Photos uploaded by VahanXpert</td>
                <td>To publish workshop and completed-vehicle photos to our profile, up to once a day.</td>
              </tr>
              <tr>
                <td>Customer reviews left on our profile (reviewer's public name, star rating, review text, date)</td>
                <td>To read new reviews and post a reply on behalf of VahanXpert.</td>
              </tr>
              <tr>
                <td>Our replies to reviews</td>
                <td>To post, update or remove VahanXpert's own replies.</td>
              </tr>
              <tr>
                <td>OAuth access and refresh tokens issued by Google</td>
                <td>To stay connected so scheduled photo uploads and review replies can run automatically.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          <strong>Review replies:</strong> Replies may be drafted with the help of an AI
          service. Only the review's star rating and text are used to draft a reply. The
          reviewer's name and photo are not sent. Replies are polite, do not include any
          customer's personal or vehicle details, and do not offer rewards for reviews.
        </p>
        <p>
          <strong>Reviewers' data:</strong> Reviews are public on Google. VahanXpert reads
          them only to reply. It does not use reviewers' data for marketing, does not
          contact reviewers outside Google, and keeps a review's text in the tool for no
          more than 30 days.
        </p>
        <p>
          <strong>Removing access:</strong> Access can be removed from the Google security
          settings page in Section 6. When access is removed, VahanXpert deletes the stored
          tokens and data received from the Business Profile API within 30 days. Photos
          and replies already published stay on the profile and can be removed at{' '}
          <a href="https://business.google.com" target="_blank" rel="noreferrer">
            business.google.com
          </a>.
        </p>
      </>
    ),
  },
  {
    number: '11',
    title: 'Contact, Changes and Document Control',
    content: (
      <>
        <p>
          Questions, requests or complaints about this Policy can be sent to the contact
          details provided below.
        </p>
        <p>
          VahanXpert may update this Policy when the tool, the platforms or the law change.
          The latest version is always published on this page, with its effective date.
        </p>
      </>
    ),
  },
];

const platformLinks = [
  { name: 'YouTube Terms of Service', url: 'https://www.youtube.com/t/terms' },
  { name: 'Google Privacy Policy', url: 'https://policies.google.com/privacy' },
  { name: 'Google API Services User Data Policy', url: 'https://developers.google.com/terms/api-services-user-data-policy' },
  { name: 'Meta Privacy Policy', url: 'https://www.facebook.com/privacy/policy/' },
  { name: 'Meta Platform Terms', url: 'https://developers.facebook.com/terms/' },
  { name: 'Instagram Terms of Use', url: 'https://help.instagram.com/581066165581870' },
  { name: 'LinkedIn Privacy Policy', url: 'https://www.linkedin.com/legal/privacy-policy' },
  { name: 'LinkedIn API Terms', url: 'https://www.linkedin.com/legal/l/api-terms-of-use' },
  { name: 'X Privacy Policy', url: 'https://x.com/en/privacy' },
  { name: 'X Developer Agreement', url: 'https://developer.x.com/en/developer-terms/agreement-and-policy' },
  { name: 'Google Business Profile', url: 'https://business.google.com' },
];

export default function SocialMediaPolicy() {
  return (
    <main className={styles.pageWrapper}>
      <div className={styles.ambientGlowTop} />
      <div className={styles.ambientGlowMid} />

      <div className={styles.container}>
       

        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className={styles.badge}>
            <Share2 size={14} />
            Official Policy Document
          </div>

          <h1 className={styles.title}>Social Media &amp; API Services Privacy Policy</h1>

          <div className={styles.metaBar}>
            <span className={styles.metaItem}>
              <FileCheck size={15} />
              VXS/DP/019
            </span>
            <span className={styles.metaDivider} />
            <span className={styles.metaItem}>
              <Layers size={15} />
              Version 1.0
            </span>
            <span className={styles.metaDivider} />
            <span className={styles.metaItem}>
              <Calendar size={15} />
              11 December 2026
            </span>
          </div>
        </motion.header>

        <div className={styles.contentCard}>
          {sections.map((section, index) => (
            <motion.section
              key={section.number}
              className={styles.sectionCard}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.4, delay: Math.min(index * 0.025, 0.15) }}
            >
              <div className={styles.sectionHeader}>
                <span className={styles.sectionNumber}>{section.number}</span>
                <h2 className={styles.sectionTitle}>{section.title}</h2>
              </div>
              <div className={styles.sectionBody}>{section.content}</div>
            </motion.section>
          ))}

          <section className={styles.contactCard}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>12</span>
              <h2 className={styles.sectionTitle}>Contact Information</h2>
            </div>

            <div className={styles.contactGrid}>
              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><ShieldCheck size={18} /></span>
                <div>
                  <span className={styles.contactLabel}>Entity Name</span>
                  <span className={styles.contactValue}>VAHANXPERT SERVICES</span>
                </div>
              </div>

              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><Mail size={18} /></span>
                <div>
                  <span className={styles.contactLabel}>Email</span>
                  <a className={styles.contactValue} href="mailto:info.vahanxpert@gmail.com">
                    info.vahanxpert@gmail.com
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><Phone size={18} /></span>
                <div>
                  <span className={styles.contactLabel}>Phone</span>
                  <a className={styles.contactValue} href="tel:+917889977024">
                    +91 7889977024
                  </a>
                  <a className={styles.contactValue} href="tel:+918930293896">
                    +91 8930293896
                  </a>
                </div>
              </div>

              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><MapPin size={18} /></span>
                <div>
                  <span className={styles.contactLabel}>Address</span>
                  <span className={styles.contactValue}>
                    Ward No. 02, Shop No. 01, Khata No. 23/20, Sahwa Bypass, near Shubham
                    Hospital, Nohar, Rajasthan 335523
                  </span>
                </div>
              </div>

              <div className={styles.contactItem}>
                <span className={styles.contactIcon}><Globe size={18} /></span>
                <div>
                  <span className={styles.contactLabel}>Website</span>
                  <a className={styles.contactValue} href="https://vahanxpert.in/main/" target="_blank" rel="noreferrer">
                    vahanxpert.in
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className={styles.sectionCard}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>13</span>
              <h2 className={styles.sectionTitle}>Platform Policies and Resources</h2>
            </div>
            <div className={styles.sectionBody}>
              <p>For more information, please refer to the official platform policies:</p>
              <ul className={styles.resourceList}>
                {platformLinks.map((item) => (
                  <li key={item.name}>
                    <a href={item.url} target="_blank" rel="noreferrer">
                      {item.name}
                      <ExternalLink size={13} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className={styles.docControlCard}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionNumber}>14</span>
              <h2 className={styles.sectionTitle}>Document Control</h2>
            </div>

            <div className={styles.docControlGrid}>
              <div>
                <span className={styles.contactLabel}>Document Name</span>
                <strong>Social Media &amp; API Services Privacy Policy</strong>
              </div>
              <div>
                <span className={styles.contactLabel}>Organisation</span>
                <strong>VAHANXPERT SERVICES</strong>
              </div>
              <div>
                <span className={styles.contactLabel}>Policy Number</span>
                <strong>VXS/DP/019</strong>
              </div>
              <div>
                <span className={styles.contactLabel}>Version</span>
                <strong>1.0</strong>
              </div>
              <div>
                <span className={styles.contactLabel}>Effective Date</span>
                <strong>11/12/2026</strong>
              </div>
            </div>
          </section>
        </div>

        <footer className={styles.footer}>
          © 2026 VAHANXPERT SERVICES. All rights reserved.
        </footer>
      </div>
    </main>
  );
}
