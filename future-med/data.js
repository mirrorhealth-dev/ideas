const DATA = [
 {
  "id": "autonomous-prescribing",
  "label": "Autonomous AI prescribing",
  "quad": "speculative",
  "x": 11,
  "y": 95,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (prescribing[ti] OR prescription*[ti] OR deprescribing[ti] OR \"medication renewal\"[tiab] OR \"medication management\"[ti])",
  "papers": [
   {
    "pmid": "39955846",
    "title": "Artificial intelligence-driven approaches in antibiotic stewardship programs and optimizing prescription practices: A systematic review.",
    "authors": "Harandi H, Shafaati M, Salehi M et al.",
    "journal": "Artif Intell Med",
    "year": "2025",
    "doi": "10.1016/j.artmed.2025.103089",
    "abstract": "Antimicrobial stewardship programs (ASPs) are essential in optimizing the use of antibiotics to address the global concern of antimicrobial resistance (AMR). Artificial intelligence (AI) and machine learning (ML) have emerged as promising tools for enhancing ASPs efficiency by improving antibiotic prescription accuracy, resistance prediction, and dosage optimization. This systematic review evaluated the application of AI-driven ASPs, focusing on their methodologies, outcomes, and challenges. We searched all of the databases in PubMed, Scopus, Web of Science, and Embase using keywords related to \"AI\" and \"antibiotic.\" We only included studies that used AI and ML algorithms in ASPs, with the main criteria being empirical antibiotic selection, dose adjustment, and ASP adherence. There were no limits on time, setting, or language. Two authors independently screened studies for inclusion and assessed their risk of bias using the Newcastle Ottawa Scale (NOS) Assessment tool for observational studies. Implementation studies underscored AI's potential for improving antimicrobial stewardship programs. Two studies showed that logistic regression, boosted-tree models, and gradient-boosting machines could effectively describe the difference between patients who needed to change their antibiotic regimen and those who did not. Twenty-four studies have confirmed the role of machine learning in optimizing empirical antibiotic selection, predicting resistance, and enhancing therapy appropriateness, all of which have the potential to reduce mortality rates. Additionally, machine learning algorithms showed promise in optimizing antibiotic dosing, particularly for vancomycin. This systematic review aimed to highlight various AI models, their applications in ASPs, and the resulting impact on healthcare outcomes. Machine learning and AI models effectively enhance antibiotic stewardship by optimizing patient interventions, empirical antibiotic selection, resistance prediction, and dosing. However, it subtly draws attention to the differences between high-income countries (HICs) and low- and middle-income countries (LMICs), highlighting the structural difficulties that LMICs confront while simultaneously highlighting the progress made in HICs."
   },
   {
    "pmid": "40501084",
    "title": "Management of polypharmacy through deprescribing in older patients: a review of the role of AI tools.",
    "authors": "Al Meslamani AZ",
    "journal": "Expert Rev Clin Pharmacol",
    "year": "2025",
    "doi": "10.1080/17512433.2025.2519648",
    "abstract": "INTRODUCTION: Deprescribing is crucial for improving patient safety since polypharmacy in older adults raises the likelihood of negative health outcomes. Artificial intelligence (AI) role in deprescribing has been rarely addressed. AREAS COVERED: This review looks at how AI techniques are now affecting evidence-based deprescribing for older patients. Studies addressing AI applications, including chatbots, mobile apps, clinical decision support systems (CDSS), and machine learning (ML) algorithms, were found through a thorough literature search. Using a broad range of AI, deprescribing, and older adult-related keywords, relevant studies published up until November 2024 were found through thorough searches of electronic databases. This review finds that these technologies help physicians forecast adverse drug events, identify potentially inappropriate drugs, and enhance medication management. EXPERT OPINION: AI-powered solutions have potential to improve patient outcomes and deprescribing procedures. However, issues including data quality, clinical acceptability, technology integration, and ethical considerations make practical adoption difficult. Extensive validation studies are required to confirm the safety and efficacy of these instruments. To make sure they enhance rather than complicate the deprescribing process, careful integration and ongoing assessment are necessary. Although AI can facilitate tailored deprescribing practice, it is essential to maintain human clinical touch and the patient-clinician interaction."
   },
   {
    "pmid": "41121962",
    "title": "Association of Inpatient Prescribing of First-Generation Antihistamines With Delirium in Older Adults: A Cross-Sectional Study.",
    "authors": "Bridgman AC, Imrit MA, Roberts SB et al.",
    "journal": "J Am Geriatr Soc",
    "year": "2025",
    "doi": "10.1111/jgs.70121",
    "abstract": "BACKGROUND: Small studies have reported associations between first-generation antihistamines and delirium. It is unclear whether first-generation antihistamines cause clinically important delirium among older adult inpatients. OBJECTIVE: To estimate the association between inpatient physician prescribing of first-generation antihistamines and delirium among older general medicine inpatients. METHODS: Cross-sectional study using the GEMINI database of inpatient admissions between April 1, 2015, and March 31, 2022, across 17 hospitals in Ontario, Canada, among people aged 65 years and older. The main exposure was the proportion of attending physicians' admissions by quartile that included a first-generation antihistamine prescription. The primary outcome was inpatient delirium identified using a machine learning tool. We estimated the association between attending physicians' first-generation antihistamine prescribing rate and individual inpatients' risk of delirium using multivariable mixed-effects logistic regression. RESULTS: Among 328,140 inpatient admissions to 755 physicians, 11,507 (3.5%) admissions included a first-generation antihistamine prescription. Physicians in the lowest quartile prescribed a first-generation antihistamine during 2.1% of admissions compared to 5.4% of physicians in the highest quartile. Delirium occurred in 32.3% of admissions to the lowest-prescribing quartile and 36.6% of the highest-prescribing quartile of physicians. In adjusted analyses, every 1% absolute increase in first-generation antihistamine prescribing was associated with 8% increased odds of delirium (aOR: 1.08, 95% CI: 1.05-1.10). Patients admitted to physicians in the highest quartile had 41% increased odds of delirium compared to the lowest quartile (aOR: 1.41, 95% CI: 1.28-1.56). CONCLUSIONS: Older adults admitted to physicians who prescribe first-generation antihistamines more commonly were more likely to experience delirium in the hospital."
   },
   {
    "pmid": "40215480",
    "title": "Identifying Deprescribing Opportunities With Large Language Models in Older Adults: Retrospective Cohort Study.",
    "authors": "Socrates V, Wright DS, Huang T et al.",
    "journal": "JMIR Aging",
    "year": "2025",
    "doi": "10.2196/69504",
    "abstract": "BACKGROUND: Polypharmacy, the concurrent use of multiple medications, is prevalent among older adults and associated with increased risks for adverse drug events including falls. Deprescribing, the systematic process of discontinuing potentially inappropriate medications, aims to mitigate these risks. However, the practical application of deprescribing criteria in emergency settings remains limited due to time constraints and criteria complexity. OBJECTIVE: This study aims to evaluate the performance of a large language model (LLM)-based pipeline in identifying deprescribing opportunities for older emergency department (ED) patients with polypharmacy, using 3 different sets of criteria: Beers, Screening Tool of Older People's Prescriptions, and Geriatric Emergency Medication Safety Recommendations. The study further evaluates LLM confidence calibration and its ability to improve recommendation performance. METHODS: We conducted a retrospective cohort study of older adults presenting to an ED in a large academic medical center in the Northeast United States from January 2022 to March 2022. A random sample of 100 patients (712 total oral medications) was selected for detailed analysis. The LLM pipeline consisted of two steps: (1) filtering high-yield deprescribing criteria based on patients' medication lists, and (2) applying these criteria using both structured and unstructured patient data to recommend deprescribing. Model performance was assessed by comparing model recommendations to those of trained medical students, with discrepancies adjudicated by board-certified ED physicians. Selective prediction, a method that allows a model to abstain from low-confidence predictions to improve overall reliability, was applied to assess the model's confidence and decision-making thresholds. RESULTS: The LLM was significantly more effective in identifying deprescribing criteria (positive predictive value: 0.83; negative predictive value: 0.93; McNemar test for paired proportions: χ21=5.985; P=.02) relative to medical students, but showed limitations in making specific deprescribing recommendations (positive predictive value=0.47; negative predictive value=0.93). Adjudication revealed that while the model excelled at identifying when there was a deprescribing criterion related to one of the patient's medications, it often struggled with determining whether that criterion applied to the specific case due to complex inclusion and exclusion criteria (54.5% of errors) and ambiguous clinical contexts (eg, missing information; 39.3% of errors). Selective prediction only marginally improved LLM performance due to poorly calibrated confidence estimates. CONCLUSIONS: This study highlights the potential of LLMs to support deprescribing decisions in the ED by effectively filtering relevant criteria. However, challenges remain in applying these criteria to complex clinical scenarios, as the LLM demonstrated poor performance on more intricate decision-making tasks, with its reported confidence often failing to align with its actual success in these cases. The findings underscore the need for clearer deprescribing guidelines, improved LLM calibration for real-world use, and better integration of human-artificial intelligence workflows to balance artificial intelligence recommendations with clinician judgment."
   },
   {
    "pmid": "40839937",
    "title": "The virtual doctor prescribing the future: Diagnostics with interactive clinical decision support.",
    "authors": "Ruhland JB, Wichmann J, Degtyar D et al.",
    "journal": "Comput Biol Med",
    "year": "2025",
    "doi": "10.1016/j.compbiomed.2025.110968",
    "abstract": "The growing shortage of healthcare professionals, particularly in rural areas, poses a significant challenge to timely and effective medical care. To address this issue, we present the Virtual Doctor, a walk-in cabin designed to collect and analyze medical data without direct medical supervision. This system integrates non-invasive biomedical sensors for continuous data acquisition and leverages artificial intelligence based decision support to facilitate early risk detection and enhance healthcare accessibility. The Virtual Doctor employs a distributed medical data acquisition system composed of multiple components that are detailed in this study. The collected biomedical data is processed by two pre-trained deep learning models developed on external datasets to predict the risk of type 2 diabetes mellitus and skin cancer. The diabetes model achieved an ROC-AUC of 0.729 on the test set, while the skin cancer model attained a mean ROC-AUC of 0.81. Beyond technical development we evaluated the socio-psychological acceptance of the Virtual Doctor through a survey of 1217 participants focused on two use cases, routine skin cancer screenings and antibiotic prescriptions. The developed model explaining users' intention to use the Virtual Doctor showed meaningful results for both scenarios (R2 ≥ 0.604). The results suggest broad general acceptance of the system while also highlighting the need for comprehensive explanations during serious disease screenings to reduce anxiety and potential resistance."
   }
  ],
  "startups": [
   {
    "name": "Doctronic",
    "url": "https://www.doctronic.ai",
    "founders": "Matt Pavelle, Adam Oskowitz",
    "investment": "$65M total ($40M Series B, Mar 2026, co-led by Abstract and Lightspeed)",
    "summary": "AI doctor platform that gives free AI consultations and treatment plans, with $39 telehealth visits and low-cost prescription renewals in all 50 states. It runs Utah's regulatory-sandbox pilot for AI-driven prescription renewals."
   },
   {
    "name": "Legion Health",
    "url": "https://www.legionhealth.com",
    "founders": "Yash Patel, Daniel Wilson, Arthur MacWaters",
    "investment": "$23M+ total ($17M Series A, Dec 2026, led by Nava Ventures; YC-backed)",
    "summary": "AI-native virtual psychiatry clinic. In Dec 2026 it announced a Utah pilot where AI renews non-controlled psychiatric medications at the existing dose for stable patients. A clinician reviews each of the first 250 requests, and higher-risk cases are escalated."
   },
   {
    "name": "Akido Labs",
    "url": "https://www.akidolabs.com",
    "founders": "Prashant Samant, Jared Goodner, Sanjit Mahanti",
    "investment": "$60M Series B (May 2025, led by Oak HC/FT); total n/a",
    "summary": "AI-native health system whose ScopeAI platform runs much of the medical visit (intake, assessment, proposed diagnosis and plan) for physicians to review and sign off, which expands capacity in primary and specialty care."
   },
   {
    "name": "Counsel Health",
    "url": "https://www.counselhealth.com",
    "founders": "Muthu Alagappan",
    "investment": "Being acquired by Oura ($625M, announced Nov 2026); ~$36M raised incl. $25M Series A (a16z, GV)",
    "summary": "AI-first medical chat. AI gathers history and gives initial guidance, and physicians join in minutes to diagnose and prescribe non-controlled medications without appointments or video."
   },
   {
    "name": "K Health",
    "url": "https://khealth.com",
    "founders": "Allon Bloch, Ran Shaul, Israel Roth, Adam Singolda",
    "investment": "$380M total; ~$900M valuation (2024)",
    "summary": "Clinical AI company whose chatbot takes the patient history and proposes likely diagnoses for a physician to review and treat. It now sells AI-led front-door care (PatientGPT) to health systems."
   },
   {
    "name": "Nolla Health",
    "url": "https://www.nollahealth.com",
    "founders": "Luis Wenus",
    "investment": "$4.5M pre-seed (2025, led by General Catalyst)",
    "summary": "AI dermatology app (Nolla Derm) that assesses acne from face photos. In Oct 2026 Utah's AI sandbox let it issue initial and refill prescriptions from a short list of topical drugs. Physicians review every script at first, then move to after-the-fact review."
   },
   {
    "name": "August AI",
    "url": "https://www.meetaugust.ai",
    "founders": "Anuruddh Mishra",
    "investment": "$12M (Nov 2026, from Accel, Peak XV Partners, Claypond Capital), after a $3M seed (Oct 2025)",
    "summary": "AI health companion used by 10M+ people. In Oct 2026 Utah approved its pilot in which AI renews prescriptions for people with chronic conditions."
   },
   {
    "name": "Certuma",
    "url": "https://www.certuma.ai",
    "founders": "Martín Varsavsky",
    "investment": "$10M seed (2026, from 8VC, at a $60M post-money valuation)",
    "summary": "Building an AI doctor to treat common ailments such as UTIs and sore throats, aiming for FDA (and ANMAT/EMA) authorization so the AI itself can act as the treating clinician."
   },
   {
    "name": "Lotus Health AI",
    "url": "https://lotus.ai",
    "founders": "KJ Dhaliwal",
    "investment": "$41M total ($35M Series A, Feb 2026, co-led by CRV and Kleiner Perkins)",
    "summary": "Free AI primary-care practice, licensed in all 50 states. Its AI handles the visit and drafts diagnoses, labs, prescriptions and referrals, which board-certified physicians review and sign off."
   },
   {
    "name": "UpDoc",
    "url": "https://updoc.ai",
    "founders": "Sharif Vakili, Ashwin Nayak",
    "investment": "$18M seed (investors include American Diabetes Association, Eli Lilly, Mayo Clinic)",
    "summary": "First FDA-cleared patient-facing clinical LLM (2026). Between visits it titrates insulin for type 2 diabetes patients within physician-set parameters, orders follow-up tests and documents in the EHR."
   }
  ]
 },
 {
  "id": "mental-health-chatbots",
  "label": "Mental health chatbots",
  "quad": "speculative",
  "x": 36,
  "y": 93,
  "query": "(chatbot*[ti] OR \"conversational agent*\"[ti] OR \"generative AI\"[ti] OR \"large language model*\"[ti]) AND (\"mental health\"[ti] OR depression[ti] OR anxiety[ti] OR psychotherapy[ti])",
  "papers": [
   {
    "pmid": "40577783",
    "title": "The Application and Ethical Implication of Generative AI in Mental Health: Systematic Review.",
    "authors": "Wang X, Zhou Y, Zhou G",
    "journal": "JMIR Ment Health",
    "year": "2025",
    "doi": "10.2196/70610",
    "abstract": "BACKGROUND: Mental health disorders affect an estimated 1 in 8 individuals globally, yet traditional interventions often face barriers, such as limited accessibility, high costs, and persistent stigma. Recent advancements in generative artificial intelligence (GenAI) have introduced AI systems capable of understanding and producing humanlike language in real time. These developments present new opportunities to enhance mental health care. OBJECTIVE: We aimed to systematically examine the current applications of GenAI in mental health, focusing on 3 core domains: diagnosis and assessment, therapeutic tools, and clinician support. In addition, we identified and synthesized key ethical issues reported in the literature. METHODS: We conducted a comprehensive literature search, following the PRISMA (Preferred Reporting Items for Systematic Reviews and Meta-Analyses) 2020 guidelines, in PubMed, ACM Digital Library, Scopus, Embase, PsycInfo, and Google Scholar databases to identify peer-reviewed studies published from October 1, 2019, to September 30, 2024. After screening 783 records, 79 (10.1%) studies met the inclusion criteria. RESULTS: The number of studies on GenAI applications in mental health has grown substantially since 2023. Studies on diagnosis and assessment (37/79, 47%) primarily used GenAI models to detect depression and suicidality through text data. Studies on therapeutic applications (20/79, 25%) investigated GenAI-based chatbots and adaptive systems for emotional and behavioral support, reporting promising outcomes but revealing limited real-world deployment and safety assurance. Clinician support studies (24/79, 30%) explored GenAI's role in clinical decision-making, documentation and summarization, therapy support, training and simulation, and psychoeducation. Ethical concerns were consistently reported across the domains. On the basis of these findings, we proposed an integrative ethical framework, GenAI4MH, comprising 4 core dimensions-data privacy and security, information integrity and fairness, user safety, and ethical governance and oversight-to guide the responsible use of GenAI in mental health contexts. CONCLUSIONS: GenAI shows promise in addressing the escalating global demand for mental health services. They may augment traditional approaches by enhancing diagnostic accuracy, offering more accessible support, and reducing clinicians' administrative burden. However, to ensure ethical and effective implementation, comprehensive safeguards-particularly around privacy, algorithmic bias, and responsible user engagement-must be established."
   },
   {
    "pmid": "41313214",
    "title": "Seeking Emotional and Mental Health Support From Generative AI: Mixed-Methods Study of ChatGPT User Experiences.",
    "authors": "Luo X, Wang Z, Tilley JL et al.",
    "journal": "JMIR Ment Health",
    "year": "2025",
    "doi": "10.2196/77951",
    "abstract": "BACKGROUND: Generative artificial intelligence (GenAI) models have emerged as a promising yet controversial tool for mental health. OBJECTIVE: The purpose of this study is to understand the experiences of individuals who repeatedly used ChatGPT (GenAI) for emotional and mental health support (EMS). METHODS: We recruited 270 adult participants across 29 countries who regularly used ChatGPT (OpenAI) for EMS during April 2024. Participants responded to quantitative survey questions on the frequency and helpfulness of using ChatGPT for EMS, and qualitative questions regarding their therapeutic purposes, emotional experiences of using, and perceived helpfulness and rationales. Thematic analysis was used to analyze qualitative data. RESULTS: Most participants reported using ChatGPT for EMS at least 1-2 times per month for purposes spanning traditional mental health needs (diagnosis, treatment, and psychoeducation) and general psychosocial needs (companionship, relational guidance, well-being improvement, and decision-making). Users reported various emotional experiences during and after use for EMS (eg, connected, relieved, curious, embarrassed, or disappointed). Almost all users found it at least somewhat helpful. The rationales for perceived helpfulness include perceived changes after use, emotional support, professionalism, information quality, and free expression, whereas the unhelpful aspects include superficial emotional engagement, limited information quality, and lack of professionalism. CONCLUSIONS: Despite the absence of ethical regulations for EMS use, GenAI is becoming an increasingly popular self-help tool for emotional and mental health support. These results highlight the blurring boundary between formal mental health care and informal self-help and underscore the importance of understanding the relational and emotional dynamics of human-GenAI interaction. There is an urgent need to promote AI literacy and ethical awareness among community users and health care providers and to clarify the conditions under which GenAI use for mental health promotes well-being or poses risk."
   },
   {
    "pmid": "40367506",
    "title": "Effectiveness of AI-Driven Conversational Agents in Improving Mental Health Among Young People: Systematic Review and Meta-Analysis.",
    "authors": "Feng Y, Hang Y, Wu W et al.",
    "journal": "J Med Internet Res",
    "year": "2025",
    "doi": "10.2196/69639",
    "abstract": "BACKGROUND: The increasing prevalence of mental health issues among adolescents and young adults, coupled with barriers to accessing traditional therapy, has led to growing interest in artificial intelligence (AI)-driven conversational agents (CAs) as a novel digital mental health intervention. Despite accumulating evidence suggesting the effectiveness of AI-driven CAs for mental health, there is still limited evidence on their effectiveness for different mental health conditions in adolescents and young adults. OBJECTIVE: This study aims to examine the effectiveness of AI-driven CAs for mental health among young people, and explore the potential moderators of efficacy. METHODS: A total of 5 main databases (PubMed, PsycINFO, Embase, Cochrane Library, and Web of Science) were searched systematically dated from the establishment of the database to August 6, 2024. Randomized controlled trials comparing AI-driven CAs with any other type of control condition in improving depressive symptoms, generalized anxiety symptoms, stress, mental well-being, and positive and negative affect were considered eligible when they were conducted in young people aged 12-25 years. The quality of these studies was assessed using the Cochrane Risk of Bias tool. Data were extracted by 2 independent reviewers and checked by a third reviewer. Pooled effect sizes (Hedges g) were calculated using random effect models and visually presented in forest plots. RESULTS: A total of 14 articles (including 15 trials) were included, involving 1974 participants. The results indicated that, after adjustment for publication bias, AI-driven CAs had a moderate-to-large (Hedges g=0.61, 95% CI 0.35-0.86) effect on depressive symptoms compared to control conditions. However, their effect sizes adjusting for publication bias for generalized anxiety symptoms (Hedges g=0.06, 95% CI -0.21 to 0.32), stress (Hedges g=0.002, 95% CI -0.19 to 0.20), positive affect (Hedges g=0.01, 95% CI -0.24 to 0.27), negative affect (Hedges g=0.07, 95% CI -0.13 to 0.27), and mental well-being (Hedges g=0.04, 95% CI -0.21 to 0.29) were all nonsignificant. Subgroup analyses revealed that AI-driven CAs were particularly effective in improving depressive symptoms among subclinical populations (Hedges g=0.74, 95% CI 0.50-0.98). CONCLUSIONS: The findings highlight the potential of AI-driven CAs for early intervention in depression among this population, and underscore the need for further improvements to enhance their efficacy across a broader range of mental health outcomes. Key limitations of the reviewed evidence include heterogeneity in therapeutic orientations of CAs and lack of follow-up measures. Future research should explore the long-term effects of AI-driven CAs on mental health outcomes."
   },
   {
    "pmid": "41401240",
    "title": "Generative AI Mental Health Chatbots as Therapeutic Tools: Systematic Review and Meta-Analysis of Their Role in Reducing Mental Health Issues.",
    "authors": "Zhang Q, Zhang R, Xiong Y et al.",
    "journal": "J Med Internet Res",
    "year": "2025",
    "doi": "10.2196/78238",
    "abstract": "BACKGROUND: In recent years, artificial intelligence (AI) has driven the rapid development of AI mental health chatbots. Most current reviews investigated the effectiveness of rule-based or retrieval-based chatbots. To date, there is no comprehensive review that systematically synthesizes the effect of generative AI (GenAI) chatbot's impact on mental health. OBJECTIVE: This review aims to (1) narratively synthesize existing GenAI mental health chatbots' technical features, treatment and research designs, and sample characteristics through a systematic review of quantitative studies and (2) quantify the effectiveness and key moderators of these rigorously designed trials on GenAI mental health chatbots through a meta-analysis of only randomized controlled trials (RCTs). METHODS: The search strategy includes 11 database searching, backward citation tracking, and a manual ad hoc search to update literature. This thorough literature search, completed in March 2025, returned 5555 records for screening. The systematic review included studies that (1) used generative or hybrid (rule/retrieval-based and generative) AI-based chatbots to deliver interventions and (2) quantitatively measured mental health-related outcomes. The meta-analysis has additional inclusion criteria: (1) studies must be RCTs, (2) must measure negative mental health issues, (3) the comparison group must not have chatbot features, and (4) must provide enough statistics for effect size calculation. We followed the PRISMA (Preferred Reporting Items for Systematic Reviews and Meta-Analyses) checklist and registered the protocol retrospectively during the revision process (September 18, 2025). In meta-regression, data were synthesized in R software using a random-effects model. RESULTS: The narrative synthesis of 26 studies revealed that (1) GenAI chatbot interventions mostly took place in non-WEIRD countries (non-Western, Educated, Industrialized, Rich, and Democratic) and (2) there is a lack of studies focusing on young children and older adults. The meta-analysis of 14 RCTs showed a statistically significant effect (effect size [ES]=0.30, P=.047, N=6314, 95% CI 0.004, 0.59, 95% prediction interval [PI] -0.85, 1.67), which means that GenAI chatbots are, on average, effective in reducing negative mental health issues, such as depression, anxiety, among others. We found that social-oriented chatbots (ie, those that mainly provide social interactions) are more effective than task-oriented programs (ie, those that assist with specific tasks). Risk of bias in the nonrandomized studies and RCTs was assessed using Cochrane ROBINS-I (Risk Of Bias In Non-randomised Studies - of Interventions) and RoB2 (revised Cochrane risk-of-bias tool for randomized trials), respectively, indicating a moderate amount of risk. One main limitation of this meta-analysis is the small number of studies (n=14) included. CONCLUSIONS: By identifying research gaps, we suggest that future researchers investigate user groups such as adolescents and older adults, outcomes other than depression and anxiety, cultural adaptations in non-WEIRD countries, ways to streamline chatbots in usual care practices, and explore applications in diverse settings. More importantly, we cannot ignore GenAI chatbots' risks while acknowledging their promise. This review also emphasized several ethical implications."
   },
   {
    "pmid": "40910958",
    "title": "Effect of an AI agent trained on a large language model (LLM) as an intervention for depression and anxiety symptoms in young adults: A 28-day randomized controlled trial.",
    "authors": "Zhao Y, Qian W, Chen Y et al.",
    "journal": "Appl Psychol Health Well Being",
    "year": "2025",
    "doi": "10.1111/aphw.70067",
    "abstract": "BACKGROUND: Young adults face emotional problems in their daily lives. Considering that youth are prevalent among mobile internet users, it would be helpful if functions that can intervene in young people's depression and anxiety can be designed based on short video apps. Large language model (LLM)-based AI conversational agents based on short video apps may play an important role in intervening in young adults' negative emotions. METHODS: This study is a 28-day randomized controlled trial (RCT) in which 865 participants were randomly assigned to an intervention group or a waiting group, and each user was asked to engage in a total of 28 days of dialog intervention with the AI agent and complete three psychological questionnaires. RESULTS: The dialog intervention significantly reduced depression in the intervention group at two weeks and significantly reduced both depression and anxiety in the intervention group at four weeks. CONCLUSIONS: This study found evidence that the LLM-based conversational agent could effectively alleviate the mild anxiety and depressive symptoms of young adults with negative emotions through dialog interventions when the AI companion bot is used sufficiently enough. REGISTRATION: Clinicaltrials.gov NCT06346496, https://clinicaltrials.gov/study/NCT06346496."
   }
  ],
  "startups": [
   {
    "name": "Slingshot AI (Ash)",
    "url": "https://www.talktoash.com",
    "founders": "Daniel Reid Cahn, Neil Parikh",
    "investment": "$93M total (Series A extension, Jul 2025, led by Radical Ventures and Forerunner; a16z-backed)",
    "summary": "Builds Ash, a foundation-model-based AI for mental health that users talk or text with anytime about stress, anxiety, relationships and longer-term behavioral goals."
   },
   {
    "name": "Wysa",
    "url": "https://www.wysa.com",
    "founders": "Jo Aggarwal",
    "investment": "~$30M total ($20M Series B, Jul 2022, led by HealthQuad and British International Investment)",
    "summary": "Emotionally intelligent CBT-based chatbot with optional human coaching, offered to individuals, employers, insurers and the NHS. It reports 6.5M+ users in 95 countries."
   },
   {
    "name": "Limbic",
    "url": "https://www.limbic.ai",
    "founders": "Ross Harper, Sebastiaan de Vries",
    "investment": "$14M round (Mar 2024, led by Khosla Ventures); total n/a",
    "summary": "Clinical AI for mental healthcare. Limbic Access handles intake and assessment, and Limbic Care and the phone-based 'Unpacked' service deliver clinician-supervised AI CBT. It is used widely in NHS Talking Therapies and is part of FDA's TEMPO pilot."
   },
   {
    "name": "Woebot Health",
    "url": "https://woebothealth.com",
    "founders": "Alison Darcy",
    "investment": "$123M total ($90M Series B, Jul 2021)",
    "summary": "Pioneer of CBT-based conversational agents, founded in 2017. It retired its consumer Woebot app in June 2025 and now focuses on delivering its technology through providers and payers."
   },
   {
    "name": "Jimini Health",
    "url": "https://www.jiminihealth.com",
    "founders": "Luis Voloch, Mark Jacobstein, Sahil Sud",
    "investment": "$25M+ total ($17M seed, Mar 2026, from M13, Town Hall Ventures and others)",
    "summary": "Behavioral health practice pairing human clinicians with 'Sage', an AI care-team member that supports patients between sessions, follows clinician instructions and escalates risk."
   },
   {
    "name": "Youper (discontinued)",
    "url": "https://www.youper.ai",
    "founders": "Jose Hamilton, Diego Couto, Thiago Marafon",
    "investment": "$3M seed (Jun 2019, Goodwater Capital); total n/a",
    "summary": "Psychiatrist-founded AI chatbot that delivered CBT-based conversations and mood tracking for anxiety and depression. Its site says it discontinued its services on September 30, 2026."
   },
   {
    "name": "Earkick",
    "url": "https://earkick.com",
    "founders": "Herbert Bay, Karin Andrea Stephan",
    "investment": "Acquired by Elomia Health (Nov 2026)",
    "summary": "AI emotional-support companion (the 'self-care panda') used by 250K+ people to vent and track mood, sleep, activity and habits, with personalized suggestions."
   },
   {
    "name": "Sonia",
    "url": "https://soniahealth.com",
    "founders": "Dustin Klebe, Lukas Wolf",
    "investment": "Y Combinator (W24); total n/a",
    "summary": "Voice-based AI therapist and coach for individuals and couples, with an option to add a human therapist (Sonia Care, in California)."
   },
   {
    "name": "The Path",
    "url": "https://www.thepath.ai",
    "founders": "Anson Whitmer, Tyler Sheaffer, Tony Robbins",
    "investment": "$14.3M seed (May 2026, led by Prime Movers Lab)",
    "summary": "AI therapy and coaching app, post-trained from open-source models, offering 11 AI therapist personalities. It is designed to push users toward resolution rather than maximize engagement."
   },
   {
    "name": "Elomia Health",
    "url": "https://elomia.com",
    "founders": "Taras Pohrebniak",
    "investment": "n/a",
    "summary": "AI companion for everyday mental wellbeing that has grown into an API provider of mental-health conversational AI for healthcare organizations. It acquired Earkick in Nov 2026."
   }
  ]
 },
 {
  "id": "treatment-plans",
  "label": "Treatment plans and drug interactions",
  "quad": "speculative",
  "x": 18,
  "y": 87,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (\"drug-drug interaction*\"[ti] OR \"drug interaction*\"[ti] OR \"treatment recommendation*\"[ti] OR \"treatment decision*\"[ti])",
  "papers": [
   {
    "pmid": "40367730",
    "title": "Drug-Drug interactions and special considerations in breast cancer patients treated with CDK4/6 inhibitors: A comprehensive review.",
    "authors": "Sahin TK, Kavgaci G, Guven DC et al.",
    "journal": "Cancer Treat Rev",
    "year": "2025",
    "doi": "10.1016/j.ctrv.2025.102956",
    "abstract": "Cyclin-dependent kinase 4/6 inhibitors (CDK4/6i) have reshaped the treatment paradigm of hormone receptor positive (HR + )/HER2-negative breast cancer in both adjuvant and metastatic settings. However, their metabolism via the cytochrome P450 (CYP3A4) pathway poses a high risk of clinically relevant drug-drug interactions (DDIs), requiring vigilant therapeutic strategies. This review provides a comprehensive analysis of the pharmacokinetics, metabolism, and interaction profiles of palbociclib, ribociclib, and abemaciclib, emphasizing their differential DDI risks. Among these agents, ribociclib has been associated with a higher risk of QTc prolongation and CYP3A4-mediated interactions in some studies, whereas abemaciclib demonstrates a relatively favorable DDI profile. However, data remain limited and are largely derived from indirect comparisons or pharmacovigilance analyses. We further examine the clinical implications of drug-drug interactions with frequently co-prescribed agents, including proton pump inhibitors, antifungal medications, anticoagulants, and lipid-lowering therapies. Practical recommendations regarding drug selection, therapeutic drug monitoring, and dose adjustment are discussed with attention to the individual characteristics of each CDK4/6i. Dose modifications and monitoring in patients with renal or hepatic impairment are also discussed. Emerging pharmacogenomic data suggest that genetic polymorphisms in CYP3A4 and ABCG2 influence drug exposure and toxicity, reinforcing the need for personalized treatment approaches. As the use of CDK4/6i expands across different breast cancer settings, addressing DDIs through precision medicine strategies such as pharmacogenomic profiling, physiologically based pharmacokinetic modeling, and artificial intelligence-guided clinical support will be essential to personalize therapy and optimize safety."
   },
   {
    "pmid": "40031603",
    "title": "Optimized Drug-Drug Interaction Extraction With BioGPT and Focal Loss-Based Attention.",
    "authors": "Yuan Z, Zhang S, Zhang H et al.",
    "journal": "IEEE J Biomed Health Inform",
    "year": "2025",
    "doi": "10.1109/JBHI.2025.3540861",
    "abstract": "Drug-drug interactions (DDIs) are a significant focus in biomedical research and clinical practice due to their potential to compromise treatment outcomes or cause adverse effects. While deep learning approaches have advanced DDI extraction, challenges such as severe class imbalance and the complexity of biomedical relationships persist. This study introduces BioFocal-DDI, a framework combining BioGPT for data augmentation, BioBERT and BiLSTM for contextual and sequential feature extraction, and Relational Graph Convolutional Networks (ReGCN) for relational modeling. To address class imbalance, a Focal Loss-based Attention mechanism is employed to enhance learning on underrepresented and challenging instances. Evaluated on the DDI Extraction 2013 dataset, BioFocal-DDI achieves a precision of 86.75%, recall of 86.53%, and an F1 Score of 86.64%. These results suggest that the proposed method is effective in improving DDI extraction."
   },
   {
    "pmid": "40544699",
    "title": "Predicting drug-drug interactions: A deep learning approach with GCN-based collaborative filtering.",
    "authors": "Jeong YU, Choi J, Park N et al.",
    "journal": "Artif Intell Med",
    "year": "2025",
    "doi": "10.1016/j.artmed.2025.103185",
    "abstract": "The use of combination drugs among patients is increasing due to effectiveness compared to monotherapies. However, healthcare providers should continue to be concerned about the potential risks associated with patient safety arising from drug-drug interactions (DDIs) when they use combination drugs. Whereas direct physicochemical interactions contribute to certain cases of DDIs, the majority of DDIs occur because one drug modulates enzymes, such as cytochrome P450, responsible for metabolizing another drug. Therefore, drugs that interact with the same family drugs are more likely to interact with each other by mediating specific enzymes. Adapted from techniques used to recommend users with similar interests, we introduce an AI recommendation model with graph convolutional network (GCN) and collaborative filtering that analyzes the connectivity of interacting drugs rather than their chemical structures. This approach deviates from typical classification models by not requiring sampling of undefined interactions as negative samples, allowing the prediction of potential interactions for all unknown drug pairs, circumventing the challenges associated with selecting negative interactions and data imbalance. Our methodology used the DrugBank database (version 5.1.9 released on January 3, 2022), encompassing 4,072 drugs and 1,391,790 drug pairs with interactions. Furthermore, the robustness of the model was verified through a 5-fold validation and external data validation using TWOSIDES data. Notably, our model's efficacy is established solely through the exploitation of DDI reports, offering a versatile framework capable of accurately predicting interactions among diverse drug types. The source code for this project is distributed on GitHub (https://github.com/yeonuk-Jeong/DDI-OCF)."
   },
   {
    "pmid": "40956389",
    "title": "Large Language Models in Neurology Treatment Decision-Making: a Scoping Review.",
    "authors": "Shah R, Jotterand F",
    "journal": "J Med Syst",
    "year": "2025",
    "doi": "10.1007/s10916-025-02254-4",
    "abstract": "This scoping review evaluates the expanding role of large language models (LLMs) in neurology, an area drawing growing interest of researchers and clinicians alike. A substantial existing body of literature supports the efficacy of LLMs for diagnostic applications. However, clinicians' emerging point of interest now lies in understanding the applications of LLMs in guiding treatment decisions. Our study therefore aims to synthesize and evaluate existing neurological studies focused on LLMs in treatment decision-making. A comprehensive search was conducted in the electronic databases OVID/Medline, Web of Science, and the Cochrane Library through September 18th, 2024. Inclusion criteria included original studies published within the last five years focused on evaluating the efficacy of LLMs in treatment decision-making in neurology. The protocol was registered on the Open Science Framework ( https://doi.org/10.17605/OSF.IO/Y6N3E ). Four studies were identified. ChatGPT was the LLM utilized in each article, though varying in model versions. Each study demonstrated positive outcomes across varying metrics, with models generally aligning with clinician decisions. However, the lack of observed studies and variability of neurological topics limit the generalizability of these AI tools. This scoping review analyzes the existing body of evidence on LLMs in treatment decision-making in neurology. While current studies suggest potential to support clinical care, there is insufficient evidence at this stage to claim outcome improvement. Findings are not yet generalizable across neurological practice, as existing promise appears limited to narrow use cases. Prospective validation across subspecialties is needed to support broader clinical application."
   },
   {
    "pmid": "40945385",
    "title": "Next-generation experimental and computational strategies for drug-drug interaction prophecy.",
    "authors": "Kanukolanu A, Nalla LV, Rao Gajula SN",
    "journal": "Drug Metab Dispos",
    "year": "2025",
    "doi": "10.1016/j.dmd.2025.100150",
    "abstract": "Drug-drug interactions (DDIs) pose significant challenges in pharmacotherapy, affecting drug efficacy and safety. Traditional in vitro and in vivo models often fail to accurately predict clinically relevant DDIs, necessitating the development of advanced testing platforms. This review explores cutting-edge in vitro and in vivo systems, including chimeric mice with humanized livers, clustered regularly interspaced short palindromic repeats-CRISPR-associated animal models, liver microphysiological systems, and 3-dimensional spheroids and organoids that enhance the assessment of DDIs. These models enable the precise evaluation of drug metabolism, enzyme induction/inhibition, and transporter-mediated interactions under physiologically relevant conditions. In addition, we discuss the latest advancements in predictive modeling techniques for DDIs, focusing on physiologically based pharmacokinetic models and machine learning approaches. Physiologically based pharmacokinetic models integrate drug-specific and system-specific parameters to simulate DDIs dynamically, bridging the gap between preclinical and clinical findings. Machine learning-based predictive tools use vast datasets to identify complex interaction patterns, improving DDI risk assessment in early drug development. By integrating these novel experimental and computational approaches, researchers can achieve more accurate, quantitative DDI predictions, facilitating safer drug design and regulatory decision-making. The review highlights these emerging methodologies, emphasizing the need for continued refinement to enhance their predictive power and translational relevance. Future research should focus on optimizing hybrid strategies that combine mechanistic and data-driven models to achieve robust, clinically meaningful DDI assessments. SIGNIFICANCE STATEMENT: This review showcases advanced experimental and computational tools to improve drug-drug interaction prediction. These innovations enhance drug-drug interaction accuracy, support safer drug development, aid regulatory and clinical decisions, reduce adverse reactions, and optimize patient care."
   }
  ],
  "startups": [
   {
    "name": "OpenEvidence",
    "url": "https://www.openevidence.com",
    "founders": "Daniel Nadler, Zachary Ziegler",
    "investment": "~$700M raised by Feb 2026, then $250M at $15B valuation (Sep 2026)",
    "summary": "LLM-based clinical decision support that answers point-of-care questions grounded in peer-reviewed literature. It is free for verified physicians and used by roughly 40% of US doctors."
   },
   {
    "name": "Glass Health",
    "url": "https://glass.health",
    "founders": "Dereck Paul, Graham Ramsey",
    "investment": "$6.5M total by Sep 2023 ($1.5M pre-seed led by Breyer Capital; Y Combinator W23)",
    "summary": "AI platform that helps clinicians generate differential diagnoses and draft assessment and treatment plans, with ambient scribing."
   },
   {
    "name": "Pathway Medical",
    "url": "https://pathway.md",
    "founders": "Jonathan Hershon Saint-Jean, Louis Mullie, Christophe Marois",
    "investment": "Acquired by Doximity ($63M, Aug 2025); had raised $6.3M",
    "summary": "Canadian startup building evidence-based medical AI and clinical reference tools (drug information, guidelines, decision support). It is now part of Doximity."
   },
   {
    "name": "First Databank (FDB)",
    "url": "https://www.fdbhealth.com",
    "founders": "n/a",
    "investment": "Subsidiary of Hearst (acquired 1980)",
    "summary": "Incumbent drug-knowledge provider whose MedKnowledge and OrderKnowledge databases supply drug-drug interaction, dosing and medication decision support inside EHRs and pharmacy systems."
   },
   {
    "name": "Wolters Kluwer Health (UpToDate / Lexicomp)",
    "url": "https://www.wolterskluwer.com/en/health",
    "founders": "n/a",
    "investment": "Public (Euronext Amsterdam: WKL)",
    "summary": "Incumbent leader in point-of-care clinical decision support (UpToDate) and drug references and interaction checking (Lexicomp), and is adding generative-AI search on top of them."
   },
   {
    "name": "Navina",
    "url": "https://www.navina.ai",
    "founders": "Ronen Lavi, Shay Perera",
    "investment": "$100M total ($55M Series C, Mar 2025, led by Goldman Sachs Alternatives)",
    "summary": "AI copilot for primary care and value-based care. It synthesizes fragmented patient data into pre-visit summaries, care gaps, diagnosis suggestions and risk-adjustment insights."
   },
   {
    "name": "Regard",
    "url": "https://regard.com",
    "founders": "Eli Ben-Joseph, Nate Wilson",
    "investment": "$61M Series B (Jul 2024, led by Oak HC/FT, $350M valuation); $15.3M Series A (2022)",
    "summary": "EHR-embedded AI that analyzes the full patient record to surface missed diagnoses and draft documentation and plans for hospital physicians."
   },
   {
    "name": "Vera Health",
    "url": "https://www.verahealth.ai",
    "founders": "Taieb Bennani, Maxime Allouch",
    "investment": "$32M total ($28.5M Series A, Oct 2026, led by Threshold Ventures; YC-backed)",
    "summary": "Evidence-graded clinical AI search engine giving cited answers on diagnosis, treatment and drugs. It is used by 1M+ clinicians and CE-marked as a medical device."
   },
   {
    "name": "Atropos Health",
    "url": "https://www.atroposhealth.com",
    "founders": "Brigham Hyde, Nigam Shah, Saurabh Gombar",
    "investment": "$33M Series B (May 2024)",
    "summary": "Stanford 'Green Button' spinout that generates on-demand real-world evidence from EHR data. It answers treatment questions where no published study exists and feeds clinical decision support."
   },
   {
    "name": "DrugBank",
    "url": "https://www.drugbank.com",
    "founders": "Mike Wilson, Craig Knox",
    "investment": "$9M (Apr 2022, from Brightspark, Amplitude and others)",
    "summary": "University of Alberta spinout whose structured drug knowledge base and APIs supply drug-drug interaction checking, dosing and medication data to clinical software and AI developers."
   }
  ]
 },
 {
  "id": "trial-simulation",
  "label": "Simulate trial designs",
  "quad": "speculative",
  "x": 7,
  "y": 79,
  "query": "(\"in silico trial*\"[ti] OR \"in silico clinical trial*\"[ti] OR \"synthetic control*\"[ti] OR \"trial emulation\"[ti] OR \"external control arm*\"[ti] OR \"virtual control*\"[ti] OR \"trial simulation\"[ti] OR \"trial design\"[ti]) AND (\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti])",
  "papers": [
   {
    "pmid": "40360520",
    "title": "Multicenter target trial emulation to evaluate corticosteroids for sepsis stratified by predicted organ dysfunction trajectory.",
    "authors": "Rajendran S, Xu Z, Pan W et al.",
    "journal": "Nat Commun",
    "year": "2025",
    "doi": "10.1038/s41467-025-59643-z",
    "abstract": "Corticosteroids decrease the duration of organ dysfunction in sepsis and a range of overlapping and complementary infectious critical illnesses, including septic shock, pneumonia and the acute respiratory distress syndrome (ARDS). The risk and benefit of corticosteroids are not fully defined using the construct of organ dysfunction duration. This retrospective multicenter, proof-of-concept study aimed to evaluate the association between usage of corticosteroids and mortality of patients with sepsis, pneumonia and ARDS by emulating a target trial framework stratified by predicted organ dysfunction trajectory. The study employed a two staged machine learning (ML) methodology to first subphenotype based on organ dysfunction trajectory then predict this defined trajectory. Once patients were classified by predicted trajectory we conducted a target trial emulation. Our analysis revealed that the association between corticosteroid use and 28-day mortality varied by predicted trajectory and between cohorts.Our findings suggest that matching treatment strategies to empirically observed pathobiology may offer a more nuanced understanding of corticosteroid utility."
   },
   {
    "pmid": "42932613",
    "title": "Trial Emulation, Simulation, and Augmentation Using Electronic Health Records and Generative AI.",
    "authors": "Dahabreh IJ, Yeh RW, De Bartolomeis P",
    "journal": "NEJM AI",
    "year": "2025",
    "doi": "10.1056/AIe2500894",
    "abstract": "AbstractComputational tools, such as TRIALSCOPE, can support target trial emulations by leveraging biomedical language models to automate information extraction from unstructured data, conduct data validation, and streamline statistical analysis and model assessment. These advances promise to improve the quality of research using electronic health record data for causal inference. Nevertheless, automation cannot, on its own, address biases inherent in the process of generating observational data, such as unmeasured confounding. When these biases affect emulation results and a new randomized trial is deemed necessary, emulations aided by automation may still be valuable for informing trial design via realistic simulations, and for improving the efficiency of randomized trials via trial augmentation methods that combine the power of randomization with large-scale observational data."
   },
   {
    "pmid": "40767615",
    "title": "Synthetic Data Generated by Artificial Intelligence to Optimize Surgical Trial Design.",
    "authors": "Foppa C, D'Amico S, Delleani M et al.",
    "journal": "Ann Surg",
    "year": "2025",
    "doi": "10.1097/SLA.0000000000006871",
    "abstract": "OBJECTIVE: This study aimed to assess artificial intelligence (AI)-based synthetic data (SD) generation technology in surgery, evaluating the accuracy of the generated data and comparing the derived outcomes with real-world data. SUMMARY BACKGROUND DATA: Trials evaluating new surgical techniques face numerous challenges. SD can play a pivotal role in optimizing clinical trial design, but must be used alongside real-world data to ensure accuracy. Transanal transection and single-stapled anastomosis (TTSS) is a technique with the potential to decrease the anastomotic leak (AL) rate over the double-stapled (DS) technique, according to preliminary data. METHODS: The original data set included consecutive patients undergoing minimally invasive total mesorectal excision for rectal cancer with DS or TTSS anastomosis between 2010 and 2024. An AI-based generative model was trained to create high-fidelity SD, implemented and tested in a clinical trial setting using the 90-day AL rate as a primary endpoint. RESULTS: We created a synthetic copy of the original cohort (n=653) using the real data to train the model and evaluate its performance using the Synthetic vAlidation FramEwork powered by Train. The comparison between synthetic versus real data demonstrated high statistical fidelity, clinical utility, and privacy preservation. We conditionally generated a balanced cohort (n=1200) with an equal number of patients for both types of anastomoses and strong performances using Synthetic Validation Framework powered by TrainTheSD analysis confirmed real data findings, showing a significantly lower AL rate in the TTSS cohort ( P <0.0001). CONCLUSIONS: AI-generated SD showed a high fidelity in replicating the statistical properties and complexity of the clinical features observed in the real-world population, being a very promising tool to improve surgical research."
   },
   {
    "pmid": "40749536",
    "title": "Recent innovations in clinical trial design for inflammatory bowel disease.",
    "authors": "Sedano R, Ma C, Jairath V",
    "journal": "Curr Opin Pharmacol",
    "year": "2025",
    "doi": "10.1016/j.coph.2025.102551",
    "abstract": "Clinical trial design in inflammatory bowel disease (IBD) is evolving to address challenges in drug development and approvals. For clinical development, notable innovations include Bayesian designs, adaptive designs, integrated-phase trials and master protocols (such as umbrella, basket, and platform trials). The inclusion of biomarker-driven strategies and precision medicine (PM) trials bring aim to enable patient stratification based on prognostic or predictive markers, leveraging molecular signatures to customize therapy. However, recent studies highlight both the promise and complexity of this approach. Patient-reported outcomes (PROs) have gained prominence as key endpoints, aligning trials with patient-centric measures and regulatory guidance that emphasize symptoms and quality-of-life metrics. Digital health tools and artificial intelligence (AI) are being integrated to streamline trial conduct, from remote monitoring and telemedicine visits to AI-assisted recruitment and data analysis. Pragmatic trials and the integration of real-world evidence (RWE) aim to complement traditional efficacy trials by evaluating treatments in routine care settings. Together, these innovations mark a new era in IBD clinical trial design, aiming to expedite therapeutic development and enhance the relevance of trials to patient care."
   },
   {
    "pmid": "41053471",
    "title": "The Role of AI in Clinical Trial Design and Scientific Writing.",
    "authors": "Antonakea NK, Chapiro J, Geschwind J",
    "journal": "Cardiovasc Intervent Radiol",
    "year": "2026",
    "doi": "10.1007/s00270-025-04171-y",
    "abstract": "Artificial intelligence is transforming the landscape of clinical research and scientific writing, offering innovative solutions to address inefficiencies in trial design, patient recruitment, and manuscript development. This review explores applications of artificial intelligence in patient matching, endpoint design and predictive trial outcomes, and real-time patient monitoring. It also discusses its role in assisting with literature review, generating content, and refining language in scientific writing, especially for nonnative English speakers. Challenges such as data standardization, explainability, and ethical concerns are highlighted alongside emerging regulatory frameworks to ensure transparent and responsible artificial intelligence integration. By examining its current capabilities and future potential, this article underscores the transformative role of artificial intelligence in enhancing efficiency, reducing costs, and advancing innovation in medical research."
   }
  ],
  "startups": [
   {
    "name": "Unlearn",
    "url": "https://www.unlearn.ai",
    "founders": "Charles Fisher, Aaron Smith, Jon Walsh",
    "investment": "$130M+ total ($50M Series C, Feb 2024, led by Altimeter Capital)",
    "summary": "Creates AI-generated digital twins of trial participants to shrink control arms, power interim analyses and pressure-test designs before protocol lock. Its method is EMA-qualified."
   },
   {
    "name": "Medidata (Dassault Systèmes)",
    "url": "https://www.medidata.com",
    "founders": "Glen de Vries, Ed Ikeguchi, Tarek Sherif",
    "investment": "Acquired by Dassault Systèmes ($5.8B, 2019)",
    "summary": "Its Synthetic Control Arm builds external control arms from historical patient-level data across 38,000+ trials and 12M patients, to reduce or replace placebo arms."
   },
   {
    "name": "QuantHealth",
    "url": "https://www.quanthealth.ai",
    "founders": "Orr Inbar, Arnon Horev",
    "investment": "$45M Series B (Aug 2026, led by Qumra Capital); $15M round (Aug 2024)",
    "summary": "AI clinical-trial simulation platform that predicts patient-level drug response to optimize protocols, indications and enrollment. It has simulated 600+ trials across 30 indications."
   },
   {
    "name": "Certara",
    "url": "https://www.certara.com",
    "founders": "n/a",
    "investment": "Public (NASDAQ: CERT)",
    "summary": "Biosimulation leader (Simcyp PBPK, model-informed drug development) that simulates drug behavior in virtual populations to guide dosing and trial design. Its simulations have been used in lieu of clinical studies for 100+ drugs."
   },
   {
    "name": "InSilicoTrials",
    "url": "https://www.insilicotrials.com",
    "founders": "n/a",
    "investment": "n/a",
    "summary": "Cloud platform for in-silico trials: virtual populations, synthetic placebo/control arms and QSP/PBPK/PK-PD models, plus an agentic system (IRIS) that plans and simulates trial scenarios."
   },
   {
    "name": "Atlas Bio",
    "url": "https://atlas.bio",
    "founders": "Simon Romanski, Sebastian Bayer",
    "investment": "$12.5M total ($10M seed, Oct 2026, led by Creandum)",
    "summary": "Basel-based startup whose AI foundation model, trained on ~2M human RNA readouts, simulates patient-level efficacy and safety before Phase II to pick indications and responders and to replace animal studies."
   },
   {
    "name": "adsilico",
    "url": "https://www.adsilico.uk",
    "founders": "Sheena Macpherson, Nishant Ravikumar, Zeike Taylor",
    "investment": "£10M Series A (Oct 2026, led by PXN Ventures); $4.4M earlier (Feb 2024)",
    "summary": "University of Leeds spinout that runs in-silico trials of implantable devices (heart valves, stents, aneurysm devices) on diverse AI-generated virtual patient populations."
   },
   {
    "name": "Cytel",
    "url": "https://cytel.com",
    "founders": "Cyrus Mehta, Nitin Patel",
    "investment": "Private equity-owned (Nordic Capital and Astorg, ~$1B buyout announced Dec 2020)",
    "summary": "Leader in adaptive and Bayesian trial-design software and services (East Horizon, Solara), used to simulate and compare thousands of trial designs before protocol finalization."
   },
   {
    "name": "Simulations Plus",
    "url": "https://www.simulations-plus.com",
    "founders": "Walter Woltosz, Ginger Woltosz",
    "investment": "Acquired by Altaris ($375M, completed Oct 2026); formerly NASDAQ: SLP",
    "summary": "Model-informed drug development company (GastroPlus PBPK, PK/PD and clinical pharmacology services) that simulates drug exposure and outcomes in virtual populations to inform dosing and trial design."
   },
   {
    "name": "Phesi",
    "url": "https://www.phesi.com",
    "founders": "Gen Li",
    "investment": "n/a",
    "summary": "AI-powered clinical development analytics (Trial Accelerator) built on a large trial database. It creates digital patient profiles and disease models for protocol optimization and synthetic or digital-twin control arms."
   }
  ]
 },
 {
  "id": "digital-twins",
  "label": "Digital twins for personalized simulations",
  "quad": "speculative",
  "x": 4,
  "y": 69,
  "query": "\"digital twin*\"[ti] AND (patient*[tiab] OR personalized[tiab] OR \"precision medicine\"[tiab])",
  "papers": [
   {
    "pmid": "40518342",
    "title": "Medical digital twins: enabling precision medicine and medical artificial intelligence.",
    "authors": "Sadée C, Testa S, Barba T et al.",
    "journal": "Lancet Digit Health",
    "year": "2025",
    "doi": "10.1016/j.landig.2025.02.004",
    "abstract": "The notion of medical digital twins is gaining popularity both within the scientific community and among the general public; however, much of the recent enthusiasm has occurred in the absence of a consensus on their fundamental make-up. Digital twins originate in the field of engineering, in which a constantly updating virtual copy enables analysis, simulation, and prediction of a real-world object or process. In this Health Policy paper, we evaluate this concept in the context of medicine and outline five key components of the medical digital twin: the patient, data connection, patient-in-silico, interface, and twin synchronisation. We consider how various enabling technologies in multimodal data, artificial intelligence, and mechanistic modelling will pave the way for clinical adoption and provide examples pertaining to oncology and diabetes. We highlight the role of data fusion and the potential of merging artificial intelligence and mechanistic modelling to address the limitations of either the AI or the mechanistic modelling approach used independently. In particular, we highlight how the digital twin concept can support the performance of large language models applied in medicine and its potential to address health-care challenges. We believe that this Health Policy paper will help to guide scientists, clinicians, and policy makers in creating medical digital twins in the future and translating this promising new paradigm from theory into clinical practice."
   },
   {
    "pmid": "41341463",
    "title": "Digital twins in healthcare: a comprehensive review and future directions.",
    "authors": "Khoshfekr Rudsari H, Tseng B, Zhu H et al.",
    "journal": "Front Digit Health",
    "year": "2025",
    "doi": "10.3389/fdgth.2025.1633539",
    "abstract": "Digital Twin (DT) technology has emerged as a transformative force in healthcare, offering unprecedented opportunities for personalized medicine, treatment optimization, and disease prevention. This comprehensive review examines the current state of DTs in healthcare, analyzing their implementation across different physiological levels-from cellular to whole-body systems. We systematically review the latest developments, methodologies, and applications while identifying challenges and opportunities. Our analysis encompasses technical frameworks for cardiovascular, neurological, respiratory, metabolic, hepatic, oncological, and cellular DTs, highlighting significant achievements such as population-scale cardiac modeling (3,461 patient cohort), reduced atrial fibrillation recurrence rates through patient-specific cardiac models, improved brain tumor radiotherapy planning, advanced liver regeneration modeling with real-time simulation capabilities, and enhanced glucose management in diabetes. We detail the methodological foundations supporting different DT implementations, including data acquisition strategies, physics-based modeling approaches, statistical learning algorithms, neural network-based control systems, and emerging artificial intelligence techniques. While discussing implementation challenges related to data quality, computational constraints, and validation requirements, we provide a forward-looking perspective on future opportunities for enhanced personalization, expanded application areas, and integration with emerging technologies. This review offers a multidimensional assessment of healthcare DTs and outlines future directions for their development and integration. This review demonstrates that while healthcare DTs have achieved remarkable clinical successes-from reducing cardiac arrhythmia recurrence rates by over 13% to enabling 97% accuracy in neurodegenerative disease prediction, and achieving sub-millisecond liver response predictions with high accuracy-their clinical translation requires addressing challenges such as data integration, computational scalability, digital equity, and validation frameworks."
   },
   {
    "pmid": "39989345",
    "title": "Digital twin systems for musculoskeletal applications: A current concepts review.",
    "authors": "Diniz P, Grimm B, Garcia F et al.",
    "journal": "Knee Surg Sports Traumatol Arthrosc",
    "year": "2025",
    "doi": "10.1002/ksa.12627",
    "abstract": "Digital twin (DT) systems, which involve creating virtual replicas of physical objects or systems, have the potential to transform healthcare by offering personalised and predictive models that grant deeper insight into a patient's condition. This review explores current concepts in DT systems for musculoskeletal (MSK) applications through an overview of the key components, technologies, clinical uses, challenges, and future directions that define this rapidly growing field. DT systems leverage computational models such as multibody dynamics and finite element analysis to simulate the mechanical behaviour of MSK structures, while integration with wearable technologies allows real-time monitoring and feedback, facilitating preventive measures, and adaptive care strategies. Early applications of DT systems to MSK include optimising the monitoring of exercise and rehabilitation, analysing joint mechanics for personalised surgical techniques, and predicting post-operative outcomes. While still under development, these advancements promise to revolutionise MSK care by improving surgical planning, reducing complications, and personalising patient rehabilitation strategies. Integrating advanced machine learning algorithms can enhance the predictive abilities of DTs and provide a better understanding of disease processes through explainable artificial intelligence (AI). Despite their potential, DT systems face significant challenges. These include integrating multi-modal data, modelling ageing and damage, efficiently using computational resources and developing clinically accurate and impactful models. Addressing these challenges will require multidisciplinary collaboration. Furthermore, guaranteeing patient privacy and protection against bias is extremely important, as is navigating regulatory requirements for clinical adoption. DT systems present a significant opportunity to improve patient care, made possible by recent technological advancements in several fields, including wearable sensors, computational modelling of biological structures, and AI. As these technologies continue to mature and their integration is streamlined, DT systems may fast-track medical innovation, ushering in a new era of rapid improvement of treatment outcomes and broadening the scope of preventive medicine. Level of Evidence: Level V."
   },
   {
    "pmid": "40634659",
    "title": "Large language models-enabled digital twins for precision medicine in rare gynecological tumors.",
    "authors": "Lammert J, Pfarr N, Kuligin L et al.",
    "journal": "NPJ Digit Med",
    "year": "2025",
    "doi": "10.1038/s41746-025-01810-z",
    "abstract": "Rare gynecological tumors (RGTs) present major clinical challenges due to their low incidence and heterogeneity. The lack of clear guidelines leads to suboptimal management and poor prognosis. Molecular tumor boards accelerate access to effective therapies by tailoring treatment based on biomarkers, beyond cancer type. Unstructured data that requires manual curation hinders efficient use of biomarker profiling for therapy matching. This study explores the use of large language models (LLMs) to construct digital twins for precision medicine in RGTs. Our proof-of-concept digital twin system integrates clinical and biomarker data from institutional and published cases (n = 21) and literature-derived data (n = 655 publications) to create tailored treatment plans for metastatic uterine carcinosarcoma, identifying options potentially missed by traditional, single-source analysis. LLM-enabled digital twins efficiently model individual patient trajectories. Shifting to a biology-based rather than organ-based tumor definition enables personalized care that could advance RGT management and thus enhance patient outcomes."
   },
   {
    "pmid": "40258270",
    "title": "Advancing Emergency Care With Digital Twins.",
    "authors": "Li H, Zhang J, Zhang N et al.",
    "journal": "JMIR Aging",
    "year": "2025",
    "doi": "10.2196/71777",
    "abstract": "Digital twins-dynamic and real-time simulations of systems or environments-represent a paradigm shift in emergency medicine. We explore their applications across prehospital care, in-hospital management, and recovery. By integrating real-time data, wearable technology, and predictive analytics, digital twins hold the promise of optimizing resource allocation, advancing precision medicine, and tailoring rehabilitation strategies. Moreover, we discuss the challenges associated with their implementation, including data resolution, biological heterogeneity, and ethical considerations, emphasizing the need for actionable frameworks that balance innovation with data governance and public trust."
   }
  ],
  "startups": [
   {
    "name": "Twin Health",
    "url": "https://usa.twinhealth.com",
    "founders": "Jahangir Mohammed, Terry Poon, Maluk Mohamed",
    "investment": "$53M Series E (Aug 2025, led by Maj Invest, ~$950M valuation); earlier $140M Series C (2021) and $50M (Dec 2023)",
    "summary": "Builds a real-time AI digital twin of each member's metabolism from sensors, labs and meal logs to personalize nutrition, sleep and activity guidance. It is used to reverse type 2 diabetes and obesity while reducing medications."
   },
   {
    "name": "HeartFlow",
    "url": "https://www.heartflow.com",
    "founders": "Charles Taylor, Christopher Zarins",
    "investment": "Public (NASDAQ: HTFL, IPO 2025)",
    "summary": "Turns a coronary CT scan into a personalized 3D model of the patient's heart (FFR-CT, plaque analysis) to simulate blood flow and guide individualized coronary artery disease treatment."
   },
   {
    "name": "inHEART",
    "url": "https://www.inheartmedical.com",
    "founders": "Pierre Jaïs, Hubert Cochet, Max Sermesant, Jean-Marc Peyrat",
    "investment": "€11M + €750k raised (2024), after a 2020 seed",
    "summary": "Bordeaux (IHU Liryc/INRIA) spin-off that builds AI-enabled patient-specific digital twins of the heart to plan and guide image-guided ablation for ventricular tachycardia."
   },
   {
    "name": "Aitia",
    "url": "https://aitiabio.com",
    "founders": "Colin Hill",
    "investment": "~$63.8M total over 9 rounds per Tracxn (investors include Cigna Ventures, Echo Health Ventures, Merck GHI Fund)",
    "summary": "Formerly GNS Healthcare. Its 'Gemini Digital Twins' use causal AI on patient multi-omic and clinical data to simulate disease biology and predict patient response for drug discovery and development."
   },
   {
    "name": "Dassault Systèmes (Living Heart / Virtual Twin of the Human)",
    "url": "https://www.3ds.com",
    "founders": "Francis Bernard",
    "investment": "Public (Euronext Paris: DSY)",
    "summary": "Incumbent in virtual twins. The Living Heart Project (2014) and the 'virtual twin of the human body' program model individual organs and patients to test treatments and devices in silico."
   },
   {
    "name": "DASI Simulations",
    "url": "https://dasisim.ai",
    "founders": "Teri Sirset, Lakshmi Prasad Dasi",
    "investment": "$20M+ raised (per company, Nov 2026)",
    "summary": "FDA-cleared, CMS-reimbursed predictive digital twins of a patient's heart (PrecisionTAVI, DASI Dimensions) that simulate TAVR valve outcomes and complications before the procedure. Used for 7,000+ patients."
   },
   {
    "name": "Virtonomy",
    "url": "https://www.virtonomy.io",
    "founders": "Simon Sonntag, Wen-Yang Chu",
    "investment": "€3.5M (Apr 2023), after a seven-figure round (2021)",
    "summary": "Munich startup that builds data-driven digital patient twins combined with multiphysics simulation, so medical-device makers can test implants virtually across patient anatomies."
   },
   {
    "name": "January AI",
    "url": "https://january.ai",
    "founders": "Noosheen Hashemi, Michael Snyder",
    "investment": "$21M total by Feb 2021 ($8.8M round led by Felicis)",
    "summary": "Metabolic-health platform whose AI predicts each user's glucose response to foods. With CGM data it builds a personal 'digital twin' to simulate meals and lifestyle choices."
   },
   {
    "name": "Sim&Cure",
    "url": "https://sim-and-cure.com",
    "founders": "Mathieu Sanchez",
    "investment": "€10M (Dec 2025; investors include Elaia, IT Translation)",
    "summary": "Its Sim&Size software builds a patient-specific digital twin of a brain aneurysm to simulate endovascular devices before intervention. Used in 35,000+ procedures in 45+ countries."
   },
   {
    "name": "Bios Life",
    "url": "https://bioslife.ai",
    "founders": "Ryan Richardson",
    "investment": "$25M seed (Aug 2026, led by Redmile, Vsquared Ventures, Kindred Capital)",
    "summary": "Builds a continuously updated digital twin of each cancer survivor or high-risk patient to personalize cancer screening and surveillance, in partnership with Tempus."
   },
   {
    "name": "MirrorHealth",
    "url": "https://mirrorhealth.es",
    "founders": "Alberto Labarga, Yulia Kovarskaya",
    "investment": "n/a",
    "summary": "Builds clinical digital twins and synthetic patient populations from hospital data standardized to OMOP-CDM, running federated in-silico queries inside each hospital's firewall. Pharma uses it to simulate cohorts and synthetic control arms, and medical AI developers use it to train and validate models without re-identification risk."
   }
  ]
 },
 {
  "id": "predictive-outcomes",
  "label": "Predictive analytics for patient outcomes",
  "quad": "speculative",
  "x": 2,
  "y": 57,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (deterioration[ti] OR sepsis[ti] OR readmission*[ti] OR \"early warning\"[ti]) AND (predict*[ti] OR prospective[tiab] OR implementation[tiab])",
  "papers": [
   {
    "pmid": "41888397",
    "title": "Machine learning predicts sepsis deterioration trajectories.",
    "authors": "Zhang R, Long F, Zhao Z et al.",
    "journal": "NPJ Digit Med",
    "year": "2026",
    "doi": "10.1038/s41746-026-02565-x",
    "abstract": "Sepsis has heterogeneous clinical trajectories, but conventional severity scores offer only static risk estimates. Timely, dynamic prediction could enable personalized intervention. In this multicenter retrospective study of 47,936 ICU patients meeting Sepsis-3 criteria from one institutional and two public datasets (MIMIC-III, eICU; sensitivity in MIMIC-IV), group-based trajectory modeling identified latent recovery patterns. An ensemble machine-learning model incorporating dynamic physiological variability was trained, temporally validated, and externally tested; clinical impact was assessed following implementation. Three trajectories emerged: rapid recovery (41.5%), slow recovery (36.4%), and clinical deterioration (22.1%). In the final binary classification task, AUROC was 0.92 (development), 0.89 (internal), 0.84 (MIMIC-III) and 0.77 (eICU); median warning time before deterioration was 17.6 h (Overall pooled across all cohorts). Reduced heart rate variability (SD < 10 bpm) predicted mortality (adjusted HR 2.17). Implementation reduced ICU stay by 1.8 days, machanical ventilation by 2.3 days, and 28-day mortality by 5.7%. This externally validated trajectory-based model offers accurate, early risk stratification for sepsis, supporting proactive, individualized critical care."
   },
   {
    "pmid": "40200699",
    "title": "Explainable Machine Learning Model for Predicting Persistent Sepsis-Associated Acute Kidney Injury: Development and Validation Study.",
    "authors": "Jiang W, Zhang Y, Weng J et al.",
    "journal": "J Med Internet Res",
    "year": "2025",
    "doi": "10.2196/62932",
    "abstract": "BACKGROUND: Persistent sepsis-associated acute kidney injury (SA-AKI) shows poor clinical outcomes and remains a therapeutic challenge for clinicians. Early identification and prediction of persistent SA-AKI are crucial. OBJECTIVE: The aim of this study was to develop and validate an interpretable machine learning (ML) model that predicts persistent SA-AKI and to compare its diagnostic performance with that of C-C motif chemokine ligand 14 (CCL14) in a prospective cohort. METHODS: The study used 4 retrospective cohorts and 1 prospective cohort for model derivation and validation. The derivation cohort used the MIMIC-IV database, which was randomly split into 2 parts (80% for model construction and 20% for internal validation). External validation was conducted using subsets of the MIMIC-III dataset and e-ICU dataset, and retrospective cohorts from the intensive care unit (ICU) of Northern Jiangsu People's Hospital. Prospective data from the same ICU were used for validation and comparison with urinary CCL14 biomarker measurements. Acute kidney injury (AKI) was defined based on serum creatinine and urine output, using the Kidney Disease: Improving Global Outcomes (KDIGO) criteria. Routine clinical data within the first 24 hours of ICU admission were collected, and 8 ML algorithms were used to construct the prediction model. Multiple evaluation metrics, including area under the receiver operating characteristic curve (AUC), were used to compare predictive performance. Feature importance was ranked using Shapley Additive Explanations (SHAP), and the final model was explained accordingly. In addition, the model was developed into a web-based application using the Streamlit framework to facilitate its clinical application. RESULTS: A total of 46,097 patients with sepsis from multiple cohorts were enrolled for analysis. Among 17,928 patients with sepsis in the derivation cohort, 8081 patients (45.1%) showed progression to persistent SA-AKI. Among the 8 ML models, the gradient boosting machine (GBM) model demonstrated superior discriminative ability. Following feature importance ranking, a final interpretable GBM model comprising 12 features (AKI stage, ΔCreatinine, urine output, furosemide dose, BMI, Sequential Organ Failure Assessment score, kidney replacement therapy, mechanical ventilation, lactate, blood urea nitrogen, prothrombin time, and age) was established. The final model accurately predicted the occurrence of persistent SA-AKI in both internal (AUC=0.870) and external validation cohorts (MIMIC-III subset: AUC=0.891; e-ICU dataset: AUC=0.932; Northern Jiangsu People's Hospital retrospective cohort: AUC=0.983). In the prospective cohort, the GBM model outperformed urinary CCL14 in predicting persistent SA-AKI (GBM AUC=0.852 vs CCL14 AUC=0.821). The model has been transformed into an online clinical tool to facilitate its application in clinical settings. CONCLUSIONS: The interpretable GBM model was shown to successfully and accurately predict the occurrence of persistent SA-AKI, demonstrating good predictive ability in both internal and external validation cohorts. Furthermore, the model was demonstrated to outperform the biomarker CCL14 in prospective cohort validation."
   },
   {
    "pmid": "40830514",
    "title": "Transforming sepsis management: AI-driven innovations in early detection and tailored therapies.",
    "authors": "Papareddy P, Lobo TJ, Holub M et al.",
    "journal": "Crit Care",
    "year": "2025",
    "doi": "10.1186/s13054-025-05588-0",
    "abstract": "Sepsis remains a leading cause of mortality worldwide, driven by its clinical complexity and delayed recognition. Artificial intelligence (AI) offers promising solutions to improve sepsis care through earlier detection, risk stratification, and personalized treatment strategies. Key applications include AI-driven early warning systems, subphenotyping based on clinical and biological data, and decision support tools that adapt to real-time patient information. The integration of diverse data types, such as structured clinical data, unstructured notes, waveform signals, and molecular biomarkers, enhances the precision and timeliness of interventions. However, challenges such as algorithmic bias, limited external validation, data quality issues, and ethical considerations continue to hinder clinical implementation. Future directions focus on real-time model adaptation, multi-omics integration, and the development of generalist medical AI capable of personalized recommendations. Successfully addressing these barriers is essential for AI to deliver on its potential to transform sepsis management and support the transition toward precision-driven critical care."
   },
   {
    "pmid": "40457275",
    "title": "AI-Powered early warning systems for clinical deterioration significantly improve patient outcomes: a meta-analysis.",
    "authors": "Yuan S, Yang Z, Li J et al.",
    "journal": "BMC Med Inform Decis Mak",
    "year": "2025",
    "doi": "10.1186/s12911-025-03048-x",
    "abstract": "BACKGROUND: Clinical deterioration is often preceded by subtle physiological changes that, if unheeded, can lead to adverse patient outcomes. The precision of traditional scoring systems in detecting these precursors has limitations, prompting the exploration of AI-based predictive models as a means to enhance predictive accuracy and, consequently, patient outcomes. METHODS: A systematic review and meta-analysis were conducted in accordance with PRISMA guidelines. Databases including PubMed, and Web of Science were searched for relevant studies as of April 8, 2024. Studies were selected based on predefined criteria, specifically targeting AI-based models designed to predict in-hospital clinical deterioration. RESULTS: A total of five studies met the inclusion criteria, all of which underwent prospective clinical validation. These studies demonstrated that AI-based models significantly reduced in-hospital and 30-day mortality rates. Although a downward trend in ICU transfers was observed, the results were not statistically significant. Additionally, the use of AI models shortened overall hospital stays but resulted in a significant increase in ICU length of stay. CONCLUSION: The findings suggest that AI-based early warning models positively impact patient outcomes in real-world clinical settings. Despite the potential benefits, the effectiveness and real-world applicability of these models require further research. Challenges such as clinician adherence to AI warnings remain to be addressed."
   },
   {
    "pmid": "40360520",
    "title": "Multicenter target trial emulation to evaluate corticosteroids for sepsis stratified by predicted organ dysfunction trajectory.",
    "authors": "Rajendran S, Xu Z, Pan W et al.",
    "journal": "Nat Commun",
    "year": "2025",
    "doi": "10.1038/s41467-025-59643-z",
    "abstract": "Corticosteroids decrease the duration of organ dysfunction in sepsis and a range of overlapping and complementary infectious critical illnesses, including septic shock, pneumonia and the acute respiratory distress syndrome (ARDS). The risk and benefit of corticosteroids are not fully defined using the construct of organ dysfunction duration. This retrospective multicenter, proof-of-concept study aimed to evaluate the association between usage of corticosteroids and mortality of patients with sepsis, pneumonia and ARDS by emulating a target trial framework stratified by predicted organ dysfunction trajectory. The study employed a two staged machine learning (ML) methodology to first subphenotype based on organ dysfunction trajectory then predict this defined trajectory. Once patients were classified by predicted trajectory we conducted a target trial emulation. Our analysis revealed that the association between corticosteroid use and 28-day mortality varied by predicted trajectory and between cohorts.Our findings suggest that matching treatment strategies to empirically observed pathobiology may offer a more nuanced understanding of corticosteroid utility."
   }
  ],
  "startups": [
   {
    "name": "Bayesian Health",
    "url": "https://www.bayesianhealth.com",
    "founders": "Suchi Saria",
    "investment": "n/a",
    "summary": "Real-time clinical AI platform that monitors every inpatient and flags those at risk of sepsis, deterioration, readmission, heart failure and pressure injuries. A five-site Nature Medicine study reported 89% clinician adoption and a 3.3% absolute reduction in mortality."
   },
   {
    "name": "Prenosis",
    "url": "https://prenosis.com",
    "founders": "Bobby Reddy Jr.",
    "investment": "$20M Series A (led by PACE Healthcare Capital) + $20M BARDA contract",
    "summary": "Biology-driven AI company for acute illness. Its Sepsis ImmunoScore, built on the Immunix platform, is billed as the first FDA-authorized AI diagnostic for sepsis risk and deterioration."
   },
   {
    "name": "Mednition",
    "url": "https://www.mednition.com",
    "founders": "Steven Reilly, Christian Reilly",
    "investment": "n/a",
    "summary": "Makes KATE AI, a real-time risk platform for emergency-department triage and sepsis detection that helps nurses identify and prioritize high-risk patients."
   },
   {
    "name": "Etiometry",
    "url": "https://www.etiometry.com",
    "founders": "Evan Butler, Dimitar Baronov",
    "investment": "n/a",
    "summary": "AI-driven clinical intelligence platform for ICUs that aggregates patient data and provides risk analytics to detect subtle deterioration early. The company reports 11 FDA clearances."
   },
   {
    "name": "Spacelabs Healthcare (Rothman Index)",
    "url": "https://spacelabshealthcare.com/products/analytics/predictive-analytics/",
    "founders": "n/a",
    "investment": "Wholly owned subsidiary of OSI Systems, Inc.",
    "summary": "The Rothman Index is an FDA-cleared AI predictive analytics system that builds an aggregate patient-condition score from EMR data, including nursing assessments, to catch deteriorating patients early and support discharge-readiness decisions."
   },
   {
    "name": "AgileMD",
    "url": "https://www.agilemd.com",
    "founders": "Dana Edelson",
    "investment": "Acquisition by Wolters Kluwer announced (Nov 2026); earlier NIH SBIR & BARDA funding",
    "summary": "Makes eCART, an FDA-cleared (2024) AI early-warning system that flags hospitalized patients at risk of clinical deterioration across medical conditions, alongside EHR-integrated clinical pathways."
   },
   {
    "name": "Inflammatix",
    "url": "https://inflammatix.com",
    "founders": "Timothy Sweeney, Purvesh Khatri",
    "investment": "Reported $57M round led by Khosla Ventures & Think.Health (2024)",
    "summary": "Uses machine learning on the host immune response to build acute-care diagnostics. Its TriVerity test helps emergency-department clinicians assess patients with suspected acute infection or sepsis."
   },
   {
    "name": "Biofourmis",
    "url": "https://www.biofourmis.com",
    "founders": "n/a",
    "investment": "Merged with CopilotIQ (Oct 2024); backers incl. General Atlantic, Openspace Ventures, Bessemer",
    "summary": "AI-driven in-home care platform (hospital at home, timely discharge, remote patient management) that combines FDA-cleared algorithms, clinical devices and virtual clinical teams to improve post-acute outcomes."
   },
   {
    "name": "Diagnostic Robotics",
    "url": "https://diagnosticrobotics.com",
    "founders": "Kira Radinsky",
    "investment": "n/a",
    "summary": "Healthcare AI operations platform whose Predictive Engine scores health-plan and value-based-care populations to show who needs clinical attention next, with explainable drivers, plus voice and ops agents for outreach."
   },
   {
    "name": "Innovaccer",
    "url": "https://innovaccer.com",
    "founders": "Abhinav Shashank, Kanav Hasija, Sandeep Gupta",
    "investment": "$675M total ($275M Series F at ~$3.45B valuation, Jan 2025)",
    "summary": "Healthcare AI and data-activation platform used by health systems and payers for population health, including readmission-management and care-gap programs; customers report large reductions in heart-failure hospitalizations."
   }
  ]
 },
 {
  "id": "patient-education",
  "label": "Patient education",
  "quad": "speculative",
  "x": 19,
  "y": 54,
  "query": "(\"large language model*\"[tiab] OR ChatGPT[tiab] OR chatbot*[tiab]) AND (\"patient education\"[ti] OR \"patient information\"[ti] OR \"patient questions\"[ti] OR \"health literacy\"[ti] OR readability[ti])",
  "papers": [
   {
    "pmid": "41810293",
    "title": "Can large language models be trusted? Reliability and readability of responses to perinatal depression FAQs.",
    "authors": "Huang J, Yu H, Chen J et al.",
    "journal": "Front Public Health",
    "year": "2026",
    "doi": "10.3389/fpubh.2026.1760872",
    "abstract": "OBJECTIVE: Large language models (LLMs), a core technology of generative artificial intelligence (AI), are increasingly used in health education and promotion. Although they may expand access to medical information, concerns remain regarding the reliability and readability of AI generated content for the public. This study evaluated the reliability and readability of answers generated by five LLMs to common questions about perinatal depression. The primary aims were to determine (1) the reliability of LLM responses to frequently asked questions about perinatal depression and (2) whether the readability of the generated content aligns with public health literacy levels. METHODS: Twenty-seven frequently asked questions were derived from Google Trends and patient facing resources from the American College of Obstetricians and Gynecologists (ACOG). Each question was submitted to ChatGPT-5, Gemini-2.5, Microsoft Copilot, Grok4, and DeepSeek. Two obstetricians independently rated responses using five validated instruments (DISCERN, EQIP, JAMA, GQS, and HONCODE) and inter-rater agreement was quantified using the interclass correlation coefficient (ICC). Readability was assessed using six indices: ARI, GFI, CLI, OLWF, LWGLF, and FRF. Differences among models were analyzed using the Friedman test. RESULTS: Inter rater agreement was high across 27 perinatal depression questions. ICC values ranged from 0.729 to 0.847. Significant between model differences emerged for DISCERN, EQIP, and HONCODE. All had p less than 0.001. No overall differences were found for JAMA and GQS. Grok4 scored highest on DISCERN at 60.33 ± 5.48. DeepSeek scored highest on EQIP at 53.04 ± 4.91. Copilot scored highest on HONCODE at 9.26 ± 1.85. These results highlight distinct strengths in quality constructs across instruments. Readability posed a common limitation. All models exceeded the NIH recommended sixth grade level on grade-based indices (for example, ARI ranged from 13.49 ± 2.92 to 15.81 ± 3.25). Similarly, OLWF scores fell well below the sixth-grade benchmark of 94 (ranging from 61.44 ± 6.80 to 72.96 ± 10.39, where higher scores denote easier reading). Most models produced empathetic and informative content. However, they fell short in fully addressing clinical safety standards. CONCLUSION: Most LLMs demonstrated moderate to high reliability when responding to perinatal depression questions, supporting their potential as supplementary sources of health information. However, readability levels above recommended benchmarks suggest that current outputs may remain challenging for individuals with lower health literacy. While LLMs improve information accessibility, further improvements in readability, source attribution, and ethical transparency are needed to maximize public benefit and support equitable health communication. Future work should focus on defining and standardizing safety behaviors in high-risk mental health contexts to enable reliable clinical deployment."
   },
   {
    "pmid": "39958590",
    "title": "Enhancing Patient Education on Cardiovascular Rehabilitation with Large Language Models.",
    "authors": "Singh S, Errampalli E, Errampalli N et al.",
    "journal": "Mo Med",
    "year": "2025",
    "doi": "10.12998/wjcc.v12.i8.1382",
    "abstract": "INTRODUCTION: There are barriers that exist for individuals to adhere to cardiovascular rehabilitation programs. A key driver to patient adherence is appropriately educating patients. A growing education tool is using large language models to answer patient questions. METHODS: The primary objective of this study was to evaluate the readability quality of educational responses provided by large language models for questions regarding cardiac rehabilitation using Gunning Fog, Flesh Kincaid, and Flesch Reading Ease scores. RESULTS: The findings of this study demonstrate that the mean Gunning Fog, Flesch Kincaid, and Flesch Reading Ease scores do not meet US grade reading level recommendations across three models: ChatGPT 3.5, Copilot, and Gemini. The Gemini and Copilot models demonstrated greater ease of readability compared to ChatGPT 3.5. CONCLUSIONS: Large language models could serve as educational tools on cardiovascular rehabilitation, but there remains a need to improve the text readability for these to effectively educate patients."
   },
   {
    "pmid": "40578780",
    "title": "Can artificial intelligence improve the readability of patient education information in gynecology?",
    "authors": "Daram NR, Maxwell RA, D'Amato J et al.",
    "journal": "Am J Obstet Gynecol",
    "year": "2025",
    "doi": "10.1016/j.ajog.2025.06.047",
    "abstract": "BACKGROUND: The American Medical Association recommends that patient information be written at a sixth-grade level to increase accessibility. However, most existing patient education materials exceed this threshold, posing challenges to patient comprehension. Artificial intelligence, particularly large language models, presents an opportunity to improve the readability of medical information. Despite the growing integration of artificial intelligence in healthcare, few studies have evaluated the effectiveness of large language models in generating or improving readability of existing patient education materials within gynecology. OBJECTIVE: To assess the readability and effectiveness of patient education materials generated by ChatGPT, Gemini, and CoPilot compared to American College of Obstetricians and Gynecologists and UpToDate.com. Additionally, to determine whether these large language models can successfully adjust the reading level to a sixth-grade standard. STUDY DESIGN: This cross-sectional study analyzed American College of Obstetricians and Gynecologists, UpToDate, and large language model-generated content, evaluating large language models for 2 tasks: 1) independent large language model-generated materials and 2) large language model-enhanced versions reducing existing patient information to sixth-grade level. All materials were assessed for basic textual analysis and readability using 8 readability formulas. Two board-certified obstetrician-gynecologists evaluated blinded patient education materials for accuracy, clarity, and comprehension. Analysis of variance was used to compare textual analysis and readability scores, with Tukey post-hoc tests identifying differences for both original and enhanced materials. An alpha threshold of P<.004 was used to account for multiple comparisons. RESULTS: Large language model-generated materials were significantly shorter (mean word count 407.9 vs 1132.0; P<.001) but had a higher proportion of difficult words (36.7% vs 27.4%; P<.001). American College of Obstetricians and Gynecologists and UpToDate materials averaged ninth-grade and 8.6-grade levels, respectively, while artificial intelligence-generated content reached a 10.6-grade level (P = .008). Although CoPilot and Gemini improved readability when prompted, no large language model successfully reached the sixth-grade benchmark, and ChatGPT increased reading difficulty. CONCLUSION: Large language models generated more concise patient education materials but often introduced more complex vocabulary, ultimately failing to meet recommended health literacy standards. Even when explicitly prompted, no large language model achieved the sixth-grade reading level required for optimal patient comprehension. Without proper oversight, artificial intelligence-generated patient education materials may create the illusion of simplicity while reducing true accessibility. Future efforts should focus on integrating health literacy safeguards into artificial intelligence models before clinical implementation."
   },
   {
    "pmid": "42085653",
    "title": "Readability of AI-Generated Patient Information on Glucagon-Like Peptide-1 Receptor Agonists.",
    "authors": "Williams T, Bilic-Curcic I, Hurley J et al.",
    "journal": "JMIR Bioinform Biotechnol",
    "year": "2026",
    "doi": "10.2196/90572",
    "abstract": "Artificial intelligence (AI)-generated content on glucagon-like peptide-1 receptor agonists (GLP-1RAs) gave informationally detailed responses, but its readability remains suboptimal for many patients. Incorporating literacy-sensitive design principles into AI health communication is essential to ensure equitable access to digital medical information."
   },
   {
    "pmid": "41387473",
    "title": "Multidimensional assessment of large language model responses to patient questions on gestational diabetes mellitus.",
    "authors": "Yigit Yalcın B, Mutlu U, Ok AM et al.",
    "journal": "Sci Rep",
    "year": "2025",
    "doi": "10.1038/s41598-025-27235-y",
    "abstract": "Gestational diabetes mellitus (GDM) is a prevalent condition requiring accurate patient education, yet the reliability and readability of large language models (LLMs) in this context remain uncertain. This study evaluated the performance of four LLMs-ChatGPT-4o, Gemini 2.5 Pro, Grok 3.0, and DeepSeek R-1-using 25 patient-oriented questions derived from clinical scenarios. Seven endocrinologists independently rated the responses with the modified DISCERN (mDISCERN) instrument and the Global Quality Score (GQS). Readability was analyzed using the Flesch Reading Ease (FRES), Flesch-Kincaid Grade Level (FKGL), Gunning Fog Index (GFI), Coleman-Liau Index (CLI), and Simple Measure of Gobbledygook (SMOG), while lexical diversity was assessed through type-token ratio (TTR). Grok and Gemini obtained the highest mDISCERN and GQS scores, whereas ChatGPT performed significantly lower (p < 0.05). DeepSeek generated the most readable outputs, while Grok provided the longest and most complex responses. All models scored below the FRES threshold of 60 recommended for lay audiences. Response length showed strong positive correlations with mDISCERN and GQS, while TTR was inversely related to quality but positively associated with readability. These findings highlight variability among LLMs in GDM education and emphasize the need for model-specific improvements to ensure reliable patient-facing health information."
   }
  ],
  "startups": [
   {
    "name": "Hippocratic AI",
    "url": "https://www.hippocraticai.com",
    "founders": "Munjal Shah",
    "investment": "$444M total (Series C $126M at $3.5B valuation, Nov 2025)",
    "summary": "Builds safety-focused generative voice AI agents on its healthcare-specific Polaris models. The agents handle patient-facing tasks such as patient support, care companionship, education and outreach, but do not diagnose or prescribe."
   },
   {
    "name": "K Health",
    "url": "https://khealth.com",
    "founders": "Allon Bloch, Ran Shaul, Israel Roth, Adam Singolda",
    "investment": "~$380M total ($900M valuation, Jul 2024)",
    "summary": "AI-powered virtual primary care. Its chatbot asks patients about their symptoms and suggests likely conditions, drawing on Maccabi and Mayo Clinic data, and doctors review the results. It also powers Cedars-Sinai Connect."
   },
   {
    "name": "Ada Health",
    "url": "https://ada.com",
    "founders": "Claire Novorol, Martin Hirsch, Daniel Nathrath",
    "investment": "Series B of ~$120M (closed Feb 2022)",
    "summary": "Berlin-based AI symptom-assessment app, CE-marked as a Class IIa medical device, that gives users personalized information on possible causes of their symptoms and the right level of care."
   },
   {
    "name": "Buoy Health",
    "url": "https://www.buoyhealth.com",
    "founders": "Andrew Le, Adam Lathram",
    "investment": "n/a",
    "summary": "AI symptom checker that asks follow-up questions to narrow down possible causes, paired with clinician-reviewed health content to help consumers understand their symptoms and next steps."
   },
   {
    "name": "Medisafe",
    "url": "https://www.medisafe.com",
    "founders": "Rotem Shor",
    "investment": "n/a (backers incl. Sanofi Ventures, Pitango, Octopus Ventures, Qualcomm Ventures)",
    "summary": "Pharma patient-engagement platform that delivers personalized education and support messages to patients. It launched VIA, an AI voice assistant for patient engagement, in 2025."
   },
   {
    "name": "Infermedica",
    "url": "https://infermedica.com",
    "founders": "n/a",
    "investment": "n/a (backers incl. One Peak Partners, Karma VC, Inovo, EBRD, Heal Capital)",
    "summary": "Clinical AI triage company whose symptom checker and intake tools guide patients by chat or voice to likely conditions, urgency and next steps. It is MDR Class IIb certified and used by Healthdirect Australia, Optum and others (30M+ checkups)."
   },
   {
    "name": "Memora Health",
    "url": "https://www.memorahealth.com",
    "founders": "n/a",
    "investment": "$80M+ raised (incl. Y Combinator, a16z); acquired by Commure (mid-2024)",
    "summary": "AI care-management platform that delivers patient education, symptom check-ins and an AI assistant that answers patient questions between visits; it reports 85% of patient inquiries resolved by AI."
   },
   {
    "name": "Counsel Health",
    "url": "https://www.counselhealth.com",
    "founders": "Muthu Alagappan",
    "investment": "Acquisition by Oura announced (Nov 2026)",
    "summary": "AI-native primary care: patients ask a physician-supervised medical AI health questions for free and can bring a board-certified doctor into the same chat."
   },
   {
    "name": "Doctronic",
    "url": "https://www.doctronic.ai",
    "founders": "Matt Pavelle, Adam Oskowitz",
    "investment": "n/a",
    "summary": "Free, anonymous AI medical chat that explains symptoms and recommends next steps (home care, prescription or seeing a doctor), with optional video visits with licensed physicians in all 50 states."
   },
   {
    "name": "Mytonomy",
    "url": "https://www.mytonomy.com",
    "founders": "Anjali Kataria, Vinay Bhargava",
    "investment": "Acquired by Elsevier (closed May 2026)",
    "summary": "Video-based patient-education platform delivering microlearning content through the EHR, using AI-enabled 'algorithmic nudging' to personalize what patients see."
   }
  ]
 },
 {
  "id": "disease-screening",
  "label": "Disease screening and diagnostics",
  "quad": "horizon",
  "x": 34,
  "y": 49,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND screening[ti] AND (\"diabetic retinopathy\"[tiab] OR mammograph*[tiab] OR colonoscopy[tiab] OR \"skin cancer\"[tiab] OR \"lung cancer\"[tiab]) AND (prospective[tiab] OR randomi*[tiab] OR \"real-world\"[tiab])",
  "papers": [
   {
    "pmid": "39775040",
    "title": "Nationwide real-world implementation of AI for cancer detection in population-based mammography screening.",
    "authors": "Eisemann N, Bunk S, Mukama T et al.",
    "journal": "Nat Med",
    "year": "2025",
    "doi": "10.1038/s41591-024-03408-6",
    "abstract": "Artificial intelligence (AI) in mammography screening has shown promise in retrospective evaluations, but few prospective studies exist. PRAIM is an observational, multicenter, real-world, noninferiority, implementation study comparing the performance of AI-supported double reading to standard double reading (without AI) among women (50-69 years old) undergoing organized mammography screening at 12 sites in Germany. Radiologists in this study voluntarily chose whether to use the AI system. From July 2021 to February 2023, a total of 463,094 women were screened (260,739 with AI support) by 119 radiologists. Radiologists in the AI-supported screening group achieved a breast cancer detection rate of 6.7 per 1,000, which was 17.6% (95% confidence interval: +5.7%, +30.8%) higher than and statistically superior to the rate (5.7 per 1,000) achieved in the control group. The recall rate in the AI group was 37.4 per 1,000, which was lower than and noninferior to that (38.3 per 1,000) in the control group (percentage difference: -2.5% (-6.5%, +1.7%)). The positive predictive value (PPV) of recall was 17.9% in the AI group compared to 14.9% in the control group. The PPV of biopsy was 64.5% in the AI group versus 59.2% in the control group. Compared to standard double reading, AI-supported double reading was associated with a higher breast cancer detection rate without negatively affecting the recall rate, strongly indicating that AI can improve mammography screening metrics."
   },
   {
    "pmid": "41475802",
    "title": "Performance of artificial intelligence in breast cancer screening programmes: a systematic review.",
    "authors": "Jassim G, Otoom O, Nair B et al.",
    "journal": "BMJ Open",
    "year": "2025",
    "doi": "10.1136/bmjopen-2025-111360",
    "abstract": "OBJECTIVE: With growing interest in applying artificial intelligence (AI) to population breast cancer screening, the evidence base has expanded rapidly. This systematic review aims to systematically review and summarise the published evidence on the use of AI in breast cancer screening. DESIGN: We conducted a systematic review of primary studies assessing AI for screening mammography, extracting test-accuracy metrics (sensitivity, specificity, recall and cancer detection rates) and workflow outcomes. DATA SOURCES: We searched the Cochrane Breast Cancer Group Specialised Register, Cochrane CENTRAL, PubMed, Embase (Elsevier), Scopus, ClinicalTrials.gov and the WHO International Clinical Trials Registry Platform from January 2012 to June 2025; we also screened reference lists of included studies and relevant reviews. No language restrictions were applied. ELIGIBILITY CRITERIA: Primary studies evaluating AI for screening mammography (digital mammography or digital breast tomosynthesis) in asymptomatic women, assessing AI as a standalone reader or AI-assisted radiologist workflows versus radiologists alone. Eligible designs included randomised trials, prospective paired reader studies, real-world implementation/registry cohorts, retrospective cohorts and multireader-multicase reader studies conducted in population-based or opportunistic screening settings. Key outcomes included diagnostic accuracy metrics (eg, sensitivity, specificity, Area Under the Curve (AUC) and/or programme metrics (cancer detection rate (CDR), recall/abnormal interpretation rate, positive predictive value, arbitration/workload). We excluded protocols, pilot/feasibility studies, case reports, editorials and studies without relevant accuracy or screening outcomes. DATA EXTRACTION AND SYNTHESIS: Two independent reviewers extracted data and assessed risk of bias. Study quality was appraised with Quality Assessment of Diagnostic Accuracy Studies-2 and an AI-specific critical appraisal tool, and findings were synthesised narratively with stratification by study design and AI integration role. RESULTS: 31 studies met the inclusion criteria, encompassing randomised controlled trials, prospective paired-reader studies, registry-based implementations and retrospective simulations, representing more than two million screening examinations across Europe, Asia, North America and Australia. When used as a second reader or within double-reading workflows, AI generally maintained or modestly increased sensitivity (up to +9 percentage points (PP)) while preserving or improving specificity. Triage and decision-referral configurations delivered the greatest operational benefit, reducing reading volumes by 40-90% while maintaining non-inferior cancer detection when thresholds were conservatively calibrated. Stand-alone AI achieved AUC values comparable to radiologists and similar cancer detection in real-world, non-enriched cohorts, although interval-cancer follow-up remains incomplete in several datasets. In prospective randomised evidence, including the Mammography Screening with Artificial Intelligence trial (MASAI) trial, AI-supported screening achieved higher CDRs (6.4 versus 5.0 per 1000; p=0.0021) with stable or reduced false-positive and recall rates. Across implementation and simulation settings, integration of AI reduced radiologist workload substantially, with triage and band-pass approaches reducing the number of reads by approximately 40-90%. Overall certainty is limited by heterogeneity across study designs, reliance on enriched datasets for some accuracy estimates and incomplete interval-cancer follow-up in several major studies. CONCLUSION: Contemporary AI systems show diagnostic performance that is broadly comparable to radiologists and can substantially reduce reading workload, particularly when used as a second reader or triage tool. Emerging prospective evidence supports their safe integration in these roles, although transparent reporting, standardised evaluation and long-term population studies are still required before considering AI as a stand-alone reader. AI may improve workflow efficiency and possibly cancer detection, but definitive evidence on safety, especially interval cancer outcomes, remains essential."
   },
   {
    "pmid": "41620232",
    "title": "Interval cancer, sensitivity, and specificity comparing AI-supported mammography screening with standard double reading without AI in the MASAI study: a randomised, controlled, non-inferiority, single-blinded, population-based, screening-accuracy trial.",
    "authors": "Gommers J, Hernström V, Josefsson V et al.",
    "journal": "Lancet",
    "year": "2026",
    "doi": "10.1016/S0140-6736(25)02464-X",
    "abstract": "BACKGROUND: Evidence indicates that artificial intelligence (AI) can improve mammography screening by increasing cancer detection and reducing screen reading workload, but its effect on interval cancers (primary breast cancers diagnosed between two screening rounds or within 2 years after the last scheduled screening that were not detected at screening) is unknown. We aimed to compare the interval cancer rate in AI-supported mammography screening with standard double reading without AI. METHODS: In this Swedish randomised, controlled, non-inferiority, single-blinded, population-based screening accuracy trial, participants were allocated in a 1:1 ratio to either AI-supported mammography screening (the intervention group) or standard double reading without AI (the control group). AI was used to triage examinations to single or double reading by radiologists and for detection support. This is a protocol-defined analysis of the primary outcome, interval cancer rate, with a 20% non-inferiority margin. Secondary outcomes reported in this analysis are interval cancer characteristics, sensitivity, specificity, and sensitivity by age, breast density, and cancer type (in-situ and invasive). Other secondary outcomes from the trial that have been previously reported are referenced in the Methods section of this Article. The trial is registered with ClinicalTrials.gov (NCT04838756) and is complete. FINDINGS: Between April 12, 2021, and Dec 7, 2022, 105 934 women were randomly assigned to the intervention or control group, of whom 19 were excluded from the analysis. Median age was 53·8 years (IQR 46·5-63·3) in the intervention group and 53·7 years (46·5-63·2) in the control group. Interval cancer rates were 1·55 (95% CI 1·23-1·92) and 1·76 (1·42-2·15) per 1000 participants in the intervention and control group respectively, a non-inferior proportion ratio of 0·88 (95% CI 0·65-1·18; p=0·41). Descriptively, the intervention group had fewer interval cancers that were invasive (75 vs 89), T2+ (38 vs 48), or non-luminal A (43 vs 59) than the control group. Sensitivity was higher in the intervention group (80·5% [95% CI 76·4-84·2]) than the control group (73·8% [68·9-78·3]; p=0·031), an effect consistent across age and breast density, and for invasive cancer but not for in-situ cancer. Specificity was 98·5% (95% CI 98·4-98·6) for both groups (p=0·88). INTERPRETATION: AI-supported mammography screening showed consistently favourable outcomes compared with standard double reading, with a non-inferior interval cancer rate, fewer interval cancers with unfavourable characteristics, higher sensitivity, and the same specificity, while also reducing screen reading workload. These findings imply that AI-supported mammography screening can efficiently improve screening performance compared with standard double reading and may be considered for implementation in clinical practice. FUNDING: Swedish Cancer Society, Confederation of Regional Cancer Centres, Swedish governmental funding for clinical research."
   },
   {
    "pmid": "41338702",
    "title": "Opportunities for Predicting Lung Cancer Screening Nonadherence: A Systematic Review and Meta-Analysis.",
    "authors": "Lin Y, Ding R, Moghanaki D et al.",
    "journal": "J Am Coll Radiol",
    "year": "2025",
    "doi": "10.1016/j.jacr.2025.08.053",
    "abstract": "PURPOSE: The low adherence rate to annual lung cancer screening (LCS) reduces potential mortality benefits. Interventions to improve adherence often do not consider individualized risk for nonadherence, which is vital in informing the design of tailored interventions. The authors systematically reviewed the literature and conducted a meta-analysis on predicting LCS nonadherence risk using machine learning. METHODS: The authors searched citation databases such as PubMed, Embase, and Web of Science for original studies that mentioned LCS nonadherence risk assessment between April 28, 2014, and May 8, 2025. Study characteristics, nonadherence information, and prediction model performance were extracted. The review protocol was registered with the International Prospective Register of Systematic Reviews (PROSPERO CRD420251049715). RESULTS: Nine studies published between 2020 and 2025 were included in this systematic review, with sample sizes varying between 168 and 28,294, from various institutional settings. Four of the nine included studies reported prediction model performance, with a pooled cross-validated or internal test area under the receiver operating characteristics curve of 0.80 (95% confidence interval, 0.64-0.90) across three distinct study populations and a relatively small sample size between 168 and 2,430, with large heterogeneity detected across studies (P < .05, Cochran's Q test; I2 = 98.7%). The authors also explored the feasibility of leveraging four national databases to support future model development and validation efforts aimed at improving LCS adherence. CONCLUSIONS: Machine learning models that can predict the individual risk for LCS nonadherence are underdeveloped. Radiologists and other stakeholders should invest in the curation of large, multicenter, national databases to facilitate the development and validation of models that identify patients who are in the greatest need of tailored interventions to improve adherence and enhance patient outcomes."
   },
   {
    "pmid": "40957611",
    "title": "Updates in Lung Cancer Screening: A Decade of Evidence.",
    "authors": "Sakoda LC, Henderson LM",
    "journal": "Semin Respir Crit Care Med",
    "year": "2025",
    "doi": "10.1055/a-2701-9312",
    "abstract": "In this review, we summarize recent evidence from approximately the last 5 years across the lung cancer screening (LCS) care continuum. First, we review the results from the NELSON trial, from the extended follow-up of other LCS randomized controlled trials (RCTs), and from a meta-analysis of RCTs. Together, these RCTs reported a 16% relative reduction in lung cancer mortality for low-dose CT (LDCT) LCS versus non-LDCT controls. Next, we summarize updates to clinical guidelines and recommendations around LCS in the United States, noting the current debate around the use of time since quit as an eligibility criterion. We also discuss the implementation of LCS focusing on the following areas: (1) global landscape, (2) selection criteria and approach, (3) LCS program structure, (4) shared decision making, (5) smoking cessation, (6) LCS uptake, (7) American College of Radiology Lung Reporting and Data System, (8) annual LCS adherence, (9) screen-detected findings and management, (10) incidental findings and management, and (11) disparities. Lastly, we highlight emerging data and considerations for personalized LCS and new technologies, with an emphasis on risk prediction models, biomarkers, and artificial intelligence. This review highlights the latest changes to LCS and the ongoing need to monitor and evaluate LCS as it diffuses into clinical practice across various real-world settings."
   }
  ],
  "startups": [
   {
    "name": "Digital Diagnostics",
    "url": "https://www.digitaldiagnostics.com",
    "founders": "Michael Abramoff",
    "investment": "n/a",
    "summary": "Maker of LumineticsCore (formerly IDx-DR), the first FDA-cleared autonomous AI that diagnoses diabetic retinopathy at the point of care without a physician reading the images."
   },
   {
    "name": "Eyenuk",
    "url": "https://www.eyenuk.com",
    "founders": "Kaushal Solanki",
    "investment": "n/a",
    "summary": "Its EyeArt system is FDA 510(k)-cleared autonomous AI that screens retinal images for diabetic retinopathy in seconds. It also holds an EU MDR CE mark covering AMD and glaucomatous signs."
   },
   {
    "name": "Lunit",
    "url": "https://www.lunit.io",
    "founders": "Anthony Seungwook Paek, Donggeun Yoo, Jungin Lee, Aiden Sunggyun Park, Kyunghyun Paeng",
    "investment": "Public (KOSDAQ: 328130); acquired Volpara",
    "summary": "AI for cancer screening, including Lunit INSIGHT for mammography, breast tomosynthesis and chest X-ray, plus AI pathology biomarkers (Lunit SCOPE) for precision oncology."
   },
   {
    "name": "Qure.ai",
    "url": "https://www.qure.ai",
    "founders": "Prashant Warier, Pooja Rao",
    "investment": "$40M round led by Novo Holdings & HealthQuad (2022); earlier $16M led by Sequoia India (2020)",
    "summary": "AI that reads medical imaging, including chest X-ray (qXR), head CT for stroke and trauma (qER), lung nodules and MSK. It is used for TB and lung cancer screening in 5,500+ sites across 100+ countries."
   },
   {
    "name": "SkinVision",
    "url": "https://www.skinvision.com",
    "founders": "n/a",
    "investment": "n/a",
    "summary": "Amsterdam-based app, founded in 2012, that uses a clinically validated AI algorithm and dermatologist review to assess skin cancer risk from smartphone photos of moles and spots. It reports more than 3M users."
   },
   {
    "name": "Aidoc",
    "url": "https://www.aidoc.com",
    "founders": "Elad Walach, Michael Braginsky, Guy Reiner",
    "investment": "$150M Series E led by Goldman Sachs (Apr 2026); ~$370M raised before",
    "summary": "Clinical AI that flags acute findings on CT and other imaging, such as intracranial hemorrhage, pulmonary embolism, large-vessel occlusion and spine fractures, with multiple FDA clearances and a CARE foundation model."
   },
   {
    "name": "Viz.ai",
    "url": "https://www.viz.ai",
    "founders": "Chris Mansi, David Golan",
    "investment": "n/a",
    "summary": "AI disease detection and care coordination that identifies suspected stroke (LVO), aneurysm, hemorrhage, pulmonary embolism, aortic disease and cardiac conditions such as HCM, and alerts care teams; used in 2,000+ hospitals."
   },
   {
    "name": "Eko Health",
    "url": "https://www.ekohealth.com",
    "founders": "Connor Landgraf, Jason Bellet, Tyler Crouch",
    "investment": "n/a",
    "summary": "Digital stethoscopes with FDA-cleared AI that detects heart murmurs and arrhythmias during routine exams, plus algorithms that flag AFib and low ejection fraction."
   },
   {
    "name": "Paige",
    "url": "https://www.paige.ai",
    "founders": "n/a",
    "investment": "Acquired by Tempus AI (Aug 2025)",
    "summary": "Digital-pathology AI built on foundation models that helps pathologists detect and classify cancer on whole-slide images, e.g. the Paige Prostate Suite for prostate biopsies."
   },
   {
    "name": "Cleerly",
    "url": "https://cleerly.com",
    "founders": "James K. Min",
    "investment": "n/a",
    "summary": "FDA-cleared AI that analyzes coronary CT angiography to quantify plaque volume and composition, stenosis and likely ischemia, aiming to detect coronary artery disease before heart attacks."
   }
  ]
 },
 {
  "id": "medication-adherence",
  "label": "Track medication adherence",
  "quad": "horizon",
  "x": 29,
  "y": 34,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (\"medication adherence\"[ti] OR \"medication nonadherence\"[ti] OR \"medication non-adherence\"[ti] OR \"drug adherence\"[ti] OR \"treatment adherence\"[ti]) AND (medication*[tiab] OR drug*[tiab])",
  "papers": [
   {
    "pmid": "40819415",
    "title": "Machine learning approaches to predicting medication nonadherence: a scoping review.",
    "authors": "Rhudy C, Johnson J, Perry C et al.",
    "journal": "Int J Med Inform",
    "year": "2025",
    "doi": "10.1016/j.ijmedinf.2025.106082",
    "abstract": "BACKGROUND: Medication nonadherence is a common, preventable cause of adverse clinical outcomes. Predictive models identifying risk of nonadherence could enable proactive intervention. OBJECTIVE: This scoping review aimed to describe relevant predictors, model training and evaluation processes, and how adherence was classified to inform implementation of clinically actionable models. MATERIALS AND METHODS: A systematic search of PubMed, Embase, and Web of Science was conducted for studies published between January 2015 and December 2024 describing creation of models predictive of future medication adherence using machine learning methods. Conference abstracts, review articles, study protocols, or full text articles unavailable to authors were excluded. Data was extracted and study risk of bias assessed by an investigator-specified scale. Quantitative analysis was performed in studies reporting area under receiver operating characteristic curve (AUC), analyzing characteristics of the model with the highest reported AUC (\"primary model\") per study. RESULTS: 52 studies were included, of which 14 were considered low risk of bias, 34 moderate, and 4 high. 9 did not report AUC and were excluded from quantitative analysis. Adherence was most frequently assessed using indirect, dispense history-based methods such as proportion of days covered. Primary models incorporating diagnostic or subject-reported data had higher median AUC (diagnostic 0.837; subject-reported 0.828; overall 0.82). Common important predictors included the Beliefs about Medicines questionnaire, comorbidities, medication history, prior adherence and socioeconomic factors. Random forest and logistic regression models were identified as the highest performing models most frequently. CONCLUSION: Approaches to modeling and evaluating adherence prediction were highly variable, however several successful algorithms, predictors, and training techniques were identified. Future research should prioritize operational feasibility and clinical utility in development of predictive models to ensure creation of effective clinical decision support tools."
   },
   {
    "pmid": "41032036",
    "title": "Machine learning based prediction of medication adherence in heart failure using large electronic health record cohort with linkages to pharmacy-fill and neighborhood-level data.",
    "authors": "Adhikari S, Stokes T, Li X et al.",
    "journal": "J Am Med Inform Assoc",
    "year": "2025",
    "doi": "10.1093/jamia/ocaf162",
    "abstract": "OBJECTIVE: While timely interventions can improve medication adherence, it is challenging to identify which patients are at risk of nonadherence at point-of-care. We aim to develop and validate flexible machine learning (ML) models to predict a continuous measure of adherence to guideline-directed medication therapies (GDMTs) for heart failure (HF). MATERIALS AND METHODS: We utilized a large electronic health record (EHR) cohort of 34,697 HF patients seen at NYU Langone Health with an active prescription for ≥1 GDMT between April 01, 2021 and October 31, 2022. The outcome was adherence to GDMT measured as proportion of days covered (PDC) at 6 months following a clinical encounter. Over 120 predictors included patient-, therapy-, healthcare-, and neighborhood-level factors guided by the World Health Organization's model of barriers to adherence. We compared performance of several ML models and their ensemble (superlearner) for predicting PDC with traditional regression model (OLS) using mean absolute error (MAE) averaged across 10-fold cross-validation, % increase in MAE relative to superlearner, and predictive-difference across deciles of predicted PDC. RESULTS: Superlearner, a flexible nonparametric prediction approach, demonstrated superior prediction performance. Superlearner and quantile random forest had the lowest MAE (mean [95% CI] = 18.9% [18.7%-19.1%] for both), followed by MAEs for quantile neural network (19.5% [19.3%-19.7%]) and kernel support vector regression (19.8% [19.6%-20.0%]). Gradient boosted trees and OLS were the 2 worst performing models with 17% and 14% higher MAEs, respectively, relative to superlearner. Superlearner demonstrated improved predictive difference. CONCLUSION: This development phase study suggests potential of linked EHR-pharmacy data and ML to identify HF patients who will benefit from medication adherence interventions. DISCUSSION: Fairness evaluation and external validation are needed prior to clinical integration."
   },
   {
    "pmid": "40359506",
    "title": "Effectiveness of eHealth for Medication Adherence in Renal Transplant Recipients: Systematic Review and Meta-Analysis.",
    "authors": "Zhou L, Cheng K, Chen L et al.",
    "journal": "J Med Internet Res",
    "year": "2025",
    "doi": "10.2196/73520",
    "abstract": "BACKGROUND: As the optimal treatment for end-stage renal disease, kidney transplantation has proven instrumental in enhancing patient survival and quality of life. Suboptimal medication adherence is recognized as an independent risk factor for poor prognosis, graft rejection, and graft loss. In recent years, the advancement of IT has facilitated the integration of eHealth technologies into medical medication management, offering potential solutions to improve patient adherence. However, their efficacy in kidney transplant recipients remains inconclusive. OBJECTIVE: This study aimed to evaluate the effectiveness of eHealth interventions in improving medication adherence among kidney transplant recipients and identify potential influencing factors. METHODS: We systematically searched PubMed, Web of Science, Cochrane Library, Embase, CINAHL, Scopus, and Ovid databases for randomized controlled trials evaluating eHealth interventions targeting immunosuppressant medication adherence in kidney transplant recipients. The search time frame spanned from database inception to November 2024. Two investigators independently screened studies, extracted data, and assessed outcomes. Primary outcomes included adherence measured by self-reported questionnaires, electronic monitoring devices, tacrolimus trough levels, intrapatient variability of tacrolimus concentrations, and the proportion of patients achieving a tacrolimus coefficient of variation <40%. Meta-analyses were performed for dichotomous data and continuous data, while narrative synthesis was applied to single studies or data unsuitable for meta-analysis. Subgroup analyses were conducted to determine whether results differed based on adherence assessment methods, follow-up duration, eHealth functionalities, delivery modes, and intervention designs. Risk of bias and evidence quality were evaluated using the Cochrane Risk of Bias 2 tool and the Grading of Recommendations, Assessment, Development, and Evaluation approach, respectively. RESULTS: A total of 12 studies involving 1234 kidney transplant recipients were included. Significant between-group differences in adherence were observed only when assessed via electronic monitoring devices (risk ratio=1.46, P=.006; mean difference=0.37, P<.001). However, sensitivity analyses using the leave-one-out method demonstrated instability in these findings. Conflicting results or nonsignificant differences (P>.05) were identified across other outcome measures and subgroup analyses. CONCLUSIONS: No definitive conclusions can be drawn regarding the efficacy of eHealth interventions in improving medication adherence among kidney transplant recipients, potentially due to heterogeneity in trial designs, intervention characteristics, user preferences, and variations in adherence definitions and measurement methodologies. These uncertainties are underscored by the low or very low quality of evidence, as assessed using the Grading of Recommendations, Assessment, Development, and Evaluation approach. While eHealth holds promise, methodological refinements in study design and implementation remain critical. Future research should prioritize high-quality, large-scale evidence to validate its clinical efficacy. TRIAL REGISTRATION: PROSPERO CRD42025640638; https://www.crd.york.ac.uk/PROSPERO/view/CRD42025640638."
   },
   {
    "pmid": "39637767",
    "title": "AI-based medication adherence prediction in patients with schizophrenia and attenuated psychotic disorders.",
    "authors": "Zhu Z, Roy D, Feng S et al.",
    "journal": "Schizophr Res",
    "year": "2025",
    "doi": "10.1016/j.schres.2024.11.006",
    "abstract": "OBJECTIVE: The capacity of machine-learning algorithms to predict medication adherence was assessed using data from AiCure, a computer vision-assisted smartphone application, which records the medication ingestion event. METHODS: Patients treated with BI 409306 were recruited from two Phase II randomized, placebo-controlled trials in schizophrenia (NCT03351244) and attenuated psychotic disorders (NCT03230097). A machine-learning model was optimized to predict overall trial adherence using AiCure data collected over three monitoring periods (7/10/14 days), adherence cut-offs (0.6/0.7/0.8) and timepoints (Start/Mid/End). Area under the curve (AUC), false negative rate, and false omission rate averaged across 10 model cross-validations were analyzed. In NCT03351244, post hoc analyses compared time to first relapse in patients observed as adherent versus those predicted adherent by the model. RESULTS: Of 235 patients, 60.4 % demonstrated ≥80 % adherence. At an adherence cut-off of 0.8, the 14-day model performed best (AUC: 0.81 versus 0.79 [10-day], 0.77 [7-day]). Within the 14-day model, 0.6 cut-off was optimal (AUC: 0.87 versus 0.85 [0.7 cut-off], 0.81 [0.8 cut-off]). The Trial-End timepoint yielded the most accurate prediction (AUC: 0.92 versus 0.87 [Start], 0.85 [Mid]). Despite NCT03351244 not meeting the primary endpoint, a reduction in risk of first relapse with BI 409306 versus placebo was observed when analyzed with adherent completers (≥80 % across trial; HR = 0.485) and patients with predicted adherence ≥60 % (HR = 0.510). CONCLUSIONS: Adherence data with longer monitoring durations (14 days), lower adherence cut-offs (0.6), and later timepoints (Trial-End) produced most accurate adherence predictions. Accurate adherence prediction provides insights about medication adherence patterns that may help clinicians improve individual adherence."
   },
   {
    "pmid": "39426621",
    "title": "Impact of a clinical pharmacist-led, artificial intelligence-supported medication adherence program on medication adherence performance, chronic disease control measures, and cost savings.",
    "authors": "Worrall C, Shirley D, Bullard J et al.",
    "journal": "J Am Pharm Assoc (2003)",
    "year": "2025",
    "doi": "10.1016/j.japh.2024.102271",
    "abstract": "BACKGROUND: Chronic diseases are the leading cause of disability and death in the United States. Clinical pharmacists have been shown to optimize health outcomes and reduce health care expenditures in patients with chronic diseases through improving medication adherence. OBJECTIVE: The primary objective of this study was to evaluate a pharmacist-led, artificial intelligence (AI)-supported medication adherence program on medication adherence, select disease control measures, and health care expenditures. METHODS: This was a multicenter, retrospective, quasi-experimental evaluation from January 2019 to December 2019 (preimplementation) and January 2021 to December 2021 (postimplementation). This pharmacy-driven service focuses on improving medication adherence and patient outcomes through AI-supported analytics, individual patient case review, and pharmacist-led individual patient outreach. The primary end point was to determine whether implementation improved medication adherence in 3 medication-related measures: medication adherence for hypertension (MAH), medication adherence for cholesterol (MAC), and medication adherence for diabetes (MAD). Secondary outcomes were to evaluate reductions in select chronic diseases control measures and cost savings of this service after implementation of this service. RESULTS: This medication adherence service was deployed across 10,477 patients: 60.6% of patients were in at least 1 medication-related measure, generating 2762 actionable medication adherence gaps. After the implementation of this pharmacist-led program, medication adherence improved in all 3 disease state measures (MAH 5.9% improvement, MAC 7.9% improvement, MAD, 6.4% improvement), and Medicare Star ratings also improved. The percentage of patients with diabetes who reached their A1c goal also increased (75.5%-81.7%). Furthermore, reductions in overall health care expenditures were seen per member per month in patients who were adherent in comparison with those who were nonadherent (hypertension 31% cost savings, hyperlipidemia 25% cost savings, diabetes 32% cost savings). CONCLUSION: This clinical pharmacist-driven service leveraged technology and patient connection to increase medication adherence in patients with chronic disease states and led to improvement in select disease control measures and substantial health care cost savings."
   }
  ],
  "startups": [
   {
    "name": "AiCure",
    "url": "https://aicure.com",
    "founders": "n/a",
    "investment": "Acquired by Vive VC (date n/a)",
    "summary": "Uses AI computer vision on a patient's smartphone to visually confirm dose ingestion, with predictive analytics to flag adherence risk, mainly in clinical trials. The company reports 1.5M+ doses captured."
   },
   {
    "name": "Medisafe",
    "url": "https://www.medisafe.com",
    "founders": "Rotem Shor",
    "investment": "n/a (backers incl. Sanofi Ventures, Pitango, Octopus Ventures, Qualcomm Ventures)",
    "summary": "Medication management and engagement platform whose 'JITI Predictive Brain' delivers just-in-time personalized interventions to keep patients on therapy. It is used by pharma brands across cardiovascular, GLP-1, oncology and other areas."
   },
   {
    "name": "Arine",
    "url": "https://www.arine.io",
    "founders": "Yoona Kim, Penjit Moorhead",
    "investment": "$40M ($11M Series A 2021, $29M Series B 2022)",
    "summary": "Medication-intelligence AI platform for health plans that analyzes claims and clinical data to find high-risk patients with medication problems, including non-adherence, and drives pharmacist-led interventions."
   },
   {
    "name": "Scene Health (formerly emocha)",
    "url": "https://www.scene.health",
    "founders": "Sebastian Seiguer, Morad Elmi",
    "investment": "n/a (backers incl. ABS Capital, Kapor, Healthworx, PTX Capital)",
    "summary": "Video directly observed therapy platform, originally developed at Johns Hopkins, in which patients record themselves taking medication and the platform verifies adherence. It has handled more than 1M video check-ins."
   },
   {
    "name": "Wellth",
    "url": "https://www.wellthapp.com",
    "founders": "Matthew Loper",
    "investment": "n/a (backers incl. Comcast Ventures, SignalFire, AXA Venture Partners, Boehringer Ingelheim)",
    "summary": "Daily member-engagement app for Medicare Advantage, Medicaid and other plans that combines care-plan check-ins with financial rewards to improve medication adherence. It reports a 16% increase in PDC adherence."
   },
   {
    "name": "Lirio",
    "url": "https://www.lirio.com",
    "founders": "n/a",
    "investment": "n/a",
    "summary": "Behavioral-science plus agentic-AI platform whose Precision Nudging personalizes outreach sequences, channels and timing for patients who stall, including on medication adherence."
   },
   {
    "name": "Infinitus Systems",
    "url": "https://www.infinitus.ai",
    "founders": "Ankit Jain, Shyam Rajagopalan",
    "investment": "n/a (backers incl. a16z, Kleiner Perkins, GV, Coatue; valued at $600M+)",
    "summary": "Agentic AI voice platform for pharma, payers and providers that automates patient-support communications from first contact through long-term adherence, aiming to speed time to therapy."
   },
   {
    "name": "Intuition Robotics (ElliQ)",
    "url": "https://elliq.com",
    "founders": "Dor Skuler",
    "investment": "n/a",
    "summary": "ElliQ is a proactive AI companion for older adults that gives medication reminders, tracks health and pain, and shares AI insights with caregivers."
   },
   {
    "name": "Hero Health",
    "url": "https://herohealth.com",
    "founders": "Kal Vepuri",
    "investment": "n/a",
    "summary": "Subscription smart pill dispenser and app that sorts and dispenses doses, sends reminders, logs adherence and alerts caregivers; it relies on connected-device data rather than advertised AI."
   },
   {
    "name": "Adherium",
    "url": "https://www.adherium.com",
    "founders": "n/a",
    "investment": "Public (ASX: ADR)",
    "summary": "Hailie Smartinhaler sensors and cloud data platform track inhaler use for asthma and COPD, enabling remote adherence monitoring; it has integrated with the CareCentra AI platform."
   }
  ]
 },
 {
  "id": "resource-allocation",
  "label": "Resource allocation",
  "quad": "horizon",
  "x": 16,
  "y": 17,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (\"bed management\"[ti] OR staffing[ti] OR \"resource allocation\"[ti] OR \"patient flow\"[ti] OR \"operating room\"[ti] OR \"hospital capacity\"[ti] OR \"bed occupancy\"[ti] OR \"capacity\"[ti] OR \"nurse scheduling\"[ti]) AND (hospital*[tiab] OR \"emergency department\"[tiab] OR ICU[tiab])",
  "papers": [
   {
    "pmid": "40054053",
    "title": "What affects operating room turnover time? A systematic review and mapping of the evidence.",
    "authors": "MacMillan L, Madura GM, Elliot M et al.",
    "journal": "Surgery",
    "year": "2025",
    "doi": "10.1016/j.surg.2025.109263",
    "abstract": "BACKGROUND: The operating room environment is a complex system associated with high operating costs and requires careful management to optimize patient outcomes and productivity. One of the most studied metrics of operating room efficiency is turnover time. This study systematically reviews mutable factors associated with improvements in operating room turnover time. METHODS: In accordance with the 2020 Preferred Reporting Items for Systematic Reviews and Meta-Analyses guidelines, we identified observational and interventional approaches analyzing an association between a mutable factor and operating room turnover time (defined as the time between closure and next incision on the subsequent patient). We defined mutable factors as any generalizable element of the operating room environment amenable to change with intervention. Each study was categorized by the type of mutable factor and specific phase of turnover time affected. RESULTS: Of 1,507 studies identified, 551 underwent abstract review with 105 meeting eligibility for this systematic review. There were 136 unique analyses of a relationship between a mutable factor and operating room turnover time. The mutable factors analyzed in these studies varied widely, including changes in anesthetic approach, communication/goal setting, allied health staff, artificial intelligence/information technology, operating room management, setup standardization, prearrival optimization, and operating room type. The analyzed literature showed the potential for mutable factors in each of these domains to improve operating room efficiency by reducing turnover time. CONCLUSION: Operating room efficiency is critical to the financial health and success of a hospital. This review organizes a large body of information relating to turnover time with an approach that can guide scientists and leaders interested in operating room efficiency. The most impactful areas discovered were related to parallel processing, team dynamics, and a \"focused factory\" approach."
   },
   {
    "pmid": "40117042",
    "title": "Innovative Technologies for Smarter and Efficient Operating Room Scheduling.",
    "authors": "Bellini V, Domenichetti T, Bignami EG",
    "journal": "J Med Syst",
    "year": "2025",
    "doi": "10.1007/s10916-025-02168-1",
    "abstract": "An optimized scheduling system for surgical procedures is considered fundamental for maximizing hospital resource utilization and improving patient outcomes. The integration of Artificial Intelligence (AI) tools and New Technologies is paramount in this project to enable personalized patient care and optimize perioperative clinical pathways. We read with interest the manuscript by Parks et al., which developed a predictive model of surgical case durations. The model appears to adopt a pragmatic approach by analyzing tangible variables and undergoing validation across various types of surgical procedures, which suggests potential avenues for enhancing efficiency and sustainability in healthcare practices. However, we have some observations, particularly regarding the feasibility and practical implementation of the proposed model. A key limitation of the model is the precise definition of surgical duration, which requires further specification. To effectively translate the model into a practical scheduling approach, it is essential to consider total Operating Room (OR) occupancy time as a critical determinant of surgical planning and resource allocation. This includes not only the actual procedural time but also preoperative preparation, anesthesia induction and recovery, cleaning, and material restocking, all of which significantly impact overall scheduling efficiency. Another critical aspect concerns the quality and reliability of the input data, which is fundamental for ensuring the accuracy and effectiveness of the model. Furthermore, the adoption of new technologies should be regarded not merely as an innovation but as a means to develop high-performance, efficient tools that enhance current clinical practice. In this context, machine learning models should not only serve as analytical instruments but also as actionable tools, enabling the transition from predictive insights to strategic planning and optimized scheduling, ultimately improving decision-making and resource allocation. While making accurate predictions is a good starting point, maintaining an active AI model requires investment in resources, such as an increase in the number of surgical cases compared to the current organizational system. It may be beneficial to consider the creation of a multidisciplinary group that could promote the integration of AI with other emerging technologies."
   },
   {
    "pmid": "40868638",
    "title": "Artificial Intelligence Anxiety and Patient Safety Attitudes Among Operating Room Professionals: A Descriptive Cross-Sectional Study.",
    "authors": "Ongun P, Sahin Koze B, Altinbas Y",
    "journal": "Healthcare (Basel)",
    "year": "2025",
    "doi": "10.3390/healthcare13162021",
    "abstract": "BACKGROUND/OBJECTIVES: The adoption of artificial intelligence (AI) in healthcare, particularly in high-stakes environments such as operating rooms (ORs), is expanding rapidly. While AI has the potential to enhance patient safety and clinical efficiency, it may also trigger anxiety among healthcare professionals due to uncertainties around job displacement, ethical concerns, and system reliability. This study aimed to examine the relationship between AI-related anxiety and patient safety attitudes among OR professionals. METHODS: A descriptive, cross-sectional research design was employed. The sample included 155 OR professionals from a university and a city hospital in Turkey. Data were collected using a demographic questionnaire, the Artificial Intelligence Anxiety Scale (AIAS), and the Safety Attitudes Questionnaire-Operating Room version (SAQ-OR). Statistical analyses included t-tests, ANOVA, Pearson correlation, and multiple regression. RESULTS: The mean AIAS score was 3.25 ± 0.8, and the mean SAQ score was 43.2 ± 10.5. Higher AI anxiety was reported by males and those with postgraduate education. Participants who believed AI could improve patient safety scored significantly higher on AIAS subscales related to learning, job change, and AI configuration. No significant correlation was found between AI anxiety and safety attitudes (r = -0.064, p > 0.05). CONCLUSIONS: Although no direct association was found between AI anxiety and patient safety attitudes, belief in AI's potential was linked to greater openness to change. These findings suggest a need for targeted training and policy support to promote safe and confident AI adoption in surgical practice."
   },
   {
    "pmid": "42284167",
    "title": "Artificial Intelligence in Demand and Capacity Modelling of Healthcare Systems.",
    "authors": "Ribeiro C, Fan Y, Mullins C et al.",
    "journal": "IEEE J Biomed Health Inform",
    "year": "2026",
    "doi": "10.1109/JBHI.2026.3703213",
    "abstract": "The increasing complexity of healthcare systems management requires the development of advanced methodologies to support efficient resource allocation, service delivery, and strategic planning. Artificial intelligence has emerged as an important tool in this domain, offering capabilities to model demand, predict capacity requirements, and inform operational decisions through data-driven insights. This article provides a comprehensive scoping review of AI-based approaches for demand and capacity modelling in healthcare systems. Specifically, it examines AI methods applied to key demand prediction tasks, including outpatient activity, emergency department attendances, hospital admissions and readmissions, and length of stay, as well as capacity planning for beds, workforce, equipment, and other critical resources. The review reports trends in AI models design, learning paradigms, performance reporting, and data usage, and highlights the relationship between demand modelling and downstream capacity predictions. In addition, the paper analyses data infrastructure requirements, commonly used datasets, and the growing role of explainable AI in supporting transparency and trust. Despite recent advances in the field, the integration of AI into healthcare systems faces significant challenges, including concerns related to privacy, ethics, data quality, interpretability, bias, scalability, policy variation, and data interoperability. Addressing these challenges is essential to develop sustainable, fair and resilient healthcare systems. Our review highlights the current state and gaps in the literature, and proposes future directions for advancing the use of AI in healthcare management systems are reviewed."
   },
   {
    "pmid": "40407390",
    "title": "Electronic Health (eHealth) and Artificial Intelligence-based Tools to Optimize In-hospital Patient Flow: A Scoping Review.",
    "authors": "Thomas ACR, Giroux EE, Soril LJJ et al.",
    "journal": "J Patient Saf",
    "year": "2025",
    "doi": "10.1097/PTS.0000000000001355",
    "abstract": "OBJECTIVES: Congested hospitals are increasingly common. Electronic health (eHealth) and artificial intelligence (AI)-based tools may improve in-hospital patient flow, however their implementation into practice varies. This study aims to identify and synthesize evidence on implementing eHealth and AI-based tools to manage in-hospital patient flow. METHODS: Structured language and keywords related to patient flow and eHealth or AI-based tools were searched in five databases. Studies were eligible if they reported barriers or facilitators (determinants) to implementing eHealth and/or AI-based tools, and/or key metrics for patient flow. Study characteristics, tool characteristics, study population, setting, and outcome measures were abstracted. Information related to determinants of implementation were categorized using the Theoretical Domains Framework and interventions were mapped to the Expert Recommendations for Implementing Change Taxonomy. RESULTS: Twenty-five studies were included; 40% were quasiexperimental studies and most (n=19) were conducted in the United States. Four categories of tools were identified with imbedding eHealth or AI-based tools into an existing electronic medical or health record being the most common. Barriers to tool implementation were commonly linked to the environmental context and resources (n=5), while facilitators were linked to social influence (n=4). CONCLUSIONS: This scoping review classified the reported barriers and facilitators to implementing eHealth and AI-based tools to improve in-hospital patient flow. Future research on in-hospital patient flow should adopt the identified measures when reporting tool effectiveness. To improve implementation efforts, more consistent reporting of determinants of tool implementation is needed."
   }
  ],
  "startups": [
   {
    "name": "Qventus",
    "url": "https://www.qventus.com",
    "founders": "Mudit Garg, Ian Christopher",
    "investment": "$105M led by KKR (2025); $100M (2022)",
    "summary": "AI platform that automates inpatient capacity management and patient flow, and grows surgical volume through OR scheduling optimization."
   },
   {
    "name": "LeanTaaS",
    "url": "https://leantaas.com",
    "founders": "Mohan Giridharadas",
    "investment": "$250M+ raised (Insight, Goldman Sachs); Bain Capital majority growth investment",
    "summary": "iQueue predictive analytics software optimizes OR block utilization, infusion-chair scheduling and inpatient bed and staffing capacity. It acquired Hospital IQ in 2023."
   },
   {
    "name": "Apella",
    "url": "https://apella.io",
    "founders": "David Schummers, Jordan Tuttle, Cameron Marlow",
    "investment": "$101M total (Series B led by HighlandX)",
    "summary": "Ambient-AI operating-room platform that uses in-room cameras and ML to track surgical events in real time, forecast case durations, cut turnover times and fill unused OR time."
   },
   {
    "name": "Opmed.ai",
    "url": "https://www.opmed.ai",
    "founders": "Mor Brokman Meltzer, Avi Paz, Baruch Barzel",
    "investment": "$45M total ($30M Series B led by Viola Growth, Dec 2026)",
    "summary": "Agentic AI platform that forecasts demand and case durations, then allocates and adjusts ORs, staff and equipment in response to delays, cancellations and staffing gaps."
   },
   {
    "name": "TeleTracking",
    "url": "https://www.teletracking.com",
    "founders": "n/a",
    "investment": "Privately held (founded 1991)",
    "summary": "Long-standing capacity-management leader whose Operations IQ platform combines real-time EHR, bed, staffing and location data with predictive insights (Decision IQ) to manage patient flow and bed capacity."
   },
   {
    "name": "Leap Rail",
    "url": "https://www.leaprail.com",
    "founders": "Shayan Zadeh",
    "investment": "n/a",
    "summary": "AI-driven perioperative platform for surgical scheduling, block-utilization optimization, real-time OR analytics and predictive insights."
   },
   {
    "name": "Artisight",
    "url": "https://artisight.com",
    "founders": "Andrew Gostine, Garrett Larance, Tim Koby",
    "investment": "$42M Series B led by NVIDIA (2024)",
    "summary": "Smart-hospital platform using computer vision, sensors and AI for virtual nursing and OR operations, including surgical case-length prediction and on-time starts."
   },
   {
    "name": "ShiftMed",
    "url": "https://www.shiftmed.com",
    "founders": "Todd Walrath",
    "investment": "n/a",
    "summary": "AI-powered healthcare workforce platform that fills open shifts by drawing on internal staff and float pools first, rebalances schedules in real time and forecasts staffing demand (1.2M+ shifts per year)."
   },
   {
    "name": "PerfectServe (Lightning Bolt)",
    "url": "https://www.perfectserve.com",
    "founders": "n/a",
    "investment": "n/a (Lightning Bolt now part of PerfectServe)",
    "summary": "Lightning Bolt physician and clinician scheduling uses AI-enabled combinatorial optimization to build schedules that balance availability, skills and preferences."
   },
   {
    "name": "Kontakt.io",
    "url": "https://kontakt.io",
    "founders": "n/a",
    "investment": "n/a",
    "summary": "Combines RTLS, EHR data and predictive/agentic AI (e.g. a Patient Flow Agent) to anticipate demand, unlock inpatient bed capacity and cut length of stay and ED boarding."
   }
  ]
 },
 {
  "id": "drug-discovery",
  "label": "AI-driven biomarker and drug discovery",
  "quad": "care",
  "x": 63,
  "y": 90,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (\"drug discovery\"[ti] OR \"biomarker discovery\"[ti] OR \"drug design\"[ti])",
  "papers": [
   {
    "pmid": "40547666",
    "title": "AI-Driven Drug Discovery: A Comprehensive Review.",
    "authors": "Ferreira FJN, Carneiro AS",
    "journal": "ACS Omega",
    "year": "2025",
    "doi": "10.1021/acsomega.5c00549",
    "abstract": "Artificial intelligence (AI) and machine learning (ML) offer transformative potential to address the persistent challenges of traditional drug discovery, characterized by high costs, lengthy timelines, and low success rates. This comprehensive review critically analyzes recent advancements (2019-2024) in AI/ML methodologies across the entire drug discovery pipeline, from target identification to clinical development. We examine diverse AI techniques, including deep learning, graph neural networks, and transformers, focusing on their application in key areas such as target identification, lead discovery, hit optimization, and preclinical safety assessment. Our in-depth comparative analysis highlights the advantages, limitations, and practical challenges associated with different AI approaches, emphasizing critical factors for successful implementation such as data quality, model validation, and ethical considerations. The review synthesizes current applications, identifies persistent gapsparticularly in data accessibility, interpretability, and clinical translationand proposes future directions to unlock the full potential of AI in creating safer, more effective, and accessible medicines. By emphasizing transparent methodologies, robust validation, and ethical frameworks, this review aims to guide the responsible and impactful integration of AI into pharmaceutical research and development."
   },
   {
    "pmid": "40175047",
    "title": "Pharmacophore modeling in drug design.",
    "authors": "Momin Y, Beloshe V",
    "journal": "Adv Pharmacol",
    "year": "2025",
    "doi": "10.1016/bs.apha.2025.01.010",
    "abstract": "A successful and expanded area of computational drug design is pharmacophore modeling. A pharmacophore is a description of the structural features of a compound that are essential to its biological activity. The rational design of new drugs has made extensive use of the pharmacophore concept. By schematically illustrating the essential components of molecular recognition, Pharmacophores can be used to represent and identify molecules in two or three dimensions. Besides target identification, the pharmacophore concept is also helpful for side effects, off-target, and absorption, distribution, and toxicity modeling. Moreover, to enhance virtual screening, pharmacophores, and molecular docking simulations are frequently coupled. A completely new area of drug design has been made possible by the development of machine learning techniques and pharmacophore mapping algorithms, wherein an ineffective molecule with the right modifications may have the potential to function as an inhibitor. This approach has been stimulated by its predictive abilities to assess the possibility that a set of compounds will be active against protein targets of interest. With alignment to the standard pharmacophore model, active compounds of the protein target can be developed. The pharmacophore modeling/screening technique is used to identify possible proteins of interest and seek out/suggest novel therapeutic uses for the drug."
   },
   {
    "pmid": "40423592",
    "title": "Computer-Aided Drug Discovery for Undruggable Targets.",
    "authors": "Sun Q, Wang H, Xie J et al.",
    "journal": "Chem Rev",
    "year": "2025",
    "doi": "10.1021/acs.chemrev.4c00969",
    "abstract": "Undruggable targets are those of therapeutical significance but challenging for conventional drug design approaches. Such targets often exhibit unique features, including highly dynamic structures, a lack of well-defined ligand-binding pockets, the presence of highly conserved active sites, and functional modulation by protein-protein interactions. Recent advances in computational simulations and artificial intelligence have revolutionized the drug design landscape, giving rise to innovative strategies for overcoming these obstacles. In this review, we highlight the latest progress in computational approaches for drug design against undruggable targets, present several successful case studies, and discuss remaining challenges and future directions. Special emphasis is placed on four primary target categories: intrinsically disordered proteins, protein allosteric regulation, protein-protein interactions, and protein degradation, along with discussion of emerging target types. We also examine how AI-driven methodologies have transformed the field, from applications in protein-ligand complex structure prediction and virtual screening to de novo ligand generation for undruggable targets. Integration of computational methods with experimental techniques is expected to bring further breakthroughs to overcome the hurdles of undruggable targets. As the field continues to evolve, these advancements hold great promise to expand the druggable space, offering new therapeutic opportunities for previously untreatable diseases."
   },
   {
    "pmid": "41491099",
    "title": "AI-enabled virtual spatial proteomics from histopathology for interpretable biomarker discovery in lung cancer.",
    "authors": "Li Z, Li Y, Xiang J et al.",
    "journal": "Nat Med",
    "year": "2026",
    "doi": "10.1038/s41591-025-04060-4",
    "abstract": "Spatial proteomics enables high-resolution mapping of protein expression and can transform our understanding of biology and disease. However, major challenges remain for clinical translation, including cost, complexity and scalability. Here we present H&E to protein expression (HEX), an AI model designed to computationally generate spatial proteomics profiles from standard histopathology slides. Trained and validated on 819,000 histopathology image tiles with matched protein expression from 382 tumor samples, HEX accurately predicts the expression of 40 biomarkers encompassing immune, structural and functional programs. HEX demonstrates substantial performance gains over alternative methods for protein expression prediction from H&E images. We develop a multimodal data integration approach that combines the original H&E image and AI-derived virtual spatial proteomics to enhance outcome prediction. Applied to six independent non-small-cell lung cancer cohorts totaling 2,298 patients, HEX-enabled multimodal integration improved prognostic accuracy by 22% and immunotherapy response prediction by 24-39% compared with conventional clinicopathological and molecular biomarkers. Biological interpretation revealed spatially organized tumor-immune niches predictive of therapeutic response, including the co-localization of T helper cells and cytotoxic T cells in responders, and immunosuppressive tumor-associated macrophage and neutrophil aggregates in non-responders. HEX provides a low-cost and scalable approach to study spatial biology and enables the discovery and clinical translation of interpretable biomarkers for precision medicine."
   },
   {
    "pmid": "40959983",
    "title": "Graph Neural Networks in Modern AI-Aided Drug Discovery.",
    "authors": "Zhang O, Lin H, Zhang X et al.",
    "journal": "Chem Rev",
    "year": "2025",
    "doi": "10.1021/acs.chemrev.5c00461",
    "abstract": "Graph neural networks (GNNs), as topology/structure-aware models within deep learning, have emerged as powerful tools for AI-aided drug discovery (AIDD). By directly operating on molecular graphs, GNNs offer an intuitive and expressive framework for learning the complex topological and geometric features of drug-like molecules, cementing their role in modern molecular modeling. This review provides a comprehensive overview of the methodological foundations and representative applications of GNNs in drug discovery, spanning tasks such as molecular property prediction, virtual screening, molecular generation, biomedical knowledge graph construction, and synthesis planning. Particular attention is given to recent methodological advances, including geometric GNNs, interpretable models, uncertainty quantification, scalable graph architectures, and graph generative frameworks. We also discuss how these models integrate with modern deep learning approaches, such as self-supervised learning, multitask learning, meta-learning and pretraining. Throughout this review, we highlight the practical challenges and methodological bottlenecks encountered when applying GNNs to real-world drug discovery pipelines, and conclude with a discussion on future directions."
   }
  ],
  "startups": [
   {
    "name": "Recursion",
    "url": "https://www.recursion.com",
    "founders": "Chris Gibson",
    "investment": "Public (NASDAQ: RXRX, IPO 2021)",
    "summary": "AI-enabled drug discovery platform based in Salt Lake City, with a wholly owned pipeline in oncology and rare disease plus pharma partnerships."
   },
   {
    "name": "Insilico Medicine",
    "url": "https://insilico.com",
    "founders": "Alex Zhavoronkov",
    "investment": "Public (HKEX: 3696, IPO late 2025, ~$293M raised)",
    "summary": "Uses generative AI and deep learning (Pharma.AI) for target discovery and molecule design; its AI-discovered drug rentosertib has advanced to late-stage trials, and it signed a $2.75B AI discovery deal with Eli Lilly in 2026."
   },
   {
    "name": "Isomorphic Labs",
    "url": "https://www.isomorphiclabs.com",
    "founders": "Demis Hassabis",
    "investment": "$7.7B external funding: $600M (2025), $2.1B (May 2026), $5B Series C (Nov 2026)",
    "summary": "Alphabet-owned Google DeepMind spin-off building on AlphaFold to design drugs with its own AI models (IsoDDE drug design engine)."
   },
   {
    "name": "Xaira Therapeutics",
    "url": "https://xaira.com",
    "founders": "Marc Tessier-Lavigne, David Baker",
    "investment": "$1B launch capital (2024)",
    "summary": "AI-first drug discovery and development company whose platform covers target finding (X-Cell), molecule design (X-Design), patient selection (X-Patient) and lab robotics."
   },
   {
    "name": "Owkin",
    "url": "https://www.owkin.com",
    "founders": "Thomas Clozel, Gilles Wainrib",
    "investment": "$308M+ total; unicorn after $180M Sanofi investment (2021)",
    "summary": "Trains agentic and federated-learning AI on multimodal hospital patient data to find biomarkers and therapeutic targets, predict treatment response and build AI diagnostics."
   },
   {
    "name": "insitro",
    "url": "https://www.insitro.com",
    "founders": "Daphne Koller",
    "investment": "$400M Series C (Mar 2021, led by CPP Investments)",
    "summary": "Machine-learning drug discovery that builds multimodal cellular and clinical datasets to find causal targets and patient-relevant biomarkers, partnered with Bristol Myers Squibb and AstraZeneca."
   },
   {
    "name": "Generate:Biomedicines",
    "url": "https://generatebiomedicines.com",
    "founders": "Gevorg Grigoryan (co-founded with Flagship Pioneering)",
    "investment": "Public (NASDAQ: GENB, IPO 2026, ~$400M raised)",
    "summary": "Generative-biology company that designs protein therapeutics with machine learning; its antibody GB-0895 is in Phase 3."
   },
   {
    "name": "Iambic Therapeutics",
    "url": "https://www.iambic.ai",
    "founders": "Tom Miller, Fred Manby",
    "investment": "Public (NASDAQ: IAM, IPO Oct 2026, ~$150M raised)",
    "summary": "AI drug discovery (NeuralPLexer, Enchant models) coupled to a high-throughput lab; lead oncology asset IAM1363 (HER2) is in Phase 1/2."
   },
   {
    "name": "Chai Discovery",
    "url": "https://www.chaidiscovery.com",
    "founders": "Josh Meier, Jack Dent, Matthew McPartlon, Jacques Boitreaud",
    "investment": "~$630M total: $400M Series C (Jul 2026, $3.8B valuation); $130M Series B (Dec 2025)",
    "summary": "OpenAI-backed lab building frontier models (Chai-1, Chai-2) that predict and design molecular interactions, notably antibodies; partners include Eli Lilly, Pfizer and Novartis."
   },
   {
    "name": "Formation Bio",
    "url": "https://www.formation.bio",
    "founders": "Ben Liu, Linhao Zhang",
    "investment": "~$615M raised (per Forbes, Apr 2026); $600M drug development fund (Oct 2026)",
    "summary": "AI-native pharma company that in-licenses clinical-stage drugs and uses its AI platform to run development faster and more cheaply."
   }
  ]
 },
 {
  "id": "clinical-documentation",
  "label": "AI-powered clinical documentation",
  "quad": "care",
  "x": 91,
  "y": 92,
  "query": "(\"ambient\"[ti] OR \"scribe*\"[ti] OR \"clinical documentation\"[ti]) AND (\"artificial intelligence\"[tiab] OR AI[tiab] OR \"large language model*\"[tiab])",
  "papers": [
   {
    "pmid": "39657021",
    "title": "Ambient artificial intelligence scribes: physician burnout and perspectives on usability and documentation burden.",
    "authors": "Shah SJ, Devon-Sand A, Ma SP et al.",
    "journal": "J Am Med Inform Assoc",
    "year": "2025",
    "doi": "10.1093/jamia/ocae295",
    "abstract": "OBJECTIVE: This study evaluates the pilot implementation of ambient AI scribe technology to assess physician perspectives on usability and the impact on physician burden and burnout. MATERIALS AND METHODS: This prospective quality improvement study was conducted at Stanford Health Care with 48 physicians over a 3-month period. Outcome measures included burden, burnout, usability, and perceived time savings. RESULTS: Paired survey analysis (n = 38) revealed large statistically significant reductions in task load (-24.42, p <.001) and burnout (-1.94, p <.001), and moderate statistically significant improvements in usability scores (+10.9, p <.001). Post-survey responses (n = 46) indicated favorable utility with improved perceptions of efficiency, documentation quality, and ease of use. DISCUSSION: In one of the first pilot implementations of ambient AI scribe technology, improvements in physician task load, burnout, and usability were demonstrated. CONCLUSION: Ambient AI scribes like DAX Copilot may enhance clinical workflows. Further research is needed to optimize widespread implementation and evaluate long-term impacts."
   },
   {
    "pmid": "41497288",
    "title": "Ambient AI Scribes in Clinical Practice: A Randomized Trial.",
    "authors": "Lukac PJ, Turner W, Vangala S et al.",
    "journal": "NEJM AI",
    "year": "2025",
    "doi": "10.1056/aioa2501000",
    "abstract": "BACKGROUND: Ambient artificial intelligence (AI) scribes record patient encounters and rapidly generate visit notes, representing a promising solution to documentation burden and physician burnout. However, the scribes' impacts have not been examined in randomized clinical trials. METHODS: In this parallel three-group pragmatic randomized clinical trial, 238 outpatient physicians, representing 14 specialties, were assigned 1:1:1 via covariate-constrained randomization (balancing on time-in-note, baseline burnout score, and clinic days per week) to either one of two AI scribe applications - Microsoft Dragon Ambient eXperience (DAX) Copilot or Nabla - or a usual-care control group from November 4, 2024, to January 3, 2025. The primary outcome was the change from baseline log writing time-in-note. Secondary end points measured by surveys included the Mini-Z 2.0, a four-item physician task load (PTL), and Professional Fulfillment Index - Work Exhaustion (PFI-WE) scores to evaluate aspects of burnout; work environment; stress; and targeted questions addressing safety, accuracy, and usability. RESULTS: DAX was used in 33.5% of 24,696 visits; Nabla was used in 29.5% of 23,653 visits. Nabla users experienced a 9.5% (95% confidence interval [CI], -17.2% to -1.8%; P=0.02) decrease in time-in-note versus the control group, whereas DAX users exhibited no significant change versus the control group (-1.7%; 95% CI, -9.4% to +5.9%; P=0.66). Increases in total Mini-Z (scale 10-50; DAX 2.83 [95% CI, +1.28 to +4.37]; Nabla +2.69 [95% CI, +1.14 to +4.23]) and reductions in PTL (scale 0-400; DAX -39.9 [95% CI, -71.9 to -7.9]; Nabla -31.7 [95% CI, -63.8 to +0.4]), and PFI-WE (scale 0-4; DAX 0.32 [95% CI,-0.55 to -0.08]; Nabla -0.23 [95% CI, -0.46 to +0.01]) scores suggest improvement for users of either scribe versus the control. One grade 1 (mild) adverse event was reported, while clinically significant inaccuracies were noted \"occasionally\" on five-point Likert questions (DAX 2.7 [95% CI, 2.4 to 3.0]; Nabla 2.8 [95% CI, 2.6 to 3.0]). CONCLUSIONS: Nabla reduced time-in-note versus the control. Both DAX and Nabla resulted in potential improvements in burnout, task load, and work exhaustion, but these secondary end point findings need confirmation in larger, multicenter trials. Clinicians reported that performance was similar across the two distinct platforms, and occasional inaccuracies observed in either scribe require ongoing vigilance. (Funded by the University of California, Los Angeles, Department of Medicine and others; ClinicalTrials.gov number, NCT06792890.)."
   },
   {
    "pmid": "41037268",
    "title": "Use of Ambient AI Scribes to Reduce Administrative Burden and Professional Burnout.",
    "authors": "Olson KD, Meeker D, Troup M et al.",
    "journal": "JAMA Netw Open",
    "year": "2025",
    "doi": "10.1001/jamanetworkopen.2025.34976",
    "abstract": "IMPORTANCE: While in short supply and high demand, ambulatory care clinicians spend more time on administrative tasks and documentation in the electronic health record than on direct patient care, which has been associated with burnout, intention to leave, and reduced quality of care. OBJECTIVE: To examine whether ambient AI scribes are associated with reducing clinician administrative burden and burnout. DESIGN, SETTING, AND PARTICIPANTS: This quality improvement study used preintervention and 30-day postintervention surveys to evaluate the use of the same ambient AI platform for clinical note documentation among ambulatory care physicians and advanced practice practitioners of 6 academic and community-based health care systems across the US. Clinicians were recruited by the health systems' digital health leaders; participation was voluntary. The study was conducted between February 1 and October 31, 2024. EXPOSURE: Use of an ambient AI scribe for 30 days. MAIN OUTCOMES AND MEASURES: The primary outcome was change in self-reported burnout, estimated using hierarchical logistic regression. Secondary outcomes of burnout evaluated were changes in note-related cognitive task load, focused attention on patients, patient understandability of notes, ability to add patients to the clinic schedule if urgently needed, and time spent documenting after hours. Outcome measures were linearly transformed to 10-point scales to ease interpretation and comparison. Differences between preintervention and postintervention scores were determined using paired t tests. RESULTS: Of the 451 clinicians enrolled, 272 completed the preintervention and postintervention surveys (60.3% completion rate), and 263 with direct patient care in ambulatory clinics (mean [SD] years in practice, 15.1 [9.3]; 141 female [53.6%]) were included in the analysis. The sample included 131 primary care practitioners (49.7%), 232 attending physicians (88.2%), and 168 academic faculty (63.9%). After 30 days with the ambient AI scribe, the proportion of participants experiencing burnout decreased significantly from 51.9% to 38.8% (odds ratio, 0.26; 95% CI, 0.13-0.54). On 10-point scales, the ambient AI scribe was associated with significant improvements in secondary outcomes of burnout (mean [SE] difference, 0.47 [0.12] points), note-related cognitive task load (mean [SE] difference, 2.64 [0.13] points), ability to provide undivided attention (mean [SE] difference, 2.05 [0.18] points), patient understandability of their care plans from reading the notes (mean [SE] difference, -0.44 [0.17] points), ability to add patients to the clinic schedule if urgently needed (mean [SE] difference, 0.51 [0.24] points), and time spent documenting after hours (mean [SE] difference, 0.90 [0.19] hours). CONCLUSIONS AND RELEVANCE: This multicenter quality improvement study found that use of an ambient AI scribe platform was associated with a significant reduction in burnout, cognitive task load, and time spent documenting, as well as the perception that it could improve patient access to care and increase attention on patient concerns in an ambulatory environment. These findings suggest that AI may help reduce administrative burdens for clinicians and allow more time for meaningful work and professional well-being."
   },
   {
    "pmid": "39688515",
    "title": "Ambient artificial intelligence scribes: utilization and impact on documentation time.",
    "authors": "Ma SP, Liang AS, Shah SJ et al.",
    "journal": "J Am Med Inform Assoc",
    "year": "2025",
    "doi": "10.1093/jamia/ocae304",
    "abstract": "OBJECTIVES: To quantify utilization and impact on documentation time of a large language model-powered ambient artificial intelligence (AI) scribe. MATERIALS AND METHODS: This prospective quality improvement study was conducted at a large academic medical center with 45 physicians from 8 ambulatory disciplines over 3 months. Utilization and documentation times were derived from electronic health record (EHR) use measures. RESULTS: The ambient AI scribe was utilized in 9629 of 17 428 encounters (55.25%) with significant interuser heterogeneity. Compared to baseline, median time per note reduced significantly by 0.57 minutes. Median daily documentation, afterhours, and total EHR time also decreased significantly by 6.89, 5.17, and 19.95 minutes/day, respectively. DISCUSSION: An early pilot of an ambient AI scribe demonstrated robust utilization and reduced time spent on documentation and in the EHR. There was notable individual-level heterogeneity. CONCLUSION: Large language model-powered ambient AI scribes may reduce documentation burden. Further studies are needed to identify which users benefit most from current technology and how future iterations can support a broader audience."
   },
   {
    "pmid": "40565474",
    "title": "The Impact of AI Scribes on Streamlining Clinical Documentation: A Systematic Review.",
    "authors": "Sasseville M, Yousefi F, Ouellet S et al.",
    "journal": "Healthcare (Basel)",
    "year": "2025",
    "doi": "10.3390/healthcare13121447",
    "abstract": "Background: Burnout among clinicians, including physicians, is a growing concern in healthcare. An overwhelming burden of clinical documentation is a significant contributor. While medical scribes have been employed to mitigate this burden, they have limitations such as cost, training needs, and high turnover rates. Artificial intelligence (AI) scribe systems can transcribe, summarize, and even interpret clinical conversations, offering a potential solution for improving clinician well-being. We aimed to evaluate the effectiveness of AI scribes in streamlining clinical documentation, with a focus on clinician experience, healthcare system efficiency, and patient engagement. Methods: We conducted a systematic review following Cochrane methods and PRISMA guidelines. Two reviewers conducted the selection process independently. Eligible intervention studies included quantitative and mixed-methods studies evaluating AI scribe systems. We summarized the data narratively. Results: Eight studies were included. AI scribes demonstrated positive effects on healthcare provider engagement, with users reporting increased involvement in their workflows. The documentation burden showed signs of improvement, as AI scribes helped alleviate the workload for some participants. Many clinicians have found AI systems to be user-friendly and intuitive, although some have expressed concerns about scribe training and documentation quality. A limited impact on reducing burnout was found, although documentation time improved in some studies. Conclusions: Most of the studies reported in this review involved small sample sizes and specific healthcare settings, limiting the generalizability of the findings to other contexts. Accuracy and consistency can vary significantly depending on the specific technology, model training data, and implementation approach. AI scribes show promise in improving documentation efficiency and clinician workflow, although the evidence remains limited and heterogeneous. Broader and real-world evaluations are needed to confirm their effectiveness and inform responsible implementations."
   }
  ],
  "startups": [
   {
    "name": "Abridge",
    "url": "https://www.abridge.com",
    "founders": "Shiv Rao",
    "investment": "$300M Series E (Jun 2025, $5.3B valuation); $250M Series D (Feb 2025)",
    "summary": "Ambient AI scribe for health systems that turns patient-clinician conversations into structured clinical notes inside the EHR."
   },
   {
    "name": "Microsoft Dragon Copilot (Nuance)",
    "url": "https://www.microsoft.com/en-us/health-solutions/clinical-workflow/dragon-copilot",
    "founders": "n/a",
    "investment": "Nuance acquired by Microsoft (~$19.7B, closed 2022)",
    "summary": "Incumbent leader: AI clinical assistant that captures multi-party, multilingual visit conversations and drafts specialty-specific notes and orders for clinicians to edit."
   },
   {
    "name": "Ambience Healthcare",
    "url": "https://www.ambiencehealthcare.com",
    "founders": "Mike Ng, Nikhil Buduma",
    "investment": "$313M+ disclosed: $243M Series C (Jul 2025, co-led by Oak HC/FT and a16z); $70M (Feb 2024, led by OpenAI and Kleiner Perkins)",
    "summary": "Ambient AI platform for ambulatory, inpatient and ED care that writes notes and orders as care happens and assigns ICD-10/HCC/E&M codes at the point of care."
   },
   {
    "name": "Suki",
    "url": "https://www.suki.ai",
    "founders": "Punit Soni",
    "investment": "$90M Series E (Oct 2026); $20M (2018)",
    "summary": "Ambient clinical AI assistant that generates notes, patient instructions and orders, integrated with Epic, Oracle Health, athenahealth and MEDITECH."
   },
   {
    "name": "Nabla",
    "url": "https://www.nabla.com",
    "founders": "Alexandre LeBrun, Delphine Groll, Martin Raison",
    "investment": "~$120M total (incl. $70M Series C led by HV Capital, Jun 2025)",
    "summary": "Ambient documentation, dictation and coding assistant for health systems, used by 85,000+ clinicians across 130+ organizations."
   },
   {
    "name": "Heidi Health",
    "url": "https://www.heidihealth.com",
    "founders": "Tom Kelly, Waleed Mussa",
    "investment": "$96.6M total (incl. $65M Series B led by Point72, Oct 2025)",
    "summary": "Australian AI scribe that drafts notes, letters and documents from consultations; used weekly by about 2 million clinicians in 116 countries."
   },
   {
    "name": "Freed",
    "url": "https://www.getfreed.ai",
    "founders": "Erez Druk, Andrey Bannikov",
    "investment": "~$34M total (incl. $30M Series A led by Sequoia, Mar 2025)",
    "summary": "AI medical scribe for independent clinicians and clinics that turns visit conversations into EHR-synced notes, with coding suggestions; 26,000+ clinicians."
   },
   {
    "name": "DeepScribe",
    "url": "https://www.deepscribe.ai",
    "founders": "Akilesh Bapu, Matthew Ko, Kairui Zeng",
    "investment": "$30M Series A (Jan 2022, led by Index Ventures) after $5.2M seed",
    "summary": "Ambient AI scribe that captures patient-clinician conversations and produces specialty-specific clinical notes inside the EHR."
   },
   {
    "name": "Tandem Health",
    "url": "https://tandemhealth.ai",
    "founders": "Lukas Saari, Oscar Boldt-Christmas, Oliver Åstrand",
    "investment": "~$160M total (incl. $100M led by EQT-managed Scaleup Europe Fund, Sep 2026; $50M, Jun 2025)",
    "summary": "Stockholm-based ambient AI medical scribe and clinical assistant used across Europe, including NHS rollout via Accurx."
   },
   {
    "name": "Augmedix",
    "url": "https://www.augmedix.com",
    "founders": "Ian Shakil",
    "investment": "Acquired by Commure (Oct 2024, $2.35/share cash)",
    "summary": "Pioneer of remote and ambient medical documentation; its technology now underpins Commure Ambient AI scribing."
   }
  ]
 },
 {
  "id": "robotic-surgery",
  "label": "AI-assisted robotic surgery",
  "quad": "care",
  "x": 70,
  "y": 80,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (robotic[ti] OR robot*[ti] OR \"autonomous surg*\"[ti]) AND surg*[ti]",
  "papers": [
   {
    "pmid": "40540146",
    "title": "The rise of robotics and AI-assisted surgery in modern healthcare.",
    "authors": "Wah JNK",
    "journal": "J Robot Surg",
    "year": "2025",
    "doi": "10.1007/s11701-025-02485-0",
    "abstract": "The integration of robotics and artificial intelligence (AI) in surgery represents a transformative advancement in modern healthcare, promising enhanced precision, efficiency, and patient outcomes. Recent studies indicate a rapid adoption of AI-assisted robotic surgery across various surgical specialties, driven by improvements in accuracy and reduced complication rates. The research synthesizes findings from 25 recent peer-reviewed studies (2024-2025) on AI-driven robotic surgery. Systematic review and meta-analyses were conducted focusing on clinical efficacy, surgical precision, complication rates, and economic impacts. Quantitative data were extracted from retrospective trials, cohort studies, and systematic reviews to evaluate outcomes compared to manual surgical techniques. AI-assisted robotic surgeries demonstrated a 25% reduction in operative time and a 30% decrease in intraoperative complications compared to manual methods. Surgical precision improved by 40%, reflected in enhanced targeting accuracy during tumor resections and implant placements. Patient recovery times were shortened by an average of 15%, with lower postoperative pain scores. Additionally, studies reported an average 20% increase in surgeon workflow efficiency and a 10% reduction in healthcare costs over the conventional procedures. AI-enhanced robotic surgery significantly improves surgical outcomes through higher precision and efficiency, supporting widespread clinical adoption. Despite upfront costs and ethical concerns, continued innovation and integration promise substantial benefits for patient safety and healthcare resource optimization. Future research should focus on long-term patient outcomes and addressing ethical and training challenges."
   },
   {
    "pmid": "40753448",
    "title": "Artificial intelligence and robotic surgery in clinical medicine: progress, challenges, and future directions.",
    "authors": "Beyaz S, Özgözen AL, Turgut N et al.",
    "journal": "Future Sci OA",
    "year": "2025",
    "doi": "10.1080/20565623.2025.2540742",
    "abstract": "Technological innovations in medicine are increasingly expected to replicate the diagnostic, decision-making, and procedural skills of experienced physicians. This review explores the evolution, current status, and limitations of artificial intelligence (AI) and robotic surgery in clinical practice. Radiology and pathology have led the way in digital transformation, enabling AI applications through standardized datasets and electronic health records. However, limitations such as algorithmic opacity, legal-ethical uncertainties, and fragmented digital infrastructures continue to hinder broader implementation. In robotic surgery, soft tissue procedures have not yet demonstrated significant advantages over conventional laparoscopy in terms of cost or operative efficiency. Orthopedic applications, particularly in arthroplasty, are promising but still lack long-term validation. Importantly, for any technology to create true value in healthcare, its benefits must clearly outweigh its costs. As healthcare systems face mounting pressure from aging populations and rising procedural demand, particularly for cholecystectomy, prostatectomy, and arthroplasty, the development of efficient and scalable technologies becomes inevitable. While neither AI nor robotic surgery has yet fulfilled its transformative promise, historical trends suggest that innovation will persist toward overcoming these barriers. The most successful applications of artificial intelligence (AI) in medicine are found in image processing, with radiology and pathology emerging as the leading specialties in clinical implementation.AI is accelerating digital transformation in healthcare and is expected to reshape decision support systems, particularly through the integration of large language models (LLMs) in the near future.The widespread clinical adoption of AI and robotic systems remains limited; for these technologies to deliver value, their benefits must demonstrably outweigh their financial and operational costs.Robotic surgery has yet to reach optimal standards in terms of operative duration and cost-effectiveness, with its clinical superiority over conventional techniques still under debate.Key barriers to the widespread adoption of robotic surgery include high initial investment costs, expensive disposable instruments, and complex preoperative preparation requirements.The rising and aging global population serves as a major driving force behind the pursuit of cost-effective technological innovations in modern healthcare systems."
   },
   {
    "pmid": "40668896",
    "title": "Surgical embodied intelligence for generalized task autonomy in laparoscopic robot-assisted surgery.",
    "authors": "Long Y, Lin A, Kwok DHC et al.",
    "journal": "Sci Robot",
    "year": "2025",
    "doi": "10.1126/scirobotics.adt3093",
    "abstract": "Surgical robots capable of autonomously performing various tasks could enhance efficiency and augment human productivity in addressing clinical needs. Although current solutions have automated specific actions within defined contexts, they are challenging to generalize across diverse environments in general surgery. Embodied intelligence enables general-purpose robot learning with applications for daily tasks, yet its application in the medical domain remains limited. We introduced an open-source surgical embodied intelligence simulator for an interactive environment to develop reinforcement learning methods for minimally invasive surgical robots. Using such embodied artificial intelligence, this study further addresses surgical task automation, enabling zero-shot transfer of simulation-trained policies to real-world scenarios. The proposed method encompasses visual parsing, a perceptual regressor, policy learning, and a visual servoing controller, forming a paradigm that combines the advantages of data-driven policy and classic controller. The visual parsing uses stereo depth estimation and image segmentation with a visual foundation model to handle complex scenes. Experiments demonstrated autonomy in seven game-based skill training tasks on the da Vinci Research Kit, with a proof-of-concept study on haptic-assisted skill training as a practical application. Moreover, we conducted automation of five surgical assistive tasks with the Sentire surgical system on ex vivo animal tissues with various scenes, object sizes, instrument types, and illuminations. The learned policies were also validated in a live-animal trial for three tasks in dynamic in vivo surgical environments. We hope this open-source infrastructure, coupled with a general-purpose learning paradigm, will inspire and facilitate future research on embodied intelligence toward autonomous surgical robots."
   },
   {
    "pmid": "41217596",
    "title": "Global research trends in robot-assisted spinal surgery: a visualized bibliometric analysis.",
    "authors": "Huang H, Lian Z, Liu Y et al.",
    "journal": "J Robot Surg",
    "year": "2025",
    "doi": "10.1007/s11701-025-02954-6",
    "abstract": "OBJECTIVES: This study aims to systematically analyze the global research trends, knowledge structure, core hotspots, and evolutionary path in the field of robotic-assisted spinal surgery (RASS) using bibliometric methods. It aims to address the gap in existing literature, which lacks a systematic integration of global research dynamics and core themes, and provide data-driven decision support for clinical practice and research layout. MATERIALS AND METHODS: A total of 399 valid articles published between 1997 and 2025 were retrieved and screened from the Web of Science Core Collection. Tools including CiteSpace, VOSviewer, and Excel were employed for quantitative and visual analysis of key indicators, including annual publication count, citation frequency, h-index, and betweenness centrality. Additionally, co-occurrence, clustering, timeline, and burst detection analyses were performed on countries, institutions, authors, journals, keywords, and co-cited articles. RESULTS: The first article in the RASS field was published in 1997. Before 2017, the annual publication volume remained in single digits, indicating an embryonic stage. After 2017, the field entered a rapid development phase, with an average of 38.7 articles published annually and a peak of 53 articles in 2022. The United States (n = 163, centrality = 1.02) and China (n = 126) were the leading contributors, whereas Germany demonstrated the highest average citation rate per article. Beijing Jishuitan Hospital was the most productive institution (n = 20). Tian Wei was the most prolific author (n = 20), and Theodore N had the highest h-index. World Neurosurgery published the most relevant articles (n = 36), while Spine received the highest number of citations. Core keywords included \"accuracy\" (19%), \"navigation\" (11%), and \"pedicle screw placement\" (10%). Burst detection of keywords such as \"robotic-assisted spinal surgery\" and \"feasibility\" highlights current research frontiers. The most cited article was published by DeVito DP in Spine in 2010. CONCLUSIONS: This analysis demonstrates that the RASS field is evolving rapidly, with research leadership concentrated in the United States and China and a primary focus on improving the precision of pedicle screw placement. The identified trends underscore the need for future work to prioritize the deep integration of artificial intelligence into surgical workflows, the development of radiation-free navigation, and comprehensive evaluations of clinical feasibility and cost-effectiveness. These findings provide data-driven guidance for shaping clinical practice and strategic research planning."
   },
   {
    "pmid": "41370064",
    "title": "Localized Muscular Fatigue in Robotic-Assisted Laparoscopic Surgery: Predictive Modeling Study.",
    "authors": "Caballero D, Pérez-Salazar MJ, Sánchez-Margallo JA et al.",
    "journal": "JMIR Form Res",
    "year": "2025",
    "doi": "10.2196/68536",
    "abstract": "BACKGROUND: Robotic-assisted surgery (RAS) has grown rapidly in recent decades, and several RAS procedures have become the standard. However, the physical and mental demands of minimally invasive surgery (MIS) techniques can lead to ergonomic shortcomings for surgeons. Advances in wearable technology and artificial intelligence favor the development of innovative solutions to analyze and improve ergonomic conditions during surgical practice. OBJECTIVE: The main objective is the development and validation of a predictive model of localized muscle fatigue from electromyography (EMG) data during conventional laparoscopic surgery (LAP) and RAS. METHODS: Four different tasks were performed on LAP and RAS: dissection, labyrinth, peg transfer, and suturing. A wireless EMG sensor system was used to record muscle activity. Joint analysis of the spectrum and analysis graphs was used to evaluate the localized muscle fatigue. A dataset was generated for each task as a function of surgeons' expertise level and surgical type. Each dataset was scaled as preprocessing and divided into 2 datasets: 80% for training and 20% for testing. Multiple linear regression (MLR) and multilayer perceptron (MLP) were applied as predictive techniques and validated on all test datasets. R2 coefficient and root-mean-square error were used to measure the accuracy of the models. RESULTS: RAS showed less muscle fatigue for novice surgeons compared to LAP practice, although it was higher for expert surgeons. The predictive model achieved satisfactory R2 and root-mean-square error coefficients for all parameters extracted from the EMG signal, predicting with high accuracy localized muscle fatigue values. The MLR predictive model demonstrated superior performance relative to the MLP model. CONCLUSIONS: Wearable technology and artificial intelligence techniques have been successfully applied for the development and validation of a novel predictive model based on MLR and MLP to predict localized muscle fatigue in MIS."
   }
  ],
  "startups": [
   {
    "name": "Intuitive Surgical",
    "url": "https://www.intuitive.com",
    "founders": "Frederic Moll, John Freund, Robert Younge",
    "investment": "Public (NASDAQ: ISRG)",
    "summary": "Market leader in robot-assisted minimally invasive surgery with the da Vinci system, which surgeons control from a console."
   },
   {
    "name": "CMR Surgical",
    "url": "https://cmrsurgical.com",
    "founders": "Luke Hares, Keith Marshall, Paul Roberts, Mark Slack, Martin Frost",
    "investment": "$200M+ (Apr 2025); $600M Series D (2021, $3B valuation)",
    "summary": "Cambridge (UK) maker of the modular Versius soft-tissue surgical robot, building NVIDIA-powered physical AI into Versius Plus; announced a strategic alliance with Stryker in Oct 2026."
   },
   {
    "name": "Moon Surgical",
    "url": "https://www.moonsurgical.com",
    "founders": "Brice Gayet, Pierre Campredon (founded as MastOR, 2019)",
    "investment": "$86.7M across 2022 ($31.3M) and 2023 ($55.4M) rounds, plus 2020 seed from Sofinnova",
    "summary": "Maestro laparoscopic robotic assistant; its ScoPilot AI capability (NVIDIA Holoscan) received FDA clearance in March 2025."
   },
   {
    "name": "Monogram Technologies",
    "url": "https://www.monogramtechnologies.com",
    "founders": "n/a",
    "investment": "Acquired by Zimmer Biomet (Oct 2025, ~$177M)",
    "summary": "Orthopedic robotics (mBos robot) with machine-learning software that plans implant position from patient imaging; FDA 510(k)-cleared Monogram TKA System."
   },
   {
    "name": "Activ Surgical",
    "url": "https://www.activsurgical.com",
    "founders": "n/a",
    "investment": "n/a",
    "summary": "Real-time surgical intelligence (ActivSight) that uses laser speckle imaging to show blood flow and critical structures without dye, sold to surgeons and robotic-platform OEMs."
   },
   {
    "name": "Stryker Mako",
    "url": "https://www.stryker.com",
    "founders": "Rony Abovitz, Maurice Ferre (MAKO Surgical)",
    "investment": "MAKO Surgical acquired by Stryker ($1.65B, 2013); Stryker public (NYSE: SYK)",
    "summary": "Incumbent leader in orthopedic robotics: the Mako robotic arm plans knee, hip and spine procedures on a CT-based 3D model of the patient and guides the cuts."
   },
   {
    "name": "PROCEPT BioRobotics",
    "url": "https://www.procept-biorobotics.com",
    "founders": "n/a",
    "investment": "Public (NASDAQ: PRCT, IPO Sep 2021)",
    "summary": "Urology robotics: the AI-powered HYDROS system delivers ultrasound-guided, computer-planned Aquablation waterjet therapy for enlarged prostate (BPH)."
   },
   {
    "name": "Proprio",
    "url": "https://www.propriovision.com",
    "founders": "Gabriel Jones, Samuel Browd, Joshua Smith, James Youngquist",
    "investment": "$43M Series B (Jul 2023; DCVC, BOLD Capital, Intel, HTC)",
    "summary": "Paradigm surgical guidance platform uses light-field imaging, computer vision and AI to build a real-time 3D model of spinal anatomy without intraoperative radiation; FDA-cleared."
   },
   {
    "name": "Virtual Incision",
    "url": "https://virtualincision.com",
    "founders": "n/a",
    "investment": "$76M Series C ($46M + $30M extension, Sep 2023)",
    "summary": "Maker of MIRA, a miniaturized, FDA-cleared robotic-assisted surgery system; exploring NVIDIA Isaac for Healthcare for AI capabilities."
   },
   {
    "name": "Theator",
    "url": "https://theator.io",
    "founders": "Tamir Wolf, Dotan Asselmann",
    "investment": "n/a",
    "summary": "Surgical intelligence platform trained on 600,000+ procedure videos that turns surgery footage into documentation, quality and safety insights, deployed at Mayo Clinic and Cleveland Clinic."
   }
  ]
 },
 {
  "id": "radiology",
  "label": "Radiology analysis",
  "quad": "care",
  "x": 96,
  "y": 80,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (radiology[ti] OR radiologist*[ti] OR radiograph*[ti] OR \"chest x-ray\"[ti] OR \"CT\"[ti]) AND (prospective[tiab] OR randomi*[tiab] OR \"real-world\"[tiab] OR deployment[tiab])",
  "papers": [
   {
    "pmid": "40555751",
    "title": "AI-based large-scale screening of gastric cancer from noncontrast CT imaging.",
    "authors": "Hu C, Xia Y, Zheng Z et al.",
    "journal": "Nat Med",
    "year": "2025",
    "doi": "10.1038/s41591-025-03785-6",
    "abstract": "Early detection through screening is critical for reducing gastric cancer (GC) mortality. However, in most high-prevalence regions, large-scale screening remains challenging due to limited resources, low compliance and suboptimal detection rate of upper endoscopic screening. Therefore, there is an urgent need for more efficient screening protocols. Noncontrast computed tomography (CT), routinely performed for clinical purposes, presents a promising avenue for large-scale designed or opportunistic screening. Here we developed the Gastric Cancer Risk Assessment Procedure with Artificial Intelligence (GRAPE), leveraging noncontrast CT and deep learning to identify GC. Our study comprised three phases. First, we developed GRAPE using a cohort from 2 centers in China (3,470 GC and 3,250 non-GC cases) and validated its performance on an internal validation set (1,298 cases, area under curve = 0.970) and an independent external cohort from 16 centers (18,160 cases, area under curve = 0.927). Subgroup analysis showed that the detection rate of GRAPE increased with advancing T stage but was independent of tumor location. Next, we compared the interpretations of GRAPE with those of radiologists and assessed its potential in assisting diagnostic interpretation. Reader studies demonstrated that GRAPE significantly outperformed radiologists, improving sensitivity by 21.8% and specificity by 14.0%, particularly in early-stage GC. Finally, we evaluated GRAPE in real-world opportunistic screening using 78,593 consecutive noncontrast CT scans from a comprehensive cancer center and 2 independent regional hospitals. GRAPE identified persons at high risk with GC detection rates of 24.5% and 17.7% in 2 regional hospitals, with 23.2% and 26.8% of detected cases in T1/T2 stage. Additionally, GRAPE detected GC cases that radiologists had initially missed, enabling earlier diagnosis of GC during follow-up for other diseases. In conclusion, GRAPE demonstrates strong potential for large-scale GC screening, offering a feasible and effective approach for early detection. ClinicalTrials.gov registration: NCT06614179 ."
   },
   {
    "pmid": "41251552",
    "title": "Generative AI and Foundation Models in Radiology: Applications, Opportunities, and Potential Challenges.",
    "authors": "Tavakoli N, Shakeri Z, Gowda V et al.",
    "journal": "Radiology",
    "year": "2025",
    "doi": "10.1148/radiol.242961",
    "abstract": "Foundation models (FMs) represent a transformative advancement in artificial intelligence (AI), with growing applications in medical imaging. These models leverage self-attention mechanisms and are capable of processing multimodal data, such as images, text, audio, and video, across multiple scales. Although FMs require large datasets for initial training, they can be adapted to specific medical imaging tasks using smaller labeled datasets through techniques such as transfer learning, fine-tuning, prompt engineering, few-shot learning, and zero-shot learning, making them especially valuable in data-scarce settings. Many FMs also incorporate generative AI capabilities that support the creation of synthetic medical images to further address annotation limitations. Current applications span various imaging modalities in radiology, where FMs have shown potential to improve diagnostic accuracy and streamline workflows. However, clinical integration remains challenging due to issues such as limited interpretability, potential bias, privacy concerns, regulatory constraints, high computational costs, and domain shifts between training data and real-world clinical environments. Addressing these barriers will require coordinated efforts among technical developers, health care providers, and regulatory bodies. This review explores the evolving role of FMs and generative AI in radiology, highlighting recent research advances, clinical applications, and the key challenges that must be addressed for responsible deployment."
   },
   {
    "pmid": "39915478",
    "title": "Artificial intelligence links CT images to pathologic features and survival outcomes of renal masses.",
    "authors": "Xiong Y, Yao L, Lin J et al.",
    "journal": "Nat Commun",
    "year": "2025",
    "doi": "10.1038/s41467-025-56784-z",
    "abstract": "Treatment decisions for an incidental renal mass are mostly made with pathologic uncertainty. Improving the diagnosis of benign renal masses and distinguishing aggressive cancers from indolent ones is key to better treatment selection. We analyze 13261 pre-operative computed computed tomography (CT) volumes of 4557 patients. Two multi-phase convolutional neural networks are developed to predict the malignancy and aggressiveness of renal masses. The first diagnostic model designed to predict the malignancy of renal masses achieves area under the curve (AUC) of 0.871 in the prospective test set. This model surpasses the average performance of seven seasoned radiologists. The second diagnostic model differentiating aggressive from indolent tumors has AUC of 0.783 in the prospective test set. Both models outperform corresponding radiomics models and the nephrometry score nomogram. Here we show that the deep learning models can non-invasively predict the likelihood of malignant and aggressive pathology of a renal mass based on preoperative multi-phase CT images."
   },
   {
    "pmid": "40835970",
    "title": "AI-based diagnosis of acute aortic syndrome from noncontrast CT.",
    "authors": "Hu Y, Xiang Y, Zhou YJ et al.",
    "journal": "Nat Med",
    "year": "2025",
    "doi": "10.1038/s41591-025-03916-z",
    "abstract": "The accurate and timely diagnosis of acute aortic syndrome (AAS) in patients presenting with acute chest pain remains a clinical challenge. Aortic computed tomography (CT) angiography is the imaging protocol of choice in patients with suspected AAS. However, due to economic and workflow constraints in China, the majority of suspected patients initially undergo noncontrast CT as the initial imaging testing, and CT angiography is reserved for those at higher risk. Although noncontrast CT can reveal specific signs indicative of AAS, its diagnostic efficacy when used alone has not been well characterized. Here we present an artificial intelligence-based warning system, iAorta, using noncontrast CT for AAS identification in China, which demonstrates remarkably high accuracy and provides clinicians with interpretable warnings. iAorta was evaluated through a comprehensive step-wise study. In the multicenter retrospective study (n = 20,750), iAorta achieved a mean area under the receiver operating curve of 0.958 (95% confidence interval 0.950-0.967). In the large-scale real-world study (n = 137,525), iAorta demonstrated consistently high performance across various noncontrast CT protocols, achieving a sensitivity of 0.913-0.942 and a specificity of 0.991-0.993. In the prospective comparative study (n = 13,846), iAorta demonstrated the capability to significantly shorten the time to correct diagnostic pathway for patients with initial false suspicion from an average of 219.7 (115-325) min to 61.6 (43-89) min. Furthermore, for the prospective pilot deployment that we conducted, iAorta correctly identified 21 out of 22 patients with AAS among 15,584 consecutive patients presenting with acute chest pain and under noncontrast CT protocol in the emergency department. For these 21 AAS-positive patients, the average time to diagnosis was 102.1 (75-133) min. Finally, iAorta may help prevent delayed or missed diagnoses of AAS in settings where noncontrast CT remains the only feasible initial imaging modality-such as in resource-limited regions or in patients who cannot receive, or did not receive, intravenous contrast."
   },
   {
    "pmid": "41532836",
    "title": "Agentic AI in Radiology: Evolution from Large Language Models to Future Clinical Integration.",
    "authors": "Khosravi B, Rouzrokh P, Akinci D'Antonoli T et al.",
    "journal": "Radiol Artif Intell",
    "year": "2026",
    "doi": "10.1148/ryai.250651",
    "abstract": "The introduction of foundational models, specifically large language models, has promised a health care transformation. However, the field is rapidly evolving toward autonomous agent systems, defined as artificial intelligence (AI) entities that perceive and react to their environment to achieve specific goals-representing a paradigm shift from passive information retrieval to proactive, goal-oriented clinical assistance. Agentic AI systems transcend static knowledge limitations through core capabilities including persistent memory systems that maintain context across patient encounters, knowledge retrieval tools connecting to medical repositories through retrieval-augmented generation techniques, and computer use functionality enabling navigation of clinical software interfaces. Agentic workflows introduce sophisticated coordination mechanisms including hierarchical, collaborative, and sequential patterns demonstrating superior performance compared with single-agent approaches. Multiagent systems can autonomously coordinate entire clinical workflows across the entire radiology life cycle, from preacquisition protocol optimization through initial image analysis, specialized tool deployment, and preliminary report generation. However, successful clinical deployment requires systematic consideration of complexity thresholds, economic sustainability, cybersecurity frameworks, bias mitigation strategies, and appropriate governance structures. Critical challenges include managing the probabilistic nature of underlying models within deterministic clinical workflows, ensuring adequate human supervision, and preventing overcomplication of established processes. A structured four-phase implementation roadmap addresses these considerations through incremental progression from low-risk automation to comprehensive workflow orchestration while maintaining rigorous safety standards. As foundation models advance and interoperability standards mature, agentic AI will reshape radiology practice paradigms. Success depends on resolving stakeholder responsibility questions while orchestrating technological capabilities with clinical accountability, ensuring autonomous systems augment rather than replace professional judgment in pursuit of improved patient outcomes. Keywords: Informatics, Named Entity Recognition, Patient Scheduling/No-Show Prediction, Resource Allocation, Impact of AI on Education, Artificial Intelligence, Large Language Models, Agentic AI, Multi-Agent Systems, Radiology Workflow, Clinical Decision Support, Health Care Automation © RSNA, 2026."
   }
  ],
  "startups": [
   {
    "name": "Aidoc",
    "url": "https://www.aidoc.com",
    "founders": "Elad Walach, Michael Braginsky, Guy Reiner",
    "investment": "$370M total (as of Jul 2025); Series E (Apr 2026, led by Goldman Sachs Alternatives)",
    "summary": "AI triage and notification for urgent imaging findings (stroke, PE, hemorrhage, fractures) on its aiOS enterprise platform, used in 900+ hospitals and imaging centers."
   },
   {
    "name": "Lunit",
    "url": "https://www.lunit.io",
    "founders": "Baek Seung-wook",
    "investment": "Public (KOSDAQ: 328130, IPO 2022)",
    "summary": "Korean AI company whose Lunit INSIGHT products read chest X-rays, mammograms and DBT; acquired breast-imaging firm Volpara."
   },
   {
    "name": "Viz.ai",
    "url": "https://www.viz.ai",
    "founders": "Chris Mansi, David Golan",
    "investment": "$100M Series D (Apr 2022, led by Tiger Global and Insight Partners, $1.2B valuation)",
    "summary": "AI that detects suspected conditions such as stroke on imaging and coordinates care teams to cut delays to treatment."
   },
   {
    "name": "Harrison.ai",
    "url": "https://harrison.ai",
    "founders": "Aengus Tran, Dimitry Tran",
    "investment": "$240M+ total",
    "summary": "Australian company (Annalise.ai products) offering AI decision support for chest X-ray and non-contrast head CT."
   },
   {
    "name": "Rad AI",
    "url": "https://www.radai.com",
    "founders": "Jeff Chang, Doktor Gurson",
    "investment": "$140M+ total (incl. $60M Series C led by Transformation Capital)",
    "summary": "Generative AI for radiology reporting (auto-generated impressions, reporting, follow-up continuity), used by 9 of the 10 largest US radiology practices."
   },
   {
    "name": "Qure.ai",
    "url": "https://www.qure.ai",
    "founders": "Prashant Warier",
    "investment": "n/a (backers incl. Sequoia, MassMutual Ventures, Lightspeed, 360 ONE, Novo Holdings)",
    "summary": "Mumbai-founded AI for chest X-ray, CT and lung nodule, TB and stroke workflows, with multiple FDA clearances and deployments worldwide."
   },
   {
    "name": "Gleamer",
    "url": "https://www.gleamer.ai",
    "founders": "Christian Allouche, Alexis Ducarouge, Nor-Eddine Regnard",
    "investment": "Acquired by RadNet/DeepHealth (Mar 2026, up to €230M); previously ~€36M raised",
    "summary": "Paris-based radiology AI suite (Gleamer Copilot) for X-ray, CT, mammography and MRI plus AI reporting, reading 60M+ exams a year at 3,500+ sites."
   },
   {
    "name": "HeartFlow",
    "url": "https://www.heartflow.com",
    "founders": "John H. Stevens (co-founder; others unconfirmed)",
    "investment": "Public (NASDAQ: HTFL, IPO Aug 2025)",
    "summary": "AI analysis of coronary CT angiography that builds a 3D model of the heart to compute FFRct, map plaque and guide treatment."
   },
   {
    "name": "Cleerly",
    "url": "https://cleerly.com",
    "founders": "James Min",
    "investment": "$329M+ (incl. $223M Series C and $106M extension led by Insight Partners, Dec 2024)",
    "summary": "FDA-cleared AI that quantifies coronary plaque and stenosis from CT scans to assess heart attack risk."
   },
   {
    "name": "Subtle Medical",
    "url": "https://subtlemedical.com",
    "founders": "Greg Zaharchuk, Enhao Gong",
    "investment": "$85M+ total",
    "summary": "Stanford spin-out whose AI software (SubtleHD, SubtleSYNTH) makes MRI, PET and CT scans faster and clearer on existing scanners, installed on 1,500+ scanners."
   }
  ]
 },
 {
  "id": "insurance-claims",
  "label": "Automated insurance claims processing",
  "quad": "care",
  "x": 56,
  "y": 67,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (health*[tiab] OR medical[tiab] OR clinical[tiab]) AND (\"insurance claim*\"[ti] OR \"healthcare claims\"[ti] OR \"health insurance\"[ti] OR \"claims data\"[ti] OR \"medical claims\"[ti] OR \"prior authorization\"[ti] OR billing[ti] OR \"medical coding\"[ti] OR \"clinical coding\"[ti] OR \"ICD coding\"[ti] OR \"revenue cycle\"[ti])",
  "papers": [
   {
    "pmid": "39756221",
    "title": "Fraud detection in healthcare claims using machine learning: A systematic review.",
    "authors": "du Preez A, Bhattacharya S, Beling P et al.",
    "journal": "Artif Intell Med",
    "year": "2025",
    "doi": "10.1016/j.artmed.2024.103061",
    "abstract": "OBJECTIVE: Identifying fraud in healthcare programs is crucial, as an estimated 3%-10% of the total healthcare expenditures are lost to fraudulent activities. This study presents a systematic literature review of machine learning techniques applied to fraud detection in health insurance claims. We aim to analyze the data and methodologies documented in the literature over the past two decades, providing insights into research challenges and opportunities. METHODS: We identified research studies on health insurance fraud detection using machine learning approaches from databases such as Google Scholar, Springer-Link journals, Elsevier, PubMed, Excerpta Medica Database (EMBASE), Scopus, the Association for Computing Machinery (ACM) Digital Library, and the Institute of Electrical and Electronics Engineers (IEEE) Xplore Digital Library. We included only articles that presented experimental results of machine learning-based approaches applied to healthcare claims. From the reviewed articles, 137 were selected for the final qualitative and quantitative analyses. RESULTS: In recent years, there has been a surge in publications centered on the use of machine learning to detect health insurance fraud. Among these studies, those focused on the detection of fraud committed by healthcare providers was the most prevalent, followed by fraud committed by patients. A wide variety of machine learning algorithms are highlighted in these studies, ranging from unsupervised (41 studies) and supervised methods (94 studies), to hybrid approaches (12 studies). While traditional machine learning approaches remain dominant in this research area, the adoption of advanced deep learning techniques is on the rise. Considering the type of healthcare claims data used, 30 studies utilized private data sources, while the rest used publicly available datasets. Data from 16 countries were utilized, with a majority coming from the United States (96 studies), followed by China (11 studies) and Australia (5 studies). DISCUSSION AND CONCLUSION: Detecting fraud in healthcare claims using machine learning presents several challenges. These include inconsistent data, absence of data standardization and integration, privacy concerns, and a limited number of labeled fraudulent cases to train models on. Future work should focus on enhancing transparency in data preparation, promoting the sharing of fraud investigation outcomes by authorities, and developing benchmark datasets to enhance accessibility and comparability. Furthermore, innovative techniques in data sampling, feature encoding methods for training machine learning models, and exploring the latest advancements in deep learning can significantly advance research in health insurance fraud detection."
   },
   {
    "pmid": "40294605",
    "title": "Documentation, Coding, and Billing for Neurologic Services and Procedures.",
    "authors": "Busis NA, Montgomery R, Cohen BH",
    "journal": "Semin Neurol",
    "year": "2025",
    "doi": "10.1055/a-2576-4291",
    "abstract": "Documentation, coding, and billing (claims submission) are foundational to neurologic practice in the United States, enabling accurate reimbursement, effective communication, and data-driven advancements in patient care, research, and education. Neurologists navigate complex regulatory frameworks and evolving payer guidelines, requiring meticulous attention to diagnostic coding, evaluation and management (E/M) services, and procedure-specific requirements. This chapter examines critical aspects of neurologic billing and coding, including ICD-10-CM (International Classification of Diseases, Tenth Revision, Clinical Modification) for diagnostic accuracy, updated E/M guidelines emphasizing medical decision-making and time, and new telemedicine codes. It highlights the best practices for procedure coding and the use of digital health technologies. The challenges posed by prior authorization are explored, alongside potential solutions like artificial intelligence-driven tools and policy reform. By prioritizing precision, compliance, and technological adaptation, neurologists can enhance patient outcomes, support practice sustainability, and contribute to the broader goals of equitable, efficient, and innovative neurologic care."
   },
   {
    "pmid": "40664094",
    "title": "Deep learning for automatic ICD coding: Review, opportunities and challenges.",
    "authors": "Li X, Zhang Y, Hou X et al.",
    "journal": "Artif Intell Med",
    "year": "2025",
    "doi": "10.1016/j.artmed.2025.103187",
    "abstract": "BACKGROUND: The automatic International Classification of Diseases (ICD) coding task assigns unique medical codes to diseases in clinical texts for further data statistics, quality control, billing and other tasks. The efficiency and accuracy of medical code assignment is a significant challenge affecting healthcare. However, in clinical practice, Electronic Health Records (EHRs) data are usually complex, heterogeneous, non-standard and unstructured, and the manual coding process is time-consuming, laborious and error-prone. Traditional machine learning methods struggle to extract significant semantic information from clinical texts accurately, but the latest progress in Deep Learning (DL) has shown promising results to address these issues. OBJECTIVE: This paper comprehensively reviewed recent advancements in utilizing deep learning for automatic ICD coding, which aimed to reveal prominent challenges and emerging development trends by summarizing and analyzing the model's year, design motivation, deep neural networks, and auxiliary data. METHODS: This review introduced systematic literature on automatic ICD coding methods based on deep learning. We screened 5 online databases, including Web of Science, SpringerLink, PubMed, ACM, and IEEE digital library, and collected 53 published articles related to deep learning-based ICD coding from 2017 to 2023. RESULTS: These deep neural network methods aimed to overcome some challenges, such as lengthy and noisy clinical text, high dimensionality and functional relationships of medical codes, and long-tail label distribution. The Convolutional Neural Networks (CNNs), Recurrent Neural Networks (RNNs), attention mechanisms, Transformers, Pre-trained Language Models (PLMs), etc, have become popular to address prominent issues in ICD coding. Meanwhile, introducing medical ontology within the ICD coding system (code description and code hierarchy) and external knowledge (Wikipedia articles, tabular data, Clinical Classification Software (CCS), fine-tuning PLMs based on biomedical corpus, entity recognition and concept extraction) has become an emerging trend for automatic ICD coding. CONCLUSION: This paper provided a comprehensive review of recent literature on applying deep learning technology to improve medical code assignment from a unique perspective. Multiple neural network methods (CNNs, RNNs, Transformers, PLMs, especially attention mechanisms) have been successfully applied in ICD tasks and achieved excellent performance. Various medical auxiliary data has also proven valuable in enhancing model feature representation and classification performance. Our in-depth and systematic analysis suggested that the automatic ICD coding method based on deep learning has a bright future in healthcare. Finally, we discussed some major challenges and outlined future development directions."
   },
   {
    "pmid": "40227394",
    "title": "AI in health care: closing the revenue cycle gap.",
    "authors": "Weber E, Burnaska K, Bowman R et al.",
    "journal": "Am J Manag Care",
    "year": "2025",
    "doi": "10.37765/ajmc.2025.89717",
    "abstract": "This commentary explores the current state, challenges, and potential of artificial intelligence (AI) in health care revenue cycle management, emphasizing collaboration, data standardization, and targeted implementation to enhance adoption."
   },
   {
    "pmid": "40088716",
    "title": "How to leverage large language models for automatic ICD coding.",
    "authors": "Yoo Y, Kim S",
    "journal": "Comput Biol Med",
    "year": "2025",
    "doi": "10.1016/j.compbiomed.2025.109971",
    "abstract": "ICD coding, which involves assigning appropriate ICD codes to clinical notes, is essential for healthcare tasks such as health expense claims, insurance claims, and disease research. Manual ICD coding is time-consuming and prone to errors, increasing the need for automation. However, clinical notes often contain non-grammatical expressions, abbreviations, professional terms, and synonyms, making them notably noisy compared to general documents. Additionally, ICD coding faces challenges such as a broad label space and the long-tail problem, making automatic ICD coding highly challenging. Large Language Models (LLMs) have shown great potential in code extraction tasks due to their exceptional natural language understanding and information extraction capabilities. However, the unique characteristics of clinical records and ICD codes necessitate fine-tuning LLMs for optimal performance in ICD coding. In this study, we propose a novel fine-tuning framework for LLMs aimed at automatic ICD coding. Our framework introduces additional elements, including a label attention mechanism, note-relevant knowledge injection based on medical expressions, and knowledge-driven sampling to address the input token limitations of LLMs. Experiments on the MIMIC-III-50 dataset show that our framework outperforms vanilla fine-tuning in both micro and macro accuracy and F1 scores, with particularly significant improvements observed in encoder-decoder models."
   }
  ],
  "startups": [
   {
    "name": "Waystar",
    "url": "https://www.waystar.com",
    "founders": "n/a (formed by 2017 merger of two RCM companies)",
    "investment": "Public (NASDAQ: WAY, IPO 2024)",
    "summary": "Revenue cycle platform whose AltitudeAI adds predictive, generative and agentic AI to claims, denial prevention and appeals; acquired Iodine Software."
   },
   {
    "name": "Cohere Health",
    "url": "https://www.coherehealth.com",
    "founders": "n/a",
    "investment": "n/a",
    "summary": "AI-powered prior authorization and utilization management for health plans, aiming for touchless approvals and faster medical-necessity reviews."
   },
   {
    "name": "AKASA",
    "url": "https://akasa.com",
    "founders": "Malinka Walaliyadde, Varun Ganapathi",
    "investment": "$60M Series B (Mar 2021, led by BOND; a16z and Costanoa participated)",
    "summary": "Generative AI for health-system revenue cycle: autonomous inpatient coding, pre-bill optimization, CDI, and authorization and claim status automation."
   },
   {
    "name": "Infinitus Systems",
    "url": "https://www.infinitus.ai",
    "founders": "Ankit Jain, Shyam Rajagopalan",
    "investment": "~$103M total (incl. $51.5M Series C led by a16z, Oct 2024); valued at $600M+ (per Bloomberg)",
    "summary": "AI voice agents that automate payer calls for benefits verification, prior authorizations and follow-ups."
   },
   {
    "name": "Anterior",
    "url": "https://www.anterior.com",
    "founders": "Abdel Mahmoud",
    "investment": "$64M total (incl. $40M round, Feb 2026, with NEA, Sequoia, FPV, Kinnevik)",
    "summary": "Clinical AI (Florence) for health plans covering utilization management and prior authorization review, payment integrity, risk adjustment and appeals."
   },
   {
    "name": "R1 RCM",
    "url": "https://www.r1rcm.com",
    "founders": "Mary Tolan, Michael Cline (as Accretive Health)",
    "investment": "Taken private by TowerBrook and CD&R ($8.9B, Nov 2024)",
    "summary": "Large US revenue cycle management provider whose Phare OS AI platform automates coding, claims and prior authorization; acquired prior-auth AI firm Humata Health in 2026."
   },
   {
    "name": "Candid Health",
    "url": "https://candidhealth.com",
    "founders": "Nick Perry, Doug Proctor",
    "investment": "$120M Series D (led by Sixth Street Growth)",
    "summary": "Automated revenue cycle platform for medical groups and digital health companies, aiming for touchless claims with AI agents (AgentKits) that fix and prevent billing issues."
   },
   {
    "name": "Notable",
    "url": "https://www.notablehealth.com",
    "founders": "Pranay Kapadia, Adam Ting, Justin White",
    "investment": "$100M (Nov 2021, $600M valuation)",
    "summary": "AI agent platform for health systems automating patient access, authorizations and revenue cycle tasks across 12,000+ sites."
   },
   {
    "name": "SmarterDx",
    "url": "https://www.smarterdx.com",
    "founders": "Michael Gao, Joshua Geleris",
    "investment": "$50M round; acquired 2025 (New Mountain Capital, forming Smarter Technologies); now part of Datavant",
    "summary": "Clinical AI for hospital revenue integrity that reviews charts before billing to catch missed diagnoses and coding gaps, plus charge capture and denial appeals."
   },
   {
    "name": "Develop Health",
    "url": "https://www.develophealth.ai",
    "founders": "Mel van Londen, Ben Easton",
    "investment": "n/a",
    "summary": "Prescription AI that automates medication prior authorizations, real-time benefit checks and appeals at the point of prescribing."
   }
  ]
 },
 {
  "id": "wearables",
  "label": "Monitor wearables and vital signs",
  "quad": "safe",
  "x": 70,
  "y": 53,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (wearable*[ti] OR \"vital signs\"[ti] OR \"remote patient monitoring\"[ti] OR \"remote monitoring\"[ti])",
  "papers": [
   {
    "pmid": "41879156",
    "title": "Wearable devices and cardiovascular health: revolutionizing remote monitoring and disease prevention.",
    "authors": "Hughes AM, Taylor DJ, Morris PD et al.",
    "journal": "Eur Heart J",
    "year": "2026",
    "doi": "10.1093/eurheartj/ehag189",
    "abstract": "Wearable devices are transforming cardiovascular medicine by enabling continuous monitoring of physiologic and behavioural measures outside of traditional clinical settings. Smartwatches and activity trackers, the most widely used wearables, employ motion and biometric sensors to measure physical activity, sleep quality, heart rate, and rhythm. By converting health goals into objective, quantifiable measures, wearable devices empower patients to assume a more active role in their health while providing clinicians with novel opportunities for longitudinal, real-world assessment. Clinical applications span the cardiovascular continuum from lifestyle interventions targeting physical activity and sleep to the remote management of chronic conditions such as heart failure. Widespread clinical adoption of wearables remains limited by challenges, such as variability in device methodology, data outputs, validation, and intended use; incompatibility with existing electronic health records; and the lack of standardized, evidence-based workflows for clinicians to efficiently interpret and act upon wearable data. This review summarizes the current landscape of wearable technologies in cardiovascular medicine by highlighting key clinical applications, evidence gaps in the existing literature, the role of artificial intelligence, and barriers to implementation. We discuss strategies to enhance clinical integration and strengthen the current evidence base while also providing practical guidance to help clinicians navigate commonly encountered clinical scenarios."
   },
   {
    "pmid": "40868401",
    "title": "Artificial Intelligence in Sports Biomechanics: A Scoping Review on Wearable Technology, Motion Analysis, and Injury Prevention.",
    "authors": "Souaifi M, Dhahbi W, Jebabli N et al.",
    "journal": "Bioengineering (Basel)",
    "year": "2025",
    "doi": "10.3390/bioengineering12080887",
    "abstract": "Aim: This scoping review examines the application of artificial intelligence (AI) in sports biomechanics, with a focus on enhancing performance and preventing injuries. The review addresses key research questions, including primary AI methods, their effectiveness in improving athletic performance, their potential for injury prediction, sport-specific applications, strategies for translating knowledge, ethical considerations, and remaining research gaps. Following the PRISMA-ScR guidelines, a comprehensive literature search was conducted across five databases (PubMed/MEDLINE, Web of Science, IEEE Xplore, Scopus, and SPORTDiscus), encompassing studies published between January 2015 and December 2024. After screening 3248 articles, 73 studies met the inclusion criteria (Cohen's kappa = 0.84). Data were collected on AI techniques, biomechanical parameters, performance metrics, and implementation details. Results revealed a shift from traditional statistical models to advanced machine learning methods. Based on moderate-quality evidence from 12 studies, convolutional neural networks reached 94% agreement with international experts in technique assessment. Computer vision demonstrated accuracy within 15 mm compared to marker-based systems (6 studies, moderate quality). AI-driven training plans showed 25% accuracy improvements (4 studies, limited evidence). Random forest models predicted hamstring injuries with 85% accuracy (3 studies, moderate quality). Learning management systems enhanced knowledge transfer, raising coaches' understanding by 45% and athlete adherence by 3.4 times. Implementing integrated AI systems resulted in a 23% reduction in reinjury rates. However, significant challenges remain, including standardizing data, improving model interpretability, validating models in real-world settings, and integrating them into coaching routines. In summary, incorporating AI into sports biomechanics marks a groundbreaking advancement, providing analytical capabilities that surpass traditional techniques. Future research should focus on creating explainable AI, applying rigorous validation methods, handling data ethically, and ensuring equitable access to promote the widespread and responsible use of AI across all levels of competitive sports."
   },
   {
    "pmid": "39834044",
    "title": "Remote patient monitoring in heart failure: A comprehensive meta-analysis of effective programme components for hospitalization and mortality reduction.",
    "authors": "De Lathauwer ILJ, Nieuwenhuys WW, Hafkamp F et al.",
    "journal": "Eur J Heart Fail",
    "year": "2025",
    "doi": "10.1002/ejhf.3568",
    "abstract": "AIMS: Methods of non-invasive remote patient monitoring (RPM) for heart failure (HF) remain diverse. Understanding factors that influence the effectiveness of RPM on HF-related and all-cause hospitalizations, mortality, and emergency department visits is crucial for developing successful RPM interventions. This meta-analysis aims to synthesize and compare existing literature on RPM components that impact HF-related and all-cause hospitalizations, mortality and emergency department visits in HF patients. METHODS AND RESULTS: A systematic search of electronic databases (PubMed, EMBASE, CENTRAL) identified randomized controlled trials from January 2012 to June 2023, comparing non-invasive RPM interventions for HF with usual care. A random-effects meta-analysis assessed outcomes, and additional analyses identified effective RPM components. A total of 41 studies with 16 312 patients (mean follow-up: 9.88 ± 6.37 months) were included. RPM was associated with lower mortality risk (pooled odds ratio [OR] 0.81 95% confidence interval [CI] 0.69-0.95; I2 = 0.39) and reduced first HF hospitalization risk (pooled OR 0.78, 95% CI: 0.70-0.87; I2 = 0.21) compared to usual care. RPM interventions with a self-management module (p < 0.001) and education module (p = 0.028) significantly lowered HF-related hospitalizations. Video calls during RPM interventions further reduced HF-related (p = 0.047) and all-cause hospitalizations (p < 0.001). CONCLUSION: This meta-analysis confirms the efficacy of RPM in reducing HF-related hospitalizations and mortality. Effective components include self-management, education modules, and video communication. However, heterogeneity among interventions challenges the overall evaluation. Modernizing RPM with advanced technologies like non-invasive sensors, artificial intelligence, and cardiac telerehabilitation could enhance its potential."
   },
   {
    "pmid": "40811794",
    "title": "Passive Sensing for Mental Health Monitoring Using Machine Learning With Wearables and Smartphones: Scoping Review.",
    "authors": "Shen S, Qi W, Zeng J et al.",
    "journal": "J Med Internet Res",
    "year": "2025",
    "doi": "10.2196/77066",
    "abstract": "BACKGROUND: Mental health issues have become a significant global public health challenge. Traditional assessments rely on subjective methods with limited ecological validity. Passive sensing via wearable devices and smartphones, combined with machine learning (ML), enables objective, continuous, and noninvasive mental health monitoring. OBJECTIVE: This study aimed to provide a comprehensive review of the current state of passive sensing-based and ML technologies for mental health monitoring. We summarized the technical approaches, revealed the association patterns between behavioral features and mental disorders, and explored potential directions for future advancements. METHODS: This scoping review adhered to the PRISMA-ScR (Preferred Reporting Items for Systematic Reviews and Meta-Analyses extension for Scoping Reviews) guidelines and was prospectively registered on the Open Science Framework. We systematically searched 7 databases (Web of Science, PubMed, IEEE Xplore, Embase, PsycINFO, Scopus, and ACM Digital Library) for studies published between January 2015 and February 2025. We included 42 peer-reviewed studies that used passive sensing from wearables or smartphones with ML to monitor clinically diagnosed mental disorders, such as depression and anxiety. Data were synthesized across technical dimensions (data collection, preprocessing, feature engineering, and ML models) and clinical associations, with behavioral features categorized into 8 domains. RESULTS: The 42 included studies were predominantly cohort designs (23/42, 55%), with a median sample size of 60.5 (IQR 54-99). Most studies focused on depression (23/42, 55%) and anxiety (9/42, 21%) using primarily wrist-worn devices (32/42, 76%) collecting heart rate (28/42, 67%), movement index (25/42, 60%), and step count (17/42, 40%) as key biomarkers. Deep learning models (eg, convolutional neural networks and long short-term memory) showed high accuracy, while traditional ML (eg, random forest) remained prevalent due to better interpretability. We identified critical limitations, including small samples (32/42, 76% with N<100), short monitoring periods (19/42, 45% <7 days), scarce external validation (1/42, 2%), and limited reporting on data anonymization (6/42, 14%). CONCLUSIONS: While passive sensing and ML demonstrate promising accuracy (eg, convolutional neural network-long short-term memory achieving 92.16% in anxiety detection), the evidence remains constrained by three key limitations: (1) methodological heterogeneity (32/42, 76% single-device studies; 19/42, 45% with <7-day monitoring), (2) high risk of bias from small samples (median 60.5, IQR 54-99 participants) and scarce external validation (1/42, 2%), and (3) ethical gaps (only 6/42, 14% addressing anonymization). These findings underscore the technology's potential to transform mental health care through objective, continuous monitoring-particularly for depression (heart rate and step count biomarkers) and anxiety (sleep and social interaction patterns). However, clinical translation requires standardized protocols, larger longitudinal studies (≥3 months), and ethical frameworks for data privacy. Future work should prioritize multimodal sensor fusion and explainable artificial intelligence to bridge the gap between technical performance and clinical deployability."
   },
   {
    "pmid": "41052724",
    "title": "Artificial Intelligence-Driven Wearable and Connected Technology for Allergy: Real-Time Monitoring and Predictive Management for Personalized Care.",
    "authors": "Konstantinou GN, Anderson WC, Bagkis E et al.",
    "journal": "J Allergy Clin Immunol Pract",
    "year": "2025",
    "doi": "10.1016/j.jaip.2025.09.013",
    "abstract": "Allergic diseases are increasing worldwide, underscoring the need for innovative management strategies. Wearable and connected technologies combined with artificial intelligence (AI) can support real-time monitoring, personalized alerts, and proactive interventions. This review summarizes AI-enabled tools for allergy care spanning physiologic signals, environmental exposures (eg, pollutant proxies such as particulates and volatile organic compounds), and patient behaviors, as well as connected medication-adherence technologies (eg, digital inhalers) that integrate with the same analytics workflows. We also outline predictive algorithms that forecast exacerbations and briefly review therapeutic devices. Reported benefits include earlier warning of clinical deterioration, improved adherence and technique, and opportunities for tailored management. However, important limitations remain regarding data accuracy and reliability, user adoption, workflow integration, equity and fairness, privacy and cybersecurity, and evolving regulatory pathways. Critically, most devices and algorithms reviewed are investigational or early-phase, with evidence dominated by feasibility or short-term studies, and only a few show improvements in patient-centered outcomes in prospective trials. Realizing clinical value will require outcome-focused validation (including external and pragmatic studies), safeguards for privacy and security, attention to bias and subgroup performance, and implementation models that fit clinical workflows and reimbursement. With these conditions met, AI-driven wearable and connected technologies could enable more proactive, personalized allergy care."
   }
  ],
  "startups": [
   {
    "name": "Biofourmis",
    "url": "https://www.biofourmis.com",
    "founders": "Kuldeep Singh Rajput, Wendou Niu",
    "investment": "$145M through Series C (2020) + $320M Series D led by General Atlantic ($1.3B valuation, 2022); acquired by CopilotIQ (2024)",
    "summary": "AI-driven connected care platform for hospital-at-home, post-discharge and remote patient management that detects patient deterioration early using wearable and device data. CopilotIQ acquired it in 2024 to build an end-to-end platform for AI-driven in-home care."
   },
   {
    "name": "Current Health",
    "url": "https://currenthealth.com",
    "founders": "Christopher McGhee, Stewart Whiting, Christopher McCann",
    "investment": "Acquired by Best Buy (~$400M, 2021); bought back by co-founder Christopher McGhee (2025)",
    "summary": "Edinburgh-founded, Boston-based remote monitoring company that now focuses on delivering advanced therapies such as CAR-T and bispecifics outside the hospital. It combines toxicity detection with 24/7 nurse-led clinical coordination."
   },
   {
    "name": "BioIntelliSense",
    "url": "https://www.biointellisense.com",
    "founders": "David Wang, James Mault",
    "investment": "$45M Series B (2021); further round opened Dec 2025 (SEC Form D filings, $58M-$140M reported)",
    "summary": "Makes the BioButton, a chest-worn wearable that continuously tracks single-lead ECG, SpO2, heart rate, respiratory rate, skin temperature and activity, both in hospital and at home. Care teams view the data in its BioDashboard software."
   },
   {
    "name": "Vivalink",
    "url": "https://www.vivalink.com",
    "founders": "Jiang Li, Niel Starksen",
    "investment": "Private; investors include BVCF, Niterra Ventures, Pegasus Tech Ventures (Series B, 2023)",
    "summary": "Wearable medical sensors (ECG, temperature, SpO2, blood pressure) plus a data platform for remote patient monitoring, hospital-at-home care, ambulatory cardiac monitoring and decentralized clinical trials."
   },
   {
    "name": "Masimo",
    "url": "https://www.masimo.com",
    "founders": "Joe Kiani",
    "investment": "Public (NASDAQ: MASI)",
    "summary": "Established leader in patient monitoring. Patient SafetyNet and Masimo SafetyNet provide remote monitoring and notification on hospital floors and at home, and the W1 watch adds continuous physiological monitoring."
   },
   {
    "name": "Cadence",
    "url": "https://cadence.care",
    "founders": "Chris Altchek",
    "investment": "$100M Series C led by Spark Capital (Jun 2026)",
    "summary": "Remote monitoring for chronic disease (hypertension, heart failure, diabetes): connected devices stream vitals to a care team, increasingly assisted by AI agents, that adjusts medications and orders labs on behalf of health-system physicians."
   },
   {
    "name": "Biobeat",
    "url": "https://www.biobeat.cloud",
    "founders": "Arik Ben Ishay",
    "investment": "$50M Series B (Dec 2025)",
    "summary": "Patch- and wrist-worn cuffless sensors that continuously measure blood pressure, heart rate, SpO2, respiratory rate and temperature. Its FDA-cleared 24-hour cuffless ambulatory BP monitor is aimed at hypertension diagnosis and RPM."
   },
   {
    "name": "Corsano Health",
    "url": "https://corsano.com",
    "founders": "Peter Stas, Aletta Stas",
    "investment": "n/a (Medtronic distribution partnership, 2025)",
    "summary": "FDA-cleared CardioWatch multi-parameter wrist wearable and cloud platform that streams continuous vitals and AF detection to EMRs for hospital and at-home monitoring. Medtronic distributes it in Europe and beyond."
   },
   {
    "name": "Sibel Health",
    "url": "https://sibelhealth.com",
    "founders": "Shuai Xu, John Rogers",
    "investment": "$39M Series C incl. extension (Oct 2025); $33M earlier round (2022)",
    "summary": "Northwestern spin-out making soft, wireless ANNE skin sensors for continuous ECG, SpO2, respiration and temperature in hospitals, homes and clinical trials, with multiple FDA clearances including maternal-fetal monitoring."
   },
   {
    "name": "Implicity",
    "url": "https://www.implicity.com",
    "founders": "Arnaud Rosier",
    "investment": "EUR 35M (~$40M) growth round led by IRIS and Five Arrows (Sep 2026); $23M Series A (2022)",
    "summary": "AI platform that aggregates remote-monitoring data from implanted cardiac devices across manufacturers, filters false alerts and predicts heart-failure hospitalization (FDA-cleared SignalHF)."
   }
  ]
 },
 {
  "id": "er-triage",
  "label": "Triaging patients in ER",
  "quad": "safe",
  "x": 76,
  "y": 43,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND triage[ti] AND (emergency[tiab])",
  "papers": [
   {
    "pmid": "39965433",
    "title": "AI-driven triage in emergency departments: A review of benefits, challenges, and future directions.",
    "authors": "Da'Costa A, Teke J, Origbo JE et al.",
    "journal": "Int J Med Inform",
    "year": "2025",
    "doi": "10.1016/j.ijmedinf.2025.105838",
    "abstract": "BACKGROUND: Emergency Departments (EDs) are critical in providing immediate care, often under pressure from overcrowding, resource constraints, and variability in patient prioritization. Traditional triage systems, while structured, rely on subjective assessments, which can lack consistency during peak hours or mass casualty events. AI-driven triage systems present a promising solution, automating patient prioritization by analyzing real-time data, such as vital signs, medical history, and presenting symptoms. This narrative review examines the key components, benefits, limitations, and future directions of AI-driven triage systems in EDs. METHOD: This narrative review analyzed peer-reviewed articles published between 2015 and 2024, identified through searches in PubMed, Scopus, IEEE Xplore, and Google Scholar. Findings were synthesized to provide a comprehensive overview of their potential and limitations. RESULTS: The review identifies substantial benefits of AI-driven triage, including improved patient prioritization, reduced wait times, and optimized resource allocation. However, challenges such as data quality issues, algorithmic bias, clinician trust, and ethical concerns are significant barriers to widespread adoption. Future directions emphasize the need for algorithm refinement, integration with wearable technology, clinician education, and ethical framework development to address these challenges and ensure equitable implementation. CONCLUSION: AI-driven triage systems have the potential to transform ED operations by enhancing efficiency, improving patient outcomes, and supporting healthcare professionals in high-pressure environments. As healthcare demands continue to grow, these systems represent a vital innovation for advancing emergency care and addressing longstanding challenges in triage."
   },
   {
    "pmid": "40306071",
    "title": "The role of AI in emergency department triage: An integrative systematic review.",
    "authors": "El Arab RA, Al Moosa OA",
    "journal": "Intensive Crit Care Nurs",
    "year": "2025",
    "doi": "10.1016/j.iccn.2025.104058",
    "abstract": "BACKGROUND: Overcrowding in emergency departments (EDs) leads to delayed treatments, poor patient outcomes, and increased staff workloads. Artificial intelligence (AI) and machine learning (ML) have emerged as promising tools to optimize triage. OBJECTIVE: This systematic review evaluates AI/ML-driven triage and risk stratification models in EDs, focusing on predictive performance, key predictors, clinical and operational outcomes, and implementation challenges. METHODS: Following PRISMA 2020 guidelines, we systematically searched PubMed, CINAHL, Scopus, Web of Science, and IEEE Xplore for studies on AI/ML-driven ED triage published through January 2025. Two independent reviewers screened studies, extracted data, and assessed quality using PROBAST, with findings synthesized thematically. RESULTS: Twenty-six studies met inclusion criteria. ML-based triage models consistently outperformed traditional tools, often achieving AUCs > 0.80 for high acuity outcomes (e.g., hospital admission, ICU transfer). Key predictors included vital signs, age, arrival mode, and disease-specific markers. Incorporating free-text data via natural language processing enhances accuracy and sensitivity. Advanced ML techniques, such as gradient boosting and random forests, generally surpassed simpler models across diverse populations. Reported benefits included reduced ED overcrowding, improved resource allocation, fewer mis-triaged patients, and potential patient outcome improvements. CONCLUSION: AI/ML-based triage models hold substantial promise in improving ED efficiency and patient outcomes. Prospective, multi-center trials with transparent reporting and seamless electronic health record integration are essential to confirm these benefits. IMPLICATIONS FOR CLINICAL PRACTICE: Integrating AI and ML into ED triage can enhance assessment accuracy and resource allocation. Early identification of high-risk patients supports better clinical decision-making, including critical care and ICU nurses, by streamlining patient transitions and reducing overcrowding. Explainable AI models foster trust and enable informed decisions under pressure. To realize these benefits, healthcare organizations must invest in robust infrastructure, provide comprehensive training for all clinical staff, and implement ethical, standardized practices that support interdisciplinary collaboration between ED and ICU teams."
   },
   {
    "pmid": "39262027",
    "title": "The effects of applying artificial intelligence to triage in the emergency department: A systematic review of prospective studies.",
    "authors": "Yi N, Baik D, Baek G",
    "journal": "J Nurs Scholarsh",
    "year": "2025",
    "doi": "10.1111/jnu.13024",
    "abstract": "INTRODUCTION: Accurate and rapid triage can reduce undertriage and overtriage, which may improve emergency department flow. This study aimed to identify the effects of a prospective study applying artificial intelligence-based triage in the clinical field. DESIGN: Systematic review of prospective studies. METHODS: CINAHL, Cochrane, Embase, PubMed, ProQuest, KISS, and RISS were searched from March 9 to April 18, 2023. All the data were screened independently by three researchers. The review included prospective studies that measured outcomes related to AI-based triage. Three researchers extracted data and independently assessed the study's quality using the Strengthening the Reporting of Observational Studies in Epidemiology (STROBE) protocol. RESULTS: Of 1633 studies, seven met the inclusion criteria for this review. Most studies applied machine learning to triage, and only one was based on fuzzy logic. All studies, except one, utilized a five-level triage classification system. Regarding model performance, the feed-forward neural network achieved a precision of 33% in the level 1 classification, whereas the fuzzy clip model achieved a specificity and sensitivity of 99%. The accuracy of the model's triage prediction ranged from 80.5% to 99.1%. Other outcomes included time reduction, overtriage and undertriage checks, mistriage factors, and patient care and prognosis outcomes. CONCLUSION: Triage nurses in the emergency department can use artificial intelligence as a supportive means for triage. Ultimately, we hope to be a resource that can reduce undertriage and positively affect patient health. PROTOCOL REGISTRATION: We have registered our review in PROSPERO (registration number: CRD 42023415232)."
   },
   {
    "pmid": "41731097",
    "title": "ChatGPT Health performance in a structured test of triage recommendations.",
    "authors": "Ramaswamy A, Tyagi A, Hugo H et al.",
    "journal": "Nat Med",
    "year": "2026",
    "doi": "10.1038/s41591-026-04297-7",
    "abstract": "ChatGPT Health was launched in January 2026 as OpenAI's consumer health tool and has reached millions of users. Here we conducted a structured stress test of triage recommendations using 60 clinician-authored vignettes across 21 clinical domains under 16 factorial conditions, yielding 960 total responses. Performance followed an inverted U-shaped pattern, with the most dangerous failures concentrated at clinical extremes-nonurgent presentations (35%) and emergency conditions (48%). Among gold-standard emergencies, the system undertriaged 52% of cases, directing patients with diabetic ketoacidosis or impending respiratory failure to 24-48 h evaluation rather than the emergency department, while correctly triaging classical emergencies such as stroke and anaphylaxis. When family or friends minimized symptoms, indicating anchoring bias, triage recommendations shifted significantly in edge cases (odds ratio = 11.7, 95% confidence interval = 3.7-36.6), with the majority of shifts toward less urgent care. Crisis-intervention messages activated unpredictably across suicidal ideation presentations, occurring more frequently when patients described no specific method than when they did. Patient race, sex and barriers to care did not show significant effects, although confidence intervals did not exclude clinically meaningful differences. These findings reveal missed high-risk emergencies and inconsistent activation of crisis safeguards, raising safety concerns that warrant prospective validation before consumer-scale deployment of artificial intelligence triage systems."
   },
   {
    "pmid": "41027290",
    "title": "Can Application of Artificial Intelligence Improve Emergency Department Triage Performance?",
    "authors": "Waligora G, Sherwin R, Soucy Z",
    "journal": "J Emerg Med",
    "year": "2025",
    "doi": "10.1016/j.jemermed.2025.04.001",
    "abstract": "BACKGROUND: Emergency department (ED) overcrowding and resulting delayed patient care is a rapidly growing worldwide problem leading to increased mortality and morbidity. Current ED triage systems have a suboptimal ability to differentiate critically ill patients due to subtle signs or symptoms often being difficult to recognize. In recent years, there is growing evidence to suggest that artificial intelligence-based ED-triage systems might enhance an ED clinician's ability to identify patients most in need of intensive ED resources. A systematic review was performed using the American Academy of Academic Medicine Clinical Practice Committee Statement on Protocols for the literature search/grading process to identify articles that could answer the following question: \"Can the application of artificial intelligence improve Emergency Department triage performance?\" METHOD: A structured review was performed of the literature using PubMed. Inclusion criteria were limited to reports from the last 5 years involving human subjects, written in English, and containing the following keywords: Artificial Intelligence, Emergency Department, Triage. RESULTS: The search yielded 211 results in total, and after the first review, 62 articles were selected to be potentially relevant to our review. The abstract of each article was assessed independently by authors, with 38 selected as responsive for this position statement and reviewed in full. CONCLUSIONS: Based on multiple retrospective and few prospective studies, there is emerging evidence suggesting that Artificial Intelligence-based ED triage systems demonstrate cohort-specific superior performance in predicting adult and pediatric patients who are more likely to need critical care, operative procedures, and hospital admission."
   }
  ],
  "startups": [
   {
    "name": "Mednition",
    "url": "https://www.mednition.com",
    "founders": "Steven Reilly, Christian Reilly",
    "investment": "n/a",
    "summary": "KATE AI is a real-time risk platform used at emergency department triage to flag high-risk patients so nurses can prioritize them. It fits into existing EMR workflows, and its KATE Sepsis product has FDA Breakthrough Device Designation."
   },
   {
    "name": "Aidoc",
    "url": "https://www.aidoc.com",
    "founders": "Elad Walach, Michael Braginsky, Guy Reiner",
    "investment": "$150M Series E led by Goldman Sachs (Apr 2026); $370M total as of Jul 2025",
    "summary": "FDA-cleared computer-aided triage that flags time-critical imaging findings (intracranial hemorrhage, pulmonary embolism, free air) and moves them up the worklist. It is used in more than 900 hospitals and imaging centers."
   },
   {
    "name": "Viz.ai",
    "url": "https://www.viz.ai",
    "founders": "Chris Mansi, David Golan",
    "investment": "$250M total incl. $100M Series D led by Tiger Global & Insight Partners ($1.2B valuation, 2022)",
    "summary": "AI care coordination that detects suspected stroke (large vessel occlusion, hemorrhage) and cardiovascular emergencies on imaging and alerts the treating team to cut time to treatment."
   },
   {
    "name": "RapidAI",
    "url": "https://www.rapidai.com",
    "founders": "Greg Albers, Roland Bammer",
    "investment": "$75M growth investment from Vista Credit Partners (2023)",
    "summary": "Rapid Enterprise platform uses FDA-cleared imaging AI for stroke, aneurysm, PE, aortic and trauma care to connect emergency findings to clinical action. It is used in more than 2,500 hospitals."
   },
   {
    "name": "Qure.ai",
    "url": "https://www.qure.ai",
    "founders": "Prashant Warier",
    "investment": "Private; backers include Lightspeed, 360 ONE, HealthQuad, Novo Holdings (Series A by Sequoia & MassMutual Ventures, 2020)",
    "summary": "Deep-learning reads of chest X-rays and head CTs that triage emergencies such as stroke, bleeds and lung findings, aimed especially at resource-limited settings. It holds multiple FDA clearances."
   },
   {
    "name": "Avicenna.AI",
    "url": "https://avicenna.ai",
    "founders": "Cyril Di Grandi",
    "investment": "$10M total after Series A (2023); partnered with Bracco",
    "summary": "CINA deep-learning suite runs on every emergency CT and flags suspected intracranial hemorrhage, large vessel occlusion, pulmonary embolism, aortic dissection and cervical-spine fractures so radiologists read critical cases first."
   },
   {
    "name": "Brainomix",
    "url": "https://www.brainomix.com",
    "founders": "Michalis Papadakis",
    "investment": "$25.4M (GBP 18.8M) Series C incl. Feb 2026 extension",
    "summary": "Oxford spin-out whose Brainomix 360 Stroke reads emergency CT/CTA to triage suspected stroke and large vessel occlusion and speed thrombectomy referral. It is used in more than 20 countries."
   },
   {
    "name": "StoCastic (TriageGO)",
    "url": "https://www.beckmancoulter.com",
    "founders": "n/a (developed by Johns Hopkins researchers)",
    "investment": "Acquired by Beckman Coulter (2022)",
    "summary": "TriageGO is a machine-learning emergency-department triage tool built at Johns Hopkins. It uses EHR data at triage to predict critical outcomes and recommend acuity levels, and is now part of Beckman Coulter's clinical decision support portfolio."
   },
   {
    "name": "Vital",
    "url": "https://vitaler.com",
    "founders": "Aaron Patzer, Justin Schrager",
    "investment": "$24.7M Series B (2023)",
    "summary": "AI-driven software for emergency departments and hospitals that keeps ER patients and families updated on their phones about wait times and next steps and translates medical jargon, to improve flow and experience."
   },
   {
    "name": "Prenosis",
    "url": "https://www.prenosis.com",
    "founders": "Bobby Reddy Jr., Rashid Bashir",
    "investment": "$20M Series A + $20M BARDA contract (Jan 2026)",
    "summary": "Sepsis ImmunoScore is the first FDA-authorized (De Novo) AI sepsis diagnostic. It combines EHR data and biomarkers to stratify suspected-sepsis patients in the emergency department within hours."
   }
  ]
 },
 {
  "id": "ecg",
  "label": "ECG interpretation",
  "quad": "safe",
  "x": 90,
  "y": 36,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (electrocardiogra*[ti] OR ECG[ti] OR \"AI-ECG\"[ti])",
  "papers": [
   {
    "pmid": "42343137",
    "title": "An ECG biomarker for sudden cardiac death discovered with deep learning.",
    "authors": "Obermeyer Z, Schubert A, Ross J et al.",
    "journal": "Nature",
    "year": "2026",
    "doi": "10.1038/s41586-026-10674-6",
    "abstract": "Sudden cardiac death is, in theory, preventable with defibrillators. But every year, many patients die without defibrillators because doctors fail to predict their risk1. The only predictive biomarker in wide use, cardiac left ventricular ejection fraction (LVEF), misses most sudden cardiac deaths2, and flags many low-risk patients for futile defibrillators that never fire3,4. Here we apply deep learning to a dataset linking all electrocardiograms (ECGs) in a Swedish region to death certificates. The resulting model isolates a high-risk group (2.2% of the sample) with a 7.0% annual rate of sudden cardiac death, higher than those with reduced LVEF (1.9% of the sample; 4.6% annual rate). Notably, 86.1% of the model's high-risk patients were not flagged by LVEF. High-risk ECG patients with defibrillators implanted were 54.4% less likely to die than expected, suggesting a mortality benefit. We externally validate the model in a US health system, in which it predicts ventricular arrhythmias that cause sudden death; and a Taiwanese hospital registry, in which it specifically predicts future arrhythmic cardiac arrests. To visualize the waveform morphology 'discovered' by the predictive model, we pair it with a generative model of the ECG waveform. Together, they reveal a biomarker that is easily visible and robustly predicts sudden cardiac death, but has not to our knowledge been previously described. Tying the biomarker's shape to electrophysiological first principles, we form and preliminarily test a new hypothesis on the mechanism of sudden cardiac death."
   },
   {
    "pmid": "42284188",
    "title": "Building Intelligent ECG.",
    "authors": "Mertz L",
    "journal": "IEEE Pulse",
    "year": "2026",
    "doi": "10.1109/MPULS.2026.3677948",
    "abstract": "New technology by HeartSciences Inc. is using signal processing and a cloud platform driven by artificial intelligence to gather frequency and energy data in electrocardiogram signals; retrieve information beyond visible in a standard ECG; and identify early signs of heart disease in an easy-to-read format. The technology includes the MyoVista Insights platform and the MyoVista wavECG device."
   },
   {
    "pmid": "41113504",
    "title": "ECG-FM: an open electrocardiogram foundation model.",
    "authors": "McKeen K, Masood S, Toma A et al.",
    "journal": "JAMIA Open",
    "year": "2025",
    "doi": "10.1093/jamiaopen/ooaf122",
    "abstract": "OBJECTIVES: To develop ECG-FM, an open-weight foundation model for electrocardiogram (ECG) analysis, rigorously evaluate its performance on clinically salient tasks, and openly release it alongside a public benchmark. MATERIALS AND METHODS: In a study using 1.5 million 12-lead ECGs, we present ECG-FM, a transformer-based foundation model pretrained with hybrid self-supervision that combines masked reconstruction and contrastive learning with ECG-specific augmentation. Downstream, we evaluate multi-label ECG interpretation and prediction of reduced left ventricular ejection fraction (LVEF), introducing an openly available benchmark on the MIMIC-IV-ECG dataset. We assess ECG-FM's capabilities through data scaling experiments, latent-space structure analysis, and attention-based saliency. RESULTS: Finetuned ECG-FM models outperform task-specific baselines in the small-to-medium-scale data regime, exhibit strong label efficiency and cross-dataset generalizability, and achieve high AUROC on salient labels, including atrial fibrillation (0.996) and LVEF ≤ 40 % (0.929). The pretrained encoder showcases competitive linear probing performance, with functionally discriminative embeddings. DISCUSSION: Findings indicate that ECG-FM is generalizable, label-efficient, and discriminative for screening, risk stratification, and monitoring. Its representations capture low-level morphology and high-order cardiac semantics, and the pretrained encoder serves as a robust feature-set generator. This work mitigates reliance on large labeled datasets, reduces compute and data requirements, and lowers barriers to reproducibility and cross-study comparison. CONCLUSION: ECG-FM is an open, rigorously validated ECG foundation model intended to accelerate transparent, comparable research in the ECG analysis subfield. It is designed for rapid integration and evaluation, especially for delivering practical gains in low-label settings. We release our code, model weights, tutorials, and benchmark at https://github.com/bowang-lab/ECG-FM/."
   },
   {
    "pmid": "40670798",
    "title": "Detecting structural heart disease from electrocardiograms using AI.",
    "authors": "Poterucha TJ, Jing L, Ricart RP et al.",
    "journal": "Nature",
    "year": "2025",
    "doi": "10.1038/s41586-025-09227-0",
    "abstract": "Early detection of structural heart disease is critical to improving outcomes, but widespread screening remains limited by the cost and accessibility of imaging tools such as echocardiography1,2. Recent advances in machine learning applied to heart rhythm recordings have shown promise in identifying disease3,4, although previous work has been limited by development in narrow populations or targeting only select heart conditions5. Here we introduce a deep learning model, EchoNext, trained on more than 1 million heart rhythm and imaging records across a large and diverse health system to detect many forms of structural heart disease. The model demonstrated high diagnostic accuracy in internal and external validation, outperforming cardiologists in a controlled evaluation and showing consistent performance across different care settings and racial and/or ethnic groups. The models were prospectively evaluated in a clinical trial of patients without previous cardiac imaging, successfully identifying previously undiagnosed heart disease. These findings support the potential of artificial intelligence to expand access to heart disease screening at scale. To enable further development and transparency, we have publicly released model weights and a large, annotated dataset linking heart rhythm data to imaging-based diagnoses."
   },
   {
    "pmid": "41158088",
    "title": "AI-Enabled ECG Analysis Improves Diagnostic Accuracy and Reduces False STEMI Activations: A Multicenter U.S. Registry.",
    "authors": "Herman R, Mumma BE, Hoyne JD et al.",
    "journal": "JACC Cardiovasc Interv",
    "year": "2026",
    "doi": "10.1016/j.jcin.2025.10.018",
    "abstract": "BACKGROUND: Timely reperfusion is critical in reducing mortality in ST-segment elevation myocardial infarction (STEMI). Although electrocardiography-guided cardiac catheterization laboratory (CCL) activation on the basis of first medical contact recognition improves system-level response, diagnostic uncertainty, particularly in atypical presentations, contributes to false positive activations (FPAs) and reperfusion delays. OBJECTIVES: The aim of this study was to evaluate the diagnostic performance and operational impact of artificial intelligence (AI)-based electrocardiographic (ECG) analysis in real-world STEMI triage across a multicenter U.S. registry. METHODS: A total of 1,032 patients with suspected STEMI who triggered emergent CCL activation at 3 geographically diverse percutaneous coronary intervention centers (January 2020 to May 2024) were retrospectively analyzed. Index electrocardiograms underwent standard triage and blinded retrospective AI ECG analysis (Queen of Hearts, PMcardio) trained to detect acute coronary occlusion and benign mimics. The reference standard was an angiographically confirmed culprit lesion with positive enzymes. Diagnostic accuracy, subgroup analyses, and FPA reclassification were compared. RESULTS: Of 1,032 emergent CCL activations, 601 (58.2%) had confirmed STEMI. The AI ECG model outperformed standard triage, demonstrating higher index ECG sensitivity (553 of 601 [92.0%; 95% CI: 89.7%-94.1%] vs 427 of 601 [71.0%; 95% CI: 67.4%-74.6%]), reducing FPA rates (34 of 431 [7.9%; 95% CI: 6.4%-9.6%] vs 180 of 431 [41.8%; 95% CI: 38.9%-44.7%]), and improving specificity (431 of 531 [81.0%; 95% CI: 77.2%-84.5%] vs 154 of 531 [29.0%; 95% CI: 24.8%-33.4%]) (P < 0.001 for all). The AI ECG model's area under the receiver-operating characteristic curve was 0.94 (95% CI: 0.92-0.95), maintaining consistent performance across clinically challenging subgroups (eg, atrial fibrillation, bundle branch block, STEMI equivalents). The AI ECG model reclassified 277 of 306 (91%) biomarker-negative FPAs correctly. CONCLUSIONS: AI-based ECG analysis significantly improved STEMI detection, reduced FPAs, and enhanced the recognition of nonconventional presentations. This supports integration of AI-based ECG analysis into acute chest pain pathways."
   }
  ],
  "startups": [
   {
    "name": "AliveCor",
    "url": "https://www.alivecor.com",
    "founders": "David Albert, Bruce Satchwell, Kim Barnett",
    "investment": "~$108.5M disclosed through Series E (2020); Series F led by GE Healthcare (2022, undisclosed)",
    "summary": "Consumer and clinical ECG devices (KardiaMobile 6L, portable Kardia 12L) with AI arrhythmia determinations for remote heart-rhythm monitoring."
   },
   {
    "name": "Anumana",
    "url": "https://www.anumana.ai",
    "founders": "Founded by nference and Mayo Clinic",
    "investment": "Undisclosed funding from Boston Scientific, Matrix Capital, Mayo Clinic endowment, NTT VC (Apr 2025)",
    "summary": "FDA-cleared ECG-AI that detects low ejection fraction from a standard 10-second 12-lead ECG, plus an ECG-AI algorithm for cardiac amyloidosis."
   },
   {
    "name": "Eko Health",
    "url": "https://www.ekohealth.com",
    "founders": "Connor Landgraf",
    "investment": "$165M total (Series D, 2024)",
    "summary": "AI digital stethoscopes that record 3-lead ECG and heart sounds, with FDA-cleared algorithms that flag structural murmurs, AFib and low ejection fraction at the point of care."
   },
   {
    "name": "Powerful Medical (PMcardio)",
    "url": "https://www.powerfulmedical.com",
    "founders": "Martin Herman, Robert Herman, Felix Bauer, Viktor Jurasek, Simon Rovder, Timotej Palus",
    "investment": "EUR 1.2M pre-seed (2020), EUR 6.2M seed (2022), $5M+ from clinician investors; EUR 40M non-dilutive EU IPCEI grant (2025)",
    "summary": "PMcardio reads photos of 12-lead ECGs and reports on 50+ findings. Its Queen of Hearts model has FDA De Novo authorization for detecting acute STEMI and STEMI equivalents."
   },
   {
    "name": "Idoven",
    "url": "https://www.idoven.ai",
    "founders": "Manuel Marina-Breysse",
    "investment": "EUR 18.5M Series A co-led by Insight Partners & Northzone (2022), plus EUR 2M seed and EUR 6.5M EIC (2021)",
    "summary": "Willem AI-ECG platform for cardiac diagnosis, CE-marked for detecting heart failure and ATTR cardiac amyloidosis. It is used in screening programs and by life-science partners."
   },
   {
    "name": "iRhythm Technologies",
    "url": "https://www.irhythmtech.com",
    "founders": "Uday Kumar",
    "investment": "Public (NASDAQ: IRTC); acquired VitalConnect for ~$287M (2026)",
    "summary": "Zio wearable ECG patches with deep-learning arrhythmia analysis trained on millions of recordings, the leading long-term ambulatory ECG monitoring service in the US."
   },
   {
    "name": "Cardiologs",
    "url": "https://www.philips.co.uk/healthcare/ambulatory-monitoring-and-diagnostics/ecg-monitoring/cardiologs-ecg-analysis",
    "founders": "Yann Fleureau",
    "investment": "Acquired by Philips (2021); $25M+ raised before (Series A led by Alven, 2020)",
    "summary": "FDA-cleared, cloud-based AI ECG analysis that detects atrial fibrillation and other arrhythmias from Holter, patch and other recorders. It is now part of Philips' ambulatory monitoring and diagnostics business."
   },
   {
    "name": "HeartBeam",
    "url": "https://www.heartbeam.com",
    "founders": "Branislav Vajdic",
    "investment": "Public (NASDAQ: BEAT)",
    "summary": "Credit-card-sized cable-free device that records a 3D vector ECG and synthesizes a 12-lead ECG at home, with AI aimed at detecting heart attacks and arrhythmias outside the hospital."
   },
   {
    "name": "Vektor Medical",
    "url": "https://www.vektormedical.com",
    "founders": "Chris Villongco, David Krummen, Gordon Ho, Andrew McCulloch",
    "investment": "$16M Series A (2024)",
    "summary": "vMap analyzes a standard 12-lead ECG with AI to locate the source of arrhythmias such as AF and VT across both heart chambers before ablation. It is FDA-cleared and CE-marked."
   },
   {
    "name": "Tricog Health",
    "url": "https://www.tricog.com",
    "founders": "Charit Bhograj, Zainul Charbiwala, Udayan Dasgupta",
    "investment": "$8.5M Series B2 from Omron and Sony Innovation Fund (2023); $10.5M Series B (2020)",
    "summary": "InstaECG is an AI-aided ECG interpretation service with 6,000+ active users, used in clinics and state heart-attack programmes across India, Asia and Africa."
   }
  ]
 },
 {
  "id": "surgical-planning",
  "label": "Surgical planning",
  "quad": "safe",
  "x": 66,
  "y": 29,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (\"preoperative planning\"[ti] OR \"surgical planning\"[ti] OR \"virtual surgical planning\"[ti] OR \"pre-operative planning\"[ti])",
  "papers": [
   {
    "pmid": "39577649",
    "title": "Machine Learning Algorithms for Neurosurgical Preoperative Planning: A Scoping Review.",
    "authors": "Bocanegra-Becerra JE, Neves Ferreira JS, Simoni G et al.",
    "journal": "World Neurosurg",
    "year": "2025",
    "doi": "10.1016/j.wneu.2024.11.048",
    "abstract": "BACKGROUND AND OBJECTIVE: Preoperative neurosurgical planning is an important step in avoiding surgical complications, reducing morbidity, and improving patient safety. The incursion of machine learning (ML) in this domain has recently gained attention, given the notable advantages in processing large datasets and potentially generating efficient and accurate algorithms in patient care. We explored the evolving applications of ML algorithms in the preoperative planning of brain and spine surgery. METHODS: In accordance with the Arksey and O'Malley framework, a scoping review was conducted using 3 databases (PubMed, Embase, and Web of Science). Articles that described the use of ML for preoperative planning in brain and spine surgery were included. Relevant data were collected regarding the neurosurgical field of application, patient baseline features, disease description, type of ML technology, study's aim, preoperative ML algorithm description, and advantages and limitations of ML algorithms. RESULTS: Our search strategy yielded 7407 articles, of which 8 studies (5 retrospective, 2 prospective, and 1 experimental) satisfied the inclusion criteria. Clinical information from 518 patients (62.7% female; mean age: 44.8 years) was used for generating ML algorithms, including convolutional neural networks (14.3%), logistic regression (14.3%), and random forest (14.3%), among others. Neurosurgical fields of applications included functional neurosurgery (37.5%), tumor surgery (37.5%), and spine surgery (25%). The main advantages of ML included automated processing of clinical and imaging information, selection of an individualized patient surgical approach, and data-driven support for treatment decision-making. All studies reported technical limitations, such as long processing time, algorithmic bias, limited generalizability, and the need for database updating and maintenance. CONCLUSIONS: ML algorithms for preoperative neurosurgical planning are being developed for efficient, automated, and safe treatment decision-making. However, future studies are necessary to validate their objective performance across diverse clinical scenarios. Enhancing the robustness, transparency, and understanding of ML applications will be crucial for their successful integration into neurosurgical practice."
   },
   {
    "pmid": "40402815",
    "title": "Advances in virtual surgical planning for free tissue transfer.",
    "authors": "Hansen EE, Sethi RKV",
    "journal": "Curr Opin Otolaryngol Head Neck Surg",
    "year": "2025",
    "doi": "10.1097/MOO.0000000000001059",
    "abstract": "PURPOSE OF REVIEW: This review seeks to describe the current state of virtual surgical planning (VSP) for head and neck free flap reconstruction, highlighting recent advancements, future directions, and outstanding limitations. RECENT FINDINGS: Three-dimensional (3D)-printed plates have been shown to confer increased accuracy and lower fracture rate compared to hand-bent plates. Efforts are underway to optimize plate design for load bearing and dental rehabilitation. Preclinical work is investigating bioresorbable plate materials and 3D-bioprinting of composite materials using stem cell and tissue engineering technology. Advances in imaging and artificial intelligence may improve reconstructive planning. Use of robots and augmented reality may increase precision and intraoperative flexibility in the future. Cost of VSP remains a concern, but has shown to be offset by decreased operative time and in-house VSP, and will likely continue to fall as use of VSP increases. While numerous advantages have been shown for VSP, few studies have investigated correlation of VSP to patient-reported outcomes, which is an increasingly important metric. SUMMARY: In addition to increasing accuracy, decreasing operative time, and facilitating complex reconstructions, VSP has the potential to harness advancements in reconstructive materials, imaging, and artificial intelligence to advance free flap reconstruction and improve patient outcomes."
   },
   {
    "pmid": "41678069",
    "title": "Artificial intelligence in surgical planning and outcome prediction for obstructive sleep apnea: emerging hype or the future standard?",
    "authors": "Chowdhury R, Hussain S, Semsar-Kazerooni K et al.",
    "journal": "J Clin Sleep Med",
    "year": "2025",
    "doi": "10.1007/s44470-025-00018-y",
    "abstract": "STUDY OBJECTIVES: To evaluate the emerging role of artificial intelligence (AI) in diagnosis, risk stratification, and adult surgical planning for patients with obstructive sleep apnea (OSA), and to assess its potential clinical value and limitations. METHODS: A narrative literature review was conducted A targeted systematic search elements to synthesize recent developments in AI applications across the OSA care continuum. Studies were selected based on relevance to diagnostic accuracy, wearable and home-based sleep monitoring, outcome prediction, and integration into surgical workflows. Special attention was given to evidence involving drug-induced sleep endoscopy, predictive modeling for surgical response, and AI-driven tools validated in real-world or telehealth settings. RESULTS: AI-powered models demonstrated high concordance with manual scoring of in-laboratory sleep studies, improved accuracy in event detection using wearable data, and effective classification of OSA severity from reduced physiological signals. Predictive algorithms integrating clinical and imaging data enhanced risk stratification and surgical candidate selection. In particular, deep learning models outperformed traditional clinical predictors in forecasting responses to hypoglossal nerve stimulation. However, variability in data quality, lack of pediatric-specific validation, and concerns regarding algorithm bias and transparency remain significant barriers. We emphasize drug-induced sleep endoscopy (DISE) analytics and hypoglossal nerve stimulation (HNS)/MMA outcome prediction, presenting diagnostic AI only insofar as it feeds pre-operative decision support. CONCLUSIONS: Artificial intelligence offers powerful tools to support individualized, efficient, and scalable OSA management. Its integration into clinical pathways could optimize diagnosis and treatment decision-making, especially in surgical contexts. Clinical translation will depend on external/temporal validation, calibrated probability outputs, decision-curve/net-benefit, and prospective decision-impact (target selection change, OR time, postoperative outcomes), with equity audits across subgroups. Future efforts should prioritize robust validation, interpretability, and equitable deployment to ensure safe and effective implementation. CURRENT KNOWLEDGE/STUDY RATIONALE: Obstructive sleep apnea (OSA) is a prevalent condition with significant diagnostic and treatment limitations, particularly in access to polysomnography and adherence to continuous positive airway pressure (CPAP). Emerging applications of artificial intelligence (AI) offer potential to enhance diagnostic accuracy, streamline triaging, and personalize surgical planning. STUDY IMPACT: This review synthesizes recent advances in AI-driven tools for sleep staging, wearable monitoring, risk stratification, and prediction of surgical outcomes such as hypoglossal nerve stimulation (HNS) success. By highlighting clinically validated models and outlining implementation challenges, this study supports the integration of AI into OSA care pathways to improve efficiency, equity, and patient-centered decision-making."
   },
   {
    "pmid": "42918669",
    "title": "Artificial Intelligence and Virtual Surgical Planning in Oral and Maxillofacial Surgery.",
    "authors": "Witjes MJH, Kraeima J",
    "journal": "Oral Maxillofac Surg Clin North Am",
    "year": "2027",
    "doi": "10.1016/j.coms.2026.09.003",
    "abstract": "Virtual surgical planning (VSP) has transformed oral and maxillofacial surgery (OMFS) by enabling patient-specific planning and execution of complex procedures using patient-specific surgical guides and implants. Three-dimensional computer-aided design and manufacturing have advanced the field from traditional model surgery to fully digital workflows. These technologies have significantly improved outcomes across a wide range of procedures, including orthognathic surgery, maxillofacial reconstructive surgery, temporomandibular joint surgery, trauma management, and implantology. This article reviews the historical evolution of VSP in OMFS, current major clinical applications, developments in artificial intelligence, and the limitations and future directions of virtual surgical workflows."
   },
   {
    "pmid": "39586571",
    "title": "The Evolution of Virtual Surgical Planning in Craniomaxillofacial Surgery: A Comprehensive Review.",
    "authors": "Joachim MV, Miloro M",
    "journal": "J Oral Maxillofac Surg",
    "year": "2025",
    "doi": "10.1016/j.joms.2024.11.001",
    "abstract": "PURPOSE: Virtual surgical planning (VSP) has significantly transformed craniomaxillofacial surgery over the past 2 decades, leading to diverse applications and improved surgical outcomes. However, variations in technological approaches, clinical outcomes, and economic implications persist. This review aims to comprehensively examine the evolution of VSP in craniomaxillofacial surgery, assess its impact on surgical precision and patient outcomes, and identify current trends and future directions. A synthesis of current knowledge is essential to establish evidence-based guidelines for VSP implementation and optimize patient care in this rapidly advancing field. METHODS: A systematic literature search was conducted in PubMed, Embase, and IEEE Xplore databases from their inception to September 2024. Search terms included combinations of \"virtual surgical planning\" OR \"computer-assisted surgery\" AND \"craniomaxillofacial\" OR \"maxillofacial\" OR \"craniofacial\" AND \"evolution\" OR \"development\" OR \"advancement\". From 540 initially identified articles, studies focusing on VSP in craniomaxillofacial surgery that reported technological advancements, surgical outcomes, or precision metrics were included. Eligible studies comprised case series with 5 or more subjects, comparative studies, and validation studies. Data extraction included study characteristics, technology details, surgical applications, outcome measures, and economic factors. Quality assessment was performed using appropriate tools based on study design. RESULTS: Out of 540 articles, 36 studies spanning from 1999 to 2024 met the inclusion criteria. The evolution of VSP was categorized into 3 phases: early foundations (1999 to 2004), expansion of applications and improved accuracy (2005 to 2014), and advanced integration with emerging technologies (2015 to 2024). Orthognathic surgery was the commonest application (52.8% of studies), followed by tumor resection and reconstruction (22.2%). Studies consistently demonstrated smaller linear discrepancies between planned and actual outcomes with VSP compared to conventional methods (VSP: 0.04 to 0.25 mm vs conventional: 0.29 to 1.33 mm). Recent advancements include the integration of artificial intelligence, mixed reality, and robotic systems, enhancing both preoperative planning and intraoperative guidance. CONCLUSION: VSP has considerably evolved in craniomaxillofacial surgery, improving accuracy as demonstrated by reduced linear discrepancies between planned and actual outcomes across various procedures. While promising, challenges remain, including the need for standardization, comprehensive cost-effectiveness analyses, and long-term outcome studies."
   }
  ],
  "startups": [
   {
    "name": "Materialise",
    "url": "https://www.materialise.com",
    "founders": "Wilfried Vancraen, Hilde Ingelaere",
    "investment": "Public (NASDAQ: MTLS)",
    "summary": "Mimics turns CT and MRI scans into 3D anatomical models for virtual surgical planning, alongside patient-specific 3D-printed models and guides. Materialise is a long-standing leader in the field."
   },
   {
    "name": "Brainlab",
    "url": "https://www.brainlab.com",
    "founders": "Stefan Vilsmeier",
    "investment": "Privately held (German SE)",
    "summary": "Incumbent in planning and navigation software (Elements cranial, spine, CMF and radiosurgery planning; orthopedic templating) linked to intraoperative navigation and imaging."
   },
   {
    "name": "Axial3D",
    "url": "https://axial3d.com",
    "founders": "Daniel Crawford",
    "investment": "$18.2M round (Dec 2024) incl. $10M from 57 Stars; earlier $3M round (2021)",
    "summary": "Automated AI segmentation that turns medical scans into patient-specific 3D models and planning tools for hospitals and medtech companies. Its INSIGHT product has an FDA-authorized PCCP."
   },
   {
    "name": "Ceevra",
    "url": "https://ceevra.com",
    "founders": "n/a",
    "investment": "n/a",
    "summary": "FDA-cleared machine learning and computer vision create interactive 3D models from CT and MRI scans for thoracic, urologic, HPB and gynecologic surgery. The models can be viewed on phones, tablets and surgical robot consoles."
   },
   {
    "name": "Visible Patient",
    "url": "https://www.visiblepatient.com",
    "founders": "n/a",
    "investment": "n/a",
    "summary": "Spun out of IRCAD in 2013, it runs an online lab that builds 3D models from medical images for pre-operative planning. Its software is approved as a medical device in 30 countries."
   },
   {
    "name": "PeekMed",
    "url": "https://www.peekmed.com",
    "founders": "João Pedro Ribeiro, Sara Silva, Jaime Campos",
    "investment": "EUR 3M (~$3.7M) Series A led by Grosvenor House of Investments & Portugal Ventures (2021)",
    "summary": "AI-based 2D/3D pre-operative planning for orthopedic surgery that segments images, takes measurements and templates implants for surgeons, hospitals and implant makers."
   },
   {
    "name": "Formus Labs",
    "url": "https://www.formus.com",
    "founders": "Ju Zhang",
    "investment": "US$5M Series A (2022); global distribution partnership with Zimmer Biomet",
    "summary": "Auckland Bioengineering Institute spin-out whose AI and biomechanics platform turns CT scans into personalized 3D hip and knee replacement plans in under an hour."
   },
   {
    "name": "Medivis",
    "url": "https://www.medivis.com",
    "founders": "Osamah Choudhry, Christopher Morley",
    "investment": "$25M total ($20M Series A led by Thrive Capital, 2023)",
    "summary": "Medivis Studio segments imaging into 3D plans, and its FDA-cleared augmented-reality cranial and spine navigation overlays the plan on the patient in the OR."
   },
   {
    "name": "Cydar Medical",
    "url": "https://www.cydarmedical.com",
    "founders": "n/a",
    "investment": "EUR 10.5M (GBP 9.3M) Series A led by Pembroke VCT (2023)",
    "summary": "Cydar EV Maps uses AI and cloud computing to build 3D vascular maps from pre-op CT for endovascular planning, then overlays them on live fluoroscopy during the procedure."
   },
   {
    "name": "Sim&Cure",
    "url": "https://sim-and-cure.com",
    "founders": "Mathieu Sanchez",
    "investment": "EUR 10M round from Elaia, IT Translation and others (Dec 2025)",
    "summary": "Sim&Size simulation software builds patient-specific 3D models of brain aneurysms to plan device sizing and placement before neurovascular procedures. It partners with Siemens Healthineers."
   }
  ]
 },
 {
  "id": "scheduling",
  "label": "Patient scheduling",
  "quad": "safe",
  "x": 58,
  "y": 18,
  "query": "(\"artificial intelligence\"[tiab] OR \"machine learning\"[tiab] OR \"deep learning\"[tiab] OR \"large language model*\"[tiab] OR \"AI\"[ti]) AND (scheduling[ti] OR \"no-show*\"[ti] OR \"missed appointment*\"[ti] OR \"appointment*\"[ti]) AND (patient*[tiab] OR outpatient*[tiab] OR clinic*[tiab])",
  "papers": [
   {
    "pmid": "40044181",
    "title": "Patterns in GP appointment systems: a cluster analysis of 3480 English practices.",
    "authors": "Scuffell J, Durbaba S",
    "journal": "Br J Gen Pract",
    "year": "2025",
    "doi": "10.3399/BJGP.2024.0556",
    "abstract": "BACKGROUND: In response to increasing demand for appointments, UK general practices have adopted a range of appointment systems. These systems vary widely in implementation. These changes have not yet been clearly described. AIM: To characterise patterns of primary care delivery in English general practices. DESIGN AND SETTING: Cross-sectional study using NHS Appointments in General Practice data from 3480 English GP practices, totalling 56 million appointments between August and October 2023. METHOD: Twelve measures associated with consultation modality, waiting time, clinician type, and triage use were derived. Practices with similar characteristics for those 12 variables were clustered together using an ensemble machine learning approach. Clustering was validated using December 2023 data. The characteristics of each practice grouping were described using 2021 Census and NHS workforce data. RESULTS: Two main models of care emerged. 'Routine care' practices (n = 2286) tended towards face-to-face appointments, often delivered by non-GPs with longer wait times. 'Same-day care' (n = 1194) practices, a third of practices, were more likely to use telephone consultations, deliver care with GPs, and provide same-day appointments. Compared with 'routine care' practices, 'same-day care' practices were more likely to be in urban areas, had younger populations (mean age 40 years versus 41 years) and employed fewer patient-facing staff in extended roles (all clinical staff except doctors and nurses) (2.0 versus 2.5 full-time equivalents per 10 000 patients registered). CONCLUSION: This study identified two dominant models of primary care delivery in England, reflecting differing approaches to managing patient access. These differences could have an impact on continuity of care and equity of access to primary care."
   },
   {
    "pmid": "40538469",
    "title": "Artificial intelligence machine learning-driven outpatient appointment management: A qualitative study on acceptability.",
    "authors": "Wood KV, Frings D, Flood C et al.",
    "journal": "Digit Health",
    "year": "2025",
    "doi": "10.1177/20552076251321016",
    "abstract": "INTRODUCTION: Managing outpatient appointments is challenging, with missed appointments wasting capacity. Artificial Intelligence (AI) machine learning-driven automated reminders offer a solution, but their success relies on patient and staff engagement, highlighting the need for impact assessment. OBJECTIVE: To investigate the acceptability of AI machine learning-driven appointment management for patients and staff, identifying barriers and facilitators. METHODS: Semi-structured interviews with seven staff and twelve patients. Despite scheduling efforts and incentives, practical constraints limited the sample size and generalizability. Interviews were analysed separately using Thematic Analysis, with one researcher coding and categorizing data, followed by discussions to refine themes and validate quotes. RESULTS: Five themes emerged. Patients: ethical concerns, AI understanding, reminder efficacy, user satisfaction, and usability. Staff: AI understanding and hesitancy, barriers and drivers, technology experiences, appointment management, and sustainability. Barriers included privacy concerns, limited interactivity, fragmented integration, and operational challenges. Facilitators were perceived prediction accuracy and reminder usefulness. Patients valued usability, convenience, and reminders but sought better interactivity and integration. Staff emphasized ethics, operations, and sustainability, with motivation linked to reduced DNAs. Both valued accuracy and reliability, highlighting the need for tailored strategies. CONCLUSIONS: This study explores patient and staff perceptions of AI in NHS appointment management. Despite high trust in data security, privacy concerns, inefficiencies, and limited interactivity hinder adoption. Accuracy and convenience drive engagement. Findings highlight the need for better integration, clarity, interactivity, and accessibility to enhance user experience and AI adoption in healthcare."
   },
   {
    "pmid": "40117042",
    "title": "Innovative Technologies for Smarter and Efficient Operating Room Scheduling.",
    "authors": "Bellini V, Domenichetti T, Bignami EG",
    "journal": "J Med Syst",
    "year": "2025",
    "doi": "10.1007/s10916-025-02168-1",
    "abstract": "An optimized scheduling system for surgical procedures is considered fundamental for maximizing hospital resource utilization and improving patient outcomes. The integration of Artificial Intelligence (AI) tools and New Technologies is paramount in this project to enable personalized patient care and optimize perioperative clinical pathways. We read with interest the manuscript by Parks et al., which developed a predictive model of surgical case durations. The model appears to adopt a pragmatic approach by analyzing tangible variables and undergoing validation across various types of surgical procedures, which suggests potential avenues for enhancing efficiency and sustainability in healthcare practices. However, we have some observations, particularly regarding the feasibility and practical implementation of the proposed model. A key limitation of the model is the precise definition of surgical duration, which requires further specification. To effectively translate the model into a practical scheduling approach, it is essential to consider total Operating Room (OR) occupancy time as a critical determinant of surgical planning and resource allocation. This includes not only the actual procedural time but also preoperative preparation, anesthesia induction and recovery, cleaning, and material restocking, all of which significantly impact overall scheduling efficiency. Another critical aspect concerns the quality and reliability of the input data, which is fundamental for ensuring the accuracy and effectiveness of the model. Furthermore, the adoption of new technologies should be regarded not merely as an innovation but as a means to develop high-performance, efficient tools that enhance current clinical practice. In this context, machine learning models should not only serve as analytical instruments but also as actionable tools, enabling the transition from predictive insights to strategic planning and optimized scheduling, ultimately improving decision-making and resource allocation. While making accurate predictions is a good starting point, maintaining an active AI model requires investment in resources, such as an increase in the number of surgical cases compared to the current organizational system. It may be beneficial to consider the creation of a multidisciplinary group that could promote the integration of AI with other emerging technologies."
   },
   {
    "pmid": "39935008",
    "title": "Enhancing Surgery Scheduling in Health Care Settings With Metaheuristic Optimization Models: Algorithm Validation Study.",
    "authors": "Lopes J, Guimarães T, Duarte J et al.",
    "journal": "JMIR Med Inform",
    "year": "2025",
    "doi": "10.2196/57231",
    "abstract": "BACKGROUND: Health care is facing many challenges. The recent pandemic has caused a global reflection on how clinical and organizational processes should be organized, which requires the optimization of decision-making among managers and health care professionals to deliver care that is increasingly patient-centered. The efficiency of surgical scheduling is particularly critical, as it affects waiting list management and is susceptible to suboptimal decisions due to its complexity and constraints. OBJECTIVE: In this study, in collaboration with one of the leading hospitals in Portugal, Centro Hospitalar e Universitário de Santo António (CHUdSA), a heuristic approach is proposed to optimize the management of the surgical center. METHODS: CHUdSA's surgical scheduling process was analyzed over a specific period. By testing an optimization approach, the research team was able to prove the potential of artificial intelligence (AI)-based heuristic models in minimizing scheduling penalties-the financial costs incurred by procedures that were not scheduled on time. RESULTS: The application of this approach demonstrated potential for significant improvements in scheduling efficiency. Notably, the implementation of the hill climbing (HC) and simulated annealing (SA) algorithms stood out in this implementation and minimized the scheduling penalty, scheduling 96.7% (415/429) and 84.4% (362/429) of surgeries, respectively. For the HC algorithm, the penalty score was 0 in the urology, obesity, and pediatric plastic surgery medical specialties. For the SA algorithm, the penalty score was 5100 in urology, 1240 in obesity, and 30 in pediatric plastic surgery. Together, this highlighted the ability of AI-heuristics to optimize the efficiency of this process and allowed for the scheduling of surgeries at closer dates compared to the manual method used by hospital professionals. CONCLUSIONS: Integrating these solutions into the surgical scheduling process increases efficiency and reduces costs. The practical implications are significant. By implementing these AI-driven strategies, hospitals can minimize patient wait times, maximize resource use, and enhance surgical outcomes through improved planning. This development highlights how AI algorithms can effectively adapt to changing health care environments, having a transformative impact."
   },
   {
    "pmid": "40277144",
    "title": "A Novel Natural Language Processing Model for Triaging Head and Neck Patient Appointments.",
    "authors": "Seo S, Ding AS, Ahmad SA et al.",
    "journal": "Otolaryngol Head Neck Surg",
    "year": "2025",
    "doi": "10.1002/ohn.1244",
    "abstract": "OBJECTIVE: Inaccurate patient triage contributes to suboptimal clinical capacity management and delays in patient care, which in cancer patients may significantly increase morbidity and mortality. We developed a natural language processing (NLP) model as an adjunctive tool for head and neck (H&N) patient triage workflows. This study assesses the model's ability to categorize and triage patient appointments based on available documentation. STUDY DESIGN: A retrospective cohort study. SETTING: An academic institution. METHODS: A total of 83 new patients seeing an H&N surgeon from January to April 2024 with at least 1 referral record (clinic note, imaging, or pathology report) available were included in this study. Referral clinic, imaging, and pathology reports were entered into the NLP model to predict pathology type (non-endocrine H&N neoplasm, thyroid, parathyroid, and benign lesions), malignancy risk, and appointment urgency. The gold standard was the final diagnosis from pathology reports or surgeons' clinic notes. RESULTS: The NLP model achieved an accuracy of 81.9% for pathology type and 86.8% for urgency level. Sensitivity was high for non-endocrine H&N neoplasms (88.9%), thyroid pathology (88.9%), and parathyroid pathology (100%), although lower for benign lesions (67.9%). Specificity was 86.8% for non-endocrine H&N neoplasms, 91.9% for thyroid pathology, 97.6% for parathyroid pathology, and 96.4% for benign lesions. Prediction of appointment urgency achieved a Matthews correlation coefficient of 0.698, reflecting strong predictive performance. CONCLUSION: This novel NLP model demonstrated robust performance characteristics for predicting H&N diagnoses based on referring documents and excelled at identifying patients requiring urgent care based on malignancy risk. This tool may help H&N practice coordinators screen referrals, potentially optimizing patient care."
   }
  ],
  "startups": [
   {
    "name": "Assort Health",
    "url": "https://www.assorthealth.com",
    "founders": "Jon Wang, Jeffery Liu",
    "investment": "$222M total incl. $120M Series C (Jun 2026); investors incl. Chemistry, Menlo, Lightspeed, First Round",
    "summary": "AI voice agents for patient access that answer calls, book appointments, run outbound outreach, convert referrals, complete intake and collect payments. They integrate with 15+ EHR and practice-management systems."
   },
   {
    "name": "Hyro",
    "url": "https://www.hyro.ai",
    "founders": "Israel Krush, Rom Cohen",
    "investment": "$95M total ($45M growth round led by Healthier Capital, 2025)",
    "summary": "Conversational AI for health systems that handles call-center and web interactions such as scheduling, prescription refills and provider search."
   },
   {
    "name": "Notable",
    "url": "https://www.notablehealth.com",
    "founders": "Pranay Kapadia, Adam Ting, Justin White",
    "investment": "$100M round at $600M valuation (2021)",
    "summary": "AI agent workforce that automates patient access, scheduling, intake, contact-center work and revenue-cycle tasks across 12K+ sites."
   },
   {
    "name": "Luma Health",
    "url": "https://www.lumahealth.io",
    "founders": "Adnan Iqbal, Aditya Bansod, Tashfeen Ekram",
    "investment": "$130M Series C led by FTV Capital (2021)",
    "summary": "Patient access platform with AI voice scheduling agents, outbound no-show and cancellation recovery, waitlists, referral follow-up and reminders, working on top of the EHR."
   },
   {
    "name": "Zocdoc",
    "url": "https://www.zocdoc.com",
    "founders": "Oliver Kharraz, Nick Ganju, Cyrus Massoumi",
    "investment": "Private; valued at $2.3B (2026)",
    "summary": "Leading online doctor-booking marketplace. It launched the Zo voice AI assistant (2025) to answer scheduling calls, and its booking is embedded in AI platforms such as Gemini and Amazon Health AI."
   },
   {
    "name": "Hello Patient",
    "url": "https://www.hellopatient.com",
    "founders": "Alex Cohen",
    "investment": "$30.2M total ($22.5M Series A led by Scale Venture Partners, 2025); acquired Converse Health (2026)",
    "summary": "Conversational AI agents that answer patient phone calls and texts to book, reschedule and confirm appointments, handle intake and billing questions, and reduce front-desk load."
   },
   {
    "name": "DexCare",
    "url": "https://www.dexcare.com",
    "founders": "Derek Streat",
    "investment": "$75M Series C led by ICONIQ Growth (2023); acquired Mila Health (2026)",
    "summary": "Providence spin-out whose care-access platform matches patient demand to health-system capacity with online scheduling across service lines. With Mila Health it now adds conversational AI scheduling agents."
   },
   {
    "name": "Kyruus Health",
    "url": "https://www.kyruushealth.com",
    "founders": "Graham Gardner",
    "investment": "Acquired by RevSpring (2025)",
    "summary": "Provider search and online scheduling platform for health systems, used for consumer self-scheduling and call-center booking. It is now combined with RevSpring's payment tools."
   },
   {
    "name": "Syllable",
    "url": "https://www.syllable.ai",
    "founders": "Kobus Jooste, Guilherme Bastos, Andrew Rogers",
    "investment": "$40M Series C led by TCV (2022)",
    "summary": "AI voice and chat patient assistant for health-system call centers that automates appointment scheduling, reminders, rescheduling and routine patient requests."
   },
   {
    "name": "Tennr",
    "url": "https://www.tennr.com",
    "founders": "Trey Holterman, Diego Baugh, Tyler Johnson",
    "investment": "$101M Series C led by IVP at $605M valuation (2025)",
    "summary": "AI that reads and processes incoming faxed referrals, checks eligibility and moves referred patients to scheduled appointments, cutting referral leakage."
   }
  ]
 }
];
