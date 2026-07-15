import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

const PROJECT_DETAILS_DATA: Record<string, any> = {
  'reminder': {
    title: 'Re-MIND-eЯ',
    subtitle: 'A smart medication manager built to protect the people we love, featuring an Elderly Mode and a Care Circle alert network.',
    overview: 'Developed an AI-assisted medication reminder platform focused on accessibility and family peace of mind. It helps parents and grandparents take their medication on time through interactive Telegram bot pings and browser alerts, while keeping caregivers informed through automatic missed-dose notifications.',
    problem: [
      'Medication Non-Adherence:',
      'Patients (especially older or less tech-savvy users) frequently forget doses',
      'Family members experience constant worry and lack visibility into compliance',
      'Pill tracking is manual and error-prone, leading to sudden shortages',
      'How Re-MIND-eR solves this:',
      'Pings patients via interactive Telegram bots and web alerts',
      'Prompts for quick Taken, Snooze, or Skip confirmations',
      'Notifies designated Care Circle members if critical doses are missed',
      'Issues proactive warning alerts when pill supplies run low'
    ],
    architecture: `Patient & Caregiver Sign-up (Web/Telegram)
↓
Medication Scheduling & Inventory Input
↓
Adherence Scheduler & Cron Checker
↓
Active Pings (Telegram Bot / Web Push)
↓
Response: Taken / Snooze / Skip
↓
Missed Dose Escalation Trigger
↓
Care Circle Notifications (Telegram Alert)
↓
Daily Compliance Summary Generator`,
    architectureComponents: [
      'User Interface: Responsive React dashboard with a dedicated large-font Elderly Mode',
      'Notification Engine: Telegram Bot integration and browser notification pings',
      'State & Adherence Scheduler: Automatically tracks scheduling states and escalations',
      'Care Circle Gateway: Alerts family circles when critical doses are missed',
      'Pill Inventory Counter: Warns users when medication counts run low',
      'Health Vault: Secure storage for prescriptions and lab reports'
    ],
    techStack: {
      'Frontend & Styling': ['React', 'TypeScript', 'Tailwind CSS', 'GSAP Animations'],
      'Backend & APIs': ['Node.js', 'Express', 'Telegram Bot API'],
      'Database & State': ['PostgreSQL / MongoDB', 'JSON Web Tokens'],
      'Deployment': ['Vercel', 'Render']
    },
    githubUrl: 'https://github.com/Chaitanyakrishna294'
  },
  'voice-agent': {
    title: 'AI VOICE AGENT',
    subtitle: 'A conversational voice assistant prototype designed to interact with patients regarding medication schedules using speech recognition.',
    overview: 'Developed an AI-powered voice assistant prototype to help users, especially the elderly, manage their medication schedules through natural speech. The system acts as a warm, conversational agent that checks in on patients and answers questions about their prescriptions in real time.',
    problem: [
      'Accessibility Barriers:',
      'Standard mobile/web interfaces can be complex for elderly users',
      'Typing schedules manually is frustrating or physically challenging',
      'Missing physical alerts due to phones being placed away',
      'This prototype solves this by:',
      'Providing a natural voice-only conversational channel',
      'Using advanced Speech-to-Text and Text-to-Speech pipelines',
      'Employing Large Language Models to interpret scheduling intents'
    ],
    architecture: `User Speech Input
↓
Speech-to-Text (STT) Transcription
↓
FastAPI Backend Gateway
↓
Prompt-Engineered LLM (Intent Parsing)
↓
Schedule Database Query
↓
Response Synthesis (Text-to-Speech)
↓
Audio Playback / Voice Response`,
    architectureComponents: [
      'Audio Processing Pipeline: Captures and transcribes user voice streams with low latency',
      'FastAPI Gateway: Manages voice sessions and schedules backend data calls',
      'Prompt-Engineered LLM: Safely interprets patient intents without hallucinating medical data',
      'Text-to-Speech Engine: Generates human-like voice responses for the user'
    ],
    techStack: {
      'Backend & Frameworks': ['Python', 'FastAPI'],
      'Artificial Intelligence': ['Large Language Models (LLM)', 'Prompt Engineering'],
      'Speech Pipelines': ['Speech-to-Text (STT)', 'Text-to-Speech (TTS)'],
      'Database & Tools': ['SQLite', 'WebSockets']
    },
    githubUrl: 'https://github.com/Chaitanyakrishna294/ai-voice-agent'
  },
  'sst-reconstruction': {
    title: 'SST RECONSTRUCTION',
    subtitle: 'Reconstructed sea surface temperature data and detected marine heatwaves using U-Net and DDPM deep learning models.',
    overview: 'Developed an AI-driven climate analytics system for reconstructing incomplete Sea Surface Temperature (SST) satellite data and predicting marine heatwaves. The project leverages a hybrid deep learning pipeline combining U-Net and Denoising Diffusion Probabilistic Models (DDPM) to generate accurate and realistic SST reconstructions for environmental monitoring and climate analysis.',
    problem: [
      'Satellite-based SST datasets frequently suffer from:',
      'Missing regions caused by cloud cover and sensor failures',
      'Noisy or low-quality temperature readings',
      'Incomplete temporal and spatial ocean data',
      'Traditional interpolation techniques often fail to preserve fine ocean thermal structures and perform poorly during extreme climate conditions. This project addresses these limitations by:',
      'Reconstructing missing SST information with deep learning',
      'Improving spatial and thermal consistency of ocean temperature maps',
      'Detecting abnormal temperature anomalies for early marine heatwave prediction'
    ],
    architecture: `Satellite SST Dataset
↓
Data Preprocessing & Normalization
↓
Missing Region Simulation / Noise Injection
↓
U-Net Based SST Reconstruction
↓
DDPM Refinement & Denoising
↓
High-Quality Reconstructed SST Maps
↓
Temperature Anomaly Detection
↓
Marine Heatwave Prediction & Visualization`,
    architectureComponents: [
      'Preprocessing Layer: Cleans and normalizes SST satellite data',
      'U-Net Module: Learns spatial ocean temperature patterns and reconstructs missing regions',
      'DDPM Module: Refines reconstructed SST maps through probabilistic denoising',
      'Prediction Layer: Detects SST anomalies and identifies marine heatwave events',
      'Visualization Layer: Generates SST heatmaps and hotspot analysis outputs'
    ],
    techStack: {
      'Languages & Frameworks': ['Python', 'PyTorch / TensorFlow'],
      'Deep Learning Models': ['U-Net', 'DDPM (Denoising Diffusion Probabilistic Model)'],
      'Data Processing': ['NumPy', 'Pandas', 'Xarray'],
      'Visualization': ['Matplotlib', 'Seaborn'],
      'Dataset Sources': ['NOAA OISST Dataset', 'Copernicus Marine Data'],
      'Evaluation Metrics': ['RMSE', 'PSNR', 'SSIM']
    },
    githubUrl: 'https://github.com/Chaitanyakrishna294/SST_reconstruction'
  },
  'apple-disease-detection': {
    title: 'APPLE DISEASE DETECTION',
    subtitle: 'Designed an ML model-based image classification tool utilizing edge enhancement and YOLO, achieving 94% accuracy.',
    overview: 'Developed an AI-powered apple fruit disease detection system using a hybrid computer vision and deep learning pipeline that combines RGB image features with Canny Edge Detection for enhanced disease analysis. The system improves disease recognition by integrating color-based information with edge-based texture extraction to accurately identify infected regions in apple leaves and fruits.',
    problem: [
      'Apple crops are highly vulnerable to diseases such as:',
      'Apple Scab',
      'Black Rot',
      'Cedar Apple Rust',
      'Traditional manual inspection:',
      'is time-consuming',
      'requires agricultural expertise',
      'becomes difficult for large-scale farms',
      'may miss early-stage infections',
      'Conventional image classification models using only RGB data often fail to capture:',
      'fine lesion boundaries',
      'infection texture variations',
      'irregular diseased edges',
      'This project addresses these limitations by:',
      'combining RGB image information with Canny edge features',
      'improving infected region localization',
      'enhancing disease classification accuracy',
      'enabling faster and more reliable crop monitoring'
    ],
    architecture: `Apple Leaf/Fruit Image Dataset
↓
Image Preprocessing
(Resize, Normalize, Denoise)
↓
RGB Feature Extraction
+
Canny Edge Detection
(Edge & Texture Enhancement)
↓
RGB + Edge Feature Fusion
↓
CNN / Deep Learning Model
↓
Disease Classification
↓
Prediction & Visualization`,
    architectureComponents: [
      'Preprocessing Layer: Cleans and standardizes apple  fruit images',
      'RGB Feature Extraction: Captures color and texture information from infected areas',
      'Canny Edge Detection: Highlights disease boundaries, lesion edges, and infection patterns',
      'Feature Fusion Layer: Combines RGB and edge-based features for richer representation',
      'CNN Classification Module: Learns complex disease patterns for accurate prediction',
      'Evaluation Layer: Measures model performance using classification metrics',
      'Visualization Layer: Displays disease predictions and detected infected regions'
    ],
    techStack: {
      'Languages & Frameworks': ['Python', 'TensorFlow / PyTorch'],
      'Computer Vision & Deep Learning': ['OpenCV', 'Canny Edge Detection', 'CNN', 'Transfer Learning (ResNet / MobileNet / EfficientNet)'],
      'Data Processing': ['NumPy', 'Pandas'],
      'Visualization': ['Matplotlib', 'Seaborn'],
      'Dataset': ['PlantVillage Dataset', 'Custom Apple Disease Image Dataset'],
      'Evaluation Metrics': ['Accuracy', 'Precision', 'Recall', 'F1-Score', 'Confusion Matrix']
    },
    githubUrl: 'https://github.com/Chaitanyakrishna294/YOLO_APPLE'
  },
  'genai-feedback-intelligence': {
    title: <>GenAI -Ve Review Analyzer <h4 className="inline-block text-[0.5em] tracking-normal align-middle text-text-secondary/70">(Myntra)</h4></>,
    subtitle: 'Built an end-to-end GenAI pipeline analyzing live app reviews to classify complaints and visualize product improvement trends.',
    overview: 'Developed an end-to-end Generative AI–powered customer feedback intelligence system for analyzing live user reviews of the Myntra app from the Google Play Store. The project automates review collection, filters negative customer feedback, performs AI-driven issue analysis using Google Gemini, and generates actionable business insights through data visualization.',
    problem: [
      'Large-scale e-commerce applications like Myntra receive thousands of customer reviews daily, making manual analysis:',
      'time-consuming',
      'inefficient',
      'difficult to scale',
      'Traditional review analysis methods struggle to:',
      'identify recurring customer pain points quickly',
      'summarize large volumes of feedback',
      'generate structured insights for product teams',
      'This project solves the problem by:',
      'automatically collecting live customer reviews',
      'filtering negative feedback',
      'using Generative AI to classify and summarize issues',
      'visualizing dominant customer complaints for faster decision-making'
    ],
    architecture: `Google Play Store Reviews
↓
Live Review Collection
(google-play-scraper)
↓
Negative Review Filtering
↓
GenAI-Based Analysis
(Google Gemini API)
↓
Issue Classification & Summarization
↓
Structured CSV Generation
↓
Visualization & Insight Dashboard`,
    architectureComponents: [
      'Data Collection Layer: Fetches live Myntra reviews from the Google Play Store',
      'Filtering Layer: Extracts negative customer feedback for targeted analysis',
      'GenAI Analysis Module: Uses Google Gemini to classify and summarize customer complaints',
      'Data Processing Layer: Stores structured AI-generated insights in CSV format',
      'Visualization Layer: Generates charts highlighting major issue categories and complaint trends'
    ],
    techStack: {
      'Programming & Environment': ['Python 3.13'],
      'Generative AI': ['Google Gemini Flash Lite API'],
      'Libraries & Tools': ['Pandas', 'Matplotlib', 'google-play-scraper', 'python-dotenv'],
      'Data Storage': ['CSV'],
      'Features Implemented': ['Live review scraping', 'Negative sentiment filtering', 'AI-powered issue classification', 'Complaint summarization', 'Visualization of customer pain points', 'Structured analytics pipeline']
    },
    githubUrl: 'https://github.com/Chaitanyakrishna294/Myntra_Genai'
  }
};

