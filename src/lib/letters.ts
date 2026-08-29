import type { RungId } from '@/rules/sla';
import { STATUTORY_LIMIT_DAYS } from '@/rules/sla';
import { searchOffices } from '@/app/_data/offices';

export interface LetterContext {
  memberName: string;
  maskedUan: string;
  claimId: string;
  form: string;
  purpose: string;
  amount: number;
  submittedAt: string;
  portalStatus: string;
  office: string;
  elapsedDays: number;
  overdueDays: number;
  penalAmount: number;
  today: string;
}

export interface Letter {
  to: string;
  where: string;
  subject: string;
  body: string;
}

const rupees = (v: number) => `Rs. ${new Intl.NumberFormat('en-IN').format(v)}`;

const signature = (c: LetterContext) => `Yours faithfully,
${c.memberName}
UAN: ${c.maskedUan}
Claim ID: ${c.claimId}`;

const facts = (c: LetterContext) =>
  `Claim ID: ${c.claimId}
Form: ${c.form} (${c.purpose})
Amount: ${rupees(c.amount)}
Date of submission: ${c.submittedAt}
Status shown on the member portal: "${c.portalStatus}"
Days elapsed as on ${c.today}: ${c.elapsedDays}`;

/**
 * The office's real postal address, so the letter can actually be posted.
 *
 * This used to read "find the address on epfo.gov.in under Contact Us" — which
 * sent the member back to the portal we are replacing, holding a letter with
 * nowhere to send it. EPFO publishes an address for every office and an email
 * for none, so postal is what we can state truthfully. It is also the correct
 * channel for RTI: the posting receipt is what starts the 30-day clock.
 */
function postalAddress(office: string): string {
  const hits = searchOffices(office);
  if (hits.length === 0) return 'By post — find your office at /offices';

  const [best, ...rest] = hits;
  const line = `By post — ${best.name}, ${best.address}`;

  // Several cities run more than one Regional Office (Pune has three, Delhi
  // more). Posting to the wrong one loses weeks. We name the likeliest and say
  // plainly that it is a guess, rather than letting the member assume it isn't.
  return rest.length > 0
    ? `${line} — note: ${hits.length} EPFO offices serve ${office}; confirm yours at /offices before posting`
    : line;
}

/**
 * Produces the finished artefact for a rung. Every one states the same verified
 * facts; what changes is the authority being invoked, which is exactly what
 * members get wrong when they escalate.
 */
