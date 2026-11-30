async function testChronicleStandard() {
  const p = 'psa-investment';
  const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const url = 'https://www.psainvestment.com.ng/api/database';

  const testChronicle = {
    id: `chronicle-docx-${Date.now()}`,
    slug: 'financial-chronicle-nov-30-2026',
    title: 'THE PSA FINANCIAL CHRONICLE & TRANSCRIPTS',
    subtitle: 'Verified Pre-Market Intelligence Briefing & Official Institutional Transcripts',
    volume: 'VOL. LVIII',
    editionDate: 'Monday, November 30, 2026',
    briefingTime: '07:00 WAT',
    headline: 'NGX All-Share Index Sets Fresh Record High at 252,500 pts',
    subheadline: 'Financial diagnostics and morning briefing analysis across banking leaders.',
    leadArticle: 'Nigerian equities opened the final trading week of November with robust institutional liquidity...',
    docxUrl: '/transcripts/PSA-Financial-Chronicle-VOL-LVIII.docx',
    docxFileName: 'PSA-Financial-Chronicle-VOL-LVIII.docx',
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
    console.log('Document successfully verified in Firestore:', doc.name);
    // clean up
    await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/chronicles/${testChronicle.id}?key=${k}`, { method: 'DELETE' });
    console.log('Cleaned up test document.');
  } else {
    console.log('Error from Firestore:', await getRes.text());
  }
}

testChronicleStandard();
