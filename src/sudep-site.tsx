import type { ReactNode } from 'react';

type Locale = 'zh' | 'en';
type PageSlug = 'news' | 'about' | 'research' | 'work' | 'organizations' | 'pi';
export type ResearchTopic = 'risk' | 'mechanism' | 'monitoring' | 'prevention';

type SiteProps = { locale: Locale; page?: PageSlug };
type PaperFigure = { src: string; alt: string; caption: string };
type Milestone = { date: string; tag: string; title: string; body: string; source?: string; href?: string; figure?: string; figureAlt?: string; figureCaption?: string; figures?: PaperFigure[] };
type Organization = { name: string; meta: string; body: string; href: string; logo: string };
type ResearchReference = { title: string; authors: string; journal: string; year: string; note: string; pmid: string; doi?: string };

const piPapers: string[] = [
  "Wang S, Du J, Liu J, Hu D, Wang H, Man X, Gao L, Hu S, Meng X, Zhao H, Hu M, Yang Y, Xiong Z, Ren L. Nationwide Survey of Association Between Fever and Epileptic Seizure in CDKL5 Deficiency Disorder Revealed Therapeutic Implications. Ann Clin Transl Neurol. 2026 Aug.",
  "Zhang S, Liu X, Cui B, Xu W, Yao C, Wang B, Ren L, Lu J. Quantitative dual-tracer 18F-FDG and 18F-DPA-714 PET/MR for characterizing pathological subtypes in refractory mesial temporal lobe epilepsy. Eur J Nucl Med Mol Imaging. 2026 Aug.",
  "Cheng Y, Zheng Y, Wang W, Ai H, Wang X, Xu C, Wang X, Hu D, Wang Z, Lu R, Huang Z, Hou Y, Chen W, Ren L. Disruption of the claustrum-ACC pathway contributes to human mind blanking. Neurobiol Dis. 2026 Sep.",
  "Xu B, Wang X, Zhang X, Qiao L, Shu W, Ni D, Yan X, Ren L, Zhao G, Yu T. Long-term efficacy of subthalamic nucleus deep brain stimulation in focal motor seizures and implications for candidate selection. Neurotherapeutics. 2026 Jun.",
  "Gao L, Jia Y, Yang Y, Chen J, Ren L. Aminopyridine treatment for an adult patient of developmental and epileptic encephalopathy with a gain-of-function mutation in KCNA2. Genes Dis. 2025 Aug.",
  "Jia Y, Wang Y, Ren L. An educational figure of nystagmus. Eye (Lond). 2026 Feb.",
  "Jia Y, Wang Y, Ren L. An educational figure of external ophthalmoplegia. Eye (Lond). 2025 Dec.",
  "Wu X, Chen Y, Feng L, Han X, Han Y, Huang H, Li Q, Liu X, Ren L, Sun Y, Wang Q, Wang T, Wang X, Xiao B, Xu H, Yu P, Zhang H, Zhu G, Zhu S, Zhou D; Neurological Physician Division of Chinese Medical Doctor Association. Clinical practice guidelines for the administration of third-generation anti-seizure medications. Seizure. 2026 Jan.",
  "Wang S, Qi L, Huang X, Wu C, Du J, Xue Q, Liu J, Chen Y, Ren L. Brain Network Signature of Autoscopic Phenomena in Humans. CNS Neurosci Ther. 2025 Nov.",
  "Yan H, Gao Y, Wang X, Shu W, Ren L, Yu T. Interictal short-term high-frequency cortical stimulation modulates epileptogenic zone and distributed network. Brain Commun. 2025 Sep.",
  "Gao Y, Yan H, Wang X, Hao G, Qiao L, Shu W, Ni D, Zhao G, Ren L, Yu T. Individualized Frequency-Dependent Stimulation to the Anterior Nucleus of the Thalamus May Improve Antiepileptic Effects in Patients With Focal Epilepsy. CNS Neurosci Ther. 2025 Sep.",
  "Wang X, Ji T, Liu M, Wang X, Yang Z, Wang S, Zou L, Qin J, Ren X, Ren L, Jin L, Shi J, Peng D, Chen K, Dai J, Zhang N, Wang J, Song T, Fang F, Zhang Y, Wang Q. Effectiveness and safety of perampanel for pediatric patients with epilepsy: A real-world study from China. Pediatr Investig. 2025 Mar.",
  "Wang X, Yang H, Cheng Y, Liu S, Jin G, Qiao Z, Qi L, Wang S, Ge J, Hu D, Tang H, Gao R, Xu C, Zhang X, Wang D, Xue X, Dai A, Zhao W, Yu T, Wang Y, Si B, Zhao G, Ren L. Mapping human brain topography to heart rhythms: an SEEG study. Cardiovasc Res. 2025 Jul.",
  "Cheng Y, Wang D, Zhang X, Jin G, Wu D, Wang Q, Du J, Qi L, Xu C, Qiao Z, Wang X, Ge J, Wang S, Yan H, Wang X, Zhang H, Yu T, Wang Y, Yeh FC, Zhao G, Ren L. Structural network-specific effect of extreme capsule stimulation for drug-resistant focal epilepsy. Brain. 2025 Aug.",
  "Qiao Z, Yang Y, Chen Y, Guo L, Xue Q, Gao L, Chen J, Cui B, Liu J, Yang H, Wang X, Wang Y, Zhang H, Xu C, Lin Y, Yu T, Wang Y, Piao Y, Lu J, Ren L. Emerging translocator protein-positron emission tomographic imaging improves detection of focal cortical dysplasia. Epilepsia. 2025 Jul.",
  "Bourdillon P, Ren L, Halgren M, Paulk AC, Salami P, Ulbert I, Fabó D, King JR, Sjoberg KM, Eskandar EN, Madsen JR, Halgren E, Cash SS. Differential cortical layer engagement during seizure initiation and spread in humans. Nat Commun. 2024 Jun.",
  "Chu M, Jiang D, Li D, Yan S, Liu L, Nan H, Wang Y, Wang Y, Yue A, Ren L, Chen K, Rosa-Neto P, Lu J, Wu L. Atrophy network mapping of clinical subtypes and main symptoms in frontotemporal dementia. Brain. 2024 Sep.",
  "Wu D, Liu J, Ren L. Identification of a common brain network associated with lesional epilepsy. Acta Epileptol. 2023 Nov.",
  "Wang Q, Hu S, Qi L, Wang X, Jin G, Wu D, Wang Y, Ren L. Causal associations between sleep traits and brain structure: a bidirectional Mendelian randomization study. Behav Brain Funct. 2023 Oct.",
  "Xu C, Qi L, Wang X, Schaper FLWVJ, Wu D, Yu T, Yan X, Jin G, Wang Q, Wang X, Huang X, Wang Y, Chen Y, Liu J, Wang Y, Horn A, Fisher RS, Ren L. Functional connectomic profile correlates with effective anterior thalamic stimulation for refractory epilepsy. Brain Stimul. 2023 Sep-Oct.",
  "Wang K, Shan Y, Wei P, Ren L, Chen L, Zhu J, Zhao G. Safety and efficacy of a novel responsive neurostimulation system in China for drug-refractory focal epilepsy: The first-in-man study. Chin Med J (Engl). 2024 Jun.",
  "Wang Q, Jin G, Yu T, Bartolomei F, Ren L. Emerging personalized virtual brain models: next-generation resection neurosurgery for drug-resistant epilepsy? Acta Epileptol. 2023 Jul.",
  "Wu D, Schaper FLWVJ, Jin G, Qi L, Du J, Wang X, Wang Y, Xu C, Wang X, Yu T, Fox MD, Ren L. Human anterior thalamic stimulation evoked cortical potentials align with intrinsic functional connectivity. Neuroimage. 2023 Aug.",
  "Jiang D, Liu L, Kong Y, Chen Z, Rosa-Neto P, Chen K, Ren L, Chu M, Wu L; Frontotemporal Lobar Degeneration Neuroimaging Initiative. Regional Glymphatic Abnormality in Behavioral Variant Frontotemporal Dementia. Ann Neurol. 2023 Sep.",
  "Zhang H, Wang D, Wei P, Fan X, Yang Y, An Y, Dai Y, Feng T, Shan Y, Ren L, Zhao G. Integrative roles of human amygdala subdivisions: Insight from direct intracerebral stimulations via stereotactic EEG. Hum Brain Mapp. 2023 Jun.",
  "Li Y, Qi L, Schaper FLWVJ, Wu D, Friedrich M, Du J, Yu T, Wang Q, Wang X, Wang D, Jin G, Liu A, Fan C, Wang Y, Fox MD, Ren L. A vertigo network derived from human brain lesions and brain stimulation. Brain Commun. 2023 Mar.",
  "Yan H, Wang X, Yu T, Ni D, Qiao L, Zhang X, Xu C, Shu W, Wang Y, Ren L. The anterior nucleus of the thalamus plays a role in the epileptic network. Ann Clin Transl Neurol. 2022 Dec.",
  "Qi L, Xu C, Wang X, Du J, He Q, Wu D, Wang X, Jin G, Wang Q, Chen J, Wang D, Zhang H, Zhang X, Wei P, Shan Y, Cui Z, Wang Y, Shu Y, Zhao G, Yu T, Ren L. Intracranial direct electrical mapping reveals the functional architecture of the human basal ganglia. Commun Biol. 2022 Oct.",
  "Huang X, Chen J, Ren L. The Choreoathetotic Movement of Paroxysmal Nonkinesigenic Dyskinesia. JAMA Neurol. 2022 Oct.",
  "Jin G, Chen J, Du J, He L, Qi L, Wu D, Wang Y, Lin H, Ren L. Repetitive transcranial magnetic stimulation to treat benign epilepsy with centrotemporal spikes. Brain Stimul. 2022 May-Jun.",
  "Liu J, Zhang H, Yu T, Ren L, Ni D, Yang Q, Lu B, Zhang L, Axmacher N, Xue G. Transformative neural representations support long-term episodic memory. Sci Adv. 2021 Oct.",
  "Wu D, Yang L, Gong G, Zheng Y, Jin C, Qi L, Li Y, Wu D, Cui Z, He X, Ren L. Characterizing the hyper- and hypometabolism in temporal lobe epilepsy using multivariate machine learning. J Neurosci Res. 2021 Nov.",
  "Liu J, Yu T, Wu J, Pan Y, Tan Z, Liu R, Wang X, Ren L, Wang L. Anterior thalamic stimulation improves working memory precision judgments. Brain Stimul. 2021 Sep-Oct.",
  "Liu J, Zhang H, Yu T, Ni D, Ren L, Yang Q, Lu B, Wang D, Heinen R, Axmacher N, Xue G. Stable maintenance of multiple representational formats in human visual short-term memory. Proc Natl Acad Sci U S A. 2020 Dec.",
  "Ren L, Yu T, Wang D, Wang X, Ni D, Zhang G, Bartolomei F, Wang Y, Li Y. Subthalamic Nucleus Stimulation Modulates Motor Epileptic Activity in Humans. Ann Neurol. 2020 Aug.",
  "Wang D, Shan Y, Bartolomei F, Kahane P, An Y, Li M, Zhang H, Fan X, Ou S, Yang Y, Wei P, Lu C, Wang Y, Du J, Ren L, Wang Y, Zhao G. Electrophysiological properties and seizure networks in hypothalamic hamartoma. Ann Clin Transl Neurol. 2020 May.",
  "Hu M, Wang D, Ji X, Yu T, Shan Y, Fan X, Du J, Zhang X, Zhao G, Wang Y, Ren L, Liégeois-Chauvel C. Neural processes of auditory perception in Heschl's gyrus for upcoming acoustic stimuli in humans. Hear Res. 2020 Mar.",
  "Fan X, Shan Y, Lu C, An Y, Wang Y, Du J, Wang D, Wei P, Fisher RS, Wang Y, Ren L, Zhao G. Optimized SEEG-guided radiofrequency thermocoagulation for mesial temporal lobe epilepsy with hippocampal sclerosis. Seizure. 2019 Oct.",
  "Yu T, Wang X, Li Y, Zhang G, Worrell G, Chauvel P, Ni D, Qiao L, Liu C, Li L, Ren L, Wang Y. High-frequency stimulation of anterior nucleus of thalamus desynchronizes epileptic network in humans. Brain. 2018 Sep.",
  "Ren L, Kucewicz MT, Cimbalnik J, Matsumoto JY, Brinkmann BH, Hu W, Marsh WR, Meyer FB, Stead SM, Worrell GA. Gamma oscillations precede interictal epileptiform spikes in the seizure onset zone. Neurology. 2015 Feb.",
  "Ren L, Terada K, Baba K, Usui N, Umeoka S, Usui K, Matsuda K, Tottori T, Nakamura F, Mihara T, Inoue Y. Ictal very low frequency oscillation in human epilepsy patients. Ann Neurol. 2011 Jan.",
  "Ren L, Jin L, Zhang B, Jia Y, Wu L, Shen Y. Lack of GABABR1 gene variation (G1465A) in a Chinese population with temporal lobe epilepsy. Seizure. 2005 Dec."
];

