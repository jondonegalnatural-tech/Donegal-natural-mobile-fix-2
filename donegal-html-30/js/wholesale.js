// ─── WHOLESALE PAGE ─── Login, Register, Portal, Inquiry form ─────────────────

// Demo wholesale credentials (in a real setup these would be validated server-side)
const DEMO_ACCOUNTS = [
  { email: 'demo@wholesale.com', password: 'donegal2026', name: 'Demo Retailer' },
];

// ── Customer approval list ────────────────────────────────────────────────────
// Add approved customer emails here. When you move to a backend, replace
// isApproved() with a single API call — everything else stays the same.
const APPROVED_EMAILS = [
  'demo@wholesale.com',
  // Add approved customer emails below:
];

/**
 * Returns true if the given email is approved to access the full portal.
 * Swap this function body for an API call when you move to a backend.
 */
function isApproved(email) {
  return APPROVED_EMAILS.includes(email.toLowerCase().trim());
}

// ── Full 2026 Wholesale Price Sheet — organized by category ───────────────────
const WHOLESALE_PRICES = [
  // BULLY STICKS
  { category: 'Bully Sticks', name: '6" Thin Green Line Bully Stick',         cs: '1000/cs',    price: '$0.54/ea' },
  { category: 'Bully Sticks', name: '12" Thin Green Line Bully Stick',        cs: '500/cs',     price: '$1.10/ea' },
  { category: 'Bully Sticks', name: '6" Regular Green Line Bully Stick',      cs: '800/cs',     price: '$1.55/ea' },
  { category: 'Bully Sticks', name: '12" Regular Green Line Bully Stick',     cs: '400/cs',     price: '$2.87/ea' },
  { category: 'Bully Sticks', name: '6" Thick Green Line Bully Stick',        cs: '600/cs',     price: '$1.79/ea' },
  { category: 'Bully Sticks', name: '12" Thick Green Line Bully Stick',       cs: '300/cs',     price: '$3.58/ea' },
  { category: 'Bully Sticks', name: '6" Super Thick Green Line Bully Stick',  cs: '500/cs',     price: '$2.51/ea' },
  { category: 'Bully Sticks', name: '12" Super Thick Green Line Bully Stick', cs: '250/cs',     price: '$4.99/ea' },
  { category: 'Bully Sticks', name: '24-28" Bully Cane',                      cs: '50/cs',      price: '$9.95/ea' },
  { category: 'Bully Sticks', name: '32-36" Bully Cane',                      cs: '50/cs',      price: '$11.40/ea' },
  { category: 'Bully Sticks', name: '6" Braided Bully Sticks',                cs: '100/cs',     price: '$3.10/ea' },
  { category: 'Bully Sticks', name: '12" Braided Bully Sticks',               cs: '50/cs',      price: '$6.11/ea' },
  { category: 'Bully Sticks', name: '6" Super Braided Bully Sticks',          cs: '75/cs',      price: '$4.31/ea' },
  { category: 'Bully Sticks', name: '12" Super Braided Bully Sticks',         cs: '35/cs',      price: '$7.91/ea' },
  { category: 'Bully Sticks', name: '6" Euro Bully Stick',                    cs: '600/cs',     price: '$2.15/ea' },
  { category: 'Bully Sticks', name: '12" Euro Bully Stick',                   cs: '300/cs',     price: '$4.42/ea' },
  { category: 'Bully Sticks', name: '12" Euro Bully Stick (Display)',         cs: '70/display', price: '$4.54/ea' },

  // ROLLIOS (ROLLED COW CHEEKS)
  { category: 'Rollios (Rolled Cow Cheeks)', name: '5" Rollio Rolled Cow Cheek',                cs: '100/cs', price: '$2.10/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '10" Rollio Rolled Cow Cheek',               cs: '50/cs',  price: '$3.95/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '5" Vanilla Rollio',                         cs: '100/cs', price: '$2.23/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '10" Vanilla Rollio',                        cs: '50/cs',  price: '$4.14/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '5" Honey Smoked Rollio',                    cs: '100/cs', price: '$2.32/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '10" Honey Smoked Rollio',                   cs: '50/cs',  price: '$4.43/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '5-6" Natural Rollio',                       cs: '100/cs', price: '$1.91/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '10-12" Natural Rollio',                     cs: '50/cs',  price: '$3.59/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '5-6" Phat Rollio',                          cs: '100/cs', price: '$2.51/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '10-12" Phat Rollio',                        cs: '50/cs',  price: '$5.03/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '5-6" Phat Honey Smoked Rollio',             cs: '100/cs', price: '$2.63/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '10-12" Phat Honey Smoked Rollio',           cs: '50/cs',  price: '$5.15/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '5-6" Phat Vanilla Rollio',                  cs: '100/cs', price: '$2.51/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '10-12" Phat Vanilla Rollio',                cs: '50/cs',  price: '$5.15/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '5-6" Peanut Butter Rollio',                 cs: '100/cs', price: '$2.62/ea' },
  { category: 'Rollios (Rolled Cow Cheeks)', name: '10-12" Peanut Butter Rollio',               cs: '50/cs',  price: '$4.19/ea' },

  // JERKY
  { category: 'Jerky', name: 'Beef Jerky Treats',                  cs: '1200/cs',      price: '$0.52/ea' },
  { category: 'Jerky', name: 'Beef Jerky Treats (Display)',         cs: '250/display',  price: '$0.53/ea' },
  { category: 'Jerky', name: 'Chicken Jerky Treats',               cs: '1200/cs',      price: '$0.58/ea' },
  { category: 'Jerky', name: 'Chicken Jerky Treats (Display)',      cs: '250/display',  price: '$0.59/ea' },
  { category: 'Jerky', name: 'Turkey Jerky Treats',                cs: '1200/cs',      price: '$0.57/ea' },
  { category: 'Jerky', name: 'Turkey Jerky Treats (Display)',       cs: '250/display',  price: '$0.59/ea' },
  { category: 'Jerky', name: 'Elk Jerky Treats',                   cs: '1000/cs',      price: '$0.59/ea' },
  { category: 'Jerky', name: 'Elk Jerky Treats (Display)',          cs: '250/display',  price: '$0.60/ea' },
  { category: 'Jerky', name: 'Elk Jerky Training Treats (6oz bag)', cs: '50/cs',        price: '$3.90/bag' },
  { category: 'Jerky', name: 'Elk Jerky Training Treats (10oz bag)',cs: '35/cs',        price: '$7.19/bag' },
  { category: 'Jerky', name: 'Venison & Sweet Potato Jerky',        cs: '1000/cs',      price: '$0.59/ea' },

  // EARS
  { category: 'Ears', name: 'Pig Ears (Polish)',         cs: '100/cs',  price: 'Market' },
  { category: 'Ears', name: 'Buffalo Ears (Regular)',    cs: '100/cs',  price: '$1.07/ea' },
  { category: 'Ears', name: 'Buffalo Ears (Honey Smoked)',cs: '100/cs', price: '$1.19/ea' },
  { category: 'Ears', name: 'Natural Cow Ears',          cs: '150/cs',  price: '$1.04/ea' },
  { category: 'Ears', name: 'Vanilla Cow Ears',          cs: '150/cs',  price: '$1.13/ea' },
  { category: 'Ears', name: 'Honey Smoked Cow Ears',     cs: '150/cs',  price: '$1.19/ea' },
  { category: 'Ears', name: 'White Lamb Ears',           cs: '400/cs',  price: '$0.44/ea' },
  { category: 'Ears', name: 'Vanilla Lamb Ears',         cs: '400/cs',  price: '$0.52/ea' },
  { category: 'Ears', name: 'Fuzzy Rabbit Ears (Bulk)',  cs: '500/cs',  price: '$0.37/ea' },
  { category: 'Ears', name: 'Fuzzy Rabbit Ears (10 Pack)',cs: '60 bags/cs', price: '$4.25/bag' },
  { category: 'Ears', name: 'Hairy Beef Ears (Bulk)',    cs: '80/cs',   price: '$1.31/ea' },
  { category: 'Ears', name: 'Hairy Beef Ears (5 Pack)',  cs: '50 bags/cs', price: '$7.19/bag' },

  // COW CHEEKS
  { category: 'Cow Cheeks', name: '12" Cow Cheek Slabs',         cs: '28 lbs/cs', price: '$6.18/lb' },
  { category: 'Cow Cheeks', name: '12" Vanilla Cow Cheek Slabs', cs: '28 lbs/cs', price: '$6.42/lb' },
  { category: 'Cow Cheeks', name: '5-6" Cow Cheek Slabs',        cs: '28 lbs/cs', price: '$6.18/lb' },
  { category: 'Cow Cheeks', name: '5-6" Vanilla Cow Cheek Slabs',cs: '28 lbs/cs', price: '$6.42/lb' },
  { category: 'Cow Cheeks', name: '12" Natural Cow Cheek Slabs', cs: '28 lbs/cs', price: '$5.99/lb' },
  { category: 'Cow Cheeks', name: 'White Chunky Cow Cheeks',     cs: '22 lbs/cs', price: '$5.93/lb' },
  { category: 'Cow Cheeks', name: 'Vanilla Chunky Cow Cheeks',   cs: '22 lbs/cs', price: '$5.99/lb' },
  { category: 'Cow Cheeks', name: 'Chunky Cow Cheeks (16oz bag)',cs: '12/cs',     price: '$6.33/bag' },
  { category: 'Cow Cheeks', name: 'Chunky Cow Cheeks (8oz bag)', cs: '24/cs',     price: '$3.46/bag' },

  // FEET
  { category: 'Feet', name: 'Euro Duck Feet (Bulk)',          cs: '500/cs',      price: '$0.78/ea' },
  { category: 'Feet', name: 'Euro Duck Feet (Display)',       cs: '150/display', price: '$0.90/ea' },
  { category: 'Feet', name: 'Euro Duck Feet (10 Pack)',       cs: '50 bags/cs',  price: '$9.11/bag' },
  { category: 'Feet', name: 'Euro Chicken Feet (Bulk)',       cs: '750/cs',      price: '$0.30/ea' },
  { category: 'Feet', name: 'Euro Chicken Feet (10 Pack)',    cs: '50 bags/cs',  price: '$3.59/bag' },
  { category: 'Feet', name: 'Fuzzy Bunny Feet (Bulk)',        cs: '500/cs',      price: '$0.45/ea' },
  { category: 'Feet', name: 'Fuzzy Bunny Feet (10 Pack)',     cs: '60 bags/cs',  price: '$5.10/bag' },

  // DUCK AND GOOSE
  { category: 'Duck and Goose', name: 'Crunchy Duck Necks (Bulk)',       cs: '300/cs',     price: '$0.83/ea' },
  { category: 'Duck and Goose', name: 'Crunchy Duck Necks (10 Pack)',    cs: '50 bags/cs', price: '$8.99/bag' },
  { category: 'Duck and Goose', name: 'Crunchy Duck Heads (Bulk)',       cs: '300/cs',     price: '$0.83/ea' },
  { category: 'Duck and Goose', name: 'Crunchy Duck Heads (5 Pack)',     cs: '75 bags/cs', price: '$16.07/bag' },
  { category: 'Duck and Goose', name: 'Crunchy Duck Heads (10 Pack)',    cs: '50 bags/cs', price: '$7.91/bag' },
  { category: 'Duck and Goose', name: 'Crunchy Goose Necks (Bulk)',      cs: '150/cs',     price: '$1.79/ea' },
  { category: 'Duck and Goose', name: 'Crunchy Goose Necks (10 Pack)',   cs: '50 bags/cs', price: '$17.99/bag' },

  // RABBIT
  { category: 'Rabbit', name: 'Fuzzy Rabbit Ears (Bulk)',   cs: '500/cs',      price: '$0.37/ea' },
  { category: 'Rabbit', name: 'Fuzzy Rabbit Ears (10 Pack)',cs: '60 bags/cs',  price: '$4.25/bag' },
  { category: 'Rabbit', name: 'Fuzzy Bunny Feet (Bulk)',    cs: '500/cs',      price: '$0.45/ea' },
  { category: 'Rabbit', name: 'Fuzzy Bunny Feet (10 Pack)', cs: '60 bags/cs',  price: '$5.10/bag' },

  // BEEF / OXTAILS
  { category: 'Beef / Oxtails', name: '6" Beef Corium Sticks',           cs: '400/cs',  price: '$1.11/ea' },
  { category: 'Beef / Oxtails', name: '12" Beef Corium Sticks',          cs: '180/cs',  price: '$2.16/ea' },
  { category: 'Beef / Oxtails', name: '6" Beef Wrapped Corium Sticks',   cs: '200/cs',  price: '$1.46/ea' },
  { category: 'Beef / Oxtails', name: '12" Beef Wrapped Corium Sticks',  cs: '100/cs',  price: '$2.88/ea' },
  { category: 'Beef / Oxtails', name: 'Super Meaty Beef Tendons',        cs: '140/cs',  price: '$2.03/ea' },
  { category: 'Beef / Oxtails', name: 'Beef Lung (8oz bag)',             cs: '50/cs',   price: '$4.48/bag' },
  { category: 'Beef / Oxtails', name: 'Beef Lung (16oz bag)',            cs: '25/cs',   price: '$8.70/bag' },
  { category: 'Beef / Oxtails', name: '6" White Ox Tails',               cs: '500/cs',  price: '$0.95/ea' },
  { category: 'Beef / Oxtails', name: '6" Vanilla Ox Tails',             cs: '500/cs',  price: '$1.19/ea' },
  { category: 'Beef / Oxtails', name: '6" Honey Smoked Ox Tails',        cs: '500/cs',  price: '$1.19/ea' },
  { category: 'Beef / Oxtails', name: '12" White Ox Tails',              cs: '250/cs',  price: '$2.03/ea' },
  { category: 'Beef / Oxtails', name: '12" Vanilla Ox Tails',            cs: '250/cs',  price: '$2.27/ea' },
  { category: 'Beef / Oxtails', name: '6" MAGNA Natural Ox Tails',       cs: '150/cs',  price: '$2.02/ea' },
  { category: 'Beef / Oxtails', name: '12" MAGNA Natural Ox Tails',      cs: '75/cs',   price: '$3.23/ea' },
  { category: 'Beef / Oxtails', name: '6" Beef Paddywacks',              cs: '500/cs',  price: '$0.65/ea' },
  { category: 'Beef / Oxtails', name: '12" Beef Paddywacks',             cs: '200/cs',  price: '$1.32/ea' },

  // BUFFALO
  { category: 'Buffalo', name: 'Small Buffalo Horns',                         cs: '100/cs', price: '$1.98/ea' },
  { category: 'Buffalo', name: 'Medium Buffalo Horns',                        cs: '50/cs',  price: '$3.42/ea' },
  { category: 'Buffalo', name: 'Large Buffalo Horns',                         cs: '35/cs',  price: '$5.14/ea' },
  { category: 'Buffalo', name: 'Regular Large Meaty Buffalo Bone',            cs: '50/cs',  price: '$2.63/ea' },
  { category: 'Buffalo', name: 'Small Meaty Buffalo Knuckle',                 cs: '100/cs', price: '$0.42/ea' },
  { category: 'Buffalo', name: 'Elk Jerky Stuffed Buffalo Bone',              cs: '50/cs',  price: '$4.07/ea' },
  { category: 'Buffalo', name: 'Peanut Butter Stuffed Buffalo Bone',          cs: '50/cs',  price: '$4.07/ea' },
  { category: 'Buffalo', name: 'Turkey Jerky Stuffed Buffalo Bone',           cs: '50/cs',  price: '$4.07/ea' },
  { category: 'Buffalo', name: 'Venison Jerky Stuffed Buffalo Bone',          cs: '50/cs',  price: '$4.07/ea' },
  { category: 'Buffalo', name: 'Buffalo Femur Bones (unsmoked)',               cs: '50/cs',  price: '$2.63/ea' },

  // BRAIDED
  { category: 'Braided', name: '6" Braided Bully Sticks',    cs: '100/cs',      price: '$3.10/ea' },
  { category: 'Braided', name: '12" Braided Bully Sticks',   cs: '50/cs',       price: '$6.11/ea' },
  { category: 'Braided', name: '6" Super Braided Bully Sticks', cs: '75/cs',    price: '$4.31/ea' },
  { category: 'Braided', name: '12" Super Braided Bully Sticks',cs: '35/cs',    price: '$7.91/ea' },
  { category: 'Braided', name: '6" Braided Esophagus (Bulk)', cs: '500/cs',     price: '$0.90/ea' },
  { category: 'Braided', name: '12" Braided Esophagus (Bulk)',cs: '250/cs',     price: '$1.79/ea' },
  { category: 'Braided', name: '6" Braided Esophagus (Display)', cs: '50/display', price: '$0.95/ea' },
  { category: 'Braided', name: '12" Braided Esophagus (Display)',cs: '25/display', price: '$1.91/ea' },
  { category: 'Braided', name: '5-7" Supreme Braided Donuts',  cs: '45/cs',     price: '$5.27/ea' },
  { category: 'Braided', name: '8-9" Supreme Braided Donuts',  cs: '30/cs',     price: '$6.46/ea' },
  { category: 'Braided', name: '10-11" Supreme Braided Donuts',cs: '20/cs',     price: '$7.89/ea' },
  { category: 'Braided', name: '5-7" Vanilla Supreme Braided Donuts', cs: '45/cs', price: '$5.51/ea' },
  { category: 'Braided', name: '8-9" Vanilla Supreme Braided Donuts', cs: '30/cs', price: '$6.59/ea' },
  { category: 'Braided', name: '10-11" Vanilla Supreme Braided Donuts',cs: '20/cs',price: '$7.99/ea' },

  // TRACHEA
  { category: 'Trachea', name: '5-6" Beef Trachea',              cs: '120/cs', price: '$0.78/ea' },
  { category: 'Trachea', name: '10-13" Beef Trachea',            cs: '60/cs',  price: '$1.79/ea' },
  { category: 'Trachea', name: 'Beef Trachea Pieces (8oz bag)',  cs: '24/cs',  price: '$3.11/bag' },
  { category: 'Trachea', name: 'Beef Trachea Pieces (16oz bag)', cs: '12/cs',  price: '$5.99/bag' },

  // HORNS AND HOOVES
  { category: 'Horns and Hooves', name: 'Small Rams Horn',   cs: '195/cs', price: '$1.70/ea' },
  { category: 'Horns and Hooves', name: 'Medium Rams Horn',  cs: '80/cs',  price: '$3.29/ea' },
  { category: 'Horns and Hooves', name: 'Large Rams Horn',   cs: '50/cs',  price: '$5.51/ea' },
  { category: 'Horns and Hooves', name: 'Small Buffalo Horns', cs: '100/cs', price: '$1.98/ea' },
  { category: 'Horns and Hooves', name: 'Medium Buffalo Horns',cs: '50/cs',  price: '$3.42/ea' },
  { category: 'Horns and Hooves', name: 'Large Buffalo Horns', cs: '35/cs',  price: '$5.14/ea' },
  { category: 'Horns and Hooves', name: 'Regular Cow Hooves',  cs: '400/cs', price: '$0.47/ea' },
  { category: 'Horns and Hooves', name: 'Smoked Cow Hooves',   cs: '400/cs', price: '$0.54/ea' },
  { category: 'Horns and Hooves', name: '"SUPER" Cow Hooves',  cs: '200/cs', price: '$0.95/ea' },

  // RETRIEVERS
  { category: 'Retrievers', name: '6/9" White Supreme Retriever',           cs: '280/cs', price: '$0.94/ea' },
  { category: 'Retrievers', name: '10/11" x 30mm White Supreme Retriever',  cs: '130/cs', price: '$1.62/ea' },
  { category: 'Retrievers', name: '10-11" Vanilla Supreme Retrievers',      cs: '150/cs', price: '$2.00/ea' },
  { category: 'Retrievers', name: '6-9" Vanilla Magna Retrievers',          cs: '300/cs', price: '$1.22/ea' },

  // PRESSED BONES
  { category: 'Pressed Bones', name: '4.5" Supreme Pressed Bone',  cs: '500/cs', price: '$0.41/ea' },
  { category: 'Pressed Bones', name: '6.5" Supreme Pressed Bone',  cs: '200/cs', price: '$1.32/ea' },
  { category: 'Pressed Bones', name: '8.5" Supreme Pressed Bone',  cs: '100/cs', price: '$2.27/ea' },
  { category: 'Pressed Bones', name: '10.5" Supreme Pressed Bone', cs: '50/cs',  price: '$3.95/ea' },
  { category: 'Pressed Bones', name: '12.5" Supreme Pressed Bone', cs: '50/cs',  price: '$5.65/ea' },
  { category: 'Pressed Bones', name: '6" Supreme Pressed Ring',    cs: '100/cs', price: '$2.77/ea' },
  { category: 'Pressed Bones', name: '10" x 20mm Supreme Pressed Stick', cs: '200/cs', price: '$1.37/ea' },
  { category: 'Pressed Bones', name: 'Elk Jerky Stuffed Buffalo Bone',   cs: '50/cs',  price: '$4.07/ea' },
  { category: 'Pressed Bones', name: 'Peanut Butter Stuffed Buffalo Bone', cs: '50/cs', price: '$4.07/ea' },
  { category: 'Pressed Bones', name: '14-16" Jumbo Meaty Femur Knuckle Bone', cs: '18/cs', price: '$6.59/ea' },

  // HIDE
  { category: 'Hide', name: '5" x 4/6mm White Twisty Sticks',    cs: '3800/cs', price: '$0.05/ea' },
  { category: 'Hide', name: '5" x 9/10mm White Twisty Sticks',   cs: '2000/cs', price: '$0.12/ea' },
  { category: 'Hide', name: '10" x 9/10mm White Twisty',         cs: '500/cs',  price: '$0.29/ea' },
  { category: 'Hide', name: '10" White Twisty-Q',                cs: '500/cs',  price: '$0.49/ea' },
  { category: 'Hide', name: '10" Vanilla Twisty-Q',              cs: '500/cs',  price: '$0.52/ea' },
  { category: 'Hide', name: '5-7" Supreme Braided Donuts',       cs: '45/cs',   price: '$5.27/ea' },
  { category: 'Hide', name: '8-9" Supreme Braided Donuts',       cs: '30/cs',   price: '$6.46/ea' },
  { category: 'Hide', name: '10-11" Supreme Braided Donuts',     cs: '20/cs',   price: '$7.89/ea' },
  { category: 'Hide', name: '4.5" Supreme Pressed Bone',         cs: '500/cs',  price: '$0.41/ea' },
  { category: 'Hide', name: '6.5" Supreme Pressed Bone',         cs: '200/cs',  price: '$1.32/ea' },
  { category: 'Hide', name: '6" Supreme Pressed Ring',           cs: '100/cs',  price: '$2.77/ea' },
  { category: 'Hide', name: '10" x 20mm Supreme Pressed Stick',  cs: '200/cs',  price: '$1.37/ea' },
  { category: 'Hide', name: '6/9" White Supreme Retriever',      cs: '280/cs',  price: '$0.94/ea' },
  { category: 'Hide', name: 'White Supreme Chips (23lb bag)',    cs: '23 lbs/bag', price: '$5.93/lb' },
  { category: 'Hide', name: 'Vanilla Supreme Chips (22lb cs)',   cs: '22 lbs/cs',  price: '$5.99/lb' },
  { category: 'Hide', name: 'PB Basted Supreme Chips',           cs: '23 lbs/bag', price: '$5.39/lb' },
  { category: 'Hide', name: '"Binkey\'s" 8oz Chips (White or PB)',cs: '24/cs',  price: '$2.99/bag' },
  { category: 'Hide', name: '"Binkey\'s" 8oz Vanilla Chips',     cs: '24/cs',   price: '$2.99/bag' },
  { category: 'Hide', name: '"Binkey\'s" 16oz Chips (White or PB)',cs: '12/cs', price: '$5.99/bag' },
  { category: 'Hide', name: '"Binkey\'s" 16oz Vanilla Chips',    cs: '12/cs',   price: '$6.18/bag' },
  { category: 'Hide', name: 'Deer Skin Chips',                   cs: '500/cs',  price: '$0.79/ea' },
];

// Category display order
const CATEGORY_ORDER = [
  'Bully Sticks','Rollios (Rolled Cow Cheeks)','Jerky','Ears','Cow Cheeks',
  'Feet','Duck and Goose','Rabbit','Beef / Oxtails','Buffalo',
  'Braided','Trachea','Horns and Hooves','Retrievers','Pressed Bones','Hide'
];

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initLoginForm();
  initRegisterForm();
  initInquiryForm();
  checkAutoLogin();

  if (window.location.hash === '#login') {
    document.getElementById('login')?.scrollIntoView({ behavior: 'smooth' });
  }
});

