import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import yaml from 'js-yaml';

describe('Decap CMS contract', () => {
  const configPath = path.join(process.cwd(), 'public', 'admin', 'config.yml');

  it('defines GitHub-backed editorial collections matching the portfolio content model', () => {
    const config = yaml.load(fs.readFileSync(configPath, 'utf8')) as any;
    const collectionNames = config.collections.map((collection: any) => collection.name);

    expect(config.backend.name).toBe('github');
    expect(config.backend.repo).toBe('hubeen/hubeen.kr');
    expect(config.backend.branch).toBe('main');
    expect(collectionNames).toEqual(expect.arrayContaining(['profile', 'projects', 'research', 'posts', 'career']));
  });

  it('configures media uploads and public paths for VPS-hosted static assets', () => {
    const config = yaml.load(fs.readFileSync(configPath, 'utf8')) as any;

    expect(config.media_folder).toBe('public/uploads');
    expect(config.public_folder).toBe('/uploads');
    expect(config.site_url).toBe('https://hubeen.kr');
    expect(config.locale).toBe('ko');
  });
});
