import { notFound } from 'next/navigation';
import { caseStudies } from '@/data/caseStudies';
import CaseStudyDetail from '@/components/case-studies/CaseStudyDetail';

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.id,
  }));
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const caseStudy = caseStudies.find((study) => study.id === params.slug);

  if (!caseStudy) {
    notFound();
  }

  return <CaseStudyDetail caseStudy={caseStudy} />;
}

