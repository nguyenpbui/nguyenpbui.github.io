/* ============================================================
   data.js — ALL EDITABLE CONTENT FOR YOUR WEBSITE
   
   This is the only file you need to edit to update content.
   After editing, just refresh your browser.
   ============================================================ */

const SITE_DATA = {

  /* ── PERSONAL INFO ──────────────────────────────────────── */
  name: "Phuoc-Nguyen Bui",
  title: "AI Researcher & Engineer",
  tagline: "AI researcher specializing in computer vision and medical image analysis. PhD from Sungkyunkwan University, with expertise in multi-modal learning, segmentation, and developing state-of-the-art models for real-world medical AI systems.",
  affiliation: "Superintelligence Lab, Sungkyunkwan University",
  location: "Suwon, South Korea",
  photo: "images/portrait1.jpg",         // ← replace with your photo filename
  cv_file: "CV.pdf",               // ← replace with your CV filename
  tags: ["Computer Vision", "Medical Image Analysis", "Multi-modal Learning"],

  /* ── STATS ──────────────────────────────────────────────── */
  stats: [
    { number: "16+", label: "Total Publications" },
    { number: "4",   label: "Years Research" },
    { number: "2",   label: "Industry Products" },
    { number: "1",   label: "Patent Submitted" },
  ],

  /* ── ABOUT ──────────────────────────────────────────────── */
  about: [
    `I am an AI researcher and engineer specializing in computer vision and medical image analysis,
     currently based in Suwon, South Korea. I completed my PhD in AI Systems Engineering at
     Sungkyunkwan University (GPA: 4.36/4.5) under the supervision of Professor Hyunseung Choo
     at the Superintelligence Lab, where my dissertation focused on deep image analysis with
     multi-scale, multi-task, and multi-modal learning.`,

    `In parallel with my academic research, I work as a Research Engineer at <strong>SKAI X Inc.</strong>
     — an AI healthcare company led by Prof. Choo — where my research directly powers real-world
     clinical products. Specifically, my work on eye disease analysis from fundus and OCT images is
     integrated into <strong>SKAI Eyes</strong>, an AI-driven platform for intra/cross/inter-domain
     retinal image analysis used in clinical settings.`,

    `My research spans multi-modal vision-language models, semi-supervised and unsupervised domain
     adaptation, segmentation, and classification across various medical imaging modalities including
     MRI, chest X-rays, fundus photography, and OCT. I am also an active reviewer for top-tier venues
     including IEEE TPAMI, ICCV, AAAI, and MICCAI, and an organizer of the IMCOM international
     conference.`,
  ],

  /* ── PUBLICATIONS ───────────────────────────────────────── 
     type: "journal" | "conference" | "preprint"
     image: filename in images/ folder (e.g. "images/pub_miccai2024.jpg")
     badge: optional highlighted label (e.g. "Oral", "Top 11%")
     doi: optional DOI link
  ─────────────────────────────────────────────────────────── */
  publications: [
    {
      year: "2026",
      image: "images/sista.PNG",
      title: "Representation Learning with Semantic-aware Instance and Sparse Token Alignments",
      authors: "<strong>Phuoc-Nguyen Bui*</strong>, Toan Duc Nguyen*, Duc-Tai Le, Junghyun Bum, Hyunseung Choo",
      venue: "28th International Conference on Pattern Recognition (ICPR) 2026",
      type: "conference",
      doi: "https://doi.org/10.48550/arXiv.2601.08165",
    },
    {
      year: "2025",
      image: "images/resformer.PNG",
      title: "Multi-scale Feature Enhancement in Multi-task Learning for Medical Image Analysis",
      authors: "<strong>Phuoc-Nguyen Bui</strong>, Duc-Tai Le, Junghyun Bum, Van-Nguyen Pham, Hyunseung Choo",
      venue: "Artificial Intelligence in Medicine",
      type: "journal",
      doi: "https://doi.org/10.1016/j.artmed.2025.103338",
    },
    {
      year: "2025",
      image: "images/sam-refiser.PNG",
      title: "Unsupervised Domain Adaptation with SAM-RefiSeR for Enhanced Brain Tumor Segmentation",
      authors: "Dillan Imans*, <strong>Phuoc-Nguyen Bui*</strong>, Duc-Tai Le, Hyunseung Choo",
      venue: "IEEE BIBM 2025",
      type: "conference",
    },
    {
      year: "2025",
      image: "images/attn-adapter.PNG",
      title: "Attn-Adapter: Attention Is All You Need for Few-shot Learner of Vision-Language Models",
      authors: "<strong>Phuoc-Nguyen Bui*</strong>, Khanh-Binh Nguyen*, Hyunseung Choo",
      venue: "ICCV – LIMIT Workshop 2025",
      type: "conference",
    },
    {
      year: "2025",
      image: "images/promim.PNG",
      title: "Accelerating Conditional Prompt Learning via Masked Image Modeling for Vision-Language Models",
      authors: "<strong>Phuoc-Nguyen Bui*</strong>, Khanh-Binh Nguyen*, Hyunseung Choo",
      venue: "ACM MM – LAVA Workshop 2025",
      type: "conference",
      badge: "Oral",
    },
    {
      year: "2024",
      image: "images/mmiunet.PNG",
      title: "Visual-Textual Matching Attention for Lesion Segmentation in Chest Images",
      authors: "<strong>Phuoc-Nguyen Bui</strong>, Duc-Tai Le, Hyunseung Choo",
      venue: "MICCAI 2024",
      type: "conference",
      badge: "Early Accepted · Top 11%",
      doi: "https://doi.org/10.1007/978-3-031-72114-4_67",
    },
    {
      year: "2023",
      image: "images/ffss.PNG",
      title: "Semi-supervised Learning with Fact-forcing for Medical Image Segmentation",
      authors: "<strong>Phuoc-Nguyen Bui</strong>, Duc-Tai Le, Junghyun Bum, Seongho Kim, Su Jeong Song, Hyunseung Choo",
      venue: "IEEE Access",
      type: "journal",
      doi: "https://doi.org/10.1109/ACCESS.2023.3313646",
    },
    {
      year: "2023",
      image: "images/mslsrn.PNG",
      title: "Multi-scale Learning with Sparse Residual Networks for Multi-disease Diagnosis in OCT",
      authors: "<strong>Phuoc-Nguyen Bui</strong>, Duc-Tai Le, Junghyun Bum, Seongho Kim, Su Jeong Song, Hyunseung Choo",
      venue: "Bioengineering",
      type: "journal",
      doi: "https://doi.org/10.3390/bioengineering10111249",
    },
    {
      year: "2022",
      image: "images/fdse.PNG",
      title: "Image Denoising Using Fully Connected Network with Reinforcement Learning",
      authors: "<strong>Phuoc-Nguyen Bui</strong>, Van-Vi Vo, Duc-Tai Le, Hyunseung Choo",
      venue: "FDSE 2022",
      type: "conference",
      doi: "https://doi.org/10.1007/978-981-19-8069-5_46",
    },
    {
      year: "2021",
      image: "images/t2f.PNG",
      title: "Text-to-Face Generation Using Multi-Scale Gradients Conditional Generative Adversarial Networks",
      authors: "<strong>Phuoc-Nguyen Bui</strong>, Duc-Tai Le, Hyunseung Choo",
      venue: "Annual Conference of KIPS 2021",
      type: "conference",
      badge: "Excellent Paper",
    },
  ],

  /* ── PREPRINTS ───────────────────────────────────────────── */
  preprints: [
    {
      image: "images/ace.PNG",
      title: "Adaptive Cache Enhancement for Test-Time Adaptation of Vision-Language Models",
      authors: "Khanh-Binh Nguyen*, <strong>Phuoc-Nguyen Bui*</strong>, Hyunseung Choo, Duc Thanh Nguyen",
    },
    {
      image: "images/cgmd.PNG",
      title: "Clinical Graph-Mediated Distillation for Unpaired MRI-to-CFI Hypertension Prediction",
      authors: "Dillan Imans*, <strong>Phuoc-Nguyen Bui*</strong>, Duc-Tai Le, Hyunseung Choo",
    },
    {
      image: "images/reva.PNG",
      title: "Response-Aware Multimodal Learning for Post-Treatment Visual Acuity Forecasting",
      authors: "<strong>Phuoc-Nguyen Bui*</strong>, Van-Vi Vo*, Duc-Tai Le, Junghyun Bum, Van-Nguyen Pham, Ki-Young Kim, Seung-Young Yu, Hyunseung Choo",
    },
    {
      image: "images/bca.PNG",
      title: "Bidirectional Cross-Modal Attention with Deep Alignment for 3D Brain Tumor Segmentation",
      authors: "Kim-Ngoc Thi Le*, <strong>Phuoc-Nguyen Bui*</strong>, Duc-Tai Le, Hyunseung Choo",
    },
    {
      image: "images/odoc.PNG",
      title: "Vascular Anatomical Resonance for Domain Generalization in Fundus OD/OC Segmentation",
      authors: "Daeun Lee, Juchan Kim, Seonghyeon Ko, <strong>Phuoc-Nguyen Bui*</strong>, Duc-Tai Le, Hyunseung Choo",
    },
  ],

  /* ── PROJECTS ───────────────────────────────────────────── */
  projects: [
    {
      // icon: "👁️",
      image: "images/oct_classification.jpg",
      title: "SKAI Eyes — AI-Driven Retinal Analysis Platform",
      description: "Explanable retinal disease classification using optical coherence tomography (OCT) images.",
      link: "https://www.skaix.com/main/theme/skaix/html/platform/01.php",
      linkText: "View Product",
    },
    {
      // icon: "👁️",
      image: "images/htn_classification.jpg",
      title: "SKAI Brains — AI-Driven Brain Analysis Platform",
      description: "Multi-modal hypertension (HTN) classification using conventional fundus images (CFI) and brain MRI images.",
      link: "https://www.skaix.com/main/theme/skaix/html/platform/04.php",
      linkText: "View Product",
    },
    // {
    //   icon: "🧠",
    //   title: "SAM-RefiSeR: Robust Brain Tumor MRI Segmentation",
    //   description: "A two-phase unsupervised domain adaptation framework for brain tumor segmentation that adapts models to new MRI scanners and acquisition protocols without additional labels. Achieves state-of-the-art tumor boundary quality under challenging domain shifts using the Segment Anything Model (SAM).",
    //   link: "#research",
    //   linkText: "View Publication",
    // },
    // {
    //   icon: "🫁",
    //   title: "MMI-UNet: Multi-modal Chest X-ray Lesion Segmentation",
    //   description: "A multi-modal UNet that fuses visual and textual features via a novel Image–Text Matching module. Achieves SOTA performance on chest X-ray lesion segmentation and outperforms uni-modal methods even when trained on only 15% of the labeled data.",
    //   link: "#research",
    //   linkText: "View Publication",
    // },
    // {
    //   icon: "🔬",
    //   title: "Multi-task Learning for Medical Image Analysis",
    //   description: "A UNet-based multi-task framework with a novel ResFormer encoder block that unifies classification and segmentation. Integrates local convolutional context with global Transformer dependencies. Supported by collaborative research grants of 60M KRW and 2B KRW.",
    //   link: "#research",
    //   linkText: "View Publication",
    // },
  ],

  /* ── CV — EDUCATION ─────────────────────────────────────── */
  education: [
    {
      years: "2021–2025",
      degree: "PhD in AI Systems Engineering",
      institution: "Sungkyunkwan University, South Korea",
      highlights: [
        { text: "GPA: 4.36/4.5 · Foreigner Scholarship (every semester)", style: "highlight" },
        { text: "Advisor: Prof. Hyunseung Choo", style: "sub" },
        { text: '"Deep Image Analysis in Medical AI with Multi-scale, Multi-task, and Multi-modal Learning"', style: "sub" },
      ],
    },
    {
      years: "2016–2020",
      degree: "B.Eng in Control Engineering & Automation (Honor Program)",
      institution: "Ho Chi Minh City University of Technology, Vietnam",
      highlights: [
        { text: "GPA: 8.17/10", style: "highlight" },
        { text: "Advisor: Dr. Nguyen Hoang Giap", style: "sub" },
      ],
    },
  ],

  /* ── CV — EXPERIENCE ────────────────────────────────────── */
  experience: [
    {
      years: "Feb 2021 – Present",
      role: "Medical AI Researcher",
      org: "Superintelligence Lab, Sungkyunkwan University, South Korea",
      detail: "Multi-scale MTL models · Domain adaptation · Vision-language segmentation · Eye disease classification",
    },
    {
      years: "Feb 2025 – Present",
      role: "Research Engineer",
      org: "SKAI X Inc., Suwon, South Korea",
      detail: "AI research integrated into SKAI Eyes clinical platform for retinal image analysis and eye disease screening",
    },
    {
      years: "Jun 2020 –           Dec 2020",
      role: "AI Engineer",
      org: "Emage Development Co. Ltd, Vietnam",
      detail: "YOLO-based PCB defect detection with RL · Reduced processing time by 50%",
    },
    {
      years: "Jun 2019 – Dec 2019",
      role: "Embedded Software Engineer",
      org: "Robert Bosch Co. Ltd, Vietnam",
      detail: "Occupant Detection System for Renault–Nissan · Sensor-based algorithms for safety-critical embedded controllers",
    },
    {
      years: "Feb 2021 – Feb 2025",
      role: "Teaching Assistant — Algorithms & Web Programming",
      org: "Sungkyunkwan University, South Korea",
      detail: "Assignment & exam preparation, grading, and student feedback",
    },
  ],

  /* ── CV — AWARDS ────────────────────────────────────────── */
  awards: [
    // { year: "2024",      title: "Early Acceptance — Top 11%",                   org: "MICCAI 2024" },
    // { year: "2025",      title: "Oral Presentation",                             org: "ACM MM – LAVA Workshop 2025" },
    { year: "2021–2025", title: "Foreigner Scholarship (Every Semester)",        org: "Sungkyunkwan University" },
    { year: "2021",      title: "Excellent Paper Award",                         org: "Annual Conference of KIPS" },
    // { year: "Submitted", title: "Patent: AI for Multi-scale OCT Image Disease Classification & Lesion Segmentation", org: "" },
  ],
  /* ── CV — AWARDS ────────────────────────────────────────── */
  patents: [
    // { year: "2024",      title: "Early Acceptance — Top 11%",                   org: "MICCAI 2024" },
    // { year: "2025",      title: "Oral Presentation",                             org: "ACM MM – LAVA Workshop 2025" },
    // { year: "2021–2025", title: "Foreigner Scholarship (Every Semester)",        org: "Sungkyunkwan University" },
    // { year: "2021",      title: "Excellent Paper Award",                         org: "Annual Conference of KIPS" },
    { year: "Submitted", title: "Patent: AI for Multi-scale OCT Image Disease Classification & Lesion Segmentation", org: "Korean Patent" },
  ],
  /* ── CV — PROFESSIONAL ACTIVITIES ──────────────────────── */
  activities: [
    { role: "Reviewer",  title: "IEEE TPAMI, ESWA, ICCV, AAAI, MICCAI",       detail: "IEEE Trans. Pattern Analysis & Machine Intelligence · Expert Systems with Applications" },
    { role: "Organizer", title: "IMCOM International Conference",               detail: "International Conference on Ubiquitous Information Management and Communication" },
  ],

  /* ── CV — SKILLS ────────────────────────────────────────── */
  skills: ["Python", "C/C++", "MATLAB", "PyTorch", "PyTorch Lightning", "TensorFlow", "MONAI", "OpenCV", "Segmentation", "Vision-Language Models", "Domain Adaptation", "Multi-task Learning", "Prompt Learning", "Semi-supervised Learning"],
  languages: ["English", "Vietnamese (Native)"],

  /* ── CONTACT ────────────────────────────────────────────── */
  contact_intro: "I am actively seeking postdoctoral positions in computer vision, medical AI, and vision-language models. I'm also open to research collaborations and speaking opportunities. Feel free to reach out — I'm happy to connect!",
  contact_links: [
    { icon: "✉️", label: "Email",                href: "mailto:phuocnguyenbk15 at gmail dot com",                                        display: "phuocnguyenbk15 at gmail dot com",       sublabel: "Email" },
    { icon: "🎓", label: "Google Scholar",        href: "https://scholar.google.com/citations?user=klkN9d4AAAAJ&hl=en",                                               display: "Google Scholar",                  sublabel: "Full Publication List" },
    { icon: "🏢", label: "SKAI Eyes",             href: "https://www.skaix.com/main/theme/skaix/html/platform/01.php",             display: "SKAI X — SKAI Eyes",              sublabel: "Industry Product" },
    { icon: "💼", label: "LinkedIn",              href: "https://www.linkedin.com/in/phuoc-nguyen-bui-847984135/",                                                     display: "LinkedIn",                        sublabel: "Professional Network" },
    { icon: "🐙", label: "GitHub",                href: "https://github.com/nguyenpbui",                                                       display: "GitHub",                          sublabel: "Code & Projects" },
  ],

};
