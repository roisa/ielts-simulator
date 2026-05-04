import { useState, useEffect, useRef, useCallback } from "react";

/* ─── Font injection ─── */
function useFonts() {
  useEffect(() => {
    const l = document.createElement("link");
    l.href = "https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:ital,wght@0,400;0,600;0,700;1,400;1,600&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap";
    l.rel = "stylesheet";
    document.head.appendChild(l);
  }, []);
}

/* ─── Palette ─── */
const C = {
  navy: "#0B1F3A", navyMid: "#142D50", navyLight: "#1D3D6B",
  cream: "#F8F5EE", creamDark: "#EDE8DC",
  gold: "#C9973A", goldLight: "#E8B860",
  green: "#1A7A50", greenLight: "#2AA96D",
  red: "#C0392B", redLight: "#E85D4A",
  blue: "#1565C0", blueLight: "#4A90D9",
  text: "#1A1A2E", textMid: "#4A5568", textLight: "#8A95A3",
  white: "#FFFFFF", border: "#D8D0C0", borderLight: "#EAE4D8",
  purple: "#6B4FA8",
};

/* ═══════════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════════ */
const GlobalStyle = () => (
  <style>{`
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { font-size: 16px; -webkit-text-size-adjust: 100%; }
    body { background: ${C.creamDark}; overscroll-behavior: none; }
    #root { max-width: 480px; margin: 0 auto; min-height: 100vh; background: ${C.cream}; box-shadow: 0 0 60px rgba(0,0,0,0.15); }
    button { -webkit-tap-highlight-color: transparent; }
    textarea { resize: none; -webkit-appearance: none; }
    input { -webkit-appearance: none; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-thumb { background: ${C.border}; border-radius: 4px; }

    @keyframes slideUp   { from { opacity:0; transform:translateY(24px); } to { opacity:1; transform:translateY(0); } }
    @keyframes fadeIn    { from { opacity:0; } to { opacity:1; } }
    @keyframes pulse     { 0%,100%{transform:scale(1);} 50%{transform:scale(1.04);} }
    @keyframes spin      { from{transform:rotate(0deg);} to{transform:rotate(360deg);} }
    @keyframes timerWarn { 0%,100%{background:${C.red}18; color:${C.red};} 50%{background:${C.red}30; color:${C.redLight};} }
    @keyframes shimmer   { 0%{background-position:-200% center;} 100%{background-position:200% center;} }
    @keyframes popIn     { 0%{transform:scale(0.8);opacity:0;} 100%{transform:scale(1);opacity:1;} }

    .slide-up    { animation: slideUp 0.4s cubic-bezier(.22,.68,0,1.2) both; }
    .fade-in     { animation: fadeIn 0.3s ease both; }
    .pop-in      { animation: popIn 0.35s cubic-bezier(.22,.68,0,1.4) both; }
    .timer-warn  { animation: timerWarn 1s ease-in-out infinite; }

    button:active { transform: scale(0.96); transition: transform 0.1s; }

    /* Safe area support for notched phones */
    .safe-bottom { padding-bottom: max(12px, env(safe-area-inset-bottom)); }
  `}</style>
);

/* ═══════════════════════════════════════════════════
   IELTS TEST DATA
═══════════════════════════════════════════════════ */

/* ── Reading ── */
const READING = {
  title: "The Rise of Vertical Farming",
  text: `As global populations continue to surge and arable land becomes increasingly scarce, a new agricultural paradigm is quietly transforming the way we think about food production. Vertical farming — the practice of cultivating crops in stacked layers within controlled indoor environments — has evolved from a futuristic concept into a commercially viable industry generating billions of dollars annually.

The appeal of vertical farming lies in its extraordinary efficiency. Traditional agriculture is a notoriously land-intensive endeavour; a conventional farm producing one kilogram of lettuce might require 100 square metres of soil. A vertical farm can replicate that yield in a fraction of the footprint by stacking growing trays from floor to ceiling under precisely calibrated LED lighting. Water usage is similarly transformed: hydroponics and aeroponics systems recirculate nutrients and moisture, reducing water consumption by up to 95% compared to conventional field cultivation.

Perhaps the most compelling advantage of vertical farming is its geographic independence. Because crops grow in sealed, climate-controlled facilities, produce can be cultivated in the heart of a desert city, atop an urban skyscraper, or inside a repurposed warehouse in a cold Nordic country. This proximity to urban consumers dramatically shortens supply chains, reducing the carbon footprint associated with long-distance transportation and enabling retailers to offer genuinely fresh, pesticide-free produce to city dwellers.

Critics, however, are quick to highlight the considerable energy demands of vertical farming operations. Artificial lighting alone can account for over 60% of operating costs. When powered by fossil fuels, the environmental credentials of indoor agriculture begin to look decidedly questionable. A 2019 study published in the journal Nature Plants calculated that, depending on the local energy mix, vertical farms could produce between 50 and 100 times more carbon dioxide per kilogram of lettuce than conventional outdoor farming. Proponents counter that the rapid expansion of renewable energy infrastructure — solar, wind, and geothermal — will gradually neutralise this disadvantage, and several pioneering facilities already operate entirely on clean energy.

The economic calculus of vertical farming is equally complex. While capital expenditure for establishing a facility is substantial — typically several million dollars — the long-term operational economics can be attractive, particularly for high-value crops such as herbs, microgreens, and premium salad leaves. Mass-market staples like wheat, corn, and rice remain firmly outside the economic reach of vertical farming due to their relatively low market value and high energy requirements. This has led some analysts to conclude that vertical farming will complement rather than replace conventional agriculture.

The social dimensions of vertical farming also merit attention. Proponents argue that community-scale indoor farms can revitalise urban economies, create skilled employment in areas of industrial decline, and bring fresh, nutritious food to so-called food deserts — urban neighbourhoods with limited access to affordable produce. In cities like Newark, New Jersey and Shenzhen, China, ambitious vertical farming projects have already begun to demonstrate these possibilities.

Looking ahead, the trajectory of vertical farming will depend substantially on technological progress. Advances in LED efficiency, artificial intelligence-driven crop monitoring, and CRISPR-based plant genetics are all promising to reduce costs and improve yields. The question is no longer whether vertical farming is scientifically feasible, but whether it can achieve the economies of scale necessary to compete with, and ultimately reshape, the conventional food system.`,
  questions: [
    { id:"r1", type:"mcq", q:"What is the primary driver of interest in vertical farming according to paragraph 1?", opts:["Desire to grow exotic crops","Growing populations and decreasing arable land","Availability of cheaper electricity","Government subsidies"], ans:1, exp:"Paragraph 1 states 'As global populations continue to surge and arable land becomes increasingly scarce' — directly identifying these twin pressures as the core drivers." },
    { id:"r2", type:"mcq", q:"By how much can vertical farms reduce water consumption compared to conventional farming?", opts:["Up to 50%","Up to 70%","Up to 95%","Up to 100%"], ans:2, exp:"Paragraph 2 states water consumption is reduced 'by up to 95% compared to conventional field cultivation' through recirculating hydroponic and aeroponic systems." },
    { id:"r3", type:"tfng", q:"Vertical farming is only viable in warm, sunny climates.", opts:["TRUE","FALSE","NOT GIVEN"], ans:1, exp:"Paragraph 3 explicitly contradicts this: crops can grow 'inside a repurposed warehouse in a cold Nordic country' because facilities are climate-controlled." },
    { id:"r4", type:"tfng", q:"The 2019 Nature Plants study concluded that vertical farms always produce more CO₂ than conventional farms.", opts:["TRUE","FALSE","NOT GIVEN"], ans:1, exp:"The study found CO₂ output varies 'depending on the local energy mix' — not that vertical farms always produce more. The word 'always' makes this FALSE." },
    { id:"r5", type:"tfng", q:"Some vertical farming facilities currently operate entirely on renewable energy.", opts:["TRUE","FALSE","NOT GIVEN"], ans:0, exp:"Paragraph 4 confirms: 'several pioneering facilities already operate entirely on clean energy.' This is TRUE." },
    { id:"r6", type:"mcq", q:"Which crops are described as economically unviable for vertical farming?", opts:["Herbs and microgreens","Premium salad leaves","Wheat, corn, and rice","High-value vegetables"], ans:2, exp:"Paragraph 5: 'Mass-market staples like wheat, corn, and rice remain firmly outside the economic reach of vertical farming.'" },
    { id:"r7", type:"mcq", q:"What conclusion do analysts draw about the future relationship between vertical and conventional farming?", opts:["Vertical farming will replace conventional farming","Conventional farming will remain entirely dominant","They will function as complementary systems","They will merge into a hybrid system"], ans:2, exp:"Paragraph 5 concludes: 'vertical farming will complement rather than replace conventional agriculture.'" },
    { id:"r8", type:"tfng", q:"CRISPR technology is already being used commercially in all vertical farms.", opts:["TRUE","FALSE","NOT GIVEN"], ans:2, exp:"The passage only describes CRISPR as a future 'promising' technology — its current commercial deployment is NOT GIVEN." },
    { id:"r9", type:"mcq", q:"According to paragraph 6, what social benefit could vertical farming bring to food deserts?", opts:["Lower food prices globally","Access to fresh, nutritious produce","Elimination of food banks","Reduced restaurant costs"], ans:1, exp:"Paragraph 6 describes vertical farms bringing 'fresh, nutritious food to so-called food deserts — urban neighbourhoods with limited access to affordable produce.'" },
    { id:"r10", type:"mcq", q:"What does the final paragraph identify as the key remaining challenge?", opts:["Scientific feasibility","Consumer acceptance","Regulatory approval","Achieving economies of scale"], ans:3, exp:"The final paragraph: 'The question is no longer whether vertical farming is scientifically feasible, but whether it can achieve the economies of scale necessary.'" },
  ],
};