// ── Tab switching ──────────────────────────────────────────────────────────────
function initTabs() {
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.auth-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.tab === tabId)
  );
  document.querySelectorAll('.auth-panel').forEach(p =>
    p.classList.toggle('active', p.id === tabId)
  );
}

// ── Login form ────────────────────────────────────────────────────────────────
function initLoginForm() {
  document.getElementById('ws-login-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const email    = document.getElementById('ws-email').value.trim().toLowerCase();
    const password = document.getElementById('ws-password').value;
    const errorEl  = document.getElementById('login-error');
    const btn      = document.getElementById('login-btn');

    btn.textContent = 'Logging in…';
    btn.disabled = true;
    errorEl.style.display = 'none';

    await new Promise(r => setTimeout(r, 600));

    const account = DEMO_ACCOUNTS.find(a => a.email === email && a.password === password);

    if (account) {
      try { sessionStorage.setItem('dn_ws_email', account.email); } catch {}
      if (isApproved(account.email)) {
        showPortal(account.email);
      } else {
        showPendingApproval(account.email);
      }
    } else {
      errorEl.textContent = 'Incorrect email or password. Try: demo@wholesale.com / donegal2026';
      errorEl.style.display = 'block';
      btn.textContent = 'Log In to Portal';
      btn.disabled = false;
    }
  });
}

