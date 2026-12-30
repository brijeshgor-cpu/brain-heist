// Starter bank. One line per question, compact so it is easy to review and correct.
//   Multiple choice   D|question|right|wrong|wrong|wrong|why
//   True or false     D|T or F|statement|why
//   Higher or lower   D|^|what is measured|A|A value|B|B value|unit|why
// D = E easy, M medium, H hard, X expert.
export const CATS = {
  geography: 'Geography', history: 'History', science: 'Science', sport: 'Sport', screen: 'Film and TV',
  music: 'Music', food: 'Food and drink', nature: 'Nature', space: 'Space and tech', arts: 'Books and art', news: 'In the news' };

const RAW = {
geography: `
E|What is the capital of Australia?|Canberra|Sydney|Melbourne|Perth|Canberra was purpose-built as a compromise between Sydney and Melbourne.
E|Which is the largest ocean on Earth?|Pacific|Atlantic|Indian|Arctic|The Pacific covers more area than all the land on Earth combined.
E|Which country is famously shaped like a boot?|Italy|Greece|Portugal|Croatia|The toe of the boot points at Sicily.
E|Which river runs through central London?|Thames|Severn|Mersey|Trent|The Thames rises in Gloucestershire and meets the North Sea past London.
E|Which desert covers much of North Africa?|Sahara|Gobi|Kalahari|Atacama|The Sahara is the largest hot desert in the world.
E|T|Iceland's capital, Reykjavik, is further north than Edinburgh.|Reykjavik sits at about 64 degrees north, Edinburgh at about 56.
E|F|The Great Barrier Reef lies off the west coast of Australia.|It runs along the north-east coast, off Queensland.
E|^|Height of the mountain|Ben Nevis|1345|Mont Blanc|4806|m|Mont Blanc is more than three times the height of Ben Nevis.
E|^|Land borders with other countries|Germany|9|Portugal|1|neighbours|Portugal borders only Spain.
M|What is the capital of Canada?|Ottawa|Toronto|Montreal|Vancouver|Queen Victoria chose Ottawa as capital in 1857.
M|Which two countries share the island of Hispaniola?|Haiti and the Dominican Republic|Cuba and Jamaica|Trinidad and Tobago|Barbados and Grenada|Haiti has the western third, the Dominican Republic the rest.
M|Which strait separates Spain from Morocco?|Gibraltar|Bosphorus|Hormuz|Dover|At its narrowest the Strait of Gibraltar is about 14 km across.
M|Which city stands on both Europe and Asia?|Istanbul|Athens|Cairo|Tbilisi|The Bosphorus splits Istanbul between the two continents.
M|T|Africa has more countries than the European Union has members.|Africa has 54 UN member states; the EU has 27.
M|F|Brazil shares a border with every other country in South America.|Chile and Ecuador do not touch Brazil.
M|F|The Dead Sea is part of the Mediterranean.|It is a landlocked salt lake between Israel, the West Bank and Jordan.
M|^|Length of the river|River Severn|354|River Rhine|1230|km|The Severn is Britain's longest river, but the Rhine is over three times longer.
M|^|Height of the mountain|Kilimanjaro|5895|Mount Fuji|3776|m|Kilimanjaro is Africa's highest mountain.
H|What is the capital of Kazakhstan?|Astana|Almaty|Tashkent|Bishkek|The capital moved from Almaty in 1997. It was called Nur-Sultan from 2019 to 2022.
H|Which country is completely surrounded by South Africa?|Lesotho|Eswatini|Botswana|Namibia|Eswatini also borders Mozambique, so only Lesotho is enclosed.
H|Lake Titicaca lies on the border of Peru and which other country?|Bolivia|Chile|Ecuador|Colombia|Titicaca is about 3,800 metres above sea level.
H|Which is the largest island in the Mediterranean?|Sicily|Sardinia|Cyprus|Crete|Sicily narrowly beats Sardinia.
H|What is the capital of the Maldives?|Malé|Colombo|Victoria|Port Louis|Malé is one of the most densely populated cities in the world.
H|Which US state has the longest coastline?|Alaska|Florida|California|Hawaii|On the US government's general coastline measure, it beats all the other states put together.
H|The ancient city of Petra is in which country?|Jordan|Egypt|Syria|Lebanon|The Nabataeans carved Petra into rose-coloured sandstone.
X|Counting overseas territories, which country spans the most time zones?|France|Russia|United States|China|France covers 12, one more than Russia. China officially uses just one.
X|Which two countries in the world are doubly landlocked?|Liechtenstein and Uzbekistan|Switzerland and Nepal|Austria and Mongolia|Andorra and Bhutan|Every neighbour of both countries is itself landlocked.
X|Ouagadougou is the capital of which country?|Burkina Faso|Mali|Niger|Togo|Burkina Faso was called Upper Volta until 1984.
X|Which river flows through Baghdad?|Tigris|Euphrates|Jordan|Karun|The Euphrates runs to the west, through Fallujah.
X|In which country is the Atacama Desert mainly found?|Chile|Peru|Bolivia|Argentina|Parts of the Atacama are among the driest places on Earth.`,
history: `
E|In which year did the Second World War end?|1945|1918|1939|1950|Germany surrendered in May and Japan in September.
E|Which queen reigned over Britain from 1837 to 1901?|Victoria|Elizabeth I|Anne|Mary II|Victoria's reign lasted more than 63 years.
E|Which wall came down in 1989?|The Berlin Wall|Hadrian's Wall|The Great Wall of China|The Western Wall|It had divided East and West Berlin since 1961.
E|Who was the first President of the United States?|George Washington|Abraham Lincoln|Thomas Jefferson|John Adams|Washington took office in 1789.
E|Which ship sank on its maiden voyage in April 1912?|Titanic|Lusitania|Mary Rose|Bismarck|Titanic struck an iceberg on its way to New York.
E|T|Henry VIII had six wives.|Two were called Anne and three were called Catherine.
E|F|The Great Fire of London was in 1066.|The fire was in 1666. The Norman Conquest was in 1066.
E|^|Year it began|First World War|1914|French Revolution|1789|year|The French Revolution came 125 years earlier.
E|^|Year it happened|Battle of Hastings|1066|Magna Carta sealed|1215|year|King John sealed Magna Carta at Runnymede.
M|Who was the UK's first female Prime Minister?|Margaret Thatcher|Theresa May|Barbara Castle|Nancy Astor|Thatcher held office from 1979 to 1990.
M|The Rosetta Stone helped scholars to read which writing?|Egyptian hieroglyphs|Cuneiform|Runes|Linear A|It carries one decree in hieroglyphs, Demotic and Ancient Greek.
M|Which volcano buried Pompeii?|Vesuvius|Etna|Stromboli|Santorini|Vesuvius erupted in AD 79.
M|Nelson was killed at which battle?|Trafalgar|Waterloo|The Nile|Copenhagen|Trafalgar was fought off Spain in October 1805.
M|T|Cleopatra lived closer in time to the Moon landing than to the building of the Great Pyramid.|The pyramid went up about 2,500 years before her. Apollo 11 came about 2,000 after.
M|F|Napoleon was finally defeated at the Battle of Austerlitz.|Austerlitz was one of his greatest wins. Waterloo finished him.
M|T|Oxford University was teaching students before the Aztecs founded Tenochtitlan.|Teaching at Oxford dates from about 1096, Tenochtitlan from about 1325.
M|^|Year it happened|Gunpowder Plot|1605|Spanish Armada|1588|year|The Armada sailed in Elizabeth I's reign, the plot was in James I's.
M|^|Year it fell|Western Roman Empire|476|Constantinople|1453|year|The eastern empire outlived the western one by almost a thousand years.
H|Who was the last Tsar of Russia?|Nicholas II|Alexander III|Peter III|Ivan V|Nicholas abdicated in March 1917.
H|Which treaty formally ended the First World War between Germany and the Allies?|Versailles|Utrecht|Ghent|Westphalia|It was signed on 28 June 1919.
H|Which English king was found under a Leicester car park in 2012?|Richard III|Henry I|Edward II|John|Richard died at Bosworth in 1485.
H|Which prison was stormed in Paris on 14 July 1789?|The Bastille|The Conciergerie|Château d'If|La Santé|France still marks the date as its national day.
H|Which civilisation built Machu Picchu?|Inca|Maya|Aztec|Olmec|It was built in the 15th century, high in the Peruvian Andes.
H|Who led the Soviet Union during the Cuban Missile Crisis?|Nikita Khrushchev|Joseph Stalin|Leonid Brezhnev|Mikhail Gorbachev|Khrushchev agreed to withdraw the missiles in October 1962.
H|Which city was the capital of the Byzantine Empire?|Constantinople|Ravenna|Antioch|Thessaloniki|The city is now Istanbul.
X|The Peace of Westphalia ended which war in 1648?|The Thirty Years' War|The Hundred Years' War|The Wars of the Roses|The Seven Years' War|It is often cited as a starting point for modern state sovereignty.
X|Who was the English king at the Battle of Agincourt?|Henry V|Edward III|Richard II|Henry VI|The battle was fought on St Crispin's Day, 1415.
X|Which Carthaginian general crossed the Alps with elephants?|Hannibal|Hasdrubal|Hamilcar|Mago|He invaded Italy in 218 BC during the Second Punic War.
X|Which Mongol ruler founded China's Yuan dynasty?|Kublai Khan|Genghis Khan|Ögedei Khan|Batu Khan|Kublai was a grandson of Genghis.
X|The Defenestration of 1618, which sparked a major war, took place in which city?|Prague|Vienna|Warsaw|Budapest|Two imperial governors and a secretary were thrown from a castle window and survived.`,
science: `
E|What is the chemical symbol for gold?|Au|Ag|Go|Gd|It comes from the Latin word aurum.
E|Which gas do plants take in for photosynthesis?|Carbon dioxide|Oxygen|Nitrogen|Hydrogen|They release oxygen as a by-product.
E|What is H2O better known as?|Water|Salt|Bleach|Ammonia|Two hydrogen atoms are joined to one oxygen atom.
E|Which organ pumps blood around the body?|Heart|Liver|Lungs|Kidneys|An adult heart beats around 100,000 times a day.
E|Which scientist is linked with a falling apple and gravity?|Isaac Newton|Albert Einstein|Charles Darwin|Marie Curie|The apple tree at Woolsthorpe Manor in Lincolnshire can still be visited.
E|T|Sound travels faster in water than in air.|It is more than four times faster in water.
E|F|Humans normally have 24 pairs of ribs.|Most people have 12 pairs, making 24 ribs.
E|^|Atomic number|Helium|2|Carbon|6|protons|The atomic number counts the protons in each atom.
E|^|Bones in the body|Newborn baby|300|Adult|206|bones, about|Many of a baby's bones fuse as it grows.
M|What is the hardest natural mineral?|Diamond|Quartz|Topaz|Corundum|Diamond scores 10 on the Mohs scale.
M|Which part of the cell is known for producing energy?|Mitochondrion|Nucleus|Ribosome|Golgi body|Mitochondria carry a small amount of their own DNA.
M|Who discovered penicillin in 1928?|Alexander Fleming|Louis Pasteur|Edward Jenner|Joseph Lister|Fleming noticed mould killing bacteria on a forgotten dish.
M|What is the most abundant gas in Earth's atmosphere?|Nitrogen|Oxygen|Argon|Carbon dioxide|Air is about 78% nitrogen and 21% oxygen.
M|T|A bolt of lightning is hotter than the surface of the Sun.|Lightning can reach about 30,000°C, the Sun's surface about 5,500°C.
M|F|Diamonds are made of silicon.|Diamond is pure carbon, like graphite.
M|F|Venus fly traps get all of their energy from insects.|They photosynthesise. Insects mainly supply nitrogen and other nutrients.
M|^|Boiling point at sea level|Water|100|Ethanol|78|°C|Distilling alcohol relies on this difference.
M|^|Melting point|Lead|327|Iron|1538|°C|Lead's low melting point is why the Romans could cast it so easily.
H|Which element has the chemical symbol W?|Tungsten|Tin|Vanadium|Zirconium|The W comes from its other name, wolfram.
H|Which blood type is known as the universal red cell donor?|O negative|AB positive|A positive|B negative|O negative cells carry no A, B or RhD antigens.
H|What does the Richter scale measure?|Earthquake magnitude|Wind speed|Acidity|Hurricane damage|Charles Richter developed it in California in 1935.
H|Which vitamin does skin make in sunlight?|Vitamin D|Vitamin C|Vitamin K|Vitamin A|UVB light starts the process.
H|What is the smallest bone in the human body?|Stapes|Femur|Patella|Coccyx|The stapes, or stirrup, sits in the middle ear.
H|Which metal is liquid at room temperature?|Mercury|Lithium|Sodium|Zinc|Mercury freezes at about minus 39°C.
H|Who published the first widely recognised periodic table, in 1869?|Dmitri Mendeleev|Antoine Lavoisier|John Dalton|Niels Bohr|He left gaps for elements that had not been found yet.
X|What is the SI unit of electrical capacitance?|Farad|Henry|Tesla|Weber|It is named after Michael Faraday.
X|Which particle did James Chadwick discover in 1932?|Neutron|Electron|Proton|Positron|He won the Nobel Prize in Physics for it in 1935.
X|Who gave his name to the uncertainty principle?|Werner Heisenberg|Erwin Schrödinger|Paul Dirac|Wolfgang Pauli|You cannot know a particle's exact position and momentum at once.
X|Which is the lightest metal?|Lithium|Aluminium|Magnesium|Titanium|Lithium is light enough to float on oil.
X|Absolute zero is roughly which temperature?|−273°C|−100°C|−459°C|−373°C|It is minus 459 in Fahrenheit, which catches people out.`,
sport: `
E|How many players from one side are on the pitch at the start of a football match?|11|10|12|15|Fifteen a side is rugby union.
E|At which venue is the Wimbledon Championships' main court found?|All England Club|Queen's Club|Roland Garros|Flushing Meadows|Wimbledon was first held in 1877.
E|Which country won the 1966 football World Cup?|England|Brazil|West Germany|Italy|England beat West Germany 4–2 after extra time.
E|How many rings are on the Olympic flag?|Five|Four|Six|Seven|They stand for the five inhabited continents.
E|In which sport might you score a hole in one?|Golf|Croquet|Snooker|Bowls|It means holing the ball with the tee shot.
E|T|A marathon is just over 26 miles long.|The official distance is 26 miles 385 yards.
E|F|A snooker table has eight pockets.|It has six: four corners and two middles.
E|^|Players on court or pitch, one team|Netball|7|Basketball|5|players|Both games were created in the 1890s.
E|^|Points for the score|Rugby union try|5|Rugby union drop goal|3|points|A try was worth only three points until 1971.
M|What is the maximum break in snooker without fouls?|147|155|180|170|It takes 15 reds, 15 blacks and all the colours.
M|Which football club plays home matches at Anfield?|Liverpool|Everton|Leeds United|Newcastle United|Everton were the first club to play there.
M|Which city hosted the 2012 Summer Olympics?|London|Beijing|Rio de Janeiro|Athens|London was the first city to host the Games three times.
M|In tennis, what is a score of 40–40 called?|Deuce|Love|Advantage|Rally|A player then needs two points in a row to win the game.
M|T|A cricket over is six legal deliveries.|Eight-ball overs were used in Australia until the late 1970s.
M|F|The Tour de France leader wears a green jersey.|The overall leader wears yellow. Green is for points.
M|T|Brazil played at every men's football World Cup of the 20th century.|They are the only country to have done so.
M|^|Height from the ground|Basketball hoop|305|Football crossbar|244|cm|A hoop is 10 feet up, a crossbar 8 feet.
M|^|Highest possible score|Three darts|180|Ten-pin bowling game|300|points|A perfect bowling game is twelve strikes in a row.
H|Who won the men's 100 metres at the 2008, 2012 and 2016 Olympics?|Usain Bolt|Yohan Blake|Justin Gatlin|Asafa Powell|He also won the 200 metres at all three Games.
H|Which horse won the Grand National three times in the 1970s?|Red Rum|Shergar|Desert Orchid|Arkle|Red Rum won in 1973, 1974 and 1977.
H|Which country invented the sport of judo?|Japan|China|South Korea|Thailand|Jigoro Kano founded it in 1882.
H|The Ryder Cup is contested by Europe and which other side?|United States|Rest of the World|Australia|Asia|Great Britain played alone until Ireland and then Europe joined.
H|Which boxer beat George Foreman in the 'Rumble in the Jungle'?|Muhammad Ali|Joe Frazier|Ken Norton|Sonny Liston|The fight was held in Kinshasa in October 1974.
H|How many events are in a heptathlon?|Seven|Five|Eight|Ten|Hepta is Greek for seven.
H|Who scored a hat-trick in the 1966 World Cup final?|Geoff Hurst|Bobby Charlton|Martin Peters|Jimmy Greaves|It was the only men's final hat-trick until 2022.
X|Which country won the first football World Cup in 1930?|Uruguay|Argentina|Brazil|Italy|Uruguay were also the hosts, beating Argentina 4–2.
X|What was Don Bradman's Test batting average?|99.94|100.00|89.74|96.40|He needed four runs in his last innings and was out for nought.
X|In which city were the first modern Olympics held in 1896?|Athens|Paris|London|Rome|Paris followed in 1900.
X|Who broke the four-minute mile in 1954?|Roger Bannister|Chris Chataway|John Landy|Sebastian Coe|Bannister ran 3:59.4 at Iffley Road, Oxford.
X|In fencing, which weapon scores with the edge as well as the point?|Sabre|Foil|Épée|Rapier|The sabre target is everything above the waist, apart from the hands.`,
screen: `
E|Which wizard goes to school at Hogwarts?|Harry Potter|Gandalf|Merlin|Rincewind|The first film came out in 2001.
E|What kind of animal is Shrek's talkative friend?|Donkey|Dragon|Horse|Goat|Eddie Murphy voiced him.
E|In which TV soap would you find the Queen Vic pub?|EastEnders|Coronation Street|Emmerdale|Hollyoaks|The Rovers Return is the pub in Coronation Street.
E|Which film series features a DeLorean time machine?|Back to the Future|Terminator|Bill and Ted|Men in Black|The car has to reach 88 miles per hour.
E|What is the name of the cowboy in Toy Story?|Woody|Buzz|Rex|Hamm|Tom Hanks provides his voice.
E|T|The TARDIS in Doctor Who looks like a police box.|The name stands for Time And Relative Dimension In Space.
E|F|Darth Vader first appears in a Star Trek film.|He is from Star Wars.
E|^|Year of release|Jurassic Park|1993|Jaws|1975|year|Steven Spielberg directed both.
E|^|Year of release|Titanic|1997|Avatar|2009|year|James Cameron directed both.
M|Who directed Psycho and The Birds?|Alfred Hitchcock|Stanley Kubrick|Orson Welles|Billy Wilder|Hitchcock was born in Leytonstone, London.
M|In Fawlty Towers, where is the waiter Manuel from?|Barcelona|Madrid|Lisbon|Seville|Only twelve episodes of the show were made.
M|Which actor played the Joker in The Dark Knight?|Heath Ledger|Jack Nicholson|Joaquin Phoenix|Jared Leto|Ledger won a posthumous Oscar for the role.
M|Which chemistry teacher becomes a drug maker in Breaking Bad?|Walter White|Jesse Pinkman|Saul Goodman|Hank Schrader|Bryan Cranston played him.
M|T|The first James Bond film was Dr. No.|Sean Connery starred in it in 1962.
M|F|Snow White was the second full-length animated film Disney released.|It was Disney's first, in 1937.
M|F|The Simpsons live at 124 Conch Street.|They live at 742 Evergreen Terrace. SpongeBob lives on Conch Street.
M|^|Oscars won|Ben-Hur (1959)|11|The Godfather|3|Oscars|Ben-Hur shares the record of 11 with two later films.
M|^|Episodes made|Fawlty Towers|12|Friends|236|episodes|Friends ran for ten seasons.
H|Which film won Best Picture after La La Land was read out by mistake?|Moonlight|Arrival|Lion|Fences|The presenters had been given the wrong envelope.
H|Who composed the music for Star Wars, Jaws and E.T.?|John Williams|Hans Zimmer|Ennio Morricone|Danny Elfman|He won an Oscar for each of the three.
H|What is the name of the hotel in The Shining?|The Overlook|The Bates|The Continental|The Grand Budapest|Stephen King was inspired by a stay at the Stanley Hotel in Colorado.
H|Which country does the film Parasite, a 2020 Best Picture winner, come from?|South Korea|Japan|China|Taiwan|It was the first film not in English to win Best Picture.
H|Who played Ellen Ripley in Alien?|Sigourney Weaver|Linda Hamilton|Jamie Lee Curtis|Jodie Foster|Ridley Scott directed the 1979 film.
H|In Blackadder Goes Forth, which war is the setting?|First World War|Crimean War|Boer War|Second World War|The final scene goes over the top in 1917.
H|In Citizen Kane, what is 'Rosebud'?|A sledge|A horse|A boat|A rose garden|It is Kane's last word and the film's central mystery.
X|Who directed Seven Samurai?|Akira Kurosawa|Yasujiro Ozu|Hayao Miyazaki|Kenji Mizoguchi|The Magnificent Seven is a western remake of it.
X|Which film was the first to win the Oscar for Best Picture?|Wings|Sunrise|The Jazz Singer|Metropolis|The first ceremony was in 1929.
X|Which 1927 film by Fritz Lang is set in a futuristic city?|Metropolis|Nosferatu|M|The Blue Angel|Nosferatu was by F. W. Murnau.
X|Which fictional English county is the main setting for The Archers?|Borsetshire|Midsomer|Barsetshire|Loamshire|The radio drama centres on the village of Ambridge.
X|Who played the Third Man, Harry Lime?|Orson Welles|Joseph Cotten|Trevor Howard|Alec Guinness|The film is set in post-war Vienna.`,
music: `
E|Which band recorded Hey Jude and Let It Be?|The Beatles|The Rolling Stones|The Who|The Kinks|Hey Jude was written for John Lennon's son Julian.
E|How many strings does a standard guitar have?|Six|Four|Five|Eight|Standard tuning is E A D G B E.
E|Which singer was known as the King of Rock and Roll?|Elvis Presley|Chuck Berry|Buddy Holly|Little Richard|His home, Graceland, is in Memphis.
E|Which Swedish group won Eurovision with Waterloo?|ABBA|Roxette|Ace of Base|Europe|They won in Brighton in 1974.
E|Freddie Mercury was the lead singer of which band?|Queen|Genesis|Led Zeppelin|Pink Floyd|He was born Farrokh Bulsara in Zanzibar.
E|T|A piano has both black and white keys.|A standard piano has 52 white and 36 black.
E|F|The violin is a brass instrument.|It belongs to the string family.
E|^|Number of strings|Violin|4|Concert harp|47|strings|A concert harp also has seven pedals.
E|^|Members in the classic line-up|Spice Girls|5|The Beatles|4|members|Scary, Sporty, Baby, Ginger and Posh.
M|Who composed The Four Seasons?|Vivaldi|Bach|Handel|Haydn|Vivaldi was also an ordained priest.
M|Which composer went on writing music as his hearing failed?|Beethoven|Mozart|Chopin|Schubert|He was almost totally deaf when the Ninth Symphony was first performed.
M|Which artist created the character Ziggy Stardust?|David Bowie|Marc Bolan|Elton John|Lou Reed|Bowie retired Ziggy on stage in 1973.
M|Which Jamaican singer recorded No Woman, No Cry?|Bob Marley|Jimmy Cliff|Peter Tosh|Desmond Dekker|The best-known version was recorded live in London in 1975.
M|T|The word 'piano' is short for 'pianoforte', meaning soft-loud.|Unlike a harpsichord, it can play at different volumes.
M|T|Glastonbury Festival is held on a working dairy farm.|Worthy Farm in Somerset rests in fallow years.
M|F|Mozart was born in Vienna.|He was born in Salzburg.
M|^|Keys on the instrument|Standard piano|88|Two-octave keyboard|25|keys|Eighty-eight keys cover just over seven octaves.
M|^|Year of release|Thriller|1982|The Dark Side of the Moon|1973|year|Both are among the best-selling albums ever.
H|Which opera features the Toreador Song?|Carmen|Tosca|Aida|Rigoletto|Bizet died three months after the premiere.
H|What does 'allegro' tell a musician to do?|Play fast|Play quietly|Play slowly|Play loudly|In Italian it means cheerful.
H|Which band released the album Rumours in 1977?|Fleetwood Mac|The Eagles|Blondie|Supertramp|It was written while the band's relationships were falling apart.
H|Who composed the ballet The Nutcracker?|Tchaikovsky|Prokofiev|Stravinsky|Rachmaninoff|He also wrote Swan Lake and The Sleeping Beauty.
H|Which instrument did Miles Davis play?|Trumpet|Saxophone|Piano|Double bass|His album Kind of Blue came out in 1959.
H|Who composed the Enigma Variations?|Edward Elgar|Gustav Holst|Benjamin Britten|Ralph Vaughan Williams|Each variation portrays one of his friends, his wife or himself.
H|Which Manchester band did Ian Curtis front?|Joy Division|The Smiths|Buzzcocks|The Fall|The remaining members became New Order.
X|How many symphonies did Beethoven complete?|Nine|Six|Seven|Twelve|The last ends with the Ode to Joy.
X|Whose ballet caused uproar at its Paris premiere in 1913?|Igor Stravinsky|Claude Debussy|Maurice Ravel|Erik Satie|The ballet was The Rite of Spring.
X|In musical notation, how many semiquavers equal one crotchet?|Four|Two|Three|Eight|A semiquaver is a sixteenth note, a crotchet a quarter note.
X|Which composer wrote the opera cycle The Ring of the Nibelung?|Richard Wagner|Richard Strauss|Giuseppe Verdi|Carl Maria von Weber|The four operas last around 15 hours in total.
X|Which jazz pianist was born Edward Kennedy?|Duke Ellington|Count Basie|Thelonious Monk|Art Tatum|He was given the nickname Duke as a boy.`,
food: `
E|What is the main ingredient of guacamole?|Avocado|Cucumber|Green pepper|Peas|The name comes from the Aztec language Nahuatl.
E|Which fruit is dried to make a raisin?|Grape|Plum|Apricot|Cherry|A dried plum is a prune.
E|Which country does sushi come from?|Japan|China|Thailand|Vietnam|The word refers to the vinegared rice, not the fish.
E|What is hummus mainly made from?|Chickpeas|Lentils|Butter beans|Aubergine|Aubergine is the base of baba ganoush.
E|Which drink is made by fermenting apples?|Cider|Perry|Mead|Sherry|Perry is made from pears and mead from honey.
E|T|Peanuts grow underground.|They are legumes, related to peas and beans.
E|F|White chocolate contains cocoa solids.|It is made with cocoa butter, but not the brown solids.
E|^|Typical strength|Lager|5|Whisky|40|% ABV|Scotch must be at least 40% ABV.
E|^|Fluid ounces in the measure|UK pint|20|US pint|16|fl oz|A British pint is about 20% bigger.
M|Which spice comes from the crocus flower?|Saffron|Turmeric|Paprika|Cumin|It takes well over 100 flowers to make a gram.
M|What gives Indian tonic water its bitter taste?|Quinine|Caffeine|Juniper|Citric acid|Quinine comes from cinchona bark and was used against malaria.
M|Which pasta's name means 'little worms'?|Vermicelli|Penne|Farfalle|Linguine|Farfalle means butterflies.
M|Which Greek cheese is stored in brine?|Feta|Ricotta|Mascarpone|Gruyère|Feta has protected origin status in the EU.
M|T|A Bakewell pudding is named after a town in Derbyshire.|The town of Bakewell is in the Peak District.
M|F|Champagne can be made anywhere in France.|It must come from the Champagne region.
M|T|Tomatoes are botanically a fruit.|They develop from the flower and contain the seeds.
M|^|Bottle size|Standard wine bottle|75|Magnum|150|cl|A magnum holds two standard bottles.
M|^|Boiling stage for sugar|Hard crack|150|Soft ball|115|°C, about|Soft ball makes fudge, hard crack makes toffee.
H|Which nut is used to make marzipan?|Almond|Hazelnut|Pistachio|Cashew|Marzipan is ground almonds and sugar.
H|What type of food is a 'Maris Piper'?|Potato|Apple|Pear|Onion|It is one of Britain's most popular chipping varieties.
H|Which country does the dish pho come from?|Vietnam|Cambodia|Malaysia|Philippines|It is a rice noodle soup, often eaten for breakfast.
H|What is the main spirit in a mojito?|Rum|Gin|Vodka|Tequila|It is mixed with lime, mint, sugar and soda.
H|Which grain is traditionally used for Scottish porridge?|Oats|Barley|Rye|Wheat|The traditional stirring stick is called a spurtle.
H|Which herb is the base of a classic pesto alla genovese?|Basil|Parsley|Oregano|Mint|Genoa gives the sauce its name.
H|Kimchi is most often made from which vegetable?|Napa cabbage|Carrot|Spinach|Beetroot|Making and sharing it is recognised by UNESCO.
X|Arborio is a type of what?|Rice|Olive|Coffee bean|Ham|Its starch makes risotto creamy.
X|Which French term means 'everything in its place' in a kitchen?|Mise en place|Sous vide|Bain-marie|Au gratin|It describes preparing ingredients before cooking.
X|What is the fermented honey drink of Ethiopia called?|Tej|Injera|Raki|Kvass|Injera is the flatbread served with most meals.
X|Which acid gives vinegar its sharpness?|Acetic acid|Lactic acid|Malic acid|Tartaric acid|Bacteria make it by oxidising alcohol.
X|Roquefort cheese is made from the milk of which animal?|Sheep|Cow|Goat|Buffalo|It matures in caves at Roquefort-sur-Soulzon.`,
nature: `
E|What is the largest animal ever known to have lived?|Blue whale|African elephant|Whale shark|Giant squid|A blue whale's tongue can weigh as much as an elephant.
E|What do you call a baby kangaroo?|Joey|Cub|Kit|Pup|A newborn joey is about the size of a jellybean.
E|Which bird is known for its spectacular fan of tail feathers?|Peacock|Ostrich|Heron|Pelican|Only the male is a peacock. The female is a peahen.
E|How many legs does a spider have?|Eight|Six|Ten|Twelve|Insects have six, which is why spiders are not insects.
E|What do pandas mostly eat?|Bamboo|Fish|Eucalyptus|Grass|Koalas are the ones that eat eucalyptus.
E|T|Bats are mammals.|They are the only mammals capable of true powered flight.
E|F|Penguins live wild at the North Pole.|Wild penguins live almost entirely in the southern hemisphere.
E|^|Top speed|Cheetah|100|Greyhound|70|km/h, about|A cheetah is the fastest land animal over a short sprint.
E|^|Number of legs|Crab|10|Ant|6|legs|A crab's claws count as its first pair of legs.
M|What is a group of lions called?|Pride|Pack|Herd|Troop|Lions are the most social of the big cats.
M|Which is the tallest living type of tree?|Coast redwood|Giant sequoia|Douglas fir|Silver birch|The tallest are over 110 metres.
M|Which animal's fingerprints look strikingly like a human's?|Koala|Sloth|Raccoon|Badger|They are hard to tell apart even under a microscope.
M|Which bird is known for hovering and flying backwards?|Hummingbird|Kestrel|Swift|Robin|Its wings beat in a figure of eight.
M|T|Octopuses have three hearts.|Two serve the gills and one serves the rest of the body.
M|F|Bulls are enraged by the colour red.|Cattle cannot see red well. They react to the moving cape.
M|T|A male seahorse carries the babies.|The female places her eggs in his pouch.
M|^|Typical gestation|Human|40|African elephant|95|weeks, about|Elephants carry their young for almost two years.
M|^|Neck bones|Giraffe|7|Swan|25|vertebrae, at most|Giraffes have the same number of neck bones as people.
H|What is the largest living lizard?|Komodo dragon|Green iguana|Nile monitor|Gila monster|It lives on a few islands in Indonesia.
H|Which mammal has the densest fur?|Sea otter|Polar bear|Arctic fox|Beaver|It has no blubber, so dense fur keeps it warm.
H|What is a female fox called?|Vixen|Sow|Doe|Jenny|The male is a dog fox.
H|Which insect spreads malaria?|Mosquito|Tsetse fly|Flea|Tick|Only female Anopheles mosquitoes pass it on.
H|A 'murmuration' is a flock of which birds?|Starlings|Crows|Swallows|Geese|A group of crows is a murder.
H|Which egg-laying mammal has a bill like a duck's?|Platypus|Echidna|Wombat|Pangolin|Males also have a venomous spur on each hind leg.
H|What do you call an animal that is active at dawn and dusk?|Crepuscular|Nocturnal|Diurnal|Arboreal|Rabbits and deer are good examples.
X|What colour is the blood of a horseshoe crab?|Blue|Green|Yellow|Clear|It uses copper, not iron, to carry oxygen.
X|What is the study of fungi called?|Mycology|Phycology|Bryology|Entomology|Phycology is algae and bryology is mosses.
X|The axolotl comes from lakes near which city?|Mexico City|Lima|Manila|Bangkok|It is critically endangered in the wild.
X|What is a group of owls called?|Parliament|Congress|Charm|Unkindness|A charm is goldfinches and an unkindness is ravens.
X|Which big cat has a scientific name of Panthera onca?|Jaguar|Leopard|Snow leopard|Tiger|The leopard is Panthera pardus.`,
space: `
E|Which planet is known as the Red Planet?|Mars|Venus|Jupiter|Mercury|Iron oxide, or rust, colours its surface.
E|Who was the first person to walk on the Moon?|Neil Armstrong|Buzz Aldrin|Yuri Gagarin|John Glenn|Armstrong stepped out on 20 July 1969, US time.
E|Which is the closest star to Earth?|The Sun|Sirius|Polaris|Betelgeuse|Its light takes about eight minutes to arrive.
E|What does 'www' stand for at the start of a web address?|World Wide Web|World Web Window|Wide Web World|Web Without Wires|Tim Berners-Lee invented it at CERN.
E|Which company makes the iPhone?|Apple|Samsung|Google|Nokia|The first iPhone went on sale in 2007.
E|T|Jupiter is the largest planet in the Solar System.|More than 1,300 Earths would fit inside it.
E|F|The Moon makes its own light.|It reflects light from the Sun.
E|^|Known moons|Earth|1|Mars|2|moons|The moons of Mars are Phobos and Deimos.
E|^|Bits in the unit|Byte|8|Nibble|4|bits|Half a byte really is called a nibble.
M|Which planet spins on its side?|Uranus|Neptune|Saturn|Mercury|Its axis is tilted by about 98 degrees.
M|Who was the first human in space?|Yuri Gagarin|Alan Shepard|Valentina Tereshkova|Alexei Leonov|He orbited Earth once in April 1961.
M|What does CPU stand for?|Central processing unit|Computer power unit|Core program utility|Central program upload|It carries out a computer's instructions.
M|Which space telescope was launched in 1990?|Hubble|James Webb|Kepler|Spitzer|Astronauts later fixed its flawed mirror in orbit.
M|T|Venus takes longer to spin once than to orbit the Sun.|One spin takes about 243 Earth days, one orbit about 225.
M|F|The Great Wall of China is easily seen from the Moon with the naked eye.|It is far too narrow to be seen from there.
M|F|Bluetooth is named after a blue-toothed whale.|It is named after Harald Bluetooth, a 10th-century king of Denmark.
M|^|Year of launch or landing|Sputnik 1|1957|Apollo 11|1969|year|The space race went from first satellite to Moon in twelve years.
M|^|Diameter at the equator|Earth|12756|Mars|6792|km|Mars is only about half as wide as Earth.
H|Which planet has the shortest day?|Jupiter|Earth|Mars|Neptune|Jupiter spins once in just under ten hours.
H|What is the largest moon of Saturn?|Titan|Europa|Ganymede|Triton|Titan has a thick atmosphere and lakes of methane.
H|Who is often called the first computer programmer?|Ada Lovelace|Grace Hopper|Alan Turing|Charles Babbage|She wrote notes on Babbage's Analytical Engine in 1843.
H|Where did the Enigma codebreakers work during the Second World War?|Bletchley Park|Porton Down|Jodrell Bank|Chequers|Bletchley is now part of Milton Keynes.
H|Which dog was the first animal to orbit the Earth?|Laika|Belka|Strelka|Albert|She flew in Sputnik 2 in November 1957.
H|What does the 'G' in 5G stand for?|Generation|Gigabyte|Global|Grid|It is the fifth generation of mobile networks.
H|Which galaxy is the nearest large one to the Milky Way?|Andromeda|Whirlpool|Sombrero|Triangulum|It is about 2.5 million light years away.
X|What is the tallest known volcano in the Solar System?|Olympus Mons|Mauna Kea|Maxwell Montes|Elysium Mons|It stands on Mars at around two and a half times the height of Everest.
X|Who was the last person to step off the Moon in 1972?|Gene Cernan|Harrison Schmitt|Alan Bean|Pete Conrad|Cernan commanded Apollo 17.
X|What is the boundary around a black hole called?|Event horizon|Photosphere|Roche limit|Heliopause|Nothing that crosses it can get back out.
X|How many bits are in an IPv6 address?|128|32|64|256|IPv4 addresses have only 32.
X|Which spacecraft flew past Pluto in 2015?|New Horizons|Voyager 2|Cassini|Juno|It carried some of the ashes of Pluto's discoverer, Clyde Tombaugh.`,
arts: `
E|Who wrote Romeo and Juliet?|William Shakespeare|Christopher Marlowe|Charles Dickens|Geoffrey Chaucer|The play is set in Verona.
E|Who painted the Mona Lisa?|Leonardo da Vinci|Michelangelo|Raphael|Botticelli|It hangs in the Louvre in Paris.
E|Which detective lives at 221B Baker Street?|Sherlock Holmes|Hercule Poirot|Miss Marple|Inspector Morse|Arthur Conan Doyle introduced him in 1887.
E|Which Dickens character asked for more?|Oliver Twist|David Copperfield|Pip|Tiny Tim|He was asking for more gruel in the workhouse.
E|Who wrote Charlie and the Chocolate Factory?|Roald Dahl|Enid Blyton|C. S. Lewis|Dr. Seuss|Dahl tasted chocolate for Cadbury as a schoolboy.
E|T|Vincent van Gogh painted Sunflowers.|He made several versions in Arles in 1888 and 1889.
E|F|Frankenstein is the name of the monster in Mary Shelley's novel.|Victor Frankenstein is the scientist. The creature has no name.
E|^|Number of books in the series|Harry Potter|7|The Lord of the Rings|3|books|Tolkien wrote The Lord of the Rings as a single work.
E|^|Lines in the poem|Limerick|5|Sonnet|14|lines|A limerick rhymes AABBA.
M|Which artist cut off part of his own ear?|Vincent van Gogh|Paul Gauguin|Claude Monet|Paul Cézanne|It followed a row with Gauguin in Arles.
M|Who wrote Nineteen Eighty-Four?|George Orwell|Aldous Huxley|H. G. Wells|Ray Bradbury|It gave us Big Brother and Room 101.
M|Whose ceiling did Michelangelo paint?|The Sistine Chapel's|Notre-Dame's|St Paul's Cathedral's|The Doge's Palace's|The work took about four years.
M|Which Brontë sister wrote Wuthering Heights?|Emily|Charlotte|Anne|Maria|It was her only novel.
M|T|Banksy's Girl with Balloon partly shredded itself at an auction.|It happened at Sotheby's in London in 2018.
M|T|Agatha Christie once disappeared for eleven days.|She was found at a hotel in Harrogate in 1926.
M|F|The Statue of David by Michelangelo is made of bronze.|It was carved from a single block of marble.
M|^|Year of publication|Pride and Prejudice|1813|Dracula|1897|year|Bram Stoker's novel came out at the end of Victoria's reign.
M|^|Height of the statue|Michelangelo's David|5|Christ the Redeemer|30|m, about|Christ the Redeemer has overlooked Rio since 1931.
H|Which movement was Salvador Dalí part of?|Surrealism|Impressionism|Cubism|Pop art|His melting clocks appear in The Persistence of Memory.
H|Who wrote One Hundred Years of Solitude?|Gabriel García Márquez|Jorge Luis Borges|Isabel Allende|Pablo Neruda|He won the Nobel Prize in Literature in 1982.
H|What is the name of the captain hunting Moby-Dick?|Ahab|Nemo|Hook|Flint|His ship is the Pequod.
H|In which city is the Uffizi Gallery?|Florence|Rome|Venice|Milan|It holds Botticelli's Birth of Venus.
H|Who painted The Night Watch?|Rembrandt|Vermeer|Rubens|Frans Hals|It is the star of Amsterdam's Rijksmuseum.
H|Which Shakespeare play features the line 'To be, or not to be'?|Hamlet|Macbeth|King Lear|Othello|It opens a speech by the prince in Act 3.
H|Who created the detective Hercule Poirot?|Agatha Christie|Dorothy L. Sayers|P. D. James|Raymond Chandler|The New York Times ran an obituary for Poirot in 1975.
X|Who painted Las Meninas?|Diego Velázquez|Francisco Goya|El Greco|Pablo Picasso|Picasso later painted dozens of variations on it.
X|Who wrote the Divine Comedy?|Dante Alighieri|Petrarch|Boccaccio|Virgil|Virgil appears in it as Dante's guide.
X|Which French author wrote In Search of Lost Time?|Marcel Proust|Gustave Flaubert|Émile Zola|Victor Hugo|A madeleine dipped in tea sets off its most famous memory.
X|Which architect is most closely linked with the Sagrada Família in Barcelona?|Antoni Gaudí|Le Corbusier|Santiago Calatrava|Oscar Niemeyer|He took over in 1883. Building work was still going on in 2026.
X|What is the painting technique of heavy light and dark contrast called?|Chiaroscuro|Sfumato|Impasto|Trompe l'oeil|Caravaggio was one of its great masters.` };