/* ── Listening ── */
const LISTENING = {
  title: "Greystone University — Student Housing Enquiry",
  script: `[Section 1 — A conversation between a student and a housing officer at a UK university]

OFFICER: Good morning, Greystone University Housing Office, how can I help you?

STUDENT: Oh, hello. I'm a new international student starting in September. I was hoping to get some information about on-campus accommodation.

OFFICER: Of course! Could I take your name and student ID first?

STUDENT: Sure — my name is Kenji Watanabe, that's K-E-N-J-I, Watanabe, W-A-T-A-N-A-B-E. My student ID is GU4418920.

OFFICER: Thank you, Kenji. And what course will you be studying?

STUDENT: I'm starting a two-year Master's in Environmental Policy.

OFFICER: Wonderful. So we have three accommodation options for postgraduate students. The first is Hartley Hall — that's our most popular option. It's a twelve-minute walk from the main campus. Rooms are en-suite and include a shared kitchen on each floor.

STUDENT: How much does that cost per week?

OFFICER: Hartley Hall is £165 per week, all bills included. The contract runs from the 1st of September to the 30th of June.

STUDENT: That sounds reasonable. What's the second option?

OFFICER: The second is Meridian Court — it's a bit further, about a twenty-five-minute bus ride, but the rooms are significantly larger. Studio apartments with your own kitchenette. Those are £195 per week.

STUDENT: And the third?

OFFICER: The third option is Whitfield House. It's the closest to campus — just a five-minute walk — and it caters specifically to international students. There's a dedicated common room with regular cultural events. Rooms are standard single without en-suite, but the bathroom facilities are very well maintained. That's £140 per week.

STUDENT: I think I like the sound of Whitfield House, actually. The community aspect is important to me.

OFFICER: Excellent choice. To apply, you'll need to complete Form HA-7 on the student portal. You'll need your passport number, proof of enrollment, and a deposit of £350.

STUDENT: Is the deposit refundable?

OFFICER: Yes, fully refundable provided there's no damage to the room. The deadline to apply for September entry is the 15th of July.

STUDENT: And if I need to contact you again, what's the best way?

OFFICER: You can email us at housing@greystone.ac.uk, or call this number — extension 2241 — between 9am and 4pm Monday to Friday.

STUDENT: Perfect. Thank you so much for your help.

OFFICER: My pleasure. Good luck with your studies, Kenji!`,
  questions: [
    { id:"l1", type:"fill", q:"The student's family name is ________.", opts:["Watanabe","Tanaka","Yamamoto","Nakamura"], ans:"Watanabe", ansIdx:0, exp:"The student spells his surname: 'W-A-T-A-N-A-B-E — Watanabe.'" },
    { id:"l2", type:"fill", q:"The student is studying a Master's in ________ Policy.", opts:["Environmental","International","Economic","Social"], ans:"Environmental", ansIdx:0, exp:"He states: 'I'm starting a two-year Master's in Environmental Policy.'" },
    { id:"l3", type:"mcq", q:"How far is Hartley Hall from the main campus?", opts:["5 minutes walking","12 minutes walking","25 minutes by bus","20 minutes walking"], ans:1, exp:"The officer says Hartley Hall is 'a twelve-minute walk from the main campus.'" },
    { id:"l4", type:"mcq", q:"What is the weekly rent at Meridian Court?", opts:["£140","£165","£195","£210"], ans:2, exp:"The officer states Meridian Court costs '£195 per week.'" },
    { id:"l5", type:"mcq", q:"Which accommodation option did the student choose?", opts:["Hartley Hall","Meridian Court","Whitfield House","Still undecided"], ans:2, exp:"The student says: 'I think I like the sound of Whitfield House, actually.'" },
    { id:"l6", type:"fill", q:"The application form the student must complete is Form ________.", opts:["HA-7","HA-3","HB-7","A-17"], ans:"HA-7", ansIdx:0, exp:"The officer specifies: 'you'll need to complete Form HA-7 on the student portal.'" },
    { id:"l7", type:"mcq", q:"What is the deposit amount required?", opts:["£250","£300","£350","£400"], ans:2, exp:"The officer states 'a deposit of £350.'" },
    { id:"l8", type:"fill", q:"The housing office email address is housing@________.ac.uk.", opts:["greystone","graystone","greystones","grey-stone"], ans:"greystone", ansIdx:0, exp:"The officer provides: 'housing@greystone.ac.uk.'" },
  ],
};

/* ── Writing ── */
const WRITING = {
  task1: {
    title: "Writing Task 1 — Graph Description (Academic)",
    instruction: "The chart below shows the percentage of households with internet access in four countries (UK, Germany, Brazil, India) in 2005, 2010, and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",
    chartData: [
      { country: "🇬🇧 UK",      y2005:57, y2010:73, y2020:96, color: C.navyLight },
      { country: "🇩🇪 Germany", y2005:61, y2010:79, y2020:94, color: C.blue },
      { country: "🇧🇷 Brazil",  y2005:13, y2010:35, y2020:74, color: C.green },
      { country: "🇮🇳 India",   y2005:2,  y2010:7,  y2020:43, color: C.gold },
    ],
    minWords: 150,
    minutes: 20,
    sample: `The bar chart illustrates the proportion of households with internet access in four countries — the UK, Germany, Brazil, and India — across three time points: 2005, 2010, and 2020.

Overall, all four nations experienced substantial growth in household internet penetration over the fifteen-year period. Developed economies consistently maintained higher rates, while developing nations showed more dramatic relative gains, particularly in the final decade.

In 2005, the UK and Germany led with 57% and 61% of households connected respectively, while Brazil lagged at just 13%, and India's rate was negligible at only 2%. By 2010, both European countries had climbed into the mid-to-high seventies — the UK reaching 73% and Germany 79% — while Brazil improved considerably to 35%, though India remained at a modest 7%.

The period from 2010 to 2020 saw the most dramatic changes. The UK and Germany effectively reached saturation at 96% and 94% respectively. Brazil more than doubled its figure to 74%, and India recorded the most striking relative increase — rising from 7% to 43%, a sixfold improvement, albeit from a very low baseline.

In conclusion, while developed nations approached universal internet access, developing economies demonstrated remarkable catch-up growth, narrowing — though not eliminating — the digital divide.`,
  },
  task2: {
    title: "Writing Task 2 — Academic Essay",
    instruction: "Some people believe that university education should be free for all students, funded entirely by the government. Others argue that students themselves should bear the cost of their higher education. Discuss both views and give your own opinion. Write at least 250 words.",
    minWords: 250,
    minutes: 40,
    sample: `The question of who should finance higher education is one of considerable societal importance, with advocates on both sides presenting compelling arguments. While I acknowledge the merits of each perspective, I ultimately believe a balanced, income-sensitive funding model best serves the interests of society.

Proponents of free university education argue that access to higher learning should be independent of financial circumstance. Talented students from low-income households may be deterred by significant tuition fees, creating a system in which educational opportunity is stratified along socioeconomic lines. Moreover, a more highly educated population generates broad collective benefits — greater innovation, increased tax revenues, and reduced reliance on social welfare — that justify public investment in higher education as a societal good.

Conversely, advocates for student-funded education contend that individuals who attend university are the primary beneficiaries of their degrees, enjoying enhanced career prospects and considerably higher lifetime earnings. It therefore appears reasonable that graduates contribute to the cost through income-contingent repayment schemes, which protect lower earners while ensuring those who benefit most also contribute most. Proponents further argue that tuition fees incentivise universities to improve teaching quality and operational efficiency in response to student demand.

In my view, neither extreme is wholly satisfactory. Fully free education risks straining public finances and reducing institutional accountability, while full privatisation risks entrenching inequality and discouraging participation among disadvantaged groups. A progressive model — in which tuition is subsidised or free for students from lower-income backgrounds, while higher earners repay a portion of costs after graduation — most effectively reconciles individual benefit with collective responsibility.

In conclusion, the funding of higher education demands careful balance between equity and fiscal sustainability. A means-tested, income-sensitive model represents the most defensible and socially equitable approach.`,
  },
};

/* ── Speaking ── */
const SPEAKING = [
  {
    part: 1, title: "Introduction & Interview", icon: "👋",
    duration: 270, prep: null,
    description: "The examiner will ask you general questions about yourself and familiar topics.",
    questions: [
      "Let's talk about your hometown. Where are you from, and what do you like most about it?",
      "Do you prefer living in a city or in the countryside? Why?",
      "What do you usually do in your free time?",
      "Do you enjoy reading? What kinds of books or articles do you read?",
      "How important is music in your daily life?",
    ],
    tips: "Extend your answers to 3–4 sentences. Use varied vocabulary and avoid very short yes/no responses. It's natural to pause briefly before answering.",
    bandTips: {
      "Fluency": "Speak without long pauses. Aim for a natural conversational pace.",
      "Vocabulary": "Use precise words. Avoid repeating the same adjectives.",
      "Grammar": "Use a mix of tenses. Don't only speak in present tense.",
      "Pronunciation": "Speak clearly. Stress key words in each sentence.",
    },
  },
  {
    part: 2, title: "Individual Long Turn", icon: "🗣️",
    duration: 120, prep: 60,
    description: "You will be given a cue card and have 1 minute to prepare, then speak for 1–2 minutes.",
    cueCard: {
      prompt: "Describe a memorable journey you have taken.",
      points: ["Where you went","Who you went with","What you did during the journey","Why this journey was particularly memorable"],
    },
    tips: "Use your 1-minute prep time to jot down key words. Cover all four bullet points. Aim to speak for the full 2 minutes. Use narrative past tenses accurately.",
    bandTips: {
      "Task completion": "Address ALL bullet points on the cue card.",
      "Coherence": "Use sequencing language: 'First…', 'After that…', 'Finally…'",
      "Detail": "Include specific examples — dates, places, names — to add authenticity.",
      "Timing": "Practise speaking for a full 2 minutes without stopping.",
    },
  },
  {
    part: 3, title: "Two-Way Discussion", icon: "💬",
    duration: 300, prep: null,
    description: "The examiner will ask abstract, topic-related questions for a deeper discussion.",
    questions: [
      "How has the way people travel changed over the last few decades?",
      "What impact does mass tourism have on local communities and the environment?",
      "Do you think virtual travel experiences — using VR technology — could ever replace real travel?",
      "Some people say travel broadens the mind. To what extent do you agree?",
      "How might climate change affect international travel in the future?",
    ],
    tips: "Express and justify your opinions using hedging language ('I tend to think…', 'It could be argued…'). Engage with abstract ideas and show awareness of multiple perspectives.",
    bandTips: {
      "Opinion": "Give a clear position, then justify it with reasons and examples.",
      "Hedging": "Use 'I tend to think', 'It could be argued', 'In many cases'.",
      "Speculation": "Use 'might', 'could', 'is likely to' for future/uncertain topics.",
      "Complexity": "Acknowledge counterarguments before restating your view.",
    },
  },
];

