import Link from 'next/link';
import Image from 'next/image';
import { getFormattedDate } from '@/lib/dates';
import LoginForm from '@/components/LoginForm';
import { homeStyles } from '@/lib/styles/home';
import { Suspense } from 'react';
import Skeleton from '@/components/Skeleton';

export default async function Home() {
  const today = await getFormattedDate();

  return (
    <div className={homeStyles.pageWrapper}>
      
      {/* 1. Hero Background Image Container */}
      <div className={homeStyles.heroContainer} aria-hidden="true">
        <Image
          src="/hero-church.jpg" // Place your image inside your public/ folder
          alt=""
          fill
          priority // Ensures this image loads instantly as LCP (Largest Contentful Paint)
          sizes="100vw"
          className={homeStyles.heroImage}
        />
        {/* Soft elegant gradient overlay to blend into the main design */}
        <div className={homeStyles.heroOverlay} />
      </div>

      {/* 2. Main Content Card (Brought to front with z-10) */}
      <div className={homeStyles.card}>
        
        {/* Decorative Emblem */}
        <div className={homeStyles.emblem} aria-hidden="true">
          ⛪
        </div>

        {/* Heading using our elegant Playfair serif font */}
        <div className={homeStyles.headerGroup}>
          <h1 className={homeStyles.title}>
            Sacrament Meetings
          </h1>
          <p className={homeStyles.subtitle}>
            {today}
          </p>
        </div>

        {/* Divider Line */}
        <div className={homeStyles.divider} aria-hidden="true" />

        {/* Description using crisp Inter font */}
        <p className={homeStyles.description}>
          Welcome to your ward digital bulletin. View or print current and past weekly program agendas, or sign in as a leader to schedule upcoming meetings.
        </p>

        {/* Clear Call to Action Navigation Buttons */}
        <nav aria-label="Primary actions" className={homeStyles.navContainer}>
          <Link href="/meetings/current" className={homeStyles.primaryButton}>
              View meeting details →
          </Link>  
        </nav>

        <Suspense fallback={<Skeleton variant="loginForm" />}>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
