const rows: [string,string,string,string,string][] = [
  ['cute_couple_1','Before midnight goofs','💌','Midnight Mystery???','LOTS OF NEW YEARS KISSES FOR DA BB.'],
  ['cozy_cafe','The cute himalayan café','☕','Matcha for bb, cappucino for big bb','One imaginary cafe voucher, redeemable ONCE.'],
  ['centre_island_biking','Duo bike ride','🔔','Island bike bell','Ring ring! Pick a a day and lets ride.'],
  ['magical_forest','The magical woods','🍄','Wishing GNOME','Gotta make our birdhouse and gnome for the fairy woods'],
  ['athletics','The bb winter games','🏅','WINNERS','A new world record. TWO fastest bbs.'],
  ['camping_fun','Camp goofy','🍫','Last square of chocolate','There’s one square left for the campfire s’mores. Obviously it’s yours.'],
  ['cozy_cafe_funny','Cafe pt. 2???','🥸','Secret silly disguise','Put on your best serious café voice and order one extremely fancy glass of tap water.'],
  ['cute_brownie_animal','Brownie’s paw post','🐾','Brownie’s stamp','Approved by one tiny inspector. Payment accepted in snuggles.'],
  ['best_friends_dog','Mr Xin Xin','🦴','Best friend biscuit','Honorary member of the good dog club. Today’s agenda is one long walk and several pets.'],
  ['funny_christmas','BBs little elf','🧝','Honorary elf','Your very serious elf assignment is to invent our most ridiculous Christmas greeting.'],
  ['funny_gf','A day at the park','👑','Buckle up buttercup','You get to pick our next photo pose. :>'],
  ['funny_monkey','Monki business','🍌','Emergency banana','Monki no cramp.'],
  ['hiking_fun','The hermit','🧭','Pocket compass','If we get lost together, we done for.'],
  ['hiking_fun_2','Who dis?','🥪','BB Columbus','The two forest explorers'],
  ['ice_cream_fanatics','The scoop shop','🍦','OAT ICECREAM','OAT ICE CREAM CARAMEL FUDGE FLAVOUR WITH SUGAR CONE'],
  ['lolz','Goofy goober','🥚','Two tiny fingies','ur fingies r smaller'],
  ['minion','Bello!','🥽','Tulaliloo ti amo','Ba ba ba ba ba bana ba ba baaaa ba ba ba banananaaaaaaa'],
  ['photos_with_random_chefs','The mystery kitchen','👨‍🍳','Chef’s special','One mouse one filipino chef teaming up with FRENCH CHEFs'],
]
export const memories = rows.map(([id,title,answer,reward,note]) => ({id,title,answer,reward,note}))
export type Memory = typeof memories[number]
