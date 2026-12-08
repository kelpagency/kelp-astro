const logos = import.meta.glob<string>("../assets/advertising/*", {
  eager: true,
  query: "?url&no-inline",
  import: "default",
});

const channels = [
  [
    "Search & Display",
    [
      [
        "google-ads",
        "Google Ads",
        "googleads.svg",
        "Reach people searching for what you sell.",
        "Google Ads helps you reach people who are already looking for a product, service, or answer. We start with the searches that show buying intent, then write ads and build landing pages around those questions. Calls, inquiries, and sales help us see which searches are worth investing in and where the campaign needs work.",
        {
          fit: "Google Search is a good starting point when customers already know what they need and can describe it in a search. Someone looking for an emergency plumber nearby needs a different ad and landing page from someone comparing bathroom remodelers. For an online store, a search naming a specific product points to a different buying decision than a broad category search. We use those differences to choose where to start.",
          approach: "We group searches by what people are trying to do, write ads that answer that need, and give each group a relevant landing page. For a local service, that page might show the service area, explain what happens on the first call, and make the phone number easy to find. When an account is already running, we review the search terms and existing landing pages before deciding what to rebuild.",
          measurement: "We agree on what counts as a useful result before increasing spend, whether that means a qualified call, a booked appointment, or a sale. We check which searches and locations produce those outcomes and which bring in people the business cannot serve. That gives us a basis for excluding irrelevant searches, adjusting the page, or moving budget to campaigns that produce better inquiries.",
        },
      ],
      [
        "microsoft-ads",
        "Microsoft Advertising",
        "microsoft.png",
        "Find qualified buyers through Microsoft Search.",
        "Microsoft Advertising reaches people searching across Bing, Edge, and partner search engines, often at a lower cost per click. Many advertisers run into trouble when default settings push budget into Microsoft’s Audience Network or broad partner placements that generate cheap clicks instead of real leads. We tighten network, location, and keyword controls from day one so your spend stays focused on high-intent searches.",
        {
          fit: "Microsoft Advertising works well when buyers actively search for your offer and you want to reach desktop, workplace, and Bing or Edge users who may not be on other search engines. Because search volume is smaller than on larger platforms, the most common mistake is letting Microsoft’s default settings fill the gap with Audience Network display clicks or overly broad matches. It is a strong fit when you have a clear offer, a converting landing page, and a disciplined budget built around exact search intent.",
          approach: "Out of the box, Microsoft Advertising enables Audience Network placements, syndicated search partners, and expanded location targeting that can quietly drain budget on irrelevant clicks and spam form fills. Before launch, we separate pure search campaigns from audience placements, lock geographic targeting to people physically in your service area, and build tight keyword groups with negative keyword lists. We also verify that your landing page matches the search intent and can handle inquiries smoothly before turning on spend.",
          measurement: "We set up Microsoft UET conversion tracking to record real phone calls, qualified form submissions, or completed sales rather than surface-level clicks. Because low-cost traffic on Microsoft Ads can mask poor lead quality, we audit search term reports, placement performance, and actual sales feedback together. That lets us cut wasted placements early, refine bids around profitable searches, and scale only what brings in real customers.",
        },
      ],
    ],
  ],
  [
    "Paid Social & Communities",
    [
      [
        "meta-ads",
        "Meta Ads",
        "meta.svg",
        "Reach people on Facebook and Instagram.",
        "Meta Ads help you introduce an offer on Facebook and Instagram or give familiar audiences a reason to come back. We develop creative around one clear offer and test how it performs across placements. Depending on what people need to know before reaching out, we can send them to a lead form or a dedicated landing page.",
        {
          fit: "Facebook and Instagram are useful when a visual can help someone understand the offer before they start searching for it. A venue can show what an event there looks like, while a store can demonstrate how a product fits into someone’s routine. The same channels can give people who already know the business a reason to return.",
          approach: "We build the campaign around one offer and test variations that make a meaningful difference, such as showing the result first or answering a common objection. Then we choose the next step to fit the decision. A short form can suit a simple inquiry, while a landing page gives people room to review details before committing.",
          measurement: "We review what happens after a click or form submission. For a lead campaign, that includes whether the person can be reached and whether the inquiry fits. For a store, it means looking at purchases alongside the cost of attracting them. These signals guide creative and landing page changes.",
        },
      ],
      [
        "snapchat-ads",
        "Snapchat Ads",
        "snapchat.svg",
        "Make the offer clear in a few seconds.",
        "Snapchat campaigns need to make sense in the first few seconds. We build vertical creative that shows the product, result, or offer early and gives people a clear next step. A fast mobile landing page carries the same message forward, and completed actions help us decide which ideas to test again.",
        {
          fit: "Snapchat is worth considering when the offer can be shown quickly and the next step is easy to take on a phone. A local event, a product with a visible result, or a time-sensitive offer gives viewers something concrete to respond to. It helps to have enough footage to test more than one opening.",
          approach: "We storyboard the first few seconds around the product, result, or offer. The viewer should understand who it is for and what to do next, even if they only glance at the ad. We carry the same message through to a mobile page, then test the page and its form or checkout before launch.",
          measurement: "We compare early viewing behavior with the actions that matter, such as an event registration or purchase. If people watch but few continue, we look at whether the ad makes the next step clear. If they reach the page and leave, we review the offer and mobile experience before spending more.",
        },
      ],
      [
        "tiktok-ads",
        "TikTok Ads",
        "tiktok.svg",
        "Show the product in action with video made for the feed.",
        "TikTok gives us room to show an offer through a product demo, a walkthrough, or an answer to a question customers actually ask. We test different openings and show the proof early so viewers know why to keep watching. Then we look at which videos lead to site visits, inquiries, or purchases.",
        {
          fit: "TikTok works best as a test when there is something worth showing on camera. A product demonstration, a walkthrough of a service, or a direct answer to a customer question gives the viewer a reason to keep watching. Plan for several pieces of footage so the campaign can learn from different ways of telling the same story.",
          approach: "We start with the question the viewer is most likely to ask and put the answer or proof near the beginning. A product video can show the result in use, while a service video can walk through the first step. We keep the offer consistent across variations so the team can learn from the creative test.",
          measurement: "Early viewing data can show where a video loses people, but the next action tells us more about the business result. We look for qualified site visits, inquiries, or purchases. When a video gets attention and little follow-through, we review the offer and the destination page before repeating the format.",
        },
      ],
      [
        "reddit-ads",
        "Reddit Ads",
        "reddit.svg",
        "Reach communities already discussing the problem you solve.",
        "Reddit can help you reach people already discussing a problem your business solves. We begin by reading relevant communities and paying attention to the questions people ask and the details they care about. That informs both the ad and the landing page, giving readers enough information to decide whether the offer fits.",
        {
          fit: "Reddit can be a fit when people in relevant communities already discuss the problem your business solves. It is especially useful to consider when buyers compare options, ask detailed questions, or want to understand a tradeoff before making a decision. A specific use case gives readers something they can evaluate for themselves.",
          approach: "We read relevant conversations to understand how people describe the problem and where existing answers fall short. That shapes the ad and the destination page. For example, a software ad might introduce one workflow and link to an explanation that shows how it works and who it serves.",
          measurement: "We judge the test by what readers do after arriving. The right signals might be qualified inquiries, trial starts, or purchases from the segment we intended to reach. If visitors ask the same question and the page leaves it unanswered, we revise the page and use the next round to see whether that helps.",
        },
      ],
      [
        "linkedin-ads",
        "LinkedIn Ads",
        "linkedin.svg",
        "Put a B2B offer in front of people who can act on it.",
        "LinkedIn Ads help B2B businesses reach the people involved in a buying decision. We build campaigns around the roles and companies you want to reach, then offer something concrete, such as a relevant case study or a consultation with a clear scope. Lead quality and sales conversations tell us which audiences to keep pursuing.",
        {
          fit: "LinkedIn is worth testing when the buyer can be described by their work, such as the operations leads at companies with several locations. A useful offer gives that person a reason to act before they are ready to buy. A relevant case study, comparison guide, or narrowly scoped consultation can make the first conversation easier.",
          approach: "We start with the companies, roles, and stakeholders involved in the decision. Then we write an ad that explains what the reader will get and why it matters to their job. The form or landing page asks for enough information to handle the inquiry without making the first step unnecessarily long.",
          measurement: "We review whether the people who respond match your target companies and move toward useful sales conversations. If the audience is right but the responses stall, we examine the offer and follow-up. Feedback from sales helps us decide what to change in the next audience or creative test.",
        },
      ],
      [
        "x-ads",
        "X (Twitter) Ads",
        "x.svg",
        "Test short, timely creative on X.",
        "X can be a place to test short ads tied to a timely topic or a specific offer. We keep the message focused and give people a clear reason to click through. Then we look at what those visitors do on the site to decide whether the campaign is worth expanding.",
        {
          fit: "X may be worth a focused test when the audience follows a live conversation and you have something relevant to add. Examples include a product release, an event, or a timely piece of research. The campaign needs a clear reason for someone to leave the conversation and visit your site.",
          approach: "We choose one message and one next step, then write creative that gets to the point quickly. The landing page should pick up that same message and deliver what the ad promised. A short test with a clear start and finish is useful when the opportunity is tied to a date or announcement.",
          measurement: "We decide what response would justify another test before spending. For an event, that could mean registrations from the right audience. For a resource, it could mean readers who take a relevant follow-up action. We review those outcomes alongside visits and engagement when deciding whether to extend the test.",
        },
      ],
    ],
  ],
  [
    "Video & Streaming TV",
    [
      [
        "youtube-ads",
        "YouTube Ads",
        "youtube.svg",
        "Show how your product or service works.",
        "YouTube gives you time to demonstrate a product, explain a service, or show customers what the experience looks like. We plan the opening around what viewers need to see first and give them a clear next step. Viewing data and activity on the destination page help us understand where the video is doing its job.",
        {
          fit: "YouTube is useful when seeing the product or service makes the decision easier. A tour can explain an unfamiliar venue, a demo can make a technical product easier to understand, and a customer story can answer questions that a static ad leaves open. The right video starts with a clear idea of what the viewer needs to learn.",
          approach: "We decide what to show in the opening seconds, when the brand should appear, and what the viewer should do next. A useful next step could be a page with more detail, an appointment form, or a product listing. We match the destination to what the video has already explained.",
          measurement: "We look at viewing patterns to see whether the opening and demonstration are holding attention. We then compare that signal with actions suited to the campaign, such as visits to a product page or booked consultations. Where people drop off helps us choose what to change in the video or the page.",
        },
      ],
      [
        "hulu-disney-plus-ads",
        "Hulu & Disney+ Ads",
        "hulu-disney.png",
        "Put your brand on streaming TV in the markets you serve.",
        "Hulu and Disney+ advertising can put your brand on streaming TV in the markets you serve. We plan around a single message viewers can remember and confirm which placements and formats are available before launch. The campaign goal determines what we measure, from reach to changes in response across the markets where the ads ran.",
        {
          fit: "Streaming TV can make sense when your business wants to build recognition in specific markets. It is a good place to consider a short, memorable spot that shows people what you do and makes the brand easy to recognize later. A realistic market list matters if your team only serves certain locations.",
          approach: "We start with the markets that matter most and one message the audience should remember after the spot ends. We review the creative on a TV screen, check that the business name is easy to see or hear, and confirm which placements and formats are available before finalizing the plan.",
          measurement: "We use the campaign goal to choose what to measure. For awareness, reach and frequency are more useful starting points than clicks. If the goal includes response, we can look at changes in branded searches, site visits, or inquiries in the markets served and account for other campaigns running at the same time.",
        },
      ],
      [
        "roku-ads",
        "Roku Ads",
        "roku.svg",
        "Reach viewers on streaming TV.",
        "Roku Ads help you reach streaming TV viewers with a spot designed for the big screen. We start with the markets you serve and the one thing you want viewers to remember. Planning for both reach and frequency gives us a way to evaluate results and decide whether a larger campaign makes sense.",
        {
          fit: "Roku Ads are worth considering when you have a spot that can tell a simple story on a TV screen and a clear idea of where you want it seen. A regional business might use a focused market test to build recognition before expanding into more areas. The message should still make sense from across the room.",
          approach: "We check how the spot reads on a television, including the size of the text, how long the brand is on screen, and whether the next step is easy to remember. Then we plan where the campaign should run and how often the intended audience should see it.",
          measurement: "We review the reach and frequency reported for the campaign against what we planned. Where a response goal makes sense, we also look at changes in branded traffic or inquiries in the markets served. That combination helps us decide whether to adjust the creative, change the markets, or run a larger test.",
        },
      ],
    ],
  ],
  [
    "Streaming Audio",
    [
      [
        "spotify-ads",
        "Spotify Ads",
        "spotify.svg",
        "Give listeners one message they can remember.",
        "Spotify Ads give you a way to reach people who may be listening away from their screens. We write for the ear, introduce the brand early, and focus on an offer people can remember. A simple next step, such as a short web address or a dedicated campaign page, makes it easier to follow up later.",
        {
          fit: "Spotify Ads suit a message someone can understand while listening and act on later. A new location, an upcoming event, or one clear offer can work well because the listener only has to remember a few details. Think about what the person should be able to recall after the audio ends.",
          approach: "We write the spot to sound natural out loud, introduce the brand early, and give listeners a next step they can remember. That might be a short web address or a campaign page they can find later. We read the script at the intended pace before recording so important details have room to breathe.",
          measurement: "We decide what to measure based on whether the campaign aims for awareness or response. Available delivery data helps us understand how often the spot was heard. Visits to a campaign page, branded searches, or inquiries in the markets served can add context when listeners follow up later.",
        },
      ],
    ],
  ],
  [
    "AI Discovery",
    [
      [
        "chatgpt-ads",
        "ChatGPT Ads",
        "openai.svg",
        "Reach people as they research and compare options in ChatGPT.",
        "ChatGPT Ads can reach people as they research a problem or compare their options. We start by checking account and market eligibility, then look for an offer that fits what someone might need next. The destination page should answer their likely follow-up questions and give them a clear action they can take.",
        {
          fit: "ChatGPT Ads are worth considering when you have a clear offer for someone who has already started researching a problem or comparing options. A decision guide, a detailed product page, or a consultation with a clear scope can help someone take the next step. We confirm account and market eligibility before recommending a test.",
          approach: "We think through what the person may already know and what they still need to decide. That shapes the ad and the page it leads to. If the offer is a consultation, for example, the page should explain who it is for, what the conversation covers, and how to book it.",
          measurement: "We start with a narrow test and agree on a useful action, such as a qualified inquiry or a booking. We check whether the people who arrive are taking that step and use what we learn to refine the offer or destination page before committing more budget.",
        },
      ],
    ],
  ],
] as const;

export const advertisingGroups = channels.map(([title, platforms]) => ({
  title,
  platforms: platforms.map(
    ([slug, name, logo, description, directoryDescription, content]) => ({
      slug,
      name,
      logo: logos[`../assets/advertising/${logo}`],
      href: `/platforms/${slug}/`,
      description,
      directoryDescription,
      ...content,
    }),
  ),
}));

export const advertisingPlatforms = advertisingGroups.flatMap(
  ({ platforms }) => platforms,
);
