/* ==========================================================================
   KEY RESEARCH PROJECTS
   --------------------------------------------------------------------------
   Each project is one block between { and }. To add a project, copy a whole
   block including its braces and the comma after it, then edit the parts.

     years    the dates shown above the title
     title    the project title
     side     one short line under the title (journal, award, status)
     summary  the description. Keep it to two or three sentences.
     media    the pictures and videos. See the note at the bottom of this file.
     links    the row of links at the end
   ========================================================================== */

const PROJECTS = {

  title: "Selected research projects",

  intro: `
    Some examples of projects that tell part of the story of my research.
  `,

  items: [

    /* ---------------------------------------------------------------- */
    {
      years: "2017&ndash;2023",
      title: "A real-time cortico-muscular coupling system for ALS",
      side: "Doctoral work &middot; nominated for the International BCI Award 2023",
      summary: `
During my MSc and PhD, I worked on decoding large-scale brain activity using brain-computer interface (BCI), motivated by patients who had lost the ability to communicate. In my master thesis, We designed periodic, quasi-periodic, and chaotic visual and auditory stimulation patterns that made BCI use less tiring. For my PhD thesis, I focused on amyotrophic lateral sclerosis (ALS), where sensorimotor dysfunction still has no reliable early biomarker. Using high-density electroencephalogram-electromyogram (EEG-EMG), magnetic resonance imaging (MRI), and nonlinear dynamics, I developed a cortico-muscular coupling index as a putative early indicator of sensorimotor dysfunction. This work produced several publications, a real-time assessment system, a national patent, a 2023 international BCI Award nomination, and national brain-mapping funding.
      `,
      media: [
        {
          video: "videos/bci-award-als-system.mp4",
          poster: "images/poster-bci-award.jpg",
          caption: "System demonstration submitted to the International BCI Award, 2023."
        }
      ],
      links: [
        { label: "BCI Award 2023", href: "https://www.bci-award.com/2023" },
        { label: "Method paper, PLOS ONE", href: "https://doi.org/10.1371/journal.pone.0270757" },
        { label: "Book chapter", href: "https://doi.org/10.1007/978-3-031-80497-7_9" },
        { label: "Podcast", href: "https://www.bci-award.com/BCI-Podcast" }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      years: "2023&ndash;2026",
      title: "Telling a real TMS&ndash;EEG response from a convincing sham",
      side: "<i>NeuroImage</i>, 2026 &middot; replicated across Pittsburgh, London and Milan",
      summary: `
        Whether TMS-evoked EEG potentials reflect cortical activation or peripheral sensory
        input has been argued over since 2019 with no objective criterion to settle it. Our
        sequence-to-sequence model separates active TMS from several realistic shams in single
        subjects, after only a small number of trials, and replicates across three independent
        datasets.
      `,
      media: [
        {
          image: "images/fig-seq2seq-tms-eeg.jpg",
          alt: "Architecture of the bidirectional LSTM sequence-to-sequence model, with EEG time series from active TMS and sham pulses as input and a classification at each timepoint as output.",
          caption: "The model reads the EEG trace timepoint by timepoint, so the classification can be interrogated for when the discriminating information appears. From Keihani et al., <i>NeuroImage</i>, 2026."
        },
        {
          video: "videos/tms-eeg-seq2seq.mp4",
          poster: "images/poster-tms-eeg.jpg",
          caption: "Project walkthrough: the debate, the model, and what the cross-site replication shows."
        }
      ],
      links: [
        { label: "Paper, <i>NeuroImage</i>", href: "https://doi.org/10.1016/j.neuroimage.2026.121802" },
        { label: "Talk, BCI Spring School", href: "https://www.gtec.at/spring-school-2024/" }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      years: "2023&ndash;2026",
      title: "Transcranial focused ultrasound (tFUS) stimulation pipeline",
      side: "<i>Brain Stimulation</i>, 2026 &middot; the masking sound is now used in other labs",
      summary: `
        A transducer sitting on the skull is audible, so if participants can hear when the
        device is on, a sham condition is not a sham. I measured the size of that auditory
        confound, found it large enough to invalidate widely used designs, and helped develop
        the noise-masking solution and the stimulation pipeline around it.
      `,
      media: [
        {
          image: "images/fig-tfus-acoustic-simulation.jpg",
          alt: "Acoustic simulation for tFUS targeting in axial, sagittal and coronal views with the simulated focus inside the brain, and a three-dimensional view of the transducer on the head.",
          caption: "Acoustic simulation for target planning: subject imaging, simulated focus, beam trajectory and transducer placement. From Keihani et al., <i>Brain Sciences</i>, 2024."
        },
        {
          image: "images/fig-tfus-protocol-space.png",
          alt: "A focused ultrasound transducer with its aperture diameter and curvature radius, and the pulse train below it labelled with fundamental frequency, sonication duration, pulse duration, inter-stimulus interval, pulse repetition frequency and duty cycle.",
          caption: "Why trial and error cannot settle this: one protocol is a single point in a space of six interacting parameters, before target and dose are chosen. From Keihani et al., <i>Brain Sciences</i>, 2024."
        },
        {
          video: "videos/tfus-noise-masking.mp4",
          poster: "images/poster-tfus.jpg",
          caption: "What the transducer sounds like to a participant, and what masking has to cover. White noise work well for masking."
        }
      ],
      links: [
        { label: "Paper, <i>Brain Stimulation</i>", href: "https://doi.org/10.1016/j.brs.2026.103201" },
        { label: "Review, <i>Brain Sciences</i>", href: "https://doi.org/10.3390/brainsci14111095" }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      years: "2022&ndash;2025",
      title: "One circuit, three modalities, three timescales",
      side: "<i>Molecular Psychiatry</i>, 2025 &middot; featured article",
      summary: `
In individuals at clinical high risk for psychosis, 7T resting-state fMRI, 7T spectroscopic imaging, and whole-night high-density EEG converge on one circuit: reduced mediodorsal thalamus–prefrontal connectivity, shortened prefrontal sleep spindles, and altered neurochemistry, alongside working memory deficits. This convergence makes the circuit a credible target for stimulation, rather than merely an associated finding.
      `,
      media: [
        {
          image: "images/fig-mdt-prefrontal-circuit.jpg",
          alt: "Seed-based connectivity maps for the thalamus, DLPFC and mediodorsal thalamus, with topographic maps of sleep spindle duration in clinical high risk compared with healthy controls.",
          caption: "Seeding the whole thalamus (a), the DLPFC (b) and the mediodorsal thalamus (c) each returns the same reduced connection; spindle duration over prefrontal electrodes is reduced in the same people (d). From Keihani et al., <i>Molecular Psychiatry</i>, 2025."
        }
      ],
      links: [
        { label: "Paper, <i>Molecular Psychiatry</i>", href: "https://doi.org/10.1038/s41380-025-02924-2" },
        { label: "Department announcement", href: "https://www.psychiatry.pitt.edu/pitt-psychiatry-research-published-molecular-psychiatry" }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      years: "2023&ndash;2024",
      title: "Functional brain microstates: A measure that depends on when you record them",
      side: "<i>Sleep</i>, 2024",
      summary: `
        EEG microstate differences are widely reported in psychosis. We showed that microstate
        parameters shift between evening and morning in proportion to overnight slow-wave
        activity, which makes time of recording a state-dependent bias in a measure usually
        interpreted as a trait.
      `,
      media: [
        {
          image: "images/fig-eeg-microstates.jpg",
          alt: "Microstate computation from high-density EEG, the evening-to-morning change in microstate C parameters, and its association with overnight slow-wave activity across the scalp.",
          caption: "From high-density EEG to microstate sequences, the evening-to-morning shift, and its association with overnight slow-wave activity. From Keihani et al., <i>Sleep</i>, 2024."
        }
      ],
      links: [
        { label: "Paper, <i>Sleep</i>", href: "https://doi.org/10.1093/sleep/zsae053" }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      years: "2025&ndash;present",
      title: "A computational surrogate brain",
      side: "In progress &middot; pipelines to be released openly",
      summary: `
For me, the problem is explicit: can we develop an approach that provides clues, before any intervention, about how an individual brain will respond to a given stimulation? For example, tFUS protocols are defined by at least five interacting parameters: fundamental frequency, sonication duration, duty cycle, pulse repetition frequency, and acoustic intensity. Similarly, TMS adds target, timing, dose, and session count. Together these define a space that no empirical program can exhaust in vivo. My long-term goal is to close this gap by building individualized, perturbable computational models of human brain dynamics, or computational surrogate brains, and using them to design and optimize stimulation protocols before they are delivered to patients. Ultimately, these models could provide an initial prediction of treatment response and guide the selection of optimized, individualized therapeutic interventions.
      `,
      media: [
        {
          image: "images/fig-surrogate-brain.jpg",
          alt: "A two-panel framework: an electric field computed on a target region is added to that region's simulated BOLD signal inside the surrogate brain, and the simulated change in functional connectivity is compared against the change measured after real TMS and against symptom change.",
          caption: "The test the platform has to pass: the connectivity change the model predicted, scored against the change actually measured after real stimulation and against clinical outcome. The questions in red are the ones still open."
        }
      ],
      links: [
        { label: "Publications", href: "publications.html" }
      ]
    }

  ]
};

/* ==========================================================================
   HOW TO ADD A PICTURE OR A VIDEO

   A picture:
     { image: "images/your-file.jpg",
       alt: "A plain description, for people using a screen reader.",
       caption: "What the reader should notice." },

   A video file you host yourself (keep it under about 20 MB):
     { video: "videos/your-file.mp4",
       poster: "images/your-still.jpg",
       caption: "What the video shows." },

   A video on YouTube (use this for anything large). The code is the part of
   the YouTube address after  watch?v=
     { youtube: "m2YGgWcyKaQ",
       caption: "What the video shows." },
   ========================================================================== */
