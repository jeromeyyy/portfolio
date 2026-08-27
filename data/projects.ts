import { Project } from "@/lib/types";

export const projectsData: Project[] = [
  {
    slug: "sentinel-ai",
    title: "Sentinel AI",
    subtitle: "AI-Powered Surveillance & Threat Detection System",
    tagline:
      "Real-time intelligent multi-camera surveillance architecture with zone-based YOLOv8 threat analysis, async WebSocket alerting, and LLM incident summarization.",
    description:
      "Sentinel AI is a production-grade automated surveillance platform engineered for campus and institutional security. It ingests multi-camera RTSP video feeds, applies real-time YOLOv8 object detection with zone-specific heuristics (crowds, vehicle breaches, fights, and unauthorized phone usage), and delivers instant notifications over WebSockets while generating automated incident PDF reports.",
    overview:
      "Engineered to bridge the gap between passive CCTV feeds and proactive threat mitigation. Features a shared detector singleton that optimizes GPU memory usage by 50% across concurrent streams, along with an EventCooldownManager to prevent alert flooding while reliably catching escalations.",
    problemSolved:
      "Traditional security monitoring requires constant manual human vigilance, leading to delayed incident response and missed security breaches across large multi-zone facilities.",
    technologies: [
      "Next.js",
      "FastAPI",
      "Python",
      "YOLOv8",
      "OpenCV",
      "WebSockets",
      "PostgreSQL",
      "RTSP Streaming",
      "Docker",
      "Tailwind CSS",
    ],
    keyFeatures: [
      "Real-time YOLOv8 object detection & spatial tracking across live video streams",
      "Four specialized detection zones: Outgate, Corridor, School Ground, and Classroom",
      "Async WebSocket alert broadcast pipeline with per-client state synchronization",
      "SharedDetectors singleton architecture cutting model GPU footprint by ~50%",
      "EventCooldownManager preventing alert saturation while preserving escalation sensitivity",
      "AI-driven incident summary generation and downloadable PDF audit reports",
      "Multi-tenant data isolation and camera grid layout management",
    ],
    zones: [
      {
        name: "Outgate Zone",
        detects: "Vehicle movement, gate obstructions, unauthorized perimeter crossings",
        classes: "car, bus, truck, motorcycle, person",
      },
      {
        name: "Corridor Zone",
        detects: "Crowd congestion, abnormal gathering formations, physical altercations",
        classes: "person",
      },
      {
        name: "School Ground",
        detects: "Large crowd surges, violent disputes, restricted boundary violations",
        classes: "person",
      },
      {
        name: "Classroom Zone",
        detects: "Unauthorized electronic device / mobile phone usage during examinations",
        classes: "person, cell phone",
      },
    ],
    architecture: {
      description:
        "Microservices design separating RTSP video frame ingestion, GPU inference worker, FastAPI event scoring engine, and Next.js live monitoring dashboard.",
      flow: [
        "RTSP Camera Streams → Video Ingestion & Frame Normalization",
        "YOLOv8 Inference Worker → Zone Bounding Box & Class Filtering",
        "FastAPI Scoring Engine → EventCooldownManager & Threshold Evaluation",
        "Async WebSocket Bus → Live Alert Broadcasting to Connected Dashboards",
        "Incident Logging Store → Automated LLM Summaries & PDF Generation",
      ],
      diagram: `
+----------------+      +---------------------+      +---------------------+
|  RTSP Cameras  | ---> |   YOLOv8 Workers    | ---> |   FastAPI Engine    |
|  (Live Feeds)  |      | (Shared Detectors)  |      |  (Cooldown + Score) |
+----------------+      +---------------------+      +----------+----------+
                                                                |
                                             +------------------+------------------+
                                             |                                     |
                                    +--------v--------+                   +--------v--------+
                                    | WebSockets Bus  |                   | PostgreSQL DB   |
                                    | (Instant Alert) |                   | (Incidents/PDF) |
                                    +--------+--------+                   +-----------------+
                                             |
                                    +--------v--------+
                                    | Next.js Client  |
                                    | (Monitor Grid)  |
                                    +-----------------+
`,
    },
    category: "AI / Computer Vision",
    metrics: [
      { label: "Memory Savings", value: "50% GPU Reduction" },
      { label: "Alert Latency", value: "< 250ms Delivery" },
      { label: "Zone Handlers", value: "4 Dedicated Engines" },
    ],
    github: "https://github.com",
    demo: "https://github.com",
    featured: true,
  },
  {
    slug: "deepsea-ai",
    title: "DeepSea AI",
    subtitle: "Environmental DNA (eDNA) Analysis & Marine Species Classification",
    tagline:
      "A deep learning bioinformatics platform processing high-throughput environmental DNA sequences for rapid marine biodiversity assessment and species classification.",
    description:
      "DeepSea AI processes complex environmental DNA (eDNA) sequences to identify marine taxa and analyze biodiversity shifts. By fusing Convolutional Neural Networks (CNN) for motif extraction and Bidirectional Long Short-Term Memory (BiLSTM) for long-range genomic dependency modeling, the platform enables scalable biodiversity monitoring without destructive physical sampling.",
    overview:
      "Designed for marine biologists and environmental researchers, DeepSea AI offers modular sequence preprocessing, tokenization, geospatial mapping with PostgreSQL/PostGIS, and REST API microservices for automated taxonomic classification.",
    problemSolved:
      "Traditional marine biodiversity assessments rely on physical trawling and visual taxonomist surveys, which are time-consuming, expensive, and damaging to delicate marine ecosystems.",
    technologies: [
      "Next.js",
      "FastAPI",
      "Express.js",
      "Python",
      "CNN",
      "BiLSTM",
      "PyTorch",
      "PostgreSQL",
      "PostGIS",
      "Docker",
    ],
    keyFeatures: [
      "High-throughput raw genomic sequence parsing and k-mer tokenization pipeline",
      "Hybrid CNN + BiLSTM deep learning model capturing local motifs & long-range sequence context",
      "Spatio-temporal species distribution mapping via PostgreSQL & PostGIS extensions",
      "Modular, reusable bioinformatics processing components designed for cloud scalability",
      "Interactive data dashboard for taxonomic breakdown, abundance curves, and habitat health",
      "Containerized microservice architecture for zero-friction reproducibility",
    ],
    architecture: {
      description:
        "End-to-end biological data pipeline decoupling sequence ingestion, deep learning inference, and spatial visualization.",
      flow: [
        "Raw eDNA FASTQ/FASTA Ingestion → Preprocessing & Quality Trimming",
        "K-Mer Feature Extraction → Vector Embedding Layer",
        "CNN Feature Extraction → 1D Spatial Motif Recognition",
        "BiLSTM Network → Bidirectional Context & Sequence Classification",
        "Taxonomic Output Engine → PostGIS Habitat Mapping & Next.js Analytics",
      ],
      diagram: `
+------------------+      +---------------------+      +---------------------+
| Raw eDNA Samples | ---> | Sequence Processing | ---> |   K-Mer Embedding   |
| (FASTA / FASTQ)  |      | (Clean & Tokenize)  |      +----------+----------+
+------------------+      +---------------------+                 |
                                                                  v
                                                       +---------------------+
                                                       |     CNN Layers      |
                                                       |  (Motif Extraction) |
                                                       +----------+----------+
                                                                  |
                                                                  v
                                                       +---------------------+
                                                       |   BiLSTM Network    |
                                                       | (Sequence Context)  |
                                                       +----------+----------+
                                                                  |
                                                                  v
                                                       +---------------------+
                                                       | Species Prediction  |
                                                       |  & PostGIS Mapping  |
                                                       +---------------------+
`,
    },
    category: "Deep Learning / Bioinformatics",
    metrics: [
      { label: "Model Architecture", value: "Hybrid CNN + BiLSTM" },
      { label: "Spatial Engine", value: "PostGIS Geo-DB" },
      { label: "Deployment", value: "Docker Microservices" },
    ],
    github: "https://github.com",
    demo: "https://github.com",
    featured: true,
  },
];
