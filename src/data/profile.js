export const profile = {
  name: "Booviha M",
  email: "booviha33@gmail.com",
  phone: "+91 9087682565",
  location: "Tiruppur, Tamil Nadu, India",
  github: "https://github.com/booviha33-sys",
  linkedin: "https://www.linkedin.com/in/booviha-m-5260b7376",
};

// Resume PDF stored in the /public folder
const RESUME_FILE = "Booviha_M.Resume.pdf";

export const RESUME_PATH = RESUME_FILE ? encodeURI(`/${RESUME_FILE}`) : null;

// Opens the PDF in a new browser tab so it is displayed.
// If RESUME_PATH is empty, the buttons fall back to an email asking for the resume.
export const resumeHref = RESUME_PATH || `mailto:${profile.email}?subject=Resume%20request`;
export const resumeProps = RESUME_PATH ? { target: "_blank", rel: "noopener noreferrer" } : {};