// Show data. To add a show, copy a line in SHOWS and change it.
// days: [date, opens, closes] in 24h BC time; leave the times out if they aren't announced.
// src: "organizer" = seen on the organizer's own page/poster/ticket page, "directory" = third-party listing only,
//      "vendor" = on the schedule of a shop that has a table there, not yet seen from the organizer.
// A show that runs on several separate days a month at one venue gets one entry per month, with all its days listed.
// MAJOR: names of the big events (about 200 tables or more, or a large multi-day convention). They get a "Major show" label.
const MAJOR = ["HobbyCon", "Collecttopia", "Vancity Card Show", "Mega Miraj", "Western Canada Card Convention"];
const CHECKED = "2026-12-31";
const VENUES = {
  casino:   ["Grand Villa Casino Conference Centre", "4331 Dominion St", "Burnaby"],
  bonsor:   ["Bonsor Recreation Centre", "6550 Bonsor Ave", "Burnaby"],
  oval:     ["Richmond Olympic Oval", "6111 River Rd", "Richmond"],
  exec:     ["Executive Hotel Vancouver Airport", "7311 Westminster Hwy", "Richmond"],
  scottish: ["The Scottish Cultural Centre", "8886 Hudson St", "Vancouver"],
  hellenic: ["Hellenic Community Centre", "4500 Arbutus St", "Vancouver"],
  lasalle:  ["LaSalle College", "2808 Bradfield Court", "Vancouver"],
  croatian: ["Croatian Cultural Centre", "3250 Commercial Dr", "Vancouver"],
  ubc:      ["Robert Lee Centre, UBC", "6133 University Blvd", "Vancouver"],
  flea:     ["Vancouver Flea Market", "703 Terminal Ave", "Vancouver"],
  round:    ["Roundhouse Community Centre", "181 Roundhouse Mews", "Vancouver"],
  killarney:["Killarney Community Centre", "6260 Killarney St", "Vancouver"],
  pipe:     ["The Pipe Shop at The Shipyards", "115 Victory Ship Way", "North Vancouver"],
  aria:     ["Aria Banquet & Convention Centre", "12350 Pattullo Pl", "Surrey"],
  sheraton: ["Sheraton Guildford Hotel", "15269 104 Ave", "Surrey"],
  ukr:      ["Ukrainian Cultural Centre", "3277 Douglas St", "Victoria"],
  nest:     ["The Nest Sports", "4920 Canoe Pass Way", "Tsawwassen"],
  lec:      ["Langley Events Centre", "7888 200 St", "Langley"],
  siteb:    ["Site B Community Centre", "3012 Murray St", "Port Moody"],
  nikkei:   ["Nikkei National Museum & Cultural Centre", "6688 Southoaks Cres", "Burnaby"],
  fraser:   ["Fraserview Banquet Hall", "8240 Fraser St", "Vancouver"],
  canada:   ["Canada Place", "999 Canada Place", "Vancouver"],
  vcc:      ["Vancouver Convention Centre", "1055 Canada Place", "Vancouver"],
  capri:    ["Coast Capri Hotel", "1171 Harvey Ave", "Kelowna"],
  squamish: ["Roundhouse Martial Arts & Fitness, 2nd floor", "38147 Cleveland Ave", "Squamish"],
  winspear: ["Mary Winspear Centre", "2243 Beacon Ave", "Sidney"],
};
const T = "Pokémon & TCG", S = "Sports";
const SHOWS = [];
const add = (name, venue, days, price, types, src, url, note = "") => SHOWS.push({ name, venue, days, price, types, src, url, note });

add("The Vault Card Show", "oval", [["2027-01-02", "11:00", "18:00"], ["2027-01-03", "11:00", "17:00"]], "$10 a day", [T, S], "organizer", "https://www.tickettailor.com/events/thevaultcardshow/2444274", "Weekend pass $15, online only. GST extra. Kids 10 and under free with an adult.");
for (const d of ["2027-01-02", "2027-04-03", "2027-06-05", "2027-07-10"])
  add("Chonky Card Show", "scottish", [[d, "11:00", "17:00"]], "Free", [T, S], "organizer", "https://chonkycard.com/", d === "2027-01-02" ? "Some listings give the Hellenic Centre; the organizer says Scottish Centre." : "");
