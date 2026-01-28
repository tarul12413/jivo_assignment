import dynamic from 'next/dynamic';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { HeroSection, DiagnosticTestsSection } from '@/components/home';
import { SectionSkeleton } from '@/components/common';

const WhyBookSection = dynamic(
  () => import('@/components/home/WhyBookSection'),
  { loading: () => <SectionSkeleton /> }
);

const HealthPackagesSection = dynamic(
  () => import('@/components/home/HealthPackagesSection'),
  { loading: () => <SectionSkeleton /> }
);

const HealthScansSection = dynamic(
  () => import('@/components/home/HealthScansSection'),
  { loading: () => <SectionSkeleton /> }
);

const CommonRiskSection = dynamic(
  () => import('@/components/home/CommonRiskSection'),
  { loading: () => <SectionSkeleton /> }
);

const AllHealthPackagesSection = dynamic(
  () => import('@/components/home/AllHealthPackagesSection'),
  { loading: () => <SectionSkeleton /> }
);

const LabsBanner = dynamic(
  () => import('@/components/home/LabsBanner'),
  { loading: () => <SectionSkeleton /> }
);

const RoutineHealthCheckupSection = dynamic(
  () => import('@/components/home/RoutineHealthCheckupSection'),
  { loading: () => <SectionSkeleton /> }
);

export default function Home() {
  return (
    <>
      <div style={{
        background: 'linear-gradient(359.81deg, #1E8281 0.16%, #074848 99.83%)',
        position: 'relative',
        paddingTop: '72px',
      }}>
        <Header />
        <HeroSection />
      </div>
      <main>
        <DiagnosticTestsSection />
        <WhyBookSection />
        <HealthPackagesSection />
        <HealthScansSection />
        <CommonRiskSection />
        <AllHealthPackagesSection />
        <LabsBanner />
        <RoutineHealthCheckupSection />
      </main>
      <Footer />
    </>
  );
}
