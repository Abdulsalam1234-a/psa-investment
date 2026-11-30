const fs = require('fs');
const files = [
  'api/database.ts',
  'api/send-email.ts',
  'src/components/AdminEventsDesk.tsx',
  'src/components/ChronicleReader.tsx',
  'src/context/DataContext.tsx',
  'src/utils/cloudDatabase.ts',
  'src/views/AdminPanel.tsx',
  'src/views/ChronicleView.tsx',
  'src/views/Events.tsx',
  'src/views/Home.tsx',
  'src/views/MarketBriefings.tsx',
  'src/views/Research.tsx'
];

let totalEmDashes = 0;
for (const file of files) {
  if (fs.existsSync(file)) {
    const content = fs.readFileSync(file, 'utf8');
    const count = (content.match(/\u2014/g) || []).length;
    if (count > 0) {
      console.log(`EM DASH DETECTED: ${file} has ${count} em dash(es)!`);
      totalEmDashes += count;
    } else {
      console.log(`CLEAN: ${file}`);
    }
  }
}

if (totalEmDashes > 0) {
  console.error(`FAILED: ${totalEmDashes} em dash(es) found!`);
  process.exit(1);
} else {
  console.log('SUCCESS: All files strictly contain ZERO em dashes.');
}
