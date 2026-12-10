import { registerPrepCheckerHref } from './registerPrep';

const textLink = 'text-blue-600 hover:text-blue-700';

/**
 * Small inline cross-promo. Not a popup, sticky bar, or overlay.
 * utm_content is the placement name.
 */
export function RegisterPrepCard({ placement }: { placement: string }) {
  return (
    <aside className="mt-8 max-w-3xl rounded-xl border border-gray-200 bg-gray-50 p-5" aria-label="RegisterPrep checker">
      {/* COPY: RegisterPrep checker card */}
      <p className="text-sm font-semibold text-gray-900">Not sure if you need to register?</p>
      <p className="mt-2 text-sm text-gray-600">
        RegisterPrep has a free 6-question checker for England's private landlord register. It applies the published rules. It is not a decision by a council or by GOV.UK.
      </p>
      <p className="mt-3 text-sm">
        <a
          href={registerPrepCheckerHref(placement)}
          className={textLink}
          target="_blank"
          rel="noopener"
        >
          Check if you need to register
        </a>
      </p>
      <p className="mt-2 text-sm">
        <a href="/guides/landlord-register-england" className={textLink}>
          Read the LushLands guide
        </a>
      </p>
    </aside>
  );
}