const navItems: Record<Locale, { slug: PageSlug; label: string }[]> = {
  zh: [
    { slug: 'news', label: 'Update News' },
    { slug: 'about', label: '认识 SUDEP' },
    { slug: 'research', label: '相关研究' },
    { slug: 'work', label: '我们的研究' },
    { slug: 'organizations', label: '国际SUDEP组织' },
    { slug: 'pi', label: '主要研究者' },
  ],
  en: [
    { slug: 'news', label: 'Update News' },
    { slug: 'about', label: 'About SUDEP' },
    { slug: 'research', label: 'Research' },
    { slug: 'work', label: 'Our Research' },
    { slug: 'organizations', label: 'Organizations' },
    { slug: 'pi', label: 'Principal Investigator' },
  ],
};

const pageCopy = {
  zh: {
    brand: 'SUDEP', tagline: '研究与关爱', language: 'English', langPath: '/en',
    home: { kicker: 'SUDEP RESEARCH · CARE · COMMUNITY', guideline: 'AAN/AES 指南', guidelineHref: 'https://pubmed.ncbi.nlm.nih.gov/28438841/', label: '核心线索', title: '理解癫痫猝死（SUDEP），从脑心机制走向发作后风险管理', definition: '突发、意外、非外伤、非溺水，且不能由其他明确死因解释的癫痫相关死亡。' },
    pages: {
      news: { eyebrow: 'NEWS · EVIDENCE UPDATE', title: '研究与临床进展', lead: '国际前沿研究进展。' },
      about: { eyebrow: 'ABOUT SUDEP', title: '认识 SUDEP', lead: '以指南定义、流行病学风险和发作后生理级联为主线，建立面向患者管理和研究设计的统一语言。' },
      research: { eyebrow: 'RELATED RESEARCH', title: '相关研究', lead: '从 GTCS、夜间发作、呼吸暂停、心律异常到脑-呼吸-循环网络，按证据链顺序整理关键研究。' },
      work: { eyebrow: 'OUR RESEARCH', title: '我们的研究', lead: '展示人脑拓扑与心律研究的论文题目、作者及正式结果图。' },
      organizations: { eyebrow: 'INTERNATIONAL NETWORKS', title: '国际SUDEP组织', lead: '连接登记研究、基金会、公共卫生机构和国际协作网络，为研究者、医生和家庭提供可靠入口。' },
      pi: { eyebrow: 'PRINCIPAL INVESTIGATOR', title: '主要研究者', lead: '主要研究者信息、照片和近期发表工作按 CDD 页面内容呈现。' },
    },
    footer: 'SUDEP · Research · Care · Community', refsTitle: '高影响力参考文献', sourceLabel: '来源',
  },
  en: {
    brand: 'SUDEP', tagline: 'Research & Care', language: '中文', langPath: '/',
    home: { kicker: 'SUDEP RESEARCH · CARE · COMMUNITY', guideline: 'AAN/AES guideline', guidelineHref: 'https://pubmed.ncbi.nlm.nih.gov/28438841/', label: 'Core definition', title: 'Understanding SUDEP through brain–heart mechanisms and postictal risk management', definition: 'A sudden, unexpected, nontraumatic, and nondrowning death in epilepsy without an alternative cause of death.' },
    pages: {
      news: { eyebrow: 'NEWS · EVIDENCE UPDATE', title: 'Research and clinical advances', lead: 'International advances at the research frontier.' },
      about: { eyebrow: 'ABOUT SUDEP', title: 'About SUDEP', lead: 'A concise framework for definition, epidemiological risk, and postictal physiological cascades, aligned with guideline terminology and PubMed-indexed literature.' },
      research: { eyebrow: 'RELATED RESEARCH', title: 'Related Research', lead: 'Key evidence connecting GTCS, nocturnal seizures, respiratory dysfunction, cardiac arrhythmia, and brain–respiration–circulation networks.' },
      work: { eyebrow: 'OUR RESEARCH', title: 'Our Research', lead: 'Published title, author information, and original result figures from our study of human brain topography and heart rhythms.' },
      organizations: { eyebrow: 'INTERNATIONAL NETWORKS', title: 'International SUDEP Organizations', lead: 'Trusted entry points for registries, foundations, public-health resources, and international SUDEP collaborations.' },
      pi: { eyebrow: 'PRINCIPAL INVESTIGATOR', title: 'Principal Investigator', lead: 'Principal investigator profile, portrait, and recent publications are presented from the CDD page content.' },
    },
    footer: 'SUDEP · Research · Care · Community', refsTitle: 'Selected high-impact references', sourceLabel: 'Source',
  },
} satisfies Record<Locale, { brand: string; tagline: string; language: string; langPath: string; home: Record<string, string>; pages: Record<PageSlug, { eyebrow: string; title: string; lead: string }>; footer: string; refsTitle: string; sourceLabel: string }>;

