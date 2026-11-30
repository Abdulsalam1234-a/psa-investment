const p = 'psa-investment';
const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

async function check() {
  const url = `https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/event_registrations?key=${k}`;
  const res = await fetch(url);
  const data = await res.json();
  console.log('Registrations document count:', data.documents ? data.documents.length : 0);
  if (data.documents) {
    console.log('Docs:', JSON.stringify(data.documents, null, 2));
  }
}
check();
