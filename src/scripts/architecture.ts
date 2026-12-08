import discover from '@phosphor-icons/core/assets/regular/magnifying-glass.svg?raw';
import plan from '@phosphor-icons/core/assets/regular/text-aa.svg?raw';
import image from '@phosphor-icons/core/assets/regular/image.svg?raw';
import review from '@phosphor-icons/core/assets/regular/check-circle.svg?raw';
import publish from '@phosphor-icons/core/assets/regular/calendar-check.svg?raw';
import history from '@phosphor-icons/core/assets/regular/chart-line-up.svg?raw';
import references from '@phosphor-icons/core/assets/regular/user-focus.svg?raw';
import storyboard from '@phosphor-icons/core/assets/regular/squares-four.svg?raw';
import video from '@phosphor-icons/core/assets/regular/film-strip.svg?raw';
import audio from '@phosphor-icons/core/assets/regular/waveform.svg?raw';
const stageIcons: Record<string, string> = { discover, plan, image, review, publish, history, references, storyboard, video, audio };
import type { SystemView } from '../data/systems';

const root = document.querySelector<HTMLElement>('[data-architecture-explorer]');
if (root) {
  const systems: SystemView[] = JSON.parse(root.dataset.systems || '[]');
  const enhanced = root.querySelector<HTMLElement>('[data-enhanced-explorer]');
  const fallback = root.querySelector<HTMLElement>('[data-explorer-fallback]');
  const graph = root.querySelector<HTMLElement>('.system-graph');
  const stages = root.querySelector<HTMLElement>('[data-system-stages]');
  const edges = root.querySelector<SVGGElement>('[data-system-edges]');
  const title = root.querySelector<HTMLElement>('[data-stage-title]');
  const description = root.querySelector<HTMLElement>('[data-stage-description]');
  const modality = root.querySelector<HTMLElement>('[data-stage-modality]');
  const status = root.querySelector<HTMLElement>('[data-system-status]');
  if (systems.length && enhanced && fallback && graph && stages && edges && title && description && status) {
    const elements = { enhanced, fallback, graph, stages, edges, title, description, status };
    let current = systems[0];
    let selected = current.stages[0];
    const fromUrl = () => {
      const params = new URL(window.location.href).searchParams;
      current = systems.find(system => system.id === params.get('view')) || systems[0];
      selected = current.stages.find(stage => stage.id === params.get('stage')) || current.stages[0];
    };
    const saveUrl = (push: boolean) => {
      const address = new URL(window.location.href);
      address.searchParams.set('view', current.id);
      address.searchParams.set('stage', selected.id);
      address.hash = 'architecture';
      if (push) window.history.pushState(null, '', address); else window.history.replaceState(null, '', address);
    };
    const drawEdges = () => {
      const buttons = Array.from(elements.stages.querySelectorAll<HTMLButtonElement>('[data-stage]'));
      const base = elements.graph.getBoundingClientRect();
      elements.edges.replaceChildren();
      buttons.slice(0, -1).forEach((button, index) => {
        const from = button.getBoundingClientRect();
        const to = buttons[index + 1].getBoundingClientRect();
        const sameRow = Math.abs(from.top - to.top) < 4;
        const right = to.left > from.left;
        const coordinates = sameRow ? {
          x1: (right ? from.right + 8 : from.left - 8) - base.left,
          x2: (right ? to.left - 10 : to.right + 10) - base.left,
          y1: from.top + from.height / 2 - base.top,
          y2: to.top + to.height / 2 - base.top,
        } : {
          x1: from.left + from.width / 2 - base.left,
          x2: to.left + to.width / 2 - base.left,
          y1: from.bottom + 8 - base.top,
          y2: to.top - 10 - base.top,
        };
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        Object.entries(coordinates).forEach(([key, value]) => line.setAttribute(key, String(value)));
        line.setAttribute('marker-end', 'url(#architecture-arrow)');
        elements.edges.append(line);
      });
    };
    const showDetail = () => {
      elements.stages.querySelectorAll<HTMLButtonElement>('[data-stage]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.stage === selected.id)));
      elements.title.textContent = selected.title;
      elements.description.textContent = selected.description;
      if (modality) { modality.textContent = selected.modality || ''; modality.hidden = !selected.modality; }
    };
    const render = () => {
      root.querySelectorAll<HTMLButtonElement>('[data-system-view]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.systemView === current.id)));
      elements.stages.replaceChildren();
      current.stages.forEach((stage, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'system-stage';
        button.dataset.stage = stage.id;
        if (stage.icon && stageIcons[stage.icon]) {
          const icon = document.createElement('span');
          icon.className = 'stage-icon';
          icon.setAttribute('aria-hidden', 'true');
          icon.innerHTML = stageIcons[stage.icon];
          button.append(icon);
        }
        const label = document.createElement('span');
        label.textContent = stage.title;
        button.append(label);
        if (stage.modality) {
          const media = document.createElement('small');
          media.className = 'stage-modality';
          media.textContent = stage.modality;
          button.append(media);
        }
        button.style.setProperty('--column', String(index < 3 ? index + 1 : 6 - index));
        button.style.setProperty('--row', String(Math.floor(index / 3) + 1));
        button.addEventListener('click', () => {
          selected = stage;
          showDetail();
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            elements.description.animate([{ transform:'translateY(3px)' }, { transform:'translateY(0)' }], { duration:180, easing:'ease-out' });
          }
          saveUrl(false);
        });
        elements.stages.append(button);
      });
      elements.stages.setAttribute('aria-label', `${current.title}, follow the connecting arrows`);
      elements.status.textContent = current.status;
      showDetail();
      requestAnimationFrame(drawEdges);
    };
    root.querySelectorAll<HTMLButtonElement>('[data-system-view]').forEach(button => button.addEventListener('click', () => {
      const system = systems.find(item => item.id === button.dataset.systemView);
      if (!system) return;
      current = system;
      selected = current.stages[0];
      render();
      saveUrl(true);
    }));
    fromUrl();
    elements.enhanced.hidden = false;
    render();
    elements.fallback.hidden = true;
    new ResizeObserver(drawEdges).observe(elements.graph);
    window.addEventListener('popstate', () => { fromUrl(); render(); });
    document.fonts.ready.then(drawEdges);
  }
}