const homeCards: Record<Locale, { slug: PageSlug; label: string; title: string; text: string; tone: string }[]> = {
  zh: [
    { slug: 'about', label: '01', title: '认识 SUDEP', text: '定义、流行病学与临床危险因素。', tone: 'cream' },
    { slug: 'news', label: '02', title: 'Update News', text: '高影响力期刊与指南更新。', tone: 'mint' },
    { slug: 'work', label: '03', title: '我们的研究', text: '脑心交互、自主神经网络与发作后循环风险。', tone: 'peach' },
    { slug: 'research', label: '04', title: '相关研究', text: 'SUDEP、GTCS、脑-呼吸-循环级联。', tone: 'sand' },
    { slug: 'organizations', label: '05', title: '国际SUDEP组织', text: '登记研究、基金会与国际协作网络。', tone: 'linen' },
    { slug: 'pi', label: '06', title: '主要研究者', text: '研究方向、临床协作与近期发表。', tone: 'rose' },
  ],
  en: [
    { slug: 'about', label: '01', title: 'About SUDEP', text: 'Definition, epidemiology, and clinical risk factors.', tone: 'cream' },
    { slug: 'news', label: '02', title: 'Update News', text: 'High-impact journal and guideline updates.', tone: 'mint' },
    { slug: 'work', label: '03', title: 'Our Research', text: 'Brain–heart interaction, autonomic networks, and postictal circulatory risk.', tone: 'peach' },
    { slug: 'research', label: '04', title: 'Research', text: 'SUDEP, GTCS, and brain–respiration–circulation cascades.', tone: 'sand' },
    { slug: 'organizations', label: '05', title: 'Organizations', text: 'Registries, foundations, and international collaboration networks.', tone: 'linen' },
    { slug: 'pi', label: '06', title: 'Principal Investigator', text: 'Research direction, clinical collaboration, and recent publications.', tone: 'rose' },
  ],
};

const aboutMilestones: Record<Locale, Milestone[]> = {
  zh: [
    { date: '1997', tag: 'DEFINITION', title: 'SUDEP 进入统一定义框架', body: 'Nashef 提出的临床病理定义奠定了病例识别基础：癫痫患者突发、意外、非外伤、非溺水死亡，且尸检未发现明确的结构性或毒理学死因。', source: 'Nashef. Epilepsia, 1997', href: 'https://pubmed.ncbi.nlm.nih.gov/9166059/' },
    { date: '2013', tag: 'MONITORED CASCADE', title: 'MORTEMUS 描述发作后心肺级联', body: '癫痫监测单元中的 SUDEP 与 near-SUDEP 记录显示，终末事件常由全身强直-阵挛发作开始，随后出现快速呼吸、严重呼吸与心功能障碍，并伴随觉醒失败。', source: 'Ryvlin et al. The Lancet Neurology, 2013 · PMID 24012372', href: 'https://pubmed.ncbi.nlm.nih.gov/24012372/' },
    { date: '2017', tag: 'PRACTICE GUIDELINE', title: 'AAN/AES 指南确立风险沟通重点', body: '系统证据评估把全身强直-阵挛发作频率确定为最重要、最一致的临床风险因素，并强调通过更好控制此类发作降低 SUDEP 风险。', source: 'Harden et al. Neurology, 2017 · PMID 28438841', href: 'https://pubmed.ncbi.nlm.nih.gov/28438841/' },
    { date: '2019', tag: 'RESPIRATORY BIOMARKER', title: '惊厥后中枢性呼吸暂停成为候选生物标志物', body: '多中心前瞻性监测研究记录围发作期呼吸、脑电和心电信号，提示惊厥后中枢性呼吸暂停可能参与 near-SUDEP 和 SUDEP 的病理生理。', source: 'Vilella et al. Neurology, 2019 · PMID 30568003', href: 'https://pubmed.ncbi.nlm.nih.gov/30568003/', figure: '/papers/sudep/postconvulsive-apnea-figure-1.jpg', figureCaption: '论文正式图 1：视频 EEG、呼吸与心电同步记录所见的围发作期呼吸暂停。' },
    { date: '2020', tag: 'POPULATION RISK', title: '全国人群研究量化可干预风险组合', body: '瑞典全国病例对照研究进一步显示，全身强直-阵挛发作与独居的组合带来显著升高的风险，为夜间照护与发作控制提供人群层面的依据。', source: 'Sveinsson et al. Neurology, 2020 · PMID 31831600', href: 'https://pubmed.ncbi.nlm.nih.gov/31831600/', figure: '/papers/sudep/nationwide-risk-figure-2.jpg', figureCaption: '论文正式图 2：全身强直-阵挛发作与居住状态不同组合的 SUDEP 比值比。' },
    { date: '2021', tag: 'AUTONOMIC MODEL', title: '自主神经通路被纳入 SUDEP 整合机制', body: 'Nature Reviews Neurology 综述将癫痫相关自主神经表现与心律、呼吸、觉醒和脑网络联系起来，形成从发作传播到突然死亡的综合机制框架。', source: 'Thijs, Ryvlin & Surges. Nature Reviews Neurology, 2021 · PMID 34716432', href: 'https://pubmed.ncbi.nlm.nih.gov/34716432/' },
    { date: '2022', tag: 'EVIDENCE SYNTHESIS', title: '流行病学、机制与预防证据形成连续链条', body: '系统综述把人群发病率、临床风险、发作后呼吸与循环变化以及预防策略放在同一框架中，支持以发作控制和及时干预为核心的风险管理。', source: 'Soto et al. Neurology International, 2022 · PMID 35893283', href: 'https://pubmed.ncbi.nlm.nih.gov/35893283/', figure: '/papers/sudep/mechanisms-review-figure-2.jpg', figureCaption: '综述正式图 2：从癫痫发作到 SUDEP 的心肺与自主神经机制。' },
    { date: '2024', tag: 'RISK & DETECTION', title: '风险评估与发作检测技术同步更新', body: '更新综述重新评估风险指标，并总结可穿戴与床旁发作检测设备的证据边界，强调检测能力需要与临床管理路径结合。', source: 'Voinescu et al. Epilepsy & Behavior, 2024 · PMID 39383657', href: 'https://pubmed.ncbi.nlm.nih.gov/39383657/' },
    { date: '2025', tag: 'PROSPECTIVE BIOMARKERS', title: '睡眠、呼吸和围发作期指标进入前瞻性验证', body: '两项多中心研究分别评估睡眠 EEG 与呼吸特征，以及临床和围发作期风险标志物，使 SUDEP 风险研究进一步走向可量化、可重复验证的指标体系。', source: 'The Lancet Neurology & The Lancet, 2025 · PMID 40975100 / 40975113', href: 'https://pubmed.ncbi.nlm.nih.gov/40975100/', figure: '/papers/sudep/sleep-eeg-figure-2.jpg', figureCaption: '论文正式图 2：SUDEP 病例与对照的睡眠宏观结构、微观结构及慢波活动比较。' },
  ],
  en: [
    { date: '1997', tag: 'DEFINITION', title: 'SUDEP enters a consistent case-definition framework', body: 'Nashef established the clinicopathological basis for identifying sudden, unexpected, nontraumatic, and nondrowning death in epilepsy when postmortem examination reveals no anatomical or toxicological cause.', source: 'Nashef. Epilepsia, 1997', href: 'https://pubmed.ncbi.nlm.nih.gov/9166059/' },
    { date: '2013', tag: 'MONITORED CASCADE', title: 'MORTEMUS characterizes the postictal cardiorespiratory cascade', body: 'Monitored SUDEP and near-SUDEP cases commonly began with a generalized tonic–clonic seizure followed by rapid breathing, severe respiratory and cardiac dysfunction, and failure of arousal.', source: 'Ryvlin et al. The Lancet Neurology, 2013 · PMID 24012372', href: 'https://pubmed.ncbi.nlm.nih.gov/24012372/' },
    { date: '2017', tag: 'PRACTICE GUIDELINE', title: 'The AAN/AES guideline focuses risk communication', body: 'Systematic evidence assessment identified generalized tonic–clonic seizure frequency as the most important and consistent clinical risk factor and emphasized seizure control in risk reduction.', source: 'Harden et al. Neurology, 2017 · PMID 28438841', href: 'https://pubmed.ncbi.nlm.nih.gov/28438841/' },
    { date: '2019', tag: 'RESPIRATORY BIOMARKER', title: 'Postconvulsive central apnea emerges as a candidate biomarker', body: 'Prospective multicentre monitoring of peri-ictal respiratory, EEG, and ECG signals implicated postconvulsive central apnea in the pathophysiology of near-SUDEP and SUDEP.', source: 'Vilella et al. Neurology, 2019 · PMID 30568003', href: 'https://pubmed.ncbi.nlm.nih.gov/30568003/', figure: '/papers/sudep/postconvulsive-apnea-figure-1.jpg', figureCaption: 'Published Figure 1: synchronized video-EEG, respiratory, and ECG recordings during peri-ictal apnea.' },
    { date: '2020', tag: 'POPULATION RISK', title: 'Nationwide evidence quantifies modifiable risk combinations', body: 'A nationwide Swedish case-control study showed that generalized tonic–clonic seizures combined with living alone carried markedly increased risk, informing supervision and seizure-control strategies.', source: 'Sveinsson et al. Neurology, 2020 · PMID 31831600', href: 'https://pubmed.ncbi.nlm.nih.gov/31831600/', figure: '/papers/sudep/nationwide-risk-figure-2.jpg', figureCaption: 'Published Figure 2: odds ratios for SUDEP by combinations of generalized tonic–clonic seizures and living conditions.' },
    { date: '2021', tag: 'AUTONOMIC MODEL', title: 'Autonomic pathways become part of an integrated SUDEP model', body: 'A Nature Reviews Neurology synthesis connected seizure-related autonomic manifestations with cardiac rhythm, respiration, arousal, and distributed brain networks.', source: 'Thijs, Ryvlin & Surges. Nature Reviews Neurology, 2021 · PMID 34716432', href: 'https://pubmed.ncbi.nlm.nih.gov/34716432/' },
    { date: '2022', tag: 'EVIDENCE SYNTHESIS', title: 'Epidemiology, mechanisms, and prevention form a continuous evidence chain', body: 'A structured review integrated population incidence, clinical risk, postictal respiratory and circulatory changes, and prevention strategies around seizure control and timely intervention.', source: 'Soto et al. Neurology International, 2022 · PMID 35893283', href: 'https://pubmed.ncbi.nlm.nih.gov/35893283/', figure: '/papers/sudep/mechanisms-review-figure-2.jpg', figureCaption: 'Published review Figure 2: cardiorespiratory and autonomic mechanisms linking seizures to SUDEP.' },
    { date: '2024', tag: 'RISK & DETECTION', title: 'Risk assessment and seizure-detection technologies are reassessed together', body: 'An updated review evaluated current risk markers and the evidence boundaries of wearable and bedside seizure-detection devices, emphasizing integration with clinical pathways.', source: 'Voinescu et al. Epilepsy & Behavior, 2024 · PMID 39383657', href: 'https://pubmed.ncbi.nlm.nih.gov/39383657/' },
    { date: '2025', tag: 'PROSPECTIVE BIOMARKERS', title: 'Sleep, respiratory, and peri-ictal markers enter prospective validation', body: 'Two multicentre studies evaluated sleep EEG and respiratory features alongside clinical and peri-ictal risk markers, moving SUDEP research toward quantifiable and reproducible biomarker frameworks.', source: 'The Lancet Neurology & The Lancet, 2025 · PMID 40975100 / 40975113', href: 'https://pubmed.ncbi.nlm.nih.gov/40975100/', figure: '/papers/sudep/sleep-eeg-figure-2.jpg', figureCaption: 'Published Figure 2: sleep macrostructure, microstructure, and slow-wave activity in SUDEP cases and controls.' },
  ],
};