function checkAutoLogin() {
  try {
    const email = sessionStorage.getItem('dn_ws_email');
    if (email) {
      if (isApproved(email)) {
        showPortal(email);
      } else {
        showPendingApproval(email);
      }
    }
  } catch {}
}

function showPortal(email) {
  // Hide the pre-login 2-col grid (login form + green features panel)
  const preLoginGrid = document.getElementById('pre-login-grid');
  if (preLoginGrid) preLoginGrid.style.display = 'none';

  // Show the full-width portal view
  const portalView = document.getElementById('portal-view');
  portalView.style.display = 'block';
  document.getElementById('portal-email-display').textContent = email;
  renderPortalProducts();

  initPortalTabs();
  initOrderForm();

  document.getElementById('logout-btn')?.addEventListener('click', () => {
    try { sessionStorage.removeItem('dn_ws_email'); } catch {}
    if (preLoginGrid) { preLoginGrid.style.display = ''; preLoginGrid.style.removeProperty('display'); preLoginGrid.classList.add('pre-login-grid'); }
    portalView.style.display = 'none';
    document.getElementById('ws-email').value = '';
    document.getElementById('ws-password').value = '';
  });
}

// ── Pending approval screen ───────────────────────────────────────────────────
function showPendingApproval(email) {
  const preLoginGrid = document.getElementById('pre-login-grid');
  if (preLoginGrid) preLoginGrid.style.display = 'none';

  const pendingView = document.getElementById('pending-approval-view');
  if (!pendingView) return;
  pendingView.style.display = 'block';
  const emailDisplay = pendingView.querySelector('.pending-email');
  if (emailDisplay) emailDisplay.textContent = email;

  // Wire logout
  pendingView.querySelector('.pending-logout-btn')?.addEventListener('click', () => {
    try { sessionStorage.removeItem('dn_ws_email'); } catch {}
    pendingView.style.display = 'none';
    if (preLoginGrid) { preLoginGrid.style.display = ''; preLoginGrid.style.removeProperty('display'); preLoginGrid.classList.add('pre-login-grid'); }
    document.getElementById('ws-email').value = '';
    document.getElementById('ws-password').value = '';
  });

  // Wire inquiry form submission
  const inquiryForm = pendingView.querySelector('#pending-inquiry-form');
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', async e => {
      e.preventDefault();
      const btn = inquiryForm.querySelector('button[type="submit"]');
      const successMsg = pendingView.querySelector('.inquiry-success');
      const errorMsg   = pendingView.querySelector('.inquiry-error');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      const business = inquiryForm.querySelector('#inq-business').value.trim();
      const phone    = inquiryForm.querySelector('#inq-phone').value.trim();
      const message  = inquiryForm.querySelector('#inq-message').value.trim();

      // Build mailto link as fallback delivery mechanism
      const subject  = encodeURIComponent('Wholesale Account Approval Request — ' + email);
      const body     = encodeURIComponent(
        'Business Name: ' + business + '\n' +
        'Email: ' + email + '\n' +
        'Phone: ' + phone + '\n\n' +
        'Message:\n' + message
      );
      window.location.href = `mailto:jon.donegalnatural@gmail.com?subject=${subject}&body=${body}`;

      successMsg.style.display = 'block';
      errorMsg.style.display   = 'none';
      btn.textContent = 'Request Sent';
    });
  }
}

