import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

export async function POST(request: NextRequest) {
  const payload = await request.text();
  const signature = request.headers.get('x-hub-signature-256') ?? '';

  // 웹훅 서명 검증
  const hmac = crypto.createHmac('sha256', process.env.GITHUB_WEBHOOK_SECRET!);
  const digest = 'sha256=' + hmac.update(payload).digest('hex');

  if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(digest))) {
    return NextResponse.json({ error: '서명 불일치' }, { status: 401 });
  }

  const event = JSON.parse(payload);
  console.log('GitHub 이벤트 수신:', event.action);

  return NextResponse.json({ received: true });
}