const newsMilestones: Record<Locale, Milestone[]> = {
  zh: [
    { date: '2026', tag: 'THE LANCET NEUROLOGY', title: 'REPO2MSE：耐药局灶性癫痫中的发作相关 SUDEP 生物标志物', body: '前瞻性多中心病例对照研究评估发作相关生理指标与 SUDEP 的关系，为发作后多模态监测和后续风险模型提供新的临床证据。', source: 'Ryvlin et al. · The Lancet Neurology, 2026 · PMID 41285145', href: 'https://pubmed.ncbi.nlm.nih.gov/41285145/' },
    { date: '2025', tag: 'THE LANCET', title: 'SUDEP 风险标志物进入前瞻性多中心队列验证', body: '长期随访比较总体风险、居住状态、惊厥性发作次数以及发作期和发作后中枢性呼吸暂停时长，推进多变量风险分层。', source: 'Ochoa-Urrea et al. · The Lancet, 2025 · PMID 40975113', href: 'https://pubmed.ncbi.nlm.nih.gov/40975113/', figure: '/papers/sudep/risk-markers-official.png', figureCaption: '论文正式图 2：总体及不同风险分组的 SUDEP/near-SUDEP 累积风险曲线。' },
    { date: '2025', tag: 'THE LANCET NEUROLOGY', title: '睡眠 EEG 与呼吸生物标志物连接夜间风险', body: '病例对照研究比较睡眠结构、慢波活动与呼吸指标，为夜间 SUDEP 风险研究提供可量化的生理表型。', source: 'Magana-Tellez et al. · The Lancet Neurology, 2025 · PMID 40975100', href: 'https://pubmed.ncbi.nlm.nih.gov/40975100/', figure: '/papers/sudep/sleep-eeg-figure-2.jpg', figureCaption: '论文正式图 2：SUDEP 病例与对照的睡眠阶段、觉醒指标与慢波活动比较。' },
    { date: '2024', tag: 'EPILEPSY & BEHAVIOR', title: 'SUDEP 风险评估与发作检测设备更新综述', body: '更新综述将风险评估、病理生理背景和发作检测设备放入同一临床框架，明确当前证据、技术局限和未来验证方向。', source: 'Voinescu et al. · Epilepsy & Behavior, 2024 · PMID 39383657', href: 'https://pubmed.ncbi.nlm.nih.gov/39383657/' },
    { date: '2022', tag: 'NEUROLOGY INTERNATIONAL', title: 'SUDEP 流行病学与机制证据的系统整合', body: '综述汇总不同癫痫人群的年发病率，并将临床风险因素与发作后心肺、自主神经和觉醒机制相连接。', source: 'Soto et al. · Neurology International, 2022 · PMID 35893283', href: 'https://pubmed.ncbi.nlm.nih.gov/35893283/', figure: '/papers/sudep/epidemiology-review-figure-1.jpg', figureCaption: '综述正式图 1：不同人群的 SUDEP 年发病率估计及年龄分布。' },
    { date: '2020', tag: 'NEUROLOGY', title: '全国病例对照研究明确 GTCS 与独居的风险组合', body: '人群研究量化全身强直-阵挛发作、夜间发作和居住状态的关联，为可干预风险沟通提供更直接的证据。', source: 'Sveinsson et al. · Neurology, 2020 · PMID 31831600', href: 'https://pubmed.ncbi.nlm.nih.gov/31831600/', figure: '/papers/sudep/nationwide-risk-figure-2.jpg', figureCaption: '论文正式图 2：不同 GTCS 与居住状态组合的 SUDEP 比值比。' },
    { date: '2019', tag: 'NEUROLOGY', title: '惊厥后中枢性呼吸暂停作为候选 SUDEP 标志物', body: '多中心围发作期监测把中枢性呼吸暂停与 near-SUDEP/SUDEP 机制相联系，为呼吸信号的床旁监测价值提供依据。', source: 'Vilella et al. · Neurology, 2019 · PMID 30568003', href: 'https://pubmed.ncbi.nlm.nih.gov/30568003/', figure: '/papers/sudep/postconvulsive-apnea-figure-1.jpg', figureCaption: '论文正式图 1：发作期与惊厥后中枢性呼吸暂停的同步多模态记录。' },
  ],
  en: [
    { date: '2026', tag: 'THE LANCET NEUROLOGY', title: 'Seizure-related biomarkers of SUDEP in drug-resistant focal epilepsy (REPO2MSE)', body: 'This prospective, multicentre case-control study evaluated seizure-related physiological measures and provides new clinical evidence for multimodal postictal monitoring and risk modelling.', source: 'Ryvlin et al. · The Lancet Neurology, 2026 · PMID 41285145', href: 'https://pubmed.ncbi.nlm.nih.gov/41285145/' },
    { date: '2025', tag: 'THE LANCET', title: 'SUDEP risk markers enter prospective multicentre validation', body: 'Longitudinal analyses compared overall risk, living status, convulsive seizure burden, and ictal and postictal central apnea duration to advance multivariable risk stratification.', source: 'Ochoa-Urrea et al. · The Lancet, 2025 · PMID 40975113', href: 'https://pubmed.ncbi.nlm.nih.gov/40975113/', figure: '/papers/sudep/risk-markers-official.png', figureCaption: 'Published Figure 2: cumulative hazard of SUDEP and near-SUDEP across prespecified risk groups.' },
    { date: '2025', tag: 'THE LANCET NEUROLOGY', title: 'Sleep EEG and respiratory biomarkers connect to nocturnal risk', body: 'A case-control study compared sleep architecture, slow-wave activity, and respiratory measures, defining quantifiable phenotypes for nocturnal SUDEP research.', source: 'Magana-Tellez et al. · The Lancet Neurology, 2025 · PMID 40975100', href: 'https://pubmed.ncbi.nlm.nih.gov/40975100/', figure: '/papers/sudep/sleep-eeg-figure-2.jpg', figureCaption: 'Published Figure 2: sleep stages, arousal measures, and slow-wave activity in SUDEP cases and controls.' },
    { date: '2024', tag: 'EPILEPSY & BEHAVIOR', title: 'Updated review of SUDEP risk assessment and seizure-detection devices', body: 'This update placed risk assessment, pathophysiological background, and seizure-detection devices in one clinical framework, defining current evidence and validation needs.', source: 'Voinescu et al. · Epilepsy & Behavior, 2024 · PMID 39383657', href: 'https://pubmed.ncbi.nlm.nih.gov/39383657/' },
    { date: '2022', tag: 'NEUROLOGY INTERNATIONAL', title: 'Integrated evidence on SUDEP epidemiology and mechanisms', body: 'A structured review summarized estimated annual incidence across epilepsy populations and connected clinical risk with postictal cardiorespiratory, autonomic, and arousal mechanisms.', source: 'Soto et al. · Neurology International, 2022 · PMID 35893283', href: 'https://pubmed.ncbi.nlm.nih.gov/35893283/', figure: '/papers/sudep/epidemiology-review-figure-1.jpg', figureCaption: 'Published review Figure 1: estimated annual SUDEP incidence across populations and age distribution.' },
    { date: '2020', tag: 'NEUROLOGY', title: 'Nationwide study defines the combined risk of GTCS and living alone', body: 'Population-based evidence quantified associations with generalized tonic–clonic seizures, nocturnal seizures, and living conditions for more direct risk communication.', source: 'Sveinsson et al. · Neurology, 2020 · PMID 31831600', href: 'https://pubmed.ncbi.nlm.nih.gov/31831600/', figure: '/papers/sudep/nationwide-risk-figure-2.jpg', figureCaption: 'Published Figure 2: SUDEP odds ratios for combinations of GTCS and living conditions.' },
    { date: '2019', tag: 'NEUROLOGY', title: 'Postconvulsive central apnea as a candidate SUDEP biomarker', body: 'Multicentre peri-ictal monitoring connected central apnea with near-SUDEP and SUDEP mechanisms, supporting the bedside value of respiratory signals.', source: 'Vilella et al. · Neurology, 2019 · PMID 30568003', href: 'https://pubmed.ncbi.nlm.nih.gov/30568003/', figure: '/papers/sudep/postconvulsive-apnea-figure-1.jpg', figureCaption: 'Published Figure 1: synchronized recordings of ictal and postconvulsive central apnea.' },
  ],
};

