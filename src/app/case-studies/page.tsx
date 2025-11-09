import { caseStudies } from '@/data/caseStudies';
import { redirect } from 'next/navigation';

export default function CaseStudiesPage() {
  // Redirect to main page with case studies section
  redirect('/main#case-studies');
}

