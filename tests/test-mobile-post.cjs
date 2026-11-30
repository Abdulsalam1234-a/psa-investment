const payload = {
  table: 'psa_event_registrations',
  records: [{
    id: `reg-${Date.now()}-abcd`,
    eventId: 'event-fmva-masterclass-2026-11-28',
    eventTitle: 'Financial Modeling & Valuation Analysis (FMVA) Executive Masterclass',
    fullName: 'Mobile Applicant Simulation',
    email: 'mobileapp@psainvestment.com.ng',
    phone: '07068371295',
    organization: 'First Bank of Nigeria',
    jobTitle: 'Credit Analyst',
    ticketCode: 'PSA-MAST-1234',
    registeredAt: new Date().toISOString(),
    status: 'confirmed',
    confirmationEmailSubject: 'Registration Confirmed: PSAI FMVA Foundation Bootcamp - Welcome, Mobile Applicant Simulation!',
    confirmationEmailBody: 'Dear Mobile Applicant Simulation,\n\nThank you for registering...',
    responses: {
      field_experience: 'Beginner (Basic financial accounting knowledge)',
      field_objective: 'Master 3-statement modeling',
      field_has_excel: 'yes'
    }
  }],
  provider: 'firebase'
};

async function testMobilePost() {
  const url = 'https://www.psainvestment.com.ng/api/database';
  console.log('Sending mobile payload to live /api/database...');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  console.log('Status:', res.status);
  const data = await res.json();
  console.log('Response:', data);

  // Now check if it actually exists in Firestore
  const p = 'psa-investment';
  const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const getRes = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/event_registrations/${payload.records[0].id}?key=${k}`);
  console.log('Direct Firestore GET status:', getRes.status);
  if (getRes.ok) {
    const doc = await getRes.json();
    console.log('Document found in Firestore:', doc.name);
    // clean up
    await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/event_registrations/${payload.records[0].id}?key=${k}`, { method: 'DELETE' });
    console.log('Cleaned up test document');
  } else {
    const err = await getRes.text();
    console.error('Document NOT found in Firestore:', err);
  }
}

testMobilePost();
