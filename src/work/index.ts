/** Drawn sample posts: samples[brand slug][post id]. A real file in /public/work replaces each one. */
import { chugliChai } from './chugli-chai.ts';
import { dekhoMujhe } from './dekho-mujhe.ts';
import { doDinLaundry } from './do-din-laundry.ts';
import { fairlyNationalBank } from './fairly-national-bank.ts';
import { jaldi } from './jaldi.ts';
import { lateCheckout } from './late-checkout.ts';
export const samples: Record<string, Record<string, string>> = { 'chugli-chai': chugliChai, 'fairly-national-bank': fairlyNationalBank, jaldi, 'late-checkout': lateCheckout, 'dekho-mujhe': dekhoMujhe, 'do-din-laundry': doDinLaundry };