export function letterFor(rung: RungId, c: LetterContext): Letter | null {
  switch (rung) {
    case 'ro_email':
      return {
        to: `Regional PF Commissioner, ${c.office}`,
        where: postalAddress(c.office),
        subject: `Request for status — Claim ${c.claimId} pending ${c.elapsedDays} days (UAN ${c.maskedUan})`,
        body: `Respected Sir/Madam,

I am writing about my claim which has shown no movement on the member portal.

${facts(c)}

I have not received any deficiency memo or communication explaining the delay. I would be grateful if you could have the file examined and let me know either the reason it is held up or the date by which it will be settled.

I am happy to supply any document that is required.

${signature(c)}`,
      };

    case 'epfigms':
      return {
        to: 'Employees’ Provident Fund Organisation, via EPFiGMS',
        where: 'epfigms.gov.in → Register Grievance',
        subject: `Claim ${c.claimId} unsettled ${c.overdueDays} days beyond the statutory limit`,
        body: `Respected Sir/Madam,

My claim remains unsettled beyond the period allowed under the Employees' Provident Funds Scheme, 2026.

${facts(c)}
Days beyond the ${STATUTORY_LIMIT_DAYS}-day statutory limit: ${c.overdueDays}

Under the Scheme, which came into force on 29 June 2026, a complete claim is to be settled within ${STATUTORY_LIMIT_DAYS} days. Where the delay is not justified, penal interest at 12% per annum is payable to the member on the benefit amount for the period of delay.

On the figures above that interest amounts to approximately ${rupees(c.penalAmount)} as on ${c.today}, and continues to accrue.

I therefore request:
1. Settlement of the claim without further delay.
2. A written reason for the delay, if the claim is not to be settled.
3. Payment of the penal interest due to me under the Scheme.

${signature(c)}`,
      };

    case 'cpgrams':
      return {
        to: 'Ministry of Labour & Employment, via CPGRAMS',
        where: 'pgportal.gov.in → Lodge Public Grievance → Ministry of Labour and Employment',
        subject: `EPFO claim ${c.claimId} unsettled ${c.elapsedDays} days; EPFiGMS closed without resolution`,
        body: `Respected Sir/Madam,

I am escalating to CPGRAMS because my grievance to EPFO has not produced a resolution.

${facts(c)}
Days beyond the ${STATUTORY_LIMIT_DAYS}-day statutory limit: ${c.overdueDays}

I first raised this on EPFiGMS. The grievance was closed without the claim being settled and without a specific reason for the delay being communicated to me.

The claim is now ${c.overdueDays} days past the limit set by the Employees' Provident Funds Scheme, 2026, and penal interest of approximately ${rupees(c.penalAmount)} has accrued in my favour.

I request the Ministry to direct the concerned office to settle the claim and to communicate the reason for the delay in writing.

${signature(c)}`,
      };

    case 'dpg':
      return {
        to: 'Directorate of Public Grievances, Cabinet Secretariat',
        where: 'dpg.gov.in → Lodge Grievance (EPFO is a listed organisation)',
        subject: `Unresolved EPFO claim ${c.claimId} — ${c.elapsedDays} days, EPFiGMS and CPGRAMS exhausted`,
        body: `Respected Sir/Madam,

I am approaching the Directorate having exhausted the grievance channels available to me.

${facts(c)}
Days beyond the ${STATUTORY_LIMIT_DAYS}-day statutory limit: ${c.overdueDays}

Steps already taken:
1. Written request to the Regional PF Commissioner — no substantive reply.
2. Grievance on EPFiGMS — closed without settlement and without a specific reason.
3. Grievance on CPGRAMS — no resolution.

The delay is now ${c.overdueDays} days beyond the statutory limit under the Employees' Provident Funds Scheme, 2026. Penal interest of approximately ${rupees(c.penalAmount)} is payable to me and remains unpaid.

I request the Directorate to take up the matter with the Ministry of Labour & Employment.

${signature(c)}`,
      };

    case 'rti':
      return {
        to: `Central Public Information Officer, EPFO ${c.office}`,
        where: 'rtionline.gov.in — fee Rs. 10',
        subject: `Information under the Right to Information Act, 2005 — Claim ${c.claimId}`,
        body: `To,
The Central Public Information Officer,
Employees' Provident Fund Organisation, ${c.office}

Sir/Madam,

Under Section 6(1) of the Right to Information Act, 2005, I request the following information regarding my claim.

${facts(c)}

Information sought:
1. The name and designation of the officer with whom this claim file is currently pending.
2. Copies of all file notings, remarks and internal correspondence recorded on this claim since ${c.submittedAt}.
3. The specific reason the claim has not been settled within the ${STATUTORY_LIMIT_DAYS} days prescribed under the Employees' Provident Funds Scheme, 2026.
4. If any deficiency was recorded against this claim, the date on which it was recorded and the date and manner in which it was communicated to me.
5. The date on which the claim is expected to be settled.
6. Whether penal interest under the Scheme has been computed on this claim, and if so, the amount.

I enclose the prescribed fee of Rs. 10. I am not a person below the poverty line.

${signature(c)}`,
      };

    default:
      return null;
  }
}

/**
 * The RTI for a rejection that carries no reason at all. These three questions
 * are the ones that historically produce a specific answer where grievances
 * return generic closures.
 */
export function rejectionRtiLetter(c: LetterContext & { rejectedAt: string }): Letter {
  return {
    to: `Central Public Information Officer, EPFO ${c.office}`,
    where: 'rtionline.gov.in — fee Rs. 10',
    subject: `Information under the Right to Information Act, 2005 — rejection of claim ${c.claimId}`,
    body: `To,
The Central Public Information Officer,
Employees' Provident Fund Organisation, ${c.office}

Sir/Madam,

My claim was rejected without any reason being communicated to me. Under Section 6(1) of the Right to Information Act, 2005, I request the following.

Claim ID: ${c.claimId}
Form: ${c.form} (${c.purpose})
Amount: ${rupees(c.amount)}
Date of submission: ${c.submittedAt}
Date of rejection: ${c.rejectedAt}

Information sought:
1. The exact reason recorded for the rejection of this claim, as entered in the system.
2. The name and designation of the officer who rejected it.
3. Copies of all file notings and internal remarks recorded on this claim.
4. The date and the manner in which the reason for rejection was communicated to me, and if it was not communicated, the reason for that omission.
5. The specific document or correction required from me to make this claim admissible.

I enclose the prescribed fee of Rs. 10. I am not a person below the poverty line.

${signature(c)}`,
  };
}
