const p = 'psa-investment';
const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

const collections = [
  'chronicles',
  'briefings',
  'dossiers',
  'reports',
  'research_reports',
  'event_registrations',
  'events',
  'videos',
  'announcements',
  'members',
  'site_settings'
];

async function inspect() {
  for (const c of collections) {
    const url = `https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/${c}?key=${k}`;
    const res = await fetch(url);
    const data = await res.json();
    const count = data.documents ? data.documents.length : 0;
    console.log(`Collection [${c}]: ${count} doc(s)`);
    if (count > 0) {
      data.documents.forEach(doc => {
        const id = doc.name.split('/').pop();
        const title = doc.fields?.title?.stringValue || doc.fields?.headline?.stringValue || doc.fields?.fullName?.stringValue || 'N/A';
        const createTime = doc.createTime;
        console.log(`  - ID: ${id} | Title/Name: ${title} | Created: ${createTime}`);
      });
    }
  }
}

inspect();
