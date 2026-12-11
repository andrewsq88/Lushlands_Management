import { REGISTER_PREP_CARD_HREF } from './registerPrep';

const buttonClass =
  'inline-flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2';

/**
 * One static cross-promo in normal document flow.
 * Not a popup, sticky bar, or overlay, so it does not shift the layout.
 */
export function RegisterPrepCard() {
  return (
    <aside
      className="mt-8 w-full max-w-3xl rounded-xl border border-gray-200 bg-gray-50 p-5"
      aria-labelledby="registerprep-card-title"
    >
      <h2 id="registerprep-card-title" className="text-base font-semibold leading-snug text-gray-900">
        Does your rental need to go on England's new landlord register?
      </h2>
      <p className="mt-2 text-sm leading-6 text-gray-600">
        Answer a few quick questions with RegisterPrep's free checker to see whether you need to register and what to have ready.
      </p>
      <p className="mt-4">
        <a href={REGISTER_PREP_CARD_HREF} className={buttonClass} target="_blank" rel="noopener">
          Try the free checker
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
      <p className="mt-3 text-xs leading-5 text-gray-600">
        RegisterPrep is an independent guide and is not part of government.
      </p>
    </aside>
  );
}