const DIFF = { E: 'easy', M: 'medium', H: 'hard', X: 'expert' };
const parse = (cat, line) => {
  const f = line.split('|'), diff = DIFF[f[0]];
  let h = 5381; for (const c of f.slice(1, -1).join()) h = (h * 33 ^ c.charCodeAt(0)) >>> 0;
  const q = { id: cat.slice(0, 2) + h.toString(36), cat, diff, why: f.at(-1) };
  if (f[1] === 'T' || f[1] === 'F') return { ...q, fmt: 'tf', text: f[2], opts: [{ t: 'True', ok: f[1] === 'T' }, { t: 'False', ok: f[1] === 'F' }] };
  if (f[1] === '^') { const up = +f[6] > +f[4];
    return { ...q, fmt: 'hl', text: `${f[2]}: ${f[3]} and ${f[5]}`, hl: { metric: f[2], a: f[3], av: +f[4], b: f[5], bv: +f[6], unit: f[7] },
      opts: [{ t: 'Higher', ok: up }, { t: 'Lower', ok: !up }] }; }
  return { ...q, fmt: 'mc', text: f[1], opts: f.slice(2, 6).map((t, i) => ({ t, ok: !i })) };
};
export const BANK = Object.entries(RAW).flatMap(([c, t]) => t.trim().split('\n').map(l => parse(c, l)));