/* ─── Band calculation ─── */
const calcBand = (correct, total) => {
  const pct = correct / total;
  if (pct >= 0.90) return 8.5;
  if (pct >= 0.80) return 7.5;
  if (pct >= 0.70) return 6.5;
  if (pct >= 0.60) return 6.0;
  if (pct >= 0.50) return 5.5;
  if (pct >= 0.40) return 5.0;
  return 4.0;
};

const getBandLabel = (b) => {
  if (b >= 8.5) return "Expert";
  if (b >= 7.5) return "Very Good";
  if (b >= 6.5) return "Competent";
  if (b >= 6.0) return "Modest";
  return "Limited";
};

const getBandColor = (b) => {
  if (b >= 7.5) return C.green;
  if (b >= 6.0) return C.gold;
  return C.red;
};

const fmtTime = (s) => {
  if (s === null || s === undefined) return "--:--";
  return `${String(Math.floor(s / 60)).padStart(2,"0")}:${String(Math.abs(s) % 60).padStart(2,"0")}`;
};

/* ═══════════════════════════════════════════════════
   SHARED COMPONENTS
═══════════════════════════════════════════════════ */

function TopBar({ title, onBack, time, urgentTime = false }) {
  return (
    <div style={{
      position: "sticky", top: 0, zIndex: 100,
      background: "rgba(248,245,238,0.95)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      borderBottom: `1px solid ${C.borderLight}`,
      padding: "10px 16px",
      display: "flex", alignItems: "center", gap: 10,
    }}>
      <button onClick={onBack} style={{
        width: 36, height: 36, borderRadius: 10,
        border: `1.5px solid ${C.border}`,
        background: C.white, cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20, color: C.navy, flexShrink: 0,
        fontFamily: "system-ui",
      }}>‹</button>
      <span style={{
        flex: 1, fontWeight: 600, fontSize: 15,
        color: C.navy, fontFamily: "'IBM Plex Sans', sans-serif",
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>{title}</span>
      {time != null && (
        <span className={urgentTime ? "timer-warn" : ""} style={{
          fontFamily: "'IBM Plex Mono', monospace",
          fontSize: 13, fontWeight: 600,
          color: urgentTime ? C.red : C.textMid,
          padding: "4px 10px", borderRadius: 8,
          background: urgentTime ? `${C.red}15` : C.creamDark,
          flexShrink: 0,
          transition: "all 0.3s",
        }}>{time}</span>
      )}
    </div>
  );
}

function Tag({ children, color = C.navy }) {
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", borderRadius: 20,
      background: `${color}15`, color, fontSize: 11, fontWeight: 700,
      letterSpacing: "0.06em", textTransform: "uppercase",
      border: `1px solid ${color}25`,
    }}>{children}</span>
  );
}

function Card({ children, style = {} }) {
  return (
    <div style={{
      background: C.white, borderRadius: 14,
      border: `1px solid ${C.borderLight}`,
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      ...style,
    }}>{children}</div>
  );
}

function ProgressPills({ total, current, answered, correct, submitted, onSelect }) {
  return (
    <div style={{
      display: "flex", gap: 5, overflowX: "auto",
      padding: "10px 16px", background: C.white,
      borderBottom: `1px solid ${C.borderLight}`,
      WebkitOverflowScrolling: "touch",
    }}>
      {Array.from({ length: total }, (_, i) => {
        const isAnswered = answered[i];
        const isCurrent = i === current;
        const isCorrect = submitted && isAnswered !== undefined;
        return (
          <button key={i} onClick={() => onSelect(i)} style={{
            width: 30, height: 30, borderRadius: 8, border: "none",
            flexShrink: 0, cursor: "pointer",
            fontWeight: 700, fontSize: 11,
            background: submitted && isAnswered !== undefined
              ? (correct?.[i] ? C.green : C.red)
              : isCurrent ? C.navy : (isAnswered !== undefined ? `${C.navy}40` : C.creamDark),
            color: (isCurrent || (submitted && isAnswered !== undefined)) ? C.white : C.textLight,
            transform: isCurrent ? "scale(1.1)" : "scale(1)",
            transition: "all 0.15s",
          }}>{i + 1}</button>
        );
      })}
    </div>
  );
}

function OptionButton({ label, selected, correct, wrong, onClick, disabled }) {
  const bg = correct ? `${C.green}12` : wrong ? `${C.red}10` : selected ? `${C.navy}08` : C.white;
  const borderColor = correct ? C.green : wrong ? C.red : selected ? C.navy : C.border;
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: "100%", padding: "13px 16px",
      borderRadius: 12, border: `2px solid ${borderColor}`,
      background: bg, cursor: disabled ? "default" : "pointer",
      textAlign: "left", fontFamily: "'IBM Plex Sans', sans-serif",
      fontSize: 14, color: C.text, lineHeight: 1.5,
      display: "flex", alignItems: "flex-start", gap: 10,
      transition: "all 0.15s",
    }}>
      <span style={{
        width: 22, height: 22, minWidth: 22, borderRadius: "50%", marginTop: 1,
        border: `2px solid ${borderColor}`,
        background: (selected || correct) ? borderColor : "transparent",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 10, color: C.white, flexShrink: 0,
      }}>
        {correct && "✓"}{wrong && "✗"}{selected && !correct && !wrong && "●"}
      </span>
      <span>{label}</span>
    </button>
  );
}

function ExplanationBox({ text }) {
  return (
    <div className="pop-in" style={{
      marginTop: 14, padding: "12px 14px", borderRadius: 12,
      background: `${C.blue}0D`, border: `1px solid ${C.blue}25`,
    }}>
      <p style={{ fontSize: 12, color: C.blue, fontWeight: 700, marginBottom: 5 }}>💡 Explanation</p>
      <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.65 }}>{text}</p>
    </div>
  );
}

