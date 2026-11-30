async function testPost() {
  const url = 'https://www.psainvestment.com.ng/api/database';
  const payload = {
    table: 'psa_event_registrations',
    records: [{
      id: 'test_api_post_1',
      eventId: 'event-fmva-masterclass-2026-11-28',
      fullName: 'API Post Test User',
      email: 'testpost@psainvestment.com.ng',
      phone: '07068371295'
    }]
  };
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  console.log('Status:', res.status);
  const data = await res.json();
  console.log('Response:', data);

  // Clean it up
  const p = 'psa-investment';
  const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const del = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/event_registrations/test_api_post_1?key=${k}`, { method: 'DELETE' });
  console.log('Cleaned up status:', del.status);
}
testPost();