// Questions checked against an independent source on 30 December 2026: [source, link, how the question starts].
// Everything not listed here is still unverified.
const CHECKED = [
  ["NASA planetary fact sheet", "https://nssdc.gsfc.nasa.gov/planetary/factsheet/", ["Jupiter is the largest planet", "Known moons", "Which planet spins on its side", "Venus takes longer", "Diameter at the equator", "Which planet has the shortest day"]],
  ["Wikipedia, Space Race", "https://en.wikipedia.org/wiki/Space_Race", ["Who was the first human in space", "Year of launch or landing", "Which dog was the first animal to orbit"]],
  ["Wikipedia, science misconceptions", "https://en.wikipedia.org/wiki/List_of_common_misconceptions_about_science,_technology,_and_mathematics", ["The Great Wall of China is easily seen", "Bulls are enraged"]],
  ["Wikipedia, chemical elements", "https://en.wikipedia.org/wiki/List_of_chemical_elements", ["What is the chemical symbol for gold", "Which element has the chemical symbol W", "Atomic number", "Melting point", "Which metal is liquid", "Which is the lightest metal"]],
  ["Cleveland Clinic", "https://health.clevelandclinic.org/how-many-bones-does-a-baby-have", ["Bones in the body"]],
  ["Wikipedia, FIFA World Cup", "https://en.wikipedia.org/wiki/FIFA_World_Cup", ["Which country won the 1966", "Brazil played at every men", "Which country won the first football World Cup"]],
  ["National Football Museum", "https://nationalfootballmuseum.com/?p=51707", ["Who scored a hat-trick in the 1966"]],
  ["Wikipedia, Summer Olympic Games", "https://en.wikipedia.org/wiki/Summer_Olympic_Games", ["Which city hosted the 2012", "In which city were the first modern Olympics"]],
  ["Wikipedia, Netball", "https://en.wikipedia.org/wiki/Netball", ["Players on court or pitch"]],
  ["Rugby World", "https://www.rugbyworld.com/?p=136012", ["Points for the score"]],
  ["Wikipedia, animal names", "https://en.wikipedia.org/wiki/List_of_animal_names", ["What do you call a baby kangaroo", "What is a group of lions", "What is a female fox", "A 'murmuration'", "What is a group of owls"]],
  ["Taylor and Wedel, arXiv", "https://arxiv.org/pdf/1209.5439", ["Neck bones"]],
  ["Guinness World Records", "https://www.guinnessworldrecords.com/world-records/77983-densest-fur", ["Which mammal has the densest fur"]],
  ["Wikipedia, time zones", "https://en.wikipedia.org/wiki/List_of_time_zones_by_country", ["Counting overseas territories"]],
  ["NOAA", "https://coast.noaa.gov/data/docs/states/shorelines.pdf", ["Which US state has the longest coastline"]],
  ["Wikipedia, arts misconceptions", "https://en.wikipedia.org/wiki/List_of_common_misconceptions_about_arts_and_culture", ["Frankenstein is the name", "Which composer went on writing"]],
  ["National Geographic", "https://www.nationalgeographic.com/culture/article/sagrada-familia-barcelona-tower-complete", ["Which architect is most closely"]],
  ["Wikipedia, Best Picture", "https://en.wikipedia.org/wiki/Academy_Award_for_Best_Picture", ["Which film was the first to win"]],
  ["Wikipedia, English monarchs", "https://en.wikipedia.org/wiki/List_of_English_monarchs", ["Henry VIII had six wives"]],
  ["Wikipedia, The Big Read", "https://en.wikipedia.org/wiki/The_Big_Read", ["Which Brontë sister wrote", "Who wrote Nineteen Eighty-Four", "Who wrote Charlie and the", "Who wrote One Hundred Years"]],
  ["Wikipedia, Western painting", "https://en.wikipedia.org/wiki/Western_painting", ["Who painted Las Meninas", "Whose ceiling did Michelangelo", "What is the painting technique"]],
  ["Wikipedia, best-selling albums", "https://en.wikipedia.org/wiki/List_of_best-selling_albums", ["Year of release: Thriller", "Which band released the album Rumours"]],
  ["Wikipedia, Nobel Prize in Physics", "https://en.wikipedia.org/wiki/List_of_Nobel_laureates_in_Physics", ["Which particle did James Chadwick"]],
  ["Wikipedia, national capitals", "https://en.wikipedia.org/wiki/List_of_national_capitals", ["What is the capital of Australia", "What is the capital of Canada", "What is the capital of Kazakhstan", "What is the capital of the Maldives", "Ouagadougou is the capital"]],
  ["Wikipedia, landlocked countries", "https://en.wikipedia.org/wiki/Landlocked_country", ["Which two countries in the world are doubly", "Which country is completely surrounded"]],
  ["Wikipedia, largest animals", "https://en.wikipedia.org/wiki/Largest_and_heaviest_animals", ["What is the largest animal ever", "What is the largest living lizard"]],
  ["Wikipedia, pasta", "https://en.wikipedia.org/wiki/List_of_pasta", ["Which pasta's name means"]],
  ["Wikipedia, Academy Award records", "https://en.wikipedia.org/wiki/List_of_Academy_Award_records", ["Which actor played the Joker"]],
  ["Wikipedia, Eurovision winners", "https://en.wikipedia.org/wiki/List_of_Eurovision_Song_Contest_winners", ["Which Swedish group won"]],
  ["Wikipedia, Candy making", "https://en.wikipedia.org/wiki/Candy_making", ["Boiling stage for sugar"]],
  ["Wikipedia, Snooker", "https://en.wikipedia.org/wiki/Snooker", ["A snooker table has eight", "What is the maximum break"]],
  ["Wikipedia, Grand National", "https://en.wikipedia.org/wiki/Grand_National", ["Which horse won the Grand National"]],
  ["Wikipedia, Apollo program", "https://en.wikipedia.org/wiki/Apollo_program", ["Who was the first person to walk on the Moon"]],
  ["Wikipedia, mountain peaks", "https://en.wikipedia.org/wiki/List_of_mountain_peaks_by_prominence", ["Height of the mountain: Kilimanjaro"]],
  ["Wikipedia, 100 metres at the Olympics", "https://en.wikipedia.org/wiki/100_metres_at_the_Olympics", ["Who won the men's 100 metres"]],
  ["Wikipedia, English history timeline", "https://en.wikipedia.org/wiki/Timeline_of_English_history", ["Year it happened: Battle of Hastings", "Year it happened: Gunpowder Plot", "The Great Fire of London", "Which queen reigned over Britain", "Who was the English king at the Battle of Agincourt"]],
  ["Wikipedia, Byzantine Empire", "https://en.wikipedia.org/wiki/Byzantine_Empire", ["Which city was the capital of the Byzantine", "Year it fell"]],
  ["Wikipedia, Pacific Ocean", "https://en.wikipedia.org/wiki/Pacific_Ocean", ["Which is the largest ocean"]],
  ["Wikipedia, River Thames", "https://en.wikipedia.org/wiki/River_Thames", ["Which river runs through central London"]],
  ["Wikipedia, Sahara", "https://en.wikipedia.org/wiki/Sahara", ["Which desert covers much"]],
  ["Wikipedia, Great Barrier Reef", "https://en.wikipedia.org/wiki/Great_Barrier_Reef", ["The Great Barrier Reef lies"]],
  ["Wikipedia, List of countries and territories by number of land borders", "https://en.wikipedia.org/wiki/List_of_countries_and_territories_by_number_of_land_borders", ["Land borders with other", "Brazil shares a border"]],
  ["Wikipedia, Hispaniola", "https://en.wikipedia.org/wiki/Hispaniola", ["Which two countries share the island"]],
  ["Wikipedia, Strait of Gibraltar", "https://en.wikipedia.org/wiki/Strait_of_Gibraltar", ["Which strait separates Spain"]],
  ["Wikipedia, Istanbul", "https://en.wikipedia.org/wiki/Istanbul", ["Which city stands on both"]],
  ["Wikipedia, Dead Sea", "https://en.wikipedia.org/wiki/Dead_Sea", ["The Dead Sea is part"]],
  ["Wikipedia, Lake Titicaca", "https://en.wikipedia.org/wiki/Lake_Titicaca", ["Lake Titicaca lies"]],
  ["Wikipedia, List of islands in the Mediterranean", "https://en.wikipedia.org/wiki/List_of_islands_in_the_Mediterranean", ["Which is the largest island in the Med"]],
  ["Wikipedia, Petra", "https://en.wikipedia.org/wiki/Petra", ["The ancient city of Petra"]],
  ["Wikipedia, Atacama Desert", "https://en.wikipedia.org/wiki/Atacama_Desert", ["In which country is the Atacama"]],
  ["Wikipedia, Tigris", "https://en.wikipedia.org/wiki/Tigris", ["Which river flows through Baghdad"]],
  ["Wikipedia, World War II", "https://en.wikipedia.org/wiki/World_War_II", ["In which year did the Second World War end"]],
  ["Wikipedia, World War I", "https://en.wikipedia.org/wiki/World_War_I", ["Year it began: First World War", "Which treaty formally ended"]],
  ["Wikipedia, French Revolution", "https://en.wikipedia.org/wiki/French_Revolution", ["Which prison was stormed"]],
  ["Wikipedia, Berlin Wall", "https://en.wikipedia.org/wiki/Berlin_Wall", ["Which wall came down"]],
  ["Wikipedia, George Washington", "https://en.wikipedia.org/wiki/George_Washington", ["Who was the first President"]],
  ["Wikipedia, Titanic", "https://en.wikipedia.org/wiki/Titanic", ["Which ship sank on its maiden"]],
  ["Wikipedia, Rosetta Stone", "https://en.wikipedia.org/wiki/Rosetta_Stone", ["The Rosetta Stone helped"]],
  ["Wikipedia, Mount Vesuvius", "https://en.wikipedia.org/wiki/Mount_Vesuvius", ["Which volcano buried"]],
  ["Wikipedia, Battle of Trafalgar", "https://en.wikipedia.org/wiki/Battle_of_Trafalgar", ["Nelson was killed"]],
  ["Wikipedia, Battle of Waterloo", "https://en.wikipedia.org/wiki/Battle_of_Waterloo", ["Napoleon was finally defeated"]],
  ["Wikipedia, Nicholas II", "https://en.wikipedia.org/wiki/Nicholas_II", ["Who was the last Tsar"]],
  ["Wikipedia, Exhumation and reburial of Richard III of England", "https://en.wikipedia.org/wiki/Exhumation_and_reburial_of_Richard_III_of_England", ["Which English king was found"]],
  ["Wikipedia, Machu Picchu", "https://en.wikipedia.org/wiki/Machu_Picchu", ["Which civilisation built"]],
  ["Wikipedia, Cuban Missile Crisis", "https://en.wikipedia.org/wiki/Cuban_Missile_Crisis", ["Who led the Soviet Union"]],
  ["Wikipedia, Thirty Years' War", "https://en.wikipedia.org/wiki/Thirty_Years%27_War", ["The Peace of Westphalia ended", "The Defenestration of 1618"]],
  ["Wikipedia, Hannibal", "https://en.wikipedia.org/wiki/Hannibal", ["Which Carthaginian general"]],
  ["Wikipedia, Kublai Khan", "https://en.wikipedia.org/wiki/Kublai_Khan", ["Which Mongol ruler"]],
  ["Wikipedia, Margaret Thatcher", "https://en.wikipedia.org/wiki/Margaret_Thatcher", ["Who was the UK's first female"]],
  ["Wikipedia, Cleopatra", "https://en.wikipedia.org/wiki/Cleopatra", ["Cleopatra lived closer"]],
  ["Wikipedia, University of Oxford", "https://en.wikipedia.org/wiki/University_of_Oxford", ["Oxford University was teaching"]],
  ["Wikipedia, Photosynthesis", "https://en.wikipedia.org/wiki/Photosynthesis", ["Which gas do plants take in"]],
  ["Wikipedia, Speed of sound", "https://en.wikipedia.org/wiki/Speed_of_sound", ["Sound travels faster in water"]],
  ["Wikipedia, Human skeleton", "https://en.wikipedia.org/wiki/Human_skeleton", ["Humans normally have 24 pairs"]],
  ["Wikipedia, Diamond", "https://en.wikipedia.org/wiki/Diamond", ["What is the hardest natural mineral", "Diamonds are made of silicon"]],
  ["Wikipedia, Mitochondrion", "https://en.wikipedia.org/wiki/Mitochondrion", ["Which part of the cell"]],
  ["Wikipedia, Alexander Fleming", "https://en.wikipedia.org/wiki/Alexander_Fleming", ["Who discovered penicillin"]],
  ["Wikipedia, Atmosphere of Earth", "https://en.wikipedia.org/wiki/Atmosphere_of_Earth", ["What is the most abundant gas"]],
  ["Wikipedia, Venus flytrap", "https://en.wikipedia.org/wiki/Venus_flytrap", ["Venus fly traps get all"]],
  ["Wikipedia, Ethanol", "https://en.wikipedia.org/wiki/Ethanol", ["Boiling point at sea level"]],
  ["Wikipedia, Blood type", "https://en.wikipedia.org/wiki/Blood_type", ["Which blood type is known"]],
  ["Wikipedia, Richter scale", "https://en.wikipedia.org/wiki/Richter_scale", ["What does the Richter scale"]],
  ["Wikipedia, Vitamin D", "https://en.wikipedia.org/wiki/Vitamin_D", ["Which vitamin does skin make"]],
  ["Wikipedia, Periodic table", "https://en.wikipedia.org/wiki/Periodic_table", ["Who published the first widely"]],
  ["Wikipedia, Farad", "https://en.wikipedia.org/wiki/Farad", ["What is the SI unit of electrical"]],
  ["Wikipedia, Uncertainty principle", "https://en.wikipedia.org/wiki/Uncertainty_principle", ["Who gave his name to the uncertainty"]],
  ["Wikipedia, Absolute zero", "https://en.wikipedia.org/wiki/Absolute_zero", ["Absolute zero is roughly"]],
  ["Wikipedia, Mars", "https://en.wikipedia.org/wiki/Mars", ["Which planet is known as the Red"]],
  ["Wikipedia, Ada Lovelace", "https://en.wikipedia.org/wiki/Ada_Lovelace", ["Who is often called the first computer"]],
  ["Wikipedia, Bluetooth", "https://en.wikipedia.org/wiki/Bluetooth", ["Bluetooth is named after"]],
  ["Wikipedia, New Horizons", "https://en.wikipedia.org/wiki/New_Horizons", ["Which spacecraft flew past Pluto"]],
  ["Wikipedia, Arthropod leg", "https://en.wikipedia.org/wiki/Arthropod_leg", ["How many legs does a spider"]],
  ["Wikipedia, Fawlty Towers", "https://en.wikipedia.org/wiki/Fawlty_Towers", ["In Fawlty Towers, where"]],
  ["Wikipedia, Citizen Kane", "https://en.wikipedia.org/wiki/Citizen_Kane", ["In Citizen Kane, what"]],
  ["Wikipedia, Enigma Variations", "https://en.wikipedia.org/wiki/Enigma_Variations", ["Who composed the Enigma"]],
  ["Wikipedia, Saffron", "https://en.wikipedia.org/wiki/Saffron", ["Which spice comes from"]],
  ["Wikipedia, Champagne", "https://en.wikipedia.org/wiki/Champagne", ["Champagne can be made anywhere"]],
  ["Wikipedia, Roquefort", "https://en.wikipedia.org/wiki/Roquefort", ["Roquefort cheese is made"]],
  ["Wikipedia, Don Bradman", "https://en.wikipedia.org/wiki/Don_Bradman", ["What was Don Bradman"]],
  ["Wikipedia, Fencing", "https://en.wikipedia.org/wiki/Fencing", ["In fencing, which weapon"]],
  ["Wikipedia, Ryder Cup", "https://en.wikipedia.org/wiki/Ryder_Cup", ["The Ryder Cup is contested"]],
  ["Wikipedia, Tour de France", "https://en.wikipedia.org/wiki/Tour_de_France", ["The Tour de France leader"]],
  ["Wikipedia, Anfield", "https://en.wikipedia.org/wiki/Anfield", ["Which football club plays home matches at Anfield"]],
  ["Wikipedia, Marathon", "https://en.wikipedia.org/wiki/Marathon", ["A marathon is just over"]],
  ["Wikipedia, Uffizi", "https://en.wikipedia.org/wiki/Uffizi", ["In which city is the Uffizi"]],
  ["Wikipedia, The Night Watch", "https://en.wikipedia.org/wiki/The_Night_Watch", ["Who painted The Night Watch"]],
  ["Wikipedia, Agatha Christie", "https://en.wikipedia.org/wiki/Agatha_Christie", ["Agatha Christie once disappeared", "Who created the detective Hercule"]],
  ["Wikipedia, David (Michelangelo)", "https://en.wikipedia.org/wiki/David_(Michelangelo)", ["The Statue of David"]],
  ["Wikipedia, Christ the Redeemer (statue)", "https://en.wikipedia.org/wiki/Christ_the_Redeemer_(statue)", ["Height of the statue"]],
  ["Wikipedia, Girl with Balloon", "https://en.wikipedia.org/wiki/Girl_with_Balloon", ["Banksy's Girl with"]]];
