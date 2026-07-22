import { Objection } from '@/types';

export const initialObjections: Objection[] = [
  {
    "id": "1",
    "text": "Price is too high.",
    "category": "Price",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "1-1",
        "text": "Totally understand. Most investors feel that way until they walk it. After seeing the condition in person, they usually realize there's more spread than they thought. Let's do this — come walk it and give me your best number. If the seller agrees, I'll lock it in for you.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "2",
    "text": "I need to run the numbers first.",
    "category": "Timing",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "2-1",
        "text": "No problem at all — I sent you everything you need. While you look at it, let's go ahead and schedule a walkthrough. If the numbers don't match what you want after seeing it, no harm done.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "3",
    "text": "I'm not interested.",
    "category": "Interest",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "3-1",
        "text": "Got it — just so I don't send you stuff that doesn't fit, is it the price, location, or condition that makes this one a pass?",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "4",
    "text": "I only buy in certain areas.",
    "category": "Interest",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "4-1",
        "text": "Perfect — that actually helps. This one is in (market), which performs really well for our current buyers. Even if this one doesn't fit, walking it helps me know exactly what to send you next.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "5",
    "text": "I'm too busy.",
    "category": "Timing",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "5-1",
        "text": "Totally understand — that's exactly why I'm calling. This one will move fast, and I want you to have a shot. Let me text you the photos now, and I'll find a walkthrough time that fits your schedule.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "6",
    "text": "I'm already working with other wholesalers.",
    "category": "Trust",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "6-1",
        "text": "Love it — that means you're active. We move 30–40 deals a month, so we're a strong source for you. Think of us as another pipeline sending you deeply discounted inventory.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "7",
    "text": "Send it to me and I'll look later.",
    "category": "Timing",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "7-1",
        "text": "For sure — and I already sent it your way. While you review it, let's pencil in a walkthrough time so you don't miss it if it's a fit.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "8",
    "text": "This needs too much work.",
    "category": "Property",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "8-1",
        "text": "For the right investor, that's exactly why the spread is so good. The heavy-rehab deals usually have the highest upside. Come walk it — at worst, it confirms your decision. At best, you find a deal with big equity.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "9",
    "text": "It's not worth that ARV.",
    "category": "Price",
    "difficulty": "advanced",
    "defaultResponses": [
      {
        "id": "9-1",
        "text": "I hear you. ARVs are always up for debate — that's why I included comps from the last 90 days. If you have better comps, happy to adjust. Let's walk it so you can see what value you could bring.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "10",
    "text": "The neighborhood isn't great.",
    "category": "Property",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "10-1",
        "text": "A lot of our flippers buy in this neighborhood and do extremely well — mainly because the entry price is so low. This one hits the numbers investors look for.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "11",
    "text": "I'm not liquid right now.",
    "category": "Timing",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "11-1",
        "text": "No worries — totally normal. When do you expect to be ready again? I want to make sure you get deals that line up with your buying cycle.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "12",
    "text": "My lender won't approve it.",
    "category": "Financial",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "12-1",
        "text": "Got you — many of our buyers use lenders who don't require appraisals and close in 7–10 days. If you want, I can connect you with someone who can get you approved quickly.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "13",
    "text": "Is this an assignment? I don't like assignments.",
    "category": "Trust",
    "difficulty": "advanced",
    "defaultResponses": [
      {
        "id": "13-1",
        "text": "Yep — it's an assignment. 99% of investment deals are. The important part is: ✔ We're direct to seller ✔ We file a memorandum to protect the transaction ✔ You get the deal for cash, as-is, clean and simple.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "14",
    "text": "I don't pay both sides of closing costs.",
    "category": "Financial",
    "difficulty": "advanced",
    "defaultResponses": [
      {
        "id": "14-1",
        "text": "Totally fine — but just so you know, every investor who closes with us pays both sides because that's how we keep prices low on the front-end. Most buyers don't mind an extra $1,000–$1,500 on a deal with tens of thousands in upside.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "15",
    "text": "I don't want to get into a bidding war.",
    "category": "Interest",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "15-1",
        "text": "We don't do bidding wars — ever. We take best and final, and that's it. If your number makes sense, we'll take it.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "16",
    "text": "I want the seller to make repairs first.",
    "category": "Interest",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "16-1",
        "text": "All of our deals are cash, as-is. That's exactly why the price is discounted the way it is.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "17",
    "text": "I don't trust wholesalers.",
    "category": "Trust",
    "difficulty": "advanced",
    "defaultResponses": [
      {
        "id": "17-1",
        "text": "I completely get that — and honestly, some wholesalers give the whole industry a bad reputation. We're different because: – We are direct to seller – We file a memorandum – We close 30–40 deals a month consistently – And we only work with buyers who can perform",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "18",
    "text": "I'll wait for something better.",
    "category": "Interest",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "18-1",
        "text": "Totally fair — and I'll keep sending you deals. Just know: investors who work with us consistently usually close 2–4 deals a month because of how many opportunities we push out.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "19",
    "text": "Your photos don't show enough.",
    "category": "Property",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "19-1",
        "text": "No problem — that's why the walkthrough is so important. Photos never tell the full story, and that's where most investors miss out on hidden upside.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "20",
    "text": "Call me back later.",
    "category": "Timing",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "20-1",
        "text": "Absolutely — I will. Before I do, when's the best time? And I'll hold this deal for you till then.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "dispo"
  },
  {
    "id": "d9751c8e-2544-4f3e-8d82-a8e0e020b25b",
    "text": "I get these calls all the time, I am not taking any low ball offers...",
    "category": "Timing",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "637bb4d3-23b3-4e50-ba9b-15ebc3ba5ba7",
        "text": "I get that a lot Mr. Seller, but we are one of the bigger buyers In the area which Is why they paired your property with us. I don't come up with the numbers In our office, but once I get all the necessary Information I will g e t It submitted a n d If t h e property qualifies I will have a competitive offer by the end of this call.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "26ea0b71-d6a9-4f33-9424-c45221835115",
    "text": "Get to the point, make me an offer.",
    "category": "Property",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "3aa0e93f-dc54-4721-bc87-470fb3c9610f",
        "text": "Well, the hard part is over and the property did get approved which is good news! Now Mr. Seller I am on your side and am happy to go back to the underwriters to see if I can get you closer to what you need. How close to our number would you be comfortable with? Let's say they give you a much lower price than you anticipated. You could say something like: I think that's a great price on the open market. But as far as a cash offer goes, our numbers are just too far apart. If you were listing it, you might be able to get that price range—but keep in mind you'll have closing costs, fees, etc. Eric C l i n e ' s C o m m o n S e l l e r & R e b u t t a l s © 2 0 2 3 t h e e r i c c l i n e . c o m COMMON SELLER O B J E C T I O N S & REBUTTALS pg. 3",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "e828cb20-c0af-4afa-989f-a1f0cfef3487",
    "text": "According to the tax appraisal website (or the Zestimate), my house is valued at this amount...",
    "category": "Property",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "98807f37-cff0-42a9-88d7-00423f75a9b3",
        "text": "The Zestimate Isn certain mile radius which Is essentially just an average. We go off of year build, square footage, beds, and baths and the condition of each home to formulate an offer. If they want a specific price, you can restate the pros and cons redirect them to the listing: You could list the property on the open market, but that could take 60, 90 days. There are closing cost fees, commissions, all that involved. However, if we bought it cash, we would have to be at [this price], and we'll take care of all those fees and headaches for you. Is that something that's important to you? I understand that your number Is based off your tax appraisal. You could have three different appraisers come out to your home and they will all come up with a different number. It's essentially just an opinion and a home Is only worth how much someone Is willing to pay for It. This is a real offer that we are confident In going to the closing table with. • Eric Cline's Common Seller & Rebuttals © 2 0 2 3 theericcline.com COMMON SELLER O B J E C T I O N S & REBUTTALS pg. 4",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "94a440d1-953f-424d-8f8d-699e2ec5a907",
    "text": "How can you guys make an offer without looking at it?",
    "category": "General",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "d6e38267-c0e3-4b24-b4f8-92b8ed10a19c",
        "text": "Well, we buy so many properties a month in this area, so we are very familiar with the neighborhood and the area. And based upon the condition of the property described to me—and based on our formulas and price per square foot in this area, we know what kind of price range we have to be at.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "f6e13294-d8be-4c62-9756-84acf4bbc9af",
    "text": "I have to talk to my wife or husband before I make a final decision.",
    "category": "General",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "5a61b4b4-0074-4c2e-a0b6-185e7f049708",
        "text": "Are they available right now to join our call? That way I can explain how the process works and all the benefits you'll have by working with us. What else do you need to talk over? You told me earlier that you and your wife have been thinking about this for (however long). What time can we schedule a call with your wife or husband so that we are all In the conversation together? Eric C l i n e ' s C o m m o n S e l l e r & R e b u t t a l s © 2 0 2 3 t h e e r i c c l i n e . c o m COMMON SELLER O B J E C T I O N S & REBUTTALS pg. 6",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "1c1ba791-8e05-4a7f-a432-6e194ec60f76",
    "text": "I would rather fix up the property myself and make the profit.",
    "category": "Property",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "57e0ce5e-064a-4bb0-8efc-e623066304a9",
        "text": "Yes, you can actually do that. But, it might take you awhile to get that done-we're talking repairs, there's going to be closing costs, fees and commissions on the back end. However, keep in mind, if we bought the property as is, we'll take care of the closing costs, fees, commissions and everything else. Are you really going to take the time to do al the repairs In addition to your full time job you already have? Who knows If you can get what you're looking for by the time you are finished with the way the market Is shifting.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "5a294523-b6be-4d84-a7c4-57015ca51083",
    "text": "How do I know you won't back out?",
    "category": "General",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "06d858bd-8b57-46ca-a964-0ab422c2bcf8",
        "text": "I completely understand Mr./Mrs. Seller and unfortunately we can make everyone happy, that's just the world we live In. I can ensure you that we will be walking hand and hand to get to the closing table and as long as everything you've told us about the home Is true then we are confident that we can close on this property. Let them answer and if they're still concerned about the reviews and t h a t w e a r e s c a m We do not have the time nor energy to scam you of your property. We have 5 Acquisition Managers In our office making multiple offers a day, If we don't buy your home Mr./Mrs. Seller we will certainly buy other homes we are looking at. If we were a scam then we would not have an accreditation with the Better Business Bureau, It's just not possible.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "c39e8b1b-1c51-491d-87bb-8ae4b8dbf810",
    "text": "I have no place to go once I sell.",
    "category": "General",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "07fa0725-28c5-4ae3-8901-70236cdb00c1",
        "text": "I can understand. The good thing about our company is that we can move at YOUR pace. We often deal with homeowners in your exact scenario... where they need to find a new place before they move. As long as we can agree on a price, we can work with you on time and have a longer closing up to 90 days. And If you find a home sooner then we can work on closing sooner as well to accommodate your needs. Eric Cline's Common Seller & Rebuttals © 2 0 2 3 theericcline.com COMMON SELLER O B J E C T I O N S & REBUTTALS pg. 9",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "42d038eb-12bb-4e3f-a45c-f1791a7e83ee",
    "text": "What if my tenants don't pay or don't move out?",
    "category": "General",
    "difficulty": "beginner",
    "defaultResponses": [
      {
        "id": "d634dc6e-2b1a-432d-95fa-0abcf5a8fdbc",
        "text": "Do you anticipate them being a problem when you give notice? We do understand they may need more time to find a place and we can be flexible. A 30-business day close Is about 45 calendar days to give them some extra time but If we need to adjust to a longer closing that Is absolutely do able. And If this becomes worst case scenario with filing eviction, we can also help with that. We deal with tenants all the time, so we will do everything we can to make this process as smooth as possible.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "0574f7bd-44d7-450c-8689-a366cd97d06b",
    "text": "I want to talk to my tenant before signing anything",
    "category": "General",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "ba3a08c2-4fef-4e07-a23f-e98977a03b58",
        "text": "Is there something your tenant could say to sway your decision to sell? Or has your tenant expressed Interest In buying? If they mention timing or concern of where the tenant will go refer to r e b u t t a l a b o v e t h i s o n e Eric C l i n e ' s C o m m o n S e l l e r & R e b u t t a l s © 2 0 2 3 t h e e r i c c l i n e . c o m COMMON SELLER O B J E C T I O N S & REBUTTALS pg. 10",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "e657bd90-f954-47a2-a177-df0ace245346",
    "text": "Why is there an inspection period listed...",
    "category": "General",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "51ea0819-2bd1-4a30-8d11-5ee63f4899c4",
        "text": "Great question... We need to come out and get pics and do a quick walk through, just to make sure the condition is what you said it was. Don't worry we aren't coming out there to look for stuff to lower the price, I'm sure that is a concern of yours. Does the price change once you visit the property? Another great question... No, as long as it's what you said it was. We always think a little worse than described. If they give pushback, you always want to do a \"takeaway\". You can say something like: You don't have to worry Mr./Mrs. Seller, we buy 20-30 homes each month and know exactly what we are getting Into. We have every Intention of purchasing this home, but our inspection period Is to protect us so that we can come out to the property and make sure It's everything we have discussed. • Eric Cline's Common Seller & Rebuttals © 2 0 2 3 theericcline.com COMMON SELLER O B J E C T I O N S & REBUTTALS pg. 12",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "b6b06451-a7ef-4e7d-8183-06fe2de02e7d",
    "text": "Why would you need to list my house on the MLS, I thought you were buying It?",
    "category": "Property",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "9cd3190e-2f11-4e99-b3ac-603e4e58f02a",
        "text": "We are buying the home Mr./Mrs. Seller but we utilize the MLS to premarket the home for our end buyer once we have completed the renovation. The best way to get a hold of agents Is on the MLS who may have a client looking for a specific home In a certain area.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "13a56a4b-41ab-4c49-a536-e0c1669cd650",
    "text": "I just want to have my attorney look It over before signing.",
    "category": "General",
    "difficulty": "intermediate",
    "defaultResponses": [
      {
        "id": "9e9d61c2-1fc3-4a9d-81dc-16b008448482",
        "text": "Okay, I can understand that. But Is there anything you aren about since reviewing It together? Let them answer and If they still want to have their attorney look It over... No problem, I can make It even easier for you and send It to them, what Is their email? Always try to get the attorney's contact Info to CC the agreement to In Docusign and get a time as to when we can have It reviewed with an answer on If we are moving forward or not.",
        "isCustom": false
      }
    ],
    "customResponses": [],
    "dealType": "acquisition"
  },
  {
    "id": "e72c0a8f-23b7-48c9-bd9e-31f839b91fe7",
    "text": "I need to think about it",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Certainty Gap Close",
    "defaultResponses": [
      {
        "id": "a58c898a-c861-4675-9fad-1bb5ab9c3ed5",
        "text": "“That’s completely fair — and I actually want you to think about it. The only thing I don’t want is for you to walk away feeling unsure or overwhelmed.” “Most of the time when someone says they need to think about it, it’s not because they need more time — it’s because something doesn’t feel clear yet.” “It’s like driving at night in the rain. You don’t pull over because the road is bad — you pull over because the windshield is fogged and you can’t see the next turn.” “So let me ask you honestly — what feels foggy right now? Is it the number, how the process works, or just making sure you’re not making a mistake?” (Pause) – let them answer “Okay, that helps a lot. If we clear that up right now and everything makes sense, is there anything else that would stop you from moving forward today?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "60d56acf-5f87-4aa5-9d16-2f4abc992f80",
    "text": "I need to talk to my spouse",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Decision Alignment Close",
    "defaultResponses": [
      {
        "id": "f269e07f-e1fc-4605-adc8-0bb9ba117266",
        "text": "“That makes total sense — and honestly, that’s the right thing to do. Big decisions shouldn’t feel one-sided.” “Here’s what I’ve seen though — when one person is explaining it later, things get distorted without meaning to.” “It’s like two pilots flying the same plane with different instruments. One is looking at numbers, the other is going off gut — and suddenly the flight gets shaky.” “When you talk to them, what do you think they’re going to be most concerned about — the price, the timeline, or whether this is actually safe?” (Pause) Instead of you carrying that whole conversation, would it make more sense for us to get on a quick call together so everyone hears the same thing and you don’t have to play middleman?” Closing Question: “Do you want to decide this together cleanly — or risk confusion later?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "05b85cb8-91c4-4695-86c4-216a36590d11",
    "text": "Your price is too low",
    "category": "Price",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Reality Anchor Close",
    "defaultResponses": [
      {
        "id": "c3b5f2d1-3ed8-4266-b552-d9485dfcc68e",
        "text": "“I hear you — and I’d probably feel the same way at first.” “Let me explain why that reaction is normal.” “It’s like looking at a car’s sticker price versus the out-the-door price. The sticker looks great… until you factor in taxes, fees, repairs, time, and stress.” “Most sellers focus on what the house could sell for — not what they actually keep.” “If you listed it tomorrow, after repairs, commissions, holding costs, and months of uncertainty, what do you honestly think ends up in your pocket?” (Pause) “What I’m offering trades the hope of more money for the certainty of this money.” Closing Question: “Do you want to chase a higher number — or lock in a sure outcome?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "68807373-a8ea-4151-a826-e5061b22de92",
    "text": "I want to wait",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Cost of Inaction Close",
    "defaultResponses": [
      {
        "id": "86535d55-fc62-457d-be60-2e20f12b3669",
        "text": "“Waiting feels safe — I get that.” “The tricky part is waiting is still a decision, it just doesn’t feel like one.” “It’s like a small leak in the roof. Ignoring it doesn’t keep things the same — it quietly gets worse.” “Every month you wait, you’re paying something — money, stress, or mental energy.” “So let me ask you — what does this property actually cost you every month just to exist?” (Pause) “If nothing changes in the next six months, are you in a better position — or the same one?” Closing Question: “At what point does waiting become more expensive than acting?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "31534db1-e3b9-4b6a-b7da-4c3116cd758c",
    "text": "I want to see if I can get more",
    "category": "Price",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Opportunity Cost Close",
    "defaultResponses": [
      {
        "id": "04d752de-1394-4606-849d-f6442d689dbf",
        "text": "“You absolutely can try — and I wouldn’t blame you.” “The only thing I want you to consider is time.” “It’s like fishing with no clock. You can leave the line in the water forever — but eventually the bait rots.” “If this doesn’t sell in 60 or 90 days, you’ve paid holding costs, dealt with showings, and still haven’t solved the problem.” “So let me ask you — if that happens, what’s your next move?” (Pause) Closing Question: “Would you rather gamble for a little more later — or secure certainty today?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "fbd17a2f-ffbd-4771-a360-3f689e941f01",
    "text": "I don’t trust investors",
    "category": "Trust",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Transparency Trust Close",
    "defaultResponses": [
      {
        "id": "1ec72d92-0bff-45c5-81cf-5e3077547c62",
        "text": "“Honestly — that’s smart. You shouldn’t trust investors blindly.” “The bad ones rely on confusion. The good ones rely on clarity.” “This isn’t a magic trick or a back-room deal. It’s an open-book process.” “We use licensed title companies, neutral escrow, and nothing moves forward without your approval at every step.” “If at any point something doesn’t feel right, you can stop the deal.” (Pause) Closing Question: “If everything is transparent and you stay in control, is there any reason not to move forward?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "86457faf-149b-4bdf-979f-8e12db0058a4",
    "text": "I’m not motivated",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Disqualify to Qualify",
    "defaultResponses": [
      {
        "id": "d76a4874-ece1-4a5d-86ce-7cfee6b8fc89",
        "text": "“Then this honestly may not be the right solution — and that’s okay.” “Some people don’t look for an exit until the building’s on fire.” “My job isn’t to convince you — it’s to make sure you understand your options.” “If nothing changes and you keep this property another year, what does that realistically look like for you?” (Pause) Closing Question: “Are you trying to solve this now — or are you okay carrying it longer?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "88471374-12e4-4bd7-850e-41dc9798d77f",
    "text": "I’m worried about scams",
    "category": "Trust",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Process Certainty Close",
    "defaultResponses": [
      {
        "id": "bd4ab17a-4d1b-4d60-bf17-b034535e0596",
        "text": "“That concern is actually a good sign — it means you’re paying attention.” “Real scams avoid referees. That’s why this goes through licensed title and escrow — neutral third parties whose job is to protect you.” “No money moves without paperwork. No paperwork moves without your approval.” “You’re not trusting me — you’re trusting the system.” (Pause) Closing Question: “If the process protects you the whole way, does the deal itself make sense?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "cac1a9d4-3265-4c1c-a485-2dc3a70110a0",
    "text": "I don’t want to sign today",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "It Just Got Serious Close",
    "defaultResponses": [
      {
        "id": "dfe484bd-1bb2-44ca-8428-b662586a09e4",
        "text": "\"I know I'm not the first person you've talked to about selling your house. But now it's gotten serious. You and I have been on the phone for about [X minutes]. We've gone through everything. You've already made the decision — you're selling the house. So let's go ahead and sign. You're not moving out today. We're simply agreeing to the terms and conditions. That's it.\"",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "9e102f4e-db88-40f7-a015-7e321f275c8f",
    "text": "I’ll call you back",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Calendar Control Close",
    "defaultResponses": [
      {
        "id": "ea3c0e79-cf0e-4327-8f4b-599dbe82e719",
        "text": "“Totally fine — I just don’t want this to turn into one of those things that drifts.” “Most deals don’t die from ‘no’ — they die from no follow-up.” “Let’s put a real time on the calendar so this stays clean and respectful.” (Pause) Closing Question: “What time works best for you to circle back and make a decision?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "69b997f5-54c2-4786-aa61-5eb442b664e5",
    "text": "I want to clean it up first",
    "category": "Property",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Sweat Equity Reality Close",
    "defaultResponses": [
      {
        "id": "9f85d12f-b039-4d20-874e-a12d74c357bf",
        "text": "“That makes sense — a lot of people feel that way.” “The thing most sellers don’t realize is buyers don’t pay dollar-for-dollar for improvements.” “It’s like fixing up a rental car before returning it — you spend the money, but you don’t get credited for it.” “Most investors already budget for renovations, so when you fix it yourself, you’re usually just shifting who pays — not increasing value.” “How much were you thinking of putting into it?” (Pause) Closing Question: “Would you rather risk spending money hoping it comes back — or skip the gamble and exit clean?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "7760898a-a9b1-493c-bf23-7859c44aca20",
    "text": "I have tenants",
    "category": "Property",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Hot Potato Close",
    "defaultResponses": [
      {
        "id": "08718a7c-20c7-4ca4-aef0-093250c19fdb",
        "text": "“Tenants definitely complicate things — especially if they’re not ideal.” “Think of it like holding a hot potato. The longer you hold it, the more uncomfortable it gets.” “Late rent, repairs, legal exposure — it adds weight every month.” “What we do is take the whole thing as-is, tenants and all, so you don’t have to manage or negotiate anymore.” Closing Question: “Do you want to keep holding the hot potato — or hand it off completely?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "b29df29c-cf48-420b-b003-a0a1b8300995",
    "text": "I’m emotionally attached",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Memory vs Responsibility Close",
    "defaultResponses": [
      {
        "id": "697ca40d-07b5-4cdd-9b47-b1d01bb4fa39",
        "text": "“That’s completely understandable — this isn’t just a property.” “But there’s a difference between honoring a memory and carrying a burden.” “The memories don’t live in the walls — they live with you.” “Owning it doesn’t preserve the past, it just adds responsibility in the present.” Closing Question: “Would letting go of the responsibility give you more peace than holding onto the house?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "381011c5-2499-44e6-be16-bcf954abce1c",
    "text": "I’m afraid of making a mistake",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Regret Comparison Close",
    "defaultResponses": [
      {
        "id": "e532b0d6-38c1-4eef-ae5d-6e9b34f68ad2",
        "text": "“That fear makes sense — no one wants to look back and regret a decision.” “But there are two types of regret: acting too soon or waiting too long.” “Most sellers don’t regret selling — they regret holding on while the problem got heavier.” Closing Question: “Which regret would be harder for you to live with?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "a23ead8f-9212-4fde-8ef1-00ab39ed514b",
    "text": "Why should I sell to you?",
    "category": "Trust",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Authority + Simplicity Close",
    "defaultResponses": [
      {
        "id": "d2556279-c357-4dc2-806d-913da1f6cf49",
        "text": "“Fair question — you have options.” “Agents maximize price with time and uncertainty.” “We maximize certainty, speed, and simplicity.” “No showings, no repairs, no commissions, no guessing.” Closing Question: “Which outcome matters more to you right now — top dollar or peace of mind?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "15cc3037-80af-40d4-9fc2-03636d6a6a27",
    "text": "I need cash fast",
    "category": "Financial",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Emergency Exit Close",
    "defaultResponses": [
      {
        "id": "fb5247bf-c3b8-4200-9f41-5abe49626dbc",
        "text": "“Speed changes everything.” “Listing a house when you need fast cash is like scheduling a doctor’s appointment during an emergency.” “This is the ER — immediate relief, not a long process.” Closing Question: “How quickly do you need this problem off your plate?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "07b4e762-f66f-4d94-8547-8a5d971f5103",
    "text": "I need a guarantee",
    "category": "Trust",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Safety Net Close",
    "defaultResponses": [
      {
        "id": "1bd578ec-2b3a-448f-8baf-da5d21c1fcf0",
        "text": "“What you’re really asking for is protection.” “That’s why everything runs through escrow and title.” “Think of it as a safety net — nothing moves unless you approve it.” Closing Question: “If the process protects you the entire way, what’s stopping us from moving forward?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "fe5ba8bb-55bf-43fe-9bde-791cd1750fe8",
    "text": "This feels rushed",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Pace Control Close",
    "defaultResponses": [
      {
        "id": "f88e9210-ae41-430e-bed7-75662d3f84d3",
        "text": "“I appreciate you saying that.” “This isn’t about rushing — it’s about clarity.” “We’re not sprinting — we’re just not wandering.” Closing Question: “What pace would feel comfortable enough for you to decide?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "b9556821-f69c-4e9b-8e51-e00eccc483a9",
    "text": "I want to review the numbers",
    "category": "Price",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Highlight the Test Close",
    "defaultResponses": [
      {
        "id": "f2f52e7e-ac04-409f-a8f1-45e6d95b5801",
        "text": "“That’s smart — let’s look at what actually matters.” “A lot of numbers are noise.” “Which number, if clarified, would help you decide?” Closing Question: “If that number makes sense, are you ready to move forward?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "c68fbab6-3d7c-4cd7-9463-c4d6d44616d5",
    "text": "I’m waiting on a better offer",
    "category": "Price",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Probability Close",
    "defaultResponses": [
      {
        "id": "f0c4aaed-5eeb-4bc9-b215-d0cd737cc90d",
        "text": "“That’s possible — but possible and probable aren’t the same thing.” “Waiting for a better offer is like holding a lottery ticket.” “Someone wins — most don’t.” Closing Question: “Do you want possible — or predictable?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "918ad10c-c6a8-4d83-82ec-db90f5cc9e0c",
    "text": "I don’t need to sell",
    "category": "Interest",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Optionality Awareness Close",
    "defaultResponses": [
      {
        "id": "b7d504c2-7c7b-4744-bea3-3367fdd605b9",
        "text": "“That’s okay — and I believe you. Most people don’t need to sell… until they do.” “The tricky part is problems don’t usually announce when they’re about to get bigger.” “It’s like having an emergency exit in a building. You don’t need it when everything’s calm — you need it when things change.” “This conversation isn’t about forcing anything. It’s about making sure you have an option before you actually need one.” “If nothing changes with this property for the next year, how does that sit with you?” Closing Question: “Would you rather have a clean option available now — or wait until you don’t have one?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "b587bb3f-b7a8-411c-8aac-e7c8a43fa5b5",
    "text": "Call me in 6 months",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Snooze Button Close",
    "defaultResponses": [
      {
        "id": "1a2161ed-8f17-407b-a51d-f98ef76b1781",
        "text": "“I hear that a lot, and I want to be honest with you.” “Six months is usually just the snooze button on the same problem.” “Most sellers don’t change anything during that time — they just carry the stress longer.” “So I’m curious — what do you believe will be different in six months that isn’t true today?” “If that change doesn’t happen, where does that leave you?” Closing Question: “Would it make sense to solve this while you have control — instead of hoping time fixes it?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "c4f49e6d-9601-400b-adb0-6486a75509d2",
    "text": "I want to list it",
    "category": "Interest",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Auction vs Guarantee Close",
    "defaultResponses": [
      {
        "id": "edec608c-7594-4b56-8389-735c4d8d2c55",
        "text": "“Listing is a valid option — I won’t talk you out of it.” “Just understand what listing really is: it’s an auction.” “You might get more money… or you might get showings, price drops, months of uncertainty, and still end up calling me later.” “What we do isn’t about testing the market — it’s about ending the problem.” “So it really comes down to what matters more to you right now.” Closing Question: “Do you want to gamble for top dollar — or guarantee peace of mind?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "ff3cefcb-184e-460b-934c-d17a66a1e223",
    "text": "I’m just not ready",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Readiness Reality Close",
    "defaultResponses": [
      {
        "id": "2bf01274-bf39-497f-87dc-2c9b9b1410fc",
        "text": "“That’s okay — I respect that.” “Readiness usually isn’t about time, it’s about pain.” “People move when staying the same hurts more than changing.” “So let me ask you — what still feels tolerable about this situation?” “And at what point does it stop being tolerable?” Closing Question: “Are you waiting because it’s not painful enough yet — or because something still feels unclear?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "caea8f36-7150-4d94-abf9-5678f825c8e6",
    "text": "I want to wait for the market",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Timing Illusion Close",
    "defaultResponses": [
      {
        "id": "5a342bc5-16b3-4e16-a0f4-b574e0191459",
        "text": "“I understand the thought — a lot of people are waiting right now.” “The problem is markets don’t send alerts when they peak.” “Waiting for the ‘right time’ is like waiting for traffic to disappear completely before merging — it rarely happens.” “What you can control isn’t the market — it’s your outcome.” “Selling now removes uncertainty. Waiting adds it.” Closing Question: “Do you want to time the market — or control the result?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "12b15951-1ab4-4419-9b45-fb4218845398",
    "text": "I need to pray / think deeply about it",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Inner Alignment Close",
    "defaultResponses": [
      {
        "id": "b68c4ef9-5c29-4881-97cd-e0d2dd985b53",
        "text": "“I respect that — big decisions deserve reflection.” “At the same time, clarity usually doesn’t come from silence — it comes from honesty.” “When people sit with a decision, they usually already know the answer… they’re just working through the fear.” “When you picture keeping this property another year, how does that feel in your body?” “And when you picture being done with it, how does that feel?” Closing Question: “Which feeling feels lighter to you right now?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "8a12b936-c889-4d9b-b900-755b88a361d0",
    "text": "I don't want people walking through my house",
    "category": "Property",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Privacy Protection Close",
    "defaultResponses": [
      {
        "id": "1dab5fd8-dd23-4643-a5e3-a43db8cb69d4",
        "text": "“That makes sense — your home isn’t a showroom.” “Listing means strangers, inspections, photos, open houses, and constant disruption.” “What we do is quiet, private, and controlled.” “A few quick walkthroughs. No foot traffic. No neighbors asking questions.” “It’s a very different experience.” Closing Question: “Would you rather sell quietly — or put your life on display for months?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "abd0f421-ce30-4ab8-ac50-499b5e3650b7",
    "text": "I’m overwhelmed",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Load Transfer Close",
    "defaultResponses": [
      {
        "id": "d42f3a2f-00b6-4d52-9282-98691345d504",
        "text": "“That feeling tells me something important.” “It usually means you’ve been carrying this longer than you should have.” “Problems feel overwhelming when they stay on your shoulders too long.” “My job isn’t to add another thing — it’s to take one off.” “Imagine this being handled and behind you.” Closing Question: “What would it feel like to not have to think about this anymore?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "bbf13182-7335-4285-88d6-9548f9950572",
    "text": "I need to check with family",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Unified Conversation Close",
    "defaultResponses": [
      {
        "id": "26145826-2b57-4b3e-a1e2-63a1b3947816",
        "text": "“That makes sense — family opinions matter.” “The issue is when everyone hears a different version of the story.” “That’s how decisions get stuck.” “Instead of playing telephone, we can talk through it together so everyone hears the same facts.” “That usually clears things up fast.” Closing Question: “Would it help to get everyone aligned on one call and settle this cleanly?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "1efce314-f8dc-45f8-9983-14b59f23b694",
    "text": "I don’t want fees",
    "category": "Financial",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Nobody Likes Fee Close",
    "defaultResponses": [
      {
        "id": "0fc8fccd-5d35-4d33-a0fa-31b7781edd3f",
        "text": "“Nobody likes fees — I get that.” “We cover ALL closing costs.” “The cool thing about working with us, you don’t pay any of the fees!” “What matters is the final outcome, not the line items.” Closing Question: “Our number is a net number to you! I’m assuming that’s what you want, right?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "20e499fe-6836-4f55-817d-4f5d8de01116",
    "text": "I want a backup plan",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Certainty Stack Close",
    "defaultResponses": [
      {
        "id": "f81b849f-0258-482b-bcac-e6d6cec8e301",
        "text": "“That’s smart — backups create peace of mind.” “This is the backup plan.” “You can secure this option while still exploring others.” “You’re not closing doors — you’re opening one.” Closing Question: “Why not lock certainty while you still have flexibility?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "4c9bf03c-31d9-401f-bc27-3a2fb4ace7e0",
    "text": "I’m not sure about the contract",
    "category": "Trust",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Protection Reframe Close",
    "defaultResponses": [
      {
        "id": "b4e5108e-c9b0-42d5-b5c0-fe1391727584",
        "text": "“That’s normal — contracts sound intimidating.” “But contracts don’t trap people — they protect them.” “This one spells out exactly what happens, when it happens, and what your outs are.” “Nothing is hidden. Nothing is forced.” Closing Question: “Which part would you like clarity on before deciding?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "aff559af-2874-4c09-be37-d45764102f3b",
    "text": "I’ve had lots of calls",
    "category": "Trust",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Signal vs Noise Close",
    "defaultResponses": [
      {
        "id": "46cf6eb2-72a9-4d56-b1bd-936846e4b9a4",
        "text": "“That doesn’t surprise me.” “Most of those calls are people fishing — not solving.” “The real question isn’t who called — it’s who actually addressed the problem you told me about.” “Noise sounds busy. Solutions feel calm.” Closing Question: “Who’s actually helping you move forward?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "5ce8c252-ea9e-4d45-b0eb-6f3848bafd95",
    "text": "I want to think over the weekend",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Time-Boxed Clarity Close",
    "defaultResponses": [
      {
        "id": "a3dc4647-3bda-4ba6-b7b2-623b67d8f02c",
        "text": "“That’s fine — weekends are good for reflection.” “Just make sure you’re thinking — not avoiding.” “Usually there’s one unanswered question keeping people stuck.” “What do you want to feel clear about by Monday?” Closing Question: “If that’s clear, are you ready to decide?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "ebc0a1f3-f35d-477c-8077-60567e8a71ec",
    "text": "I don’t like pressure",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Control Reset Close",
    "defaultResponses": [
      {
        "id": "b61d17ad-9dd8-4a3e-a865-b5dfb8d7bc55",
        "text": "“I wouldn’t either.” “This isn’t pressure — this is clarity.” “You control the pace. You control the decision.” “My role is just to guide you through the options.” Closing Question: “What decision feels right when the pressure’s removed?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "92d08bf4-746d-4d13-9f22-985b739fb5d5",
    "text": "I don’t know what I want",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Future Snapshot Close",
    "defaultResponses": [
      {
        "id": "724ee8c2-13e9-45e2-b782-ab13210c01e7",
        "text": "“That’s more common than you think.” “Sometimes people don’t know what they want — they just know what they’re tired of.” “If this problem were gone, what would your life look like differently?” “That answer usually points the way.” Closing Question: “Does selling move you closer to that picture — or farther away?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "3c0e910a-20f7-42fd-aa85-0dfcaf27b47c",
    "text": "I’m too busy",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Priority Lens Close",
    "defaultResponses": [
      {
        "id": "3b9eeab7-b0ed-4ea5-a4aa-e2c9b45fb609",
        "text": "“Busy usually means something else is more urgent.” “Problems don’t disappear because life is hectic — they just wait.” “If this stays unresolved, does it create more stress later?” “Or less?” Closing Question: “Where does solving this rank on your stress list?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "6d54f357-b71d-4d1c-b91e-c22e7f465b98",
    "text": "I don’t like change",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Comfort Cost Close",
    "defaultResponses": [
      {
        "id": "01de3412-1093-47a1-ac94-be3c21230062",
        "text": "“That’s human — change is uncomfortable.” “But staying the same has a cost too.” “Most people don’t change because they want to — they change because staying hurts more.” “Which one are you closer to right now?” Closing Question: “Is staying the same actually more comfortable anymore?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "07bf4518-b381-4210-ab3b-bbc6710fd902",
    "text": "I don’t want regrets",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Ownership Close",
    "defaultResponses": [
      {
        "id": "d2897af1-35f2-478e-b9b3-74540d3429bc",
        "text": "“Regret usually comes from avoiding decisions, not making them.” “Decisions put you back in control.” “Avoidance lets circumstances decide for you.” Closing Question: “Which choice gives you control back?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "503cadaa-089c-4739-829f-1c4ced7f7a1b",
    "text": "I want to wait until after ____",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Moving Goalpost Close",
    "defaultResponses": [
      {
        "id": "346db485-ca8c-472e-8b2e-b4c57506db15",
        "text": "“There’s always another milestone.” “After the holidays. After summer. After rates change.” “The goalpost keeps moving — the problem stays.” Closing Question: “What happens if there’s always a ‘next’ thing?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "03d3ee10-0748-409c-aaad-178401e805f8",
    "text": "I don’t believe the number",
    "category": "Price",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Walk-the-Math Close",
    "defaultResponses": [
      {
        "id": "01a2c6f0-fac7-43a3-b931-afb0684315e6",
        "text": "“That’s fair — let’s walk it together.” “No assumptions. No pressure.” “If the numbers don’t hold up, we stop.” Closing Question: “If the math checks out, does the decision become clear?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "c788e7f6-a744-4317-bbb5-aa4a11fe7e27",
    "text": "I don’t want to be rushed by you",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Neutral Guide Close",
    "defaultResponses": [
      {
        "id": "4408874e-bd7d-4d38-b394-7f918835a380",
        "text": "“I’m not chasing you.” “I’m just helping you move through a decision you’re already thinking about.” “We go at your pace — not mine.” Closing Question: “What pace feels respectful enough to decide?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "c27c04d3-8a29-4829-9522-ad2674ebe058",
    "text": "I’ll let you know",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Decision Ownership Close",
    "defaultResponses": [
      {
        "id": "f34fc7ce-a8c3-4437-a5fb-6e3805d4cac5",
        "text": "“Totally fine — decisions work better when they’re intentional.” “Otherwise they just drift.” “Let’s be respectful of both our time.” Closing Question: “When should we reconnect and finalize this?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "ed73e057-d871-4f8b-b337-e16d01561ea6",
    "text": "I’m not ready to commit",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Soft Commitment Close",
    "defaultResponses": [
      {
        "id": "d99bb0cc-3a5c-4d6e-b118-9f4d63324637",
        "text": "“Commitment usually comes after clarity.” “Let’s make sure nothing’s missing.” “What would need to feel solid for you to commit?” Closing Question: “If that’s resolved, are you comfortable moving forward?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "17e327d2-a479-4689-8a17-5e6731d25f16",
    "text": "I want to think it over again",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Loop Break Close",
    "defaultResponses": [
      {
        "id": "f2c788b5-75f1-4a84-995b-e77ce7cbf85e",
        "text": "“Re-thinking usually means the same thoughts repeating.” “Let’s add something new — clarity.” “What question hasn’t been answered yet?” Closing Question: “If that’s answered, can we decide?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "85891c2b-8750-4a3b-8125-5c103c9a9426",
    "text": "I don’t know if this is right",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Calm Test Close",
    "defaultResponses": [
      {
        "id": "0f251a53-0c8d-4e62-8864-043cbdd002a9",
        "text": "“Right decisions don’t feel perfect — they feel calm.” “Stress usually comes from uncertainty, not truth.” “How does this feel when you imagine it done?” Closing Question: “Does this feel calmer than staying where you are?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "e692c4f7-89a0-4ac9-8327-4d8b0c101d4f",
    "text": "I need more time",
    "category": "Timing",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Clarity Over Time Close",
    "defaultResponses": [
      {
        "id": "6f118825-425a-4af5-a447-3bf06f699e67",
        "text": "“Time doesn’t fix confusion — clarity does.” “Let’s identify what’s unclear.” “Once that’s clear, time usually isn’t the issue.” Closing Question: “What do you need clarity on right now?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "0a24c6e8-1a04-40b1-9fb3-38ef90c130db",
    "text": "I’m going to pass",
    "category": "Interest",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Respectful Exit Close",
    "defaultResponses": [
      {
        "id": "02df0276-077d-4111-9b3d-f71d16972278",
        "text": "“I respect that.” “If circumstances change, this option won’t always be available.” “I’d rather leave the door open respectfully.” Closing Question: “If things shift, can I be your first call?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  },
  {
    "id": "d08ecf9a-4e06-4ffa-9531-3773d4553ea5",
    "text": "I can’t save everyone",
    "category": "Psychology",
    "dealType": "acquisition",
    "difficulty": "advanced",
    "technique": "Life Raft Close",
    "defaultResponses": [
      {
        "id": "3285d34c-5963-4ffa-8173-59301937c585",
        "text": "“I can offer a solution — I can’t force it.” “Some people grab the life raft. Some keep swimming.” “Neither is wrong — but one ends the struggle.” Closing Question: “Do you want help solving this — or are you okay carrying it longer?”",
        "isCustom": false
      }
    ],
    "customResponses": []
  }
];
