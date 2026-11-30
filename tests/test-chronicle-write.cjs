async function testChronicleWrite() {
  const p = 'psa-investment';
  const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const url = 'https://www.psainvestment.com.ng/api/database';

  const testChronicle = {
    id: `chronicle-test-${Date.now()}`,
    slug: 'pre-market-test',
    title: 'THE PSA FINANCIAL CHRONICLE',
    subtitle: 'Verified Pre-Market Intelligence Briefing for Institutional Partners, Stockbrokers & Analysts',
    volume: 'VOL. 1',
    editionDate: 'Monday, November 30, 2026',
    briefingTime: '07:00 WAT',
    headline: 'Testing Live Chronicle Upload',
    subheadline: 'Testing if chronicle saves to database',
    leadArticle: 'Test lead article content here...',
    marketBarometers: [{ label: 'ASI', value: '98,000' }],
    topGainers: ['REGALINS (+10%)'],
    topLosers: ['CHAMS (-5%)'],
    status: 'published',
    source: 'admin_upload',
    createdAt: new Date().toISOString(),
    publishedAt: new Date().toISOString()
  };

  console.log('Testing POST chronicle to /api/database...');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      table: 'psa_chronicles',
      records: [testChronicle],
      provider: 'firebase'
    })
  });
  console.log('Status:', res.status);
  const data = await res.json();
  console.log('Response:', data);

  // Check if it exists in Firestore
  const getRes = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/chronicles/${testChronicle.id}?key=${k}`);
  console.log('Firestore GET status:', getRes.status);
  if (getRes.ok) {
    const doc = await getRes.json();
    console.log('Found document:', doc.name);
    // clean up
    await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/chronicles/${testChronicle.id}?key=${k}`, { method: 'DELETE' });
    console.log('Cleaned up test chronicle');
  } else {
    console.log('Error from Firestore:', await getRes.text());
  }
}

testChronicleWrite();
