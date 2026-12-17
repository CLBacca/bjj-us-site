// The free sample waiver on /bjj-gym-waivers/, and the source of its Word file
// (public/assets/bjj-waiver-template.docx). Word for word the starting template
// gyms get in the app (src/lib/waiver-template.ts in bjj-us-mobile), with blanks
// in [BRACKETS] where the app fills in the gym's details. If the app's template
// changes, change this and the Word file too.

export const WAIVER_TITLE = "WAIVER AND RELEASE OF LIABILITY"

export const WAIVER_PARAGRAPHS = [
  "IN CONSIDERATION OF the risk of injury that exists while participating in MARTIAL ARTS (hereinafter the \"Activity\"); and",
  "IN CONSIDERATION OF my desire to participate in said Activity and being given the right to participate in same;",
  "I HEREBY, for myself, my heirs, executors, administrators, assigns, or personal representatives (hereinafter collectively, \"Releasor,\" \"I\" or \"me\", which terms shall also include Releasor's parents or guardian if Releasor is under 18 years of age), knowingly and voluntarily enter into this WAIVER AND RELEASE OF LIABILITY and hereby waive any and all rights, claims or causes of action of any kind arising out of my participation in the Activity; and",
  "I HEREBY release and forever discharge [GYM LEGAL NAME], located at [GYM ADDRESS], their affiliates, managers, members, agents, attorneys, staff, volunteers, heirs, representatives, predecessors, successors and assigns (collectively \"Releasees\"), from any physical or psychological injury that I may suffer as a direct result of my participation in the aforementioned Activity.",
  "I AM VOLUNTARILY PARTICIPATING IN THE AFOREMENTIONED ACTIVITY AND I AM PARTICIPATING IN THE ACTIVITY ENTIRELY AT MY OWN RISK. I AM AWARE OF THE RISKS ASSOCIATED WITH PARTICIPATING IN THIS ACTIVITY, WHICH MAY INCLUDE, BUT ARE NOT LIMITED TO: PHYSICAL OR PSYCHOLOGICAL INJURY, PAIN, SUFFERING, ILLNESS, DISFIGUREMENT, TEMPORARY OR PERMANENT DISABILITY (INCLUDING PARALYSIS), ECONOMIC OR EMOTIONAL LOSS, AND DEATH. I UNDERSTAND THAT THESE INJURIES OR OUTCOMES MAY ARISE FROM MY OWN OR OTHERS' NEGLIGENCE, CONDITIONS RELATED TO TRAVEL TO AND FROM THE ACTIVITY, OR FROM CONDITIONS AT THE ACTIVITY LOCATION(S). NONETHELESS, I ASSUME ALL RELATED RISKS, BOTH KNOWN AND UNKNOWN TO ME, OF MY PARTICIPATION IN THIS ACTIVITY.",
  "I FURTHER AGREE to indemnify, defend and hold harmless the Releasees against any and all claims, suits or actions of any kind whatsoever for liability, damages, compensation or otherwise brought by me or anyone on my behalf, including attorney's fees and any related costs.",
  "I FURTHER ACKNOWLEDGE that Releasees are not responsible for errors, omissions, acts or failures to act of any party or entity conducting a specific event or activity on behalf of Releasees. In the event that I should require medical care or treatment, I authorize [GYM LEGAL NAME] to provide all emergency medical care deemed necessary, including but not limited to, first aid, CPR, the use of AEDs, emergency medical transport, and sharing of medical information with medical personnel. I further agree to assume all costs involved and agree to be financially responsible for any costs incurred as a result of such treatment. I am aware and understand that I should carry my own health insurance.",
  "I FURTHER ACKNOWLEDGE that this Activity may involve a test of a person's physical and mental limits and may carry with it the potential for death, serious injury, and property loss. I agree not to participate in the Activity unless I am medically able and properly trained, and I agree to abide by the decision of the [GYM LEGAL NAME] official or agent, regarding my approval to participate in the Activity.",
  "I HEREBY ACKNOWLEDGE THAT I HAVE CAREFULLY READ THIS \"WAIVER AND RELEASE\" AND FULLY UNDERSTAND THAT IT IS A RELEASE OF LIABILITY. I EXPRESSLY AGREE TO RELEASE AND DISCHARGE [GYM LEGAL NAME] AND ALL OF ITS AFFILIATES, MANAGERS, MEMBERS, AGENTS, ATTORNEYS, STAFF, VOLUNTEERS, HEIRS, REPRESENTATIVES, PREDECESSORS, SUCCESSORS AND ASSIGNS, FROM ANY AND ALL CLAIMS OR CAUSES OF ACTION AND I AGREE TO VOLUNTARILY GIVE UP OR WAIVE ANY RIGHT THAT I OTHERWISE HAVE TO BRING A LEGAL ACTION AGAINST [GYM LEGAL NAME] FOR PERSONAL INJURY OR PROPERTY DAMAGE.",
  "To the extent that statute or case law does not prohibit releases for ordinary negligence, this release is also for such negligence on the part of [GYM LEGAL NAME], its agents, and employees.",
  "I agree that this Release shall be governed for all purposes by [STATE] law, without regard to any conflict of law principles. This Release supersedes any and all previous oral or written promises or other agreements.",
  "In the event that any damage to equipment or facilities occurs as a result of my or my family's or my agent's willful actions, neglect or recklessness, I acknowledge and agree to be held liable for any and all costs associated with any such actions of neglect or recklessness.",
  "THIS WAIVER AND RELEASE OF LIABILITY SHALL REMAIN IN EFFECT FOR THE DURATION OF MY PARTICIPATION IN THE ACTIVITY, DURING THIS INITIAL AND ALL SUBSEQUENT EVENTS OF PARTICIPATION.",
  "THIS AGREEMENT was entered into at arm's-length, without duress or coercion, and is to be interpreted as an agreement between two parties of equal bargaining strength. Both Participant and [GYM LEGAL NAME] agree that this agreement is clear and unambiguous as to its terms, and that no other evidence shall be used or admitted to alter or explain the terms of this agreement, but that it will be interpreted based on the language in accordance with the purposes for which it is entered into.",
  "In the event that any provision contained within this Release of Liability shall be deemed to be severable or invalid, or if any term, condition, phrase or portion of this agreement shall be determined to be unlawful or otherwise unenforceable, the remainder of this agreement shall remain in full force and effect. If a court should find that any provision of this agreement to be invalid or unenforceable, but that by limiting said provision it would become valid and enforceable, then said provision shall be deemed to be written, construed and enforced as so limited.",
  "I, THE UNDERSIGNED PARTICIPANT, AFFIRM THAT I AM OF THE AGE OF 18 YEARS OR OLDER, AND THAT I AM FREELY SIGNING THIS AGREEMENT. I CERTIFY THAT I HAVE READ THIS AGREEMENT, THAT I FULLY UNDERSTAND ITS CONTENT AND THAT THIS RELEASE CANNOT BE MODIFIED ORALLY. I AM AWARE THAT THIS IS A RELEASE OF LIABILITY AND A CONTRACT AND THAT I AM SIGNING IT OF MY OWN FREE WILL.",
]

