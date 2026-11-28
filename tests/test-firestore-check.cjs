const fetch = globalThis.fetch;

async function test() {
  const apiKey = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const project = 'psa-investment';

  console.log('Testing GET event_registrations...');
  const eRes = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/event_registrations?key=${apiKey}`);
  console.log('GET event_registrations status:', eRes.status);
  const eJson = await eRes.json();
  console.log('GET event_registrations docs count:', eJson.documents ? eJson.documents.length : 0);

  console.log('\nTesting GET chronicles...');
  const cRes = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/chronicles?key=${apiKey}`);
  console.log('GET chronicles status:', cRes.status);
  const cJson = await cRes.json();
  console.log('GET chronicles docs count:', cJson.documents ? cJson.documents.length : 0);

  console.log('\nTesting GET briefings...');
  const bRes = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/briefings?key=${apiKey}`);
  console.log('GET briefings status:', bRes.status);

  console.log('\nTesting GET dossiers...');
  const dRes = await fetch(`https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/dossiers?key=${apiKey}`);
  console.log('GET dossiers status:', dRes.status);
}

test();