const workMilestones: Record<Locale, Milestone[]> = {
  zh: [
    { date: '2025', tag: 'BRAIN–HEART TOPOGRAPHY', title: 'Mapping human brain topography to heart rhythms: an SEEG study', body: '研究以同步 SEEG 与 ECG 记录分析心搏诱发电位的时空分布，描绘心律相关人脑拓扑，并通过递质受体图谱和直接电刺激结果进一步验证脑心交互。', source: 'Wang X et al. Cardiovascular Research, 2025 · PMID 40469003', href: 'https://pubmed.ncbi.nlm.nih.gov/40469003/', figures: [
      { src: '/mapping-human-brain-topography-title-authors.png', alt: 'Mapping human brain topography to heart rhythms title and authors', caption: '论文题目与作者原文截图。' },
      { src: '/papers/our-work/mapping-figure-1.png', alt: 'Simultaneous SEEG and ECG recording and heartbeat-evoked potential acquisition', caption: '论文正式图 1：同步 SEEG 与 ECG 记录、54 例患者电极分布及心搏诱发电位提取流程。' },
      { src: '/papers/our-work/mapping-figure-2.png', alt: 'Representative intracranial heartbeat-evoked potentials', caption: '论文正式图 2：不同脑区及丘脑记录到的代表性颅内心搏诱发电位。' },
      { src: '/papers/our-work/mapping-figure-3.png', alt: 'Basic properties and eigen-microstate characterization of heartbeat-evoked potentials', caption: '论文正式图 3：心搏诱发电位的基本特征、拓扑组织及本征微状态分析。' },
      { src: '/papers/our-work/mapping-figure-4.png', alt: 'Dynamic topographic organization of heart-evoked potentials', caption: '论文正式图 4：心搏诱发电位在皮质与皮质下区域的动态拓扑组织。' },
      { src: '/papers/our-work/mapping-figure-5.png', alt: 'Neurotransmitter receptor characterization of heart-evoked potentials', caption: '论文正式图 5：心搏诱发电位空间分布与神经递质受体图谱的关系。' },
      { src: '/papers/our-work/mapping-figure-6.png', alt: 'Direct electrical stimulation supports heart-brain crosstalk', caption: '论文正式图 6：直接电刺激结果支持人脑与心脏之间的双向交互。' },
    ] },
  ],
  en: [
    { date: '2025', tag: 'BRAIN–HEART TOPOGRAPHY', title: 'Mapping human brain topography to heart rhythms: an SEEG study', body: 'Simultaneous SEEG and ECG recordings were used to characterize the spatiotemporal organization of heartbeat-evoked potentials, with receptor-map and direct-stimulation analyses providing convergent evidence for brain–heart interactions.', source: 'Wang X et al. Cardiovascular Research, 2025 · PMID 40469003', href: 'https://pubmed.ncbi.nlm.nih.gov/40469003/', figures: [
      { src: '/mapping-human-brain-topography-title-authors.png', alt: 'Mapping human brain topography to heart rhythms title and authors', caption: 'Title and author screenshot from the published article.' },
      { src: '/papers/our-work/mapping-figure-1.png', alt: 'Simultaneous SEEG and ECG recording and heartbeat-evoked potential acquisition', caption: 'Published Figure 1: simultaneous SEEG and ECG recording, electrode coverage in 54 patients, and the heartbeat-evoked potential extraction pipeline.' },
      { src: '/papers/our-work/mapping-figure-2.png', alt: 'Representative intracranial heartbeat-evoked potentials', caption: 'Published Figure 2: representative intracranial heartbeat-evoked potentials across brain regions and thalamic recordings.' },
      { src: '/papers/our-work/mapping-figure-3.png', alt: 'Basic properties and eigen-microstate characterization of heartbeat-evoked potentials', caption: 'Published Figure 3: basic properties, topographic organization, and eigen-microstate characterization of heartbeat-evoked potentials.' },
      { src: '/papers/our-work/mapping-figure-4.png', alt: 'Dynamic topographic organization of heartbeat-evoked potentials', caption: 'Published Figure 4: dynamic topographic organization of heartbeat-evoked potentials across cortical and subcortical regions.' },
      { src: '/papers/our-work/mapping-figure-5.png', alt: 'Neurotransmitter receptor characterization of heartbeat-evoked potentials', caption: 'Published Figure 5: association between heartbeat-evoked potential topography and neurotransmitter receptor maps.' },
      { src: '/papers/our-work/mapping-figure-6.png', alt: 'Direct electrical stimulation supports brain-heart crosstalk', caption: 'Published Figure 6: direct electrical stimulation evidence supporting bidirectional brain–heart crosstalk.' },
    ] },
  ],
};