function renderPortalProducts() {
  const container = document.getElementById('portal-products');
  if (!container) return;

  // ── Recommended — 3 product cards with image cycling ─────────────────────
  const REC_PRODUCTS = [
    {
      label: 'Bully Sticks',
      name: 'Braided Bully Sticks',
      cs: '100/cs',
      price: '$3.10/ea',
      images: [
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/braided_bully_sticks.jpg',
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Braided_Bully_28Close_Up_29.jpg',
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Braided_Bully_28Full_Picture_29.jpg',
      ],
    },
    {
      label: 'Rollios',
      name: 'Natural Rollio',
      cs: '100/cs',
      price: '$1.91/ea',
      images: [
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/regular_rollio.jpg',
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Regular_Rollio_12in_28Close_Up_29.jpg',
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Regular_Rollio_12in._28Full_Shot_29.jpg',
      ],
    },
    {
      label: 'Jerky',
      name: 'Elk Jerky Sticks',
      cs: '500/cs',
      price: '$0.59/ea',
      images: [
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/elk_jerky_sticks.jpg',
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Elky_Sticks_28close_up_29.jpg',
        'https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Elky_Sticks_28Full_Shot_29.jpg',
      ],
    },
  ];

  const recCardsHtml = REC_PRODUCTS.map((p, cardIdx) => `
    <div class="ws-rec-card">
      <div class="ws-rec-img-wrap" id="ws-rec-img-${cardIdx}">
        <img src="${p.images[0]}" alt="${p.name}" class="ws-rec-img">
        ${p.images.length > 1 ? `
          <button class="ws-rec-arrow ws-rec-prev" onclick="wsRecNav(${cardIdx},-1,event)">&#8249;</button>
          <button class="ws-rec-arrow ws-rec-next" onclick="wsRecNav(${cardIdx},1,event)">&#8250;</button>
          <div class="ws-rec-dots">
            ${p.images.map((_,i) => `<span class="ws-rec-dot${i===0?' active':''}"></span>`).join('')}
          </div>` : ''}
      </div>
      <div class="ws-rec-body">
        <div class="ws-rec-label">${p.label}</div>
        <div class="ws-rec-name">${p.name}</div>
        <div class="ws-rec-cs">Case: <strong>${p.cs}</strong></div>
        <div class="ws-rec-price">${p.price}</div>
      </div>
    </div>`).join('');

  const recommendedHtml = `
    <div style="grid-column:1/-1;margin-bottom:2rem;">
      <div style="font-size:.75rem;font-weight:800;letter-spacing:.1em;text-transform:uppercase;
                  color:var(--green);margin-bottom:1rem;">⭐ Recommended</div>
      <div class="ws-rec-grid" id="ws-rec-grid">${recCardsHtml}</div>
    </div>`;

  // ── Category jump nav ─────────────────────────────────────────────────────
  const jumpNav = `
    <div style="grid-column:1/-1;display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1.75rem;">
      ${CATEGORY_ORDER.map(cat => {
        const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        return `<a href="#ws-cat-${slug}"
          style="font-size:.72rem;font-weight:700;padding:.3rem .7rem;border-radius:2rem;
                 background:rgba(22,42,30,.08);color:var(--green);text-decoration:none;
                 border:1px solid var(--border);transition:background .15s;"
          onmouseover="this.style.background='rgba(22,42,30,.18)'"
          onmouseout="this.style.background='rgba(22,42,30,.08)'">${cat}</a>`;
      }).join('')}
    </div>`;

  // ── Price tables ──────────────────────────────────────────────────────────
  let tablesHtml = '';
  CATEGORY_ORDER.forEach(cat => {
    const items = WHOLESALE_PRICES.filter(p => p.category === cat);
    if (!items.length) return;
    const slug = cat.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    tablesHtml += `
      <div id="ws-cat-${slug}" style="grid-column:1/-1;margin-bottom:2rem;scroll-margin-top:6rem;">
        <h4 style="font-size:.85rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;
                   color:var(--green);border-bottom:2px solid var(--border);padding-bottom:.5rem;
                   margin-bottom:.75rem;">${cat}</h4>
        <div style="width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch;">
        <table style="width:100%;min-width:340px;border-collapse:collapse;font-size:.82rem;">
          <thead>
            <tr style="background:rgba(22,42,30,.06);">
              <th style="text-align:left;padding:.45rem .75rem;font-weight:700;color:var(--text);">Product</th>
              <th style="text-align:center;padding:.45rem .75rem;font-weight:700;color:var(--text);">Case Size</th>
              <th style="text-align:right;padding:.45rem .75rem;font-weight:700;color:var(--green);">Wholesale Price</th>
            </tr>
          </thead>
          <tbody>
            ${items.map((p, i) => `
              <tr style="background:${i % 2 === 0 ? 'transparent' : 'rgba(22,42,30,.03)'};">
                <td style="padding:.4rem .75rem;color:var(--text);">${p.name}</td>
                <td style="padding:.4rem .75rem;text-align:center;color:var(--text);font-weight:600;">${p.cs}</td>
                <td style="padding:.4rem .75rem;text-align:right;font-weight:700;color:${p.price === 'Market' ? 'var(--terracotta)' : 'var(--green)'};">${p.price}</td>
              </tr>`).join('')}
          </tbody>
        </table>
        </div>
      </div>`;
  });

  container.style.display = 'block';
  container.innerHTML = recommendedHtml + jumpNav + tablesHtml;

  // Start per-card image cycling
  window._wsRecTimers = window._wsRecTimers || [];
  window._wsRecTimers.forEach(t => clearInterval(t));
  window._wsRecTimers = [];
  window._wsRecIdx = [0, 0, 0];

  [0, 1, 2].forEach(cardIdx => {
    const images = [
      ['https://cdn.shopify.com/s/files/1/0990/3128/6079/files/braided_bully_sticks.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Braided_Bully_28Close_Up_29.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Braided_Bully_28Full_Picture_29.jpg'],
      ['https://cdn.shopify.com/s/files/1/0990/3128/6079/files/regular_rollio.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Regular_Rollio_12in_28Close_Up_29.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Regular_Rollio_12in._28Full_Shot_29.jpg'],
      ['https://cdn.shopify.com/s/files/1/0990/3128/6079/files/elk_jerky_sticks.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Elky_Sticks_28close_up_29.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Elky_Sticks_28Full_Shot_29.jpg'],
    ][cardIdx];

    const t = setInterval(() => {
      window._wsRecIdx[cardIdx] = (window._wsRecIdx[cardIdx] + 1) % images.length;
      wsRecGoTo(cardIdx, window._wsRecIdx[cardIdx], images);
    }, 2500 + cardIdx * 600);
    window._wsRecTimers.push(t);
  });
}

