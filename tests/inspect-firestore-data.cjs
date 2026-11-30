const fetch = globalThis.fetch;

async function checkCollections() {
  const apiKey = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const project = 'psa-investment';

  const collections = [
    'briefings',
    'dossiers',
    'chronicles',
    'research_reports',
    'reports',
    'events',
    'event_registrations',
    'members',
    'site_settings',
    'announcements',
    'videos',
    'contact_submissions',
    'newsletter_subscribers',
    'subscriber_leads'
  ];

  for (const col of collections) {
    try {
      const url = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/${col}?key=${apiKey}`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        const count = json.documents ? json.documents.length : 0;
        console.log(`Collection [${col}]: ${count} docs`);
        if (count > 0) {
          json.documents.forEach((d) => {
            const id = d.name.split('/').pop();
            console.log(`  - Doc ID: ${id}`);
          });
        }
      } else {
        console.log(`Collection [${col}]: HTTP ${res.status}`);
      }
    } catch (e) {
      console.error(`Collection [${col}] error:`, e.message);
    }
  }
}

checkCollections();