const organizations: Record<Locale, Organization[]> = {
  zh: [
    { name: 'Center for SUDEP Research', meta: 'SUDEP RESEARCH NETWORK', body: '面向 SUDEP 机制、风险标志物和跨中心协作的专业研究网络。', href: 'https://sudepresearch.org/', logo: '/organizations/csr.png' },
    { name: 'SUDEP Action', meta: 'RESEARCH · SUPPORT · EDUCATION', body: '连接研究、患者家庭支持与 SUDEP 风险教育的英国公益组织。', href: 'https://sudep.org/', logo: '/organizations/sudep-action.svg' },
    { name: 'Partners Against Mortality in Epilepsy', meta: 'PAME', body: '推动降低癫痫相关死亡的跨专业协作、教育和倡议。', href: 'https://pameonline.org/', logo: '/organizations/pame.png' },
    { name: 'ILAE Mortality Prevention Task Force', meta: 'INTERNATIONAL LEAGUE AGAINST EPILEPSY', body: '国际抗癫痫联盟开展癫痫相关死亡与预防工作的专业任务组。', href: 'https://www.ilae.org/about-ilae/committees-task-forces-and-advisory-commissions/mortality-prevention-task-force', logo: '/organizations/ilae.png' },
    { name: 'CDC SUDEP Resources', meta: 'PUBLIC HEALTH INFORMATION', body: '美国疾控中心提供的 SUDEP 基础信息、风险因素与沟通资源。', href: 'https://www.cdc.gov/epilepsy/sudep/index.html', logo: '/organizations/cdc.png' },
  ],
  en: [
    { name: 'Center for SUDEP Research', meta: 'SUDEP RESEARCH NETWORK', body: 'A specialist network focused on SUDEP mechanisms, biomarkers, and multicentre collaboration.', href: 'https://sudepresearch.org/', logo: '/organizations/csr.png' },
    { name: 'SUDEP Action', meta: 'RESEARCH · SUPPORT · EDUCATION', body: 'A UK charity connecting research, family support, and education about SUDEP risk.', href: 'https://sudep.org/', logo: '/organizations/sudep-action.svg' },
    { name: 'Partners Against Mortality in Epilepsy', meta: 'PAME', body: 'An interdisciplinary partnership advancing education and action to reduce epilepsy-related mortality.', href: 'https://pameonline.org/', logo: '/organizations/pame.png' },
    { name: 'ILAE Mortality Prevention Task Force', meta: 'INTERNATIONAL LEAGUE AGAINST EPILEPSY', body: 'The ILAE task force addressing epilepsy-related mortality and prevention.', href: 'https://www.ilae.org/about-ilae/committees-task-forces-and-advisory-commissions/mortality-prevention-task-force', logo: '/organizations/ilae.png' },
    { name: 'CDC SUDEP Resources', meta: 'PUBLIC HEALTH INFORMATION', body: 'Public-health information on SUDEP, risk factors, and communication resources.', href: 'https://www.cdc.gov/epilepsy/sudep/index.html', logo: '/organizations/cdc.png' },
  ],
};

const researchTopics: Record<Locale, { slug: ResearchTopic; kicker: string; title: string; body: string }[]> = {
  zh: [
    { slug: 'risk', kicker: 'GTCS · 夜间发作 · 风险分层', title: '临床风险因素', body: '从全身强直-阵挛发作频率、夜间发作和无人目击事件出发，整理可用于风险沟通的临床证据。' },
    { slug: 'mechanism', kicker: '呼吸 · 心律 · 觉醒', title: '发作后病理生理机制', body: '连接发作后呼吸抑制、自主神经失衡、心律变化与觉醒失败的关键研究。' },
    { slug: 'monitoring', kicker: 'EEG · ECG · SpO2 · 血压', title: '围发作期监测', body: '汇总视频脑电监测单元与多模态生理记录中可量化的床旁标志物。' },
    { slug: 'prevention', kicker: '指南 · 管理 · 预防', title: '风险管理与预防', body: '围绕发作控制、夜间照护、监测与临床沟通整理指南和高质量综述。' },
  ],
  en: [
    { slug: 'risk', kicker: 'GTCS · NOCTURNAL SEIZURES · STRATIFICATION', title: 'Clinical risk factors', body: 'Evidence for risk communication based on generalized tonic–clonic seizure frequency, nocturnal seizures, and unwitnessed events.' },
    { slug: 'mechanism', kicker: 'RESPIRATION · CARDIAC RHYTHM · AROUSAL', title: 'Postictal pathophysiology', body: 'Key studies linking postictal respiratory depression, autonomic dysfunction, cardiac rhythm change, and impaired arousal.' },
    { slug: 'monitoring', kicker: 'EEG · ECG · SpO2 · BLOOD PRESSURE', title: 'Peri-ictal monitoring', body: 'Quantifiable bedside markers from epilepsy monitoring units and multimodal physiological recordings.' },
    { slug: 'prevention', kicker: 'GUIDELINES · MANAGEMENT · PREVENTION', title: 'Risk management and prevention', body: 'Guidelines and high-quality reviews on seizure control, nocturnal supervision, monitoring, and clinical communication.' },
  ],
};

const researchReferences: Record<ResearchTopic, ResearchReference[]> = {
  risk: [
    { title: 'Practice guideline summary: Sudden unexpected death in epilepsy incidence rates and risk factors', authors: 'Harden C, Tomson T, Gloss D, et al.', journal: 'Neurology', year: '2017', note: 'Guideline evidence for incidence, generalized tonic–clonic seizures, and risk communication.', pmid: '28438841' },
    { title: 'Risk markers for sudden unexpected death in epilepsy: an observational, prospective, multicentre cohort study', authors: 'Ochoa-Urrea M, Luo X, Vilella L, et al.', journal: 'The Lancet', year: '2025', note: 'Large-scale evaluation of candidate clinical risk markers and multivariable risk stratification.', pmid: '40975113' },
    { title: 'Autonomic manifestations of epilepsy: emerging pathways to sudden death?', authors: 'Thijs RD, Ryvlin P, Surges R', journal: 'Nature Reviews Neurology', year: '2021', note: 'Integrated review of autonomic dysfunction, clinical risk, and prevention.', pmid: '34716432' },
  ],
  mechanism: [
    { title: 'Incidence and mechanisms of cardiorespiratory arrests in epilepsy monitoring units (MORTEMUS)', authors: 'Ryvlin P, Nashef L, Lhatoo SD, et al.', journal: 'The Lancet Neurology', year: '2013', note: 'Landmark description of the postictal cardiorespiratory cascade in monitored SUDEP and near-SUDEP.', pmid: '24012372' },
    { title: 'Autonomic manifestations of epilepsy: emerging pathways to sudden death?', authors: 'Thijs RD, Ryvlin P, Surges R', journal: 'Nature Reviews Neurology', year: '2021', note: 'Mechanistic synthesis connecting the brain, respiration, circulation, and arousal.', pmid: '34716432' },
    { title: 'The brain-heart axis: integrative cooperation of neural, mechanical and biochemical pathways', authors: 'Valenza G, Matic Z, Catrambone V', journal: 'Nature Reviews Cardiology', year: '2025', note: 'Neural, mechanical, and biochemical pathways linking the brain and cardiovascular system.', pmid: '40033035' },
  ],
  monitoring: [
    { title: 'Cardiac arrhythmias in focal epilepsy: a prospective long-term study', authors: 'Rugg-Gunn FJ, Simister RJ, Squirrell M, Holdright DR, Duncan JS', journal: 'The Lancet', year: '2004', note: 'Prospective cardiac monitoring evidence in focal epilepsy.', pmid: '15610808' },
    { title: 'Seizure-related biomarkers of sudden unexpected death in epilepsy (SUDEP) in drug-resistant focal epilepsy (REPO2MSE): a prospective, multicentre case-control study', authors: 'Ryvlin P, Huot M, Valton L, et al.', journal: 'The Lancet Neurology', year: '2026', note: 'Postictal respiratory and circulatory measures for quantitative bedside risk assessment.', pmid: '41285145' },
    { title: 'Sleep EEG and respiratory biomarkers of sudden unexpected death in epilepsy (SUDEP): a case-control study', authors: 'Magana-Tellez O, Maganti R, Hupp NJ, et al.', journal: 'The Lancet Neurology', year: '2025', note: 'Sleep-related EEG, respiration, arousal, and autonomic biomarkers.', pmid: '40975100' },
  ],
  prevention: [
    { title: 'Practice guideline summary: Sudden unexpected death in epilepsy incidence rates and risk factors', authors: 'Harden C, Tomson T, Gloss D, et al.', journal: 'Neurology', year: '2017', note: 'Evidence-based counseling and the central importance of generalized tonic–clonic seizure control.', pmid: '28438841' },
    { title: 'Autonomic manifestations of epilepsy: emerging pathways to sudden death?', authors: 'Thijs RD, Ryvlin P, Surges R', journal: 'Nature Reviews Neurology', year: '2021', note: 'Current evidence for prevention, monitoring, and risk reduction.', pmid: '34716432' },
    { title: 'Seizure-related biomarkers of sudden unexpected death in epilepsy (SUDEP) in drug-resistant focal epilepsy (REPO2MSE): a prospective, multicentre case-control study', authors: 'Ryvlin P, Huot M, Valton L, et al.', journal: 'The Lancet Neurology', year: '2026', note: 'Evidence informing observation windows and future postictal intervention studies.', pmid: '41285145' },
  ],
};