// ── Rec card image navigation ─────────────────────────────────────────────────
const WS_REC_IMAGES = [
  ['https://cdn.shopify.com/s/files/1/0990/3128/6079/files/braided_bully_sticks.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Braided_Bully_28Close_Up_29.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Braided_Bully_28Full_Picture_29.jpg'],
  ['https://cdn.shopify.com/s/files/1/0990/3128/6079/files/regular_rollio.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Regular_Rollio_12in_28Close_Up_29.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Regular_Rollio_12in._28Full_Shot_29.jpg'],
  ['https://cdn.shopify.com/s/files/1/0990/3128/6079/files/elk_jerky_sticks.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Elky_Sticks_28close_up_29.jpg','https://cdn.shopify.com/s/files/1/0990/3128/6079/files/Elky_Sticks_28Full_Shot_29.jpg'],
];

function wsRecNav(cardIdx, dir, event) {
  event.stopPropagation();
  const images = WS_REC_IMAGES[cardIdx];
  window._wsRecIdx = window._wsRecIdx || [0,0,0];
  window._wsRecIdx[cardIdx] = (window._wsRecIdx[cardIdx] + dir + images.length) % images.length;
  wsRecGoTo(cardIdx, window._wsRecIdx[cardIdx], images);
}

function wsRecGoTo(cardIdx, idx, images) {
  const wrap = document.getElementById(`ws-rec-img-${cardIdx}`);
  if (!wrap) return;
  const img = wrap.querySelector('.ws-rec-img');
  const dots = wrap.querySelectorAll('.ws-rec-dot');
  if (img) {
    img.style.opacity = '0';
    setTimeout(() => { img.src = images[idx]; img.style.opacity = '1'; }, 130);
  }
  dots.forEach((d, i) => d.classList.toggle('active', i === idx));
}

