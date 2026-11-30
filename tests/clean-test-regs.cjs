const p = 'psa-investment';
const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

async function clean() {
  const res = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/event_registrations?key=${k}`);
  const data = await res.json();
  const docs = data.documents || [];
  for (const doc of docs) {
    if (doc.name.includes('reg-verify-') || doc.name.includes('test_reg_')) {
      const del = await fetch(`https://firestore.googleapis.com/v1/${doc.name}?key=${k}`, { method: 'DELETE' });
      console.log('Deleted test doc:', doc.name, del.status);
    }
  }
}
clean();
