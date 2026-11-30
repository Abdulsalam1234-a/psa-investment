const fetch = globalThis.fetch;

async function testSiteSettings() {
  const apiKey = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';
  const project = 'psa-investment';

  const defaultSettings = {
    id: 'default',
    siteTitle: 'PSA Investment Enterprise',
    tagline: 'Independent Equity Research & Capital Advisory',
    officialEmail: 'salamiabdullahi257@gmail.com',
    ceoEmail: 'salamiabdullahi257@gmail.com',
    officialPhone: '+234 706 837 1295',
    whatsappChannelUrl: 'https://whatsapp.com/channel/0029Vb7oZ03D38CbwP1M8f0R',
    mediumBlogUrl: 'https://medium.com/@psainvestment',
    heroHeadline: 'Institutional Nigerian Equity Research & Capital Advisory',
    heroSubheadline: 'Verified financial modeling and pre-market intelligence.',
    showTicker: true,
    showDailyChronicleHighlight: true,
    showAdsenseOnHome: false,
    enableSocialProofMultiplier: false,
    updatedAt: new Date().toISOString()
  };

  function toFirestoreFields(obj) {
    const fields = {};
    for (const [key, val] of Object.entries(obj)) {
      if (val === null || val === undefined) fields[key] = { nullValue: null };
      else if (typeof val === 'boolean') fields[key] = { booleanValue: val };
      else if (typeof val === 'number') fields[key] = Number.isInteger(val) ? { integerValue: String(val) } : { doubleValue: val };
      else if (typeof val === 'string') fields[key] = { stringValue: val };
      else if (typeof val === 'object') fields[key] = { mapValue: { fields: toFirestoreFields(val) } };
    }
    return fields;
  }

  const patchUrl = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/site_settings/${defaultSettings.id}?key=${apiKey}`;
  const res = await fetch(patchUrl, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: toFirestoreFields(defaultSettings) })
  });
  console.log('PATCH site_settings status:', res.status);
  const text = await res.text();
  console.log('Response body:', text.substring(0, 400));
}

testSiteSettings();
