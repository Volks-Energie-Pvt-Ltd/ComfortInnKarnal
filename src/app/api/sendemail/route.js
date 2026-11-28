export async function POST(request) {
  try {
    const contentType = request.headers.get('content-type') || '';
    let fname = '';
    let phone = '';
    let chcek_in = '';
    let chcek_out = '';

    if (contentType.includes('application/json')) {
      const json = await request.json();
      fname = (json.fname || '').trim();
      phone = (json.phone || '').trim();
      chcek_in = (json.chcek_in || '').trim();
      chcek_out = (json.chcek_out || '').trim();
    } else {
      const formData = await request.formData();
      fname = String(formData.get('fname') || '').trim();
      phone = String(formData.get('phone') || '').trim();
      chcek_in = String(formData.get('chcek_in') || '').trim();
      chcek_out = String(formData.get('chcek_out') || '').trim();
    }

    if (!fname || !phone || !chcek_in || !chcek_out) {
      return new Response('Please fill all required fields.', {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
      });
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return new Response('Please put 10 digit mobile number', {
        status: 200,
        headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
      });
    }

    return new Response('1', {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
    });
  } catch (err) {
    return new Response('Invalid request', {
      status: 400,
      headers: { 'Content-Type': 'text/plain; charset=UTF-8' },
    });
  }
}