for (const [src, url, starts] of CHECKED) for (const t of starts) for (const q of BANK) if (q.text.startsWith(t)) Object.assign(q, { src, url });

// News round. Same formats, then |source|link|date reported|last day to show it.
// Expired questions drop out by themselves, so refresh this list rather than letting it run dry.
const NEWS_RAW = `
E|Which country won the 2026 men's football World Cup?|Spain|Argentina|France|England|Spain beat Argentina 1–0 in the final for their second title.|NBC|https://www.nbcboston.com/world-cup/spain-argentina-final-messi-yamal-score/|2026-07-19|2027-03-31
E|Which country won the 2026 Eurovision Song Contest?|Bulgaria|Israel|Romania|Austria|It was Bulgaria's first win.|News On AIR|https://newsonair.gov.in/bulgaria-win-eurovision-song-contest-2026-in-vienna-austria/|2026-05-17|2027-03-31
E|Who won BBC Sports Personality of the Year for 2026?|Harry Kane|Jude Bellingham|Rory McIlroy|Amy Hunt|Kane also won the Ballon d'Or that year.|ESPN|https://www.espn.com/soccer/story/_/id/50770391/harry-kane-bbc-spoty-2026|2026-12-13|2027-03-31
E|Which country won the most golds at the 2026 Winter Olympics?|Norway|United States|Italy|Germany|Norway's 18 golds were a record for one Winter Games.|CBS News|https://www.cbsnews.com/news/olympic-medal-count-2026-winter-games|2026-02-22|2027-03-31
E|Which Caribbean country did the US military strike in late December 2026?|Cuba|Haiti|Jamaica|Dominican Republic|The US president called Cuban weapons a threat. The UN chief and some US allies condemned the strike.|Yahoo News|https://www.yahoo.com/news/world/articles/latest-news-bulletin-december-29th-170026003.html|2026-12-29|2027-01-31
E|F|The Artemis II astronauts landed on the Moon in 2026.|They flew around it and came home. They did not land.|Pittsburgh Post-Gazette|https://www.post-gazette.com/news/science/2026/04/10/artemis-ii-splashdown-pacific-ocean/stories/202604100043|2026-04-10|2027-03-31
E|T|England finished third at the 2026 men's World Cup.|They beat France 6–4 in the third-place play-off.|allAfrica|https://allafrica.com/stories/202607210766.html|2026-07-21|2027-03-31
E|^|Goals at the 2026 World Cup|Lionel Messi|8|Kylian Mbappé|10|goals|Mbappé became the first player to win the Golden Boot twice.|Sky Sports|https://www.skysports.com/football/news/11095/13564837|2026-07-20|2027-03-31
M|Who won the 2026 Formula 1 drivers' title?|Kimi Antonelli|Max Verstappen|George Russell|Lando Norris|It was only his second season in Formula 1.|Crash.net|https://www.crash.net/f1/results/1112212/1/formula-1-2026-final-world-championship-standings|2026-12-06|2027-03-31
M|Which country hosted the COP31 climate conference in November 2026?|Turkey|Australia|Brazil|Egypt|It was held in the city of Antalya.|United Nations|https://www.un.org/en/climatechange/cop31|2026-11-22|2027-03-31
M|Who scored the winning goal in the 2026 World Cup final?|Ferran Torres|Mikel Merino|Lamine Yamal|Rodri|He scored in the 106th minute, in extra time.|NBC|https://www.nbcboston.com/world-cup/spain-argentina-final-messi-yamal-score/|2026-07-19|2027-03-31
M|Which Nordic country did a Russian missile cross into in December 2026?|Finland|Norway|Sweden|Denmark|Russia's president blamed a technical malfunction.|NPR|https://www.npr.org/sections/world/|2026-12-29|2027-01-31
M|What was Oxford's Word of the Year for 2026?|Slopaganda|Doomerism|Microdrama|Post-literate|It means low-quality propaganda made with AI.|Wisevoter|https://wisevoter.com/world/2026/12/08/dictionaries-name-2026-words-of-the-year|2026-12-08|2027-03-31
M|Which film won Best Picture at the 98th Academy Awards?|One Battle After Another|Sinners|Hamnet|Marty Supreme|Sinners had gone in with a record 16 nominations.|Wikipedia|https://en.wikipedia.org/wiki/Academy_Award_for_Best_Picture|2026-03-15|2027-03-10
M|What was the title of the song that won Eurovision 2026?|Bangaranga|Michelle|Choke Me|Wasted Love|Dara performed it for Bulgaria.|PBS|https://www.pbs.org/newshour/arts/bulgaria-wins-the-70th-eurovision-song-contest-with-bangaranga|2026-05-16|2027-03-31
M|T|The Artemis II crew travelled further from Earth than any humans before them.|They broke a record set by Apollo 13 in 1970.|NASA|https://www.nasa.gov/news-release/nasa-welcomes-record-setting-artemis-ii-moonfarers-back-to-earth/|2026-04-10|2027-03-31
M|F|COP31 ended with every country agreeing its main climate deal.|It closed two days late with no consensus on an overall outcome.|United Nations|https://www.un.org/en/climatechange/cop31|2026-11-22|2027-03-31
M|^|Medals at the 2026 Winter Olympics|Norway|41|United States|33|medals|Norway's total was also a record.|NBC Olympics|https://www.nbcolympics.com/post/329001|2026-02-22|2027-03-31
H|Who was appointed caretaker UN Secretary-General in December 2026?|Catherine Pollard|Rebeca Grynspan|Amina Mohammed|Michelle Bachelet|Her two-month term was set to begin on 1 January 2027.|UN News|https://news.un.org/en/story/2026/12/1169065|2026-12-23|2027-02-28
H|Who won the 2026 Nobel Prize in Literature?|Anne Carson|Margaret Atwood|Han Kang|László Krasznahorkai|The Canadian writer draws heavily on the classical world.|The New Times|https://www.newtimes.co.rw/article/39778/news/international/who-are-the-nobel-prize-winners-of-2026/amp|2026-10-18|2027-03-31
H|Who won the 2026 Nobel Peace Prize?|Navi Pillay|Malala Yousafzai|Graça Machel|Mary Robinson|She is a South African jurist and former international judge.|The New Times|https://www.newtimes.co.rw/article/39778/news/international/who-are-the-nobel-prize-winners-of-2026/amp|2026-10-18|2027-03-31
H|Who won the 2026 Booker Prize with The End of Everything?|M. John Harrison|David Szalay|Ian McEwan|Kiran Desai|He was 81 and known for science fiction.|The Booker Prizes|https://thebookerprizes.com/booker-prize|2026-11-09|2027-03-31
H|Who commanded the Artemis II mission around the Moon?|Reid Wiseman|Victor Glover|Christina Koch|Jeremy Hansen|All four of these astronauts were on board.|NASA|https://www.nasa.gov/?p=983177|2026-04-10|2027-03-31
H|Who won the Golden Ball for best player at the 2026 World Cup?|Rodri|Kylian Mbappé|Lionel Messi|Jude Bellingham|He plays in midfield for Spain.|allAfrica|https://allafrica.com/stories/202607210766.html|2026-07-21|2027-03-31
X|The 2026 Nobel Prize in Physics honoured the detection of which particles from space?|Neutrinos|Muons|Positrons|Gravitons|The IceCube observatory at the South Pole found them.|Muslim Network TV|https://www.muslimnetwork.tv/nobel-prizes-honor-advances-in-science-literature-and-justice/|2026-10-06|2027-03-31
X|In 2026 Kimi Antonelli became the first Italian F1 champion since which year?|1953|1964|1979|1988|He won ten races for Mercedes.|Crash.net|https://www.crash.net/f1/results/1112212/1/formula-1-2026-final-world-championship-standings|2026-12-06|2027-03-31`;
export const NEWS = NEWS_RAW.trim().split('\n').map(l => { const f = l.split('|'), [src, url, date, until] = f.splice(-4); return { ...parse('news', f.join('|')), src, url, date, until }; });