// ── Register form ─────────────────────────────────────────────────────────────
function initRegisterForm() {
  document.getElementById('ws-register-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const biz     = document.getElementById('reg-biz').value;
    const name    = document.getElementById('reg-name').value;
    const email   = document.getElementById('reg-email').value;
    const phone   = document.getElementById('reg-phone').value;
    const address = document.getElementById('reg-address').value;
    const notes   = document.getElementById('reg-notes').value;

    const subject = encodeURIComponent(`Wholesale Application — ${biz}`);
    const body = encodeURIComponent(
      `Business: ${biz}\nContact: ${name}\nEmail: ${email}\nPhone: ${phone}\nAddress: ${address}\n\nNotes:\n${notes}`
    );
    window.open(`mailto:jon.donegalnatural@gmail.com?subject=${subject}&body=${body}`);

    document.getElementById('ws-register-form').style.display = 'none';
    document.getElementById('register-success').style.display = 'block';
  });
}

// ── Inquiry form ──────────────────────────────────────────────────────────────
function initInquiryForm() {
  document.getElementById('inquiry-form')?.addEventListener('submit', e => {
    e.preventDefault();
    const biz     = document.getElementById('biz-name').value;
    const name    = document.getElementById('contact-name').value;
    const email   = document.getElementById('inq-email').value;
    const phone   = document.getElementById('inq-phone').value;
    const type    = document.getElementById('biz-type').value;
    const message = document.getElementById('inq-message').value;

    const subject = encodeURIComponent(`Wholesale Inquiry — ${biz}`);
    const body = encodeURIComponent(
      `Business: ${biz}\nContact: ${name}\nEmail: ${email}\nPhone: ${phone}\nBusiness Type: ${type}\n\nMessage:\n${message}`
    );
    window.open(`mailto:jon.donegalnatural@gmail.com?subject=${subject}&body=${body}`);

    document.getElementById('inquiry-form').style.display = 'none';
    document.getElementById('inquiry-success').style.display = 'block';
  });
}


// ── Portal tab switching (Price Sheet / Place an Order) ───────────────────────
function initPortalTabs() {
  document.querySelectorAll('.portal-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.ptab;
      document.querySelectorAll('.portal-tab').forEach(t => {
        const active = t.dataset.ptab === target;
        t.style.borderBottomColor = active ? 'var(--green)' : 'transparent';
        t.style.color = active ? 'var(--green)' : 'var(--muted)';
      });
      document.querySelectorAll('.portal-panel').forEach(p => {
        p.style.display = p.id === target ? 'block' : 'none';
      });
      // Load order grid when that tab is first opened
      if (target === 'order-form-panel' && !window._wsOrderLoaded) {
        window._wsOrderLoaded = true;
        loadWsOrderGrid('all');
      }
    });
  });
}

