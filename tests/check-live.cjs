const https = require('https');

function check(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let d = '';
      res.on('data', (c) => (d += c));
      res.on('end', () => {
        console.log('=== URL:', url, 'Status:', res.statusCode, '===');
        if (res.headers.location) {
          console.log('Redirect location:', res.headers.location);
        }
        const scripts = d.match(/src="[^"]*index[^"]*\.js"/g);
        console.log('Scripts:', scripts);
        const titleMatch = d.match(/<title>([^<]+)<\/title>/);
        console.log('Title:', titleMatch ? titleMatch[1] : 'none');
        console.log('HTML length:', d.length);
        console.log('Snippet:', d.substring(0, 300));
        resolve({ d, scripts });
      });
    }).on('error', (e) => {
      console.error('Error fetching', url, e.message);
      resolve(null);
    });
  });
}

async function run() {
  await check('https://psainvestment.com.ng/');
  await check('https://www.psainvestment.com.ng/');
  await check('https://psa-investment.vercel.app/');
}

run();
