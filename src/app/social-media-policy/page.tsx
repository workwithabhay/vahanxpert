import type { Metadata } from 'next';
import Navbar from '@/components/navbar/Navbar';
import Footer from '@/components/footer/Footer';
import SocialMediaPolicy from '@/components/SocialMediaPolicy/SocialMediaPolicy';

export const metadata: Metadata = {
  title: 'Social Media Privacy Policy | VahanXpert',
  description:
    'Social Media & API Services Privacy Policy for VahanXpert Services. Covers YouTube, Google Business Profile, Facebook, Instagram, LinkedIn and X.',
};

export default function SocialMediaPrivacyPage() {
  return (
    <>
      <Navbar />
      <main>
        <SocialMediaPolicy />
      </main>
      <Footer />
    </>
  );
}