// ── Wholesale Order Cart state ─────────────────────────────────────────────────
let wsCart = []; // [{ handle, title, img, wsPrice, qty }]

function wsCartCount() { return wsCart.reduce((s, i) => s + i.qty, 0); }

function updateWsCartBadge() {
  const el = document.getElementById('ws-cart-count');
  if (el) el.textContent = wsCartCount();
}

function wsAddToCart(handle, title, img, wsPrice) {
  const existing = wsCart.find(i => i.handle === handle);
  if (existing) {
    existing.qty++;
  } else {
    wsCart.push({ handle, title, img, wsPrice, qty: 1 });
  }
  updateWsCartBadge();
  renderWsCartLines();
  // Flash the button
  const btn = document.querySelector(`[data-ws-handle="${handle}"]`);
  if (btn) {
    btn.textContent = 'Added!';
    btn.style.background = 'var(--terracotta)';
    setTimeout(() => {
      btn.textContent = 'Add to Order';
      btn.style.background = '';
    }, 1200);
  }
}

function renderWsCartLines() {
  const container = document.getElementById('ws-cart-lines');
  if (!container) return;
  if (wsCart.length === 0) {
    container.innerHTML = '<p style="font-size:.85rem;color:var(--muted);text-align:center;padding:.5rem 0;">Your cart is empty.</p>';
    return;
  }
  container.innerHTML = wsCart.map((item, idx) => `
    <div style="display:grid;grid-template-columns:2.5rem 1fr auto auto;gap:.5rem;align-items:center;padding:.4rem .5rem;background:rgba(22,42,30,.04);border-radius:.5rem;">
      <div style="width:2.5rem;height:2.5rem;border-radius:.4rem;overflow:hidden;background:var(--border);flex-shrink:0;">
        ${item.img ? `<img src="${item.img}" alt="${item.title}" style="width:100%;height:100%;object-fit:cover;">` : '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:1rem;">🐾</div>'}
      </div>
      <div>
        <p style="font-size:.8rem;font-weight:700;margin:0;line-height:1.3;">${item.title}</p>
        <p style="font-size:.75rem;color:var(--terracotta);font-weight:700;margin:0;">${item.wsPrice}</p>
      </div>
      <div style="display:flex;align-items:center;gap:.3rem;">
        <button type="button" onclick="wsChangeQty(${idx},-1)" style="width:1.4rem;height:1.4rem;border-radius:50%;border:1.5px solid var(--border);background:#fff;cursor:pointer;font-size:.8rem;font-weight:700;display:flex;align-items:center;justify-content:center;">−</button>
        <input class="qty-input" type="number" min="1" value="${item.qty}"
          onchange="wsSetQty(${idx}, Math.max(1, parseInt(this.value)||1))"
          onclick="this.select()"
          aria-label="Quantity" style="width:3rem;">
        <button type="button" onclick="wsChangeQty(${idx},1)" style="width:1.4rem;height:1.4rem;border-radius:50%;border:1.5px solid var(--border);background:#fff;cursor:pointer;font-size:.8rem;font-weight:700;display:flex;align-items:center;justify-content:center;">+</button>
      </div>
      <button type="button" onclick="wsRemoveItem(${idx})" style="background:none;border:none;color:var(--muted);font-size:1rem;cursor:pointer;padding:.2rem;">✕</button>
    </div>`).join('');
}

function wsChangeQty(idx, delta) {
  wsCart[idx].qty = Math.max(1, wsCart[idx].qty + delta);
  updateWsCartBadge();
  renderWsCartLines();
}

function wsRemoveItem(idx) {
  wsCart.splice(idx, 1);
  updateWsCartBadge();
  renderWsCartLines();
}

// ── Wholesale Order Form — product card grid ───────────────────────────────────
// Category map: same as shop.html PRIMARY_CATEGORY
const WS_CATEGORY_MAP = {
  'braided-bully-sticks':'Bully Sticks','bully-canes':'Bully Sticks',
  'euro-bully-sticks':'Bully Sticks','green-line-bully-sticks':'Bully Sticks',
  'super-thick-green-line-bully-stick':'Bully Sticks',
  'honey-smoked-rollio':'Rollios','peanut-butter-rollio':'Rollios',
  'phat-rollio':'Rollios','regular-rollio':'Rollios','vanilla-rollio':'Rollios',
  'beef-jerky-sticks':'Jerky','chicken-jerky-sticks':'Jerky',
  'elk-jerky-sticks':'Jerky','elk-jerky-training-treats':'Jerky',
  'turkey-jerky-sticks':'Jerky','venison-and-sweet-potato':'Jerky',
  'buffalo-ears':'Ears','cow-ears':'Ears','lamb-ears':'Ears',
  'pig-ears':'Ears','rabbit-ears':'Ears',
  'chunky-cow-cheeks':'Cow Cheeks','cow-cheek-slabs':'Cow Cheeks',
  'chicken-feet':'Feet','duck-feet':'Feet','rabbit-feet':'Feet',
  'duck-heads':'Duck and Goose','duck-necks':'Duck and Goose','goose-necks':'Duck and Goose',
  'beef-lung':'Beef / Oxtails','beef-wrapped-corium-sticks':'Beef / Oxtails',
  'super-meaty-beef-tendons':'Beef / Oxtails','beef-corium-sticks':'Beef / Oxtails',
  'buffalo-femur-bones':'Buffalo','buffalo-horns':'Horns and Hooves',
  'elk-jerky-stuffed-buffalo-femur-bone':'Buffalo',
  'peanut-butter-stuffed-buffalo-femur-bone':'Buffalo',
  'supreme-braided-rings':'Braided','beef-trachea':'Trachea',
  'rams-horns':'Horns and Hooves','white-supreme-retriever':'Retrievers',
  'supreme-pressed-bones':'Pressed Bones',
  '10-inch-supreme-pressed-stick':'Pressed Bones',
  'supreme-pressed-ring-6-inch':'Pressed Bones',
};

