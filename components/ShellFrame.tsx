import { SHELL_BREADCRUMB, SHELL_SCRIPT_URL } from '@/lib/shell';

const PdShell = 'pd-shell' as unknown as React.ElementType;

// Hides the plain header once the suite bar has loaded; if the bar fails to load, the plain header stays.
const READY = "addEventListener('pd:shell-ready',function(){var f=document.getElementById('pd-fallback');if(f)f.hidden=true})";

/**
 * Wraps the app in the Presidential Digs suite bar. No user attributes are passed on purpose:
 * the bar then shows the app tabs and breadcrumb only, and sign-out stays the app's own button
 * (which also ends the suite session).
 */
export default function ShellFrame({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header id="pd-fallback" className="border-b px-4 py-2 text-sm">
        Presidential Digs · <a href="https://learn.presidentialdigs.com/">Academy</a> ·{' '}
        <a href="https://cert.presidentialdigs.com/">Certification</a> · <a href="https://app.presidentialdigs.com/">CRM</a>
      </header>
      <script dangerouslySetInnerHTML={{ __html: READY }} />
      <script async src={SHELL_SCRIPT_URL} />
      <PdShell app="practice" breadcrumb={SHELL_BREADCRUMB}>
        {children}
      </PdShell>
    </>
  );
}
