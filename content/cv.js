
/* ==========================================================================
   ACADEMIC CV
   --------------------------------------------------------------------------
   This page is a short summary. The full document is the PDF.
   To replace the PDF, save your new file over documents/Ahmadreza-Keihani-CV.pdf

   Each section below has a heading and a list of entries. An entry has:
     when   the years, shown on the left
     title  the bold line
     where  the institution
     note   a small extra line
   ========================================================================== */

const CV = {

  title: "Academic CV",

  intro: `Training, awards, teaching and service, in brief.`,

  pdf: "documents/Ahmadreza-Keihani-CV.pdf",

  sections: [

    /* ---------------------------------------------------------------- */
    {
      heading: "Education and appointments",
      entries: [
        {
          when: "2022&ndash;present",
          title: "Postdoctoral Associate, Computational Neuroscience",
          where: "University of Pittsburgh, Department of Psychiatry",
          note: "Mentor: Fabio Ferrarelli, MD, PhD"
        },
        {
          when: "2017&ndash;2022",
          title: "PhD, Biomedical Engineering (Bioelectric)",
          where: "Tehran University of Medical Sciences",
          note: "Sensorimotor coupling in healthy subjects and ALS patients. Valedictorian of the School of Medicine, 2022."
        },
        {
          when: "2014&ndash;2017",
          title: "MSc, Biomedical Engineering (Bioelectric)",
          where: "Tehran University of Medical Sciences",
          note: "Rhythmic high-frequency periodic patterns for SSVEP&ndash;BCI systems."
        },
        {
          when: "2010&ndash;2014",
          title: "BSc, Biomedical Engineering (Bioelectric)",
          where: "University of Isfahan"
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      heading: "Selected honours",
      entries: [
        { when: "2025", title: "Featured article, <i>Molecular Psychiatry</i>" },
        { when: "2023", title: "Nominee, International BCI Award", where: "Graz, Austria" },
        { when: "2022", title: "Valedictorian, School of Medicine", where: "Tehran University of Medical Sciences" },
        { when: "2019&ndash;2021", title: "Selected member, Iran's National Elites Foundation research projects" },
        { when: "2020&ndash;2021", title: "Second place, national MRI brain-age prediction challenge", where: "National Brain Mapping Laboratory" },
        { when: "2017, 2019", title: "First rank, PhD entrance and comprehensive examinations" }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      heading: "Grants",
      entries: [
        { when: "NIH", title: "Key personnel or co-investigator on R01, U01 and UG3 projects in computational psychiatry and neuromodulation" },
        { when: "2022", title: "National brain mapping grant NP-1064", where: "Real-time cortico-muscular coupling system" }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      heading: "Teaching",
      entries: [
        {
          when: "2017&ndash;2022",
          title: "Lecturer, Tehran University of Medical Sciences",
          where: "Computational neuroscience in Python; biomedical signal acquisition and processing; MATLAB programming; mathematics; the physics of sound",
          note: `The computational neuroscience course was the first project-based course of its kind at the institution. <a href="https://github.com/ahmadrezakeihani/Computational-Neuroscience---Ahmadreza-Keihani-Course">Course materials</a>`
        },
        { when: "2024", title: "Lecturer, BCI and Neurotechnology Spring School", where: "Austria" },
        { when: "2021", title: "Instructor, Hippocampus Association", where: "Brain&ndash;computer interfaces and intermediate machine learning" }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      heading: "Mentoring and service",
      entries: [
        {
          when: "Mentoring",
          title: "trainees",
          where: "Doctoral and master's students, research specialists and postbaccalaureate researchers; several are co-authors"
        },
        {
          when: "Reviewing",
          title: "<span style='font-weight: normal;'><i>NeuroImage</i>, <i>Frontiers in Human Neuroscience</i>, <i>Frontiers in Neuroscience</i>, <i>Experimental Brain Research</i>, <i>International Journal of Human&ndash;Computer Interaction</i></span>"
        }
      ]
    },

    /* ---------------------------------------------------------------- */
    {
      heading: "Methods and tools",
      text: `
        BCI, Neuroimaging, EEG, TMS&ndash;EEG, transcranial
        focused ultrasound, joint EEG&ndash;EMG, whole-brain and surrogate modelling.
        Python, MATLAB, C#, Linux, BabelBrain, k-Plan.
      `
    }

  ]
};
