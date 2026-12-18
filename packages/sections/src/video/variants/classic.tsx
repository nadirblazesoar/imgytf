// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { VariantProps } from '@portfolioforge/engine';
import type { VideoContent } from '../schema';
import { VideoView } from '../view';

export default function Classic(props: VariantProps<VideoContent>) {
  return <VideoView {...props} layout="classic" />;
}
