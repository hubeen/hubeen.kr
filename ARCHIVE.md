# hubeen.kr server snapshot (2026)

This branch archives the code found under `/var/www/html`.

The branch year is based on the newest source-tree modification timestamp:
`app-ads.txt`, modified on 2026-07-04.

The following paths were intentionally excluded from the public archive:

- `movie/`: hard-coded database credentials and a database backup
- `project/anonymous-web/`: hard-coded Firebase API key
- `doli/`: APK binaries rather than source code
- `samsung/`: PDF/XLSX documents rather than source code
- dependency directories, nested Git metadata, environment files, key files,
  database files, and runtime logs