add("Chonky Card Show", "hellenic", [["2027-03-06", "11:00", "17:00"]], "Free", [T, S], "organizer", "https://www.ontreasure.com/events/chonky-card-show-march-6th-03062027", "At the Hellenic Centre, not the Scottish Centre. The date is on the organizer's ticket page but not its home page yet. Free parking.");
for (const [d, a, b] of [["2027-01-09", "12:00", "18:00"], ["2027-03-27", "12:00", "18:00"], ["2027-05-22"], ["2027-07-17"]])
  add("West Van Card Show: Shipyards", "pipe", [a ? [d, a, b] : [d]], "$10 cash, $11 card", [T, S], "organizer", "https://westvancardshow.com/shipyards/", "Kids 7 and under free with an adult." + (d === "2027-03-27" ? " One directory says March 12; the organizer says March 27." : ""));
for (const d of ["2027-01-16", "2027-02-13", "2027-03-13", "2027-04-13", "2027-05-15"])
  add("West Van Card Show: UBC", "ubc", [[d, "10:30", "15:30"]], "$10 cash, $11 card", [T, S], "organizer", "https://westvancardshow.com/ubc/", "Kids 7 and under free with an adult." + (d === "2027-04-13" ? " The organizer lists this date, but it's a Tuesday, so it could be a typo. Check first." : ""));
for (const d of ["2027-01-10", "2027-02-07"])
  add("Metro Vancouver Card Show", "croatian", [[d, "11:00", "17:00"]], "$15 online plus fees, $20 at the door", [T, S], "organizer", "https://bossashows.com/metro-vancouver-card-show/", "Kids 9 and under free. Free parking. The poster says it closes at 5 pm; the ticket page says 4 pm.");
add("Cards for Care charity show", "aria", [["2027-01-10", "11:00", "18:00"]], "Free", [T, S], "organizer", "https://www.vwcc.ca/", "Charity raffle and grading booths.");
for (const d of ["2027-01-17", "2027-03-14"])
  add("Guildford Card Show", "sheraton", [[d, "11:00", "17:00"]], "Free or $5, alternates monthly", [T], "organizer", "https://metamiraj.com/our-shows/", "Kids 10 and under free. The organizer's home page says entry is free.");
for (const d of ["2027-01-24", "2027-02-21"])
  add("Burnaby Card Show", "bonsor", [[d, "10:00", "16:00"]], "$15 online plus fees, $20 at the door", [T, S], "organizer", "https://bossashows.com/bossa-productions-burnaby-card-show/", "Second floor. Free parking.");
add("Mega Miraj", "aria", [["2027-02-06", "11:00", "18:00"], ["2027-02-07", "11:00", "18:00"]], "Free", [T, S], "organizer", "https://metamiraj.com/megamiraj/", "Paid VIP tickets get in at 10 am. Closing time comes from a directory.");
add("PokeAnime Vancouver", "exec", [["2027-02-20", "10:00", "17:00"]], "$20", [T], "organizer", "https://www.eventbrite.com/e/pokekon-fest-all-pokemon-show-vancouver-british-columbia-tickets-1999370936292", "Formerly PokeKon-Fest. Pokémon and anime. One child 11 and under free with each adult ticket; extra children $10.");
add("The Vault Card Show", "flea", [["2027-02-21", "11:00", "17:00"]], "", [T, S], "organizer", "https://www.thevaultcardshow.ca/", "VIP entry at 10:30 am. Ticket prices not announced yet.");
add("The Vault Card Show", "round", [["2027-03-21", "11:00", "17:00"]], "", [T, S], "organizer", "https://www.thevaultcardshow.ca/", "VIP entry at 10:30 am. Ticket prices not announced yet.");
add("Okanagan Collectors Fest", "capri", [["2027-02-20", "09:00", "16:00"], ["2027-02-21", "09:00", "16:00"]], "Free", [T, S], "organizer", "https://www.vaultedgems.com/show");
add("HobbyCon", "nest", [["2027-02-26", "16:00", "20:00"], ["2027-02-27", "10:00", "18:00"], ["2027-02-28", "10:00", "16:00"]], "Free", [T], "organizer", "https://hobbyconevents.com/events-schedule", "Free parking.");
for (const [d, a, b] of [["2027-02-21", "11:00", "17:00"], ["2027-03-21", "11:00", "17:00"], ["2027-04-18"], ["2027-05-22", "11:00", "17:00"]])
  add("NextGen Card Show", "siteb", [a ? [d, a, b] : [d]], "$5", [T], "organizer", "https://www.nextgencardshow.ca/buy-tickets", "Tickets aren't on sale yet. Kids 10 and under free with an adult." + (d === "2027-04-18" ? " The organizer lists this date on its ticket page but not its home page, and hours aren't posted yet." : " 75+ vendors."));
