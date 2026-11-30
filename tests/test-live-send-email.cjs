async function testEmailEndpoint() {
  const url = 'https://www.psainvestment.com.ng/api/send-email';
  const payload = {
    to: 'testapplicant@psainvestment.com.ng',
    recipientName: 'Test Applicant Verification',
    subject: 'Registration Confirmed: PSAI FMVA Foundation Bootcamp - Welcome, Test Applicant Verification!',
    body: 'Dear Test Applicant Verification,\n\nThank you for registering for the PSA Investment (PSAI) FMVA Foundation Bootcamp!...\n\nWarm regards,\nSalami Abdullahi A.\nFounder & Chief Analyst\nPSA Investment (PSAI)\nWebsite: https://psainvestment.com.ng',
    ticketCode: 'PSA-MAST-1234',
    eventId: 'event-fmva-masterclass-2026-11-28'
  };

  console.log('Testing live /api/send-email endpoint...');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  console.log('Status:', res.status);
  const data = await res.json();
  console.log('Response:', data);
}

testEmailEndpoint();
