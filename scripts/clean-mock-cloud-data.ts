const p = 'psa-investment';
const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

// Collections to clear (mock data to be removed per user instruction)
const collectionsToClear = [
  'briefings',
  'market_briefings',
  'dossiers',
  'equity_dossiers',
  'chronicles',
  'reports',
  'research_reports',
  'members',
  'event_registrations'
];

async function cleanCollections() {
  console.log('Cleaning mock collections from Cloud Firestore...');
  for (const col of collectionsToClear) {
    try {
      const url = `https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/${col}?key=${k}`;
      const res = await fetch(url);
      if (!res.ok) continue;
      const data = await res.json();
      const docs = data.documents || [];
      console.log(`Found ${docs.length} documents in ${col}`);
      for (const doc of docs) {
        const delRes = await fetch(`https://firestore.googleapis.com/v1/${doc.name}?key=${k}`, { method: 'DELETE' });
        console.log(`- Deleted ${doc.name}: ${delRes.status}`);
      }
    } catch (e: any) {
      console.error(`Error cleaning ${col}:`, e.message);
    }
  }
  console.log('\nCleaning finished. Only events, videos, and site_settings remain in Cloud Firestore.');
}

cleanCollections();