const referenceNotesZh: Record<string, string> = {
  '28438841': '指南证据聚焦 SUDEP 发生率、全身强直-阵挛发作及临床风险沟通。',
  '40975113': '大样本研究评估候选临床风险标志物及多变量风险分层。',
  '34716432': '系统整合自主神经功能障碍、临床风险与预防证据。',
  '24012372': '里程碑研究描述监测到的 SUDEP 与 near-SUDEP 发作后心肺级联。',
  '40033035': '梳理连接癫痫发作与心血管风险的神经、机械和生化通路。',
  '15610808': '局灶性癫痫长期心电监测的前瞻性证据。',
  '41285145': '发作后呼吸和循环指标为床旁风险量化及干预窗口提供依据。',
  '40975100': '分析睡眠相关 EEG、呼吸、觉醒及自主神经生物标志物。',
};

export default function SudepSite({ locale, page }: SiteProps) { return page ? <ContentPage locale={locale} slug={page} /> : <HomePage locale={locale} />; }

function SiteFrame({ locale, children }: { locale: Locale; children: ReactNode }) {
  const copy = pageCopy[locale];
  return <main lang={locale === 'zh' ? 'zh-CN' : 'en'} className="site-shell"><SiteHeader locale={locale} />{children}<SiteFooter locale={locale} copy={copy} /></main>;
}

function SiteHeader({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale]; const prefix = locale === 'zh' ? '' : '/en';
  return <header className="site-header"><a className="brand-mark" href={prefix || '/'}><span>{copy.brand}</span><small>{copy.tagline}</small></a><div className="header-actions"><nav className="desktop-nav" aria-label={locale === 'zh' ? '主导航' : 'Primary navigation'}>{navItems[locale].map((item) => <a key={item.slug} href={`${prefix}/${item.slug}`}>{item.label}</a>)}</nav><a className="language-switch" href={copy.langPath}>{copy.language}</a></div></header>;
}

function SiteFooter({ locale, copy }: { locale: Locale; copy: typeof pageCopy[Locale] }) {
  const prefix = locale === 'zh' ? '' : '/en';
  return <footer className="site-footer"><div><span className="footer-brand">SUDEP {copy.tagline}</span><p>{copy.footer}</p></div><div className="footer-links">{navItems[locale].map((item) => <a key={item.slug} href={`${prefix}/${item.slug}`}>{item.label}</a>)}</div></footer>;
}

export function HomePage({ locale }: { locale: Locale }) { return <SiteFrame locale={locale}><HomeContent locale={locale} /></SiteFrame>; }

function HomeContent({ locale }: { locale: Locale }) {
  const copy = pageCopy[locale]; const prefix = locale === 'zh' ? '' : '/en';
  return <section className="home-page" id="top"><div className="home-intro"><p className="eyebrow">{copy.home.kicker}</p><div className="home-facts"><div className="fact-item"><span className="fact-label">{copy.home.label}</span><strong>{copy.home.definition}</strong></div><a href={copy.home.guidelineHref} target="_blank" rel="noreferrer">{copy.home.guideline} ↗</a></div><h1>{copy.home.title}</h1></div><nav className="home-card-grid" aria-label="Site sections">{homeCards[locale].map((card) => <a key={card.slug} className={`home-card ${card.tone}`} href={`${prefix}/${card.slug}`}><span className="card-number">{card.label}</span><span className="home-nav-arrow" aria-hidden="true">↗</span><div><h2>{card.title}</h2><p>{card.text}</p></div></a>)}</nav></section>;
}

export function ContentPage({ locale, slug }: { locale: Locale; slug: PageSlug }) { return <SiteFrame locale={locale}><ContentBody locale={locale} page={slug} /></SiteFrame>; }

function ContentBody({ locale, page }: { locale: Locale; page: PageSlug }) {
  const copy = pageCopy[locale]; const pageText = copy.pages[page];
  if (page === 'pi') return <article className="inner-page pi-page"><PIPage locale={locale} /></article>;
  return <article className={`inner-page ${page}-page`}><PageHero page={page} text={pageText} />{page === 'about' && <AboutTimeline locale={locale} />}{page === 'news' && <NewsTimeline locale={locale} />}{page === 'research' && <ResearchOverview locale={locale} />}{page === 'work' && <WorkTimeline locale={locale} />}{page === 'organizations' && <OrganizationsPage locale={locale} />}</article>;
}

function PageHero({ page, text }: { page: Exclude<PageSlug, 'pi'>; text: { eyebrow: string; title: string; lead: string } }) {
  return <header className={`inner-hero ${page}-page-hero`}><p className="eyebrow">{text.eyebrow}</p><h1>{text.title}</h1><p>{text.lead}</p></header>;
}