function NavButtons({ onPrev, onNext, onSubmit, isFirst, isLast, submitted, answeredCount, totalCount }) {
  return (
    <div className="safe-bottom" style={{
      position: "fixed", bottom: 0,
      left: "50%", transform: "translateX(-50%)",
      width: "100%", maxWidth: 480,
      padding: "12px 16px",
      background: "rgba(248,245,238,0.97)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      borderTop: `1px solid ${C.borderLight}`,
      display: "flex", gap: 10,
    }}>
      <button onClick={onPrev} disabled={isFirst} style={{
        flex: 1, padding: "13px", borderRadius: 11,
        border: `1.5px solid ${C.border}`, background: C.white,
        cursor: isFirst ? "not-allowed" : "pointer",
        fontSize: 14, color: C.textMid,
        fontFamily: "'IBM Plex Sans', sans-serif",
        opacity: isFirst ? 0.35 : 1,
      }}>← Prev</button>

      {!isLast ? (
        <button onClick={onNext} style={{
          flex: 2, padding: "13px", borderRadius: 11, border: "none",
          background: C.navy, cursor: "pointer",
          fontSize: 14, color: C.white, fontWeight: 700,
          fontFamily: "'IBM Plex Sans', sans-serif",
        }}>Next →</button>
      ) : (
        <button onClick={onSubmit} disabled={submitted} style={{
          flex: 2, padding: "13px", borderRadius: 11, border: "none",
          background: submitted ? C.green : `linear-gradient(90deg, ${C.navy}, ${C.navyLight})`,
          cursor: submitted ? "default" : "pointer",
          fontSize: 13, color: C.white, fontWeight: 700,
          fontFamily: "'IBM Plex Sans', sans-serif",
          opacity: submitted ? 0.75 : 1,
        }}>
          {submitted ? `✓ Submitted ${answeredCount}/${totalCount}` : `Submit (${answeredCount}/${totalCount})`}
        </button>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SCREEN: HOME
═══════════════════════════════════════════════════ */
function HomeScreen({ setScreen, results }) {
  const modules = [
    { key:"reading",   icon:"📖", label:"Reading",   sub:"60 min · 10 Questions",     color:C.navyLight },
    { key:"listening", icon:"🎧", label:"Listening", sub:"30 min · 8 Questions",      color:C.green    },
    { key:"writing",   icon:"✍️", label:"Writing",   sub:"60 min · Task 1 + Task 2",  color:C.gold     },
    { key:"speaking",  icon:"🎙️", label:"Speaking",  sub:"15 min · 3 Parts",          color:C.purple   },
  ];
  const done = Object.keys(results).length;
  const overallBands = Object.values(results).map(r => r.band).filter(Boolean);
  const overall = overallBands.length ? (overallBands.reduce((a,b)=>a+b,0)/overallBands.length).toFixed(1) : null;

  return (
    <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column" }}>
      {/* Hero header */}
      <div style={{
        padding: "52px 20px 28px",
        background: `linear-gradient(160deg, ${C.navy} 0%, ${C.navyMid} 100%)`,
        position: "relative", overflow: "hidden",
      }}>
        {/* Decorative circles */}
        <div style={{ position:"absolute", top:-40, right:-40, width:160, height:160, borderRadius:"50%", background:"rgba(255,255,255,0.03)" }} />
        <div style={{ position:"absolute", bottom:-20, left:-20, width:100, height:100, borderRadius:"50%", background:"rgba(255,255,255,0.03)" }} />

        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:24 }}>
          <div style={{ width:40, height:40, borderRadius:12, background:`linear-gradient(135deg,${C.gold},${C.goldLight})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, boxShadow:`0 4px 12px ${C.gold}40` }}>🎓</div>
          <div>
            <div style={{ fontFamily:"'IBM Plex Serif',serif", color:C.cream, fontSize:19, fontWeight:700, letterSpacing:"-0.01em" }}>IELTS Simulator</div>
            <div style={{ fontSize:11, color:"#8BA5C8" }}>Academic Mock Test · 2025</div>
          </div>
        </div>

        {overall ? (
          <div style={{ padding:"16px 18px", borderRadius:14, background:"rgba(255,255,255,0.07)", border:"1px solid rgba(255,255,255,0.12)", marginBottom:18 }}>
            <div style={{ fontSize:11, color:"#8BA5C8", marginBottom:4, textTransform:"uppercase", letterSpacing:"0.08em" }}>Your Overall Band Score</div>
            <div style={{ display:"flex", alignItems:"baseline", gap:8 }}>
              <span style={{ fontFamily:"'IBM Plex Mono',monospace", fontSize:48, fontWeight:700, color:C.gold, lineHeight:1 }}>{overall}</span>
              <span style={{ fontSize:16, color:C.cream, fontFamily:"'IBM Plex Serif',serif" }}>{getBandLabel(parseFloat(overall))}</span>
            </div>
          </div>
        ) : (
          <div>
            <h1 style={{ fontFamily:"'IBM Plex Serif',serif", color:C.white, fontSize:24, fontWeight:700, lineHeight:1.3, marginBottom:6 }}>
              Full IELTS Practice Test
            </h1>
            <p style={{ color:"#8BA5C8", fontSize:14, lineHeight:1.6 }}>
              Complete all 4 modules for your band score analysis and detailed question review.
            </p>
          </div>
        )}

        {/* Progress */}
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
            <span style={{ fontSize:11, color:"#8BA5C8", textTransform:"uppercase", letterSpacing:"0.08em" }}>Progress</span>
            <span style={{ fontSize:11, color:C.gold, fontWeight:700 }}>{done}/4 modules</span>
          </div>
          <div style={{ height:5, background:"rgba(255,255,255,0.1)", borderRadius:3 }}>
            <div style={{
              height:"100%", borderRadius:3,
              width:`${(done/4)*100}%`,
              background:`linear-gradient(90deg,${C.gold},${C.goldLight})`,
              transition:"width 0.8s cubic-bezier(.22,.68,0,1.2)",
            }} />
          </div>
        </div>
      </div>

      {/* Module cards */}
      <div style={{ flex:1, padding:"20px 16px 24px", background:C.creamDark }}>
        <p style={{ fontSize:11, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", color:C.textLight, marginBottom:12 }}>Select a Module</p>

        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {modules.map((m, i) => {
            const r = results[m.key];
            return (
              <button key={m.key} onClick={() => setScreen(m.key)} className="slide-up" style={{
                width:"100%", border:"none", borderRadius:16, padding:"16px",
                background:C.white, cursor:"pointer",
                display:"flex", alignItems:"center", gap:14,
                boxShadow:"0 2px 10px rgba(0,0,0,0.06)",
                textAlign:"left",
                animationDelay: `${i*0.07}s`,
              }}>
                <div style={{
                  width:52, height:52, borderRadius:14, flexShrink:0,
                  background: r ? `${C.green}15` : `${m.color}12`,
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:24, position:"relative",
                }}>
                  {r ? "✅" : m.icon}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ fontWeight:700, color:C.text, fontSize:15, marginBottom:2 }}>{m.label}</div>
                  <div style={{ fontSize:12, color:C.textLight }}>{m.sub}</div>
                  {r && (
                    <div style={{ marginTop:6, display:"flex", alignItems:"center", gap:8 }}>
                      <div style={{ height:4, flex:1, background:C.creamDark, borderRadius:2 }}>
                        <div style={{ height:"100%", width:`${(r.band/9)*100}%`, background:getBandColor(r.band), borderRadius:2 }} />
                      </div>
                      <span style={{ fontSize:11, color:getBandColor(r.band), fontWeight:700, flexShrink:0 }}>B {r.band}</span>
                    </div>
                  )}
                </div>
                <span style={{ color:C.textLight, fontSize:22, flexShrink:0 }}>›</span>
              </button>
            );
          })}
        </div>

        {done >= 2 && (
          <button onClick={() => setScreen("results")} style={{
            width:"100%", padding:"16px", borderRadius:14, border:"none",
            background:`linear-gradient(90deg,${C.navy},${C.navyLight})`,
            color:C.white, fontWeight:700, fontSize:15, cursor:"pointer",
            marginTop:14, fontFamily:"'IBM Plex Sans',sans-serif",
            boxShadow:`0 6px 20px ${C.navy}35`,
          }}>
            📊 View Full Results & Analysis →
          </button>
        )}

        <div style={{ marginTop:16, padding:"14px 16px", borderRadius:12, background:`${C.gold}12`, border:`1px solid ${C.gold}28` }}>
          <p style={{ fontSize:12, color:C.gold, fontWeight:700, marginBottom:4 }}>💡 Test Strategy</p>
          <p style={{ fontSize:12, color:C.textMid, lineHeight:1.65 }}>
            Start with Reading or Listening. Each module gives instant feedback and detailed explanations after submission. Writing tasks include Band 8 sample answers.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SCREEN: READING
═══════════════════════════════════════════════════ */
function ReadingScreen({ onFinish, onBack }) {
  const qs = READING.questions;
  const [qIdx, setQIdx]     = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [showPassage, setShowPassage] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (submitted) return;
    const id = setInterval(() => setTimeLeft(t => Math.max(0, t-1)), 1000);
    return () => clearInterval(id);
  }, [submitted]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top:0, behavior:"smooth" });
  }, [qIdx]);

  const q = qs[qIdx];
  const answerMap = {};
  const correctMap = {};

  if (submitted) {
    qs.forEach((qq, i) => {
      answerMap[i] = answers[qq.id] !== undefined;
      correctMap[i] = q.type === "fill"
        ? answers[qq.id] === qq.ans
        : answers[qq.id] === qq.ans;
    });
  }

  const handleSelect = (val) => {
    if (!submitted) setAnswers(a => ({ ...a, [q.id]: val }));
  };

  const handleSubmit = () => {
    let correct = 0;
    qs.forEach(qq => {
      if (qq.type === "fill" ? answers[qq.id] === qq.ans : answers[qq.id] === qq.ans) correct++;
    });
    const band = calcBand(correct, qs.length);
    setSubmitted(true);
    setTimeout(() => onFinish({ band, correct, total: qs.length, answers }), 300);
  };

  const answeredCount = Object.keys(answers).length;

  if (showPassage) return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <TopBar title="Reading Passage" onBack={() => setShowPassage(false)} time={fmtTime(timeLeft)} urgentTime={timeLeft < 300} />
      <div style={{ flex:1, overflow:"auto", padding:"16px 16px 40px", WebkitOverflowScrolling:"touch" }}>
        <h2 style={{ fontFamily:"'IBM Plex Serif',serif", fontSize:18, fontWeight:700, color:C.navy, marginBottom:16, lineHeight:1.3 }}>{READING.title}</h2>
        {READING.text.split("\n\n").map((p, i) => (
          <p key={i} style={{ fontSize:14, lineHeight:1.9, color:C.text, marginBottom:16, textAlign:"justify" }}>{p}</p>
        ))}
      </div>
    </div>
  );

  const correctArr = submitted ? qs.map(qq => qq.type === "fill" ? answers[qq.id] === qq.ans : answers[qq.id] === qq.ans) : [];

  return (
    <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh" }}>
      <TopBar
        title={`Reading · Q ${qIdx+1} of ${qs.length}`}
        onBack={onBack}
        time={fmtTime(timeLeft)}
        urgentTime={timeLeft < 300}
      />
      <ProgressPills
        total={qs.length} current={qIdx}
        answered={qs.reduce((acc,qq,i) => { if(answers[qq.id]!==undefined) acc[i]=true; return acc; }, {})}
        correct={submitted ? correctArr.reduce((acc,v,i) => { acc[i]=v; return acc; }, {}) : {}}
        submitted={submitted}
        onSelect={setQIdx}
      />

      <div ref={scrollRef} style={{ flex:1, overflow:"auto", padding:"16px 16px 140px", WebkitOverflowScrolling:"touch" }}>
        {/* Passage link */}
        <button onClick={() => setShowPassage(true)} style={{
          width:"100%", padding:"10px 14px", borderRadius:10,
          border:`1.5px solid ${C.border}`, background:C.white,
          cursor:"pointer", display:"flex", justifyContent:"space-between", alignItems:"center",
          marginBottom:18, fontFamily:"'IBM Plex Sans',sans-serif",
        }}>
          <span style={{ fontSize:13, color:C.textMid }}>📄 {READING.title}</span>
          <span style={{ fontSize:12, color:C.navyLight, fontWeight:700 }}>Read Passage ›</span>
        </button>

        {/* Q type tag */}
        <div style={{ marginBottom:12 }}>
          <Tag color={C.navyLight}>
            {q.type==="mcq" ? "Multiple Choice" : q.type==="tfng" ? "True / False / Not Given" : "Fill in the Blank"}
          </Tag>
        </div>

        <p style={{ fontSize:15.5, fontWeight:500, color:C.text, lineHeight:1.7, marginBottom:20 }}>
          <span style={{ color:C.navyLight, fontWeight:700, fontFamily:"'IBM Plex Mono',monospace" }}>Q{qIdx+1}. </span>
          {q.q}
        </p>

        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {q.opts.map((opt, i) => {
            const val = q.type==="fill" ? opt : i;
            const selected = answers[q.id] === val;
            const isCorrect = submitted && val === q.ans;
            const isWrong   = submitted && selected && val !== q.ans;
            return (
              <OptionButton
                key={i} label={opt}
                selected={selected} correct={isCorrect} wrong={isWrong}
                onClick={() => handleSelect(val)} disabled={submitted}
              />
            );
          })}
        </div>

        {submitted && <ExplanationBox text={q.exp} />}
      </div>

      <NavButtons
        onPrev={() => setQIdx(i => Math.max(0,i-1))}
        onNext={() => setQIdx(i => Math.min(qs.length-1,i+1))}
        onSubmit={handleSubmit}
        isFirst={qIdx===0} isLast={qIdx===qs.length-1}
        submitted={submitted}
        answeredCount={answeredCount}
        totalCount={qs.length}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SCREEN: LISTENING
═══════════════════════════════════════════════════ */
function ListeningScreen({ onFinish, onBack }) {
  const qs = LISTENING.questions;
  const [phase, setPhase] = useState("intro"); // intro | transcript | questions
  const [qIdx, setQIdx]   = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (phase !== "questions" || submitted) return;
    const id = setInterval(() => setTimeLeft(t => Math.max(0,t-1)), 1000);
    return () => clearInterval(id);
  }, [phase, submitted]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top:0, behavior:"smooth" });
  }, [qIdx]);

  const q = qs[qIdx];
  const answeredCount = Object.keys(answers).length;

  const handleSelect = (val) => {
    if (!submitted) setAnswers(a => ({ ...a, [q.id]: val }));
  };

  const handleSubmit = () => {
    let correct = 0;
    qs.forEach(qq => { if (answers[qq.id] === qq.ans) correct++; });
    const band = calcBand(correct, qs.length);
    setSubmitted(true);
    setTimeout(() => onFinish({ band, correct, total: qs.length, answers }), 300);
  };

  const correctArr = submitted ? qs.map(qq => answers[qq.id] === qq.ans) : [];

  if (phase === "intro") return (
    <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh" }}>
      <TopBar title="Listening Test" onBack={onBack} />
      <div style={{ flex:1, padding:"20px 16px 40px" }}>
        <Card style={{ padding:20, marginBottom:16 }}>
          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
            <span style={{ fontSize:28 }}>🎧</span>
            <div>
              <h2 style={{ fontFamily:"'IBM Plex Serif',serif", fontSize:16, fontWeight:700, color:C.navy }}>{LISTENING.title}</h2>
              <p style={{ fontSize:12, color:C.textLight, marginTop:2 }}>Section 1 · 8 Questions · ~10 minutes</p>
            </div>
          </div>
          <div style={{ padding:"10px 12px", borderRadius:8, background:`${C.gold}10`, border:`1px solid ${C.gold}28` }}>
            <p style={{ fontSize:12, color:C.gold, fontWeight:600, marginBottom:2 }}>🎧 Simulation Note</p>
            <p style={{ fontSize:12, color:C.textMid, lineHeight:1.6 }}>In a real IELTS test you hear the audio once. Here, carefully read the transcript as your listening input, then answer the questions.</p>
          </div>
        </Card>

        <Card style={{ padding:16, marginBottom:16 }}>
          <p style={{ fontSize:13, fontWeight:700, color:C.navy, marginBottom:10 }}>📋 Instructions</p>
          {["Read the full transcript first","Answer 8 questions from the conversation","You may return to the transcript at any time","Submit when you are ready for your score"].map((t,i) => (
            <div key={i} style={{ display:"flex", gap:8, alignItems:"flex-start", marginBottom:8 }}>
              <span style={{ width:20, height:20, borderRadius:"50%", background:`${C.green}20`, color:C.green, fontSize:11, fontWeight:700, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, marginTop:1 }}>{i+1}</span>
              <span style={{ fontSize:13, color:C.textMid, lineHeight:1.5 }}>{t}</span>
            </div>
          ))}
        </Card>

        <button onClick={() => setPhase("transcript")} style={{
          width:"100%", padding:"16px", borderRadius:13, border:"none",
          background:C.green, color:C.white, fontWeight:700, fontSize:15,
          cursor:"pointer", fontFamily:"'IBM Plex Sans',sans-serif",
          boxShadow:`0 4px 18px ${C.green}40`,
        }}>
          📄 Read Transcript First →
        </button>
      </div>
    </div>
  );

  if (phase === "transcript") return (
    <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
      <TopBar title="Listening Transcript" onBack={() => setPhase("intro")} />
      <div style={{ flex:1, overflow:"auto", padding:"16px 16px 100px", WebkitOverflowScrolling:"touch" }}>
        <div style={{ padding:"10px 12px", borderRadius:10, background:`${C.gold}10`, border:`1px solid ${C.gold}28`, marginBottom:16 }}>
          <p style={{ fontSize:12, color:C.gold, fontWeight:600 }}>🎧 Read carefully — treat this as your audio recording</p>
        </div>
        <h3 style={{ fontFamily:"'IBM Plex Serif',serif", fontSize:15, fontWeight:700, color:C.navy, marginBottom:14 }}>{LISTENING.title}</h3>
        {LISTENING.script.split("\n\n").map((para, i) => (
          <div key={i} style={{ marginBottom:12 }}>
            {para.startsWith("[") ? (
              <p style={{ fontSize:11.5, color:C.textLight, fontStyle:"italic", padding:"6px 10px", background:C.creamDark, borderRadius:6 }}>{para}</p>
            ) : (
              <p style={{ fontSize:13.5, lineHeight:1.9, color:C.text }}>{para}</p>
            )}
          </div>
        ))}
      </div>
      <div className="safe-bottom" style={{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:480, padding:"12px 16px", background:"rgba(248,245,238,0.97)", backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)", borderTop:`1px solid ${C.borderLight}` }}>
        <button onClick={() => setPhase("questions")} style={{
          width:"100%", padding:"14px", borderRadius:11, border:"none",
          background:C.green, color:C.white, fontWeight:700, fontSize:14,
          cursor:"pointer", fontFamily:"'IBM Plex Sans',sans-serif",
        }}>Answer Questions →</button>
      </div>
    </div>
  );

  return (
    <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh" }}>
      <TopBar title={`Listening · Q ${qIdx+1} of ${qs.length}`} onBack={() => setPhase("transcript")} time={fmtTime(timeLeft)} urgentTime={timeLeft < 120} />
      <ProgressPills
        total={qs.length} current={qIdx}
        answered={qs.reduce((acc,qq,i) => { if(answers[qq.id]!==undefined) acc[i]=true; return acc; }, {})}
        correct={submitted ? correctArr.reduce((acc,v,i) => { acc[i]=v; return acc; }, {}) : {}}
        submitted={submitted}
        onSelect={setQIdx}
      />

      <div ref={scrollRef} style={{ flex:1, overflow:"auto", padding:"16px 16px 140px", WebkitOverflowScrolling:"touch" }}>
        <button onClick={() => setPhase("transcript")} style={{
          width:"100%", padding:"9px 14px", borderRadius:10,
          border:`1.5px solid ${C.border}`, background:C.white,
          cursor:"pointer", display:"flex", justifyContent:"space-between",
          marginBottom:18, fontFamily:"'IBM Plex Sans',sans-serif",
        }}>
          <span style={{ fontSize:13, color:C.textMid }}>🎧 Re-read Transcript</span>
          <span style={{ fontSize:12, color:C.green, fontWeight:700 }}>View ›</span>
        </button>

        <div style={{ marginBottom:12 }}>
          <Tag color={C.green}>{q.type==="mcq" ? "Multiple Choice" : "Short Answer"}</Tag>
        </div>

        <p style={{ fontSize:15.5, fontWeight:500, color:C.text, lineHeight:1.7, marginBottom:20 }}>
          <span style={{ color:C.green, fontWeight:700, fontFamily:"'IBM Plex Mono',monospace" }}>Q{qIdx+1}. </span>
          {q.q}
        </p>

        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {q.opts.map((opt, i) => {
            const val = q.type==="fill" ? opt : i;
            const selected = answers[q.id] === val;
            const isCorrect = submitted && val === q.ans;
            const isWrong   = submitted && selected && val !== q.ans;
            return (
              <OptionButton
                key={i} label={opt}
                selected={selected} correct={isCorrect} wrong={isWrong}
                onClick={() => handleSelect(val)} disabled={submitted}
              />
            );
          })}
        </div>

        {submitted && <ExplanationBox text={q.exp} />}
      </div>

      <NavButtons
        onPrev={() => setQIdx(i => Math.max(0,i-1))}
        onNext={() => setQIdx(i => Math.min(qs.length-1,i+1))}
        onSubmit={handleSubmit}
        isFirst={qIdx===0} isLast={qIdx===qs.length-1}
        submitted={submitted}
        answeredCount={answeredCount}
        totalCount={qs.length}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SCREEN: WRITING
═══════════════════════════════════════════════════ */
function WritingScreen({ onFinish, onBack }) {
  const [task, setTask] = useState(1);
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [showSample, setShowSample] = useState(null);
  const [time1, setTime1] = useState(20*60);
  const [time2, setTime2] = useState(40*60);

  const timeLeft = task===1 ? time1 : time2;
  const setTimeLeft = task===1 ? setTime1 : setTime2;

  useEffect(() => {
    if (submitted) return;
    const id = setInterval(() => setTimeLeft(t => Math.max(0,t-1)), 1000);
    return () => clearInterval(id);
  }, [submitted, task]);

  const wc1 = text1.trim() ? text1.trim().split(/\s+/).length : 0;
  const wc2 = text2.trim() ? text2.trim().split(/\s+/).length : 0;
  const wc  = task===1 ? wc1 : wc2;
  const min = task===1 ? 150 : 250;
  const pct = Math.min(wc/min, 1);
  const t   = task===1 ? WRITING.task1 : WRITING.task2;
  const setText = task===1 ? setText1 : setText2;
  const text = task===1 ? text1 : text2;

  const estimateBand = (wc, minW) => {
    if (wc >= minW*1.5) return 7.5;
    if (wc >= minW*1.2) return 7.0;
    if (wc >= minW)     return 6.5;
    if (wc >= minW*0.8) return 5.5;
    return 4.5;
  };

  const handleSubmit = () => {
    const b1 = estimateBand(wc1, 150);
    const b2 = estimateBand(wc2, 250);
    const band = Math.round(((b1+b2)/2)*2)/2;
    setSubmitted(true);
    setTimeout(() => onFinish({ band, task1Words:wc1, task2Words:wc2 }), 300);
  };

  if (showSample !== null) {
    const sd = showSample===1 ? WRITING.task1 : WRITING.task2;
    return (
      <div style={{ display:"flex", flexDirection:"column", height:"100vh" }}>
        <TopBar title={`Sample Answer — Task ${showSample}`} onBack={() => setShowSample(null)} />
        <div style={{ flex:1, overflow:"auto", padding:"16px 16px 40px", WebkitOverflowScrolling:"touch" }}>
          <div style={{ padding:"8px 12px", borderRadius:8, background:`${C.gold}12`, border:`1px solid ${C.gold}30`, marginBottom:16, display:"flex", gap:8 }}>
            <span>⭐</span>
            <span style={{ fontSize:12, color:C.gold, fontWeight:600 }}>Band 8 Model Answer</span>
          </div>
          {sd.sample.split("\n\n").map((p, i) => (
            <p key={i} style={{ fontSize:14, lineHeight:1.9, color:C.text, marginBottom:16 }}>{p}</p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh" }}>
      <TopBar title="Writing Test" onBack={onBack} time={fmtTime(timeLeft)} urgentTime={timeLeft<300} />

      {/* Task tabs */}
      <div style={{ display:"flex", padding:"10px 16px", gap:8, background:C.white, borderBottom:`1px solid ${C.borderLight}` }}>
        {[1,2].map(n => (
          <button key={n} onClick={() => setTask(n)} style={{
            flex:1, padding:"9px 6px", borderRadius:9, border:"none", cursor:"pointer",
            background: task===n ? C.gold : C.creamDark,
            color: task===n ? C.white : C.textMid,
            fontWeight:700, fontSize:13, fontFamily:"'IBM Plex Sans',sans-serif",
            transition:"all 0.2s",
          }}>
            Task {n}
            <span style={{ marginLeft:4, fontSize:11, fontWeight:400 }}>
              ({n===1?wc1:wc2}w)
            </span>
          </button>
        ))}
      </div>

      <div style={{ flex:1, overflow:"auto", padding:"16px 16px 140px", WebkitOverflowScrolling:"touch" }}>
        <h3 style={{ fontFamily:"'IBM Plex Serif',serif", fontSize:16, fontWeight:700, color:C.navy, marginBottom:10 }}>{t.title}</h3>

        {/* Chart data for task 1 */}
        {task===1 && (
          <div style={{ marginBottom:14 }}>
            <div style={{ padding:14, borderRadius:12, background:C.navy, marginBottom:10 }}>
              <p style={{ fontSize:11, color:"#8BA5C8", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:10 }}>📊 Data Table</p>
              <div style={{ display:"grid", gridTemplateColumns:"auto 1fr 1fr 1fr", gap:"6px 10px" }}>
                {["Country","2005","2010","2020"].map(h => (
                  <span key={h} style={{ fontSize:11, color:"#8BA5C8", fontWeight:600 }}>{h}</span>
                ))}
                {WRITING.task1.chartData.map(row => (
                  <>
                    <span key={row.country+"n"} style={{ fontSize:12, color:C.cream }}>{row.country}</span>
                    {[row.y2005,row.y2010,row.y2020].map((v,i) => (
                      <span key={i} style={{ fontSize:12, color:C.goldLight, fontFamily:"'IBM Plex Mono',monospace" }}>{v}%</span>
                    ))}
                  </>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Instruction */}
        <div style={{ padding:"12px 14px", borderRadius:10, background:`${C.navyLight}10`, border:`1px solid ${C.navyLight}22`, marginBottom:14 }}>
          <p style={{ fontSize:13.5, color:C.text, lineHeight:1.7 }}>{t.instruction}</p>
        </div>

        {/* Tags */}
        <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:14 }}>
          <Tag color={C.gold}>Min. {min} words</Tag>
          <Tag color={C.gold}>{t.minutes} minutes</Tag>
          <Tag color={C.navyLight}>{task===1?"Graph description":"Academic essay"}</Tag>
        </div>

        {/* Textarea */}
        <textarea
          value={text}
          onChange={e => !submitted && setText(e.target.value)}
          disabled={submitted}
          placeholder={`Start writing here…\n\nAim for at least ${min} words.`}
          style={{
            width:"100%", minHeight:220, padding:"14px",
            borderRadius:12, border:`2px solid ${wc>=min?C.green:C.border}`,
            background: submitted ? C.creamDark : C.white,
            color:C.text, fontFamily:"'IBM Plex Sans',sans-serif",
            fontSize:14, lineHeight:1.85, outline:"none",
            transition:"border-color 0.25s",
          }}
        />

        {/* Word count */}
        <div style={{ marginTop:8, marginBottom:16 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
            <span style={{ fontSize:12, color: wc>=min?C.green:C.textLight, fontWeight:600 }}>
              {wc>=min?"✓ ":""}{wc} / {min} words required
            </span>
            <span style={{ fontSize:12, color:C.textLight }}>{Math.round(pct*100)}%</span>
          </div>
          <div style={{ height:5, background:C.creamDark, borderRadius:3 }}>
            <div style={{ height:"100%", width:`${pct*100}%`, background:wc>=min?C.green:C.gold, borderRadius:3, transition:"width 0.3s" }} />
          </div>
        </div>

        {/* Sample answer */}
        <button onClick={() => setShowSample(task)} style={{
          width:"100%", padding:"11px 14px", borderRadius:10,
          border:`1.5px solid ${C.border}`, background:C.white,
          cursor:"pointer", display:"flex", justifyContent:"space-between",
          marginBottom:14, fontFamily:"'IBM Plex Sans',sans-serif",
        }}>
          <span style={{ fontSize:13, color:C.textMid }}>⭐ View Band 8 Sample Answer</span>
          <span style={{ fontSize:12, color:C.gold, fontWeight:700 }}>View ›</span>
        </button>

        {/* Band descriptors */}
        <Card style={{ padding:14 }}>
          <p style={{ fontSize:12, fontWeight:700, color:C.navy, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:10 }}>Scoring Guide</p>
          {[
            { b:"7–9", col:C.green,  desc:"Addresses all requirements; clear position; precise vocabulary; cohesive structure." },
            { b:"5–6", col:C.gold,   desc:"Covers the main points; some development; adequate vocabulary; minor errors." },
            { b:"3–4", col:C.red,    desc:"Partially addresses task; limited range; frequent errors affecting clarity." },
          ].map(row => (
            <div key={row.b} style={{ display:"flex", gap:10, marginBottom:10 }}>
              <span style={{ fontSize:12, fontWeight:700, color:row.col, width:28, flexShrink:0, paddingTop:1 }}>B{row.b}</span>
              <span style={{ fontSize:12, color:C.textMid, lineHeight:1.55 }}>{row.desc}</span>
            </div>
          ))}
        </Card>
      </div>

      <div className="safe-bottom" style={{
        position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)",
        width:"100%", maxWidth:480, padding:"12px 16px",
        background:"rgba(248,245,238,0.97)",
        backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)",
        borderTop:`1px solid ${C.borderLight}`,
        display:"flex", gap:10,
      }}>
        <button onClick={() => setTask(n => n===1?2:1)} style={{
          flex:1, padding:"13px", borderRadius:11,
          border:`1.5px solid ${C.border}`, background:C.white,
          cursor:"pointer", fontSize:14, color:C.textMid,
          fontFamily:"'IBM Plex Sans',sans-serif",
        }}>
          {task===1 ? "Task 2 →" : "← Task 1"}
        </button>
        <button onClick={handleSubmit} disabled={submitted} style={{
          flex:2, padding:"13px", borderRadius:11, border:"none",
          background: submitted ? C.green : `linear-gradient(90deg,${C.gold},${C.goldLight})`,
          color:C.white, fontWeight:700, fontSize:14, cursor:submitted?"default":"pointer",
          fontFamily:"'IBM Plex Sans',sans-serif",
          opacity: submitted ? 0.7 : 1,
        }}>
          {submitted ? "✓ Writing Submitted" : "Submit Writing →"}
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SCREEN: SPEAKING
═══════════════════════════════════════════════════ */
function SpeakingScreen({ onFinish, onBack }) {
  const [partIdx, setPartIdx] = useState(0);
  const [qIdx, setQIdx]       = useState(0);
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(null);
  const [prepLeft, setPrepLeft] = useState(null);
  const [done, setDone]       = useState([]);

  const part = SPEAKING[partIdx];

  useEffect(() => {
    if (!running || timeLeft === null || timeLeft <= 0) { if(timeLeft===0) setRunning(false); return; }
    const id = setTimeout(() => setTimeLeft(t => t-1), 1000);
    return () => clearTimeout(id);
  }, [running, timeLeft]);

  useEffect(() => {
    if (prepLeft === null || prepLeft <= 0) return;
    const id = setTimeout(() => setPrepLeft(t => t-1), 1000);
    return () => clearTimeout(id);
  }, [prepLeft]);

  const startPrep = () => { setPrepLeft(part.prep); setRunning(false); setTimeLeft(null); };
  const startSpeak = () => { setRunning(true); setTimeLeft(part.duration); setPrepLeft(null); };

  const finishPart = () => {
    const newDone = [...done, partIdx];
    setDone(newDone);
    setRunning(false); setTimeLeft(null); setPrepLeft(null);
    if (partIdx < SPEAKING.length-1) {
      setPartIdx(p => p+1);
      setQIdx(0);
    } else {
      onFinish({ band:6.5, partsCompleted:3 });
    }
  };

  const qs = part.questions || [];
  const isLast = partIdx === SPEAKING.length-1;

  return (
    <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh" }}>
      <TopBar
        title="Speaking Test"
        onBack={onBack}
        time={running ? fmtTime(timeLeft) : (prepLeft ? `Prep ${fmtTime(prepLeft)}` : null)}
        urgentTime={running && timeLeft !== null && timeLeft < 20}
      />

      {/* Part tabs */}
      <div style={{ display:"flex", padding:"10px 16px", gap:8, background:C.white, borderBottom:`1px solid ${C.borderLight}` }}>
        {SPEAKING.map((p, i) => (
          <button key={i} onClick={() => { setPartIdx(i); setQIdx(0); setRunning(false); setTimeLeft(null); setPrepLeft(null); }} style={{
            flex:1, padding:"8px 4px", borderRadius:9, border:"none", cursor:"pointer",
            background: partIdx===i ? C.purple : (done.includes(i) ? `${C.green}20` : C.creamDark),
            color: partIdx===i ? C.white : (done.includes(i) ? C.green : C.textMid),
            fontWeight:700, fontSize:12, fontFamily:"'IBM Plex Sans',sans-serif",
            transition:"all 0.2s",
          }}>
            {done.includes(i)?"✓ ":""}Part {i+1}
          </button>
        ))}
      </div>

      <div style={{ flex:1, overflow:"auto", padding:"16px 16px 140px", WebkitOverflowScrolling:"touch" }}>
        {/* Part header */}
        <div style={{ padding:"14px 16px", borderRadius:12, background:`${C.purple}12`, border:`1px solid ${C.purple}28`, marginBottom:16, display:"flex", gap:12, alignItems:"center" }}>
          <span style={{ fontSize:28 }}>{part.icon}</span>
          <div>
            <h3 style={{ fontFamily:"'IBM Plex Serif',serif", fontSize:15, fontWeight:700, color:C.purple }}>{part.title}</h3>
            <p style={{ fontSize:12, color:C.textMid, marginTop:2 }}>{Math.floor(part.duration/60)} min · {part.description}</p>
          </div>
        </div>

        {/* Timer card */}
        <Card style={{ padding:"24px 20px", marginBottom:16, textAlign:"center" }}>
          <div style={{
            fontSize:56, fontFamily:"'IBM Plex Mono',monospace", fontWeight:600, lineHeight:1,
            color: running ? (timeLeft<20?C.red:C.purple) : C.textLight,
            marginBottom:8,
          }}>
            {running ? fmtTime(timeLeft) : (prepLeft ? fmtTime(prepLeft) : fmtTime(part.duration))}
          </div>
          <p style={{ fontSize:12, color:C.textLight, marginBottom:18 }}>
            {running ? "Speaking time remaining" : prepLeft ? "Preparation time remaining" : "Allocated speaking time"}
          </p>

          <div style={{ display:"flex", gap:8, justifyContent:"center", flexWrap:"wrap" }}>
            {part.prep && !running && !prepLeft && (
              <button onClick={startPrep} style={{
                padding:"10px 18px", borderRadius:9, border:"none",
                background:`${C.gold}18`, color:C.gold,
                fontWeight:700, fontSize:13, cursor:"pointer",
                fontFamily:"'IBM Plex Sans',sans-serif",
              }}>
                ⏱ Prep ({part.prep}s)
              </button>
            )}
            {!running ? (
              <button onClick={startSpeak} style={{
                padding:"10px 24px", borderRadius:9, border:"none",
                background:C.purple, color:C.white,
                fontWeight:700, fontSize:13, cursor:"pointer",
                fontFamily:"'IBM Plex Sans',sans-serif",
                boxShadow:`0 4px 14px ${C.purple}40`,
              }}>
                🎙 Start Speaking
              </button>
            ) : (
              <button onClick={() => setRunning(false)} style={{
                padding:"10px 24px", borderRadius:9, border:"none",
                background:`${C.red}15`, color:C.red,
                fontWeight:700, fontSize:13, cursor:"pointer",
                fontFamily:"'IBM Plex Sans',sans-serif",
              }}>
                ⏸ Pause
              </button>
            )}
          </div>
        </Card>

        {/* Cue card for Part 2 */}
        {part.cueCard && (
          <div style={{ padding:18, borderRadius:14, background:C.navy, marginBottom:16 }}>
            <p style={{ fontSize:11, color:C.gold, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", marginBottom:10 }}>📋 Cue Card</p>
            <p style={{ fontFamily:"'IBM Plex Serif',serif", fontSize:16, fontWeight:700, color:C.cream, lineHeight:1.4, marginBottom:14 }}>{part.cueCard.prompt}</p>
            <p style={{ fontSize:11, color:"#8BA5C8", marginBottom:8 }}>You should say:</p>
            {part.cueCard.points.map((pt, i) => (
              <div key={i} style={{ display:"flex", gap:8, marginBottom:8 }}>
                <span style={{ color:C.gold, flexShrink:0, marginTop:2 }}>•</span>
                <span style={{ fontSize:13.5, color:C.cream, lineHeight:1.5 }}>{pt}</span>
              </div>
            ))}
          </div>
        )}

        {/* Questions */}
        {qs.length > 0 && (
          <div style={{ marginBottom:16 }}>
            <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.08em", color:C.textLight, marginBottom:10 }}>
              Examiner Questions
            </p>
            {qs.map((q, i) => (
              <div key={i} onClick={() => setQIdx(i)} style={{
                padding:"13px 16px", borderRadius:12, marginBottom:8,
                border:`2px solid ${qIdx===i?C.purple:C.borderLight}`,
                background: qIdx===i ? `${C.purple}08` : C.white,
                cursor:"pointer", transition:"all 0.15s",
              }}>
                <p style={{ fontSize:13.5, color:C.text, lineHeight:1.65 }}>
                  <strong style={{ color:C.purple }}>Q{i+1}. </strong>{q}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Tips */}
        <Card style={{ padding:14, marginBottom:14 }}>
          <p style={{ fontSize:12, fontWeight:700, color:C.green, marginBottom:8 }}>✅ Examiner Tips</p>
          <p style={{ fontSize:13, color:C.textMid, lineHeight:1.65, marginBottom:12 }}>{part.tips}</p>
          <div style={{ borderTop:`1px solid ${C.borderLight}`, paddingTop:10 }}>
            <p style={{ fontSize:11, fontWeight:700, color:C.navy, textTransform:"uppercase", letterSpacing:"0.07em", marginBottom:8 }}>Band 7+ Focus Areas</p>
            {Object.entries(part.bandTips).map(([k,v]) => (
              <div key={k} style={{ display:"flex", gap:8, marginBottom:6 }}>
                <span style={{ fontSize:12, fontWeight:700, color:C.purple, width:88, flexShrink:0 }}>{k}</span>
                <span style={{ fontSize:12, color:C.textMid, lineHeight:1.5 }}>{v}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="safe-bottom" style={{
        position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)",
        width:"100%", maxWidth:480, padding:"12px 16px",
        background:"rgba(248,245,238,0.97)",
        backdropFilter:"blur(12px)", WebkitBackdropFilter:"blur(12px)",
        borderTop:`1px solid ${C.borderLight}`,
      }}>
        <button onClick={finishPart} style={{
          width:"100%", padding:"15px", borderRadius:11, border:"none",
          background: isLast && done.length===2 ? C.green : C.purple,
          color:C.white, fontWeight:700, fontSize:14, cursor:"pointer",
          fontFamily:"'IBM Plex Sans',sans-serif",
          boxShadow:`0 4px 16px ${C.purple}35`,
        }}>
          {isLast && done.length===2 ? "✓ Complete Speaking Test" : `Finish Part ${partIdx+1} →`}
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SCREEN: RESULTS
═══════════════════════════════════════════════════ */
function ResultsScreen({ results, onBack }) {
  const modules = [
    { key:"reading",  icon:"📖", label:"Reading",   color:C.navyLight, questions:READING.questions   },
    { key:"listening",icon:"🎧", label:"Listening", color:C.green,     questions:LISTENING.questions },
    { key:"writing",  icon:"✍️", label:"Writing",   color:C.gold                                     },
    { key:"speaking", icon:"🎙️", label:"Speaking",  color:C.purple                                   },
  ];

  const bands = modules.map(m => results[m.key]?.band).filter(Boolean);
  const overall = bands.length ? Math.round((bands.reduce((a,b)=>a+b,0)/bands.length)*2)/2 : 0;

  const [expandedModule, setExpandedModule] = useState(null);

  return (
    <div style={{ display:"flex", flexDirection:"column", minHeight:"100vh" }}>
      <TopBar title="Results & Analysis" onBack={onBack} />
      <div style={{ flex:1, overflow:"auto", padding:"16px 16px 60px", WebkitOverflowScrolling:"touch" }}>

        {/* Overall score */}
        <div style={{ padding:"28px 24px", borderRadius:20, background:`linear-gradient(160deg,${C.navy},${C.navyMid})`, textAlign:"center", marginBottom:20, boxShadow:`0 10px 40px ${C.navy}40` }}>
          <div style={{ fontSize:11, color:"#8BA5C8", textTransform:"uppercase", letterSpacing:"0.12em", marginBottom:12 }}>Overall Band Score</div>
          <div style={{ fontFamily:"'IBM Plex Mono',monospace", fontSize:84, fontWeight:700, color:C.gold, lineHeight:1 }}>{overall || "--"}</div>
          <div style={{ fontFamily:"'IBM Plex Serif',serif", fontSize:20, color:C.cream, marginTop:6 }}>{overall ? getBandLabel(overall) : "Complete modules to see your score"}</div>
          <div style={{ fontSize:12, color:"#8BA5C8", marginTop:8 }}>Based on {bands.length} completed section{bands.length!==1?"s":""}</div>
          {/* Progress arc visual */}
          {overall > 0 && (
            <div style={{ marginTop:20, height:6, background:"rgba(255,255,255,0.1)", borderRadius:3 }}>
              <div style={{ height:"100%", width:`${(overall/9)*100}%`, background:`linear-gradient(90deg,${C.gold},${C.goldLight})`, borderRadius:3 }} />
            </div>
          )}
        </div>

        {/* Per-section scores */}
        <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.1em", color:C.textLight, marginBottom:10 }}>Section Scores</p>

        {modules.map(m => {
          const r = results[m.key];
          const isExpanded = expandedModule === m.key;
          return (
            <div key={m.key} style={{ marginBottom:10 }}>
              <Card style={{ padding:16 }}>
                <button onClick={() => r?.questions && setExpandedModule(isExpanded?null:m.key)} style={{
                  width:"100%", background:"transparent", border:"none", cursor:r?.questions?"pointer":"default",
                  textAlign:"left", padding:0,
                }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                    <div style={{ width:48, height:48, borderRadius:13, background:r?`${m.color}12`:`${C.border}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>
                      {r?"":""}{m.icon}
                    </div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontWeight:700, color:C.text, fontSize:15 }}>{m.label}</div>
                      {r ? (
                        <div style={{ fontSize:12, color:C.textLight, marginTop:2 }}>
                          {r.correct!==undefined && `${r.correct}/${r.total} correct`}
                          {r.task1Words!==undefined && `Task 1: ${r.task1Words}w · Task 2: ${r.task2Words}w`}
                          {r.partsCompleted!==undefined && `${r.partsCompleted} parts completed`}
                        </div>
                      ) : (
                        <div style={{ fontSize:12, color:C.textLight, marginTop:2 }}>Not attempted</div>
                      )}
                    </div>
                    {r ? (
                      <div style={{ textAlign:"right", flexShrink:0 }}>
                        <div style={{ fontFamily:"'IBM Plex Mono',monospace", fontSize:30, fontWeight:700, color:getBandColor(r.band), lineHeight:1 }}>{r.band}</div>
                        <div style={{ fontSize:11, color:C.textLight }}>{getBandLabel(r.band)}</div>
                      </div>
                    ) : (
                      <span style={{ color:C.textLight, fontSize:13 }}>—</span>
                    )}
                  </div>
                  {r && (
                    <div style={{ marginTop:12, height:4, background:C.creamDark, borderRadius:2 }}>
                      <div style={{ height:"100%", width:`${(r.band/9)*100}%`, background:getBandColor(r.band), borderRadius:2, transition:"width 1s ease" }} />
                    </div>
                  )}
                </button>

                {/* Expand Q review for reading/listening */}
                {isExpanded && r?.questions && r.answers && (
                  <div className="fade-in" style={{ marginTop:14, borderTop:`1px solid ${C.borderLight}`, paddingTop:14 }}>
                    <p style={{ fontSize:11, fontWeight:700, textTransform:"uppercase", letterSpacing:"0.07em", color:C.textLight, marginBottom:10 }}>Question Review</p>
                    {m.questions.map((q, i) => {
                      const correct = r.answers[q.id] === q.ans;
                      return (
                        <div key={q.id} style={{ marginBottom:10, padding:"10px 12px", borderRadius:10, background: correct?`${C.green}07`:`${C.red}07`, border:`1px solid ${correct?C.green:C.red}22` }}>
                          <div style={{ display:"flex", gap:8, marginBottom:4 }}>
                            <span style={{ fontSize:14, flexShrink:0 }}>{correct?"✅":"❌"}</span>
                            <p style={{ fontSize:13, fontWeight:500, color:C.text, lineHeight:1.5 }}>Q{i+1}. {q.q}</p>
                          </div>
                          {!correct && (
                            <p style={{ fontSize:12, color:C.green, marginLeft:22, marginBottom:2 }}>
                              ✓ {typeof q.ans === "number" ? q.opts[q.ans] : q.ans}
                            </p>
                          )}
                          <p style={{ fontSize:12, color:C.textLight, lineHeight:1.5, marginLeft:22 }}>{q.exp}</p>
                        </div>
                      );
                    })}
                  </div>
                )}
                {r?.questions && r.answers && !isExpanded && (
                  <p style={{ fontSize:12, color:m.color, fontWeight:600, marginTop:8, textAlign:"center", cursor:"pointer" }} onClick={() => setExpandedModule(m.key)}>
                    View Question Review ▾
                  </p>
                )}
              </Card>
            </div>
          );
        })}

        {/* IELTS Band Scale */}
        <Card style={{ padding:16, marginTop:8 }}>
          <p style={{ fontSize:13, fontWeight:700, color:C.navy, marginBottom:12 }}>IELTS Band Scale Reference</p>
          {[
            { range:"9.0",     label:"Expert User",    col:C.green    },
            { range:"8.0–8.5", label:"Very Good User", col:C.green    },
            { range:"7.0–7.5", label:"Good User",      col:C.greenLight},
            { range:"6.0–6.5", label:"Competent User", col:C.gold     },
            { range:"5.0–5.5", label:"Modest User",    col:C.goldLight },
            { range:"4.0–4.5", label:"Limited User",   col:C.redLight  },
          ].map(row => {
            const min = parseFloat(row.range.split("–")[0]);
            const max = parseFloat((row.range.split("–")[1] || row.range));
            const isYou = overall && overall >= min && overall <= max;
            return (
              <div key={row.range} style={{ display:"flex", alignItems:"center", gap:10, padding:"7px 0", borderBottom:`1px solid ${C.borderLight}` }}>
                <div style={{ width:12, height:12, borderRadius:3, background:row.col, flexShrink:0 }} />
                <span style={{ fontSize:12, fontWeight:700, color:C.navy, width:54, flexShrink:0 }}>{row.range}</span>
                <span style={{ fontSize:13, color:C.textMid, flex:1 }}>{row.label}</span>
                {isYou && <span style={{ fontSize:11, fontWeight:700, color:row.col, flexShrink:0 }}>← You</span>}
              </div>
            );
          })}
        </Card>

        {/* Tips based on score */}
        {overall > 0 && (
          <Card style={{ padding:16, marginTop:12, background:`${C.navyLight}08`, border:`1.5px solid ${C.navyLight}20` }}>
            <p style={{ fontSize:13, fontWeight:700, color:C.navy, marginBottom:10 }}>📈 Improvement Plan</p>
            {overall < 6 && <p style={{ fontSize:13, color:C.textMid, lineHeight:1.7 }}>Focus on expanding your vocabulary and practising daily reading of academic texts. Aim to complete 1 IELTS practice test per week.</p>}
            {overall >= 6 && overall < 7 && <p style={{ fontSize:13, color:C.textMid, lineHeight:1.7 }}>Work on complex grammar structures and more sophisticated vocabulary. Focus on task achievement — make sure all parts of each question are fully addressed.</p>}
            {overall >= 7 && <p style={{ fontSize:13, color:C.textMid, lineHeight:1.7 }}>Excellent performance! Refine your use of idiomatic expressions and cohesive devices. Focus on consistency across all 4 modules.</p>}
          </Card>
        )}

        <button onClick={onBack} style={{
          width:"100%", padding:"15px", borderRadius:12, border:"none",
          background:C.navy, color:C.white, fontWeight:700, fontSize:14,
          cursor:"pointer", marginTop:16, fontFamily:"'IBM Plex Sans',sans-serif",
        }}>
          ← Back to Home
        </button>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════ */
export default function App() {
  useFonts();
  const [screen, setScreen]   = useState("home");
  const [results, setResults] = useState({});

  const finish = (key, data) => {
    setResults(r => ({ ...r, [key]: data }));
    setScreen("home");
  };

  const screens = {
    home:      <HomeScreen      setScreen={setScreen} results={results} />,
    reading:   <ReadingScreen   onFinish={d => finish("reading",d)}   onBack={() => setScreen("home")} />,
    listening: <ListeningScreen onFinish={d => finish("listening",d)} onBack={() => setScreen("home")} />,
    writing:   <WritingScreen   onFinish={d => finish("writing",d)}   onBack={() => setScreen("home")} />,
    speaking:  <SpeakingScreen  onFinish={d => finish("speaking",d)}  onBack={() => setScreen("home")} />,
    results:   <ResultsScreen   results={results}                      onBack={() => setScreen("home")} />,
  };

  return (
    <>
      <GlobalStyle />
      <div className="fade-in" key={screen} style={{ minHeight:"100vh" }}>
        {screens[screen]}
      </div>
    </>
  );
}
