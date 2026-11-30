const projectId = 'psa-investment';
const apiKey = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

async function testEndToEndRegistration() {
  console.log('Testing End-to-End Registration Sync...');
  const regId = 'reg-verify-' + Date.now();
  const testRegistration = {
    id: regId,
    eventId: 'event-fmva-masterclass-2026-11-28',
    eventTitle: 'Financial Modeling & Valuation Analysis (FMVA) Executive Masterclass',
    fullName: 'Salami Abdullahi Verification',
    email: 'test.verify@psainvestment.com.ng',
    phone: '07068371295',
    organization: 'PSA Investment Enterprise',
    jobTitle: 'Chief Analyst',
    ticketCode: 'PSA-MAST-9988',
    status: 'confirmed',
    registeredAt: new Date().toISOString(),
    confirmationEmailSubject: 'Registration Confirmed: PSAI FMVA Foundation Bootcamp - Welcome, Salami Abdullahi Verification!',
    confirmationEmailBody: 'Dear Salami Abdullahi Verification,\n\nThank you for registering for the PSA Investment (PSAI) FMVA Foundation Bootcamp!...\n\nWarm regards,\nSalami Abdullahi A.\nFounder & Chief Analyst\nPSA Investment (PSAI)\nWebsite: https://psainvestment.com.ng',
    responses: {
      field_experience: 'Intermediate (Built basic models or DCFs)',
      field_objective: 'Master 3-statement dynamic modeling and DCF stress testing on NGX equities.',
      field_has_excel: true
    }
  };

  // Convert to Firestore fields
  function toFirestoreFields(obj) {
    const fields = {};
    for (const [key, val] of Object.entries(obj)) {
      if (val === null || val === undefined) {
        fields[key] = { nullValue: null };
      } else if (typeof val === 'boolean') {
        fields[key] = { booleanValue: val };
      } else if (typeof val === 'number') {
        fields[key] = Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
      } else if (typeof val === 'string') {
        fields[key] = { stringValue: val };
      } else if (Array.isArray(val)) {
        fields[key] = {
          arrayValue: {
            values: val.map(v => typeof v === 'string' ? { stringValue: v } : { stringValue: String(v) })
          }
        };
      } else if (typeof val === 'object') {
        fields[key] = { mapValue: { fields: toFirestoreFields(val) } };
      }
    }
    return fields;
  }

  // 1. PATCH document
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/event_registrations/${encodeURIComponent(regId)}?key=${encodeURIComponent(apiKey)}`;
  const writeRes = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: toFirestoreFields(testRegistration) })
  });

  console.log('1. Registration PATCH response status:', writeRes.status);
  if (!writeRes.ok) {
    const errText = await writeRes.text();
    console.error('PATCH error:', errText);
    process.exit(1);
  }

  // 2. GET collection to simulate other devices (e.g. phone or another browser)
  const listUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/event_registrations?key=${encodeURIComponent(apiKey)}`;
  const listRes = await fetch(listUrl);
  console.log('2. Device Query GET response status:', listRes.status);
  const listJson = await listRes.json();
  const docs = listJson.documents || [];
  console.log(`3. Total registrations in cloud: ${docs.length}`);

  const found = docs.some(d => d.name.endsWith('/' + regId));
  console.log(`4. Target registration present in cloud query: ${found ? 'YES' : 'NO'}`);

  if (found) {
    console.log('PASS: Registration persists in cloud and is retrievable by any device!');
  } else {
    console.error('FAIL: Registration was not found in query.');
    process.exit(1);
  }
}

testEndToEndRegistration();
