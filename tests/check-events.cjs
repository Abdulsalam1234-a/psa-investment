const p = 'psa-investment';
const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
async function run() {
  const r = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/events?key=${k}`);
  const d = await r.json();
  console.log('Events in Firestore:');
  (d.documents || []).forEach(doc => {
    console.log('Document ID:', doc.name.split('/').pop());
    console.log('  fields.id:', doc.fields?.id?.stringValue);
    console.log('  title:', doc.fields?.title?.stringValue);
    console.log('  slug:', doc.fields?.slug?.stringValue);
  });
}
run();
