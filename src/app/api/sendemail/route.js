import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  dispatchEnquiryNotifications,
  getClientIp,
  getIstTimestamp,
  parseEnquiryPayload,
  validateAndSanitizeEnquiry,
} from '../../../lib/enquiryService';

export const runtime = 'nodejs';

function wantsJson(request) {
  const accept = (request.headers.get('accept') || '').toLowerCase();
  const contentType = (request.headers.get('content-type') || '').toLowerCase();
  return accept.includes('application/json') || contentType.includes('application/json');
}

export async function POST(request) {
  const jsonResponse = wantsJson(request);

  try {
    const clientIp = getClientIp(request);
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      const msg =
        'Too many enquiries submitted recently. Please wait a few minutes or call us at +91 9138636361.';
      if (jsonResponse) {
        return NextResponse.json(
          { ok: false, message: msg },
          { status: 429, headers: { 'Retry-After': String(rateCheck.retryAfterSec) } }
        );
      }
      return new Response(msg, {
        status: 429,
        headers: {
          'Content-Type': 'text/plain; charset=UTF-8',
          'Retry-After': String(rateCheck.retryAfterSec),
        },
      });
    }

    const raw = await parseEnquiryPayload(request);
    const validation = validateAndSanitizeEnquiry(raw);

    if (validation.isSpam) {
      console.warn(
        JSON.stringify({
          event: 'enquiry_honeypot_triggered',
          timestamp: getIstTimestamp(),
          ip: clientIp,
        })
      );
      if (jsonResponse) {
        return NextResponse.json({
          ok: true,
          message: 'Thank you! Your booking enquiry has been received.',
        });
      }
      return new Response('1', {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
      });
    }

    if (!validation.valid) {
      if (jsonResponse) {
        return NextResponse.json(
          { ok: false, message: validation.error, fieldErrors: validation.fieldErrors },
          { status: 400 }
        );
      }
      return new Response(validation.error, {
        status: 400,
        headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
      });
    }

    const delivery = await dispatchEnquiryNotifications(validation.data);

    if (delivery.succeededCount === 0) {
      const msg =
        'We could not submit your enquiry right now. Please call us at +91 9138636361 or try again shortly.';
      if (jsonResponse) {
        return NextResponse.json({ ok: false, message: msg }, { status: 503 });
      }
      return new Response(msg, {
        status: 503,
        headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
      });
    }

    if (jsonResponse) {
      return NextResponse.json({
        ok: true,
        message: 'Thank you! Your booking enquiry has been received. Our team will contact you shortly.',
      });
    }

    return new Response('1', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
    });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'sendemail_handler_error',
        timestamp: getIstTimestamp(),
        message: err?.message || String(err),
      })
    );
    if (jsonResponse) {
      return NextResponse.json(
        { ok: false, message: 'Invalid request' },
        { status: 400 }
      );
    }
    return new Response('Invalid request', {
      status: 400,
      headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
    });
  }
}
