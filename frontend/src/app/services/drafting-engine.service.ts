import { Injectable, NgZone, signal } from '@angular/core';

export type DraftType = 'heading' | 'block' | 'frame' | 'line';
export type CursorTool = 'pointer' | 'crosshair' | 'pen' | 'ibeam';

export interface ActiveBox {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  fullW: number;
  fullH: number;
  label: string;
  phase: 'drawing' | 'settling';
  opacity: number;
  color: string;
}

export interface ActiveGuide {
  id: string;
  orientation: 'h' | 'v';
  pos: number;
  start: number;
  end: number;
  label?: string;
  opacity: number;
}

export interface DraftCursor {
  id: string;
  name: string;
  color: string;
  tool: CursorTool;
  x: number;
  y: number;
  angle: number;
  opacity: number;
  busyUntil: number;
}

interface TargetRecord {
  id: number;
  el: HTMLElement;
  type: DraftType;
  order: number;
  built: boolean;
  queued: boolean;
}

interface ActiveTask {
  record: TargetRecord;
  cursorIndex: number;
  startTime: number;
  duration: number;
  settleDuration: number;
  startX: number;
  startY: number;
  rect: { x: number; y: number; w: number; h: number };
  finishedDraft: boolean;
}

function easeOutExpo(t: number): number {
  return t >= 1 ? 1 : 1 - Math.pow(2, -9 * t);
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

@Injectable({ providedIn: 'root' })
export class DraftingEngineService {
  readonly cursors = signal<DraftCursor[]>([
    { id: 'layout', name: 'layout', color: '#B84A27', tool: 'crosshair', x: -60, y: 120, angle: 0, opacity: 0, busyUntil: 0 },
    { id: 'grid', name: 'grid', color: '#181715', tool: 'pen', x: -60, y: 220, angle: 0, opacity: 0, busyUntil: 0 },
    { id: 'type', name: 'type', color: '#2563EB', tool: 'ibeam', x: -60, y: 320, angle: 0, opacity: 0, busyUntil: 0 },
    { id: 'spec', name: 'spec', color: '#2D6A4F', tool: 'pointer', x: -60, y: 420, angle: 0, opacity: 0, busyUntil: 0 },
  ]);

  readonly boxes = signal<ActiveBox[]>([]);
  readonly guides = signal<ActiveGuide[]>([]);
  readonly rulersActive = signal<boolean>(false);
  readonly rulerSelection = signal<{ x: number; w: number; y: number; h: number } | null>(null);
  readonly draftedCount = signal<number>(0);
  readonly totalRegistered = signal<number>(0);

  private nextId = 1;
  private records = new Map<HTMLElement, TargetRecord>();
  private observer?: IntersectionObserver;
  private activeTasks: ActiveTask[] = [];
  private pendingQueue: TargetRecord[] = [];
  private rafId = 0;
  private lastActivityTime = 0;
  private reducedMotion = false;

  constructor(private zone: NgZone) {
    if (typeof window !== 'undefined') {
      this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!this.reducedMotion && 'IntersectionObserver' in window) {
        this.observer = new IntersectionObserver(
          (entries) => {
            const newlyVisible: TargetRecord[] = [];
            for (const entry of entries) {
              const rec = this.records.get(entry.target as HTMLElement);
              if (!rec || rec.built || rec.queued) continue;

              if (entry.isIntersecting) {
                rec.queued = true;
                newlyVisible.push(rec);
                this.observer?.unobserve(entry.target);
              } else if (entry.boundingClientRect.bottom < 0) {
                this.markInstantBuilt(rec);
                this.observer?.unobserve(entry.target);
              }
            }

            if (newlyVisible.length > 0) {
              newlyVisible.sort((a, b) => {
                const topDiff =
                  a.el.getBoundingClientRect().top - b.el.getBoundingClientRect().top;
                if (Math.abs(topDiff) > 24) return topDiff;
                return a.order - b.order;
              });
              this.enqueueBatch(newlyVisible);
            }
          },
          { threshold: 0, rootMargin: '0px 0px -16px 0px' }
        );
      }
    }
  }

  register(el: HTMLElement, type: DraftType, order: number): void {
    const rec: TargetRecord = {
      id: this.nextId++,
      el,
      type,
      order,
      built: false,
      queued: false,
    };

    this.records.set(el, rec);
    this.totalRegistered.set(this.records.size);

    el.classList.add('draft-target', `draft-${type}`);
    el.style.setProperty('--draft-p', '0');

    if (this.reducedMotion || !this.observer) {
      this.markInstantBuilt(rec);
      return;
    }

    this.observer.observe(el);
  }

  unregister(el: HTMLElement): void {
    this.observer?.unobserve(el);
    this.records.delete(el);
  }

  replayAll(): void {
    if (this.reducedMotion || !this.observer) return;

    this.activeTasks = [];
    this.pendingQueue = [];
    this.boxes.set([]);
    this.guides.set([]);
    this.draftedCount.set(0);

    for (const rec of this.records.values()) {
      rec.built = false;
      rec.queued = false;
      rec.el.style.setProperty('--draft-p', '0');
      rec.el.classList.remove('is-drafted', 'is-drafting');
      this.observer.unobserve(rec.el);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });

    window.setTimeout(() => {
      for (const rec of this.records.values()) {
        this.observer?.observe(rec.el);
      }
    }, 420);
  }

  private markInstantBuilt(rec: TargetRecord): void {
    if (rec.built) return;
    rec.built = true;
    rec.queued = true;
    rec.el.style.setProperty('--draft-p', '1');
    rec.el.classList.remove('is-drafting');
    rec.el.classList.add('is-drafted');
    this.draftedCount.update((n) => n + 1);
  }

  private enqueueBatch(batch: TargetRecord[]): void {
    this.pendingQueue.push(...batch);
    this.rulersActive.set(true);
    this.lastActivityTime = performance.now();
    this.ensureLoop();
  }

  private pickCursorForType(type: DraftType, now: number, busyIndices: Set<number>): number {
    const preferred =
      type === 'line' ? 1 : type === 'heading' ? 2 : type === 'frame' ? 0 : -1;

    if (preferred >= 0 && !busyIndices.has(preferred)) {
      return preferred;
    }

    for (let i = 0; i < 4; i++) {
      if (!busyIndices.has(i)) return i;
    }
    return -1;
  }

  private toolForType(type: DraftType): CursorTool {
    switch (type) {
      case 'line':
        return 'pen';
      case 'heading':
        return 'ibeam';
      case 'frame':
      case 'block':
        return 'crosshair';
    }
  }

  private ensureLoop(): void {
    if (this.rafId) return;
    this.zone.runOutsideAngular(() => {
      const tick = (now: number) => {
        this.step(now);
        const stillRunning =
          this.activeTasks.length > 0 ||
          this.pendingQueue.length > 0 ||
          now - this.lastActivityTime < 650;

        if (stillRunning) {
          this.rafId = window.requestAnimationFrame(tick);
        } else {
          this.rafId = 0;
          this.zone.run(() => {
            this.boxes.set([]);
            this.guides.set([]);
            this.rulersActive.set(false);
            this.rulerSelection.set(null);
            this.cursors.update((list) => list.map((c) => ({ ...c, opacity: 0 })));
          });
        }
      };
      this.rafId = window.requestAnimationFrame(tick);
    });
  }

  private step(now: number): void {
    const busyNow = new Set(this.activeTasks.map((t) => t.cursorIndex));

    while (this.pendingQueue.length > 0 && this.activeTasks.length < 4) {
      const next = this.pendingQueue[0];
      const cursorIdx = this.pickCursorForType(next.type, now, busyNow);
      if (cursorIdx === -1) break;

      this.pendingQueue.shift();
      const raw = next.el.getBoundingClientRect();

      if (raw.width === 0 || raw.bottom < -40) {
        this.markInstantBuilt(next);
        continue;
      }

      const cursorList = this.cursors();
      const cur = cursorList[cursorIdx];
      const startX =
        cur.opacity > 0.08 ? cur.x : Math.max(40, raw.left - 80 + cursorIdx * 36);
      const startY =
        cur.opacity > 0.08 ? cur.y : Math.max(88, raw.top - 48 + cursorIdx * 28);

      const duration =
        next.type === 'line'
          ? 420
          : next.type === 'heading'
            ? 460
            : next.type === 'frame'
              ? 560
              : 480;

      next.el.style.setProperty('--draft-p', '0');
      next.el.classList.add('is-drafting');

      this.activeTasks.push({
        record: next,
        cursorIndex: cursorIdx,
        startTime: now,
        duration,
        settleDuration: 280,
        startX,
        startY,
        rect: { x: raw.left, y: raw.top, w: raw.width, h: raw.height },
        finishedDraft: false,
      });

      busyNow.add(cursorIdx);
      this.lastActivityTime = now;
    }

    const updatedCursors = this.cursors().map((c) => ({ ...c }));
    const nextBoxes: ActiveBox[] = [];
    const nextGuides: ActiveGuide[] = [];
    let primarySelection: { x: number; w: number; y: number; h: number } | null = null;
    const remaining: ActiveTask[] = [];

    for (const task of this.activeTasks) {
      const elapsed = now - task.startTime;
      const total = task.duration + task.settleDuration;
      const liveRect = task.record.el.getBoundingClientRect();
      task.rect = {
        x: liveRect.left,
        y: liveRect.top,
        w: liveRect.width,
        h: liveRect.height,
      };

      const cur = updatedCursors[task.cursorIndex];
      cur.tool = this.toolForType(task.record.type);

      if (elapsed <= task.duration) {
        const rawT = Math.min(1, elapsed / task.duration);
        const flyShare = 0.22;

        if (rawT < flyShare) {
          const ft = easeInOutCubic(rawT / flyShare);
          const targetX = task.rect.x;
          const targetY =
            task.record.type === 'heading'
              ? task.rect.y + task.rect.h * 0.55
              : task.record.type === 'frame'
                ? task.rect.y + task.rect.h
                : task.rect.y;
          cur.angle =
            Math.atan2(targetY - task.startY, targetX - task.startX) *
            (180 / Math.PI) *
            0.12;
          cur.x = task.startX + (targetX - task.startX) * ft;
          cur.y = task.startY + (targetY - task.startY) * ft;
          cur.opacity = Math.min(1, rawT / 0.12);
        } else {
          const dt = easeOutExpo((rawT - flyShare) / (1 - flyShare));
          cur.opacity = 1;
          cur.angle = 0;
          task.record.el.style.setProperty('--draft-p', dt.toFixed(4));

          if (task.record.type === 'line') {
            cur.x = task.rect.x + task.rect.w * dt;
            cur.y = task.rect.y;
            nextGuides.push({
              id: `line-${task.record.id}`,
              orientation: 'h',
              pos: task.rect.y,
              start: task.rect.x,
              end: task.rect.x + task.rect.w * dt,
              label: `${Math.round(task.rect.w * dt)}px`,
              opacity: 0.9,
            });
          } else if (task.record.type === 'heading') {
            const curW = Math.max(10, task.rect.w * dt);
            cur.x = task.rect.x + curW;
            cur.y = task.rect.y + task.rect.h * 0.55;
            nextBoxes.push({
              id: task.record.id,
              x: task.rect.x,
              y: task.rect.y - 2,
              w: curW,
              h: task.rect.h + 4,
              fullW: Math.round(task.rect.w),
              fullH: Math.round(task.rect.h),
              label: `${Math.round(curW)} × ${Math.round(task.rect.h)}`,
              phase: 'drawing',
              opacity: 0.95,
              color: '#2563EB',
            });
            primarySelection = {
              x: task.rect.x,
              w: curW,
              y: task.rect.y,
              h: task.rect.h,
            };
          } else if (task.record.type === 'frame') {
            const curH = Math.max(12, task.rect.h * dt);
            const curW = Math.max(12, task.rect.w * dt);
            cur.x = task.rect.x + curW;
            cur.y = task.rect.y + task.rect.h - curH;
            nextBoxes.push({
              id: task.record.id,
              x: task.rect.x,
              y: task.rect.y + task.rect.h - curH,
              w: curW,
              h: curH,
              fullW: Math.round(task.rect.w),
              fullH: Math.round(task.rect.h),
              label: `${Math.round(curW)} × ${Math.round(curH)}`,
              phase: 'drawing',
              opacity: 1,
              color: '#B84A27',
            });
            const guideStart = task.rect.x > 360 ? task.rect.x - 72 : 0;
            nextGuides.push({
              id: `g-l-${task.record.id}`,
              orientation: 'h',
              pos: task.rect.y + task.rect.h - curH,
              start: guideStart,
              end: task.rect.x,
              label: `${Math.round(task.rect.x - guideStart)}`,
              opacity: 0.75,
            });
            primarySelection = {
              x: task.rect.x,
              w: curW,
              y: task.rect.y + task.rect.h - curH,
              h: curH,
            };
          } else {
            const curW = Math.max(12, task.rect.w * dt);
            const curH = Math.max(12, task.rect.h * dt);
            cur.x = task.rect.x + curW;
            cur.y = task.rect.y + curH;

            nextBoxes.push({
              id: task.record.id,
              x: task.rect.x,
              y: task.rect.y,
              w: curW,
              h: curH,
              fullW: Math.round(task.rect.w),
              fullH: Math.round(task.rect.h),
              label: `${Math.round(curW)} × ${Math.round(curH)}`,
              phase: 'drawing',
              opacity: 1,
              color: '#2563EB',
            });

            nextGuides.push({
              id: `g-l-${task.record.id}`,
              orientation: 'h',
              pos: task.rect.y + curH * 0.5,
              start: 0,
              end: task.rect.x,
              label: task.rect.x > 42 ? `${Math.round(task.rect.x)}` : undefined,
              opacity: 0.72,
            });

            nextGuides.push({
              id: `g-t-${task.record.id}`,
              orientation: 'v',
              pos: task.rect.x,
              start: Math.max(72, task.rect.y - 72),
              end: task.rect.y,
              opacity: 0.6,
            });

            primarySelection = {
              x: task.rect.x,
              w: curW,
              y: task.rect.y,
              h: curH,
            };
          }
        }
        remaining.push(task);
        this.lastActivityTime = now;
      } else if (elapsed <= total) {
        if (!task.finishedDraft) {
          task.finishedDraft = true;
          task.record.built = true;
          task.record.el.style.setProperty('--draft-p', '1');
          task.record.el.classList.remove('is-drafting');
          task.record.el.classList.add('is-drafted');
          this.zone.run(() => this.draftedCount.update((n) => n + 1));
        }

        const st = (elapsed - task.duration) / task.settleDuration;
        const fade = Math.max(0, 1 - easeInOutCubic(st));

        if (task.record.type !== 'line') {
          nextBoxes.push({
            id: task.record.id,
            x: task.rect.x,
            y: task.rect.y,
            w: task.rect.w,
            h: task.rect.h,
            fullW: Math.round(task.rect.w),
            fullH: Math.round(task.rect.h),
            label: `${Math.round(task.rect.w)} × ${Math.round(task.rect.h)}`,
            phase: 'settling',
            opacity: fade,
            color: task.record.type === 'frame' ? '#B84A27' : '#2563EB',
          });
        }

        cur.opacity = Math.max(cur.opacity * 0.9, fade);
        remaining.push(task);
        this.lastActivityTime = now;
      } else if (!task.finishedDraft) {
        this.markInstantBuilt(task.record);
      }
    }

    const busySet = new Set(remaining.map((t) => t.cursorIndex));
    for (let i = 0; i < updatedCursors.length; i++) {
      if (!busySet.has(i) && updatedCursors[i].opacity > 0) {
        updatedCursors[i].opacity = Math.max(0, updatedCursors[i].opacity - 0.08);
      }
    }

    this.activeTasks = remaining;

    this.zone.run(() => {
      this.cursors.set(updatedCursors);
      this.boxes.set(nextBoxes);
      this.guides.set(nextGuides);
      this.rulerSelection.set(primarySelection);
      if (this.activeTasks.length === 0 && this.pendingQueue.length === 0) {
        this.rulersActive.set(false);
      }
    });
  }
}
