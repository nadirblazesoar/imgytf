// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import type { VariantProps } from '@portfolioforge/engine';
import type { TestimonialsContent } from '../schema';
import { TestimonialsView } from '../view';

export default function Classic({ content, ctx }: VariantProps<TestimonialsContent>) {
  return (
    <TestimonialsView
      id={ctx.headingId.replace(/-title$/, '')}
      title={ctx.title ?? 'Testimonials'}
      t={ctx.strings.section}
      {...content}
    />
  );
}
