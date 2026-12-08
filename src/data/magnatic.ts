import type { SystemView } from './systems';

export const magnaticSystems: SystemView[] = [
  {
    id: 'pipeline', title: 'End-to-end pipeline',
    status: 'Simplified application workflow · generation and review involve people as well as automated jobs.',
    stages: [
      { id: 'discover', icon: 'discover', title: 'Discover trends', modality: 'Text input', description: 'Trend collection supplies context for content ideas. This gives the planning workflow a starting point for an influencer’s next post.' },
      { id: 'plan', icon: 'plan', title: 'Plan the story', modality: 'Text → text', description: 'LLMs turn context into content briefs, prompts, captions and storyboards. Character information and the intended post guide the generation instructions.' },
      { id: 'generate', icon: 'image', title: 'Generate media', modality: 'Text + image → image / video + audio', description: 'Reference-guided generation combines written direction with visual character context. ComfyUI integrates through Redis queues; Gemini and Veo support image and video workflows. Generated images can provide video starting frames.' },
      { id: 'review', icon: 'review', title: 'Review & refine', modality: 'Media + human feedback', description: 'People review generated content and provide feedback. Multi-reviewer character approval is a separate control for character assets; approval and feedback help govern what moves forward.' },
      { id: 'publish', icon: 'publish', title: 'Schedule & publish', modality: 'Approved media + caption', description: 'Scheduling and publishing services connect approved content and captions to publishing workflows, including Instagram. My contributions included scheduling, publishing and caption features.' },
      { id: 'history', icon: 'history', title: 'Track the outcome', modality: 'Publishing history & analytics', description: 'The management dashboard brings workflow history and analytics together so people can follow content after generation and publishing.' },
    ],
  },
  {
    id: 'multimodal', title: 'Inside multimodal generation',
    status: 'Model integration and application engineering · the workflow uses existing generative models.',
    stages: [
      { id: 'references', icon: 'references', title: 'Character references', modality: 'Image input', description: 'Reference photos supply visual context for a character. They guide appearance during image generation alongside the written prompt; consistency still requires human review.' },
      { id: 'description', icon: 'plan', title: 'Character description', modality: 'Image → text context', description: 'The reference-image and character-description workflow connects visual appearance with text that can inform subsequent prompts and storyboards.' },
      { id: 'storyboard', icon: 'storyboard', title: 'Storyboard & prompts', modality: 'Text planning', description: 'LLM planning structures the concept into generation prompts and storyboards. Written direction specifies the scene, action and relevant audio cues.' },
      { id: 'image', icon: 'image', title: 'Reference-guided image', modality: 'Text + image → image', description: 'Image-generation integrations use written prompts and reference imagery to create character media. ComfyUI jobs are integrated through Redis queues, with generation state managed by the application.' },
      { id: 'video', icon: 'video', title: 'Image to video', modality: 'Image + text → video', description: 'A generated image can act as a starting frame. Video generation combines that visual input with motion and scene instructions; I contributed video generation fixes and workflow integration.' },
      { id: 'audio', icon: 'audio', title: 'Video with audio', modality: 'Audio cues → native audio', description: 'The Veo workflow includes audio instructions and native audio generation as part of the video output.' },
    ],
  },
];

export const magnaticMedia = [
  { title: 'Text', subtitle: 'Plan the story.', icon: 'text', stage: 'storyboard', description: 'Briefs, prompts, captions and storyboards shape the idea.' },
  { title: 'Image', subtitle: 'Anchor the character.', icon: 'picture', stage: 'image', description: 'Reference photos guide appearance and generated imagery.' },
  { title: 'Video', subtitle: 'Bring it to life.', icon: 'film', stage: 'video', description: 'Starting frames and scene instructions guide movement.' },
  { title: 'Audio', subtitle: 'Give the scene sound.', icon: 'audio', stage: 'audio', description: 'Audio cues inform Veo’s native video-and-audio output.' },
] as const;
