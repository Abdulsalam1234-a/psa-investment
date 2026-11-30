const projectId = 'psa-investment';
const apiKey = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

const collections = ['briefings', 'dossiers', 'chronicles', 'reports', 'videos', 'announcements', 'members', 'site_settings', 'events'];

async function checkCounts() {
  console.log('Querying Cloud Firestore collections for project:', projectId);
  for (const col of collections) {
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodeURIComponent(col)}?key=${encodeURIComponent(apiKey)}`;
    try {
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        const count = Array.isArray(json.documents) ? json.documents.length : 0;
        console.log(`- ${col}: ${count} document(s)`);
      } else {
        console.log(`- ${col}: Error ${res.status}`);
      }
    } catch (e) {
      console.log(`- ${col}: Exception ${e.message}`);
    }
  }
}

checkCounts();
