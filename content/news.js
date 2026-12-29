/* ==========================================================================
   NEWS
   --------------------------------------------------------------------------
   The five newest items appear on the home page. All of them appear on the
   news page. Newest goes at the top.

   To add an item, copy one block below, paste it at the top of the list, and
   edit the date and the text. Keep the comma after the closing brace.
   ========================================================================== */

const NEWS = [

  {
    date: "Dec 2026",
    text: `Our transcranial focused ultrasound noise-masking paper is out in <i>Brain Stimulation</i>. <a href="https://doi.org/10.1016/j.brs.2026.103201">Read it</a>`
  },

  {
    date: "Feb 2026",
    text: `Our machine-learning approach for separating real TMS&ndash;EEG responses from sham is published in <i>NeuroImage</i>, with replication across three datasets. <a href="https://doi.org/10.1016/j.neuroimage.2026.121802">Read it</a>`
  },

  {
    date: "2025",
    text: `Invited talk at the Annual Interventional Psychiatry Showcase, University of Pittsburgh: tFUS in practice &ndash; simulations, planning, and points to consider in running a real session.`
  },

  {
    date: "2025",
    text: `Invited talks at the New Jersey Institute of Technology and the University of Connecticut on TMS&ndash;EEG classification and on computational approaches to targeting psychosis.`
  },

  {
    date: "Feb 2025",
    text: `Our multimodal 7T fMRI, MRSI and sleep EEG study of thalamo-prefrontal circuits in clinical high risk for psychosis is published in <i>Molecular Psychiatry</i> as a featured article. <a href="https://doi.org/10.1038/s41380-025-02924-2">Read it</a>`
  },

  {
    date: "2024",
    text: `Guest on the Neurocareers podcast and videocast in the International BCI Award series, on early ALS detection and research careers. <a href="https://www.bci-award.com/BCI-Podcast">Podcast</a>`
  },

  {
    date: "2024",
    text: `Lecturer at the BCI and Neurotechnology Spring School in Austria. <a href="https://www.gtec.at/spring-school-2024/">Programme</a>`
  },

  {
    date: "2023",
    text: `Nominated for the International BCI Award 2023 for a real-time system assessing cortico-muscular coupling in ALS, and spoke at the award ceremony in Austria. <a href="https://www.bci-award.com/2023">BCI Award</a>`
  },

  {
    date: "2022",
    text: `Graduated as valedictorian of the School of Medicine, Tehran University of Medical Sciences, and joined the Department of Psychiatry at the University of Pittsburgh as a postdoctoral associate.`
  }

];

/* The heading and the opening line of the news page itself. */
const NEWS_PAGE = {
  title: "News",
  intro: `Papers, talks and other activity, most recent first.`
};
