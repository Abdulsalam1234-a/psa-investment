// Direct test of api/database.ts logic
const ALLOWED_TABLES = new Set([
  'briefings',
  'dossiers',
  'chronicles',
  'members',
  'events',
  'event_registrations',
  'site_settings',
  'security_audit_logs',
  'reports',
  'research_reports',
  'storage_files',
  'contact_submissions',
  'newsletter_subscribers',
  'subscriber_leads',
  'announcements',
  'videos',
  'market_briefings',
  'equity_dossiers',
  'email_dispatches',
  'staff_members',
  'resource_comments',
  'google_ads_config',
  'download_logs',
  'mail',
  'psa_briefings',
  'psa_dossiers',
  'psa_chronicles',
  'psa_members',
  'psa_events',
  'psa_event_registrations',
  'psa_site_settings',
  'psa_security_audit_logs',
  'psa_reports',
  'psa_research_reports',
  'psa_storage_files',
  'psa_contact_submissions',
  'psa_newsletter_subscribers',
  'psa_subscriber_leads',
  'psa_announcements',
  'psa_videos',
  'psa_market_briefings',
  'psa_equity_dossiers',
  'psa_email_dispatches',
  'psa_staff_members',
  'psa_resource_comments',
  'psa_google_ads_config',
  'psa_download_logs'
]);

function normalizeCollection(rawTable) {
  const clean = rawTable.replace(/^psa_/, '');
  if (clean === 'reports') return 'research_reports';
  if (clean === 'equity_dossiers') return 'dossiers';
  if (clean === 'market_briefings') return 'briefings';
  return clean;
}

console.log('Testing table normalization:');
console.log('psa_market_briefings allowed:', ALLOWED_TABLES.has('psa_market_briefings'), 'normalized to:', normalizeCollection('psa_market_briefings'));
console.log('psa_equity_dossiers allowed:', ALLOWED_TABLES.has('psa_equity_dossiers'), 'normalized to:', normalizeCollection('psa_equity_dossiers'));
console.log('psa_chronicles allowed:', ALLOWED_TABLES.has('psa_chronicles'), 'normalized to:', normalizeCollection('psa_chronicles'));
console.log('psa_event_registrations allowed:', ALLOWED_TABLES.has('psa_event_registrations'), 'normalized to:', normalizeCollection('psa_event_registrations'));