// Routing ID Aliases to support multiple routes
PROJECT_DETAILS_DATA['apple-disease'] = PROJECT_DETAILS_DATA['apple-disease-detection'];
PROJECT_DETAILS_DATA['genai-review'] = PROJECT_DETAILS_DATA['genai-feedback-intelligence'];

// Parser helper to render raw ASCII flowcharts as a premium visual vertical timeline
const renderArchitectureFlow = (archString: string) => {
  const steps = archString
    .split('\n')
    .map(step => step.trim())
    .filter(step => step && step !== '↓' && step !== '→');

  return (
    <div className="flex flex-col items-stretch gap-6 relative pl-8 before:absolute before:left-[15px] before:top-4 before:bottom-4 before:w-[2px] before:bg-primary/20">
      {steps.map((step, idx) => {
        // Capture parenthetical details, e.g. "(google-play-scraper)" or "(Resize, Normalize, Denoise)"
        const subtextMatch = step.match(/\(([^)]+)\)/);
        const subtext = subtextMatch ? subtextMatch[0] : '';
        const maintext = subtext ? step.replace(subtext, '').trim() : step;

        return (
          <div key={idx} className="relative flex items-start gap-4 group">
            {/* Timeline Node Connector dot */}
            <div className="absolute left-[-29px] top-1.5 w-[14px] h-[14px] rounded-full border-2 border-primary bg-bg-primary group-hover:bg-primary transition-colors duration-300 z-10" />
            
            <div className="bg-bg-secondary border border-border-subtle p-5 rounded-[16px] shadow-level-1 w-full hover:shadow-level-2 hover:border-primary/30 transition-all duration-300">
              <div className="flex items-center justify-between gap-4 mb-1">
                <span className="font-mono text-xs text-primary font-semibold uppercase tracking-wider">Step 0{idx + 1}</span>
              </div>
              <h4 className="font-sans font-bold text-text-primary text-base leading-snug">{maintext}</h4>
              {subtext && (
                <p className="font-mono text-xs text-text-secondary mt-1">{subtext}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const projectIndex = location.state?.projectIndex;
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    if (id && PROJECT_DETAILS_DATA[id]) {
      setData(PROJECT_DETAILS_DATA[id]);
    }
    // Scroll to top when loaded
    window.scrollTo(0, 0);
  }, [id]);

  if (!data) return <div className="min-h-screen bg-bg-primary text-text-primary flex items-center justify-center font-mono">LOADING...</div>;

  const handleBack = () => {
    if (id === 'reminder') {
      navigate('/#currently-building');
    } else if (projectIndex !== undefined) {
      navigate(`/?project=${projectIndex}#projects`);
    } else {
      navigate('/#projects');
    }
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary pt-32 pb-24 px-6 md:px-20 relative z-10 selection:bg-primary/20 selection:text-text-primary">
      {/* Soft atmospheric background gradient to match hero sky */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle,_var(--color-cloud-blue)_0%,_transparent_70%)] opacity-20 pointer-events-none" />
      
      <div className="max-w-5xl mx-auto relative z-10">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={handleBack}
          className="mb-12 font-mono text-sm tracking-widest text-text-secondary hover:text-primary transition-colors flex items-center gap-2 group cursor-pointer"
        >
          <span className="transform group-hover:-translate-x-2 transition-transform">&lt;</span> BACK TO ARCHIVE
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <div role="heading" aria-level={1} className="font-display text-5xl md:text-8xl font-bold leading-none mb-6 text-text-primary">{data.title}</div>
          <p className="font-sans text-xl md:text-2xl text-text-secondary font-light max-w-3xl leading-[1.6]">{data.subtitle}</p>
        </motion.div>

        <div className="space-y-24">
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="font-mono text-sm tracking-[0.2em] text-text-secondary/60 mb-8 border-b border-border-subtle pb-4 uppercase">01. Overview</h2>
            <p className="font-sans text-lg md:text-xl text-text-secondary leading-relaxed font-light">{data.overview}</p>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="font-mono text-sm tracking-[0.2em] text-text-secondary/60 mb-8 border-b border-border-subtle pb-4 uppercase">02. Problem It Solves</h2>
            <div className="font-sans text-lg md:text-xl text-text-secondary leading-relaxed font-light space-y-4">
              {data.problem.map((p: string, idx: number) => (
                <p key={idx} className={p.includes(':') ? 'mt-6 font-semibold text-text-primary' : 'pl-4 border-l border-primary/20'}>
                  {p}
                </p>
              ))}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="font-mono text-sm tracking-[0.2em] text-text-secondary/60 mb-8 border-b border-border-subtle pb-4 uppercase">03. System Architecture</h2>
            <div className="grid lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-7">
                {renderArchitectureFlow(data.architecture)}
              </div>
              <div className="lg:col-span-5 space-y-6">
                <h3 className="font-sans text-2xl font-bold text-text-primary mb-6">Components</h3>
                {data.architectureComponents.map((comp: string, idx: number) => {
                  const [title, desc] = comp.split(': ');
                  return (
                    <div key={idx} className="border-l-2 border-primary/45 pl-6">
                      <h4 className="font-sans font-semibold text-text-primary text-lg mb-1">{title}</h4>
                      <p className="font-sans text-text-secondary font-light text-sm">{desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <h2 className="font-mono text-sm tracking-[0.2em] text-text-secondary/60 mb-8 border-b border-border-subtle pb-4 uppercase">04. Tech Stack</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(data.techStack).map(([category, items]: [string, any], idx) => (
                <div key={idx} className="bg-bg-secondary border border-border-subtle p-6 rounded-card shadow-level-1">
                  <h3 className="font-mono text-xs tracking-widest text-text-secondary/60 mb-6 uppercase font-bold">{category}</h3>
                  <ul className="space-y-3">
                    {items.map((item: string, i: number) => (
                      <li key={i} className="font-sans text-text-secondary flex items-start gap-3">
                        <span className="text-primary mt-0.5">▹</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.section>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-32 pt-12 border-t border-border-subtle flex justify-center"
        >
          <button
            onClick={handleBack}
            className="font-mono text-sm tracking-widest text-text-secondary hover:text-white transition-all duration-350 flex items-center gap-2 group border border-border-subtle rounded-full px-8 py-4 hover:bg-primary hover:border-primary hover:shadow-level-2 cursor-pointer"
          >
            <span className="transform group-hover:-translate-x-2 transition-transform">&lt;</span> BACK TO ARCHIVE
          </button>
        </motion.div>
      </div>
    </div>
  );
}
