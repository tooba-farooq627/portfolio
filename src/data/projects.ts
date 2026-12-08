import maalomatCover from '../assets/maalomat-cover.png';
import magnaticCover from '../assets/magnatic-cover.png';
import asaaniCover from '../assets/asaani-cover.png';
import { magnaticSystems } from './magnatic';
import type { SystemView } from './systems';
import type { ImageMetadata } from 'astro';

export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  stack: string[];
  category: string;
  cover?: ImageMetadata;
  coverAlt?: string;
  destination?: { label: string; href: string };
  architecture?: SystemView[];
  contributions?: string[];
  workflow: { title: string; description: string }[];
  sections: { heading: string; paragraphs: string[] }[];
}

export const projects: Project[] = [
  {
    slug: 'magnatic', title: 'Magnatic', subtitle: 'AI influencer content pipeline',
    summary: 'I helped build an AI influencer content pipeline connecting trend discovery, LLM planning, reference-guided image and video generation, human review and scheduled publishing.',
    stack: ['Python', 'ComfyUI', 'Gemini', 'Veo', 'Redis', 'Next.js'], category: 'Multimodal AI application engineering',
    cover: magnaticCover, coverAlt: 'Paper-cut illustration of a character portrait, film frames and flowing sound waves in copper and caramel',
    architecture: magnaticSystems,
    contributions: ['Image and video generation workflows and fixes', 'Content scheduling and publishing integrations', 'Caption and feedback features', 'Multi-reviewer character approval', 'Prompt generation'],
    workflow: [],
    sections: [
      { heading: 'One character. Many kinds of media.', paragraphs: ['A virtual influencer needs more than an image generator. Magnatic connects content planning, character references, image and video generation, review and publishing in a shared workflow.', 'Text briefs and storyboards guide generation. Reference images provide visual context for character appearance. Generated images can become starting frames for video, while the Veo workflow includes audio cues and native audio output.'] },
      { heading: 'The engineering I contributed.', paragraphs: ['My contributions included generation workflows and video fixes, prompt generation, captions and feedback, scheduling, publishing, and multi-reviewer character approval.', 'The system integrates model services and queue-based processing with a management interface. This is multimodal AI application engineering: connecting models, media, state and human decisions into a usable product.'] },
      { heading: 'Keeping people in the loop.', paragraphs: ['Character approval and content review give people a place to assess generated work before publishing. Feedback sits alongside generation so that a new attempt can be informed by a reviewer’s decision.', 'This is a simplified architecture based on the implementation and my contributions. The source repositories are private; the diagrams explain the workflow without exposing internal code or infrastructure.'] },
    ],
  },
  {
    slug: 'maalomat', title: 'Maalomat', subtitle: 'AI-assisted motherhood support',
    summary: 'Bringing guidance, community and child-growth tracking together in a maternal and child-care support application.',
    stack: ['RAG', 'FastAPI', 'React', 'WebSockets'], category: 'AI-assisted application',
    cover: maalomatCover, coverAlt: 'Maalomat editorial cover with warm botanical illustration',
    destination: { label: 'View prototype', href: 'https://www.figma.com/proto/2DgpsEPVBxHWNjJCkWY6VR/Parenthood?node-id=38-1118&t=XtutVj6PbWdZmXlb-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=30%3A398' },
    workflow: [
      { title: 'Ask', description: 'A user asks a question through the application’s chatbot.' },
      { title: 'Retrieve', description: 'Retrieval-augmented generation brings relevant supporting context into the response workflow.' },
      { title: 'Connect', description: 'WebSocket-based community interaction supports conversations alongside the chatbot.' },
      { title: 'Track', description: 'Structured growth logs keep child-development records in one place.' },
    ],
    sections: [
      { heading: 'Support across everyday needs', paragraphs: ['Maalomat combines an AI-assisted question-and-answer experience with community interaction and structured child-growth tracking. The application brings these related needs into one product.'] },
      { heading: 'How it fits together', paragraphs: ['The React interface connects to a FastAPI backend. A retrieval-augmented chatbot uses supporting context in its response workflow, while WebSockets support real-time community interaction.', 'Growth-tracking records provide a structured way to log information alongside the conversational features.'] },
      { heading: 'Explore the interaction', paragraphs: ['The linked Figma prototype shows the product experience and its core interaction flows.'] },
    ],
  },
  {
    slug: 'asaani', title: 'Asaani', subtitle: 'Audio to accessible notes',
    summary: 'A transcription tool that turns uploaded audio into readable, punctuated notes, with a downloadable PDF.',
    stack: ['Whisper', 'Python', 'Flask', 'Transformers'], category: 'Speech & language tooling',
    cover: asaaniCover, coverAlt: 'Asaani editorial cover with layered copper and caramel waves',
    destination: { label: 'View source', href: 'https://github.com/Tooba-farooq690/asaani-whisper-notesmaker' },
    workflow: [
      { title: 'Upload', description: 'The frontend submits an audio file to the Flask API.' },
      { title: 'Transcribe', description: 'Whisper converts the speech into text.' },
      { title: 'Punctuate', description: 'A Transformers-based step adds punctuation for easier reading.' },
      { title: 'Export', description: 'The resulting transcription can be downloaded as a PDF.' },
    ],
    sections: [
      { heading: 'Making spoken information easier to use', paragraphs: ['Asaani turns audio into notes that can be read, kept and shared. The workflow focuses on the practical steps between an uploaded recording and a readable document.'] },
      { heading: 'A small, focused backend', paragraphs: ['The Python backend exposes a Flask API for file uploads and transcription. Whisper handles speech recognition, and a Transformers-based punctuation step improves the readability of the resulting text.', 'The frontend and backend communicate through the API, with PDF export completing the notes workflow.'] },
      { heading: 'Explore the implementation', paragraphs: ['The source repository includes the backend setup and documented transcription flow. Transcription quality depends on the input recording and the underlying models.'] },
    ],
  },
  {
    slug: 'lums-marketplace', title: 'LUMS Marketplace', subtitle: 'A marketplace for the campus community',
    summary: 'A full-stack marketplace for the LUMS student community, bringing a React interface together with SQL-backed data and recommendations.',
    stack: ['React', 'SQL', 'Recommendations'], category: 'Full-stack application',
    destination: { label: 'Open demo', href: 'https://group-4-nu.vercel.app/login' },
    workflow: [
      { title: 'Explore', description: 'Students use the marketplace interface to explore the campus offering.' },
      { title: 'Retrieve', description: 'The application works with structured marketplace data stored in SQL.' },
      { title: 'Recommend', description: 'Integrated recommendations support discovery within the student community.' },
    ],
    sections: [
      { heading: 'A shared campus context', paragraphs: ['The project is a marketplace tailored to the LUMS student community. Its focus is a full-stack product experience built around a specific group of users.'] },
      { heading: 'Interface and structured data', paragraphs: ['React provides the user interface, with SQL supporting the application’s structured data. The project also incorporates recommendations to support discovery.'] },
      { heading: 'Explore the demo', paragraphs: ['The original demo link opens the application’s login page. It may require an account to explore further.'] },
    ],
  },
  {
    slug: 'bill-generation-system', title: 'Oracle DB Bill System', subtitle: 'Billing and reporting with Oracle SQL',
    summary: 'An application for creating and retrieving bills, organizing billing records and supporting reporting through an Oracle SQL database.',
    stack: ['Oracle SQL', 'HTML', 'CSS', 'JavaScript'], category: 'Database application',
    destination: { label: 'View source', href: 'https://github.com/Tooba-farooq690/Bill-Generation-System' },
    workflow: [
      { title: 'Create', description: 'Enter the information required to create a bill.' },
      { title: 'Store', description: 'Keep structured billing information in Oracle SQL.' },
      { title: 'Retrieve', description: 'Query and update bill details through the application.' },
      { title: 'Report', description: 'Use saved billing records for printing and report generation.' },
    ],
    sections: [
      { heading: 'A practical database workflow', paragraphs: ['The bill-generation system connects a frontend interface with Oracle SQL to manage billing information. It brings bill creation, retrieval and reporting into one workflow.'] },
      { heading: 'Working with structured records', paragraphs: ['The interface is built with HTML, CSS and JavaScript. SQL queries support retrieval and updates, with the database providing the structure behind billing records.'] },
      { heading: 'Explore the implementation', paragraphs: ['The original repository includes the project and its setup notes. This case study focuses on the documented billing and database functionality.'] },
    ],
  },
];
