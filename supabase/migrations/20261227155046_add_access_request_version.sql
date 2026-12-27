-- Empty for requests made before the form asked for a version.
-- The list is fixed because the version is repeated in an email to an address nobody has confirmed yet.
alter table public.access_requests
  add column version text not null default '',
  add constraint access_requests_version_check check (
    version = ''
    or (system = 'windows' and version in ('Windows 11', 'Windows 10', 'Windows 8', 'Windows 7'))
    or (system = 'macos' and version in ('macOS Tahoe', 'macOS Sequoia', 'macOS Sonoma', 'macOS Ventura'))
    or (system = 'linux' and version in ('Ubuntu', 'Debian', 'Fedora', 'Arch', 'Kali'))
    or (system = 'shellter' and version in ('Shellter Home', 'Shellter Pro'))
  );
