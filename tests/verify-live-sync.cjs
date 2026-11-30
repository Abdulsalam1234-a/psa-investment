const p = 'psa-investment';
const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
const baseUrl = 'https://www.psainvestment.com.ng';

async function verifyLiveSync() {
  console.log('--- 1. Testing Live Registration Submission ---');
  const testRegId = `reg-live-verify-${Date.now()}`;
  const testReg = {
    id: testRegId,
    eventId: 'event-fmva-masterclass-2026-11-28',
    eventTitle: 'Financial Modeling & Valuation Analysis (FMVA) Executive Masterclass',
    fullName: 'Live Cloud Verification User',
    email: 'cloudverify@psainvestment.com.ng',
    phone: '07068371295',
    organization: 'PSA Investment Client Test',
    jobTitle: 'Investment Associate',
    ticketCode: 'PSA-MAST-7711',
    registeredAt: new Date().toISOString(),
    status: 'confirmed',
    confirmationEmailSubject: 'Registration Confirmed: PSAI FMVA Foundation Bootcamp - Welcome, Live Cloud Verification User!',
    confirmationEmailBody: 'Dear Live Cloud Verification User,\n\nThank you for registering for the PSA Investment (PSAI) FMVA Foundation Bootcamp!...',
    responses: {
      field_experience: 'Advanced',
      field_objective: 'Real-time multi-device database verification'
    }
  };

  // POST via live proxy endpoint
  const postRes = await fetch(`${baseUrl}/api/database`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      table: 'psa_event_registrations',
      records: [testReg],
      provider: 'firebase'
    })
  });
  console.log('POST status:', postRes.status);
  const postJson = await postRes.json();
  console.log('POST response:', postJson);

  if (!postJson.success || postJson.insertedCount < 1) {
    console.error('FAIL: Registration was not inserted.');
    process.exit(1);
  }

  console.log('--- 2. Testing Live Retrieval via Serverless Proxy (Simulating Desktop Admin) ---');
  const getRes = await fetch(`${baseUrl}/api/database?table=psa_event_registrations&provider=firebase`);
  console.log('GET status:', getRes.status);
  const getJson = await getRes.json();
  console.log(`Retrieved ${getJson.count} registration(s) from live API.`);
  const foundInApi = Array.isArray(getJson.data) && getJson.data.some(r => r.id === testRegId);
  console.log('Found in Live GET API response:', foundInApi ? 'YES' : 'NO');

  console.log('--- 3. Testing Direct Cloud Firestore Verification ---');
  const firestoreRes = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/event_registrations/${testRegId}?key=${k}`);
  console.log('Firestore Direct GET status:', firestoreRes.status);
  const foundInFirestore = firestoreRes.ok;
  console.log('Found directly in Cloud Firestore:', foundInFirestore ? 'YES' : 'NO');

  console.log('--- 4. Cleaning Up Verification Document ---');
  const delRes = await fetch(`${baseUrl}/api/database?table=psa_event_registrations&id=${testRegId}`, {
    method: 'DELETE'
  });
  console.log('DELETE via proxy status:', delRes.status);
  const delJson = await delRes.json();
  console.log('DELETE response:', delJson);

  // Verify deletion in Firestore
  const checkDel = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/event_registrations/${testRegId}?key=${k}`);
  console.log('Post-delete Firestore check (should be 404):', checkDel.status);

  if (foundInApi && foundInFirestore && checkDel.status === 404) {
    console.log('ALL TESTS PASSED: Dynamic Cloud Database operates flawlessly in production!');
  } else {
    console.error('Test verification failed.');
    process.exit(1);
  }
}

verifyLiveSync();