function NewsTimeline({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  return <section className="news-page-body"><div className="news-page-heading"><span>{en ? 'EVIDENCE UPDATE' : '证据更新'}</span><p>{en ? 'Peer-reviewed studies and official published figures.' : '同行评议文献与论文正式结果图。'}</p></div><div className="news-feature-list">{newsMilestones[locale].map((item) => <article className={`news-feature${item.figure ? '' : ' news-feature-text'}`} key={`${item.date}-${item.title}`}>{item.figure && <figure><img src={item.figure} alt={item.figureAlt || item.title} /><figcaption>{item.figureCaption}</figcaption></figure>}<div className="news-feature-copy"><div className="news-feature-meta"><time>{item.date} · {en ? 'PUBLICATION' : '论文发表'}</time><span>{item.tag}</span></div><h2>{item.title}</h2><p>{item.body}</p>{item.source && <SourceLink href={item.href}>{item.source}</SourceLink>}</div></article>)}</div></section>;
}

function AboutTimeline({ locale }: { locale: Locale }) {
  const items = aboutMilestones[locale];
  return <section className="about-timeline">{items.map((item, index) => <article className="about-milestone" key={`${item.date}-${item.title}`}><div className="milestone-date"><time>{item.date}</time><span>{item.tag}</span></div><div className="milestone-body"><p className="section-kicker">{String(index + 1).padStart(2, '0')} / {item.tag}</p><h2>{item.title}</h2><p>{item.body}</p>{item.figure && <figure className="article-figure"><img src={item.figure} alt={item.figureAlt || item.title} /><figcaption>{item.figureCaption}</figcaption></figure>}{item.source && <SourceLink href={item.href}>{item.source}</SourceLink>}</div></article>)}</section>;
}

function ResearchOverview({ locale }: { locale: Locale }) {
  const prefix = locale === 'zh' ? '' : '/en';
  return <section className="research-index" aria-label={locale === 'zh' ? '研究方向' : 'Research topics'}>{researchTopics[locale].map((topic, index) => <a className="research-topic-card" key={topic.slug} href={`${prefix}/research/${topic.slug}`}><span className="topic-number">{String(index + 1).padStart(2, '0')}</span><div><p className="section-kicker">{topic.kicker}</p><h2>{topic.title}</h2><p>{topic.body}</p><span className="topic-link">{locale === 'zh' ? '进入文献库' : 'Open literature library'} →</span></div></a>)}</section>;
}

function WorkTimeline({ locale }: { locale: Locale }) {
  return <section className="work-timeline">{workMilestones[locale].map((item, index) => <article className="work-entry" key={`${item.date}-${item.title}`}><div className="work-date"><time>{item.date}</time><span>{item.tag}</span><i aria-hidden="true" /></div><div className="work-entry-body"><p className="section-kicker">{String(index + 1).padStart(2, '0')} / {item.tag}</p><h2>{item.title}</h2><p>{item.body}</p>{item.source && <SourceLink href={item.href}>{item.source}</SourceLink>}<div className={`work-figure-grid ${(item.figures?.length || 0) > 2 ? 'work-figure-grid-featured' : ''}`}>{item.figures?.map((figure, figureIndex) => <figure className="work-figure" key={figure.src}><img src={figure.src} alt={figure.alt} /><figcaption><span>{String(figureIndex + 1).padStart(2, '0')}</span>{figure.caption}</figcaption></figure>)}</div></div></article>)}</section>;
}

function OrganizationsPage({ locale }: { locale: Locale }) {
  return <section className="organizations-section"><div className="organization-grid">{organizations[locale].map((org, index) => <a className="organization-card" key={org.name} href={org.href} target="_blank" rel="noreferrer"><span className="organization-number">{String(index + 1).padStart(2, '0')}</span><div className="organization-logo"><img src={org.logo} alt={`${org.name} logo`} /></div><div className="organization-copy"><p className="section-kicker">{org.meta}</p><h2>{org.name}</h2><p>{org.body}</p><span className="topic-link">{locale === 'zh' ? '官方网站' : 'Official website'} ↗</span></div></a>)}</div></section>;
}

export function ResearchLibraryPage({ locale, topic }: { locale: Locale; topic: ResearchTopic }) {
  const selected = researchTopics[locale].find((item) => item.slug === topic) || researchTopics[locale][0];
  const prefix = locale === 'zh' ? '' : '/en';
  const en = locale === 'en';
  return <SiteFrame locale={locale}><article className="library-page"><header className="library-hero"><a href={`${prefix}/research`}>← {en ? 'Research' : '相关研究'}</a><p className="eyebrow">PUBMED REFERENCES</p><h1>{selected.title}</h1><p>{selected.body}</p></header><section className="reference-section"><aside><p className="section-kicker">{en ? 'SELECTED LITERATURE' : '精选参考文献'}</p><strong>{researchReferences[topic].length}</strong><span>{en ? 'verified PubMed records' : '条 PubMed 记录'}</span></aside><ol className="reference-list">{researchReferences[topic].map((ref, index) => <li key={ref.pmid}><span>{String(index + 1).padStart(2, '0')}</span><div><h2>{ref.title}</h2><p className="reference-citation">{ref.authors} · <em>{ref.journal}</em> · {ref.year}</p><p>{en ? ref.note : referenceNotesZh[ref.pmid]}</p><div className="reference-links"><a href={`https://pubmed.ncbi.nlm.nih.gov/${ref.pmid}/`} target="_blank" rel="noreferrer">PubMed · PMID {ref.pmid} ↗</a>{ref.doi && <a href={`https://doi.org/${ref.doi}`} target="_blank" rel="noreferrer">DOI ↗</a>}</div></div></li>)}</ol></section></article></SiteFrame>;
}

function formatPaper(paper: string) {
  const journals = ['Eur J Nucl Med Mol Imaging','Ann Clin Transl Neurol','CNS Neurosci Ther','Cardiovascular Research','Communications Biology','Proc Natl Acad Sci U S A','J Neurosci Res','Brain Stimulation','Annals of Neurology','JAMA Neurology','Neurotherapeutics','Pediatr Investig','Behav Brain Funct','Chin Med J (Engl)','Brain Commun','Neurobiol Dis','Acta Epileptol','Brain Stimul','Cardiovasc Res','Commun Biol','JAMA Neurol','Nat Commun','Hum Brain Mapp','Ann Neurol','Neuroimage','Epilepsia','Neurology','Genes Dis','Eye (Lond)','Hear Res','Seizure','Brain'];
  const highlighted = new Set(['Ren L', ...journals]);
  const escaped = [...highlighted].sort((a, b) => b.length - a.length).map((item) => item.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  return paper.split(new RegExp(`(${escaped.join('|')})`, 'g')).map((part, index) => highlighted.has(part) ? <strong key={`${part}-${index}`}>{part}</strong> : part);
}

function PIPage({ locale }: { locale: Locale }) {
  const en = locale === 'en';
  return <section className="pi-onepage"><figure className="pi-portrait"><img src="/pi/ren-liankun.jpg" alt={en ? 'Professor Liankun Ren' : '任连坤教授'} /></figure><div className="pi-onepage-copy"><p className="eyebrow">PRINCIPAL INVESTIGATOR</p><h1>{en ? 'Liankun Ren, MD, PhD' : '任连坤'}</h1><div className="pi-bio"><p>{en ? 'Chief physician, professor, and doctoral supervisor in Neurology at Xuanwu Hospital, Capital Medical University; Deputy Director of the Epilepsy Diagnosis and Treatment Center of Capital Medical University; Director of the Epilepsy Center and Sleep Medicine at the Jinan Regional Center of Xuanwu Hospital, National Center for Neurological Disorders; Director of Sleep Medicine; and Beijing High-level Innovation and Entrepreneurship Talent Program Dengfeng Talent.' : '首都医科大学宣武医院神经内科主任医师，教授，博士生导师，首都医科大学癫痫诊疗中心副主任，国家神经疾病医学中心宣武医院济南区域中心癫痫中心主任、睡眠医学主任，北京“高创计划”登峰人才。'}</p><p>{en ? 'Professor Ren serves in multiple national and regional epilepsy, EEG, neuroelectrophysiology, and neuroscience societies. He was a major contributor to the 2025 National Science and Technology Progress Award Second Prize, received the 2023 Hebei Medical Science and Technology Award First Prize, and was recognized as an outstanding expert by the China Association Against Epilepsy on its 20th anniversary.' : '中国医师学会神经内科分会癫痫与脑电图学组副组长，中国抗癫痫协会脑电图与神经电生理分会副主任委员，北京医学会脑电图及神经电生理学分会主任委员，北京神经科学学会脑电生理与脑节律疾病专委会主任委员，北京神经科学学会脑功能疾病与认知发育专委会副主任委员，中华医学会神经病学分会癫痫与脑电图学组委员。2025 年度国家科学技术进步二等奖主要完成人，获 2023 年度河北省医学科技奖一等奖，获评中国抗癫痫协会成立 20 周年“行业杰出专家”。'}</p><p>{en ? 'His work focuses on treatment and electrophysiological mechanisms of drug-resistant epilepsy. He proposed and validated new mechanisms and targets for neuromodulation therapy in epilepsy, with related studies published in Brain, Brain Stimulation, MedComm, Annals of Neurology, Neurology, Cardiovascular Research, Epilepsia, and other journals. He has translated or edited academic books, led national research projects, and contributed to Chinese guidelines and expert consensuses on epilepsy and clinical neurophysiology.' : '致力于难治性癫痫的治疗及电生理机制研究，在国际上提出并验证了神经调控治疗癫痫的新机制及新靶点，相关研究成果发表于 Brain、Brain Stimulation、MedComm、Annals of Neurology、Neurology、Cardiovascular Research、Epilepsia 等杂志。主译及主编多项学术专著，主持多项国家级课题，参与及执笔我国多项癫痫和脑电生理指南和共识的撰写。'}</p></div><div className="pi-publications-inline"><h2>{en ? 'Recent publications' : '近期发表论文'}</h2><ol>{piPapers.map((paper) => <li key={paper}>{formatPaper(paper)}</li>)}</ol></div></div></section>;
}

function SourceLink({ href, children }: { href?: string; children: ReactNode }) { return href ? <a className="source-link" href={href} target="_blank" rel="noreferrer">{children} ↗</a> : <p className="source-link">{children}</p>; }
