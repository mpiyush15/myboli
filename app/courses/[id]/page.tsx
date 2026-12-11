import { redirect } from 'next/navigation';

// NOTE: Full course detail view is safely preserved in `@/components/CourseDetailPageView`.
// Other public course pages are hidden for now while the site focuses on the CBSE Crash Course.
export default function HiddenCourseDetailPage() {
  redirect('/');
}
