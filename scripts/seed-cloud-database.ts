import {
  INITIAL_SERVICES,
  INITIAL_REPORTS,
  INITIAL_VIDEOS,
  INITIAL_MEMBERS,
  INITIAL_EVENTS,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_ADS_CONFIG,
  INITIAL_SITE_SETTINGS
} from '../src/data/initialData';
import { INITIAL_CHRONICLES } from '../src/data/initialChronicles';
import { INITIAL_EQUITY_DOSSIERS } from '../src/data/dossiersData';
import { INITIAL_MARKET_BRIEFINGS } from '../src/data/briefingsData';
import { toFirestoreFields } from '../src/utils/cloudDatabase';

const projectId = 'psa-investment';
const apiKey = 'AIzaSyCcjm8IcSQhLqes9o-vJK2x-cgJ5OrmT14';

interface SeedDataset {
  collection: string;
  items: Array<Record<string, any>>;
}

const datasets: SeedDataset[] = [
  {
    collection: 'site_settings',
    items: [{ id: 'default', ...INITIAL_SITE_SETTINGS }]
  },
  {
    collection: 'events',
    items: INITIAL_EVENTS
  },
  {
    collection: 'briefings',
    items: INITIAL_MARKET_BRIEFINGS
  },
  {
    collection: 'dossiers',
    items: INITIAL_EQUITY_DOSSIERS
  },
  {
    collection: 'chronicles',
    items: INITIAL_CHRONICLES
  },
  {
    collection: 'reports',
    items: INITIAL_REPORTS
  },
  {
    collection: 'videos',
    items: INITIAL_VIDEOS
  },
  {
    collection: 'announcements',
    items: INITIAL_ANNOUNCEMENTS
  },
  {
    collection: 'members',
    items: INITIAL_MEMBERS
  }
];

async function seedCollection(dataset: SeedDataset) {
  console.log(`\n--- Seeding collection: ${dataset.collection} (${dataset.items.length} records) ---`);
  let successCount = 0;
  let failCount = 0;

  for (const item of dataset.items) {
    const docId = item.id || item.slug || item.uid || `doc_${Date.now()}`;
    const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/${encodeURIComponent(dataset.collection)}/${encodeURIComponent(docId)}?key=${encodeURIComponent(apiKey)}`;
    const fields = toFirestoreFields(item);

    try {
      const res = await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fields })
      });

      if (res.ok) {
        successCount++;
        console.log(`[OK] ${dataset.collection}/${docId}`);
      } else {
        failCount++;
        const text = await res.text();
        console.error(`[FAIL] ${dataset.collection}/${docId} (${res.status}): ${text.substring(0, 150)}`);
      }
    } catch (err: any) {
      failCount++;
      console.error(`[ERR] ${dataset.collection}/${docId}:`, err.message);
    }
  }

  console.log(`Result for ${dataset.collection}: ${successCount} succeeded, ${failCount} failed.`);
}

async function runSeed() {
  console.log('Starting cloud database seeding for project: ' + projectId);
  for (const dataset of datasets) {
    await seedCollection(dataset);
  }
  console.log('\nSeeding completed successfully!');
}

runSeed().catch(err => {
  console.error('Fatal error during seeding:', err);
  process.exit(1);
});
