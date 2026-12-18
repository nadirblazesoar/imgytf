// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { fileResponse } from '../../lib/file-route';

export const dynamic = 'force-static';
export const GET = () => fileResponse('apple-touch-icon.png');
