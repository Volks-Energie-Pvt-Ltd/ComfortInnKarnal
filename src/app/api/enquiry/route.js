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

export async function POST(request) {
  try {
    const clientIp = getClientIp(request);
    const rateCheck = checkRateLimit(clientIp);
    if (!rateCheck.allowed) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'Too many enquiries submitted recently. Please wait a few minutes or call us at +91 9138636361.',
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rateCheck.retryAfterSec) },
        }
      );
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
      return NextResponse.json({
        ok: true,
        message: 'Thank you! Your booking enquiry has been received.',
      });
    }

    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: validation.error,
          fieldErrors: validation.fieldErrors,
        },
        { status: 400 }
      );
    }

    const delivery = await dispatchEnquiryNotifications(validation.data);

    if (delivery.succeededCount === 0) {
      return NextResponse.json(
        {
          ok: false,
          message:
            'We could not submit your enquiry right now. Please call us at +91 9138636361 or try again shortly.',
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: 'Thank you! Your booking enquiry has been received. Our team will contact you shortly.',
    });
  } catch (err) {
    console.error(
      JSON.stringify({
        event: 'enquiry_handler_error',
        timestamp: getIstTimestamp(),
        message: err?.message || String(err),
      })
    );
    return NextResponse.json(
      {
        ok: false,
        message: 'Unable to process your enquiry right now. Please try again.',
      },
      { status: 400 }
    );
  }
}
