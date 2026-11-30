async function testBriefingWrite() {
  const p = 'psa-investment';
  const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const url = 'https://www.psainvestment.com.ng/api/database';

  const testBriefing = {
    id: `briefing-test-${Date.now()}`,
    slug: 'ngx-pre-market-briefing-test',
    title: 'NGX Pre-Market Intelligence Briefing Test',
    date: '2026-11-30',
    volume: 'VOL. LVIII',
    asiSnapshot: {
      asi: '252,500.00 pts',
      dayChange: '+0.15%',
      marketCap: '₦164.00 Trillion',
      volume: '1.20 Billion units',
      value: '₦35.00 Billion',
      deals: '25,000 deals',
      breadth: 'Positive (1.2x)'
    },
    topGainers: [{ ticker: 'ZENITHBANK', name: 'Zenith Bank', close: '₦44.00', change: '+5.0%' }],
    topLosers: [{ ticker: 'UBA', name: 'United Bank for Africa', close: '₦32.00', change: '-2.0%' }],
    leadArticle: 'Test lead article content here...',
    publishedAt: new Date().toISOString()
  };

  console.log('Testing POST briefing to /api/database...');
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      table: 'psa_market_briefings',
      records: [testBriefing],
      provider: 'firebase'
    })
  });
  console.log('Status:', res.status);
  const data = await res.json();
  console.log('Response:', data);

  // Check if it exists in Firestore under briefings
  const getRes = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/briefings/${testBriefing.id}?key=${k}`);
  console.log('Firestore GET status:', getRes.status);
  if (getRes.ok) {
    const doc = await getRes.json();
    console.log('Found document in briefings:', doc.name);
    // clean up
    await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/briefings/${testBriefing.id}?key=${k}`, { method: 'DELETE' });
    console.log('Cleaned up test briefing');
  } else {
    console.log('Error from Firestore:', await getRes.text());
  }
}

testBriefingWrite();