export const MINOR_TITLE = "PARENT / GUARDIAN WAIVER FOR MINORS"

export const MINOR_PARAGRAPHS = [
  "In the event that the participant is under the age of consent (18 years of age), then this release must be signed by a parent or guardian, as follows:",
  "I HEREBY CERTIFY that I am the parent or guardian and do hereby give my consent without reservation to the foregoing on behalf of this individual.",
]

// On paper only: the app and the online form collect these themselves. The
// health declaration is the one members agree to there (src/lib/waiver-text.ts).
export const HEALTH_DECLARATION =
  "I am fit to train, I will consult a doctor if I am unsure, and I will tell my professor about any injuries or medical conditions."

export const PARTICIPANT_LINES = ["Participant's name", "Date of birth", "Signature", "Date"]

export const GUARDIAN_LINES = ["Parent or guardian's name", "Relationship to participant", "Signature", "Date"]

// Plain text, for the Copy button.
export function waiverAsText(): string {
  const lines = (names: string[]) => names.map((name) => `${name}: ______________________________`)
  return [
    WAIVER_TITLE,
    ...WAIVER_PARAGRAPHS,
    `HEALTH DECLARATION: ${HEALTH_DECLARATION}`,
    ...lines(PARTICIPANT_LINES),
    MINOR_TITLE,
    ...MINOR_PARAGRAPHS,
    ...lines(GUARDIAN_LINES),
  ].join("\n\n")
}