// Wholesale price lookup by handle (lowest unit price from 2026 sheet)
const WS_PRICE_MAP = {
  'green-line-bully-sticks':'$1.55/ea','super-thick-green-line-bully-stick':'$2.51/ea',
  'braided-bully-sticks':'$3.10/ea','euro-bully-sticks':'$2.15/ea','bully-canes':'$9.95/ea',
  'regular-rollio':'$2.10/ea','vanilla-rollio':'$2.23/ea','honey-smoked-rollio':'$2.32/ea',
  'phat-rollio':'$2.51/ea','peanut-butter-rollio':'$2.62/ea',
  'beef-jerky-sticks':'$0.52/ea','chicken-jerky-sticks':'$0.58/ea',
  'turkey-jerky-sticks':'$0.57/ea','elk-jerky-sticks':'$0.59/ea',
  'elk-jerky-training-treats':'$3.90/bag','venison-and-sweet-potato':'$0.59/ea',
  'rabbit-ears':'$0.37/ea','lamb-ears':'$0.44/ea','pig-ears':'Market',
  'cow-ears':'$1.04/ea','buffalo-ears':'$1.07/ea',
  'cow-cheek-slabs':'$5.99/lb','chunky-cow-cheeks':'$5.93/lb',
  'rabbit-feet':'$0.45/ea','duck-feet':'$0.78/ea','chicken-feet':'$0.30/ea',
  'duck-heads':'$0.83/ea','duck-necks':'$0.83/ea','goose-necks':'$1.79/ea',
  'beef-lung':'$4.48/bag','beef-wrapped-corium-sticks':'$1.46/ea',
  'super-meaty-beef-tendons':'$2.03/ea','beef-corium-sticks':'$1.11/ea',
  'buffalo-femur-bones':'$2.63/ea','buffalo-horns':'$1.98/ea',
  'elk-jerky-stuffed-buffalo-femur-bone':'$4.07/ea',
  'peanut-butter-stuffed-buffalo-femur-bone':'$4.07/ea',
  'supreme-braided-rings':'$5.27/ea','beef-trachea':'$0.78/ea',
  'rams-horns':'$1.70/ea','white-supreme-retriever':'$0.94/ea',
  '10-inch-supreme-pressed-stick':'$1.37/ea',
  'supreme-pressed-bones':'$0.41/ea','supreme-pressed-ring-6-inch':'$2.77/ea',
};

let wsAllProducts = [];

async function loadWsOrderGrid(filter) {
  const grid = document.getElementById('ws-order-grid');
  if (!grid) return;

  // Show skeletons
  grid.innerHTML = [1,2,3,4].map(() => `
    <div class="product-card">
      <div class="product-card-img"><div class="skeleton" style="width:100%;height:100%"></div></div>
      <div class="product-card-body">
        <div class="skeleton" style="height:.7rem;width:5rem;margin-bottom:.75rem"></div>
        <div class="skeleton" style="height:1rem;width:80%;margin-bottom:.5rem"></div>
      </div>
    </div>`).join('');

  if (wsAllProducts.length === 0) {
    try {
      wsAllProducts = await ShopifyAPI.getProducts(50);
      wsAllProducts.forEach(p => {
        p._category = WS_CATEGORY_MAP[p.handle] || 'Other';
        p._wsPrice  = WS_PRICE_MAP[p.handle]  || 'Contact for pricing';
      });
    } catch(e) {
      grid.innerHTML = '<p style="color:var(--muted);grid-column:1/-1;text-align:center;padding:2rem;">Unable to load products.</p>';
      return;
    }
  }

  renderWsOrderGrid(filter);
}

function renderWsOrderGrid(filter) {
  const grid = document.getElementById('ws-order-grid');
  if (!grid) return;

  const filtered = filter === 'all'
    ? wsAllProducts
    : wsAllProducts.filter(p => p._category === filter);

  if (filtered.length === 0) {
    grid.innerHTML = '<p style="color:var(--muted);grid-column:1/-1;text-align:center;padding:2rem;">No products in this category.</p>';
    return;
  }

  grid.innerHTML = filtered.map(p => {
    const img = p.images.nodes[0];
    const imgHtml = img
      ? `<img src="${img.url}" alt="${img.altText || p.title}" loading="lazy">`
      : '<div style="display:flex;align-items:center;justify-content:center;height:100%;font-size:2.5rem;">🐾</div>';
    const wsPrice = p._wsPrice;
    const imgSrc  = img ? img.url : '';
    return `
      <div class="product-card">
        <div class="product-card-img">${imgHtml}</div>
        <div class="product-card-body">
          <span class="product-tag">${p._category}</span>
          <h3>${p.title}</h3>
          <div class="product-card-footer" style="flex-direction:column;align-items:flex-start;gap:.5rem;">
            <span class="product-price" style="color:var(--terracotta);">${wsPrice}</span>
            <button
              type="button"
              class="btn btn-primary"
              data-ws-handle="${p.handle}"
              style="width:100%;font-size:.8rem;padding:.5rem .75rem;"
              onclick="wsAddToCart('${p.handle}','${p.title.replace(/'/g,"\'")}','${imgSrc}','${wsPrice}')">
              Add to Order
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function initOrderForm() {
  // Filter tabs
  const filterBar = document.getElementById('ws-order-filters');
  if (filterBar) {
    filterBar.addEventListener('click', e => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderWsOrderGrid(btn.dataset.filter);
    });
  }

  // Cart toggle
  document.getElementById('ws-cart-toggle')?.addEventListener('click', () => {
    const cart = document.getElementById('ws-order-cart');
    if (!cart) return;
    const isVisible = cart.style.display !== 'none';
    cart.style.display = isVisible ? 'none' : 'block';
    if (!isVisible) {
      renderWsCartLines();
      cart.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // Cart close
  document.getElementById('ws-cart-close')?.addEventListener('click', () => {
    const cart = document.getElementById('ws-order-cart');
    if (cart) cart.style.display = 'none';
  });

  // Submit order
  document.getElementById('ws-submit-order')?.addEventListener('click', submitWsOrder);
}

function submitWsOrder() {
  if (wsCart.length === 0) {
    alert('Your cart is empty. Add some products first.');
    return;
  }

  const customerEmail = document.getElementById('portal-email-display')?.textContent || 'Wholesale Customer';
  const notes = document.getElementById('ws-order-notes')?.value || '';
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const orderNum = 'DN-' + Date.now().toString().slice(-6);

  const itemLines = wsCart.map(i =>
    `  • ${i.title}  |  Qty: ${i.qty}  |  Wholesale Price: ${i.wsPrice}`
  ).join('\n');

  const emailBody =
`WHOLESALE ORDER — DONEGAL NATURAL DOG TREATS
============================================
Order #:    ${orderNum}
Date:       ${date}
Customer:   ${customerEmail}

ORDER ITEMS:
${itemLines}

${notes ? 'NOTES / SPECIAL INSTRUCTIONS:\n' + notes + '\n' : ''}
--------------------------------------------
Please confirm this order and reply with a final invoice including total and estimated ship date.

Thank you,
${customerEmail}`;

  const subject = encodeURIComponent(`Wholesale Order #${orderNum} — ${customerEmail}`);
  const body    = encodeURIComponent(emailBody);
  window.open(`mailto:jon.donegalnatural@gmail.com?subject=${subject}&body=${body}`);

  // Success state
  document.getElementById('ws-submit-order').style.display = 'none';
  document.getElementById('ws-cart-close').style.display = 'none';
  document.getElementById('ws-order-success').style.display = 'block';
  wsCart = [];
  updateWsCartBadge();
}
