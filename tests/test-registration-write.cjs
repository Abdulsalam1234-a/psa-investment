const projectId = 'psa-investment';
const apiKey = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

async function testRegistration() {
  const docId = 'test_reg_' + Date.now();
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/event_registrations/${encodeURIComponent(docId)}?key=${encodeURIComponent(apiKey)}`;
  
  const payload = {
    fields: {
      id: { stringValue: docId },
      eventId: { stringValue: 'event-fmva-masterclass-2026-11-28' },
      eventTitle: { stringValue: 'PSAI FMVA Foundation Bootcamp' },
      fullName: { stringValue: 'Verification Test User' },
      email: { stringValue: 'test@psainvestment.com.ng' },
      phone: { stringValue: '07068371295' },
      organization: { stringValue: 'PSA Investment Test' },
      jobTitle: { stringValue: 'Analyst' },
      confirmationEmailSubject: { stringValue: 'Registration Confirmed: PSAI FMVA Foundation Bootcamp' },
      confirmationEmailBody: { stringValue: 'Dear Verification Test User, Thank you for registering...' },
      registeredAt: { stringValue: new Date().toISOString() },
      status: { stringValue: 'confirmed' }
    }
  };

  const res = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  console.log('PATCH event_registration status:', res.status);
  const text = await res.text();
  console.log('Response:', text.substring(0, 300));

  if (res.ok) {
    // Delete the test doc to keep database clean
    const delRes = await fetch(url, { method: 'DELETE' });
    console.log('DELETE test doc status:', delRes.status);
  }
}

testRegistration();
