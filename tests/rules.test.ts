// Calculator rule tests. Run with: npm test
// Each expected value was worked out by hand from the official points tables.
import { calculateCrs, agePoints } from '../lib/rules/canada-crs';
import { calculateFsw } from '../lib/rules/canada-fsw';
import { convertAll, toClb } from '../lib/rules/clb';
import { calculateAu } from '../lib/rules/australia-points';
import { calculateNz } from '../lib/rules/nz-smc';
import { calculateUk } from '../lib/rules/uk-skilled-worker';
import { calculateDe } from '../lib/rules/germany-opportunity-card';
let fail = 0;
const eq = (name: string, got: unknown, want: unknown) => { const ok = JSON.stringify(got) === JSON.stringify(want); if (!ok) fail++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : `  got ${JSON.stringify(got)} want ${JSON.stringify(want)}`)); };
// CLB conversions (IRCC chart boundaries)
eq('IELTS 8/7/7/7 -> CLB 9 all', convertAll('ielts', { listening: 8, reading: 7, writing: 7, speaking: 7 }), { listening: 9, reading: 9, writing: 9, speaking: 9 });
eq('IELTS 6/6/6/6 -> CLB 7', convertAll('ielts', { listening: 6, reading: 6, writing: 6, speaking: 6 }), { listening: 7, reading: 7, writing: 7, speaking: 7 });
eq('IELTS listening 5.5 -> CLB 6', toClb('ielts', 'listening', 5.5), 6);
eq('IELTS reading 3 -> below 4', toClb('ielts', 'reading', 3), 0);
eq('PTE Core 60/60/69/68 -> CLB 7', convertAll('pte', { listening: 60, reading: 60, writing: 69, speaking: 68 }), { listening: 7, reading: 7, writing: 7, speaking: 7 });
eq('PTE writing 89 -> CLB 9', toClb('pte', 'writing', 89), 9);
eq('TEF 434/434/428/456 -> NCLC 7', convertAll('tef', { listening: 434, reading: 434, writing: 428, speaking: 456 }), { listening: 7, reading: 7, writing: 7, speaking: 7 });
eq('TCF writing 10 -> NCLC 7', toClb('tcf', 'writing', 10), 7);
eq('CELPIP 11 -> CLB 10', toClb('celpip', 'reading', 11), 10);
// CRS
const base = { age: 29, withSpouse: false, education: 'bachelor' as const, canadianEducation: 'none' as const, firstLang: [9, 9, 9, 9] as [number, number, number, number], secondLang: null, firstLangIsFrench: false, canadianWorkYears: 0, highWageWork: 'none' as const, jobOffer: 'none' as const, foreignWorkYears: 3, certificateOfQualification: false, provincialNomination: false, sibling: false };
eq('CRS single 29, bachelor, CLB 9, 3 yrs foreign = 429', calculateCrs(base).total, 429);
eq('CRS + 1 yr Canadian work (exact)', calculateCrs({ ...base, canadianWorkYears: 1 }).total, 429 + 40 + 13);
eq('CRS + 1 yr Cdn work at 2x median (work 40+70)', calculateCrs({ ...base, canadianWorkYears: 1, highWageWork: '2' }).total, 429 + 110 + 13);
eq('CRS job offer 2x (100) beats work 40', calculateCrs({ ...base, canadianWorkYears: 1, jobOffer: '2' }).total, 429 + 100 + 13);
eq('CRS LMI capped at 150', calculateCrs({ ...base, canadianWorkYears: 5, highWageWork: '2' }).sections[0].lines.at(-1)!.points, 150);
eq('CRS PNP +600', calculateCrs({ ...base, provincialNomination: true }).total, 1029);
eq('CRS French NCLC7 + English CLB9 -> +50 and 2nd lang', calculateCrs({ ...base, secondLang: [7, 7, 7, 7] }).total, 429 + 12 + 50);
eq('CRS age 45 -> 0', agePoints(45, false), 0);
const married = { ...base, withSpouse: true, spouse: { education: 'bachelor' as const, lang: [7, 7, 7, 7] as [number, number, number, number], canadianWorkYears: 0 } };
// with spouse: age 100, edu 112, lang 29*4=116 -> core 328; spouse 8 + 12 = 20; trans 75 -> 423
eq('CRS married version = 423', calculateCrs(married).total, 423);
// FSW: CLB9 all (24), bachelor 21, 3 yrs work 11, age 29 12, no AE, no adapt = 68
const fsw = calculateFsw({ firstLang: [9, 9, 9, 9], secondLangAll5: false, education: 'bachelor', workYears: 3, age: 29, arrangedEmployment: false, adaptability: { spouseLang: false, ownStudy: false, spouseStudy: false, ownWork: false, spouseWork: false, relative: false } });
eq('FSW example = 68, passes', [fsw.total, fsw.passes], [68, true]);
eq('FSW CLB 6 ineligible', calculateFsw({ firstLang: [6, 9, 9, 9], secondLangAll5: false, education: 'bachelor', workYears: 3, age: 29, arrangedEmployment: false, adaptability: { spouseLang: false, ownStudy: false, spouseStudy: false, ownWork: false, spouseWork: false, relative: false } }).passes, false);
// Australia: 30 age, proficient 10, 5 yrs overseas 10, bachelor 15, single 10 = 75 (189); 190 = 80
const au = { subclass: '189' as const, age: 30, english: 'proficient' as const, overseasYears: 5, australianYears: 0, education: 'bachelor' as const, specialist: false, australianStudy: false, professionalYear: false, ccl: false, regionalStudy: false, partner: 'single-or-citizen' as const };
eq('AU 189 = 75', calculateAu(au).total, 75);
eq('AU 491 = 90', calculateAu({ ...au, subclass: '491' }).total, 90);
eq('AU employment cap 20', calculateAu({ ...au, overseasYears: 8, australianYears: 8 }).total, 75 - 10 + 20);
eq('AU age 45 ineligible', calculateAu({ ...au, age: 45 }).passes, false);
// NZ
eq('NZ intl bachelor 4 + 2 yrs NZ work 3 -> 6 (capped)', calculateNz({ qualification: 'intl-bachelor', registration: 'none', income: 'none', nzWorkYears: 2, age: 30, hasJobOffer: true }).total, 6);
eq('NZ no mixing: bachelor 4 + income 3 -> 4', calculateNz({ qualification: 'intl-bachelor', registration: 'none', income: '1.5', nzWorkYears: 0, age: 30, hasJobOffer: true }).total, 4);
// UK
eq('UK standard £45k, going rate £40k -> 70', calculateUk({ sponsor: true, skill: 'rqf6', english: true, salary: 45000, goingRate: 40000, route: 'standard' }).total, 70);
eq('UK new entrant 70% of £50k = £35k (above £33.4k)', calculateUk({ sponsor: true, skill: 'rqf6', english: true, salary: 34000, goingRate: 50000, route: 'new-entrant' }).requiredSalary, 35000);
// Germany
eq('DE: B1 German 2 + age 30 2 + 2in5 exp 2 = 6 passes', calculateDe({ qualification: true, basicLanguage: true, partialRecognition: false, shortageOccupation: false, experience: '2in5', german: 'b1', englishC1: false, age: 30, previousStay: false, partnerEligible: false }).passes, true);
console.log(fail ? `\n${fail} FAILED` : '\nALL PASSED');
if (fail) process.exit(1);
