async function testStorage() {
  const bucket = 'psa-investment.firebasestorage.app';
  const url = `https://firebasestorage.googleapis.com/v0/b/${bucket}/o?uploadType=media&name=test%2Fhello.txt`;
  
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: 'Hello PSA Investment Cloud Storage!'
    });
    console.log('Bucket psa-investment.firebasestorage.app status:', res.status);
    const data = await res.json();
    console.log('Response:', data);
  } catch (e) {
    console.log('Error:', e.message);
  }

  // Also try psa-investment.appspot.com
  const bucket2 = 'psa-investment.appspot.com';
  const url2 = `https://firebasestorage.googleapis.com/v0/b/${bucket2}/o?uploadType=media&name=test%2Fhello.txt`;
  try {
    const res2 = await fetch(url2, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' },
      body: 'Hello PSA Investment Cloud Storage!'
    });
    console.log('Bucket psa-investment.appspot.com status:', res2.status);
    const data2 = await res2.json();
    console.log('Response:', data2);
  } catch (e) {
    console.log('Error:', e.message);
  }
}

testStorage();