for (const days of [["2027-01-16"], ["2027-03-06", "2027-03-07"]])
  add("Side Quest Card Show", "lasalle", days.map(d => [d, "10:00", "17:00"]), "Free", [T], "organizer", "https://www.sidequestcardshow.com/shows/", "No ticket needed.");
for (const [d, v] of [["2027-01-30", "nikkei"], ["2027-02-20", "fraser"], ["2027-04-10", "nikkei"]])
  add("Side Quest Card Show", v, [[d, "10:00", "17:00"]], "", [T], "organizer", "https://www.sidequestcardshow.com/shows/", "Raffle at 3 pm. Ticket prices not announced yet.");
add("Western Canada Card Convention", "lec", [["2027-04-09"], ["2027-04-10"], ["2027-04-11"]], "", [T, S], "organizer", "https://bossashows.com/", "400 tables. Hours and ticket prices not announced yet.");
add("Collecttopia", "canada", [["2027-06-25", "14:00", "20:00"], ["2027-06-26", "10:00", "20:00"], ["2027-06-27", "10:00", "20:00"]], "$30 a day, $75 for all three days", [T], "organizer", "https://www.collecttopia.ca/ticketing", "Over 500 vendor tables, panels and creator meet and greets. Ages 7 to 12 pay $30 for the weekend. Kids 6 and under free with an adult.");
add("Vancity Card Show", "vcc", [["2027-09-10", "14:00", "20:00"], ["2027-09-11", "10:00", "18:00"], ["2027-09-12", "10:00", "17:00"]], "", [T, S], "directory", "https://cardshows.gg/events/vancity-card-show-vancouver-2027-09-10", "The organizer's site still shows 2026, so treat these dates and hours as tentative.");
add("The Killarney Card Show", "killarney", [["2027-04-04", "11:00", "17:00"]], "Free", [T], "directory", "https://cardshows.gg/events/the-killarney-card-show-vancouver-2027-04-04", "In the gymnasium.");
add("Sea to Sky Pokemon Card Show", "squamish", [["2027-01-09", "12:00", "15:00"]], "Free", [T], "directory", "https://canadacardshows.com/shows/sea-to-sky-pokemon-card-show-squamish/", "About 50 vendor tables. Free parking.");
// Coastal's dates, hours and free entry are all on the organizer's 2027 poster (the Facebook link).
const COASTAL = "https://www.facebook.com/photo/?fbid=122138895099339562&set=a.122096079063339562";
for (const days of [
  ["2027-01-09", "2027-01-17", "2027-01-23"],
  ["2027-02-06", "2027-02-14", "2027-02-21", "2027-02-27"],
  ["2027-03-06", "2027-03-07", "2027-03-21", "2027-03-27"],
  ["2027-04-04", "2027-04-10", "2027-04-18", "2027-04-24"],
]) add("Coastal Collector's Market", "ukr", days.map(d => [d, "10:00", "15:00"]), "Free", [T, S], "organizer", COASTAL, "Also comics and toys.");
for (const d of ["2027-01-31", "2027-07-18", "2027-11-14"])
  add("Coastal Collector's Market", "winspear", [[d, "10:00", "16:00"]], "Free", [T, S], "organizer", COASTAL, "Also comics and toys.");
