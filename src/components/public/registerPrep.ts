/** RegisterPrep checker and prep pack. Placement becomes utm_content. */
const UTM = {
  utm_source: 'lushlands',
  utm_medium: 'referral',
  utm_campaign: 'landlord_register',
} as const;

function withCampaign(url: string, placement: string): string {
  const params = new URLSearchParams({
    utm_source: UTM.utm_source,
    utm_medium: UTM.utm_medium,
    utm_campaign: UTM.utm_campaign,
    utm_content: placement,
  });
  return `${url}?${params.toString()}`;
}

export function registerPrepCheckerHref(placement: string): string {
  return withCampaign('https://www.registerprep.co.uk/do-i-need-to-register/', placement);
}

export function registerPrepPackHref(placement: string): string {
  return withCampaign('https://www.registerprep.co.uk/prep-pack/', placement);
}

export const GOV_UK_LANDLORD_REGISTER_HREF =
  'https://www.gov.uk/guidance/register-your-rental-property-service-guidance-for-landlords';
