async function testDocxUrl() {
  const p = 'psa-investment';
  const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const url = `https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/chronicles/test-rule-check?key=${k}`;

  // Big base64 string (e.g. 10,000 characters)
  const bigBase64 = 'data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,' + 'A'.repeat(10000);

  const payload = {
    fields: {
      title: { stringValue: 'THE PSA FINANCIAL CHRONICLE' },
      volume: { stringValue: 'VOL. 1' },
      editionDate: { stringValue: 'Monday, November 30, 2026' },
      headline: { stringValue: 'Test Headline' },
      status: { stringValue: 'published' },
      docxUrl: { stringValue: bigBase64 }
    }
  };

  const res = await fetch(url, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  console.log('Status with 10k docxUrl:', res.status);
  const data = await res.json();
  console.log('Response:', data);
}

testDocxUrl();
