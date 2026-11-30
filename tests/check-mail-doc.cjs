const p = 'psa-investment';
const k = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

async function checkMail() {
  const res = await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/mail/mail_1796032080497_gm45i?key=${k}`);
  console.log('Status:', res.status);
  const d = await res.json();
  console.log('Document in mail collection:', d.name);
  console.log('To:', JSON.stringify(d.fields?.to));
  console.log('Subject:', JSON.stringify(d.fields?.message?.mapValue?.fields?.subject));
  
  // Clean up test mail
  await fetch(`https://firestore.googleapis.com/v1/projects/${p}/databases/(default)/documents/mail/mail_1796032080497_gm45i?key=${k}`, { method: 'DELETE' });
  console.log('Cleaned up test mail document.');
}

checkMail();
